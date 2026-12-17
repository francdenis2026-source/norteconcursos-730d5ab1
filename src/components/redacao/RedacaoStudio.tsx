import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Lightbulb,
  PenLine,
  Sparkles,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CHECKLIST_FINAL,
  CONECTIVOS,
  ERROS_FORMAIS,
  ESQUELETOS,
  PASSOS,
  PLANO_TREINO,
  REDACAO_EDITAL,
  TEMAS,
  type TemaRedacao,
} from "@/data/redacaoPcac";
import { analisarRedacao } from "@/lib/redacaoAnalise";

const PAPEIS = ["Introdução", "Desenvolvimento 1", "Desenvolvimento 2", "Conclusão"];
const FUNCAO_PAPEL = [
  "Situa o tema, apresenta a tese e anuncia os dois argumentos.",
  "Defende o primeiro argumento com explicação e prova (lei, dado ou princípio).",
  "Defende o segundo argumento e mostra o limite ou o outro lado.",
  "Retoma a tese e fecha com a proposta completa: agente, ação, meio e finalidade.",
];

const linhasDe = (t: string) => {
  const p = t.trim() ? t.trim().split(/\s+/).length : 0;
  return { palavras: p, linhas: Math.ceil(p / 11) };
};

/** Destaca os conectivos da tabela dentro de um texto, para o aluno ver onde eles entram. */
const TODOS_CONECTIVOS = CONECTIVOS.flatMap((c) => c.itens.map((i) => ({ i, f: c.funcao })))
  .sort((a, b) => b.i.length - a.i.length);
