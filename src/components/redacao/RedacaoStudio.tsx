import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Circle,
  Copy,
  Eye,
  EyeOff,
  Lightbulb,
  Minus,
  PenLine,
  Plus,
  RotateCcw,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import {
  CHECKLIST_FINAL,
  CONECTIVOS,
  ERROS_FORMAIS,
  ESQUELETOS,
  PASSOS,
  PLANO_TREINO,
  REDACAO_EDITAL,
  type TemaRedacao,
} from "@/data/redacaoPcac";
import { analisarRedacao, PALAVRAS_POR_LINHA } from "@/lib/redacaoAnalise";

export const PAPEIS = ["Introdução", "Desenvolvimento 1", "Desenvolvimento 2", "Conclusão"];
const FUNCAO_PAPEL = [
  "Situa o tema, apresenta a tese e anuncia os dois argumentos.",
  "Defende o primeiro argumento com explicação e prova (lei, dado ou princípio).",
  "Defende o segundo argumento e mostra o limite ou o outro lado.",
  "Retoma a tese e fecha com a proposta completa: agente, ação, meio e finalidade.",
];

export const linhasDe = (t: string) => {
  const palavras = t.trim() ? t.trim().split(/\s+/).length : 0;
  return { palavras, linhas: Math.ceil(palavras / PALAVRAS_POR_LINHA) };
};

export function Cabecalho({ t, p, children }: { t: string; p: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="rd-head">
      <div>
        <h2>{t}</h2>
        <p>{p}</p>
      </div>
      {children}
    </header>
  );
}

export function Abas<T extends string>({ itens, atual, mudar, nome }: { itens: readonly T[]; atual: T; mudar: (v: T) => void; nome: string }) {
  return (
    <div className="lx-sections rd-tabs" role="tablist" aria-label={nome}>
      {itens.map((x) => (
        <button key={x} type="button" role="tab" aria-selected={x === atual} onClick={() => mudar(x)}>
          {x}
        </button>
      ))}
    </div>
  );
}

/** Destaca os conectivos da tabela dentro de um texto, para o aluno ver onde eles entram. */
const TODOS_CONECTIVOS = CONECTIVOS.flatMap((c) => c.itens.map((i) => ({ i, f: c.funcao })))
  .sort((a, b) => b.i.length - a.i.length);
/** Só palavras inteiras: "logo" não pode acender dentro de "tecnologia". */
const CONECTIVO_RE = new RegExp(
  `(?<!\\p{L})(${TODOS_CONECTIVOS.map((c) => c.i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?!\\p{L})`,
  "giu",
);
function ComConectivos({ texto }: { texto: string }) {
  const partes = texto.split(CONECTIVO_RE);
  return (
    <>
      {partes.map((p, i) => {
        const c = TODOS_CONECTIVOS.find((x) => x.i.toLowerCase() === p.toLowerCase());
        return c ? (
          <mark key={i} className="rd-con" title={c.f}>
            {p}
          </mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        );
      })}
    </>
  );
}

/* ------------------------------ Como a nota é formada ------------------------------ */
const num = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

function Contador({ rotulo, ajuda, valor, mudar }: { rotulo: string; ajuda: string; valor: number; mudar: (v: number) => void }) {
  return (
    <div className="rd-count">
      <span>
        <b>{rotulo}</b>
        <small>{ajuda}</small>
      </span>
      <button type="button" aria-label={`Menos: ${rotulo}`} disabled={valor === 0} onClick={() => mudar(valor - 1)}>
        <Minus aria-hidden="true" />
      </button>
      <output aria-label={rotulo}>{valor}</output>
      <button type="button" aria-label={`Mais: ${rotulo}`} disabled={valor >= 60} onClick={() => mudar(valor + 1)}>
        <Plus aria-hidden="true" />
      </button>
    </div>
  );
}

