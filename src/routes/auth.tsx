import { takeAfterAuth } from "@/lib/afterAuth";

import "@/styles/access-window.css";
import authComposition from "@/assets/auth/carreiras-composicao.webp";
import authPortrait from "@/assets/auth/carreiras-abertura-vertical.webp";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PasswordRecovery } from "@/components/PasswordRecovery";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  AlertCircle,
  Home,
  ArrowRight,
  Eye,
  EyeOff,
  IdCard,
  LogIn,
  UserPlus,
  Loader2,
  Lock,
  Mail,
  UserRound,
  ShieldCheck,
  LifeBuoy,
  ListChecks,
  Target,
  CalendarCheck,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  supabase,
  isEmailRecoveryPending,
  completeEmailAuthCallback,
} from "@/integrations/supabase/client";
import { callbackErrorMessage, type CallbackError } from "@/lib/authCallback";
import { toast } from "sonner";
import { NorteBrand } from "@/components/brand/NorteBrand";
import { normalizeUppercase, validateCPF } from "@/lib/utils";
import { TESTING_LABEL, TESTING_PHASE } from "@/lib/launch.config";

function friendlyAuthError(error: unknown) {
  const raw = error instanceof Error ? error.message : "";
  if (/invalid login credentials/i.test(raw))
    return "E-mail ou senha incorretos. Confira os dados e tente novamente.";
  if (/already registered|already been registered|database error/i.test(raw))
    return "CPF ou e-mail já cadastrado. Use a aba Entrar.";
  if (/email not confirmed/i.test(raw))
    return "Confirme seu e-mail pelo link que enviamos antes de entrar.";
  if (/password should be at least|weak/i.test(raw))
    return "Escolha uma senha mais forte, com pelo menos 6 caracteres.";
  if (/rate limit|too many/i.test(raw))
    return "Muitas tentativas seguidas. Aguarde um instante e tente de novo.";
  if (/failed to fetch|network/i.test(raw))
    return "Sem conexão com o servidor. Verifique sua internet e tente de novo.";
  return raw || "Não foi possível autenticar. Tente novamente.";
}

