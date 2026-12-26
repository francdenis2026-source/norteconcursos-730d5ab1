import * as React from "react";
import { ChevronLeft, ChevronRight, Delete, Eraser } from "lucide-react";
import { CONN, NOT, apply, compare, envs, evaluate, negate, parse, show, table, toWords, type NegationStep, type Node, type Op, type Phrase } from "@/lib/lab/logic";
import { CLASSIFY } from "@/lib/lab/drills";
import { Choice, Formula, Note, Steps, Switch, VF } from "./parts";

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

export function ConnectivesLab() {
  const [op, setOp] = React.useState<Op>("if");
  const [e, setE] = React.useState<Record<string, boolean>>({ p: true, q: false });
  const [no, setNo] = React.useState({ p: false, q: false });
  const [words, setWords] = React.useState(WORDS[0]!);
  const lit = (v: "p" | "q"): Node => (no[v] ? { k: "not", a: { k: "var", v } } : { k: "var", v });
  const node: Node = { k: op, a: lit("p"), b: lit("q") };
  const a = evaluate(lit("p"), e), b = evaluate(lit("q"), e), result = apply(op, a, b);
  return (
    <>
      <OpChoice op={op} onChange={setOp} />
      <div className="lab-circuit-row">
        <div className="lab-circuit" data-v={result ? "v" : "f"}>
          {(["p", "q"] as const).map((v) => (
            <div key={v} className="lab-circuit__in" style={{ gridArea: v }}>
              <Switch name={v} v={!!e[v]} onChange={(x) => setE({ ...e, [v]: x })} />
              <button type="button" className="lab-negate" aria-pressed={no[v]} onClick={() => setNo({ ...no, [v]: !no[v] })}>Negar <Formula>{`~${v}`}</Formula></button>
            </div>
          ))}
          <span className="lab-circuit__op" style={{ gridArea: "o" }}><Formula big>{CONN[op].sym}</Formula></span>
          <div className="lab-circuit__out" style={{ gridArea: "r" }} aria-live="polite"><Formula big>{show(node)}</Formula><VF v={result} on /></div>
        </div>
        <table className="lab-table" data-small>
          <caption>Os quatro casos</caption>
          <thead><tr>{["p", "q", `p ${CONN[op].sym} q`].map((h) => <th key={h} scope="col"><Formula>{h}</Formula></th>)}</tr></thead>
          <tbody>{envs(["p", "q"]).map((r, i) => (
            <tr key={i} data-on={r["p"] === a && r["q"] === b || undefined}><td><VF v={!!r["p"]} /></td><td><VF v={!!r["q"]} /></td><td><VF v={apply(op, !!r["p"], !!r["q"])} on /></td></tr>
          ))}</tbody>
        </table>
      </div>
      <p className="lab-sentence">{toWords(node, words)}.</p>
      <div>
        <h4>{CONN[op].name}: lê-se “{CONN[op].read}”</h4>
        <p>{CONN[op].rule}</p><p>{CONN[op].tip}</p>
        <Note>Agora: {a ? "V" : "F"} {CONN[op].sym} {b ? "V" : "F"} dá {result ? "V" : "F"}.</Note>
      </div>
      <details className="lab-more"><summary>Escreva as suas frases</summary>
        <PhraseInputs words={words} onChange={setWords} />
      </details>
      <details className="lab-more"><summary>Ver todos os símbolos</summary>
        <div className="lab-scroll"><table className="lab-table" data-text>
          <thead><tr><th scope="col">Símbolo</th><th scope="col">Nome</th><th scope="col">Leitura</th><th scope="col">Regra</th></tr></thead>
          <tbody>{[NOT, ...OPS.map((o) => CONN[o])].map((c) => <tr key={c.sym}><td><Formula big>{c.sym}</Formula></td><td>{c.name}</td><td>{c.read}</td><td>{c.rule}</td></tr>)}</tbody>
        </table></div>
        <p>Sem parênteses, resolva nesta ordem: <Formula>~</Formula>, depois <Formula>∧</Formula>, depois <Formula>∨</Formula> e <Formula>⊻</Formula>, depois <Formula>→</Formula> e, por último, <Formula>↔</Formula>.</p>
      </details>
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
      <FormulaPad value={src} onChange={setSrc} />
      <Choice label="Exemplos" value={src} onChange={setSrc} options={["(p → q) ∧ ~q", "~(p ∧ q)", "(p → q) ↔ (~p ∨ q)", "(p ∨ q) → r"].map((x) => ({ id: x, label: <Formula>{x}</Formula> }))} />
      {!t ? <Note tone="bad">{error}</Note> : (
        <>
          <Choice label="Modo da tabela" value={mode} onChange={setMode} options={[{ id: "completa", label: "Tabela completa" }, { id: "ver", label: "Ver montar" }, { id: "montar", label: "Eu monto" }]} />
          {mode === "completa" ? <Full key={show(t.root)} t={t} /> : mode === "ver" ? <Guided key={show(t.root)} t={t} /> : <Build key={show(t.root)} t={t} />}
        </>
      )}
    </>
  );
}
type Table = ReturnType<typeof table>;
const POWER = ["", "", "²", "³", "⁴", "⁵", "⁶"];
/** Regra das linhas, por extenso: cada proposição a mais dobra as linhas (2ⁿ). */
function RuleNote({ t }: { t: Table }) {
  const n = t.vars.length;
  return (
    <Note>
      <strong className="lab-kind">Quantas linhas tem a tabela:</strong> cada proposição só pode ser V ou F (2 valores), e a tabela precisa de uma linha para cada combinação possível entre todas elas. Com {n} {n === 1 ? "proposição" : "proposições"} ({t.vars.join(", ")}), são 2{POWER[n] ?? `^${n}`} = {t.rows.length} linhas. Uma proposição a mais sempre <em>dobra</em> o número de linhas: 1 → 2, 2 → 4, 3 → 8, 4 → 16.
    </Note>
  );
}
/** A tabela inteira já pronta, sem precisar clicar coluna por coluna. */
function Full({ t }: { t: Table }) {
  const [row, setRow] = React.useState<number | null>(null);
  return (
    <>
      <RuleNote t={t} />
      <div className="lab-scroll"><table className="lab-table">
        <caption>{t.vars.length} {t.vars.length === 1 ? "proposição" : "proposições"}: 2{POWER[t.vars.length] ?? `^${t.vars.length}`} = {t.rows.length} linhas</caption>
        <thead><tr>{t.columns.map((c) => <th key={c.text} scope="col"><Formula>{c.text}</Formula></th>)}</tr></thead>
        <tbody>{t.rows.map((_, r) => (
          <tr key={r} data-on={row === r || undefined} onMouseEnter={() => setRow(r)} onMouseLeave={() => setRow(null)}>
            {t.columns.map((c, i) => <td key={c.text}><VF v={c.values[r]!} on={i === t.columns.length - 1} /></td>)}
          </tr>
        ))}</tbody>
      </table></div>
      <Note><strong className="lab-kind">{t.kind}</strong> {KIND_TEXT[t.kind]}</Note>
    </>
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
  return (
    <>
      <div className="lab-scroll"><table className="lab-table">
        <caption>{t.vars.length} {t.vars.length === 1 ? "proposição" : "proposições"}: 2{["", "", "²", "³", "⁴"][t.vars.length]} = {t.rows.length} linhas</caption>
        <thead><tr>{t.columns.map((c, i) => <th key={c.text} scope="col" data-now={i === at || undefined} data-from={from.includes(i) || undefined}><Formula>{c.text}</Formula></th>)}</tr></thead>
        <tbody>{t.rows.map((_, r) => (
          <tr key={r} data-on={row === r || undefined} onMouseEnter={() => setRow(r)} onMouseLeave={() => setRow(null)}>
            {t.columns.map((c, i) => <td key={c.text} data-now={i === at || undefined} data-from={from.includes(i) || undefined}>{i <= at ? <VF v={c.values[r]!} on={i === t.columns.length - 1} /> : <span className="lab-blank" />}</td>)}
          </tr>
        ))}</tbody>
      </table></div>
      <div className="lab-stepper">
        <button type="button" onClick={() => setAt((x) => Math.max(t.vars.length - 1, x - 1))} disabled={at < t.vars.length}><ChevronLeft aria-hidden="true" /> Voltar</button>
        <p aria-live="polite">{full ? <>Tabela pronta.</> : <><strong><Formula>{col!.text}</Formula></strong> {at < t.vars.length ? "Comece pelas proposições simples." : howTo(t, at)}{row !== null && col!.from.length > 0 && <em> Nesta linha: {col!.from.map((f) => (t.columns[f]!.values[row] ? "V" : "F")).join(col!.node.k === "not" || col!.node.k === "var" ? "" : ` ${CONN[col!.node.k].sym} `)} dá {col!.values[row] ? "V" : "F"}.</em>}</>}</p>
        <button type="button" className="lab-main" onClick={() => setAt((x) => Math.min(t.columns.length, x + 1))} disabled={full}>{at === t.columns.length - 1 ? "Concluir" : "Próxima coluna"} <ChevronRight aria-hidden="true" /></button>
      </div>
      {full && <Note><strong className="lab-kind">{t.kind}</strong> {KIND_TEXT[t.kind]}</Note>}
    </>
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
    <>
      <p>Toque na célula: uma vez para V, duas para F, três para limpar. Vá da esquerda para a direita.</p>
      <div className="lab-scroll"><table className="lab-table" data-build>
        <thead><tr>{t.columns.map((c, i) => <th key={c.text} scope="col" data-now={i === now || undefined}><Formula>{c.text}</Formula></th>)}</tr></thead>
        <tbody>{t.rows.map((_, r) => (
          <tr key={r}>{t.columns.map((c, i) => {
            const v = cells[i]![r]!, bad = checked && v !== null && v !== c.values[r];
            return <td key={c.text} data-now={i === now || undefined}><button type="button" data-v={v === null ? undefined : v ? "v" : "f"} data-bad={bad || undefined} onClick={() => turn(i, r)} aria-label={`${c.text}, linha ${r + 1}: ${v === null ? "vazia" : v ? "V" : "F"}${bad ? ", errada" : ""}`}>{v === null ? "" : v ? "V" : "F"}</button></td>;
          })}</tr>
        ))}</tbody>
      </table></div>
      <div className="lab-stepper">
        <button type="button" onClick={() => { setCells(blank()); setChecked(false); }}><Eraser aria-hidden="true" /> Limpar</button>
        <p aria-live="polite">{done && checked ? <>Tabela certa. <strong className="lab-kind">{t.kind}</strong> {KIND_TEXT[t.kind]}</>
          : checked && wrong ? <>{wrong} {wrong === 1 ? "célula errada, marcada" : "células erradas, marcadas"} na tabela.</>
          : now >= 0 ? <><strong><Formula>{t.columns[now]!.text}</Formula></strong> {howTo(t, now)}</> : "Tudo preenchido. Confira."}</p>
        <button type="button" onClick={() => { if (now < 0) return; setChecked(false); setCells(cells.map((c, i) => (i === now ? [...t.columns[i]!.values] : c))); }} disabled={now < 0}>Preencher esta coluna</button>
        <button type="button" className="lab-main" onClick={() => setChecked(true)} disabled={!filled}>Conferir</button>
      </div>
    </>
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
function Opposite({ a, b }: { a: Node; b: Node }) {
  const c = compare(a, b);
  return (
    <div className="lab-scroll"><table className="lab-table" data-small>
      <caption>Prova: os valores são contrários em todas as linhas</caption>
      <thead><tr>{c.vars.map((v) => <th key={v} scope="col"><Formula>{v}</Formula></th>)}<th scope="col"><Formula>{show(a)}</Formula></th><th scope="col"><Formula>{show(b)}</Formula></th></tr></thead>
      <tbody>{c.rows.map((r, i) => <tr key={i}>{c.vars.map((v) => <td key={v}><VF v={!!r.env[v]} /></td>)}<td><VF v={r.a} on /></td><td><VF v={r.b} on /></td></tr>)}</tbody>
    </table></div>
  );
}
/** O erro mais comum na condicional: confundir a negação (MANÉ) com fórmulas que dizem o mesmo (NEYMAR, contrapositiva). */
const COND_MNEMONICS = [
  { f: "p ∧ ~q", tag: "MANÉ", meaning: "MAntém a primeira, E NEga a segunda.", verdict: "negação" as const },
  { f: "~p ∨ q", tag: "NEYMAR", meaning: "NEga a primeira OU MAntém a segunda.", verdict: "equivale" as const },
  { f: "~q → ~p", tag: "contrapositiva", meaning: "Inverte a ordem e nega as duas.", verdict: "equivale" as const },
];
function CondMnemonics({ words }: { words: Record<string, Phrase> }) {
  const src = parse("p → q");
  return (
    <details className="lab-more" open>
      <summary>MANÉ, NEYMAR e contrapositiva: qual delas é mesmo a negação?</summary>
      <Steps title="Em passos">
        {[
          <>Pense em <Formula>{show(src)}</Formula> como uma promessa: “{toWords(src, words)}.”</>,
          <>Essa promessa só vira mentira (F) numa única situação: a primeira parte acontece e a segunda <strong>não</strong>. Nas outras três situações ela continua de pé (V).</>,
          <>Negar é descrever exatamente essa situação que quebra a promessa — nada de inverter ordem nem trocar palavra por palavra.</>,
          <>Tem gente que chama esse resultado de <strong>MANÉ</strong> (MAntém a primeira, E NEga a segunda). Já <strong>NEYMAR</strong> e a <strong>contrapositiva</strong> são outra coisa: formas de reescrever a <em>mesma</em> promessa, não de negá-la. Compare as três abaixo.</>,
        ]}
      </Steps>
      {COND_MNEMONICS.map((m) => {
        const f = parse(m.f), c = compare(src, f);
        return (
          <div key={m.f} className="lab-two">
            <div>
              <h4><Formula>{m.f}</Formula> — {m.tag}</h4>
              <p>{m.meaning}</p>
              <Note tone={m.verdict === "negação" ? "ok" : "bad"}>
                {m.verdict === "negação"
                  ? <>É a <strong>negação</strong>: em toda linha, o valor é o contrário do original. “{toWords(f, words)}.”</>
                  : <>Diz <strong>o mesmo</strong> que o original, nunca o contrário — por isso NÃO é a negação. “{toWords(f, words)}.”</>}
              </Note>
            </div>
            <div className="lab-scroll"><table className="lab-table" data-small>
              <thead><tr>{["p", "q", "p → q", m.f].map((h) => <th key={h} scope="col"><Formula>{h}</Formula></th>)}</tr></thead>
              <tbody>{c.rows.map((r, i) => <tr key={i} data-diff={r.a !== r.b || undefined}><td><VF v={!!r.env["p"]} /></td><td><VF v={!!r.env["q"]} /></td><td><VF v={r.a} on /></td><td><VF v={r.b} on /></td></tr>)}</tbody>
            </table></div>
          </div>
        );
      })}
      <p>Resumo: só o MANÉ troca o valor em toda linha — é a negação de verdade. NEYMAR e a contrapositiva nunca trocam o valor; são a mesma promessa escrita de outro jeito. Para testar mais fórmulas e macetes, use a área “Fórmulas equivalentes”.</p>
    </details>
  );
}
function NegatePhrase() {
  const [op, setOp] = React.useState<Op>("if");
  const [words, setWords] = React.useState(WORDS[0]!);
  const src: Node = { k: op, a: { k: "var", v: "p" }, b: { k: "var", v: "q" } };
  const steps: NegationStep[] = [], out = negate(src, steps);
  return (
    <>
      <OpChoice op={op} onChange={setOp} />
      <PhraseInputs words={words} onChange={setWords} />
      {op === "if" && (
        <Note>
          <strong>Pense numa promessa:</strong> “{toWords(src, words)}.” só vira mentira numa situação — a primeira parte acontece e a segunda não. Negar é descrever só essa situação, sem inverter nada.
        </Note>
      )}
      <div className="lab-flip" aria-live="polite">
        <div><span>Frase</span><p>{toWords(src, words)}.</p><Formula big>{show(src)}</Formula></div>
        <div data-neg><span>Negação</span><p>{toWords(out, words)}.</p><Formula big>{show(out)}</Formula></div>
      </div>
      <div className="lab-two">
        <div><Steps title="Como negar">{[`Ache o conectivo principal: ${CONN[op].name.toLowerCase()}, ${CONN[op].sym}.`, steps[0]!.rule, `Escreva: ${show(out)}.`].map((s) => <Formula key={s}>{s}</Formula>)}</Steps>
          <Note tone="bad"><strong>Erro comum:</strong> {ERRORS[op]}</Note></div>
        <Opposite a={src} b={out} />
      </div>
      {op === "if" && <CondMnemonics words={words} />}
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
        <>
          <div className="lab-flip" aria-live="polite"><div><span>Fórmula</span><Formula big>{show(node)}</Formula></div><div data-neg><span>Negação</span><Formula big>{show(out)}</Formula></div></div>
          <div className="lab-two">
            {steps.length ? <Steps title="De fora para dentro">{steps.map((s, i) => <React.Fragment key={i}>{s.rule} <Formula>{s.text}</Formula>{s.text.includes("~~") ? " Duas negações seguidas se cancelam." : ""}</React.Fragment>)}</Steps> : <p>Proposição simples: basta colocar ou tirar o <Formula>~</Formula>.</p>}
            <Opposite a={node} b={out} />
          </div>
        </>
      )}
    </>
  );
}
function Quantifiers() {
  const [on, setOn] = React.useState([true, true, true, true, false, true]);
  const yes = on.filter(Boolean).length, all = yes === on.length, none = yes === 0;
  const PAIRS = [["Todo policial é atleta", all, "Algum policial não é atleta", !all, "Para derrubar “todo”, basta um que não seja."], ["Nenhum policial é atleta", none, "Algum policial é atleta", !none, "Para derrubar “nenhum”, basta um que seja."]] as const;
  return (
    <>
      <p>Cada figura é um policial. Toque para dizer se ele é atleta e veja quais frases ficam verdadeiras.</p>
      <div className="lab-people" role="group" aria-label="Policiais">
        {on.map((x, i) => <button key={i} type="button" aria-pressed={x} aria-label={`Policial ${i + 1}: ${x ? "é atleta" : "não é atleta"}`} onClick={() => setOn(on.map((v, k) => (k === i ? !v : v)))}>
          <svg viewBox="0 0 40 52" aria-hidden="true"><circle cx="20" cy="13" r="9" /><path d="M4 50c0-13 6-22 16-22s16 9 16 22z" /></svg><span>{x ? "atleta" : "não é"}</span></button>)}
      </div>
      {PAIRS.map(([a, va, b, vb, why]) => (
        <div key={a} className="lab-pair"><div data-v={va ? "v" : "f"}><p>{a}.</p><VF v={va} on /></div><span>uma nega a outra</span><div data-v={vb ? "v" : "f"}><p>{b}.</p><VF v={vb} on /></div><small>{why}</small></div>
      ))}
      <Note tone="bad"><strong>Erro comum:</strong> negar “todo” com “nenhum”. Com {yes} de 6 atletas, “todo” é {all ? "V" : "F"} e “nenhum” é {none ? "V" : "F"}{!all && !none ? ": as duas são falsas, então uma não nega a outra." : ". Mude uma figura do meio e as duas ficam falsas."}</Note>
    </>
  );
}

const EQUIV = [
  { f: "~q → ~p", name: "Contrapositiva", how: "Inverta a ordem e negue as duas.", trap: false, exam: "A banca troca “se p, então q” por “se não q, então não p” achando que mudou algo — é a mesma frase, só reescrita." },
  { f: "~p ∨ q", name: "NEYMAR — troca por “ou”", how: "Negue a primeira e mantenha a segunda.", trap: false, exam: "Serve pra resolver a condicional sem usar “se… então”, ou pra negar outra fórmula que já tem “ou”." },
  { f: "q → p", name: "Recíproca — armadilha", how: "Só inverteu a ordem, sem negar nada.", trap: true, exam: "Pegadinha clássica: a banca troca p → q por q → p e pergunta se “é a mesma coisa” ou “é a negação”. Não é nem uma coisa nem outra." },
  { f: "~p → ~q", name: "Inversa — armadilha", how: "Só negou as duas, sem inverter a ordem.", trap: true, exam: "Outra pegadinha parecida com a recíproca: nega as duas partes mas não inverte — também não equivale nem nega." },
  { f: "p ∧ ~q", name: "MANÉ — negação", how: "É o contrário, não o mesmo.", trap: false, exam: "É a resposta certa quando a prova pede “a negação de p → q”." },
];
export function EquivalenceLab() {
  const [pick, setPick] = React.useState("~q → ~p");
  const [words, setWords] = React.useState(WORDS[0]!);
  const [own, setOwn] = React.useState(["~(p ∧ q)", "~p ∨ ~q"]);
  const src = parse("p → q"), other = parse(pick), c = compare(src, other), e = EQUIV.find((x) => x.f === pick)!;
  const A = read(own[0]!), B = read(own[1]!), mine = A.node && B.node ? compare(A.node, B.node) : null;
  return (
    <>
      <Steps title="O que é equivalência lógica">
        {[
          <>Duas frases são <strong>equivalentes</strong> quando têm sempre o mesmo valor (V ou F) em toda situação — dizem a mesma coisa com outras palavras.</>,
          <>A <strong>negação</strong> é o oposto disso: os valores são sempre contrários, nunca iguais.</>,
          <>Tem fórmula que não é nem uma coisa nem outra — nem diz o mesmo, nem é o contrário. Escolha abaixo e compare com <Formula>p → q</Formula>.</>,
        ]}
      </Steps>
      <Note><strong>Vera Fischer</strong> (V, F): <Formula>p → q</Formula> só é falsa num único caso — a primeira V e a segunda F. É contra essa única linha falsa que toda comparação abaixo é testada.</Note>
      <Choice label="Comparar com" value={pick} onChange={setPick} options={EQUIV.map((x) => ({ id: x.f, label: <><Formula>{x.f}</Formula> {x.name}</> }))} />
      <div className="lab-flip" data-same={c.equal || undefined} aria-live="polite">
        <div><span>Original</span><p>{toWords(src, words)}.</p></div>
        <div data-neg={!c.equal || undefined}><span>{c.equal ? "Diz o mesmo" : c.opposite ? "Diz o contrário" : "Não diz o mesmo"}</span><p>{toWords(other, words)}.</p></div>
      </div>
      <div className="lab-two">
        <div>
          <h4>{e.name}</h4><p>{e.how}</p>
          <Note tone={c.equal ? "ok" : "bad"}>{c.equal ? "As quatro linhas batem: equivalente." : c.opposite ? "As quatro linhas são contrárias: é a negação." : `${c.rows.filter((r) => r.a !== r.b).length} linhas diferentes: não é equivalente.`}</Note>
          {e.trap ? <Note tone="bad"><strong>Armadilha de prova:</strong> {e.exam}</Note> : <p className="lab-note">{e.exam}</p>}
        </div>
        <table className="lab-table" data-small>
          <thead><tr>{["p", "q", "p → q", pick].map((h) => <th key={h} scope="col"><Formula>{h}</Formula></th>)}</tr></thead>
          <tbody>{c.rows.map((r, i) => <tr key={i} data-diff={r.a !== r.b || undefined}><td><VF v={!!r.env["p"]} /></td><td><VF v={!!r.env["q"]} /></td><td><VF v={r.a} on /></td><td><VF v={r.b} on /></td></tr>)}</tbody>
        </table>
      </div>
      <PhraseInputs words={words} onChange={setWords} />
      <details className="lab-more"><summary>Comparar duas fórmulas minhas</summary>
        <div className="lab-two">{[0, 1].map((i) => <FormulaPad key={i} label={`Fórmula ${i + 1}`} value={own[i]!} onChange={(v) => setOwn(own.map((x, k) => (k === i ? v : x)))} />)}</div>
        {mine ? <><Note tone={mine.equal ? "ok" : "bad"}>{mine.equal ? "São equivalentes." : mine.opposite ? "Uma é a negação da outra." : `Não são equivalentes: ${mine.rows.filter((r) => r.a !== r.b).length} de ${mine.rows.length} linhas são diferentes.`}</Note>
          {!mine.equal && <p>Exemplo de linha diferente: {(() => { const r = mine.rows.find((x) => x.a !== x.b)!; return `${mine.vars.map((v) => `${v} = ${r.env[v] ? "V" : "F"}`).join(", ")}. A primeira dá ${r.a ? "V" : "F"} e a segunda dá ${r.b ? "V" : "F"}.`; })()}</p>}</>
          : <Note tone="bad">{A.error || B.error}</Note>}
      </details>
    </>
  );
}

export function TautologyLab() {
  const [src, setSrc] = React.useState<string>("p ∨ ~p");
  const { node, error } = read(src);
  return (
    <>
      <div className="lab-kinds">
        {([["tautologia", "p ∨ ~p", "Chove ou não chove."], ["contradição", "p ∧ ~p", "Chove e não chove."], ["contingência", "p → q", "Se chove, então a rua molha."]] as const).map(([k, f, s]) => (
          <button key={k} type="button" data-k={k} aria-pressed={src === f} onClick={() => setSrc(f)}><strong>{k}</strong><Formula>{f}</Formula><span>{s}</span><small>{KIND_TEXT[k]}</small></button>
        ))}
      </div>
      <FormulaPad value={src} onChange={setSrc} label="Fórmula para testar" />
      <label className="lab-select">Mais exemplos
        <select value={(CLASSIFY as readonly string[]).includes(src) ? src : ""} onChange={(e) => e.target.value && setSrc(e.target.value)}><option value="">Escolha…</option>{CLASSIFY.map((f) => <option key={f}>{f}</option>)}</select>
      </label>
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
      <h4>Tente derrubar a fórmula</h4>
      <p>Mude os valores e teste todas as situações.</p>
      <div className="lab-probe" data-v={t.result[at] ? "v" : "f"}>
        <div>{t.vars.map((v) => <Switch key={v} name={v} v={!!env[v]} onChange={(x) => move({ ...env, [v]: x })} />)}</div>
        <div aria-live="polite"><Formula big>{show(node)}</Formula><VF v={t.result[at]!} on /></div>
      </div>
      <div className="lab-cells" role="group" aria-label="Situações testadas">
        {t.rows.map((r, i) => <button key={i} type="button" aria-pressed={i === at} data-v={!seen.includes(i) ? undefined : t.result[i] ? "v" : "f"} onClick={() => move(r)}><span>{t.vars.map((v) => (r[v] ? "V" : "F")).join(" ")}</span><b>{seen.includes(i) ? (t.result[i] ? "V" : "F") : "?"}</b></button>)}
      </div>
      <Note tone={mixed || all ? "ok" : undefined}>{mixed ? <><strong className="lab-kind">Contingência</strong> Você achou um V e um F. Não precisa testar o resto.</> : all ? <><strong className="lab-kind">{t.kind}</strong> {KIND_TEXT[t.kind]}</> : `${seen.length} de ${t.rows.length} situações testadas. Até aqui, só deu ${got[0] ? "V" : "F"}.`}</Note>
      <details className="lab-more"><summary>Ver a tabela completa</summary><Guided t={t} /></details>
    </>
  );
}
