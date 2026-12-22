import { RailHead, useRail } from "@/components/library/RailHead";
import "@/styles/library-explorer.css";
import "@/styles/essay-desk.css";
import React from "react";
import {
  ArrowLeft,
  BookOpenText,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleX,
  ClipboardList,
  Clock,
  FileText,
  Gauge,
  NotebookPen,
  PenLine,
  RotateCcw,
  Route as RouteIcon,
  ScrollText,
  Shuffle,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Abas, Cabecalho, lerGuia, linhasDe, Medidor, PAPEIS, Placar, RdGuiado, RdKit, RdModelo, RdNota, RdRoteiro } from "@/components/redacao/RedacaoStudio";
import { EssayNotebook } from "@/components/dashboard/EssayWorkshop";
import { TEMAS, type TemaRedacao } from "@/data/redacaoPcac";
import { analisarRedacao, type Achado } from "@/lib/redacaoAnalise";
import { confirmDialog } from "@/lib/confirm";

const chaveRascunho = (id: string) => `norte:redacao:rascunho:${id}`;

function lerRascunho(id: string): string {
  try {
    return window.localStorage.getItem(chaveRascunho(id)) ?? "";
  } catch {
    return "";
  }
}
function gravarRascunho(id: string, v: string) {
  try {
    window.localStorage.setItem(chaveRascunho(id), v);
  } catch {
    /* armazenamento indisponível: o texto continua na tela */
  }
}

function fmt(seg: number) {
  const m = Math.floor(seg / 60);
  return `${String(m).padStart(2, "0")}:${String(seg % 60).padStart(2, "0")}`;
}

const temRascunho = (id: string) => !!lerRascunho(id).trim() || lerGuia(id).p.some((p) => p.trim());

