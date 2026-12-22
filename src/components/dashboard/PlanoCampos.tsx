import { useId, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { MONTHS, WEEK, iso, parse } from "@/lib/dateFormat";
import { dataBR, lerData, mascararData, proximoPasso } from "@/lib/planoCampos";

const noFim = (el: HTMLInputElement) => el.selectionStart === el.value.length;

/** Número ou hora com − e +, que também aceita digitação direta e as setas do teclado. */
export function CampoPasso({ rotulo, valor, min, max, passo, unidade, texto, ler, mascarar, onChange }: {
  rotulo: string;
  valor: number;
  min: number;
  max: number;
  passo: number;
  unidade?: string;
  texto: (v: number) => string;
  ler: (t: string) => number | null;
  mascarar: (t: string) => string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  const [editando, setEditando] = useState<string | null>(null);
  const mover = (direcao: 1 | -1) => {
    const novo = proximoPasso(valor, direcao, passo, min, max);
    onChange(novo);
    return novo;
  };
  return (
    <div className="pl-cfg__row">
      <label htmlFor={id}>{rotulo}</label>
      <div className="pl-cfg__step">
        <button type="button" aria-label={`Diminuir: ${rotulo}`} disabled={valor <= min} onClick={() => mover(-1)}><Minus aria-hidden="true" /></button>
        <span className="pl-cfg__num">
          <input
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            role="spinbutton"
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={valor}
            aria-valuetext={`${texto(valor)}${unidade ? ` ${unidade}` : ""}`}
            value={editando ?? texto(valor)}
            onFocus={(e) => { setEditando(texto(valor)); e.currentTarget.select(); }}
            onChange={(e) => {
              const bruto = e.target.value;
              const t = noFim(e.target) && bruto.length > (editando ?? "").length ? mascarar(bruto) : bruto;
              setEditando(t);
              const v = ler(t);
              if (v !== null && v >= min && v <= max) onChange(v);
            }}
            onBlur={() => {
              const v = ler(editando ?? "");
              if (v !== null) onChange(Math.min(max, Math.max(min, v)));
              setEditando(null);
            }}
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              setEditando(texto(mover(e.key === "ArrowUp" ? 1 : -1)));
            }}
          />
          {unidade ? <small aria-hidden="true">{unidade}</small> : null}
        </span>
        <button type="button" aria-label={`Aumentar: ${rotulo}`} disabled={valor >= max} onClick={() => mover(1)}><Plus aria-hidden="true" /></button>
      </div>
    </div>
  );
}

/** Data digitável (dd/mm/aaaa) com calendário retrátil. Entrega null enquanto a data não serve. */
export function CampoData({ rotulo, valor, atual, min, max, hoje, onChange }: {
  rotulo: string;
  valor: string | null;
  /** Data em vigor: continua aceita mesmo fora dos limites. */
  atual: string;
  min: string;
  max: string;
  hoje: string;
  onChange: (iso: string | null) => void;
}) {
  const id = useId();
  const [editando, setEditando] = useState<string | null>(null);
  const [saiu, setSaiu] = useState(false);
  const [calendario, setCalendario] = useState(false);
  const base = parse(valor ?? atual)!;
  const [mes, setMes] = useState({ y: base.y, m: base.m });
  const serve = (d: string) => d === atual || (d >= min && d <= max);
  const texto = editando ?? (valor ? dataBR(valor) : "");
  const lida = lerData(texto, saiu);
  const erro = valor !== null || (!saiu && texto.length < 10)
    ? ""
    : lida
      ? `Escolha entre ${dataBR(min)} e ${dataBR(max)}.`
      : "Digite uma data válida: dia/mês/ano.";
  const escolher = (d: string) => {
    setEditando(null);
    setSaiu(false);
    const p = parse(d)!;
    setMes({ y: p.y, m: p.m });
    onChange(d);
  };
  const virar = (n: number) => setMes(({ y, m }) => ({ y: y + Math.floor((m + n) / 12), m: (m + n + 12) % 12 }));
  const vazios = new Date(mes.y, mes.m, 1).getDay();
  const total = new Date(mes.y, mes.m + 1, 0).getDate();
  return (
    <>
      <div className="pl-cfg__row">
        <label htmlFor={id}>{rotulo}</label>
        <div className="pl-cfg__date" data-erro={erro ? "" : undefined}>
          <input
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="dd/mm/aaaa"
            aria-invalid={!!erro}
            aria-describedby={erro ? `${id}-erro` : undefined}
            value={texto}
            onFocus={(e) => { setSaiu(false); setEditando(texto); e.currentTarget.select(); }}
            onChange={(e) => {
              const bruto = e.target.value;
              const t = noFim(e.target) && bruto.length > texto.length ? mascararData(bruto) : bruto;
              setEditando(t);
              const d = lerData(t);
              onChange(d && serve(d) ? d : null);
              const p = d ? parse(d) : null;
              if (d && p && serve(d)) setMes({ y: p.y, m: p.m });
            }}
            onBlur={() => {
              const d = lerData(texto, true);
              if (d && serve(d)) escolher(d);
              else setSaiu(true);
            }}
          />
          <button type="button" aria-label={calendario ? "Fechar calendário" : "Abrir calendário"} aria-expanded={calendario} onClick={() => setCalendario((v) => !v)}><CalendarDays aria-hidden="true" /></button>
        </div>
      </div>
      {erro ? <p id={`${id}-erro`} className="pl-cfg__erro" role="alert">{erro}</p> : null}
      {calendario && (
        <div className="pl-cfg__cal" role="group" aria-label="Calendário">
          <div className="pl-cfg__calTop">
            <button type="button" aria-label="Mês anterior" disabled={iso(mes.y, mes.m, 1) <= min} onClick={() => virar(-1)}><ChevronLeft aria-hidden="true" /></button>
            <b aria-live="polite">{MONTHS[mes.m]} de {mes.y}</b>
            <button type="button" aria-label="Próximo mês" disabled={iso(mes.y, mes.m, total) >= max} onClick={() => virar(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
          <div className="pl-cfg__days">
            {WEEK.map((s, i) => <span key={i} aria-hidden="true">{s}</span>)}
            {Array.from({ length: total }, (_, i) => {
              const d = iso(mes.y, mes.m, i + 1);
              return (
                <button key={d} type="button" style={i === 0 ? { gridColumnStart: vazios + 1 } : undefined} disabled={!serve(d)} aria-pressed={d === valor} aria-current={d === hoje ? "date" : undefined} aria-label={dataBR(d)} onClick={() => escolher(d)}>{i + 1}</button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
