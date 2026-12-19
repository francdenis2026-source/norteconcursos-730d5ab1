// Atividade real do aluno para o Plano de estudo: questões respondidas por dia e disciplina,
// respostas de simulado por dia e assuntos de teoria já estudados. Só leitura; nada é gravado aqui.
import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { readDoneStudyIds, subscribeStudyProgress } from "@/lib/studyProgress";
import { canonicalSubject, topicIdentity } from "@/lib/subjects";

export type AtividadePlano = {
  /** "AAAA-MM-DD|disciplina canônica" → respostas. */
  porDisciplina: Map<string, number>;
  /** "AAAA-MM-DD" → respostas de simulado. */
  simulado: Map<string, number>;
  /** Assuntos marcados como estudados (ids do plano, ex.: "cont_conc"). */
  estudados: Set<string>;
  carregando: boolean;
};

/** Dia no relógio do Acre (UTC−5), a mesma régua do plano. */
export const diaAcre = (iso: string): string => new Date(Date.parse(iso) - 5 * 3_600_000).toISOString().slice(0, 10);
export const chaveDisciplina = (dia: string, disciplina: string) => `${dia}|${topicIdentity(canonicalSubject(disciplina))}`;

type Linha = { subject?: string | null; created_at: string };

export function usePlanoAtividade(userId: string | undefined, desdeDia: string): AtividadePlano {
  const [estudados, setEstudados] = React.useState<Set<string>>(() => new Set());
  React.useEffect(() => {
    if (!userId) return;
    const ler = () =>
      setEstudados(new Set([...readDoneStudyIds(userId, "pcac-estudo:")].map((id) => id.slice("pcac-estudo:".length))));
    ler();
    return subscribeStudyProgress(ler);
  }, [userId]);

  const desde = `${desdeDia}T05:00:00Z`;
  const consulta = useQuery({
    queryKey: ["plano-atividade", userId, desdeDia],
    enabled: !!userId && userId !== "demo-user",
    staleTime: 60_000,
    refetchOnWindowFocus: true,
    retry: 1,
    queryFn: async ({ signal }) => {
      const limite = () => AbortSignal.any([signal, AbortSignal.timeout(15_000)]);
      const [treino, simulado] = await Promise.all([
        supabase.from("question_training_responses").select("subject,created_at").eq("user_id", userId!).gte("created_at", desde).order("created_at").limit(5000).abortSignal(limite()),
        supabase.from("simulator_responses").select("created_at").eq("user_id", userId!).not("selected_answer", "is", null).gte("created_at", desde).order("created_at").limit(5000).abortSignal(limite()),
      ]);
      // Se uma das leituras falhar, a outra continua valendo: o plano nunca fica travado por causa da sincronização.
      return { treino: (treino.data ?? []) as Linha[], simulado: (simulado.data ?? []) as Linha[] };
    },
  });

  return React.useMemo(() => {
    const porDisciplina = new Map<string, number>();
    const sim = new Map<string, number>();
    for (const r of consulta.data?.treino ?? []) {
      if (!r.subject) continue;
      const k = chaveDisciplina(diaAcre(r.created_at), r.subject);
      porDisciplina.set(k, (porDisciplina.get(k) ?? 0) + 1);
    }
    for (const r of consulta.data?.simulado ?? []) {
      const d = diaAcre(r.created_at);
      sim.set(d, (sim.get(d) ?? 0) + 1);
    }
    return { porDisciplina, simulado: sim, estudados, carregando: consulta.isPending && !!userId };
  }, [consulta.data, consulta.isPending, estudados, userId]);
}
