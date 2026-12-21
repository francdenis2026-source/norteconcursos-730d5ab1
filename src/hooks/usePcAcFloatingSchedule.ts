import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { supabase } from "@/integrations/supabase/client";
import { acreDateKey, acreDaysAgoKey, acreMinuteOfDay } from "@/lib/acreTime";
import { platformDate } from "@/lib/platformClock";
import type { PcAcVerticalCargoId } from "@/data/pcAcreVerticalizado";
import { pcAcVerticalCargo } from "@/lib/pcAcreVerticalizado";
import { PCAC_EXAM_DATE, readPcAcStudyConfig } from "@/lib/pcAcreStudyPlan";
import { buildPcAcMasterPlan, type PcAcPlanDay } from "@/lib/pcAcreMasterPlan";
import { buildPcAcTodayTimeline, locatePcAcNow, type PcAcScheduleStatus } from "@/lib/floatingPcAcSchedule";

const settings = { staleTime: 30_000, refetchInterval: 120_000, retry: 1 } as const;

/**
 * Estado "agora" do cronograma do PC-AC por cargo, para o widget flutuante: usa a mesma
 * configuração salva pela conta (tabela `user_study_plan_configs`, com cache local) que a
 * tela "Edital verticalizado" usa, pega o cargo configurado mais recentemente e monta o dia
 * de hoje com o mesmo motor (`buildPcAcMasterPlan`). Sem cronograma salvo, devolve `ready: false`.
 */
export function usePcAcFloatingSchedule(userId: string | undefined) {
  const [nowMin, setNowMin] = React.useState(() => acreMinuteOfDay(platformDate()));
  React.useEffect(() => {
    const tick = () => setNowMin(acreMinuteOfDay(platformDate()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const configsQuery = useQuery({
    queryKey: ["floating-pcac-schedule", "configs", userId],
    ...settings,
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_study_plan_configs")
        .select("cargo_id,config,updated_at")
        .eq("user_id", userId!)
        .order("updated_at", { ascending: false })
        .limit(1);
      if (error || !data?.length) return null;
      return data[0] as { cargo_id: PcAcVerticalCargoId; config: unknown };
    },
  });

  return React.useMemo(() => {
    const row = configsQuery.data;
    if (!userId || !configsQuery.isSuccess || !row) {
      return { ready: false as const, cargo: null, status: null, nowMin };
    }
    const cargo = pcAcVerticalCargo(row.cargo_id);
    const serialized = JSON.stringify(row.config ?? {});
    const cfg = readPcAcStudyConfig({ getItem: () => serialized, setItem: () => undefined }, userId, cargo.id);
    const today = acreDateKey(platformDate());
    const yesterday = acreDaysAgoKey(1, platformDate());
    const weeks = buildPcAcMasterPlan(cfg.days, PCAC_EXAM_DATE, { ...cfg, startDate: cfg.startDate || today }, cargo);
    const allDays = weeks.flatMap((w) => w.days);
    const todayDay = allDays.find((d) => d.date === today);
    if (!todayDay) return { ready: false as const, cargo: null, status: null, nowMin };
    const yesterdayDay: PcAcPlanDay | undefined = allDays.find((d) => d.date === yesterday);
    const timeline = buildPcAcTodayTimeline(todayDay.activities, yesterdayDay?.activities ?? []);
    const status: PcAcScheduleStatus = locatePcAcNow(timeline, nowMin);
    return { ready: true as const, cargo, status, nowMin };
  }, [userId, configsQuery.isSuccess, configsQuery.data, nowMin]);
}