/** Critérios da banca com simulador: o aluno mexe nos erros e vê a nota mudar. */
export function RdNota() {
  const e = REDACAO_EDITAL;
  const [sel, setSel] = React.useState(2);
  const [gram, setGram] = React.useState(8);
  const [text, setText] = React.useState(5);
  const [tec, setTec] = React.useState(11);
  const [linhas, setLinhas] = React.useState(26);
  const zerou = linhas < e.linhasMin;
  const notas = [Math.max(0, 12 - gram * 0.2), Math.max(0, 12 - text * 0.5), tec].map((n) => (zerou ? 0 : n));
  const total = notas.reduce((a, b) => a + b, 0);
  const passou = total >= e.minimo;
  const c = e.criterios[sel]!;
  return (
    <div className="rd-page">
      <Cabecalho t="Como a nota é formada" p={`${e.valor} pontos no total, mínimo de ${e.minimo} para passar, de ${e.linhasMin} a ${e.linhasMax} linhas.`} />
      <div className="rd-crit" role="group" aria-label="Critérios da banca">
        {e.criterios.map((x, i) => (
          <button key={x.nome} type="button" aria-pressed={i === sel} style={{ flexGrow: x.pontos }} onClick={() => setSel(i)}>
            <span>
              <b>{x.nome}</b>
              <small>vale {x.pontos}</small>
            </span>
            <i aria-hidden="true">
              <u style={{ width: `${(notas[i]! / x.pontos) * 100}%` }} />
            </i>
          </button>
        ))}
      </div>
      <div className="rd-cols">
        <section>
          <h3>
            <Target aria-hidden="true" /> {c.nome}: como ganhar os {c.pontos} pontos
          </h3>
          <p className="rd-lead">{c.avalia}</p>
          <ul className="rd-ticks">
            {c.comoGanhar.map((g) => (
              <li key={g}>
                <Check aria-hidden="true" /> {g}
              </li>
            ))}
          </ul>
        </section>
        <section className="rd-soft rd-sim" aria-label="Simulador de nota">
          <h3>Simule a sua nota</h3>
          <Contador rotulo="Erros de gramática e forma" ajuda="0,20 a menos por erro" valor={gram} mudar={setGram} />
          <Contador rotulo="Erros de texto e coesão" ajuda="0,50 a menos por erro" valor={text} mudar={setText} />
          <label className="rd-range">
            <span>
              Domínio técnico do tema <b>{tec} de 16</b>
            </span>
            <input type="range" min={0} max={16} value={tec} onChange={(ev) => setTec(Number(ev.target.value))} />
          </label>
          <label className="rd-range">
            <span>
              Linhas escritas <b>{linhas}</b>
            </span>
            <input type="range" min={10} max={35} value={linhas} onChange={(ev) => setLinhas(Number(ev.target.value))} />
          </label>
          <div className="rd-total" data-ok={passou || undefined} aria-live="polite">
            <strong>
              {num(total)}
              <small> de {e.valor}</small>
            </strong>
            <p>
              {zerou
                ? "Com menos de 20 linhas a prova é zerada."
                : passou
                  ? `Passa, com ${num(total - e.minimo)} ${total - e.minimo === 1 ? "ponto" : "pontos"} de folga.`
                  : `Faltam ${num(e.minimo - total)} pontos para o mínimo.`}
              {linhas > e.linhasMax ? " O que passa da linha 30 não é lido." : ""}
            </p>
            <i aria-hidden="true">
              <u style={{ width: `${(total / e.valor) * 100}%` }} />
            </i>
          </div>
        </section>
      </div>
      <details className="lx-fold rd-fold">
        <summary>
          <CircleAlert aria-hidden="true" /> O que tira ponto ou zera a prova <ChevronDown aria-hidden="true" />
        </summary>
        <ul className="rd-warn">
          {e.descontos.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </details>
      <p className="rd-note">{e.aviso} A simulação só aplica os descontos por erro; não é nota oficial.</p>
    </div>
  );
}

/* ------------------------------ Roteiro da prova ------------------------------ */
const minutos = (t: string) => Number.parseInt(t, 10) || 1;
export function RdRoteiro({ guiado }: { guiado: () => void }) {
  const [i, setI] = React.useState(0);
  const p = PASSOS[i]!;
  const total = PASSOS.reduce((s, x) => s + minutos(x.tempo), 0);
  const antes = PASSOS.slice(0, i).reduce((s, x) => s + minutos(x.tempo), 0);
  return (
    <div className="rd-page">
      <Cabecalho t="Roteiro da prova" p={`${PASSOS.length} etapas em cerca de ${total} minutos. Toque em cada uma para ver o que fazer.`}>
        <button type="button" className="lx-go" onClick={guiado}>
          <PenLine aria-hidden="true" /> Treinar passo a passo
        </button>
      </Cabecalho>
      <div className="rd-time" role="group" aria-label="Etapas da prova">
        {PASSOS.map((x, n) => (
          <button key={x.n} type="button" aria-pressed={n === i} data-past={n < i || undefined} style={{ flexGrow: minutos(x.tempo) }} onClick={() => setI(n)}>
            <b>{x.n}</b>
            <small>{x.tempo}</small>
          </button>
        ))}
      </div>
      <section className="rd-step" aria-live="polite">
        <div>
          <small>
            Do minuto {antes} ao {antes + minutos(p.tempo)}
          </small>
          <h3>{p.titulo}</h3>
          <p>{p.texto}</p>
        </div>
        <span>
          <button type="button" className="lx-tool" disabled={i === 0} aria-label="Etapa anterior" onClick={() => setI(i - 1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" className="lx-tool" disabled={i === PASSOS.length - 1} onClick={() => setI(i + 1)}>
            Próxima etapa <ArrowRight aria-hidden="true" />
          </button>
        </span>
      </section>
      <section className="rd-plan">
        <h3>Plano de treino</h3>
        <ol>
          {PLANO_TREINO.map((x) => (
            <li key={x.semana}>
              <small>{x.semana}</small>
              <b>{x.foco}</b>
              <p>{x.tarefa}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className="lx-scene">
        <div>
          <p>A ordem é sempre a mesma: entender o comando, montar o miolo, redigir e revisar.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Passo a passo ------------------------------ */
type Guia = { tese: string; arg1: string; arg2: string; proposta: string; p: string[] };
const VAZIO: Guia = { tese: "", arg1: "", arg2: "", proposta: "", p: ["", "", "", ""] };
const chaveGuia = (id: string) => `norte:redacao:guiado:${id}`;
export function lerGuia(id: string): Guia {
  try {
    const v = JSON.parse(window.localStorage.getItem(chaveGuia(id)) ?? "null") as Guia | null;
    return v && Array.isArray(v.p) ? v : VAZIO;
  } catch {
    return VAZIO;
  }
}


const ETAPAS = ["Comando", "Plano", "Introdução", "Argumento 1", "Argumento 2", "Conclusão", "Revisão"];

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

export function RdGuiado({ tema, levarParaTreino }: { tema: TemaRedacao; levarParaTreino: (texto: string) => void }) {
  const [g, setG] = React.useState<Guia>(VAZIO);
  const [etapa, setEtapa] = React.useState(0);
  const [exemplo, setExemplo] = React.useState(false);
  const [marcados, setMarcados] = React.useState<boolean[]>([]);
  const area = React.useRef<HTMLTextAreaElement>(null);
  const corpo = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setG(lerGuia(tema.id));
    setEtapa(0);
    setMarcados([]);
  }, [tema.id]);
  React.useEffect(() => {
    setExemplo(false);
    corpo.current?.scrollTo({ top: 0 });
  }, [etapa]);

  const salvar = (n: Guia) => {
    setG(n);
    try {
      window.localStorage.setItem(chaveGuia(tema.id), JSON.stringify(n));
    } catch {
      /* armazenamento indisponível */
    }
  };
  const idx = etapa - 2; // parágrafo atual (0..3)
  const licao = LICOES[idx];
  const setPar = (v: string) => salvar({ ...g, p: g.p.map((x, i) => (i === idx ? v : x)) });

  const inserir = (c: string) => {
    const el = area.current;
    const atual = g.p[idx] ?? "";
    const ini = el?.selectionStart ?? atual.length;
    const fim = el?.selectionEnd ?? atual.length;
    const antes = atual.slice(0, ini);
    const sep = antes && !/\s$/.test(antes) ? " " : "";
    setPar(antes + sep + c + " " + atual.slice(fim));
    requestAnimationFrame(() => {
      const pos = (antes + sep + c + " ").length;
      el?.focus();
      el?.setSelectionRange(pos, pos);
    });
  };

  const feito = [etapa > 0, !!(g.tese && g.arg1 && g.arg2 && g.proposta), ...g.p.map((p) => linhasDe(p).linhas >= 3), false];
  const textoFinal = g.p.filter((p) => p.trim()).join("\n\n");
  const analise = etapa === 6 && textoFinal ? analisarRedacao(textoFinal, tema.conceitos) : null;
  const total = linhasDe(textoFinal);
  const lembrete = ([["Sua tese", g.tese], ["Seu argumento 1", g.arg1], ["Seu argumento 2", g.arg2], ["Sua proposta", g.proposta]] as const)[idx];

  return (
    <div className="rd-page rd-page--fixed">
      <ol className="rd-steps" aria-label="Etapas da escrita">
        {ETAPAS.map((t, i) => (
          <li key={t}>
            <button type="button" aria-current={i === etapa ? "step" : undefined} data-done={(feito[i] && i !== etapa) || undefined} onClick={() => setEtapa(i)}>
              <i>{feito[i] && i !== etapa ? <Check aria-label="Pronta" /> : i + 1}</i>
              <span>{t}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="rd-scroll" ref={corpo}>
        {etapa === 0 ? (
          <div className="rd-cols">
            <section>
              <h3>
                <Target aria-hidden="true" /> Leia o comando como a banca
              </h3>
              <blockquote>{tema.enunciado}</blockquote>
              <p className="rd-lead">
                Sublinhe três coisas: o <b>tema</b>, o <b>verbo de comando</b> (discorra, analise, proponha) e qualquer <b>limite</b>. Quem responde
                a um tema parecido, e não ao pedido, perde a nota técnica.
              </p>
            </section>
            <section className="rd-soft">
              <h3>O que precisa aparecer no texto</h3>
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

        {etapa === 1 ? (
          <div className="rd-planner">
            <p className="rd-lead">
              Decida o texto inteiro em quatro frases. Se um campo não sai, ainda não é hora de redigir.
            </p>
            {(
              [
                ["tese", "Tese", "Sua posição em uma frase.", tema.tese],
                ["arg1", "Argumento 1", "A primeira razão que sustenta a tese.", tema.argumentos[0] ?? ""],
                ["arg2", "Argumento 2", "Outra razão, diferente da primeira.", tema.argumentos[1] ?? ""],
                ["proposta", "Proposta", "Quem faz, o quê, como e para quê.", tema.proposta],
              ] as const
            ).map(([k, rot, ajuda, ex]) => (
              <div key={k} className="rd-field">
                <label htmlFor={`rd-${k}`}>
                  <b>{rot}</b> <small>{ajuda}</small>
                </label>
                <textarea id={`rd-${k}`} rows={3} value={g[k]} onChange={(e) => salvar({ ...g, [k]: e.target.value })} />
                <details>
                  <summary>Ver um exemplo</summary>
                  <p>{ex}</p>
                </details>
              </div>
            ))}
          </div>
        ) : null}

        {licao ? (
          <div className="rd-cols rd-cols--write">
            <section className="rd-soft">
              <h3>
                <Lightbulb aria-hidden="true" /> {FUNCAO_PAPEL[idx]}
              </h3>
              <ol className="rd-formula" aria-label="Estrutura do parágrafo">
                {licao.formula.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
              {lembrete?.[1] ? (
                <p className="rd-remind">
                  <b>{lembrete[0]}:</b> {lembrete[1]}
                </p>
              ) : null}
              <ul className="rd-ticks">
                {licao.dicas.map((d) => (
                  <li key={d}>
                    <Check aria-hidden="true" /> {d}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rd-pad">
              <textarea
                ref={area}
                className="rd-paper"
                aria-label={PAPEIS[idx]}
                value={g.p[idx] ?? ""}
                onChange={(e) => setPar(e.target.value)}
                placeholder={`Escreva aqui: ${PAPEIS[idx]!.toLowerCase()}`}
                onFocus={() => {
                  if (!g.p[idx] && licao.inicio) setPar(licao.inicio);
                }}
              />
              <Medidor texto={g.p[idx] ?? ""} faixa={licao.faixa} />
              <div className="rd-chips" role="group" aria-label="Conectivos: toque para inserir">
                {licao.conectivos.map((c) => (
                  <button key={c} type="button" onClick={() => inserir(c)}>
                    <Plus aria-hidden="true" /> {c}
                  </button>
                ))}
              </div>
              <button type="button" className="rd-link" aria-expanded={exemplo} onClick={() => setExemplo((v) => !v)}>
                {exemplo ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                {exemplo ? "Ocultar o parágrafo-modelo" : "Comparar com o parágrafo-modelo"}
              </button>
              {exemplo ? (
                <p className="rd-model">
                  <ComConectivos texto={tema.modelo[idx] ?? ""} />
                </p>
              ) : null}
            </section>
          </div>
        ) : null}

        {etapa === 6 ? (
          <div className="rd-cols">
            <section>
              <h3>
                Seu texto{" "}
                <small>
                  {total.linhas} linhas estimadas, {total.linhas < 20 ? "abaixo do mínimo de 20" : total.linhas > 30 ? "acima do máximo de 30" : "dentro do limite"}
                </small>
              </h3>
              {textoFinal ? (
                <div className="rd-text">
                  {g.p.map((p, i) =>
                    p.trim() ? (
                      <p key={i}>
                        <ComConectivos texto={p} />
                      </p>
                    ) : null,
                  )}
                </div>
              ) : (
                <p className="rd-lead">Escreva os parágrafos nas etapas anteriores e o texto aparece montado aqui.</p>
              )}
              {analise ? <Placar est={analise.estimativa} /> : null}
            </section>
            <section className="rd-soft">
              <h3>
                Antes de entregar{" "}
                <small>
                  {marcados.filter(Boolean).length} de {CHECKLIST_FINAL.length}
                </small>
              </h3>
              <ul className="rd-checks">
                {CHECKLIST_FINAL.map((c, i) => (
                  <li key={c}>
                    <button type="button" aria-pressed={!!marcados[i]} onClick={() => setMarcados((m) => Object.assign([...m], { [i]: !m[i] }))}>
                      {marcados[i] ? <CircleCheck aria-hidden="true" /> : <Circle aria-hidden="true" />}
                      <span>{c}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}
      </div>

      <footer className="rd-foot">
        <button type="button" className="lx-tool" disabled={etapa === 0} onClick={() => setEtapa((e) => e - 1)}>
          <ArrowLeft aria-hidden="true" /> Voltar
        </button>
        {etapa < 6 ? (
          <button type="button" className="lx-go" onClick={() => setEtapa((e) => e + 1)}>
            {ETAPAS[etapa + 1]} <ArrowRight aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="lx-go" disabled={!textoFinal} onClick={() => levarParaTreino(textoFinal)}>
            <PenLine aria-hidden="true" /> Levar para o treino com tempo
          </button>
        )}
      </footer>
    </div>
  );
}

/** Estimativa por critério, em barras curtas. */
export function Placar({ est }: { est: ReturnType<typeof analisarRedacao>["estimativa"] }) {
  return (
    <div className="rd-score">
      {(
        [
          ["Formal", est.formal, 12],
          ["Textual", est.textual, 12],
          ["Técnico", est.tecnico, 16],
          ["Total", est.total, 40],
        ] as const
      ).map(([n, v, m]) => (
        <div key={n}>
          <span>{n}</span>
          <i aria-hidden="true">
            <u style={{ width: `${(v / m) * 100}%` }} />
          </i>
          <b>
            {num(v)}
            <small>/{m}</small>
          </b>
        </div>
      ))}
      <p>Estimativa didática por regras, não é a nota oficial.</p>
    </div>
  );
}

export function Medidor({ texto, faixa }: { texto: string; faixa: [number, number] }) {
  const { palavras, linhas } = linhasDe(texto);
  const [min, max] = faixa;
  const tom = linhas === 0 ? undefined : linhas < min ? "low" : linhas > max ? "high" : "ok";
  return (
    <div className="rd-meter" data-tom={tom}>
      <i aria-hidden="true">
        <u style={{ width: `${Math.min(100, (linhas / max) * 100)}%` }} />
        <em style={{ left: `${(min / max) * 100}%` }} />
      </i>
      <span>
        {linhas} de {min} a {max} linhas, {palavras} palavras
      </span>
    </div>
  );
}

/* ------------------------------ Redação comentada ------------------------------ */
export function RdModelo({ tema, treinar }: { tema: TemaRedacao; treinar: () => void }) {
  const [i, setI] = React.useState(0);
  const [con, setCon] = React.useState(true);
  React.useEffect(() => setI(0), [tema.id]);
  const par = tema.modelo[i] ?? "";
  const achados = new Set((par.match(CONECTIVO_RE) ?? []).map((c) => c.toLowerCase()));
  const usados = TODOS_CONECTIVOS.filter((c) => achados.has(c.i.toLowerCase())).slice(0, 5);
  const base = [["A tese", tema.tese], ["O argumento", tema.argumentos[0]], ["O argumento", tema.argumentos[1]], ["A proposta", tema.proposta]][i];
  return (
    <div className="rd-page rd-page--fixed">
      <Cabecalho t="Redação comentada" p="Toque em um parágrafo para ver o papel dele no texto.">
        <button type="button" className="lx-tool" aria-pressed={con} onClick={() => setCon((v) => !v)}>
          {con ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />} {con ? "Ocultar conectivos" : "Mostrar conectivos"}
        </button>
      </Cabecalho>
      <div className="rd-scroll rd-cols rd-cols--model">
        <div className="rd-essay" data-con={con || undefined}>
          {tema.modelo.map((p, n) => (
            <button key={n} type="button" aria-pressed={n === i} onClick={() => setI(n)}>
              <b>{PAPEIS[n] ?? `Parágrafo ${n + 1}`}</b>
              <span>
                <ComConectivos texto={p} />
              </span>
            </button>
          ))}
        </div>
        <section className="rd-soft" aria-live="polite">
          <h3>{PAPEIS[i]}</h3>
          <p className="rd-lead">{FUNCAO_PAPEL[i]}</p>
          {base?.[1] ? (
            <p className="rd-remind">
              <b>{base[0]}:</b> {base[1]}
            </p>
          ) : null}
          {usados.length ? (
            <dl className="rd-dl">
              {usados.map((c) => (
                <div key={c.i}>
                  <dt>{c.i}</dt>
                  <dd>{c.f}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </section>
      </div>
      <footer className="rd-foot">
        <small>Texto autoral da plataforma, para apoio de estrutura. Confira as leis na fonte.</small>
        <button type="button" className="lx-go" onClick={treinar}>
          <PenLine aria-hidden="true" /> Escrever sobre este tema
        </button>
      </footer>
    </div>
  );
}

/* ------------------------------ Kit de escrita ------------------------------ */
const KIT = ["Esqueletos", "Conectivos", "Erros comuns"] as const;
export function RdKit() {
  const [k, setK] = React.useState<(typeof KIT)[number]>("Esqueletos");
  const [esq, setEsq] = React.useState(ESQUELETOS[0]!.id);
  const [teste, setTeste] = React.useState(false);
  const [vistos, setVistos] = React.useState<string[]>([]);
  const e = ESQUELETOS.find((x) => x.id === esq) ?? ESQUELETOS[0]!;
  const copiar = async (t: string) => {
    try {
      await navigator.clipboard.writeText(t);
      toast.success(`“${t}” copiado.`);
    } catch {
      toast.error("Não foi possível copiar neste navegador.");
    }
  };
  return (
    <div className="rd-page">
      <Cabecalho
        t="Kit de escrita"
        p={k === "Esqueletos" ? "Modelos de estrutura com lacunas para preencher." : k === "Conectivos" ? "Toque em um conectivo para copiar." : "A forma errada e a certa, lado a lado."}
      >
        {k === "Esqueletos" ? (
          <select className="rd-select" aria-label="Tipo de esqueleto" value={esq} onChange={(ev) => setEsq(ev.target.value)}>
            {ESQUELETOS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.nome}
              </option>
            ))}
          </select>
        ) : k === "Erros comuns" ? (
          <button
            type="button"
            className="lx-tool"
            aria-pressed={teste}
            onClick={() => {
              setTeste((v) => !v);
              setVistos([]);
            }}
          >
            {teste ? <RotateCcw aria-hidden="true" /> : <EyeOff aria-hidden="true" />} {teste ? "Mostrar tudo" : "Testar memória"}
          </button>
        ) : null}
      </Cabecalho>
      <Abas itens={KIT} atual={k} mudar={setK} nome="Kit de escrita" />
      {k === "Esqueletos" ? (
        <>
          <p className="rd-note rd-note--top">
            <b>Quando usar:</b> {e.quandoUsar}
          </p>
          <ol className="rd-skel">
            {e.blocos.map((b) => (
              <li key={b.papel}>
                <h3>
                  {b.papel} <small>{b.linhas}</small>
                </h3>
                <p>{b.modelo}</p>
                <small>{b.dica}</small>
              </li>
            ))}
          </ol>
        </>
      ) : null}
      {k === "Conectivos" ? (
        <div className="rd-cons">
          {CONECTIVOS.map((c) => (
            <section key={c.funcao}>
              <h3>{c.funcao}</h3>
              <div className="rd-chips">
                {c.itens.map((i) => (
                  <button key={i} type="button" onClick={() => void copiar(i)}>
                    <Copy aria-hidden="true" /> {i}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
      {k === "Erros comuns" ? (
        <ul className="rd-errs">
          {ERROS_FORMAIS.map((er) => {
            const oculto = teste && !vistos.includes(er.errado);
            return (
              <li key={er.errado}>
                <s>{er.errado}</s>
                {oculto ? (
                  <button type="button" onClick={() => setVistos((v) => [...v, er.errado])}>
                    <Eye aria-hidden="true" /> Ver a forma certa
                  </button>
                ) : (
                  <>
                    <b>{er.certo}</b>
                    <small>{er.dica}</small>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
