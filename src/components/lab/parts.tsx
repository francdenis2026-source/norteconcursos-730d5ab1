import * as React from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import { CONN, compare, evaluate, show, type Node, type Op } from "@/lib/lab/logic";
import { makeDrill, type LabId } from "@/lib/lab/drills";

const TONE: Record<string, string> = { "~": "not", ...Object.fromEntries((Object.keys(CONN) as Op[]).map((k) => [CONN[k].sym, k])) };
/** Fórmula com cada símbolo na cor dele, a mesma em todas as áreas. */
export function Formula({ children, big }: { children: string; big?: boolean }) {
  return (
    <span className="lab-f" data-big={big || undefined}>
      {[...children].map((c, i) => (TONE[c] ? <b key={i} data-op={TONE[c]}>{c}</b> : c))}
    </span>
  );
}
export const VF = ({ v, on }: { v: boolean; on?: boolean }) => <span className="lab-vf" data-v={v ? "v" : "f"} data-on={on || undefined}>{v ? "V" : "F"}</span>;

/** Interruptor de valor lógico. */
export function Switch({ name, v, onChange }: { name: string; v: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" className="lab-switch" data-v={v ? "v" : "f"} onClick={() => onChange(!v)} aria-label={`${name}: ${v ? "verdadeira" : "falsa"}. Trocar o valor`}>
      <Formula>{name}</Formula><VF v={v} />
    </button>
  );
}
export function Choice<T extends string>({ label, value, options, onChange, pressed }: { label: string; value: T | ""; pressed?: string[]; options: { id: T; label: React.ReactNode; hint?: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="lab-choice" role="group" aria-label={label}>
      {options.map((o) => <button key={o.id} type="button" aria-pressed={pressed ? pressed.includes(o.id) : o.id === value} title={o.hint} onClick={() => onChange(o.id)}>{o.label}</button>)}
    </div>
  );
}
/** Número com botões e digitação; fora do limite, usa o valor mais próximo. */
export function Num({ label, value, onChange, min = 0, max = 999, step = 1, suffix }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; suffix?: string }) {
  const [text, setText] = React.useState(String(value).replace(".", ","));
  const id = React.useId();
  React.useEffect(() => { setText((t) => (Number(t.replace(",", ".")) === value ? t : String(value).replace(".", ","))); }, [value]);
  const put = (v: number) => onChange(Math.min(max, Math.max(min, Math.round(v * 1000) / 1000)));
  return (
    <div className="lab-num">
      <label htmlFor={id}>{label}</label>
      <span>
        <button type="button" onClick={() => put(value - step)} disabled={value <= min} aria-label={`Diminuir ${label}`}><Minus aria-hidden="true" /></button>
        <input id={id} inputMode="decimal" value={text}
          onChange={(e) => { setText(e.target.value); const v = Number(e.target.value.replace(",", ".")); if (e.target.value.trim() && Number.isFinite(v) && v >= min && v <= max) onChange(v); }}
          onBlur={() => { const v = Number(text.replace(",", ".")); if (text.trim() && Number.isFinite(v)) put(v); else setText(String(value).replace(".", ",")); }} />
        {suffix && <em>{suffix}</em>}
        <button type="button" onClick={() => put(value + step)} disabled={value >= max} aria-label={`Aumentar ${label}`}><Plus aria-hidden="true" /></button>
      </span>
    </div>
  );
}
export const Steps = ({ title = "Passo a passo", children }: { title?: string; children: React.ReactNode[] }) => (
  <div className="lab-steps"><h4>{title}</h4><ol>{children.filter(Boolean).map((c, i) => <li key={i}><span>{c}</span></li>)}</ol></div>
);
export const Fr = ({ n, d }: { n: React.ReactNode; d: React.ReactNode }) => <span className="lab-fr"><span>{n}</span><span>{d}</span></span>;
export const Note = ({ children, tone }: { children: React.ReactNode; tone?: "ok" | "bad" | undefined }) => <p className="lab-note" data-tone={tone}>{children}</p>;
export const Answer = ({ label, children }: { label: React.ReactNode; children: React.ReactNode }) => <div className="lab-answer" aria-live="polite"><span>{label}</span><strong>{children}</strong></div>;
export const More = ({ title, children }: { title: string; children: React.ReactNode }) => <details className="lab-more"><summary>{title}</summary><div>{children}</div></details>;
/** Bancada: o desenho no papel quadriculado à esquerda e a leitura à direita. */
export const Bench = ({ stage, wide, children }: { stage: React.ReactNode; wide?: boolean; children: React.ReactNode }) => (
  <div className="lab-bench" data-wide={wide || undefined}><div className="lab-stage">{stage}</div><div className="lab-side">{children}</div></div>
);

