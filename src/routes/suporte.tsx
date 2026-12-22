import { acreDate } from "@/lib/acreTime";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  FileQuestion,
  KeyRound,
  Lightbulb,
  Loader2,
  MessageCircle,
  Plus,
  Search,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PublicPage, useViews, ViewSwitch } from "@/components/landing/PublicPage";
import { addReportLine, searchSupport, SUPPORT_TOPICS, type SupportAnswer } from "@/lib/supportTopics";
import "@/styles/support-desk.css";

export const Route = createFileRoute("/suporte")({
  component: Support,
  head: () => ({ meta: [{ title: "Central de suporte | Norte Concursos" }] }),
});

const VIEWS = [
  ["duvidas", "Respostas"],
  ["pedido", "Enviar pedido"],
] as const;
const ICONS = {
  acesso: KeyRound,
  conteudo: FileQuestion,
  plano: CreditCard,
  privacidade: ShieldCheck,
  sugestao: Lightbulb,
} as Record<string, typeof KeyRound>;
const WHATSAPP = "5568992031340";
const LIMIT = 5000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Support() {
  const [view, setView] = useViews(VIEWS.map(([id]) => id));
  const [topicId, setTopicId] = useState(SUPPORT_TOPICS[0]!.id);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<string | null>(SUPPORT_TOPICS[0]!.answers[0]!.q);
  const [description, setDescription] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [protocol, setProtocol] = useState<string | null>(null);
  const [sendError, setSendError] = useState("");
  const emailField = useRef<HTMLInputElement>(null);
  const reportField = useRef<HTMLTextAreaElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  const topic = SUPPORT_TOPICS.find((item) => item.id === topicId)!;
  const results = searchSupport(search);
  const searching = search.trim().length > 0;
  const emailError = !EMAIL.test(replyEmail.trim());
  const reportError = description.trim().length < 10;

  // "#pedido-privacidade" abre o formulário já no assunto; quem está conectado não digita o e-mail.
  useEffect(() => {
    const wanted = /^#pedido-(\w+)$/.exec(window.location.hash)?.[1];
    const target = SUPPORT_TOPICS.find((item) => item.id === wanted);
    if (target) {
      setTopicId(target.id);
      setOpen(target.answers[0]!.q);
      setView("pedido");
    }
    void supabase.auth
      .getSession()
      .then(({ data }) => setReplyEmail((value) => value || data.session?.user.email || ""))
      .catch(() => undefined);
  }, [setView]);
  useEffect(() => {
    if (protocol) done.current?.focus();
  }, [protocol]);

  const choose = (id: string) => {
    setTopicId(id);
    setSearch("");
    setNote("");
    setOpen(SUPPORT_TOPICS.find((item) => item.id === id)!.answers[0]!.q);
  };
  const report = () =>
    `Norte Concursos: ${topic.request}\n\n${description.trim()}\n\nData: ${acreDate().toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" })}`;
  const copy = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNote(message);
    } catch {
      setNote("O navegador não permitiu copiar.");
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([report()], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "relato-norte-concursos.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    setNote("Relato baixado. Ele ainda não foi enviado.");
  };
  const inform = (item: string) => {
    const text = addReportLine(description, item).slice(0, LIMIT);
    setDescription(text);
    requestAnimationFrame(() => {
      const field = reportField.current;
      if (!field) return;
      const at = text.indexOf(`${item}:`);
      const end = text.indexOf("\n", at);
      field.focus();
      field.setSelectionRange(end < 0 ? text.length : end, end < 0 ? text.length : end);
    });
  };
  async function send(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setChecked(true);
    if (emailError) return emailField.current?.focus();
    if (reportError) return reportField.current?.focus();
    setSending(true);
    setSendError("");
    setNote("");
    try {
      const { data, error } = await supabase.rpc("submit_support_request", {
        p_topic: topic.request,
        p_description: description.trim(),
        p_reply_email: replyEmail.trim().toLowerCase(),
      });
      if (error) throw error;
      setProtocol(String(data));
    } catch {
      setSendError(
        "O pedido não foi enviado. Confira os dados e a conexão. Há um limite de três pedidos por hora: se já chegou nele, aguarde ou use o WhatsApp. Seu relato continua aqui.",
      );
    } finally {
      setSending(false);
    }
  }
  const restart = () => {
    setProtocol(null);
    setDescription("");
    setChecked(false);
    setNote("");
  };
  const whatsapp = `https://wa.me/${WHATSAPP}${description.trim() ? `?text=${encodeURIComponent(report())}` : ""}`;

  const answer = (item: SupportAnswer, from?: string) => (
    <li key={item.q} data-open={open === item.q || undefined}>
      <button
        type="button"
        aria-expanded={open === item.q}
        onClick={() => setOpen(open === item.q ? null : item.q)}
      >
        <span>
          {item.q}
          {from && <small>{from}</small>}
        </span>
        <ChevronDown aria-hidden="true" />
      </button>
      {open === item.q && (
        <div>
          <p>{item.a}</p>
          {item.link && (
            <Link to={item.link.to} {...(item.link.hash ? { hash: item.link.hash } : {})}>
              {item.link.label} <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </li>
  );

  return (
    <PublicPage page="/suporte" name="desk">
      <aside className="su-side">
        <h1>Como podemos ajudar?</h1>
        <label className="su-search" htmlFor="support-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Buscar nas respostas</span>
          <input
            id="support-search"
            type="search"
            placeholder="Buscar uma resposta"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setView("duvidas");
            }}
            aria-controls="duvidas"
          />
          {searching && (
            <button type="button" aria-label="Limpar busca" onClick={() => setSearch("")}>
              <X aria-hidden="true" />
            </button>
          )}
        </label>
        <nav aria-label="Assuntos">
          <ul>
            {SUPPORT_TOPICS.map((item) => {
              const Icon = ICONS[item.id]!;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={!searching && item.id === topicId ? "true" : undefined}
                    onClick={() => choose(item.id)}
                  >
                    <Icon aria-hidden="true" /> {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <a className="su-whats" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" />
          <span>
            WhatsApp <b>(68) 99203-1340</b>
          </span>
        </a>
      </aside>

      <ViewSwitch label="Opções de suporte" options={VIEWS} value={view} onChange={setView} />

      <section
        id="duvidas"
        className="su-answers"
        data-active={view === "duvidas" || undefined}
        aria-labelledby="faq-title"
      >
        <h2 id="faq-title" aria-live="polite">
          {searching
            ? `${results.length} ${results.length === 1 ? "resposta encontrada" : "respostas encontradas"}`
            : topic.label}
        </h2>
        {searching && results.length === 0 ? (
          <p className="su-empty">Nenhuma resposta fala disso. Conte o que aconteceu e a equipe responde por e-mail.</p>
        ) : (
          <ul>
            {searching
              ? results.map(({ topic: from, item }) => answer(item, from.label))
              : topic.answers.map((item) => answer(item))}
          </ul>
        )}
        <button type="button" className="nh-btn su-next" onClick={() => setView("pedido")}>
          Não resolveu? Enviar pedido
        </button>
        <img src="/media/hero/study-desk.webp" alt="" decoding="async" />
      </section>

      <section
        id="pedido"
        className="su-request"
        data-active={view === "pedido" || undefined}
        aria-labelledby="request-title"
      >
        {protocol ? (
          <div className="su-done">
            <CheckCircle2 aria-hidden="true" />
            <h2 id="request-title" ref={done} tabIndex={-1}>
              Pedido enviado
            </h2>
            <p>
              A equipe responde em <b>{replyEmail.trim().toLowerCase()}</b>. Guarde o protocolo: ele
              identifica o seu pedido.
            </p>
            <code>{protocol}</code>
            <div>
              <button
                type="button"
                className="np-submit"
                onClick={() => void copy(protocol, "Protocolo copiado.")}
              >
                <Copy aria-hidden="true" /> Copiar protocolo
              </button>
              <button type="button" className="nh-btn" onClick={restart}>
                Fazer outro pedido
              </button>
            </div>
            <p role="status">{note}</p>
          </div>
        ) : (
          <form onSubmit={(event) => void send(event)} aria-busy={sending} noValidate>
            <h2 id="request-title">Enviar pedido à equipe</h2>
            <fieldset disabled={sending}>
              <legend className="sr-only">Dados do pedido de suporte</legend>
              <div>
                <label htmlFor="support-topic">Assunto</label>
                <span className="su-select">
                  <select id="support-topic" value={topicId} onChange={(event) => choose(event.target.value)}>
                    {SUPPORT_TOPICS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden="true" />
                </span>
              </div>
              <div>
                <label htmlFor="support-email">E-mail para resposta</label>
                <input
                  id="support-email"
                  ref={emailField}
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={replyEmail}
                  onChange={(event) => setReplyEmail(event.target.value)}
                  placeholder="voce@exemplo.com"
                  aria-invalid={(checked && emailError) || undefined}
                  aria-describedby={checked && emailError ? "support-email-error" : undefined}
                />
                {checked && emailError && (
                  <small id="support-email-error" className="su-error">
                    Informe um e-mail válido.
                  </small>
                )}
              </div>
              <div className="su-report">
                <label htmlFor="support-description">O que aconteceu?</label>
                <div className="su-inform" role="group" aria-label="Incluir no relato">
                  {topic.inform.map((item) => {
                    const used = description.includes(`${item}:`);
                    return (
                      <button key={item} type="button" data-used={used || undefined} onClick={() => inform(item)}>
                        {used ? <CheckCircle2 aria-hidden="true" /> : <Plus aria-hidden="true" />} {item}
                      </button>
                    );
                  })}
                </div>
                <textarea
                  id="support-description"
                  ref={reportField}
                  maxLength={LIMIT}
                  required
                  value={description}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    setNote("");
                  }}
                  placeholder="Conte o que tentou fazer e o que apareceu na tela."
                  aria-invalid={(checked && reportError) || undefined}
                  aria-describedby="support-description-help"
                />
                <small id="support-description-help" className={checked && reportError ? "su-error" : undefined}>
                  <span>
                    {checked && reportError
                      ? "Escreva pelo menos 10 caracteres."
                      : "Não inclua senhas nem dados de cartão."}
                  </span>
                  {description.length > 0 && <span>{description.length.toLocaleString("pt-BR")}/5.000</span>}
                </small>
              </div>
            </fieldset>
            {sendError && (
              <p className="su-alert" role="alert">
                <AlertCircle aria-hidden="true" /> {sendError}
              </p>
            )}
            <button type="submit" className="np-submit" disabled={sending}>
              {sending ? <Loader2 className="np-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
              {sending ? "Enviando pedido…" : "Enviar pedido"}
            </button>
            <div className="su-other">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" /> Continuar no WhatsApp
              </a>
              {description.trim() && (
                <>
                  <button
                    type="button"
                    onClick={() => void copy(report(), "Relato copiado. Ele ainda não foi enviado.")}
                  >
                    <Copy aria-hidden="true" /> Copiar
                  </button>
                  <button type="button" onClick={download}>
                    <Download aria-hidden="true" /> Baixar
                  </button>
                </>
              )}
            </div>
            <p role="status">{note}</p>
            <ol className="su-after" aria-label="Depois de enviar">
              <li>Você recebe um protocolo na hora.</li>
              <li>A equipe lê o relato e confere o que foi informado.</li>
              <li>A resposta chega no e-mail indicado.</li>
            </ol>
          </form>
        )}
      </section>
    </PublicPage>
  );
}
