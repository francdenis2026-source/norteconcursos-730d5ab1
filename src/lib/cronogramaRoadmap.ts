import { topicDone, TOPIC_MIN, FINAL_PHASE_DAYS, PRACTICE_PHASE_DAYS, essayMinutes, simuladoMinutes, type CronoConfig, type TopicProgress } from "@/lib/cronograma";

/**
 * Trilha de estudo da data de hoje até a prova.
 * - Com prova futura: distribui o que falta (todas as disciplinas, redação e simulados) em fases datadas e diz
 *   quantas horas por semana são necessárias; se as horas atuais não bastam, sugere o ajuste.
 * - Sem data ou com prova já realizada: não há prazo, então organiza o conteúdo em ciclos de longo prazo
 *   a partir do ritmo semanal escolhido e estima a data de conclusão (estimativa, não promessa).
 */
export type RoadmapPhase = {
  key: "base" | "pratica" | "revisao" | "ciclo";
  label: string;
  start: string;
  end: string;
  weeks: number;
  focus: string;
};
export type Roadmap = {
  mode: "prova" | "longo-prazo";
  today: string;
  endDate: string;
  daysLeft: number | null;
  weeksLeft: number;
  remainingTopics: number;
  neededMinutes: number;
  availableMinutes: number;
  /** Horas por semana que cobrem tudo até a prova (arredondado para cima, mínimo 1). */
  requiredWeeklyHours: number;
  fits: boolean;
  /** Longo prazo: semanas para terminar o conteúdo no ritmo atual. */
  weeksToFinish: number;
  phases: RoadmapPhase[];
  disciplines: { id: string; nome: string; remaining: number; total: number; minutesPerWeek: number; weeksToFinish: number }[];
  weekly: { essayMin: number; simuladoMin: number; reviewMin: number };
  notes: string[];
};

const DAY = 86_400_000;
const parse = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return Date.UTC(y || 1970, (m || 1) - 1, d || 1); };
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
/** Horizonte padrão sem prova marcada: 12 meses. */
export const LONG_TERM_WEEKS = 52;

