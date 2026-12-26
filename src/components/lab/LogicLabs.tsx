import * as React from "react";
import { ChevronLeft, ChevronRight, Delete, Eraser } from "lucide-react";
import { CONN, NOT, apply, compare, envs, evaluate, negate, parse, show, table, toWords, type NegationStep, type Node, type Op, type Phrase } from "@/lib/lab/logic";
import { CLASSIFY } from "@/lib/lab/drills";
import { Bench, Choice, Formula, Lines, More, Note, Steps, Switch, Tree, VF } from "./parts";

const OPS = Object.keys(CONN) as Op[];
const read = (src: string): { node: Node | null; error: string } => {
  try { return { node: parse(src), error: "" }; } catch (e) { return { node: null, error: e instanceof Error ? e.message : "Fórmula inválida." }; }
};
const WORDS: Record<string, Phrase>[] = [
  { p: { who: "Ana", does: "estuda" }, q: { who: "Bruno", does: "viaja" } },
  { p: { who: "O réu", does: "é culpado" }, q: { who: "O juiz", does: "decreta a prisão" } },
  { p: { who: "O perito", does: "chega cedo" }, q: { who: "O laudo", does: "sai hoje" } },
];

/** Duas frases que o aluno pode escrever: quem + o que faz. O “não” entra sozinho no lugar certo. */
function PhraseInputs({ words, onChange }: { words: Record<string, Phrase>; onChange: (w: Record<string, Phrase>) => void }) {
  return (
    <div className="lab-phrases">
      {["p", "q"].map((v) => (
        <fieldset key={v}>
          <legend><Formula>{v}</Formula></legend>
          <input aria-label={`Quem, na proposição ${v}`} maxLength={40} value={words[v]!.who} onChange={(e) => onChange({ ...words, [v]: { ...words[v]!, who: e.target.value } })} />
          <input aria-label={`O que faz, na proposição ${v}`} maxLength={60} value={words[v]!.does} onChange={(e) => onChange({ ...words, [v]: { ...words[v]!, does: e.target.value } })} />
        </fieldset>
      ))}
      <button type="button" className="lab-link" onClick={() => onChange(WORDS[(WORDS.findIndex((w) => w["p"]!.who === words["p"]!.who) + 1) % WORDS.length]!)}>Outro exemplo</button>
    </div>
  );
}
const OpChoice = ({ op, onChange }: { op: Op; onChange: (o: Op) => void }) => (
  <Choice label="Conectivo" value={op} onChange={onChange} options={OPS.map((o) => ({ id: o, label: <><Formula>{CONN[o].sym}</Formula> {CONN[o].name}</> }))} />
);