export const Route = createFileRoute("/auth")({
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    mode?: "register" | undefined;
    recovery?: boolean;
    callbackError?: CallbackError | undefined;
    reason?: "inactive" | "another-device" | undefined;
  } => ({
    mode: search["mode"] === "register" ? "register" : undefined,
    recovery: search["recovery"] === true || search["recovery"] === "true",
    callbackError: ["expired", "invalid", "failed"].includes(String(search["callbackError"]))
      ? (search["callbackError"] as CallbackError)
      : undefined,
    reason:
      search["reason"] === "inactive" || search["reason"] === "another-device"
        ? search["reason"]
        : undefined,
  }),
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Acessar plataforma | Norte Concurso" },
      { name: "description", content: "Entre na sua central de preparação Norte Concurso." },
      { property: "og:title", content: "Acessar plataforma | Norte Concurso" },
      { property: "og:description", content: "Entre na sua central de preparação Norte Concurso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

/** Texto ao lado da foto: acompanha a aba escolhida. */
function AccessPitch({ registering }: { registering: boolean }) {
  return (
    <div className="ax-pitch" key={registering ? "register" : "login"}>
      {registering && TESTING_PHASE ? (
        <>
          <h1>{TESTING_LABEL} de Plus grátis</h1>
          <p>Sem cartão. Depois, você segue no plano gratuito.</p>
        </>
      ) : (
        <>
          <h1>Seu objetivo tem um norte.</h1>
          <p>Preparação para carreiras policiais.</p>
        </>
      )}
      <ul aria-label="O que a plataforma oferece">
        <li>
          <ListChecks aria-hidden="true" /> Questões comentadas
        </li>
        <li>
          <Target aria-hidden="true" /> Simulados por banca
        </li>
        <li>
          <CalendarCheck aria-hidden="true" /> Plano de estudo
        </li>
      </ul>
    </div>
  );
}

function AuthPage() {
  const routeSearch = Route.useSearch();
  const [mode, setMode] = useState<"login" | "register" | "reset">(routeSearch.mode || "login");
  const [recoverySession, setRecoverySession] = useState(false);
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [login, setLogin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  /** Login feito neste formulário: o próprio formulário avisa, o listener de sessão fica quieto. */
  const manualAuth = useRef(false);
  const navigate = useNavigate();
  /** E-mail aguardando confirmação (tela de boas-vindas após cadastro). */
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  /** E-mail de login recusado por falta de confirmação (mostra botão de reenvio). */
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  /** Login recusado por credenciais inválidas: oferece ir direto ao cadastro. */
  const [offerRegister, setOfferRegister] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (formError) errorRef.current?.focus();
  }, [formError]);

  useEffect(() => {
    setShowPin(false);
    setFormError(null);
    setUnconfirmedEmail(null);
    setOfferRegister(false);
  }, [mode]);

  // Entrada automática: ao confirmar o e-mail (link volta para /auth ou outra aba confirma),
  // a sessão chega aqui e o aluno é levado direto ao painel.
  useEffect(() => {
    let active = true;
    void completeEmailAuthCallback().then(({ session, error, recovery }) => {
      if (!active) return;
      const failure = routeSearch.callbackError ?? error;
      if (failure) {
        setFormError(callbackErrorMessage(failure));
        return;
      }
      if (routeSearch.recovery || recovery) {
        setMode("reset");
        setRecoverySession(!!session);
      } else if (session) navigate({ ...takeAfterAuth(), replace: true } as never);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) {
        setRecoverySession(true);
        setMode("reset");
        return;
      }
      if (routeSearch.recovery || isEmailRecoveryPending() || routeSearch.callbackError) return;
      if (event === "SIGNED_IN" && session) {
        // Entrada sem passar pelo formulário = clique no link de confirmação (outra aba ou e-mail).
        if (!manualAuth.current && !routeSearch.reason) {
          toast.success("E-mail confirmado! Seu acesso Plus está liberado.", {
            id: "auth-welcome",
            description: TESTING_PHASE
              ? `Revogamos as licenças pagas: você tem ${TESTING_LABEL} do plano Plus, de graça e sem cartão. Bem-vindo à sua área de estudos da Norte Concursos. Vamos começar?`
              : "Bem-vindo à sua área de estudos da Norte Concursos.",
            duration: 8000,
          });
        }
        // No login pelo formulário quem leva ao painel é o próprio envio (evita navegar duas vezes).
        if (!manualAuth.current) navigate(takeAfterAuth() as never);
      }
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [navigate, routeSearch.recovery, routeSearch.callbackError, routeSearch.reason]);
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const resendConfirmation = async (target: string) => {
    if (cooldown > 0 || resending) return;
    setResending(true);
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: target,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      if (error) throw error;
      toast.success(`Novo e-mail de confirmação enviado para ${target}.`);
      setCooldown(60);
    } catch (error: unknown) {
      toast.error(friendlyAuthError(error));
    } finally {
      setResending(false);
    }
  };

  const normalizeCpf = (value: string) => value.replace(/\D/g, "").slice(0, 11);
  const formatCpf = (value: string) => {
    const digits = normalizeCpf(value);
    return digits
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1-$2");
  };

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setOfferRegister(false);
    setIsLoading(true);
    try {
      if (mode === "register") {
        // Cadastro completo: todos os dados são obrigatórios para criar a conta.
        const fullName = name.trim().replace(/\s+/g, " ");
        if (fullName.split(" ").filter((part) => part.length >= 2).length < 2)
          throw new Error("Informe seu nome completo (nome e sobrenome).");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
          throw new Error("Informe um e-mail válido.");
        const cpfDigits = normalizeCpf(cpf);
        if (!validateCPF(cpfDigits)) throw new Error("CPF inválido. Confira os números.");
        if (pin.length < 8) throw new Error("A senha precisa ter pelo menos 8 caracteres.");
        if (!acceptedTerms)
          throw new Error("Aceite os termos de uso e a política de privacidade para continuar.");
        const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password: pin,
          options: {
            data: { full_name: normalizeUppercase(fullName), cpf: cpfDigits },
            emailRedirectTo: `${window.location.origin}/auth`,
          },
        });
        if (error) throw error;
        if (data.session) {
          toast.success("Conta criada! Seu acesso Plus está liberado.", {
            id: "auth-welcome",
            description: TESTING_PHASE
              ? `Revogamos as licenças pagas: você tem ${TESTING_LABEL} do plano Plus, de graça e sem cartão. Hoje é um ótimo dia para começar: monte seu plano de estudos e já treine suas primeiras questões.`
              : "Organize seu primeiro plano de estudos e já comece a treinar.",
            duration: 8000,
          });
          navigate(takeAfterAuth() as never);
        } else {
          setPendingEmail(email.trim().toLowerCase());
          setCooldown(60);
        }
      } else {
        // Contas antigas entram pelo CPF (e-mail interno); contas novas, pelo e-mail real.
        const id = login.trim();
        let loginEmail = id.toLowerCase();
        if (!id.includes("@")) {
          const cpfDigits = normalizeCpf(id);
          if (!validateCPF(cpfDigits)) throw new Error("CPF inválido. Confira os números.");
          // CPF é compatibilidade com contas antigas; nunca resolve ou expõe o e-mail real.
          loginEmail = `${cpfDigits}@norteconcurso.local`;
        }
        manualAuth.current = true;
        const { error } = await supabase.auth.signInWithPassword({
          email: loginEmail,
          password: pin,
        });
        if (error) {
          if (
            /email not confirmed/i.test(error.message) &&
            loginEmail.includes("@") &&
            !loginEmail.endsWith(".local")
          ) {
            setUnconfirmedEmail(loginEmail);
          }
          manualAuth.current = false;
          if (/invalid login credentials/i.test(error.message)) setOfferRegister(true);
          throw error;
        }
        if (!routeSearch.reason) {
          toast.success("Bem-vindo de volta", {
            id: "auth-welcome",
            icon: <ShieldCheck aria-hidden="true" size={17} />,
            className: "auth-session-toast",
            duration: 3500,
            closeButton: false,
          });
        }
        navigate(takeAfterAuth() as never);
      }
    } catch (error: unknown) {
      setFormError(friendlyAuthError(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="ax">
      <div className="ax-win">
        <aside className="ax-side" aria-label="Norte Concursos">
          <picture>
            <source media="(min-width: 861px)" srcSet={authPortrait} width={941} height={1672} />
            <img
              src={authComposition}
              alt="Distintivo Carreiras Policiais"
              width={1440}
              height={600}
              fetchPriority="high"
            />
          </picture>
          <Link to="/" aria-label="Norte Concursos, página inicial">
            <NorteBrand light />
          </Link>
          <AccessPitch registering={mode === "register"} />
        </aside>
        <section className="ax-main" aria-label="Acesso à plataforma">
          <nav aria-label="Navegação de acesso">
            <Link to="/">
              <Home aria-hidden="true" /> Início
            </Link>
            <Link to="/suporte">
              <LifeBuoy aria-hidden="true" /> Precisa de ajuda?
            </Link>
          </nav>
          <div className="ax-body">
            <div className="ax-fit">
              {mode !== "reset" && !pendingEmail && (
                <div className="ax-switch" role="group" aria-label="Tipo de acesso">
                  <button type="button" aria-pressed={mode === "login"} onClick={() => setMode("login")}>
                    <LogIn aria-hidden="true" /> Entrar
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "register"}
                    onClick={() => setMode("register")}
                  >
                    <UserPlus aria-hidden="true" /> Criar conta
                  </button>
                </div>
              )}
              <div className="ax-panel" key={pendingEmail ? "pending" : mode}>
                {mode === "reset" ? (
                  <PasswordRecovery
                    hasSession={recoverySession}
                    onBack={() => {
                      setMode("login");
                      setRecoverySession(false);
                      navigate({ to: "/auth", search: {} });
                    }}
                    onComplete={() => navigate(takeAfterAuth() as never)}
                  />
                ) : pendingEmail ? (
                  <div className="ax-panel" role="status" aria-live="polite">
                    <div className="auth-heading">
                      <h2>Falta só confirmar seu e-mail</h2>
                      <p>
                        Cadastro realizado! Enviamos as instruções para{" "}
                        <strong className="break-all">{pendingEmail}</strong>.
                      </p>
                    </div>
                    <div className="ax-steps">
                      <ol>
                        <li>
                          Abra sua <strong>caixa de entrada</strong> e procure o e-mail de
                          confirmação da Norte Concurso.
                        </li>
                        <li>
                          Não encontrou? Confira também{" "}
                          <strong>Spam, Lixo eletrônico e Promoções</strong>. A mensagem pode levar
                          alguns minutos para chegar.
                        </li>
                        <li>
                          Clique no <strong>link de confirmação</strong> para ativar sua conta e
                          acessar a plataforma.
                        </li>
                      </ol>
                    </div>
                    <p className="ax-note">
                      Após confirmar, você será direcionado à sua área de estudos. Se o acesso não
                      abrir automaticamente, volte aqui e entre com seu e-mail e senha.
                    </p>
                    <button
                      type="button"
                      className="auth-submit"
                      disabled={resending || cooldown > 0}
                      onClick={() => resendConfirmation(pendingEmail)}
                    >
                      {resending ? (
                        <Loader2 className="animate-spin" />
                      ) : cooldown > 0 ? (
                        `Reenviar em ${cooldown}s`
                      ) : (
                        "Reenviar e-mail de confirmação"
                      )}
                    </button>
                    <button
                      type="button"
                      className="auth-link"
                      onClick={() => {
                        setPendingEmail(null);
                        setMode("login");
                      }}
                    >
                      Já confirmei: ir para Entrar
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="auth-heading">
                      <h2>{mode === "login" ? "Acesse sua conta" : "Cadastro gratuito"}</h2>
                      <p>
                        {mode === "login"
                          ? "Use seu e-mail para continuar os estudos."
                          : "Preencha seus dados para começar a estudar."}
                      </p>
                    </div>
                    {mode === "login" && routeSearch.reason && (
                      <p className="auth-session-notice" role="status">
                        <ShieldCheck aria-hidden="true" size={17} />
                        <span>
                          {routeSearch.reason === "inactive"
                            ? "Sua sessão expirou por inatividade. Entre para continuar."
                            : "Sua conta foi aberta em outro dispositivo. Entre para continuar."}
                        </span>
                      </p>
                    )}
                    <form onSubmit={handleAuth} className="auth-form">
                      {mode === "register" && (
                        <div className="auth-field">
                          <Label htmlFor="name">Nome completo</Label>
                          <div className="auth-field__control">
                            <UserRound />
                            <Input
                              id="name"
                              autoComplete="name"
                              autoCapitalize="characters"
                              className="uppercase placeholder:normal-case"
                              placeholder="Nome e sobrenome"
                              minLength={5}
                              value={name}
                              onChange={(e) => setName(normalizeUppercase(e.target.value))}
                              required
                            />
                          </div>
                        </div>
                      )}
                      {mode === "register" && (
                        <div className="auth-field">
                          <Label htmlFor="email">E-mail</Label>
                          <div className="auth-field__control">
                            <Mail />
                            <Input
                              id="email"
                              type="email"
                              autoComplete="email"
                              placeholder="seuemail@exemplo.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      )}
                      <div className={mode === "register" ? "auth-row" : "contents"}>
                        <div className="auth-field">
                          <Label htmlFor="cpf">{mode === "register" ? "CPF" : "E-mail"}</Label>
                          <div className="auth-field__control">
                            {mode === "register" ? <IdCard /> : <Mail />}
                            <Input
                              id="cpf"
                              inputMode={mode === "register" ? "numeric" : "email"}
                              autoComplete="username"
                              {...(formError
                                ? { "aria-invalid": true, "aria-describedby": "auth-error" }
                                : {})}
                              placeholder={
                                mode === "register" ? "000.000.000-00" : "seuemail@exemplo.com"
                              }
                              value={mode === "register" ? cpf : login}
                              onChange={(e) =>
                                mode === "register"
                                  ? setCpf(formatCpf(e.target.value))
                                  : setLogin(e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="auth-field">
                          <div>
                            <Label htmlFor="pin">Senha</Label>
                            {mode === "login" && (
                              <button
                                type="button"
                                className="auth-link"
                                onClick={() => setMode("reset")}
                              >
                                Esqueci minha senha
                              </button>
                            )}
                          </div>
                          <div className="auth-field__control">
                            <Lock />
                            <Input
                              id="pin"
                              type={showPin ? "text" : "password"}
                              autoComplete={mode === "login" ? "current-password" : "new-password"}
                              {...(formError
                                ? { "aria-invalid": true, "aria-describedby": "auth-error" }
                                : {})}
                              placeholder={
                                mode === "register" ? "8 ou mais caracteres" : "Digite sua senha"
                              }
                              minLength={mode === "register" ? 8 : undefined}
                              value={pin}
                              onChange={(e) => setPin(e.target.value)}
                              required
                            />
                            <button
                              type="button"
                              className="auth-field__toggle"
                              aria-label={showPin ? "Ocultar senha" : "Mostrar senha"}
                              onClick={() => setShowPin(!showPin)}
                            >
                              {showPin ? <EyeOff /> : <Eye />}
                            </button>
                          </div>
                        </div>
                      </div>
                      {mode === "register" && (
                        <label className="auth-terms">
                          <Checkbox
                            required
                                                        checked={acceptedTerms}
                            onCheckedChange={(value) => setAcceptedTerms(value === true)}
                          />
                          <span>
                            Aceito os <Link to="/terms">termos de uso</Link> e a{" "}
                            <Link to="/privacy">política de privacidade</Link>.
                          </span>
                        </label>
                      )}
                      {formError && (
                        <div
                          ref={errorRef}
                          id="auth-error"
                          role="alert"
                          tabIndex={-1}
                          className="auth-error"
                        >
                          <AlertCircle />
                          <span>{formError}</span>
                        </div>
                      )}
                      {offerRegister && mode === "login" && (
                        <button
                          type="button"
                          className="auth-link"
                          onClick={() => {
                            const typed = login.trim();
                            if (typed.includes("@")) setEmail(typed.toLowerCase());
                            else if (normalizeCpf(typed).length === 11) setCpf(formatCpf(typed));
                            setMode("register");
                          }}
                        >
                          Ainda não tem conta? Criar conta grátis
                        </button>
                      )}
                      {unconfirmedEmail && (
                        <button
                          type="button"
                          className="auth-link"
                          disabled={resending || cooldown > 0}
                          onClick={() => resendConfirmation(unconfirmedEmail)}
                        >
                          {resending
                            ? "Enviando…"
                            : cooldown > 0
                              ? `E-mail reenviado · novo envio em ${cooldown}s`
                              : "Reenviar e-mail de confirmação"}
                        </button>
                      )}
                      <button type="submit" className="auth-submit" disabled={isLoading}>
                        {isLoading ? (
                          <Loader2 className="animate-spin" />
                        ) : (
                          <>
                            {mode === "login" ? "Entrar" : "Concluir cadastro"}
                            <ArrowRight />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
          <footer className="ax-foot">
            <small>© Norte Concursos · Franc D’nis · Feijó, Acre</small>
            <span>
              <Link to="/terms">Termos</Link>
              <Link to="/privacy">Privacidade</Link>
            </span>
          </footer>
        </section>
      </div>
    </main>
  );
}
