import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { MockService } from "@/services/mockService";
import { withCatalogCache } from "@/lib/catalogCache";
import { supabase } from "@/integrations/supabase/client";
import { loadIdecanTopicGroups } from "@/lib/idecanTopicGroups";
import { incidenceEditalFor, type IncidenceEdital } from "@/lib/incidenceEditais";
import { computeIncidence, type Incidence, type IncidenceItem, type IdecanGroup } from "@/lib/topicIncidence";

/**
 * Chance de cada assunto do edital cair na prova, a partir das provas da banca.
 * Só funciona quando o aluno ativou o respectivo edital; sem ele, `edital` vem nulo.
 * As provas só são buscadas quando `wantData` é verdadeiro (ex.: aba de conteúdo aberta).
 */
export function useEditalIncidence(userId: string | undefined, items: IncidenceItem[], wantData: boolean, includeComplementary = false) {
  const real = !!userId && userId !== "guest" && userId !== "demo-user";
  const contest = useQuery({
    queryKey: ["focused-contest", userId],
    enabled: real,
    staleTime: 5 * 60_000,
    queryFn: async () => (await MockService.getFocusedContest()) ?? null,
  });
  const edital: IncidenceEdital | null = incidenceEditalFor(contest.data);
  const groups = useQuery({
    queryKey: ["idecan-topic-groups", userId, "dedup-v2"],
    enabled: real && !!edital && wantData,
    staleTime: 10 * 60_000,
    queryFn: () => withCatalogCache(`idecan-topics:dedup-v2:${userId}`, loadIdecanTopicGroups),
  });
  const incidence = React.useMemo<Map<string, Incidence> | null>(
    () => (groups.data ? computeIncidence(groups.data, items) : null),
    [groups.data, items],
  );
  const complementary = useQuery({
    queryKey: ["pcac-complementary-topic-groups", userId],
    enabled: real && edital?.id === "pcac" && wantData && includeComplementary,
    staleTime: 10 * 60_000,
    queryFn: async (): Promise<IdecanGroup[]> => {
      const { data, error } = await supabase.rpc("get_pcac_complementary_topic_groups" as never);
      if (error) throw error;
      if (!Array.isArray(data)) throw new Error("Resposta estatística inválida");
      return (data as Record<string, unknown>[]).map((r) => ({
        contest: String(r["board"] ?? "") + " | " + String(r["contest_name"] ?? ""),
        career: String(r["career_name"] ?? ""),
        year: Number(r["exam_year"]),
        subject: String(r["subject"] ?? ""),
        topic: r["tested_topic"] ? String(r["tested_topic"]) : null,
        n: Number(r["n"]),
      })).filter((g) => Number.isFinite(g.year) && g.year > 0 && Number.isFinite(g.n) && g.n > 0);
    },
  });
  const complementaryIncidence = React.useMemo(
    () => complementary.data ? computeIncidence(complementary.data, items) : null,
    [complementary.data, items],
  );
  return {
    complementaryIncidence,
    /** Edital ativado pelo aluno com indicação disponível (ou nulo). */
    edital,
    /** Ainda descobrindo qual edital está ativo. */
    checking: real && contest.isLoading,
    loading: !!edital && wantData && groups.isLoading,
    error: groups.isError,
    incidence,
  };
}