/** Caminhos do circuito de cada conectivo: em cada um, os contatos ficam em série. `true` = fecha com V; `false` = fecha com F. */
const PATHS: Record<Op, { p?: boolean; q?: boolean }[]> = {
  and: [{ p: true, q: true }], or: [{ p: true }, { q: true }], xor: [{ p: true, q: false }, { p: false, q: true }],
  if: [{ p: false }, { q: true }], iff: [{ p: true, q: true }, { p: false, q: false }],
};
const CIRCUIT: Record<Op, string> = {
  and: "Contatos em série: a corrente só chega à lâmpada se os dois fecharem.",
  or: "Contatos em paralelo: basta um caminho fechado para a lâmpada acender.",
  xor: "Cada caminho pede um V e um F. Com valores iguais, nenhum fecha.",
  if: "O caminho de cima fecha quando a primeira é F. O de baixo, quando a segunda é V. Só V com F corta os dois.",
  iff: "Um caminho fecha com V e V. O outro, com F e F.",
};
/** Circuito do conectivo: os contatos abrem e fecham, e a lâmpada acende quando a fórmula é V. */
function Circuit({ op, names, values, onToggle }: { op: Op; names: Record<"p" | "q", string>; values: Record<"p" | "q", boolean>; onToggle: (v: "p" | "q") => void }) {
  const paths = PATHS[op], ys = paths.length === 1 ? [100] : [56, 144], lit = paths.some((x) => (["p", "q"] as const).every((v) => x[v] === undefined || x[v] === values[v]));
  return (
    <svg className="lab-draw lab-circuit" viewBox="0 0 560 232" role="img" aria-label={`Circuito da ${CONN[op].name.toLowerCase()}. Lâmpada ${lit ? "acesa: V" : "apagada: F"}`}>
      <path className="lab-wire" data-live d="M44 82V100H92" /><path className="lab-wire" data-live={lit || undefined} d="M44 122V208H488V136" />
      {paths.length > 1 && <><path className="lab-wire" data-live d={`M92 ${ys[0]}V${ys[1]}`} /><path className="lab-wire" data-live={lit || undefined} d={`M384 ${ys[0]}V${ys[1]}`} /></>}
      <path className="lab-wire" data-live={lit || undefined} d="M384 100H452" />
      <path className="lab-cell" d="M26 100H62" /><path className="lab-cell" data-thin d="M34 113H54" />
      {paths.map((path, i) => {
        const y = ys[i]!, list = (["p", "q"] as const).filter((v) => path[v] !== undefined), xs = list.length === 1 ? [238] : [168, 308];
        const closed = list.map((v) => path[v] === values[v]), reach = (k: number) => closed.slice(0, k).every(Boolean);
        return (
          <g key={i}>
            {list.map((v, k) => {
              const x = xs[k]!, from = k ? xs[k - 1]! + 26 : 92, on = closed[k]!;
              return (
                <g key={v}>
                  <path className="lab-wire" data-live={reach(k) || undefined} d={`M${from} ${y}H${x - 26}`} />
                  <g className="lab-contact" data-v={values[v] ? "v" : "f"} onClick={() => onToggle(v)}>
                    <rect x={x - 48} y={y - 46} width="96" height="60" fill="transparent" />
                    <line className="lab-arm" data-live={(reach(k) && on) || undefined} x1={x - 26} y1={y} x2={x + 26} y2={y} style={{ transform: on ? "none" : "rotate(-27deg)", transformOrigin: `${x - 26}px ${y}px` }} />
                    <circle className="lab-pin" cx={x - 26} cy={y} r="4.5" /><circle className="lab-pin" cx={x + 26} cy={y} r="4.5" />
                    <text className="lab-contact__t" x={x} y={y + 28}>{names[v]} é {path[v] ? "V" : "F"}</text>
                  </g>
                </g>
              );
            })}
            <path className="lab-wire" data-live={reach(list.length) || undefined} d={`M${xs[list.length - 1]! + 26} ${y}H384`} />
          </g>
        );
      })}
      <g className="lab-lamp" data-on={lit || undefined}>
        <circle className="lab-lamp__glow" cx="488" cy="96" r="58" />
        {[-120, -90, -60, -150, -30].map((a) => <line key={a} className="lab-lamp__ray" x1={488 + 46 * Math.cos((a * Math.PI) / 180)} y1={96 + 46 * Math.sin((a * Math.PI) / 180)} x2={488 + 57 * Math.cos((a * Math.PI) / 180)} y2={96 + 57 * Math.sin((a * Math.PI) / 180)} />)}
        <circle className="lab-lamp__bulb" cx="488" cy="96" r="36" /><path className="lab-lamp__base" d="M473 131H503V139H473z" />
        <text className="lab-lamp__t" x="488" y="106">{lit ? "V" : "F"}</text>
      </g>
    </svg>
  );
}

export function ConnectivesLab() {
  const [op, setOp] = React.useState<Op>("if");
  const [e, setE] = React.useState<Record<string, boolean>>({ p: true, q: false });
  const [no, setNo] = React.useState({ p: false, q: false });
  const [words, setWords] = React.useState(WORDS[0]!);
  const lit = (v: "p" | "q"): Node => (no[v] ? { k: "not", a: { k: "var", v } } : { k: "var", v });
  const node: Node = { k: op, a: lit("p"), b: lit("q") };
  const a = evaluate(lit("p"), e), b = evaluate(lit("q"), e), result = apply(op, a, b), names = { p: no.p ? "~p" : "p", q: no.q ? "~q" : "q" };
  return (
    <>
      <OpChoice op={op} onChange={setOp} />
      <Bench stage={
        <>
          <Circuit op={op} names={names} values={{ p: a, q: b }} onToggle={(v) => setE({ ...e, [v]: !e[v] })} />
          <p className="lab-caption">{CIRCUIT[op]}</p>
          <div className="lab-controls">
            {(["p", "q"] as const).map((v) => (
              <div key={v}>
                <Switch name={v} v={!!e[v]} onChange={(x) => setE({ ...e, [v]: x })} />
                <button type="button" className="lab-btn" aria-pressed={no[v]} onClick={() => setNo({ ...no, [v]: !no[v] })}>Negar <Formula>{v}</Formula></button>
              </div>
            ))}
            <p aria-live="polite"><Formula big>{show(node)}</Formula><VF v={result} on /></p>
          </div>
        </>
      }>
        <p className="lab-sentence" data-v={result ? "v" : "f"}>{toWords(node, words)}.</p>
        <table className="lab-table">
          <thead><tr>{[names.p, names.q, `${names.p} ${CONN[op].sym} ${names.q}`].map((h) => <th key={h} scope="col"><Formula>{h}</Formula></th>)}</tr></thead>
          <tbody>{envs(["p", "q"]).map((r, i) => (
            <tr key={i} data-on={(r["p"] === a && r["q"] === b) || undefined}><td><VF v={!!r["p"]} /></td><td><VF v={!!r["q"]} /></td><td><VF v={apply(op, !!r["p"], !!r["q"])} on /></td></tr>
          ))}</tbody>
        </table>
        <div><h4>Lê-se “{CONN[op].read}”</h4><p><strong>{CONN[op].rule}</strong> {CONN[op].tip}</p></div>
      </Bench>
      <More title="Trocar a frase do exemplo"><PhraseInputs words={words} onChange={setWords} /></More>
      <More title="Todos os símbolos e a ordem de resolver">
        <div className="lab-scroll"><table className="lab-table" data-text>
          <thead><tr><th scope="col">Símbolo</th><th scope="col">Nome</th><th scope="col">Leitura</th><th scope="col">Regra</th></tr></thead>
          <tbody>{[NOT, ...OPS.map((o) => CONN[o])].map((c) => <tr key={c.sym}><td><Formula big>{c.sym}</Formula></td><td>{c.name}</td><td>{c.read}</td><td>{c.rule}</td></tr>)}</tbody>
        </table></div>
        <p>Sem parênteses, resolva nesta ordem: <Formula>~</Formula>, depois <Formula>∧</Formula>, depois <Formula>∨</Formula> e <Formula>⊻</Formula>, depois <Formula>→</Formula> e, por último, <Formula>↔</Formula>.</p>
      </More>
    </>
  );
}

