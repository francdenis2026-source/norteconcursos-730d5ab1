import * as React from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, ChevronDown, Film } from "lucide-react";
import type { TrainingRecord } from "@/lib/studentDashboard";
import { ACRE_TZ, acreDateKey } from "@/lib/acreTime";
import { shortDuration } from "@/lib/dashboardTrends";
import { canonicalSubject } from "@/lib/subjects";
import { smoothPath, useWidth } from "@/components/dashboard/charts/chartKit";
import type { VideoWatchMetrics } from "@/hooks/useVideoWatchMetrics";
import { useVideoWatchHistory } from "@/hooks/useVideoWatchHistory";
import "@/styles/study-pulse.css";
import "@/styles/evolution-video-history.css";

/**
 * Painéis da seção "Evolução": foco no dia (Hoje/Ontem), acertos e erros e
 * aproveitamento por disciplina. Compactos, com cores fixas (verde = acerto,
 * vermelho = erro) e legenda curta.
 */

export type EvoRange = "today" | "yesterday" | "7d" | "30d" | "12m";
type Answer = { day: string; month: string; hour: number; ok: boolean; subject: string };
type Bucket = { key: string; label: string; tip: string; ok: number; err: number; current?: boolean };

const WD = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MON = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const pct = (ok: number, total: number) => (total ? Math.round((ok / total) * 100) : 0);
const hourFmt =
  typeof Intl !== "undefined"
    ? new Intl.DateTimeFormat("en-GB", { timeZone: ACRE_TZ, hour: "2-digit", hourCycle: "h23" })
    : null;
const hourOf = (d: Date) => (hourFmt ? Number(hourFmt.format(d)) % 24 : d.getHours());
const shiftDay = (day: string, n: number) =>
  new Date(Date.parse(`${day}T12:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const dur = (s: number) => (s < 60 ? "0min" : shortDuration(s));

/** Primeira resposta de cada questão, com dia, mês e hora do Acre. */
export function useFirstAnswers(rows: TrainingRecord[] | undefined, today: string) {
  return React.useMemo<Answer[]>(() => {
    if (!rows) return [];
    const seen = new Set<string>();
    return rows
      .map((r) => ({ r, time: Date.parse(r.created_at) }))
      .filter(({ r, time }) => Number.isFinite(time) && typeof r.is_correct === "boolean" && !!r.question_id)
      .sort((a, b) => a.time - b.time || a.r.id.localeCompare(b.r.id))
      .filter(({ r }) => {
        const k = `${r.question_source}|${r.question_id}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .map(({ r, time }) => {
        const d = new Date(time);
        const day = acreDateKey(d);
        return {
          day,
          month: day.slice(0, 7),
          hour: hourOf(d),
          ok: r.is_correct,
          subject: canonicalSubject(r.subject) || "Sem disciplina identificada",
        };
      })
      .filter((a) => a.day <= today);
  }, [rows, today]);
}

/** Datas (inclusive) cobertas por um período. */
export function rangeDays(range: EvoRange, today: string): { from: string; to: string } {
  if (range === "today") return { from: today, to: today };
  if (range === "yesterday") {
    const y = shiftDay(today, -1);
    return { from: y, to: y };
  }
  if (range === "7d") return { from: shiftDay(today, -6), to: today };
  if (range === "30d") return { from: shiftDay(today, -29), to: today };
  const year = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7));
  return { from: new Date(Date.UTC(year, month - 12, 1)).toISOString().slice(0, 10), to: today };
}

export function inRange(answers: Answer[], range: EvoRange, today: string) {
  const { from, to } = rangeDays(range, today);
  return answers.filter((a) => a.day >= from && a.day <= to);
}