function ComConectivos({ texto }: { texto: string }) {
  const re = new RegExp(`(${TODOS_CONECTIVOS.map((c) => c.i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  const partes = texto.split(re);
  return (
    <>
      {partes.map((p, i) => {
        const c = TODOS_CONECTIVOS.find((x) => x.i.toLowerCase() === p.toLowerCase());
        return c ? (
          <mark key={i} className="rdx-con" title={c.f}>
            {p}
          </mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        );
      })}
    </>
  );
}

/* ------------------------------ Visão geral ------------------------------ */
export function RdxVisao({ ir }: { ir: (aba: string) => void }) {
  const e = REDACAO_EDITAL;
  return (
    <div className="rdx-stack">
      <section className="rdx-sec">
        <header className="rdx-sec__head">
          <h2>Como a banca avalia</h2>
          <p>
            {e.valor} pontos · mínimo de {e.minimo} · de {e.linhasMin} a {e.linhasMax} linhas
          </p>
        </header>
        <div className="rdx-crit">
          {e.criterios.map((c, i) => (
            <article key={c.nome} className="rdx-crit__item" data-tone={i}>
              <div className="rdx-crit__top">
                <h3>{c.nome}</h3>
                <b>{c.pontos}</b>
              </div>
              <p>{c.avalia}</p>
              <ul>
                {c.comoGanhar.slice(0, 3).map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="rdx-sec">
        <header className="rdx-sec__head">
          <h2>Roteiro da prova em 30 minutos</h2>
          <p>Siga na ordem. O modo guiado treina cada etapa com você.</p>
        </header>
        <ol className="rdx-steps">
          {PASSOS.map((p) => (
            <li key={p.n}>
              <span className="rdx-steps__n">{p.n}</span>
              <div>
                <strong>
                  {p.titulo} <small>{p.tempo}</small>
                </strong>
                <p>{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="rdx-two">
        <section className="rdx-sec">
          <header className="rdx-sec__head">
            <h2>O que tira nota</h2>
          </header>
          <ul className="rdx-list rdx-list--warn">
            {e.descontos.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
        <section className="rdx-sec">
          <header className="rdx-sec__head">
            <h2>Plano de treino</h2>
          </header>
          <ol className="rdx-plan">
            {PLANO_TREINO.map((p) => (
              <li key={p.semana}>
                <b>{p.semana}</b> <span>{p.foco}</span>
                <p>{p.tarefa}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="rdx-cta">
        <button type="button" className="rdx-btn rdx-btn--primary" onClick={() => ir("guiado")}>
          <Sparkles aria-hidden="true" /> Começar o modo guiado
        </button>
        <button type="button" className="rdx-btn" onClick={() => ir("modelos")}>
          <BookOpenCheck aria-hidden="true" /> Ver redações-modelo
        </button>
      </div>
      <p className="rdx-note">{e.aviso}</p>
    </div>
  );
}

/* ------------------------------ Modo guiado ------------------------------ */
type Guia = { tese: string; arg1: string; arg2: string; proposta: string; p: string[] };
const VAZIO: Guia = { tese: "", arg1: "", arg2: "", proposta: "", p: ["", "", "", ""] };
const chaveGuia = (id: string) => `norte:redacao:guiado:${id}`;
function lerGuia(id: string): Guia {
  try {
    const v = JSON.parse(window.localStorage.getItem(chaveGuia(id)) ?? "null") as Guia | null;
    return v && Array.isArray(v.p) ? v : VAZIO;
  } catch {
    return VAZIO;
  }
}

const ETAPAS = [
  { t: "Comando", d: "Entenda o que a banca pede" },
  { t: "Planejamento", d: "Tese, argumentos e proposta" },
  { t: "Introdução", d: "4 a 6 linhas" },
  { t: "Desenvolvimento 1", d: "6 a 8 linhas" },
  { t: "Desenvolvimento 2", d: "6 a 8 linhas" },
  { t: "Conclusão", d: "4 a 6 linhas" },
  { t: "Revisão", d: "Texto final e checklist" },
];

const LICOES: {
  formula: string[];
  dicas: string[];
  conectivos: string[];
  inicio: string;
  faixa: [number, number];
}[] = [
  {
    formula: ["Contexto", "Tese", "Anúncio dos 2 argumentos"],
    dicas: [
      "Comece por um fato, uma lei ou um conceito do tema. Nunca por “desde os primórdios”.",
      "A tese é a sua resposta ao comando em uma frase.",
      "Anuncie os dois argumentos na mesma ordem em que vai desenvolvê-los.",
    ],
    conectivos: ["Nesse contexto,", "Diante disso,", "tendo em vista", "uma vez que", "de um lado", "por outro lado"],
    inicio: "",
    faixa: [4, 6],
  },
  {
    formula: ["Frase-tópico", "Explicação", "Prova (lei, dado, princípio)", "Fechamento"],
    dicas: [
      "A primeira frase diz a ideia do parágrafo inteiro.",
      "Explique o porquê antes de citar a lei.",
      "Cite a base legal de forma curta: Lei, artigo, princípio.",
      "Feche ligando o argumento de volta à tese.",
    ],
    conectivos: ["Em primeiro lugar,", "uma vez que", "visto que", "a título de exemplo,", "conforme", "dessa forma,"],
    inicio: "Em primeiro lugar, ",
    faixa: [6, 8],
  },
  {
    formula: ["Frase-tópico", "Explicação", "Prova ou limite", "Fechamento"],
    dicas: [
      "Use um conectivo de adição ou de oposição para abrir.",
      "Bom lugar para mostrar o limite: o que a lei exige ou o risco do excesso.",
      "Não repita o argumento 1 com outras palavras.",
    ],
    conectivos: ["Além disso,", "Ademais,", "No entanto,", "Contudo,", "não obstante", "por conseguinte,"],
    inicio: "Além disso, ",
    faixa: [6, 8],
  },
  {
    formula: ["Retomada da tese", "Proposta (agente + ação + meio + finalidade)", "Consequência"],
    dicas: [
      "Retome a tese com outras palavras.",
      "Proposta completa: quem faz, o quê, como e para quê.",
      "Não traga ideia nova que não foi desenvolvida.",
    ],
    conectivos: ["Portanto,", "Diante do exposto,", "Em suma,", "a fim de", "com o objetivo de", "de modo que"],
    inicio: "Portanto, ",
    faixa: [4, 6],
  },
];

export function RdxGuiado({ levarParaTreino }: { levarParaTreino: (temaId: string, texto: string) => void }) {
  const [temaId, setTemaId] = React.useState(TEMAS[0]!.id);
  const tema = TEMAS.find((t) => t.id === temaId) ?? TEMAS[0]!;
  const [g, setG] = React.useState<Guia>(VAZIO);
  const [etapa, setEtapa] = React.useState(0);
  const [exemplo, setExemplo] = React.useState(false);
  const [marcados, setMarcados] = React.useState<boolean[]>([]);
  const area = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    setG(lerGuia(temaId));
    setEtapa(0);
    setMarcados([]);
  }, [temaId]);
  React.useEffect(() => {
    setExemplo(false);
  }, [etapa]);

  const salvar = (n: Guia) => {
    setG(n);
    try {
      window.localStorage.setItem(chaveGuia(temaId), JSON.stringify(n));
    } catch {
      /* armazenamento indisponível */
    }
  };
  const idx = etapa - 2; // parágrafo atual (0..3)
  const setPar = (v: string) => salvar({ ...g, p: g.p.map((x, i) => (i === idx ? v : x)) });

  const inserir = (c: string) => {
    const el = area.current;
    const atual = g.p[idx] ?? "";
    const ini = el?.selectionStart ?? atual.length;
    const fim = el?.selectionEnd ?? atual.length;
    const antes = atual.slice(0, ini);
    const sep = antes && !/\s$/.test(antes) ? " " : "";
    const nc = antes + sep + c + " " + atual.slice(fim);
    setPar(nc);
    requestAnimationFrame(() => {
      const pos = (antes + sep + c + " ").length;
      el?.focus();
      el?.setSelectionRange(pos, pos);
    });
  };

  const feito = [
    true,
    !!(g.tese && g.arg1 && g.arg2 && g.proposta),
    ...g.p.map((p) => linhasDe(p).linhas >= 3),
    false,
  ];
  const textoFinal = g.p.filter((p) => p.trim()).join("\n\n");
  const analise = etapa === 6 && textoFinal ? analisarRedacao(textoFinal, tema.conceitos) : null;
  const total = linhasDe(textoFinal);

  return (
    <div className="rdx-guide">
      <aside className="rdx-guide__rail" aria-label="Etapas">
        <label className="rdx-field">
          <span>Tema do treino</span>
          <select value={temaId} onChange={(e) => setTemaId(e.target.value)}>
            {TEMAS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.titulo}
              </option>
            ))}
          </select>
        </label>
        <ol className="rdx-rail">
          {ETAPAS.map((s, i) => (
            <li key={s.t}>
              <button
                type="button"
                className={cn("rdx-rail__btn", i === etapa && "is-on", feito[i] && i !== etapa && "is-done")}
                onClick={() => setEtapa(i)}
                aria-current={i === etapa ? "step" : undefined}
              >
                <span className="rdx-rail__n">{feito[i] && i !== etapa ? <CheckCircle2 /> : i + 1}</span>
                <span>
                  <b>{s.t}</b>
                  <small>{s.d}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <div className="rdx-guide__main">
        {etapa === 0 ? (
          <div className="rdx-stack">
            <div className="rdx-lesson">
              <h2>
                <Target aria-hidden="true" /> Leia o comando como a banca
              </h2>
              <p>
                Sublinhe três coisas: o <b>tema</b>, o <b>verbo de comando</b> (discorra, analise, proponha) e qualquer{" "}
                <b>limite</b>. Quem responde a um tema parecido, e não ao pedido, perde a nota técnica.
              </p>
            </div>
            <div className="rdx-quote">
              <span>Comando</span>
              <p>{tema.enunciado}</p>
            </div>
            <div className="rdx-sec">
              <header className="rdx-sec__head">
                <h2>O que precisa aparecer no seu texto</h2>
              </header>
              <ul className="rdx-list rdx-list--check">
                {tema.quesitos.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
            <div className="rdx-sec">
              <header className="rdx-sec__head">
                <h2>Repertório que você pode usar</h2>
              </header>
              <dl className="rdx-rep">
                {tema.repertorio.map((r) => (
                  <div key={r.ref}>
                    <dt>{r.ref}</dt>
                    <dd>{r.uso}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ) : null}

        {etapa === 1 ? (
          <div className="rdx-stack">
            <div className="rdx-lesson">
              <h2>
                <Lightbulb aria-hidden="true" /> Monte o miolo antes de redigir
              </h2>
              <p>
                Em cinco linhas de rascunho você decide o texto inteiro. Se não consegue preencher estes campos, ainda não
                está pronto para escrever.
              </p>
            </div>
            {(
              [
                ["tese", "Tese", "Sua posição sobre o tema em uma frase.", tema.tese],
                ["arg1", "Argumento 1", "A primeira razão que sustenta a tese.", tema.argumentos[0] ?? ""],
                ["arg2", "Argumento 2", "A segunda razão, diferente da primeira.", tema.argumentos[1] ?? ""],
                ["proposta", "Proposta", "Agente + ação + meio + finalidade.", tema.proposta],
              ] as const
            ).map(([k, rot, ajuda, ex]) => (
              <label key={k} className="rdx-field rdx-field--plan">
                <span>
                  {rot} <small>{ajuda}</small>
                </span>
                <textarea rows={2} value={g[k]} onChange={(e) => salvar({ ...g, [k]: e.target.value })} />
                <details className="rdx-ex">
                  <summary>Ver um exemplo</summary>
                  <p>{ex}</p>
                </details>
              </label>
            ))}
          </div>
        ) : null}

        {idx >= 0 && idx <= 3 ? (
          <div className="rdx-write">
            <div className="rdx-write__lesson">
              <h2>{PAPEIS[idx]}</h2>
              <p className="rdx-write__role">{FUNCAO_PAPEL[idx]}</p>
              <div className="rdx-formula" aria-label="Estrutura do parágrafo">
                {LICOES[idx]!.formula.map((f, i) => (
                  <React.Fragment key={f}>
                    {i > 0 ? <span aria-hidden="true">+</span> : null}
                    <b>{f}</b>
                  </React.Fragment>
                ))}
              </div>
              <ul className="rdx-list rdx-list--tip">
                {LICOES[idx]!.dicas.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {idx === 0 && g.tese ? (
                <p className="rdx-remind">
                  <b>Sua tese:</b> {g.tese}
                </p>
              ) : null}
              {idx === 1 && g.arg1 ? (
                <p className="rdx-remind">
                  <b>Seu argumento 1:</b> {g.arg1}
                </p>
              ) : null}
              {idx === 2 && g.arg2 ? (
                <p className="rdx-remind">
                  <b>Seu argumento 2:</b> {g.arg2}
                </p>
              ) : null}
              {idx === 3 && g.proposta ? (
                <p className="rdx-remind">
                  <b>Sua proposta:</b> {g.proposta}
                </p>
              ) : null}
            </div>
            <div className="rdx-write__pad">
              <div className="rdx-chips" aria-label="Conectivos: toque para inserir">
                <span>Conectivos</span>
                {LICOES[idx]!.conectivos.map((c) => (
                  <button key={c} type="button" onClick={() => inserir(c)}>
                    {c}
                  </button>
                ))}
              </div>
              <textarea
                ref={area}
                className="rdx-paper"
                value={g.p[idx] ?? ""}
                onChange={(e) => setPar(e.target.value)}
                placeholder={`Escreva aqui a ${PAPEIS[idx]!.toLowerCase()}…`}
                onFocus={() => {
                  if (!g.p[idx] && LICOES[idx]!.inicio) setPar(LICOES[idx]!.inicio);
                }}
              />
              <Medidor texto={g.p[idx] ?? ""} faixa={LICOES[idx]!.faixa} />
              <button type="button" className="rdx-link" onClick={() => setExemplo((v) => !v)}>
                {exemplo ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                {exemplo ? "Ocultar o parágrafo-modelo" : "Comparar com o parágrafo-modelo"}
              </button>
              {exemplo ? (
                <p className="rdx-model-p">
                  <ComConectivos texto={tema.modelo[idx] ?? ""} />
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {etapa === 6 ? (
          <div className="rdx-stack">
            <div className="rdx-final">
              <div className="rdx-final__meta">
                <span>
                  {total.linhas} linhas estimadas · {total.palavras} palavras
                </span>
                <span className={cn(total.linhas >= 20 && total.linhas <= 30 ? "is-ok" : "is-warn")}>
                  {total.linhas < 20 ? "Abaixo de 20 linhas" : total.linhas > 30 ? "Acima de 30 linhas" : "Dentro de 20 a 30 linhas"}
                </span>
              </div>
              {textoFinal ? (
                g.p.map((p, i) =>
                  p.trim() ? (
                    <p key={i}>
                      <ComConectivos texto={p} />
                    </p>
                  ) : null,
                )
              ) : (
                <p className="rdx-empty">Escreva os parágrafos nas etapas anteriores para montar o texto.</p>
              )}
            </div>
            {analise ? (
              <div className="rdx-score">
                {(
                  [
                    ["Formal", analise.estimativa.formal, 12],
                    ["Textual", analise.estimativa.textual, 12],
                    ["Técnico", analise.estimativa.tecnico, 16],
                    ["Total", analise.estimativa.total, 40],
                  ] as const
                ).map(([n, v, m]) => (
                  <div key={n}>
                    <small>{n}</small>
                    <b>
                      {v}
                      <i>/{m}</i>
                    </b>
                  </div>
                ))}
                <p>Estimativa didática por regras, não é a nota oficial.</p>
              </div>
            ) : null}
            <div className="rdx-sec">
              <header className="rdx-sec__head">
                <h2>Checklist final</h2>
                <p>
                  {marcados.filter(Boolean).length} de {CHECKLIST_FINAL.length}
                </p>
              </header>
              <ul className="rdx-checks">
                {CHECKLIST_FINAL.map((c, i) => (
                  <li key={c}>
                    <button
                      type="button"
                      aria-pressed={!!marcados[i]}
                      onClick={() => setMarcados((m) => Object.assign([...m], { [i]: !m[i] }))}
                    >
                      {marcados[i] ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        <footer className="rdx-guide__nav">
          <button type="button" className="rdx-btn" disabled={etapa === 0} onClick={() => setEtapa((e) => e - 1)}>
            <ArrowLeft aria-hidden="true" /> Voltar
          </button>
          <span>
            Etapa {etapa + 1} de {ETAPAS.length}
          </span>
          {etapa < 6 ? (
            <button type="button" className="rdx-btn rdx-btn--primary" onClick={() => setEtapa((e) => e + 1)}>
              Avançar <ArrowRight aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="rdx-btn rdx-btn--primary"
              disabled={!textoFinal}
              onClick={() => levarParaTreino(temaId, textoFinal)}
            >
              <PenLine aria-hidden="true" /> Levar para o treino
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}

function Medidor({ texto, faixa }: { texto: string; faixa: [number, number] }) {
  const { palavras, linhas } = linhasDe(texto);
  const [min, max] = faixa;
  const pct = Math.min(100, (linhas / max) * 100);
  const tom = linhas === 0 ? "" : linhas < min ? "is-low" : linhas > max ? "is-high" : "is-ok";
  return (
    <div className={cn("rdx-meter", tom)}>
      <div className="rdx-meter__bar">
        <i style={{ width: `${pct}%` }} />
        <em style={{ left: `${(min / max) * 100}%` }} aria-hidden="true" />
      </div>
      <span>
        ~{linhas} de {min}–{max} linhas · {palavras} palavras
      </span>
    </div>
  );
}

/* ------------------------------ Modelos ------------------------------ */
export function RdxModelos({ irTreinar }: { irTreinar: (id: string) => void }) {
  const [id, setId] = React.useState(TEMAS[0]!.id);
  const t: TemaRedacao = TEMAS.find((x) => x.id === id) ?? TEMAS[0]!;
  const corpo = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    corpo.current?.scrollTo({ top: 0 });
  }, [id]);
  return (
    <div className="rdx-models">
      <nav className="rdx-models__list" aria-label="Redações-modelo">
        {TEMAS.map((x) => (
          <button key={x.id} type="button" className={cn(x.id === id && "is-on")} onClick={() => setId(x.id)}>
            <b>{x.titulo}</b>
            <small>
              {x.eixo} · chance {x.chance.toLowerCase()}
            </small>
          </button>
        ))}
      </nav>
      <article className="rdx-models__doc" ref={corpo}>
        <header>
          <small>{t.eixo}</small>
          <h2>{t.titulo}</h2>
          <p className="rdx-quote__inline">{t.enunciado}</p>
        </header>
        <div className="rdx-essay">
          {t.modelo.map((p, i) => (
            <section key={i} className="rdx-essay__p">
              <aside>
                <b>{PAPEIS[i] ?? `Parágrafo ${i + 1}`}</b>
                <small>{FUNCAO_PAPEL[i] ?? ""}</small>
              </aside>
              <p>
                <ComConectivos texto={p} />
              </p>
            </section>
          ))}
        </div>
        <p className="rdx-legend">
          <mark className="rdx-con">conectivo</mark> destacado: veja como cada parágrafo se liga ao anterior.
        </p>
        <div className="rdx-two">
          <div className="rdx-sec">
            <header className="rdx-sec__head">
              <h2>Esqueleto do texto</h2>
            </header>
            <dl className="rdx-rep">
              <div>
                <dt>Tese</dt>
                <dd>{t.tese}</dd>
              </div>
              {t.argumentos.map((a, i) => (
                <div key={a}>
                  <dt>Argumento {i + 1}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
              <div>
                <dt>Proposta</dt>
                <dd>{t.proposta}</dd>
              </div>
            </dl>
          </div>
          <div className="rdx-sec">
            <header className="rdx-sec__head">
              <h2>Armadilhas deste tema</h2>
            </header>
            <ul className="rdx-list rdx-list--warn">
              {t.armadilhas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="rdx-note">
          Texto autoral da plataforma, apoio de estrutura. Não é gabarito oficial de banca; confira as leis na fonte.
        </p>
        <div className="rdx-cta">
          <button type="button" className="rdx-btn rdx-btn--primary" onClick={() => irTreinar(t.id)}>
            <PenLine aria-hidden="true" /> Treinar este tema
          </button>
        </div>
      </article>
    </div>
  );
}

/* ------------------------------ Kit de escrita ------------------------------ */
const KIT = ["Esqueletos", "Conectivos", "Erros comuns"] as const;
export function RdxKit() {
  const [k, setK] = React.useState<(typeof KIT)[number]>("Esqueletos");
  const [esq, setEsq] = React.useState(ESQUELETOS[0]!.id);
  const e = ESQUELETOS.find((x) => x.id === esq) ?? ESQUELETOS[0]!;
  return (
    <div className="rdx-stack">
      <div className="rdx-seg" role="tablist" aria-label="Kit de escrita">
        {KIT.map((x) => (
          <button key={x} type="button" role="tab" aria-selected={x === k} onClick={() => setK(x)}>
            {x}
          </button>
        ))}
      </div>
      {k === "Esqueletos" ? (
        <>
          <div className="rdx-pills">
            {ESQUELETOS.map((x) => (
              <button key={x.id} type="button" className={cn(x.id === esq && "is-on")} onClick={() => setEsq(x.id)}>
                {x.nome}
              </button>
            ))}
          </div>
          <p className="rdx-note">Quando usar: {e.quandoUsar}</p>
          <ol className="rdx-skel">
            {e.blocos.map((b) => (
              <li key={b.papel}>
                <div className="rdx-skel__head">
                  <b>{b.papel}</b>
                  <small>{b.linhas}</small>
                </div>
                <p className="rdx-skel__tpl">{b.modelo}</p>
                <p className="rdx-skel__tip">{b.dica}</p>
              </li>
            ))}
          </ol>
        </>
      ) : null}
      {k === "Conectivos" ? (
        <div className="rdx-cons">
          {CONECTIVOS.map((c) => (
            <section key={c.funcao}>
              <h3>{c.funcao}</h3>
              <p>
                {c.itens.map((i) => (
                  <span key={i}>{i}</span>
                ))}
              </p>
            </section>
          ))}
        </div>
      ) : null}
      {k === "Erros comuns" ? (
        <div className="rdx-errs">
          {ERROS_FORMAIS.map((er) => (
            <div key={er.errado}>
              <s>{er.errado}</s>
              <b>{er.certo}</b>
              <small>{er.dica}</small>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