/** Teclado de símbolos: insere onde está o cursor. */
function FormulaPad({ value, onChange, label = "Fórmula" }: { value: string; onChange: (v: string) => void; label?: string }) {
  const ref = React.useRef<HTMLInputElement>(null);
  const put = (s: string) => {
    const el = ref.current, a = el?.selectionStart ?? value.length, b = el?.selectionEnd ?? value.length;
    onChange(value.slice(0, a) + s + value.slice(b));
    requestAnimationFrame(() => { el?.focus({ preventScroll: true }); el?.setSelectionRange(a + s.length, a + s.length); });
  };
  const back = () => {
    const el = ref.current, a = el?.selectionStart ?? value.length, b = el?.selectionEnd ?? value.length, from = a === b ? Math.max(0, a - 1) : a;
    onChange(value.slice(0, from) + value.slice(b));
    requestAnimationFrame(() => el?.setSelectionRange(from, from));
  };
  const keep = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className="lab-pad">
      <input ref={ref} aria-label={label} value={value} maxLength={60} spellCheck={false} autoComplete="off" autoCapitalize="off" onChange={(e) => onChange(e.target.value)} />
      <div role="group" aria-label="Inserir símbolo">
        {["p", "q", "r", "~", "∧", "∨", "⊻", "→", "↔", "(", ")"].map((s) => (
          <button key={s} type="button" onMouseDown={keep} onClick={() => put(["∧", "∨", "⊻", "→", "↔"].includes(s) ? ` ${s} ` : s)} title={s === "~" ? NOT.name : OPS.map((o) => CONN[o]).find((c) => c.sym === s)?.name}><Formula>{s}</Formula></button>
        ))}
        <button type="button" onMouseDown={keep} onClick={back} aria-label="Apagar um símbolo"><Delete aria-hidden="true" /></button>
        <button type="button" onMouseDown={keep} onClick={() => onChange("")} aria-label="Limpar a fórmula"><Eraser aria-hidden="true" /></button>
      </div>
    </div>
  );
}

const KIND_TEXT = {
  tautologia: "Só há V na última coluna. É verdadeira em qualquer situação.",
  contradição: "Só há F na última coluna. É falsa em qualquer situação.",
  contingência: "Há V e F na última coluna. Depende dos valores das partes.",
} as const;