function buckets(list: Answer[], range: EvoRange, today: string): Bucket[] {
  const map = new Map<string, Bucket>();
  if (range === "today" || range === "yesterday") {
    const hours = list.map((a) => a.hour);
    const start = Math.min(6, ...hours);
    const nowHour = hourOf(new Date());
    for (let h = start; h <= 23; h++)
      map.set(String(h), {
        key: String(h),
        label: `${h}h`,
        tip: `${h}h às ${h + 1}h`,
        ok: 0,
        err: 0,
        current: range === "today" && h === nowHour,
      });
    for (const a of list) {
      const b = map.get(String(a.hour));
      if (b) { if (a.ok) b.ok++; else b.err++; }
    }
  } else if (range === "12m") {
    const year = Number(today.slice(0, 4));
    const month = Number(today.slice(5, 7));
    for (let i = 11; i >= 0; i--) {
      const d = new Date(Date.UTC(year, month - 1 - i, 1));
      const key = d.toISOString().slice(0, 7);
      const m = MON[d.getUTCMonth()] ?? "";
      map.set(key, { key, label: m, tip: `${m}/${key.slice(0, 4)}`, ok: 0, err: 0, current: i === 0 });
    }
    for (const a of list) {
      const b = map.get(a.month);
      if (b) { if (a.ok) b.ok++; else b.err++; }
    }
  } else {
    const n = range === "7d" ? 7 : 30;
    for (let i = n - 1; i >= 0; i--) {
      const key = shiftDay(today, -i);
      const wd = WD[new Date(`${key}T12:00:00Z`).getUTCDay()] ?? "";
      const dm = `${Number(key.slice(8))}/${key.slice(5, 7)}`;
      map.set(key, { key, label: n === 7 ? wd : dm, tip: `${wd}, ${dm}`, ok: 0, err: 0, current: i === 0 });
    }
    for (const a of list) {
      const b = map.get(a.day);
      if (b) { if (a.ok) b.ok++; else b.err++; }
    }
  }
  return [...map.values()];
}

/* ------------------------------ Gráfico base ------------------------------ */

function AnswerBars({ data, height = 128 }: { data: Bucket[]; height?: number }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [hover, setHover] = React.useState<number | null>(null);
  const L = 26;
  const R = 30;
  const T = 8;
  const B = 18;
  const iw = Math.max(1, width - L - R);
  const ih = height - T - B;
  const maxQ = Math.max(3, ...data.map((b) => b.ok + b.err));
  const slot = iw / Math.max(1, data.length);
  const bw = Math.max(3, Math.min(20, slot * 0.62));
  const X = (i: number) => L + slot * i + slot / 2;
  const Yq = (q: number) => T + ih - (q / maxQ) * ih;
  const Yp = (p: number) => T + ih - (p / 100) * ih;
  const acc = data
    .map((b, i) => ({ i, p: b.ok + b.err ? (b.ok / (b.ok + b.err)) * 100 : null }))
    .filter((v): v is { i: number; p: number } => v.p !== null);
  const every = Math.max(1, Math.ceil(data.length / Math.max(2, Math.floor(iw / 34))));
  const h = hover !== null ? data[hover] : null;

  return (
    <div className="spx-chart" ref={ref}>
      {width > 0 ? (
        <svg
          width={width}
          height={height}
          className="spx-svg"
          role="img"
          tabIndex={0}
          aria-label="Acertos e erros com taxa de acerto. Use as setas para navegar."
          onPointerMove={(e) => {
            const x = e.clientX - e.currentTarget.getBoundingClientRect().left;
            setHover(Math.max(0, Math.min(data.length - 1, Math.floor((x - L) / slot))));
          }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const dir = e.key === "ArrowRight" ? 1 : -1;
            setHover((v) => Math.max(0, Math.min(data.length - 1, v === null ? data.length - 1 : v + dir)));
          }}
        >
          {[0, 50, 100].map((p) => (
            <g key={p}>
              <line x1={L} x2={width - R} y1={Yp(p)} y2={Yp(p)} className="spx-grid-line" />
              <text x={L - 5} y={Yp(p) + 4} className="spx-axis" textAnchor="end">
                {Math.round((maxQ * p) / 100)}
              </text>
              <text x={width - R + 5} y={Yp(p) + 4} className="spx-axis spx-axis--acc">
                {p}%
              </text>
            </g>
          ))}
          {data.map((b, i) =>
            b.current ? <rect key={`c${b.key}`} x={X(i) - slot / 2} y={T} width={slot} height={ih} className="spx-now" /> : null,
          )}
          {hover !== null ? <rect x={X(hover) - slot / 2} y={T} width={slot} height={ih} className="spx-band" /> : null}
          {data.map((b, i) => {
            const total = b.ok + b.err;
            if (!total) return null;
            const yOk = Yq(b.ok);
            const yAll = Yq(total);
            return (
              <g
                key={b.key}
                className="spx-bar"
                style={{ animationDelay: `${Math.min(i * 18, 450)}ms` }}
                data-dim={hover !== null && hover !== i ? "1" : undefined}
              >
                {b.ok ? (
                  <rect x={X(i) - bw / 2} y={yOk} width={bw} height={T + ih - yOk} className="spx-bar__ok" rx={Math.min(3, bw / 3)} />
                ) : null}
                {b.err ? (
                  <rect
                    x={X(i) - bw / 2}
                    y={yAll}
                    width={bw}
                    height={Math.max(1, yOk - yAll - (b.ok ? 1.5 : 0))}
                    className="spx-bar__err"
                    rx={Math.min(3, bw / 3)}
                  />
                ) : null}
              </g>
            );
          })}
          {acc.length > 1 ? <path d={smoothPath(acc.map((v) => [X(v.i), Yp(v.p)]))} className="spx-acc-line" pathLength={1} /> : null}
          {acc.map((v) => (
            <circle key={v.i} cx={X(v.i)} cy={Yp(v.p)} r={hover === v.i ? 4.5 : 2.6} className="spx-acc-dot" />
          ))}
          {data.map((b, i) =>
            (data.length - 1 - i) % every === 0 ? (
              <text key={`l${b.key}`} x={X(i)} y={height - 3} className="spx-axis" textAnchor="middle">
                {b.label}
              </text>
            ) : null,
          )}
        </svg>
      ) : (
        <div style={{ height }} />
      )}
      {h && hover !== null ? (
        <div className="spx-tip" style={{ left: Math.max(70, Math.min(width - 70, X(hover))) }} role="status">
          <b>{h.tip}</b>
          {h.ok + h.err ? (
            <>
              <span>
                <i data-c="ok" /> {h.ok} acertos
              </span>
              <span>
                <i data-c="err" /> {h.err} erros
              </span>
              <span>
                <i data-c="gold" /> {pct(h.ok, h.ok + h.err)}% de acerto
              </span>
            </>
          ) : (
            <span>Nenhuma questão</span>
          )}
        </div>
      ) : null}
      <ul className="spx-legend" aria-hidden="true">
        <li data-c="ok">Acertos</li>
        <li data-c="err">Erros</li>
        <li data-c="gold">Taxa de acerto (%)</li>
      </ul>
    </div>
  );
}

