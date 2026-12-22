import { PoliceInsignia } from "@/components/brand/PoliceInsignia";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { SessionIdleGuard } from "./SessionIdleGuard";
import { ArrowRight, Copy, ShieldCheck } from "lucide-react";
import { AppShellSkeleton } from "@/components/dashboard/AppShellSkeleton";
import { NorteBrand } from "@/components/brand/NorteBrand";
import { Button } from "@/components/ui/button";
import { claimSessionTab, type SessionTabState } from "@/lib/sessionTab";
import "@/styles/session-access.css";

/** Block the duplicate before mounting protected screens, timers or the inactivity monitor. */
export function SessionTabGuard({ sessionKey, children }: { sessionKey: string | null; children: ReactNode }) {
  const { pathname } = useLocation();
  const authenticated = sessionKey !== null;
  const [snapshot, setSnapshot] = useState<{ authenticated: boolean; state: SessionTabState }>({ authenticated, state: "checking" });
  const [attempt, setAttempt] = useState(0);
  const state = !authenticated ? "owner" : snapshot.authenticated ? snapshot.state : "checking";
  const setState = (next: SessionTabState) => setSnapshot({ authenticated, state: next });
  useEffect(() => {
    if (!authenticated) { setSnapshot({ authenticated: false, state: "checking" }); return; }
    return claimSessionTab(navigator.locks, next => setSnapshot({ authenticated: true, state: next }), undefined, { silentChecking: attempt > 0 });
  }, [authenticated, attempt]);
  // Aba bloqueada tenta de novo sozinha: quando uma das outras abas fecha,
  // o acesso libera sem o aluno precisar tocar em nada.
  useEffect(() => {
    if (!authenticated || state !== "blocked") return;
    const retry = () => setAttempt(value => value + 1);
    const id = window.setInterval(retry, 5000);
    const onVisible = () => { if (document.visibilityState === "visible") retry(); };
    window.addEventListener("focus", retry);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("focus", retry);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [authenticated, state]);
  // Preserve an in-flight login/recovery form while claiming its new session. Protected
  // routes are never mounted during checking, and blocked tabs mount no idle monitor.
  const authForm = pathname === "/auth" || pathname === "/admin";
  const publicHome = pathname === "/";
  const showChildren = publicHome || state === "owner" || (state === "checking" && authForm);
  const checking = state === "checking";
  const blocked = state === "blocked";
  return (
    <>
      {sessionKey && state === "owner" && <SessionIdleGuard key={sessionKey} sessionKey={sessionKey} />}
      <div style={{ display: checking && !publicHome ? "none" : "contents" }}>{showChildren && children}</div>
      {/* A conferência das abas dura um instante: mantém a tela da abertura em vez de mostrar outra e voltar. */}
      {checking && !publicHome && <div data-session-tab-state="checking"><AppShellSkeleton label="Carregando" /></div>}
      {state !== "owner" && !checking && !publicHome && <main className="session-access" data-session-tab-state={state}>
        <div className="session-access__scene" aria-hidden="true" />
        <div className="session-access__layout">
          <aside className="session-access__editorial" aria-hidden="true">
            <span className="session-access__eyebrow">Norte Concursos · Carreiras policiais</span>
            <div className="session-access__signature">
              <span className="session-access__rule" />
              <p>Sua preparação,<br />com foco e segurança.</p>
              <span>Uma direção. A sua conquista.</span>
            </div>
          </aside>
          <section className="session-access__card" aria-labelledby="session-tab-title">
            <NorteBrand className="session-access__brand" />
            <div className="session-access__emblem" aria-hidden="true">
              <span className="session-access__halo" />
              <PoliceInsignia className="session-access__badge" alt="" width="768" height="811" decoding="async" />
              <span className="session-access__badge-shadow" />
            </div>
            <div className="session-access__status">
              {blocked ? <Copy size={14} aria-hidden="true" /> : <ShieldCheck size={14} aria-hidden="true" />}
              <span>{blocked ? "Limite de duas abas" : "Verificação de acesso"}</span>
            </div>
            <div className="session-access__message" role="status" aria-live="polite">
              <h1 id="session-tab-title">
                {blocked ? "Sua conta já está aberta em duas abas" : "Não foi possível verificar suas abas"}
              </h1>
              <p>
                {blocked ? "A conta já está aberta em duas abas deste navegador. Feche uma delas: esta tela libera sozinha em poucos segundos. Sua conta permanece conectada."
                  : "Tente novamente. Se o problema continuar, abra a plataforma em uma versão atualizada do navegador."}
              </p>
            </div>
            <Button className="session-access__retry" onClick={() => { setState("checking"); setAttempt(value => value + 1); }}>Tentar novamente <ArrowRight size={17} aria-hidden="true" /></Button>
            <Link to="/" className="session-access__home">Página inicial</Link>
            <span className="session-access__footer"><ShieldCheck size={13} aria-hidden="true" /> Seu acesso permanece protegido</span>
          </section>
        </div>
      </main>}
    </>
  );
}