export function TruthTableLab() {
  const [src, setSrc] = React.useState("(p → q) ∧ ~q");
  const [mode, setMode] = React.useState<"completa" | "ver" | "montar">("completa");
  const { node, error } = React.useMemo(() => read(src), [src]);
  const t = React.useMemo(() => (node ? table(node) : null), [node]);
  return (
    <>
      <div className="lab-tools"><FormulaPad value={src} onChange={setSrc} />
        <Examples value={src} onChange={setSrc} list={["(p → q) ∧ ~q", "~(p ∧ q)", "(p → q) ↔ (~p ∨ q)", "(p ∨ q) → r"]} />
        <Choice label="Modo da tabela" value={mode} onChange={setMode} options={[{ id: "completa", label: "Tabela pronta" }, { id: "ver", label: "Ver montar" }, { id: "montar", label: "Eu monto" }]} /></div>
      {!t ? <Note tone="bad">{error}</Note> : mode === "completa" ? <Full key={show(t.root)} t={t} /> : mode === "ver" ? <Guided key={show(t.root)} t={t} /> : <Build key={show(t.root)} t={t} />}
    </>
  );
}
function Examples({ value, onChange, list }: { value: string; onChange: (v: string) => void; list: readonly string[] }) {
  return (
    <label className="lab-select">Exemplos
      <select value={list.includes(value) ? value : ""} onChange={(e) => e.target.value && onChange(e.target.value)}><option value="">Escolha…</option>{list.map((f) => <option key={f}>{f}</option>)}</select>
    </label>
  );
}
type Table = ReturnType<typeof table>;
const POWER = ["", "", "²", "³", "⁴", "⁵", "⁶"];
const Lead = ({ t }: { t: Table }) => <p className="lab-caption">{t.vars.length} {t.vars.length === 1 ? "proposição" : "proposições"}: 2{POWER[t.vars.length] ?? `^${t.vars.length}`} = {t.rows.length} linhas. Cada proposição a mais dobra a tabela.</p>;
const Kind = ({ t }: { t: Table }) => <Note><strong className="lab-kind">{t.kind}</strong> {KIND_TEXT[t.kind]}</Note>;
/** A tabela pronta; a linha escolhida aparece resolvida na árvore ao lado. */
function Full({ t }: { t: Table }) {
  const [row, setRow] = React.useState(0);
  return (
    <Bench wide stage={
      <>
        <div className="lab-scroll"><table className="lab-table" data-pick>
          <thead><tr>{t.columns.map((c) => <th key={c.text} scope="col"><Formula>{c.text}</Formula></th>)}</tr></thead>
          <tbody>{t.rows.map((_, r) => (
            <tr key={r} data-on={row === r || undefined} tabIndex={0} aria-label={`Ver a linha ${r + 1} na árvore`} onClick={() => setRow(r)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setRow(r); } }}>
              {t.columns.map((c, i) => <td key={c.text}><VF v={c.values[r]!} on={i === t.columns.length - 1} /></td>)}
            </tr>
          ))}</tbody>
        </table></div>
        <Lead t={t} />
      </>
    }>
      <h4>Linha {row + 1} resolvida</h4>
      <Tree node={t.root} env={t.rows[row]!} />
      <p>Comece pelas letras, embaixo, e suba até o conectivo principal. Toque em outra linha da tabela para comparar.</p>
      <Kind t={t} />
    </Bench>
  );
}
const howTo = (t: Table, i: number) => {
  const n = t.columns[i]!.node;
  if (n.k === "var") {
    const block = 2 ** (t.vars.length - 1 - t.vars.indexOf(n.v));
    return `Alterne de ${block} em ${block}: ${block === 1 ? "um V, um F" : `${block} V, depois ${block} F`}, até o fim.`;
  }
  return n.k === "not" ? NOT.rule : `${CONN[n.k].name}. ${CONN[n.k].rule}`;
};
function Guided({ t }: { t: Table }) {
  const [at, setAt] = React.useState(t.vars.length);
  const [row, setRow] = React.useState<number | null>(null);
  const col = t.columns[at], full = at >= t.columns.length;
  const from = col?.from ?? [];
  const env = t.rows[row ?? 0]!;
  return (
    <Bench wide stage={
      <>
        <div className="lab-scroll"><table className="lab-table">
          <thead><tr>{t.columns.map((c, i) => <th key={c.text} scope="col" data-now={i === at || undefined} data-from={from.includes(i) || undefined}><Formula>{c.text}</Formula></th>)}</tr></thead>
          <tbody>{t.rows.map((_, r) => (
            <tr key={r} data-on={row === r || undefined} onMouseEnter={() => setRow(r)} onMouseLeave={() => setRow(null)}>
              {t.columns.map((c, i) => <td key={c.text} data-now={i === at || undefined} data-from={from.includes(i) || undefined}>{i <= at ? <VF v={c.values[r]!} on={i === t.columns.length - 1} /> : <span className="lab-blank" />}</td>)}
            </tr>
          ))}</tbody>
        </table></div>
        <div className="lab-actions">
          <button type="button" className="lab-btn" onClick={() => setAt((x) => Math.max(t.vars.length - 1, x - 1))} disabled={at < t.vars.length}><ChevronLeft aria-hidden="true" /> Voltar</button>
          <button type="button" className="lab-main" onClick={() => setAt((x) => Math.min(t.columns.length, x + 1))} disabled={full}>{at === t.columns.length - 1 ? "Concluir" : "Próxima coluna"} <ChevronRight aria-hidden="true" /></button>
        </div>
      </>
    }>
      {full ? <><h4>Tabela pronta</h4><Kind t={t} /><Tree node={t.root} env={env} /></> : (
        <div aria-live="polite">
          <h4>Agora: <Formula>{col!.text}</Formula></h4>
          <p>{at < t.vars.length ? "Comece pelas proposições simples." : howTo(t, at)}</p>
          {col!.node.k !== "var" && <Tree node={col!.node} env={env} />}
          {col!.from.length > 0 && <Note>Linha {(row ?? 0) + 1}: {col!.from.map((f) => (t.columns[f]!.values[row ?? 0] ? "V" : "F")).join(col!.node.k === "not" || col!.node.k === "var" ? "" : ` ${CONN[col!.node.k].sym} `)} dá {col!.values[row ?? 0] ? "V" : "F"}. Passe o mouse em outra linha para conferir.</Note>}
        </div>
      )}
    </Bench>
  );
}
function Build({ t }: { t: Table }) {
  const blank = () => t.columns.map((c) => c.values.map((): boolean | null => null));
  const [cells, setCells] = React.useState(blank);
  const [checked, setChecked] = React.useState(false);
  const filled = cells.flat().filter((x) => x !== null).length, all = cells.flat().length;
  const wrong = cells.flatMap((c, i) => c.map((v, r) => v !== null && v !== t.columns[i]!.values[r])).filter(Boolean).length;
  const now = cells.findIndex((c, i) => c.some((v, r) => v === null || (checked && v !== t.columns[i]!.values[r])));
  const turn = (i: number, r: number) => {
    setChecked(false);
    setCells(cells.map((c, x) => (x === i ? c.map((v, y) => (y === r ? (v === null ? true : v ? false : null) : v)) : c)));
  };
  const done = filled === all && !wrong;
  return (
    <Bench wide stage={
      <>
        <div className="lab-scroll"><table className="lab-table" data-build>
          <thead><tr>{t.columns.map((c, i) => <th key={c.text} scope="col" data-now={i === now || undefined}><Formula>{c.text}</Formula></th>)}</tr></thead>
          <tbody>{t.rows.map((_, r) => (
            <tr key={r}>{t.columns.map((c, i) => {
              const v = cells[i]![r]!, bad = checked && v !== null && v !== c.values[r];
              return <td key={c.text} data-now={i === now || undefined}><button type="button" data-v={v === null ? undefined : v ? "v" : "f"} data-bad={bad || undefined} onClick={() => turn(i, r)} aria-label={`${c.text}, linha ${r + 1}: ${v === null ? "vazia" : v ? "V" : "F"}${bad ? ", errada" : ""}`}>{v === null ? "" : v ? "V" : "F"}</button></td>;
            })}</tr>
          ))}</tbody>
        </table></div>
        <div className="lab-actions">
          <button type="button" className="lab-main" onClick={() => setChecked(true)} disabled={!filled}>Conferir</button>
          <button type="button" className="lab-btn" onClick={() => { if (now < 0) return; setChecked(false); setCells(cells.map((c, i) => (i === now ? [...t.columns[i]!.values] : c))); }} disabled={now < 0}>Preencher esta coluna</button>
          <button type="button" className="lab-btn" onClick={() => { setCells(blank()); setChecked(false); }}><Eraser aria-hidden="true" /> Limpar</button>
        </div>
      </>
    }>
      <h4>Monte da esquerda para a direita</h4>
      <p>Na célula, um toque põe V, dois põem F e três limpam.</p>
      <progress className="lab-progress" value={filled} max={all} aria-label={`${filled} de ${all} células preenchidas`} />
      <div aria-live="polite">{done && checked ? <><Note tone="ok">Tabela certa.</Note><Kind t={t} /></>
        : checked && wrong ? <Note tone="bad">{wrong} {wrong === 1 ? "célula errada, marcada" : "células erradas, marcadas"} na tabela.</Note>
        : now >= 0 ? <Note><strong><Formula>{t.columns[now]!.text}</Formula></strong> {howTo(t, now)}</Note> : <Note>Tudo preenchido. Confira.</Note>}</div>
    </Bench>
  );
}

