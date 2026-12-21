import * as React from "react";
import { acreDayStartISO, acreMinuteOfDay } from "@/lib/acreTime";
import { platformDate } from "@/lib/platformClock";
import {
  buildPlanoTimeline,
  indiceDoDia,
  lerPlanoHorario,
  lerPlanoInicio,
  locatePlanoNow,
  montarPlanoDias,
  type PlanoScheduleStatus,
} from "@/lib/floatingPlanoEstudoPcAc";

/**
 * Estado "agora" do Plano de estudo PC-AC (/dashboard/plano-estudo-pcac), para o widget flutuante.
 * Lê só do localStorage (mesmas chaves da tela real) — sem Supabase, porque "o que estudar agora"
 * não depende do progresso já marcado, só do início escolhido e da preferência de horário.
 */
export function useFloatingPlanoEstudoPcAc(userId: string | undefined) {
  const [nowMin, setNowMin] = React.useState(() => acreMinuteOfDay(platformDate()));
  const [inicio, setInicio] = React.useState(() => lerPlanoInicio());
  const [horario, setHorario] = React.useState(() => lerPlanoHorario());

  React.useEffect(() => {
    const tick = () => setNowMin(acreMinuteOfDay(platformDate()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  React.useEffect(() => {
    const reload = () => {
      setInicio(lerPlanoInicio());
      setHorario(lerPlanoHorario());
    };
    window.addEventListener("storage", reload);
    window.addEventListener("focus", reload);
    return () => {
      window.removeEventListener("storage", reload);
      window.removeEventListener("focus", reload);
    };
  }, []);

  const status: PlanoScheduleStatus | null = React.useMemo(() => {
    if (!userId) return null;
    const dias = montarPlanoDias(inicio, horario);
    if (dias.length === 0) return { state: "vazio" };
    const hojeStartMs = Date.parse(acreDayStartISO(platformDate()));
    const hoje = indiceDoDia(inicio, hojeStartMs);
    if (hoje < 0 || hoje >= dias.length) return { state: "vazio" };
    const diaHoje = dias[hoje] ?? null;
    const diaOntem = hoje > 0 ? (dias[hoje - 1] ?? null) : null;
    const timeline = buildPlanoTimeline(diaHoje, diaOntem);
    return locatePlanoNow(timeline, nowMin);
  }, [userId, inicio, horario, nowMin]);

  return { ready: !!userId, status };
}
