/**
 * Linha do tempo "de agora" do plano PC-AC por cargo, para o widget flutuante: localiza a
 * atividade atual (estudo ou pausa/rotina/compromisso) dentro do dia já calculado por
 * `buildPcAcMasterPlan`, incluindo a sobra de ontem que atravessa a meia-noite (plantão,
 * por exemplo). Funções puras, sem rede nem relógio — mesmo padrão de `floatingSchedule.ts`
 * (cronograma genérico), adaptado ao formato de atividades do PC-AC.
 */
import type { PcAcActivityType, PcAcPlanActivity } from "./pcAcreMasterPlan";

const STUDY_TYPES = new Set<PcAcActivityType>([
  "teoria", "video", "questoes", "redacao", "revisao", "simulado", "exercicio",
]);

const toMin = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

export interface PcAcTimelineBlock {
  activity: PcAcPlanActivity;
  /** Minutos desde 00:00 de hoje, sem enrolar (pode ser negativo ou passar de 1440). */
  startMin: number;
  endMin: number;
}

/** Desenrola as atividades (já em ordem cronológica) de um único dia, somando 1440 min cada
 * vez que o próximo horário "parece" voltar no tempo — a mesma correção usada no cronograma
 * genérico e no próprio motor do PC-AC para plantões que passam da meia-noite. */
function unwrap(activities: PcAcPlanActivity[], dayOffset = 0): PcAcTimelineBlock[] {
  let offset = dayOffset;
  let prevEnd = -Infinity;
  const out: PcAcTimelineBlock[] = [];
  for (const activity of activities) {
    if (!activity.start || !activity.end) continue;
    let s = toMin(activity.start) + offset;
    let e = toMin(activity.end) + offset;
    if (e <= s) e += 1440; // a própria atividade atravessa a meia-noite
    if (s < prevEnd) {
      offset += 1440;
      s += 1440;
      e += 1440;
    }
    prevEnd = e;
    out.push({ activity, startMin: s, endMin: e });
  }
  return out;
}

/** Linha do tempo de hoje: atividades de `today` + a parte do último bloco de `yesterday`
 * que ainda não tinha terminado quando a meia-noite chegou. */
export function buildPcAcTodayTimeline(
  today: PcAcPlanActivity[],
  yesterday: PcAcPlanActivity[],
): PcAcTimelineBlock[] {
  const carry = unwrap(yesterday)
    .map((b) => ({ ...b, startMin: b.startMin - 1440, endMin: b.endMin - 1440 }))
    .filter((b) => b.endMin > 0);
  return [...carry, ...unwrap(today)].sort((a, b) => a.startMin - b.startMin);
}

export type PcAcScheduleStatus =
  | { state: "estudando" | "pausa"; current: PcAcTimelineBlock; remainingMin: number; next: PcAcTimelineBlock | null }
  | { state: "antes"; next: PcAcTimelineBlock }
  | { state: "concluido" }
  | { state: "vazio" };

/** Onde o aluno está agora dentro da linha do tempo de hoje do PC-AC, dado o minuto atual
 * (Acre, 0…1439). "estudando" cobre teoria/vídeo/questões/redação/revisão/simulado/TAF;
 * qualquer outra atividade do dia (pausa, refeição, compromisso) vira "pausa". */
export function locatePcAcNow(timeline: PcAcTimelineBlock[], nowMin: number): PcAcScheduleStatus {
  if (!timeline.length) return { state: "vazio" };
  const current = timeline.find((b) => nowMin >= b.startMin && nowMin < b.endMin);
  if (current) {
    const idx = timeline.indexOf(current);
    const next = timeline.slice(idx + 1).find((b) => STUDY_TYPES.has(b.activity.type)) ?? null;
    return {
      state: STUDY_TYPES.has(current.activity.type) ? "estudando" : "pausa",
      current,
      remainingMin: Math.max(0, Math.ceil(current.endMin - nowMin)),
      next,
    };
  }
  const upcoming = timeline.find((b) => b.startMin > nowMin && STUDY_TYPES.has(b.activity.type));
  if (upcoming) return { state: "antes", next: upcoming };
  return { state: "concluido" };
}
