import { supabase } from "@/integrations/supabase/client";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { PCAC_EXAM_DATE, readPcAcStudyConfig } from "@/lib/pcAcreStudyPlan";
import { buildPcAcMasterPlan, PCAC_ACTIVITY_LABEL } from "@/lib/pcAcreMasterPlan";
import { platformDate } from "@/lib/platformClock";

export type PcAcTodayItem = {
  type: string;
  label: string;
  subject: string | null;
  topic: string | null;
  detail: string;
  start: string | null;
  minutes: number | null;
};

const STUDY_TYPES = new Set(["teoria", "video", "questoes", "redacao", "revisao", "simulado", "exercicio"]);

/**
 * Atividades de hoje do plano da conta (mesma fonte do "Meu plano"): lê a configuração
 * salva (conta, com cache local), monta o plano mestre e devolve o dia atual.
 * Devolve null sem login, sem plano ou fora do período; nunca lança.
 */
export async function loadPcAcTodayPlan(): Promise<PcAcTodayItem[] | null> {
  try {
    const { data: auth } = await supabase.auth.getSession();
    const userId = auth.session?.user.id;
    if (!userId) return null;
    const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
    if (!cargo) return null;
    let cfg = readPcAcStudyConfig(window.localStorage, userId, cargo.id);
    const { data, error } = await supabase
      .from("user_study_plan_configs")
      .select("config")
      .eq("user_id", userId)
      .eq("cargo_id", cargo.id)
      .maybeSingle();
    if (!error && data?.config) {
      const serialized = JSON.stringify(data.config);
      cfg = readPcAcStudyConfig({ getItem: () => serialized, setItem: () => undefined }, userId, cargo.id);
    }
    const t = platformDate();
    const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    const weeks = buildPcAcMasterPlan(cfg.days, PCAC_EXAM_DATE, { ...cfg, startDate: cfg.startDate || today }, cargo);
    const day = weeks.flatMap((w) => w.days).find((d) => d.date === today);
    if (!day) return null;
    const items = day.activities
      .filter((a) => STUDY_TYPES.has(a.type))
      .map((a) => ({
        type: a.type,
        label: PCAC_ACTIVITY_LABEL[a.type] ?? a.type,
        subject: a.subject ?? null,
        topic: a.topic ?? null,
        detail: a.detail,
        start: a.start ?? null,
        minutes: a.minutes ?? null,
      }));
    return items.length ? items : null;
  } catch {
    return null;
  }
}