function Stats({ items }: { items: Array<{ label: string; value: string; tone?: string; note?: string }> }) {
  return (
    <dl className="evo-stats">
      {items.map((it) => (
        <div key={it.label} data-tone={it.tone}>
          <dt>{it.label}</dt>
          <dd>{it.value}</dd>
          {it.note ? <small>{it.note}</small> : null}
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------ Foco no dia ------------------------------- */

export function DayFocus({
  day,
  label,
  seconds,
  compareSeconds,
  compareLabel,
  weekAvgSeconds,
  goalSeconds,
  answers,
  onOpenDay,
}: {
  day: string;
  label: "Hoje" | "Ontem";
  seconds: number;
  compareSeconds: number;
  compareLabel: string;
  weekAvgSeconds: number;
  goalSeconds: number | null;
  answers: Answer[];
  onOpenDay: (key: string, trigger: HTMLElement) => void;
}) {
  const list = answers.filter((a) => a.day === day);
  const ok = list.filter((a) => a.ok).length;
  const goalPct = goalSeconds ? Math.min(100, Math.round((seconds / goalSeconds) * 100)) : null;
  const diff = compareSeconds >= 60 ? Math.round(((seconds - compareSeconds) / compareSeconds) * 100) : null;
  const data = buckets(list, label === "Hoje" ? "today" : "yesterday", day);

  return (
    <div className="spx evo">
      <div className="evo-day">
        <button type="button" className="evo-day__main" onClick={(e) => onOpenDay(day, e.currentTarget)}>
          <small>Tempo de estudo · {label.toLowerCase()}</small>
          <strong>{dur(seconds)}</strong>
          {goalPct !== null ? (
            <>
              <span className="spx-mini-bar" aria-hidden="true">
                <span style={{ width: `${goalPct}%` }} />
              </span>
              <em>
                {goalPct}% da meta de {shortDuration(goalSeconds!)}
              </em>
            </>
          ) : (
            <em>Defina uma meta no cronograma para acompanhar o dia</em>
          )}
        </button>
        <dl className="evo-day__side">
          <div>
            <dt>vs. {compareLabel}</dt>
            <dd data-dir={diff === null ? "flat" : diff > 0 ? "up" : diff < 0 ? "down" : "flat"}>
              {diff === null ? dur(compareSeconds) : `${diff > 0 ? "▲" : diff < 0 ? "▼" : "="} ${Math.abs(diff)}%`}
            </dd>
          </div>
          <div>
            <dt>Média de 7 dias</dt>
            <dd>{dur(weekAvgSeconds)}</dd>
          </div>
        </dl>
      </div>
      <Stats
        items={[
          { label: "Questões", value: String(list.length) },
          { label: "Acertos", value: String(ok), tone: "ok" },
          { label: "Erros", value: String(list.length - ok), tone: "err" },
          { label: "Taxa de acerto", value: list.length ? `${pct(ok, list.length)}%` : "—", tone: "gold" },
        ]}
      />
      {list.length ? (
        <>
          <p className="evo-cap">Questões por hora</p>
          <AnswerBars data={data} height={128} />
        </>
      ) : (
        <p className="evo-empty">
          Nenhuma questão respondida {label === "Hoje" ? "hoje" : "ontem"}.
          {label === "Hoje" ? (
            <Link to="/dashboard/question-trainer" className="evo-empty__go">
              Treinar agora <ArrowRight aria-hidden="true" />
            </Link>
          ) : null}
        </p>
      )}
    </div>
  );
}

/* --------------------------- Acertos e erros ------------------------------ */

export function EvoAnswers({ answers, range, today }: { answers: Answer[]; range: EvoRange; today: string }) {
  const list = inRange(answers, range, today);
  const ok = list.filter((a) => a.ok).length;
  const data = buckets(list, range, range === "yesterday" ? shiftDay(today, -1) : today);
  return (
    <div className="spx evo">
      <Stats
        items={[
          { label: "Respondidas", value: list.length.toLocaleString("pt-BR") },
          { label: "Acertos", value: ok.toLocaleString("pt-BR"), tone: "ok" },
          { label: "Erros", value: (list.length - ok).toLocaleString("pt-BR"), tone: "err" },
          { label: "Taxa de acerto", value: list.length ? `${pct(ok, list.length)}%` : "—", tone: "gold" },
        ]}
      />
      {list.length ? (
        <AnswerBars data={data} />
      ) : (
        <p className="evo-empty">
          Sem respostas neste período.
          <Link to="/dashboard/question-trainer" className="evo-empty__go">
            Treinar agora <ArrowRight aria-hidden="true" />
          </Link>
        </p>
      )}
    </div>
  );
}

/* ------------------------------ Disciplinas ------------------------------- */

export function EvoSubjects({ answers, range, today }: { answers: Answer[]; range: EvoRange; today: string }) {
  const [all, setAll] = React.useState(false);
  const list = inRange(answers, range, today);
  const subjects = React.useMemo(() => {
    const map = new Map<string, { ok: number; total: number }>();
    for (const a of list) {
      const s = map.get(a.subject) ?? { ok: 0, total: 0 };
      s.total++;
      if (a.ok) s.ok++;
      map.set(a.subject, s);
    }
    return [...map.entries()]
      .map(([name, s]) => ({ name, ...s, acc: pct(s.ok, s.total) }))
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  }, [list]);
  if (!subjects.length)
    return (
      <div className="spx evo">
        <p className="evo-empty">Sem respostas neste período para comparar disciplinas.</p>
      </div>
    );
  const shown = all ? subjects : subjects.slice(0, 6);
  const tone = (acc: number) => (acc >= 70 ? "ok" : acc >= 50 ? "mid" : "err");
  return (
    <div className="spx evo">
      <p className="evo-cap">
        Taxa de acerto por disciplina · <span className="spx-c-ok">≥ 70%</span> <span className="spx-c-mid">50–69%</span>{" "}
        <span className="spx-c-err">&lt; 50%</span>
      </p>
      <ol className="evo-subj">
        {shown.map((s, i) => {
          const weak = s.total >= 5 && s.acc < 60;
          return (
            <li key={s.name}>
              <Link
                to="/dashboard/question-trainer"
                search={weak ? { mode: "reforco", subject: s.name } : { subject: s.name }}
                aria-label={`Treinar ${s.name}: ${s.acc}% de acerto em ${s.total} questões`}
              >
                <span className="evo-subj__name" title={s.name}>
                  {s.name}
                </span>
                <span className="evo-subj__bar" aria-hidden="true">
                  <span data-tone={tone(s.acc)} style={{ width: `${Math.max(3, s.acc)}%`, animationDelay: `${i * 50}ms` }} />
                </span>
                <span className="evo-subj__val" data-tone={tone(s.acc)}>
                  {s.acc}%
                </span>
                <span className="evo-subj__n">
                  {s.ok}/{s.total}
                </span>
                {weak ? (
                  <AlertTriangle className="evo-subj__warn" aria-hidden="true" />
                ) : (
                  <ArrowRight className="evo-subj__go" aria-hidden="true" />
                )}
              </Link>
            </li>
          );
        })}
      </ol>
      {subjects.length > 6 ? (
        <button type="button" className="evo-more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? "Mostrar menos" : `Ver todas as ${subjects.length} disciplinas`}
          <ChevronDown aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

/* --------------------------------- Vídeos --------------------------------- */

/** Dias (dos últimos 7) com pelo menos 1 minuto de vídeo assistido. */
function daysWithVideoThisWeek(byDay: VideoWatchMetrics["by_day"], today: string) {
  const from = shiftDay(today, -6);
  return byDay.filter((d) => d.study_date >= from && d.study_date <= today && d.seconds >= 60).length;
}

export function EvoVideos({
  userId,
  metrics,
  today,
  scheduledDaysPerWeek,
}: {
  userId: string;
  metrics: VideoWatchMetrics | null;
  today: string;
  /** Dias de estudo configurados no cronograma ativo; sem cronograma, sem comparação. */
  scheduledDaysPerWeek: number | null;
}) {
  const [all, setAll] = React.useState(false);
  if (!metrics)
    return (
      <div className="spx evo">
        <p className="evo-empty">
          Ainda não há vídeos assistidos registrados.
          <Link to="/dashboard/media" className="evo-empty__go">
            Abrir videoteca <ArrowRight aria-hidden="true" />
          </Link>
        </p>
      </div>
    );
  const watchedDays = daysWithVideoThisWeek(metrics.by_day, today);
  const goal = scheduledDaysPerWeek ?? 7;
  const ratio = goal ? watchedDays / goal : 0;
  const tone = (acc: number) => (acc >= 70 ? "ok" : acc >= 40 ? "mid" : "err");
  const subjects = metrics.by_subject;
  const shown = all ? subjects : subjects.slice(0, 6);
  return (
    <div className="spx evo">
      <Stats
        items={[
          { label: "Tempo assistido", value: dur(metrics.total_seconds), note: "últimos 90 dias" },
          { label: "Videoaulas", value: String(metrics.videos_count) },
          { label: "Disciplinas", value: String(subjects.length) },
          {
            label: "Dias com vídeo",
            value: `${watchedDays}/${goal}`,
            tone: tone(ratio * 100),
            note: scheduledDaysPerWeek ? "vs. dias do cronograma" : "nos últimos 7 dias",
          },
        ]}
      />
      {subjects.length ? (
        <>
          <p className="evo-cap">
            Tempo assistido por disciplina · <span className="spx-c-ok">em dia</span>{" "}
            <span className="spx-c-mid">atenção</span> <span className="spx-c-err">pouco assistido</span>
          </p>
          <ol className="evo-subj">
            {shown.map((s, i) => {
              const share = Math.round((100 * s.seconds) / Math.max(1, subjects[0]?.seconds ?? 1));
              return (
                <li key={s.subject}>
                  <Link
                    to="/dashboard/media"
                    search={{ subject: s.subject } as never}
                    aria-label={`Videoteca de ${s.subject}: ${dur(s.seconds)} assistidos em ${s.videos} ${s.videos === 1 ? "vídeo" : "vídeos"}`}
                  >
                    <span className="evo-subj__name" title={s.subject}>
                      {s.subject}
                    </span>
                    <span className="evo-subj__bar" aria-hidden="true">
                      <span data-tone="ok" style={{ width: `${Math.max(3, share)}%`, animationDelay: `${i * 50}ms` }} />
                    </span>
                    <span className="evo-subj__val" data-tone="ok">
                      {dur(s.seconds)}
                    </span>
                    <span className="evo-subj__n">
                      {s.videos} {s.videos === 1 ? "vídeo" : "vídeos"}
                    </span>
                    <ArrowRight className="evo-subj__go" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>
          {subjects.length > 6 ? (
            <button type="button" className="evo-more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
              {all ? "Mostrar menos" : `Ver todas as ${subjects.length} disciplinas`}
              <ChevronDown aria-hidden="true" />
            </button>
          ) : null}
        </>
      ) : (
        <p className="evo-empty">
          Nenhum vídeo assistido nos últimos 90 dias.
          <Link to="/dashboard/media" className="evo-empty__go">
            <Film aria-hidden="true" /> Abrir videoteca
          </Link>
        </p>
      )}
      <VideoHistoryList userId={userId} />
    </div>
  );
}

/* ----------------------------- Histórico de vídeo -------------------------- */

const HIST_RANGES = [
  [7, "7 dias"],
  [30, "30 dias"],
  [90, "90 dias"],
] as const;
const dateFmt = new Intl.DateTimeFormat("pt-BR", { timeZone: ACRE_TZ, day: "2-digit", month: "2-digit" });
const timeFmt = new Intl.DateTimeFormat("pt-BR", { timeZone: ACRE_TZ, hour: "2-digit", minute: "2-digit" });
const weekdayOf = (day: string) => WD[new Date(`${day}T12:00:00Z`).getUTCDay()] ?? "";

/** Horário de uma sessão: ponto único se início e fim caem no mesmo minuto, senão a faixa. */
function timeRange(startedAt: string, endedAt: string) {
  const start = timeFmt.format(new Date(startedAt));
  const end = timeFmt.format(new Date(endedAt));
  return start === end ? start : `${start}–${end}`;
}

/** Histórico de sessões (data, horário e aula) com filtro de período — importado sob demanda. */
function VideoHistoryList({ userId }: { userId: string }) {
  const [range, setRange] = React.useState<(typeof HIST_RANGES)[number][0]>(30);
  const history = useVideoWatchHistory(userId, range);
  return (
    <div className="evo-hist">
      <div className="evo-hist__head">
        <h4>Histórico de aulas assistidas</h4>
        <div className="evo-hist__period" role="group" aria-label="Período do histórico">
          {HIST_RANGES.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={range === value} onClick={() => setRange(value)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {history.isError ? (
        <p className="evo-empty">Não foi possível carregar o histórico de vídeo.</p>
      ) : history.isLoading ? (
        <p className="evo-empty">Carregando histórico…</p>
      ) : history.data?.length ? (
        <ol className="evo-hist__list">
          {history.data.map((entry) => (
            <li key={`${entry.video_id}:${entry.study_date}`}>
              <span className="evo-hist__when">
                <b>{weekdayOf(entry.study_date)}, {dateFmt.format(new Date(`${entry.study_date}T12:00:00Z`))}</b>
                <small>{timeRange(entry.started_at, entry.ended_at)}</small>
              </span>
              <span className="evo-hist__what">
                <strong title={entry.title ?? ""}>{entry.title || "Videoaula"}</strong>
                <small>
                  {entry.subject ?? "Sem disciplina identificada"}
                  {entry.topic ? ` · ${entry.topic === "*" ? "Revisões e aulas gerais" : entry.topic}` : ""}
                </small>
              </span>
              <span className="evo-hist__dur">{dur(entry.seconds)}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="evo-empty">Nenhuma aula assistida neste período.</p>
      )}
    </div>
  );
}