export function NegationLab() {
  const [tab, setTab] = React.useState<"frase" | "formula" | "todo">("frase");
  return (
    <>
      <Choice label="O que negar" value={tab} onChange={setTab} options={[{ id: "frase", label: "Uma frase" }, { id: "formula", label: "Uma fórmula" }, { id: "todo", label: "Todo, algum, nenhum" }]} />
      {tab === "frase" ? <NegatePhrase /> : tab === "formula" ? <NegateFormula /> : <Quantifiers />}
    </>
  );
}
const ERRORS: Record<Op, string> = {
  and: "“Não p e não q”. Se só uma parte falhar, a frase original já é falsa, então a negação precisa do “ou”.",
  or: "“Não p ou não q”. Para derrubar um “ou”, as duas partes têm de falhar.",
  xor: "Negar as duas partes. O resultado continuaria igual ao original.",
  if: "“Se não p, então não q”. A negação de “se… então” não tem “se”: ela afirma a primeira parte e nega a segunda.",
  iff: "Negar as duas partes. O resultado continuaria igual ao original.",
};
/** O erro mais comum na condicional: confundir a negação (MANÉ) com fórmulas que dizem o mesmo (NEYMAR, contrapositiva). */
const COND_MNEMONICS = [
  { f: "p ∧ ~q", tag: "MANÉ", meaning: "MAntém a primeira E NEga a segunda." },
  { f: "~p ∨ q", tag: "NEYMAR", meaning: "NEga a primeira OU MAntém a segunda." },
  { f: "~q → ~p", tag: "Contrapositiva", meaning: "Inverte a ordem e nega as duas." },
];
/** Frase e negação lado a lado, com o sinal de oposto no meio. */
const Flip = ({ a, b, textA, textB }: { a: Node; b: Node; textA?: string; textB?: string }) => (
  <div className="lab-flip" aria-live="polite">
    <div><span>Original</span>{textA && <p>{textA}.</p>}<Formula big>{show(a)}</Formula></div>
    <i aria-hidden="true">~</i>
    <div data-neg><span>Negação</span>{textB && <p>{textB}.</p>}<Formula big>{show(b)}</Formula></div>
  </div>
);
function NegatePhrase() {
  const [op, setOp] = React.useState<Op>("if");
  const [words, setWords] = React.useState(WORDS[0]!);
  const src: Node = { k: op, a: { k: "var", v: "p" }, b: { k: "var", v: "q" } };
  const steps: NegationStep[] = [], out = negate(src, steps);
  return (
    <>
      <OpChoice op={op} onChange={setOp} />
      <Bench stage={
        <>
          <Flip a={src} b={out} textA={toWords(src, words)} textB={toWords(out, words)} />
          <Lines base={src} others={[{ node: out }]} />
          <PhraseInputs words={words} onChange={setWords} />
        </>
      }>
        <Steps title="Como negar">{[`Ache o conectivo principal: ${CONN[op].name.toLowerCase()}, ${CONN[op].sym}.`, steps[0]!.rule, `Escreva: ${show(out)}.`].map((s) => <Formula key={s}>{s}</Formula>)}</Steps>
        {op === "if" && <Note><strong>Pense numa promessa.</strong> Ela só vira mentira quando a primeira parte acontece e a segunda não. Negar é descrever só essa situação.</Note>}
        <Note tone="bad"><strong>Erro comum:</strong> {ERRORS[op]}</Note>
      </Bench>
      {op === "if" && (
        <section className="lab-section">
          <h4>MANÉ, NEYMAR e contrapositiva: qual é a negação?</h4>
          <Lines base={parse("p → q")} others={COND_MNEMONICS.map((m) => ({ node: parse(m.f), label: m.tag }))} />
          <div className="lab-cards">{COND_MNEMONICS.map((m, i) => <div key={m.f} data-k={i ? "igual" : "contrario"}><strong>{m.tag}</strong><p>{m.meaning}</p><small>“{toWords(parse(m.f), words)}.”</small></div>)}</div>
          <p>Só o MANÉ troca o valor em toda linha: é a negação. NEYMAR e a contrapositiva dizem a mesma promessa de outro jeito.</p>
        </section>
      )}
    </>
  );
}
function NegateFormula() {
  const [src, setSrc] = React.useState("p → (q ∧ ~r)");
  const { node, error } = read(src);
  const steps: NegationStep[] = [], out = node ? negate(node, steps) : null;
  return (
    <>
      <FormulaPad value={src} onChange={setSrc} label="Fórmula para negar" />
      {!node || !out ? <Note tone="bad">{error}</Note> : (
        <Bench stage={<><Flip a={node} b={out} /><Lines base={node} others={[{ node: out }]} /></>}>
          {steps.length ? <Steps title="De fora para dentro">{steps.map((s, i) => <React.Fragment key={i}>{s.rule} <Formula>{s.text}</Formula>{s.text.includes("~~") ? " Duas negações seguidas se cancelam." : ""}</React.Fragment>)}</Steps> : <p>Proposição simples: basta colocar ou tirar o <Formula>~</Formula>.</p>}
        </Bench>
      )}
    </>
  );
}
function Quantifiers() {
  const [on, setOn] = React.useState([true, true, true, true, false, true]);
  const yes = on.filter(Boolean).length, all = yes === on.length, none = yes === 0;
  const PAIRS = [["Todo policial é atleta", all, "Algum policial não é atleta", !all, "Para derrubar “todo”, basta um que não seja."], ["Nenhum policial é atleta", none, "Algum policial é atleta", !none, "Para derrubar “nenhum”, basta um que seja."]] as const;
  return (
    <Bench stage={
      <>
        <div className="lab-people" role="group" aria-label="Policiais">
          {on.map((x, i) => <button key={i} type="button" aria-pressed={x} aria-label={`Policial ${i + 1}: ${x ? "é atleta" : "não é atleta"}`} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>
            <svg viewBox="0 0 72 84" aria-hidden="true">
              <path className="lab-body-fill" d="M8 82c0-20 11-30 28-30s28 10 28 30z" /><circle className="lab-skin" cx="36" cy="33" r="15" />
              <path className="lab-body-fill" d="M18 25c0-13 8-19 18-19s18 6 18 19c-6-3-12-4-18-4s-12 1-18 4z" /><path className="lab-cap" d="M17 25c12-6 26-6 38 0l-2 5c-11-4-23-4-34 0z" />
              {x && <><path className="lab-ribbon" d="M29 53l7 12 7-12" /><circle className="lab-medal" cx="36" cy="69" r="7.5" /></>}
            </svg><span>{x ? "Atleta" : "Não é"}</span></button>)}
        </div>
        <p className="lab-caption">Toque em um policial para dizer se ele é atleta. São {yes} de 6.</p>
      </>
    }>
      {PAIRS.map(([a, va, b, vb, why]) => (
        <div key={a} className="lab-pair"><div data-v={va ? "v" : "f"}><p>{a}.</p><VF v={va} on /></div><div data-v={vb ? "v" : "f"}><p>{b}.</p><VF v={vb} on /></div><small>Uma nega a outra. {why}</small></div>
      ))}
      <Note tone="bad"><strong>Erro comum:</strong> negar “todo” com “nenhum”. {!all && !none ? "Agora mesmo as duas são falsas, então uma não nega a outra." : "Mude uma figura do meio e as duas ficam falsas."}</Note>
    </Bench>
  );
}

