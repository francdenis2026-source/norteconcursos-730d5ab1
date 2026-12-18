import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, CalendarClock, Car, CarFront, ExternalLink, FileText, Gauge, Gavel, IdCard, Scale, Search, Sparkles, Target } from "lucide-react";
import { CTB_CONFERIDO_EM, CTB_CRIMES, CTB_FONTE, CTB_REGRAS_GERAIS, type CtbCrime } from "@/data/ctbCrimes";
import "@/styles/acre-area-polish.css";
import "@/styles/ctb-panel-v2.css";
import { ContranStudy } from "@/components/library/ContranStudy";
import {
  CATEGORIAS,
  GRAVIDADES,
  INFRACOES,
  PRAZOS,
  SUSPENSAO_PONTOS,
  VELOCIDADES,
  valorMulta,
  type Gravidade,
} from "@/data/ctbPanel";

export const Route = createFileRoute("/dashboard/ctb")({
  component: CtbPanelPage,
  validateSearch: (search: Record<string, unknown>): { tab?: "resolucoes" | undefined; q?: string | undefined } => ({
    tab: search["tab"] === "resolucoes" ? "resolucoes" : undefined,
    q: typeof search["q"] === "string" ? search["q"] : undefined,
  }),
});

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

type Sec = "resumo" | "infracoes" | "pontos" | "velocidade" | "habilitacao" | "prazos" | "crimes" | "resolucoes";

function CtbPanelPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [sec, setSec] = React.useState<Sec>(search.tab === "resolucoes" ? "resolucoes" : "resumo");
  const [q, setQ] = React.useState("");
  const [grav, setGrav] = React.useState<Gravidade | "todas">("todas");
  const [qRes, setQRes] = React.useState(search.q ?? "");
  const [tipo, setTipo] = React.useState<"todos" | CtbCrime["tipo"]>("todos");
  React.useEffect(() => {
    if (search.tab) setSec("resolucoes");
    setQRes(search.q ?? "");
    // O parâmetro inicial (vindo de um link) é lido uma vez e removido da barra de endereço.
    if (search.tab || search.q) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);

  const infracoes = React.useMemo(
    () =>
      INFRACOES.filter(
        (i) =>
          (grav === "todas" || i.gravidade === grav) &&
          (!q || norm(`${i.art} ${i.conduta} ${i.extra ?? ""}`).includes(norm(q))),
      ),
    [q, grav],
  );
  const crimes = CTB_CRIMES.filter((c) => tipo === "todos" || c.tipo === tipo);

  const SECS: { id: Sec; label: string; icon: React.ElementType; n?: number }[] = [
    { id: "resumo", label: "Resumo para a prova", icon: Sparkles },
    { id: "infracoes", label: "Infrações e multas", icon: Gavel, n: INFRACOES.length },
    { id: "pontos", label: "Pontos e suspensão", icon: Gauge },
    { id: "velocidade", label: "Velocidades", icon: Car },
    { id: "habilitacao", label: "Habilitação", icon: IdCard },
    { id: "prazos", label: "Prazos", icon: CalendarClock, n: PRAZOS.length },
    { id: "crimes", label: "Crimes de trânsito", icon: Scale, n: CTB_CRIMES.length },
    { id: "resolucoes", label: "Resoluções do Contran", icon: FileText },
  ];

  return (
    <div className="akd ctbx" style={{ "--ak-tone": "#e0a63a" } as React.CSSProperties}>
      <header className="akd-bar">
        <img src="/media/hero/toolkit.webp" alt="" aria-hidden="true" decoding="async" />
        <Link to="/dashboard/material" className="akx-back"><ArrowLeft aria-hidden="true" size={14} /> Material didático</Link>
        <span className="akd-ico"><CarFront aria-hidden="true" /></span>
        <div className="akx-title">
          <h1>Código de Trânsito Brasileiro</h1>
          <p>Lei nº 9.503/1997 organizada para estudo: multas, pontos, prazos, habilitação, crimes e resoluções do Contran.</p>
        </div>
        <nav className="akx-quick" aria-label="Acesso rápido">
          <a href={CTB_FONTE} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a>
          <Link to="/dashboard/legal-course/$slug" params={{ slug: "transito" }}><BookOpen aria-hidden="true" /> Artigo por artigo</Link>
          <Link to="/dashboard/question-trainer" search={{ subject: "Legislação de Trânsito" } as never} className="akx-primary"><Target aria-hidden="true" /> Praticar questões</Link>
        </nav>
      </header>
      <div className="akd-body">
        <nav className="akd-secs" aria-label="Seções do CTB">
          {SECS.map((item) => {
            const Ico = item.icon;
            return (
              <button key={item.id} type="button" aria-current={sec === item.id || undefined} onClick={() => setSec(item.id)}>
                <span className="ctbx-sec"><Ico aria-hidden="true" size={15} /> {item.label}</span>{item.n ? <small>{item.n}</small> : null}
              </button>
            );
          })}
        </nav>
        <section className="akd-panel" aria-live="polite">
          {sec === "resumo" && (
            <>
              <div className="akd-panel__head"><div><h2>Resumo para a prova</h2><p>Os números que mais caem. Toque em (i) para ver a pegadinha de cada um.</p></div></div>
              <div className="ctbx-grav">
                {(Object.keys(GRAVIDADES) as Gravidade[]).map((g) => (
                  <div key={g} data-g={g}><span>{GRAVIDADES[g].label}</span><b>{brl(GRAVIDADES[g].multa)}</b><small>{GRAVIDADES[g].pontos} pontos</small></div>
                ))}
              </div>
              <div className="ctbx-keys">
                {[
                  { t: "Suspensão por pontos (art. 261)", v: "20 · 30 · 40 pontos", i: "20 pontos com 2+ gravíssimas, 30 com 1 gravíssima e 40 sem gravíssima, em 12 meses. Motorista profissional: 40 pontos sempre (§ 5º)." },
                  { t: "Embriaguez: crime (art. 306)", v: "6 dg/L de sangue ou 0,3 mg/L de ar", i: "Também basta comprovar sinais de alteração psicomotora; vídeo e testemunha valem como prova (§ 2º)." },
                  { t: "Excesso de velocidade (art. 218)", v: "até 20% · 20–50% · acima de 50%", i: "Média, grave e gravíssima (multa 3 vezes e suspensão)." },
                  { t: "Permissão para Dirigir (art. 148)", v: "1 ano", i: "Recebe a CNH quem, no período, não cometer infração grave ou gravíssima nem for reincidente em média." },
                  { t: "Desconto da multa (art. 284)", v: "80% ou 60%", i: "Pague 80% até o vencimento; 60% com adesão ao sistema eletrônico sem defesa nem recurso." },
                  { t: "Suspensão judicial (art. 293)", v: "2 meses a 5 anos", i: "Após o trânsito em julgado, a CNH é entregue em 48 horas; não entregar é crime (art. 307, parágrafo único)." },
                  { t: "Homicídio culposo com álcool (art. 302, § 3º)", v: "Reclusão de 5 a 8 anos", i: "Reclusão, não detenção; não cabe a substituição do art. 44, I, do CP (art. 312-B)." },
                  { t: "Socorro à vítima (art. 301)", v: "Sem flagrante e sem fiança", i: "Só para quem presta pronto e integral socorro." },
                ].map((k) => (
                  <details key={k.t} className="ctbx-key">
                    <summary><span><small>{k.t}</small><b>{k.v}</b></span><i aria-hidden="true">i</i></summary>
                    <p>{k.i}</p>
                  </details>
                ))}
              </div>
            </>
          )}
          {sec === "infracoes" && (
            <>
              <div className="akd-panel__head"><div><h2>Infrações e multas</h2><p>Valores do art. 258 e pontos do art. 259. Multas com fator multiplicam o valor-base.</p></div></div>
              <div className="ctbx-filters">
                <label className="ctbx-search"><Search aria-hidden="true" size={15} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar infração (ex.: celular, cinto, art. 218)" aria-label="Buscar infração do CTB" /></label>
                <div className="ctbx-chips" role="group" aria-label="Gravidade">
                  <button type="button" aria-pressed={grav === "todas"} onClick={() => setGrav("todas")}>Todas</button>
                  {(Object.keys(GRAVIDADES) as Gravidade[]).map((g) => (
                    <button key={g} type="button" data-g={g} aria-pressed={grav === g} onClick={() => setGrav(g)}>{GRAVIDADES[g].label}</button>
                  ))}
                </div>
              </div>
              <ul className="ctbx-rows">
                {infracoes.map((i) => (
                  <li key={`${i.art}-${i.conduta}`} data-g={i.gravidade}>
                    <span className="ctbx-art">art. {i.art}</span>
                    <span className="ctbx-txt"><b>{i.conduta}</b>{i.extra ? <small>{i.extra}</small> : null}</span>
                    <span className="ctbx-tag">{GRAVIDADES[i.gravidade].label}</span>
                    <span className="ctbx-val">{brl(valorMulta(i))}<small>{GRAVIDADES[i.gravidade].pontos} pts</small></span>
                  </li>
                ))}
                {!infracoes.length && <li className="akx-note">Nenhuma infração encontrada.</li>}
              </ul>
            </>
          )}
          {sec === "pontos" && (
            <>
              <div className="akd-panel__head"><div><h2>Suspensão por pontos (art. 261)</h2><p>Contagem em 12 meses. Suspensão de 6 meses a 1 ano; reincidência em 12 meses: 8 meses a 2 anos.</p></div></div>
              <ul className="ctbx-rows">
                {SUSPENSAO_PONTOS.map((s) => (
                  <li key={s.pontos}><span className="ctbx-big">{s.pontos}</span><span className="ctbx-txt"><b>{s.quando}</b><small>pontos em 12 meses</small></span></li>
                ))}
              </ul>
              <p className="akd-foot">Quem exerce atividade remunerada ao veículo é suspenso ao atingir 40 pontos, qualquer que seja a natureza das infrações (art. 261, § 5º).</p>
            </>
          )}
          {sec === "velocidade" && (
            <>
              <div className="akd-panel__head"><div><h2>Velocidade máxima sem sinalização (art. 61)</h2><p>Onde houver placa, vale o limite da placa.</p></div></div>
              <ul className="ctbx-rows ctbx-rows--2">
                {VELOCIDADES.map((v) => (
                  <li key={v.via}><span className="ctbx-txt"><b>{v.via}</b></span><span className="ctbx-val">{v.limite}</span></li>
                ))}
              </ul>
              <p className="akd-foot">Excesso (art. 218): até 20% acima é média; de 20% a 50% é grave; acima de 50% é gravíssima, com multa 3 vezes e suspensão.</p>
            </>
          )}
          {sec === "habilitacao" && (
            <>
              <div className="akd-panel__head"><div><h2>Categorias de habilitação (arts. 143 a 145)</h2><p>Formação e documentos seguem a Resolução Contran nº 1.020/2025.</p></div></div>
              <ul className="ctbx-rows">
                {CATEGORIAS.map((c) => (
                  <li key={c.cat}><span className="ctbx-big">{c.cat}</span><span className="ctbx-txt"><b>{c.descricao}</b></span></li>
                ))}
              </ul>
            </>
          )}
          {sec === "prazos" && (
            <>
              <div className="akd-panel__head"><div><h2>Prazos e números-chave</h2><p>Os prazos mais cobrados, com o artigo de referência.</p></div></div>
              <ul className="ctbx-rows ctbx-rows--2">
                {PRAZOS.map((p) => (
                  <li key={p.item}><span className="ctbx-txt"><b>{p.item}</b><small>art. {p.art}</small></span><span className="ctbx-val">{p.valor}</span></li>
                ))}
              </ul>
            </>
          )}
          {sec === "crimes" && (
            <>
              <div className="akd-panel__head">
                <div><h2>Crimes de trânsito (arts. 302 a 312)</h2><p>Penas conferidas no texto compilado da Lei 9.503/1997 em {CTB_CONFERIDO_EM}. Toque em (i) para a dica de prova.</p></div>
              </div>
              <div className="ctbx-chips" role="group" aria-label="Tipo de crime">
                {([["todos", "Todos"], ["dano", "De dano"], ["perigo", "De perigo"], ["processual", "Contra a justiça"]] as const).map(([k, l]) => (
                  <button key={k} type="button" aria-pressed={tipo === k} onClick={() => setTipo(k)}>{l}</button>
                ))}
              </div>
              <div className="ctbx-crimes">
                {crimes.map((c) => (
                  <article key={c.art} data-t={c.tipo}>
                    <header><span className="ctbx-art">art. {c.art}</span><h3>{c.nome}</h3></header>
                    <p className="ctbx-pena">{c.pena}</p>
                    <details className="akd-i"><summary><i aria-hidden="true">i</i> Dica de prova</summary><p>{c.dica}</p></details>
                  </article>
                ))}
              </div>
              <details className="ctbx-rules">
                <summary>Disposições gerais dos crimes (arts. 291 a 312-A)</summary>
                <ul>{CTB_REGRAS_GERAIS.map((r) => <li key={r.art}><b>art. {r.art} · {r.titulo}.</b> {r.texto}</li>)}</ul>
              </details>
            </>
          )}
          {sec === "resolucoes" && (
            <>
              <div className="akd-panel__head"><div><h2>Resoluções do Contran</h2><p>As normas complementares mais cobradas.</p></div></div>
              <label className="ctbx-search"><Search aria-hidden="true" size={15} /><input value={qRes} onChange={(e) => setQRes(e.target.value)} placeholder="Buscar resolução, assunto ou palavra-chave" aria-label="Buscar resolução do CONTRAN" /></label>
              <div className="ctbx-res"><ContranStudy query={qRes} /></div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
