import { acreDate } from "@/lib/acreTime";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Copy,
  Download,
  Send,
  Search,
  ChevronDown,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PublicPage, useViews, ViewSwitch } from "@/components/landing/PublicPage";

export const Route = createFileRoute("/suporte")({
  component: Support,
  head: () => ({ meta: [{ title: "Central de suporte | Norte Concursos" }] }),
});
const FAQ = [
  [
    "Por onde começo a estudar?",
    "Escolha a carreira e o edital, resolva um diagnóstico e priorize os assuntos em que precisa evoluir. Alterne treino de questões, revisão e simulados para acompanhar seu progresso.",
  ],
  [
    "Posso experimentar antes de criar uma conta?",
    "Sim. O desafio diário oferece uma primeira experiência de resolução. O acesso de visitante tem limites; uma conta permite acessar a sua área de estudos conforme os recursos disponíveis.",
  ],
  [
    "Encontrei uma questão com erro. Como relatar?",
    "Em Enviar pedido, selecione ‘Conteúdo ou gabarito’. Inclua o identificador da questão, a alternativa ou trecho questionado e uma fonte oficial, quando houver. Para legislação, informe também a data da consulta.",
  ],
  [
    "Não consigo entrar na minha conta.",
    "Entre com o e-mail cadastrado e a senha. Contas antigas também aceitam CPF. Se esqueceu a senha, use “Esqueci minha senha” na tela de acesso. Tente novamente em uma janela privada para descartar uma sessão antiga. Nunca compartilhe sua senha no relato de suporte.",
  ],
  [
    "Meu acesso ao plano está diferente do esperado.",
    "Confira a conta usada na contratação e as informações do plano. Prepare um relato indicando o recurso esperado e o que aparece na tela. Não inclua dados de cartão ou senha.",
  ],
  [
    "Como trato uma solicitação sobre meus dados?",
    "Revise primeiro a página de Privacidade. Se precisar de orientação adicional, escolha ‘Privacidade e dados’ no relato e descreva a solicitação usando apenas as informações necessárias.",
  ],
];
const VIEWS = [
  ["duvidas", "Dúvidas frequentes"],
  ["pedido", "Enviar pedido"],
] as const;
const TOPICS = [
  "Acesso à conta",
  "Conteúdo ou gabarito",
  "Plano e assinatura",
  "Privacidade e dados",
  "Sugestão de melhoria",
];