/** Tabela deitada: cada coluna é uma situação. Mostra de relance onde duas fórmulas batem ou não com a primeira. */
export function Lines({ base, others }: { base: Node; others: { node: Node; label?: string }[] }) {
  const all = others.map((o) => ({ ...o, c: compare(base, o.node) })), first = all[0]!.c;
  return (
    <div className="lab-scroll"><table className="lab-lines">
      <tbody>
        {first.vars.map((v) => <tr key={v}><th scope="row"><Formula>{v}</Formula></th>{first.rows.map((r, i) => <td key={i}><VF v={!!r.env[v]} /></td>)}<td /></tr>)}
        <tr data-base><th scope="row"><Formula>{show(base)}</Formula></th>{first.rows.map((r, i) => <td key={i}><VF v={r.a} on /></td>)}<td /></tr>
        {all.map(({ node, label, c }) => (
          <tr key={show(node)}>
            <th scope="row"><Formula>{show(node)}</Formula>{label && <small>{label}</small>}</th>
            {c.rows.map((r, i) => <td key={i} data-diff={r.a !== r.b || undefined}><VF v={r.b} on /></td>)}
            <td data-verdict={c.equal ? "igual" : c.opposite ? "contrario" : "misto"}>{c.equal ? "igual em todas" : c.opposite ? "contrário em todas" : `${c.rows.filter((r) => r.a !== r.b).length} de ${c.rows.length} diferentes`}</td>
          </tr>
        ))}
      </tbody>
    </table></div>
  );
}

type Spot = { x: number; y: number; node: Node; to: Spot[] };
/** Árvore da fórmula: as letras embaixo, o conectivo principal no topo e o valor de cada parte. */
export function Tree({ node, env }: { node: Node; env: Record<string, boolean> }) {
  let leaf = 0, deep = 0;
  const place = (n: Node, d: number): Spot => {
    deep = Math.max(deep, d);
    if (n.k === "var") return { x: leaf++, y: d, node: n, to: [] };
    const to = n.k === "not" ? [place(n.a, d + 1)] : [place(n.a, d + 1), place(n.b, d + 1)];
    return { x: to.reduce((s, t) => s + t.x, 0) / to.length, y: d, node: n, to };
  };
  const root = place(node, 0), W = Math.max(150, leaf * 74), H = deep * 58 + 52, X = (s: Spot) => (s.x + 0.5) * (W / leaf) - 8, Y = (s: Spot) => s.y * 58 + 24;
  const list: Spot[] = [], walk = (s: Spot) => { list.push(s); s.to.forEach(walk); };
  walk(root);
  return (
    <svg className="lab-draw" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.15 }} role="img" aria-label={`Árvore da fórmula ${show(node)}. Resultado: ${evaluate(node, env) ? "V" : "F"}`}>
      {list.flatMap((s) => s.to.map((t, i) => <path key={`${s.x}-${s.y}-${i}`} className="lab-wire" data-v={evaluate(t.node, env) ? "v" : "f"} d={`M${X(s)} ${Y(s) + 17}C${X(s)} ${Y(s) + 34} ${X(t)} ${Y(t) - 34} ${X(t)} ${Y(t) - 17}`} />))}
      {list.map((s) => {
        const v = evaluate(s.node, env);
        return (
          <g key={`${s.x}-${s.y}`} transform={`translate(${X(s)} ${Y(s)})`} data-v={v ? "v" : "f"}>
            <circle className="lab-node" r="17" /><text className="lab-node__t" y="6">{s.node.k === "var" ? s.node.v : s.node.k === "not" ? "~" : CONN[s.node.k].sym}</text>
            <text className="lab-node__v" x="26" y="5">{v ? "V" : "F"}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Practice({ id }: { id: LabId }) {
  const [drill, setDrill] = React.useState(() => makeDrill(id));
  const [picked, setPicked] = React.useState<number | null>(null);
  const [log, setLog] = React.useState<boolean[]>([]);
  const done = picked !== null, right = log.filter(Boolean).length;
  const answer = (i: number) => {
    if (done) return;
    setPicked(i);
    setLog((l) => [...l, i === drill.answer]);
  };
  const next = () => {
    let d = makeDrill(id);
    for (let i = 0; i < 6 && d.ask === drill.ask && d.formula === drill.formula; i++) d = makeDrill(id);
    setDrill(d); setPicked(null);
  };
  return (
    <div className="lab-practice">
      <div className="lab-practice__q">
        <p className="lab-practice__ask">{drill.ask}</p>
        {drill.formula && <p className="lab-practice__formula"><Formula big>{drill.formula}</Formula></p>}
        <div className="lab-options" role="group" aria-label="Alternativas">
          {drill.options.map((o, i) => (
            <button key={o} type="button" onClick={() => answer(i)} disabled={done} data-state={!done ? undefined : i === drill.answer ? "ok" : i === picked ? "bad" : "off"}>
              <i>{"ABCDE"[i]}</i><Formula>{o}</Formula>
              {done && i === drill.answer && <Check aria-label="Resposta certa" />}{done && i === picked && i !== drill.answer && <X aria-label="Sua resposta, errada" />}
            </button>
          ))}
        </div>
        <button type="button" className={done ? "lab-main" : "lab-btn"} onClick={next}>{done ? "Próximo exercício" : "Trocar exercício"}</button>
      </div>
      <aside className="lab-side" aria-live="polite">
        <div className="lab-score"><strong>{log.length ? `${right} de ${log.length} certas` : "Seu treino"}</strong><span aria-hidden="true">{log.slice(-12).map((ok, i) => <i key={i} data-ok={ok} />)}</span></div>
        {done ? (
          <>
            <Note tone={picked === drill.answer ? "ok" : "bad"}>{picked === drill.answer ? "Certa." : `A resposta é a letra ${"ABCDE"[drill.answer]}.`}</Note>
            <Steps title="Como resolver">{drill.steps.map((s) => <Formula key={s}>{s}</Formula>)}</Steps>
          </>
        ) : <p>Escolha uma alternativa. A resolução aparece aqui.</p>}
        <small>Exercício inédito. Não entra no seu histórico de questões.</small>
      </aside>
    </div>
  );
}
