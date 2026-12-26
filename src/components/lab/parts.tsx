import * as React from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import { CONN, type Op } from "@/lib/lab/logic";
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
export function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; label: React.ReactNode; hint?: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="lab-choice" role="group" aria-label={label}>
      {options.map((o) => <button key={o.id} type="button" aria-pressed={o.id === value} title={o.hint} onClick={() => onChange(o.id)}>{o.label}</button>)}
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

export function Practice({ id }: { id: LabId }) {
  const [drill, setDrill] = React.useState(() => makeDrill(id));
  const [picked, setPicked] = React.useState<number | null>(null);
  const [score, setScore] = React.useState({ right: 0, total: 0 });
  const done = picked !== null;
  const answer = (i: number) => {
    if (done) return;
    setPicked(i);
    setScore((s) => ({ right: s.right + (i === drill.answer ? 1 : 0), total: s.total + 1 }));
  };
  const next = () => {
    let d = makeDrill(id);
    for (let i = 0; i < 6 && d.ask === drill.ask && d.formula === drill.formula; i++) d = makeDrill(id);
    setDrill(d); setPicked(null);
  };
  return (
    <div className="lab-practice">
      <div className="lab-practice__top">
        <span>Exercício inédito, no formato A a E. Não entra no seu histórico de questões.</span>
        <strong aria-live="polite">{score.total ? `${score.right} de ${score.total} certas` : "Responda à primeira"}</strong>
      </div>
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
      {done && (
        <div className="lab-practice__result" aria-live="polite">
          <Note tone={picked === drill.answer ? "ok" : "bad"}>{picked === drill.answer ? "Certa." : `A resposta é a letra ${"ABCDE"[drill.answer]}.`}</Note>
          <Steps title="Como resolver">{drill.steps.map((s) => <Formula key={s}>{s}</Formula>)}</Steps>
        </div>
      )}
      <button type="button" className="lab-main" onClick={next}>{done ? "Próximo exercício" : "Trocar exercício"}</button>
    </div>
  );
}