function Support() {
  const [view, setView] = useViews(VIEWS.map(([id]) => id));
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("Acesso à conta");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [protocol, setProtocol] = useState<string | null>(null);
  const [sendError, setSendError] = useState("");
  async function send() {
    if (sending || protocol) return;
    setSending(true);
    setSendError("");
    try {
      const { data, error } = await supabase.rpc("submit_support_request", {
        p_topic: topic,
        p_description: description.trim(),
        p_reply_email: replyEmail.trim().toLowerCase(),
      });
      if (error) throw error;
      setProtocol(String(data));
      setStatus("Pedido enviado à central de atendimento. Guarde o protocolo abaixo.");
    } catch {
      setSendError(
        "Não foi possível enviar. Confira os dados; se já enviou três pedidos nesta hora, aguarde. Seu relato continua disponível para copiar ou baixar.",
      );
    } finally {
      setSending(false);
    }
  }
  const email = import.meta.env["VITE_SUPPORT_EMAIL"] as string | undefined;
  const report = () =>
    `Norte Concursos — ${topic}\n\n${description.trim()}\n\nData: ${acreDate().toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" })}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(report());
      setStatus("Relato copiado. Ele ainda não foi enviado.");
    } catch {
      setStatus("Não foi possível copiar. Use a opção de baixar o relato.");
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([report()], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "relato-norte-concursos.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus("Relato baixado. Ele ainda não foi enviado.");
  };
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const matchingFaq = FAQ.filter((item) =>
    normalize(item.join(" ")).includes(normalize(search.trim())),
  );
  const canSend =
    !sending &&
    !protocol &&
    description.trim().length >= 10 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyEmail.trim());
  return (
    <PublicPage page="/suporte" name="support">
      <ViewSwitch label="Opções de suporte" options={VIEWS} value={view} onChange={setView} />
      <section id="duvidas" data-active={view === "duvidas" || undefined} aria-labelledby="faq-title">
        <h1 id="faq-title">Como podemos ajudar?</h1>
        <label className="np-search" htmlFor="support-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Buscar nas perguntas frequentes</span>
          <input
            id="support-search"
            type="search"
            placeholder="Busque por acesso, plano, questões…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-controls="support-faq-list"
          />
        </label>
        <div className="np-faq" id="support-faq-list">
          {matchingFaq.map(([question, answer], i) => (
            <details key={question} name="faq" open={i === 0}>
              <summary>
                {question}
                <ChevronDown aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
          {matchingFaq.length === 0 && (
            <p role="status">
              Não encontramos uma resposta para essa busca. Descreva sua dúvida em Enviar pedido.
            </p>
          )}
        </div>
        <nav aria-label="Atalhos de ajuda">
          <Link to="/auth">Recuperar meu acesso</Link>
          <Link to="/privacy">Política de privacidade</Link>
          <a href="https://wa.me/5568992031340" target="_blank" rel="noopener noreferrer">
            WhatsApp (68) 99203-1340
          </a>
        </nav>
      </section>
      <section id="pedido" data-active={view === "pedido" || undefined} aria-labelledby="request-title">
        <h2 id="request-title">Enviar pedido à equipe</h2>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canSend) void send();
          }}
          aria-busy={sending}
        >
          <fieldset disabled={sending || !!protocol}>
            <legend className="sr-only">Dados do pedido de suporte</legend>
            <div>
              <label htmlFor="support-topic">Assunto</label>
              <select
                id="support-topic"
                value={topic}
                onChange={(event) => {
                  setTopic(event.target.value);
                  setStatus("");
                }}
              >
                {TOPICS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="support-email">E-mail para retorno</label>
              <input
                id="support-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                value={replyEmail}
                onChange={(event) => setReplyEmail(event.target.value)}
                placeholder="voce@exemplo.com"
              />
            </div>
            <div className="np-field--grow">
              <label htmlFor="support-description">O que aconteceu?</label>
              <textarea
                id="support-description"
                minLength={10}
                maxLength={5000}
                required
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  setStatus("");
                }}
                placeholder="Informe a tela, o que tentou fazer e o resultado. Se for uma questão, inclua o código e a fonte consultada."
                aria-describedby="support-description-help"
              />
              <small id="support-description-help">
                <span>De 10 a 5.000 caracteres. Não inclua senhas nem dados de cartão.</span>
                <span>{description.length.toLocaleString("pt-BR")}/5.000</span>
              </small>
            </div>
          </fieldset>
          <div className="np-support__actions">
            <button type="submit" className="np-submit" disabled={!canSend}>
              {sending ? (
                <Loader2 className="np-spin" aria-hidden="true" />
              ) : protocol ? (
                <CheckCircle2 aria-hidden="true" />
              ) : (
                <Send aria-hidden="true" />
              )}
              {protocol ? "Pedido enviado" : sending ? "Enviando pedido…" : "Enviar pedido"}
            </button>
            <button type="button" className="nh-btn" disabled={!description.trim()} onClick={copy}>
              <Copy aria-hidden="true" /> Copiar
            </button>
            <button type="button" className="nh-btn" disabled={!description.trim()} onClick={download}>
              <Download aria-hidden="true" /> Baixar
            </button>
          </div>
        </form>
        <div role="status" aria-atomic="true">
          {status && <p>{status}</p>}
          {protocol && (
            <p>
              Protocolo <strong>{protocol}</strong>
            </p>
          )}
        </div>
        {sendError && (
          <p className="np-error" role="alert">
            {sendError}
          </p>
        )}
        {email && (
          <a
            href={`mailto:${email}?subject=${encodeURIComponent(`Norte Concursos — ${topic}`)}&body=${encodeURIComponent(description)}`}
          >
            Abrir e-mail para o suporte
          </a>
        )}
      </section>
    </PublicPage>
  );
}