export function buildRoadmap(cfg: CronoConfig, progress: Record<string, TopicProgress>, examDate: string | null | undefined, today: string): Roadmap {
  const t0 = parse(today);
  const examMs = examDate ? parse(examDate) : NaN;
  const hasFuture = Number.isFinite(examMs) && examMs > t0;
  const daysLeft = hasFuture ? Math.round((examMs - t0) / DAY) : null;
  const rows = cfg.discs.map((d) => {
    const total = d.topicos.length;
    const remaining = d.topicos.filter((t) => !topicDone(progress[t.id])).length;
    return { id: d.id, nome: d.nome, remaining, total, w: d.pontos ?? d.peso * 10 };
  });
  const remainingTopics = rows.reduce((n, r) => n + r.remaining, 0);
  const neededMinutes = remainingTopics * TOPIC_MIN;
  const weekly = {
    essayMin: cfg.essay === false ? 0 : essayMinutes(cfg.weeklyHours),
    simuladoMin: cfg.simulado === false ? 0 : simuladoMinutes(cfg.weeklyHours),
    reviewMin: Math.round(cfg.weeklyHours * 60 * 0.1 / 30) * 30,
  };
  // Parte fixa da semana (redação, simulado, revisão) não se perde: o conteúdo novo usa o restante.
  const fixed = Math.min(weekly.essayMin + weekly.simuladoMin + weekly.reviewMin, cfg.weeklyHours * 30);
  const contentPerWeek = Math.max(30, cfg.weeklyHours * 60 - fixed);
  const weeksToFinish = Math.max(1, Math.ceil(neededMinutes / contentPerWeek));

  const sumW = rows.reduce((a, r) => a + r.w, 0) || 1;
  const disciplines = rows.map((r) => ({
    id: r.id, nome: r.nome, remaining: r.remaining, total: r.total,
    minutesPerWeek: Math.max(30, Math.round((contentPerWeek * r.w / sumW) / 30) * 30),
    weeksToFinish: Math.max(r.remaining ? 1 : 0, Math.ceil((r.remaining * TOPIC_MIN) / Math.max(30, Math.round((contentPerWeek * r.w / sumW) / 30) * 30))),
  }));

  const notes: string[] = [];
  const phases: RoadmapPhase[] = [];
  if (hasFuture) {
    const weeksLeft = Math.max(1, Math.ceil(daysLeft! / 7));
    const availableMinutes = Math.round((daysLeft! / 7) * contentPerWeek);
    const requiredWeeklyHours = Math.max(1, Math.ceil(((neededMinutes / Math.max(1, daysLeft! / 7)) + fixed) / 60));
    const fits = neededMinutes <= availableMinutes;
    const finalStart = Math.max(0, daysLeft! - FINAL_PHASE_DAYS);
    const practiceStart = Math.max(0, daysLeft! - PRACTICE_PHASE_DAYS);
    const seg = (from: number, to: number) => ({ start: iso(t0 + from * DAY), end: iso(t0 + Math.max(from, to - 1) * DAY), weeks: Math.max(1, Math.ceil((to - from) / 7)) });
    if (practiceStart > 0) phases.push({ key: "base", label: "Base: teoria de todas as disciplinas", ...seg(0, practiceStart), focus: "Vídeo e PDF de cada conteúdo, resumos e questões de fixação. Redação semanal desde o início." });
    if (finalStart > practiceStart) phases.push({ key: "pratica", label: "Prática: questões e simulados", ...seg(practiceStart, finalStart), focus: "Mais questões por conteúdo, simulados regulares, revisão espaçada (1, 7 e 30 dias) e correção de erros." });
    phases.push({ key: "revisao", label: "Reta final: revisão e simulados", ...seg(finalStart, daysLeft!), focus: "Caderno de erros, revisão dos pontos fracos, simulados completos e redação cronometrada. Sem conteúdo novo nos últimos dias." });
    if (!fits) notes.push(`No ritmo atual faltam ${Math.ceil((neededMinutes - availableMinutes) / 60)} h para cobrir tudo até a prova. Suba para ${requiredWeeklyHours} h por semana ou priorize as disciplinas de maior peso.`);
    else notes.push("O ritmo atual cobre todo o conteúdo restante até a prova, com redação, simulados e revisão em toda semana.");
    if (rows.some((r) => r.total === 0)) notes.push("Há disciplina sem conteúdos cadastrados: adicione os tópicos para entrar na trilha.");
    return { mode: "prova", today, endDate: examDate!, daysLeft, weeksLeft, remainingTopics, neededMinutes, availableMinutes, requiredWeeklyHours, fits, weeksToFinish, phases, disciplines, weekly, notes };
  }

  // Sem prova futura: ciclos de longo prazo.
  const cycles = Math.max(1, Math.ceil(weeksToFinish / 12));
  for (let i = 0; i < cycles; i++) {
    const from = i * 12 * 7, to = Math.min(weeksToFinish, (i + 1) * 12) * 7;
    phases.push({ key: "ciclo", label: `Ciclo ${i + 1}: ${i === cycles - 1 ? "fechamento e revisão geral" : "conteúdo novo com prática"}`, start: iso(t0 + from * DAY), end: iso(t0 + Math.max(from, to - 1) * DAY), weeks: Math.max(1, Math.ceil((to - from) / 7)),
      focus: "Teoria, questões e revisão espaçada em cada disciplina; redação e simulado toda semana." });
  }
  const horizon = Math.max(weeksToFinish, 1);
  notes.push(examDate && !hasFuture ? "A prova já foi realizada. Sem nova data, o material foi organizado em ciclos de longo prazo." : "Sem data de prova. O material foi organizado em ciclos de longo prazo.");
  notes.push(`Estimativa: concluir o conteúdo restante em cerca de ${horizon} semanas (até ${iso(t0 + horizon * 7 * DAY).split("-").reverse().join("/")}) no ritmo de ${cfg.weeklyHours} h por semana. Quando a nova data for conhecida, a trilha se ajusta sozinha.`);
  return { mode: "longo-prazo", today, endDate: iso(t0 + horizon * 7 * DAY), daysLeft: null, weeksLeft: horizon, remainingTopics, neededMinutes, availableMinutes: horizon * contentPerWeek, requiredWeeklyHours: cfg.weeklyHours, fits: true, weeksToFinish, phases, disciplines, weekly, notes };
}
