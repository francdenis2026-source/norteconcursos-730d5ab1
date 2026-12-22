import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, CalendarClock, Car, ChevronDown, ExternalLink, Eye, EyeOff, FileText, Gauge, Gavel, IdCard, Scale, Search, Sparkles, Target, X } from "lucide-react";
import { CTB_CONFERIDO_EM, CTB_CRIMES, CTB_FONTE, CTB_REGRAS_GERAIS, type CtbCrime } from "@/data/ctbCrimes";
import "@/styles/library-explorer.css";
import "@/styles/exam-desk.css";
import "@/styles/ctb-window.css";
import { SmartBackLink } from "@/components/dashboard/SmartBackLink";
import { RailHead, useRail } from "@/components/library/RailHead";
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

const NIVEIS = Object.keys(GRAVIDADES) as Gravidade[];

const RESUMO = [
  { t: "Suspensão por pontos (art. 261)", v: "20 · 30 · 40 pontos", i: "20 pontos com 2+ gravíssimas, 30 com 1 gravíssima e 40 sem gravíssima, em 12 meses. Motorista profissional: 40 pontos sempre (§ 5º)." },
  { t: "Embriaguez: crime (art. 306)", v: "6 dg/L de sangue ou 0,3 mg/L de ar", i: "Também basta comprovar sinais de alteração psicomotora; vídeo e testemunha valem como prova (§ 2º)." },
  { t: "Excesso de velocidade (art. 218)", v: "até 20% · 20–50% · acima de 50%", i: "Média, grave e gravíssima (multa 3 vezes e suspensão)." },
  { t: "Permissão para Dirigir (art. 148)", v: "1 ano", i: "Recebe a CNH quem, no período, não cometer infração grave ou gravíssima nem for reincidente em média." },
  { t: "Desconto da multa (art. 284)", v: "80% ou 60%", i: "Pague 80% até o vencimento; 60% com adesão ao sistema eletrônico sem defesa nem recurso." },
  { t: "Suspensão judicial (art. 293)", v: "2 meses a 5 anos", i: "Após o trânsito em julgado, a CNH é entregue em 48 horas; não entregar é crime (art. 307, parágrafo único)." },
  { t: "Homicídio culposo com álcool (art. 302, § 3º)", v: "Reclusão de 5 a 8 anos", i: "Reclusão, não detenção; não cabe a substituição do art. 44, I, do CP (art. 312-B)." },
  { t: "Socorro à vítima (art. 301)", v: "Sem flagrante e sem fiança", i: "Só para quem presta pronto e integral socorro." },
];

const INTRO: Record<Sec, { titulo: string; texto: string }> = {
  resumo: { titulo: "Resumo para a prova", texto: "Os números que mais caem e a pegadinha de cada um." },
  infracoes: { titulo: "Infrações e multas", texto: "Valores do art. 258 e pontos do art. 259. Multas com fator multiplicam o valor-base." },
  pontos: { titulo: "Suspensão por pontos (art. 261)", texto: "Contagem em 12 meses. Suspensão de 6 meses a 1 ano; reincidência em 12 meses: 8 meses a 2 anos." },
  velocidade: { titulo: "Velocidade máxima sem sinalização (art. 61)", texto: "Onde houver placa, vale o limite da placa." },
  habilitacao: { titulo: "Categorias de habilitação (arts. 143 a 145)", texto: "Formação e documentos seguem a Resolução Contran nº 1.020/2025." },
  prazos: { titulo: "Prazos e números-chave", texto: "Os prazos mais cobrados, com o artigo de referência." },
  crimes: { titulo: "Crimes de trânsito (arts. 302 a 312)", texto: `Penas conferidas no texto compilado da Lei 9.503/1997 em ${CTB_CONFERIDO_EM}.` },
  resolucoes: { titulo: "Resoluções do Contran", texto: "As normas complementares mais cobradas." },
};

function Infracoes({ itens }: { itens: typeof INFRACOES }) {
  return (
    <ul className="ct-rows">
      {itens.map((i) => (
        <li key={`${i.art}-${i.conduta}`}>
          <small className="ct-art">art. {i.art}</small>
          <span className="ct-txt"><b>{i.conduta}</b>{i.extra ? <small>{i.extra}</small> : null}</span>
          <span className="ct-level" data-g={i.gravidade}>{GRAVIDADES[i.gravidade].label}</span>
          <span className="ct-val"><b>{brl(valorMulta(i))}</b><small>{GRAVIDADES[i.gravidade].pontos} pontos</small></span>
        </li>
      ))}
    </ul>
  );
}

function Crimes({ itens }: { itens: typeof CTB_CRIMES }) {
  return (
    <div className="ct-crimes">
      {itens.map((c) => (
        <details key={c.art} name="ct-crime">
          <summary>
            <small className="ct-art">art. {c.art}</small>
            <span className="ct-txt"><b>{c.nome}</b><small>{c.pena}</small></span>
            <ChevronDown aria-hidden="true" />
          </summary>
          <p>{c.dica}</p>
        </details>
      ))}
    </div>
  );
}

function CtbPanelPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const rail = useRail("ctb");
  const [step, setStep] = React.useState<"rail" | "detail">("detail");
  const [sec, setSec] = React.useState<Sec>(search.tab === "resolucoes" ? "resolucoes" : "resumo");
  const [q, setQ] = React.useState(search.q ?? "");
  const [grav, setGrav] = React.useState<Gravidade | "todas">("todas");
  const [tipo, setTipo] = React.useState<"todos" | CtbCrime["tipo"]>("todos");
  // Modo de memória: os valores ficam cobertos até o aluno tocar em cada um.
  const [cobrir, setCobrir] = React.useState(false);
  const [vistos, setVistos] = React.useState<string[]>([]);
  const pane = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (search.tab) setSec("resolucoes");
    if (search.q) setQ(search.q);
    // O parâmetro inicial (vindo de um link) é lido uma vez e removido da barra de endereço.
    if (search.tab || search.q) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  React.useEffect(() => { pane.current?.scrollTo({ top: 0 }); }, [sec, q, grav, tipo]);

  const termo = norm(q.trim());
  const buscando = !!termo && sec !== "resolucoes";
  const achados = React.useMemo(() => {
    const bate = (texto: string) => norm(texto).includes(termo);
    return buscando
      ? {
          infracoes: INFRACOES.filter((i) => bate(`art. ${i.art} ${i.conduta} ${i.extra ?? ""}`)),
          crimes: CTB_CRIMES.filter((c) => bate(`art. ${c.art} ${c.nome} ${c.pena} ${c.dica}`)),
          prazos: PRAZOS.filter((p) => bate(`${p.item} ${p.valor} art. ${p.art}`)),
        }
      : { infracoes: [], crimes: [], prazos: [] };
  }, [termo, buscando]);
  const total = achados.infracoes.length + achados.crimes.length + achados.prazos.length;

  const ir = (id: Sec) => {
    setSec(id);
    setQ("");
    setVistos([]);
    setStep("detail");
  };
  const valor = (id: string, texto: string) =>
    cobrir && !vistos.includes(id) ? (
      <button type="button" className="ct-hide" onClick={() => setVistos((v) => [...v, id])}>
        Mostrar resposta
      </button>
    ) : (
      <b>{texto}</b>
    );
  const prazos = (itens: typeof PRAZOS) => (
    <ul className="ct-rows ct-rows--two">
      {itens.map((p) => (
        <li key={p.item}>
          <span className="ct-txt"><b>{p.item}</b><small>art. {p.art}</small></span>
          <span className="ct-val">{valor(p.item, p.valor)}</span>
        </li>
      ))}
    </ul>
  );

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
  const intro = buscando
    ? { titulo: `Resultados para “${q.trim()}”`, texto: total ? `${total} ${total === 1 ? "item" : "itens"} em infrações, crimes e prazos.` : "Nada encontrado. Tente o número do artigo ou outra palavra." }
    : INTRO[sec];

  return (
    <div className="lx sd ct" data-step={step} data-rail={rail.mini ? "mini" : undefined}>
      <div className="lx-bar">
        <SmartBackLink to="/dashboard/material" className="lx-tool ct-back" aria-label="Voltar à tela anterior">
          <ArrowLeft aria-hidden="true" /> <span>Voltar</span>
        </SmartBackLink>
        <h1>Código de Trânsito Brasileiro</h1>
        <label className="lx-find">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setStep("detail"); }}
            placeholder={sec === "resolucoes" ? "Buscar resolução ou assunto" : "Buscar: celular, cinto, art. 218"}
            aria-label={sec === "resolucoes" ? "Buscar resolução do Contran" : "Buscar infração, crime ou prazo do CTB"}
          />
          {q && <button type="button" aria-label="Limpar a busca" onClick={() => setQ("")}><X aria-hidden="true" /></button>}
        </label>
        <a className="lx-tool" href={CTB_FONTE} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a>
        <Link className="lx-tool" to="/dashboard/legal-course/$slug" params={{ slug: "transito" }}><BookOpen aria-hidden="true" /> Artigo por artigo</Link>
        <Link className="lx-go" to="/dashboard/question-trainer" search={{ subject: "Legislação de Trânsito" } as never}><Target aria-hidden="true" /> Praticar questões</Link>
      </div>
      <div className="lx-body">
        <nav className="lx-rail" aria-label="Seções do CTB">
          <RailHead title="Lei nº 9.503/1997" mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            <ul>
              {SECS.map((item) => (
                <li key={item.id}>
                  <button type="button" title={item.label} aria-current={sec === item.id && !buscando ? "true" : undefined} onClick={() => ir(item.id)}>
                    <item.icon aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.n ? <small>{item.n}</small> : null}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <section className="lx-main" aria-live="polite">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}><ArrowLeft aria-hidden="true" /> Todas as seções</button>
          <header className="ct-head">
            <div>
              <h2>{intro.titulo}</h2>
              <p>{intro.texto}</p>
            </div>
            {!buscando && (sec === "resumo" || sec === "prazos") && (
              <button type="button" className="lx-tool" aria-pressed={cobrir} onClick={() => { setCobrir((v) => !v); setVistos([]); }}>
                {cobrir ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />} {cobrir ? "Mostrar tudo" : "Testar memória"}
              </button>
            )}
            {!buscando && sec === "infracoes" && (
              <div className="sd-seg" role="group" aria-label="Gravidade">
                <button type="button" aria-pressed={grav === "todas"} onClick={() => setGrav("todas")}>Todas</button>
                {NIVEIS.map((g) => (
                  <button key={g} type="button" aria-pressed={grav === g} onClick={() => setGrav(g)}>{GRAVIDADES[g].label}</button>
                ))}
              </div>
            )}
            {!buscando && sec === "crimes" && (
              <div className="sd-seg" role="group" aria-label="Tipo de crime">
                {([["todos", "Todos"], ["dano", "De dano"], ["perigo", "De perigo"], ["processual", "Contra a justiça"]] as const).map(([k, l]) => (
                  <button key={k} type="button" aria-pressed={tipo === k} onClick={() => setTipo(k)}>{l}</button>
                ))}
              </div>
            )}
          </header>
          <div className="ct-pane" ref={pane}>
            {buscando ? (
              <>
                {achados.infracoes.length > 0 && <><h3>Infrações</h3><Infracoes itens={achados.infracoes} /></>}
                {achados.crimes.length > 0 && <><h3>Crimes</h3><Crimes itens={achados.crimes} /></>}
                {achados.prazos.length > 0 && <><h3>Prazos</h3>{prazos(achados.prazos)}</>}
              </>
            ) : sec === "resumo" ? (
              <>
                <div className="ct-grav">
                  {NIVEIS.map((g) => (
                    <button key={g} type="button" onClick={() => { setGrav(g); ir("infracoes"); }} aria-label={`${GRAVIDADES[g].label}: ${brl(GRAVIDADES[g].multa)}, ${GRAVIDADES[g].pontos} pontos. Ver infrações`}>
                      <span className="ct-level" data-g={g}>{GRAVIDADES[g].label}</span>
                      <b>{brl(GRAVIDADES[g].multa)}</b>
                      <small>{GRAVIDADES[g].pontos} pontos</small>
                    </button>
                  ))}
                </div>
                <ul className="ct-facts">
                  {RESUMO.map((k) => (
                    <li key={k.t}>
                      <small>{k.t}</small>
                      {valor(k.t, k.v)}
                      {(!cobrir || vistos.includes(k.t)) && <p>{k.i}</p>}
                    </li>
                  ))}
                </ul>
              </>
            ) : sec === "infracoes" ? (
              <Infracoes itens={INFRACOES.filter((i) => grav === "todas" || i.gravidade === grav)} />
            ) : sec === "pontos" ? (
              <>
                <ul className="ct-cards">
                  {SUSPENSAO_PONTOS.map((s) => (
                    <li key={s.pontos}><strong>{s.pontos}</strong><small>pontos em 12 meses</small><p>{s.quando}</p></li>
                  ))}
                </ul>
                <p className="ct-note">Quem exerce atividade remunerada ao veículo é suspenso ao atingir 40 pontos, qualquer que seja a natureza das infrações (art. 261, § 5º).</p>
              </>
            ) : sec === "velocidade" ? (
              <>
                <ul className="ct-rows ct-rows--two">
                  {VELOCIDADES.map((v) => (
                    <li key={v.via}><span className="ct-txt"><b>{v.via}</b></span><span className="ct-val"><b>{v.limite}</b></span></li>
                  ))}
                </ul>
                <p className="ct-note">Excesso (art. 218): até 20% acima é média; de 20% a 50% é grave; acima de 50% é gravíssima, com multa 3 vezes e suspensão.</p>
              </>
            ) : sec === "habilitacao" ? (
              <ul className="ct-rows ct-rows--cat">
                {CATEGORIAS.map((c) => (
                  <li key={c.cat}><strong>{c.cat}</strong><span className="ct-txt"><b>{c.descricao}</b></span></li>
                ))}
              </ul>
            ) : sec === "prazos" ? (
              prazos(PRAZOS)
            ) : sec === "crimes" ? (
              <>
                <Crimes itens={CTB_CRIMES.filter((c) => tipo === "todos" || c.tipo === tipo)} />
                <details className="lx-fold">
                  <summary>Disposições gerais dos crimes (arts. 291 a 312-A) <ChevronDown aria-hidden="true" /></summary>
                  <dl className="ct-rules">
                    {CTB_REGRAS_GERAIS.map((r) => (
                      <div key={r.art}><dt>art. {r.art}, {r.titulo}</dt><dd>{r.texto}</dd></div>
                    ))}
                  </dl>
                </details>
              </>
            ) : (
              <ContranStudy query={q} />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