const EQUIV = [
  { f: "~q → ~p", name: "Contrapositiva", how: "Inverta a ordem e negue as duas.", trap: false, exam: "A banca troca “se p, então q” por “se não q, então não p” e pergunta se mudou. É a mesma frase, reescrita." },
  { f: "~p ∨ q", name: "NEYMAR, a troca por “ou”", how: "Negue a primeira e mantenha a segunda.", trap: false, exam: "Serve para resolver a condicional sem usar “se… então”." },
  { f: "q → p", name: "Recíproca", how: "Só inverteu a ordem, sem negar nada.", trap: true, exam: "Pegadinha clássica: a banca troca p → q por q → p e pergunta se “é a mesma coisa” ou “é a negação”. Não é nem uma coisa nem outra." },
  { f: "~p → ~q", name: "Inversa", how: "Só negou as duas, sem inverter a ordem.", trap: true, exam: "Outra pegadinha parecida com a recíproca: nega as duas partes, mas não inverte. Também não equivale nem nega." },
  { f: "p ∧ ~q", name: "MANÉ", how: "É o contrário, não o mesmo.", trap: false, exam: "É a resposta certa quando a prova pede “a negação de p → q”." },
];
export function EquivalenceLab() {
  const [pick, setPick] = React.useState("~q → ~p");
  const [words, setWords] = React.useState(WORDS[0]!);
  const [own, setOwn] = React.useState(["~(p ∧ q)", "~p ∨ ~q"]);
  const src = parse("p → q"), other = parse(pick), c = compare(src, other), e = EQUIV.find((x) => x.f === pick)!;
  const A = read(own[0]!), B = read(own[1]!), mine = A.node && B.node ? compare(A.node, B.node) : null;
  return (
    <>
      <div className="lab-picks" role="group" aria-label="Comparar com p → q">
        {EQUIV.map((x) => { const r = compare(src, parse(x.f)); return (
          <button key={x.f} type="button" aria-pressed={x.f === pick} data-k={r.equal ? "igual" : r.opposite ? "contrario" : "misto"} onClick={() => setPick(x.f)}><Formula big>{x.f}</Formula><strong>{x.name}</strong><small>{r.equal ? "Equivale" : r.opposite ? "É a negação" : "Não equivale"}</small></button>
        ); })}
      </div>
      <Bench stage={
        <>
          <div className="lab-flip" data-rel={c.equal ? "igual" : c.opposite ? "contrario" : "misto"} aria-live="polite">
            <div><span>Original</span><p>{toWords(src, words)}.</p><Formula big>p → q</Formula></div>
            <i aria-hidden="true">{c.equal ? "≡" : c.opposite ? "~" : "≠"}</i>
            <div><span>{c.equal ? "Diz o mesmo" : c.opposite ? "Diz o contrário" : "Não diz o mesmo"}</span><p>{toWords(other, words)}.</p><Formula big>{pick}</Formula></div>
          </div>
          <Lines base={src} others={[{ node: other }]} />
          <PhraseInputs words={words} onChange={setWords} />
        </>
      }>
        <h4>{e.name}</h4><p>{e.how}</p>
        <Note tone={c.equal ? "ok" : "bad"}>{c.equal ? "As quatro situações batem: equivalente." : c.opposite ? "As quatro situações são contrárias: é a negação." : `${c.rows.filter((r) => r.a !== r.b).length} situações diferentes: não equivale nem nega.`}</Note>
        <p><strong>{e.trap ? "Armadilha de prova: " : "Na prova: "}</strong>{e.exam}</p>
        <p><strong>Vera Fischer:</strong> <Formula>p → q</Formula> só é falsa com a primeira V e a segunda F. É essa situação que decide cada comparação.</p>
      </Bench>
      <More title="Comparar duas fórmulas minhas">
        <div className="lab-two">{[0, 1].map((i) => <FormulaPad key={i} label={`Fórmula ${i + 1}`} value={own[i]!} onChange={(v) => setOwn(own.map((x, k) => (k === i ? v : x)))} />)}</div>
        {mine && A.node && B.node ? <><Lines base={A.node} others={[{ node: B.node }]} /><Note tone={mine.equal ? "ok" : "bad"}>{mine.equal ? "São equivalentes." : mine.opposite ? "Uma é a negação da outra." : "Não são equivalentes: veja as situações marcadas."}</Note></> : <Note tone="bad">{A.error || B.error}</Note>}
      </More>
    </>
  );
}