/* ------------------------------ Dossiê do tema ------------------------------ */
const DOSSIE = ["Comando", "Tese e argumentos", "Repertório legal", "Armadilhas"] as const;
function Dossie({ tema, ir }: { tema: TemaRedacao; ir: (v: Aba) => void }) {
  const [k, setK] = React.useState<(typeof DOSSIE)[number]>("Comando");
  return (
    <div className="rd-page rd-page--fixed">
      <Cabecalho t={tema.titulo} p={`${tema.eixo}. Chance ${tema.chance.toLowerCase()} de cair.`} />
      <Abas itens={DOSSIE} atual={k} mudar={setK} nome="Dossiê do tema" />
      <div className="rd-scroll">
        {k === "Comando" ? (
          <div className="rd-cols">
            <section>
              <h3>Comando de treino</h3>
              <blockquote>{tema.enunciado}</blockquote>
              <h3>Por que pode cair</h3>
              <p className="rd-lead">{tema.porQueCai}</p>
            </section>
            <section className="rd-soft">
              <h3>O que a banca costuma cobrar</h3>
              <ul className="rd-ticks">
                {tema.quesitos.map((q) => (
                  <li key={q}>
                    <Check aria-hidden="true" /> {q}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}
        {k === "Tese e argumentos" ? (
          <dl className="rd-dl rd-dl--wide">
            <div>
              <dt>Tese</dt>
              <dd>{tema.tese}</dd>
            </div>
            {tema.argumentos.map((a, i) => (
              <div key={a}>
                <dt>Argumento {i + 1}</dt>
                <dd>{a}</dd>
              </div>
            ))}
            <div>
              <dt>Proposta</dt>
              <dd>{tema.proposta}</dd>
            </div>
          </dl>
        ) : null}
        {k === "Repertório legal" ? (
          <dl className="rd-dl rd-dl--wide">
            {tema.repertorio.map((r) => (
              <div key={r.ref}>
                <dt>{r.ref}</dt>
                <dd>{r.uso}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {k === "Armadilhas" ? (
          <ul className="rd-warn rd-warn--big">
            {tema.armadilhas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        ) : null}
        <p className="rd-note">O edital não divulga os temas: esta é uma estimativa de treino. Confira as leis na fonte oficial.</p>
        <div className="lx-scene">
          <div>
            <p>Escreva sobre este tema hoje e compare com o modelo depois.</p>
          </div>
        </div>
      </div>
      <footer className="rd-foot">
        <button type="button" className="lx-tool" onClick={() => ir("modelo")}>
          <FileText aria-hidden="true" /> Ver redação comentada
        </button>
        <button type="button" className="lx-go" onClick={() => ir("guiado")}>
          <PenLine aria-hidden="true" /> Escrever passo a passo
        </button>
      </footer>
    </div>
  );
}

/* ------------------------------ Treino com tempo ------------------------------ */
const ICONE: Record<Achado["nivel"], LucideIcon> = { ok: CircleCheck, atencao: CircleAlert, erro: CircleX };
const LIMITE = 40 * 60;
const LADO = ["Comando", "Conferência", "Modelo"] as const;

function Treinar({ tema }: { tema: TemaRedacao }) {
  const [texto, setTexto] = React.useState("");
  const [resultado, setResultado] = React.useState<ReturnType<typeof analisarRedacao> | null>(null);
  const [lado, setLado] = React.useState<(typeof LADO)[number]>("Comando");
  const [inicio, setInicio] = React.useState<number | null>(null);
  const [seg, setSeg] = React.useState(0);

  React.useEffect(() => {
    setTexto(lerRascunho(tema.id));
    setResultado(null);
    setLado("Comando");
    setInicio(null);
    setSeg(0);
  }, [tema.id]);

  React.useEffect(() => {
    if (inicio === null) return;
    const id = window.setInterval(() => setSeg(Math.floor((Date.now() - inicio) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, [inicio]);

  const aoEscrever = (v: string) => {
    setTexto(v);
    gravarRascunho(tema.id, v);
    if (inicio === null && v.trim()) setInicio(Date.now());
  };
  const limpar = async () => {
    if (
      texto.trim() &&
      !(await confirmDialog({ title: "Apagar este rascunho?", message: "O texto deste tema será apagado neste aparelho.", confirmLabel: "Apagar" }))
    )
      return;
    aoEscrever("");
    setResultado(null);
    setLado("Comando");
    setInicio(null);
    setSeg(0);
  };
  const conferir = () => {
    setResultado(analisarRedacao(texto, tema.conceitos));
    setLado("Conferência");
  };
  const vazio = !linhasDe(texto).palavras;

  return (
    <div className="rd-page rd-page--fixed">
      <Cabecalho t="Treino com tempo" p={tema.titulo}>
        <div className="rd-clock" data-late={seg > LIMITE || undefined} role="timer" aria-label="Tempo de escrita">
          <Clock aria-hidden="true" />
          <b>{fmt(seg)}</b>
          <small>de {fmt(LIMITE)}</small>
        </div>
      </Cabecalho>
      <div className="rd-write">
        <section className="rd-soft rd-side">
          <Abas itens={LADO} atual={lado} mudar={setLado} nome="Apoio do treino" />
          <div className="rd-scroll">
            {lado === "Comando" ? (
              <>
                <blockquote>{tema.enunciado}</blockquote>
                <details className="rd-hint">
                  <summary>
                    O que a banca cobra <ChevronDown aria-hidden="true" />
                  </summary>
                  <ul className="rd-ticks">
                    {tema.quesitos.map((q) => (
                      <li key={q}>
                        <Check aria-hidden="true" /> {q}
                      </li>
                    ))}
                  </ul>
                </details>
                <p className="rd-lead">O tempo começa na primeira palavra. Tente terminar antes de abrir o modelo.</p>
              </>
            ) : null}
            {lado === "Conferência" ? (
              resultado ? (
                <>
                  <Placar est={resultado.estimativa} />
                  <ul className="rd-finds">
                    {resultado.achados.map((a, i) => (
                      <li key={i} data-n={a.nivel}>
                        {React.createElement(ICONE[a.nivel], { "aria-hidden": true })}
                        <span>{a.texto}</span>
                      </li>
                    ))}
                  </ul>
                  {resultado.conceitosFaltantes.length ? (
                    <p className="rd-remind">
                      <b>Conceitos do tema que faltaram:</b> {resultado.conceitosFaltantes.join(", ")}.
                    </p>
                  ) : null}
                </>
              ) : (
                <p className="rd-lead">Escreva e toque em “Conferir meu texto” para ver a estimativa e o que corrigir.</p>
              )
            ) : null}
            {lado === "Modelo"
              ? tema.modelo.map((p, i) => (
                  <details key={i} className="rd-hint" open={i === 0}>
                    <summary>
                      {PAPEIS[i] ?? `Parágrafo ${i + 1}`} <ChevronDown aria-hidden="true" />
                    </summary>
                    <p>{p}</p>
                  </details>
                ))
              : null}
          </div>
        </section>
        <section className="rd-pad">
          <textarea
            className="rd-paper"
            aria-label="Sua redação"
            value={texto}
            onChange={(e) => aoEscrever(e.target.value)}
            placeholder="Escreva aqui a sua redação. O rascunho fica salvo neste aparelho."
          />
          <Medidor texto={texto} faixa={[20, 30]} />
        </section>
      </div>
      <footer className="rd-foot">
        <button type="button" className="lx-tool" disabled={vazio && seg === 0} onClick={() => void limpar()}>
          <RotateCcw aria-hidden="true" /> Recomeçar
        </button>
        <button type="button" className="lx-go" disabled={vazio} onClick={conferir}>
          <CircleCheck aria-hidden="true" /> Conferir meu texto
        </button>
      </footer>
    </div>
  );
}

/* ------------------------------ Janela ------------------------------ */
type Aba = "nota" | "roteiro" | "kit" | "dossie" | "modelo" | "guiado" | "treinar" | "caderno" | "provas";
const GRUPOS: { t: string; itens: { v: Aba; t: string; i: LucideIcon }[] }[] = [
  {
    t: "Entender a prova",
    itens: [
      { v: "nota", t: "Como a nota é formada", i: Gauge },
      { v: "roteiro", t: "Roteiro da prova", i: RouteIcon },
      { v: "kit", t: "Kit de escrita", i: Wrench },
    ],
  },
  {
    t: "Estudar o tema",
    itens: [
      { v: "dossie", t: "Dossiê do tema", i: Target },
      { v: "modelo", t: "Redação comentada", i: FileText },
    ],
  },
  {
    t: "Escrever",
    itens: [
      { v: "guiado", t: "Passo a passo", i: Sparkles },
      { v: "treinar", t: "Treino com tempo", i: PenLine },
    ],
  },
  {
    t: "Minhas redações",
    itens: [
      { v: "caderno", t: "Caderno de 30 linhas", i: NotebookPen },
      { v: "provas", t: "Provas registradas", i: ClipboardList },
    ],
  },
];
const FAIXAS = [
  ["Mais prováveis, do cargo", TEMAS.filter((t) => t.chance === "Alta")],
  ["Complementares", TEMAS.filter((t) => t.chance !== "Alta")],
] as const;

export function RedacaoHub({
  userId,
  imported,
  stats,
}: {
  userId: string;
  imported: React.ReactNode;
  stats?: { registradas: number; corrigidas: number };
}) {
  const [aba, setAba] = React.useState<Aba>("nota");
  const rail = useRail("redacao");
  const [step, setStep] = React.useState<"rail" | "detail">("rail");
  const [temaId, setTemaId] = React.useState(TEMAS[0]!.id);
  const [versao, setVersao] = React.useState(0);
  const [escolhendo, setEscolhendo] = React.useState(false);
  const [fechados, setFechados] = React.useState<string[]>([]);
  const tema = TEMAS.find((t) => t.id === temaId) ?? TEMAS[0]!;
  const ir = (v: Aba) => {
    setAba(v);
    setStep("detail");
    setEscolhendo(false);
  };
  const escolher = (id: string) => {
    setTemaId(id);
    setEscolhendo(false);
    // Nas telas que não usam o tema, escolher um tema abre o dossiê dele.
    if (!["dossie", "modelo", "guiado", "treinar"].includes(aba)) setAba("dossie");
    setStep("detail");
  };
  const sortear = () => {
    const outros = TEMAS.filter((t) => t.id !== temaId);
    escolher(outros[Math.floor(Math.random() * outros.length)]!.id);
  };
  const dobrar = (t: string) => setFechados((f) => (f.includes(t) ? f.filter((x) => x !== t) : [...f, t]));

  return (
    <section className="lx rd" data-step={step} data-rail={rail.mini ? (escolhendo ? "shut" : "mini") : undefined} aria-label="Redação para concursos">
      <header className="lx-bar">
        <h1>Redação para concursos</h1>
        <button type="button" className="rd-theme" aria-expanded={escolhendo} onClick={() => { setEscolhendo((v) => !v); setStep("rail"); }}>
          <ScrollText aria-hidden="true" />
          <span>
            <small>Tema</small> <b>{tema.titulo}</b>
          </span>
          <ChevronDown aria-hidden="true" />
        </button>
        <button type="button" className="lx-tool" onClick={sortear}>
          <Shuffle aria-hidden="true" /> Sortear tema
        </button>
      </header>
      <div className="lx-body">
        <aside className="lx-rail" aria-label="Seções da redação">
          <RailHead title={escolhendo ? "Temas" : "Seções"} mini={rail.mini} onToggle={rail.toggle} />
          <div className="lx-rail__scroll">
            {escolhendo
              ? FAIXAS.map(([t, lista]) => (
                  <section key={t}>
                    <button type="button" className="lx-rail__fold" aria-expanded={!fechados.includes(t)} onClick={() => dobrar(t)}>
                      {t} <ChevronDown aria-hidden="true" />
                    </button>
                    {!fechados.includes(t) && (
                      <ul>
                        {lista.map((x) => (
                          <li key={x.id}>
                            <button type="button" aria-current={x.id === tema.id ? "true" : undefined} onClick={() => escolher(x.id)}>
                              {temRascunho(x.id) ? <PenLine aria-label="Com rascunho" /> : <BookOpenText aria-hidden="true" />}
                              <span className="iv-topic">
                                <b>{x.titulo}</b>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))
              : GRUPOS.map((g) => (
                  <section key={g.t}>
                    <button type="button" className="lx-rail__fold" aria-expanded={!fechados.includes(g.t)} onClick={() => dobrar(g.t)}>
                      {g.t} <ChevronDown aria-hidden="true" />
                    </button>
                    {!fechados.includes(g.t) && (
                      <ul>
                        {g.itens.map(({ v, t, i: Icon }) => (
                          <li key={v}>
                            <button type="button" aria-current={aba === v ? "true" : undefined} data-tab={v} title={t} onClick={() => ir(v)}>
                              <Icon aria-hidden="true" />
                              <span>{t}</span>
                              {v === "provas" && stats ? <small>{stats.registradas}</small> : null}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
          </div>
          {stats ? (
            <footer>
              <span>
                <b>{stats.registradas}</b> {stats.registradas === 1 ? "prova registrada" : "provas registradas"}
              </span>
              <span>
                <b>{stats.corrigidas}</b> {stats.corrigidas === 1 ? "corrigida" : "corrigidas"}
              </span>
            </footer>
          ) : null}
        </aside>
        <div className="lx-main">
          <button type="button" className="lx-back" onClick={() => setStep("rail")}>
            <ArrowLeft aria-hidden="true" /> Todas as seções
          </button>
          {aba === "nota" ? <RdNota /> : null}
          {aba === "roteiro" ? <RdRoteiro guiado={() => ir("guiado")} /> : null}
          {aba === "kit" ? <RdKit /> : null}
          {aba === "dossie" ? <Dossie key={tema.id} tema={tema} ir={ir} /> : null}
          {aba === "modelo" ? <RdModelo tema={tema} treinar={() => ir("guiado")} /> : null}
          {aba === "guiado" ? (
            <RdGuiado
              tema={tema}
              levarParaTreino={(texto) => {
                gravarRascunho(tema.id, texto);
                setVersao((n) => n + 1);
                ir("treinar");
              }}
            />
          ) : null}
          {aba === "treinar" ? <Treinar key={versao} tema={tema} /> : null}
          {aba === "caderno" ? (
            <div className="rd-page">
              <Cabecalho t="Caderno de 30 linhas" p="Escreva como na folha definitiva. Suas redações ficam salvas na conta." />
              <div className="rd-book">
                <EssayNotebook userId={userId} />
              </div>
            </div>
          ) : null}
          {aba === "provas" ? (
            <div className="rd-page">
              <Cabecalho t="Provas registradas" p="Discursivas de concursos, com tópicos exigidos e correção." />
              {imported}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