export function TautologyLab() {
  const [src, setSrc] = React.useState<string>("p ∨ ~p");
  const { node, error } = read(src);
  return (
    <>
      <div className="lab-picks" role="group" aria-label="Tipos de fórmula">
        {([["tautologia", "p ∨ ~p", "Chove ou não chove.", "igual"], ["contradição", "p ∧ ~p", "Chove e não chove.", "contrario"], ["contingência", "p → q", "Se chove, então a rua molha.", "misto"]] as const).map(([k, f, s, tone]) => (
          <button key={k} type="button" data-k={tone} aria-pressed={src === f} onClick={() => setSrc(f)}><Formula big>{f}</Formula><strong className="lab-kind">{k}</strong><small>{s}</small></button>
        ))}
      </div>
      <div className="lab-tools"><FormulaPad value={src} onChange={setSrc} label="Fórmula para testar" /><Examples value={src} onChange={setSrc} list={CLASSIFY} /></div>
      {node ? <Probe key={show(node)} node={node} /> : <Note tone="bad">{error}</Note>}
    </>
  );
}
/** O aluno testa cada situação com os interruptores; o nome só aparece quando a dúvida acaba. */
function Probe({ node }: { node: Node }) {
  const t = React.useMemo(() => table(node), [node]);
  const [env, setEnv] = React.useState(t.rows[0]!);
  const at = t.rows.findIndex((r) => t.vars.every((v) => r[v] === env[v]));
  const [seen, setSeen] = React.useState<number[]>([0]);
  const move = (e: Record<string, boolean>) => {
    setEnv(e);
    const i = t.rows.findIndex((r) => t.vars.every((v) => r[v] === e[v]));
    setSeen((s) => (s.includes(i) ? s : [...s, i]));
  };
  const got = seen.map((i) => t.result[i]!), mixed = got.includes(true) && got.includes(false), all = seen.length === t.rows.length;
  return (
    <>
      <Bench stage={
        <>
          <Tree node={node} env={env} />
          <div className="lab-controls">{t.vars.map((v) => <Switch key={v} name={v} v={!!env[v]} onChange={(x) => move({ ...env, [v]: x })} />)}
            <p aria-live="polite"><Formula big>{show(node)}</Formula><VF v={t.result[at]!} on /></p></div>
        </>
      }>
        <h4>Tente derrubar a fórmula</h4>
        <p>Mude os valores até testar todas as situações.</p>
        <div className="lab-cells" role="group" aria-label="Situações testadas">
          {t.rows.map((r, i) => <button key={i} type="button" aria-pressed={i === at} data-v={!seen.includes(i) ? undefined : t.result[i] ? "v" : "f"} onClick={() => move(r)}><span>{t.vars.map((v) => (r[v] ? "V" : "F")).join(" ")}</span><b>{seen.includes(i) ? (t.result[i] ? "V" : "F") : "?"}</b></button>)}
        </div>
        <Note tone={mixed || all ? "ok" : undefined}>{mixed ? <><strong className="lab-kind">Contingência</strong> Você achou um V e um F. Não precisa testar o resto.</> : all ? <><strong className="lab-kind">{t.kind}</strong> {KIND_TEXT[t.kind]}</> : `${seen.length} de ${t.rows.length} situações testadas. Até aqui, só deu ${got[0] ? "V" : "F"}.`}</Note>
      </Bench>
      <More title="Ver a tabela completa, coluna a coluna"><Guided t={t} /></More>
    </>
  );
}
