import { useEffect, useState } from "react";
import type { PcAcVerticalCargoId } from "@/data/pcAcreVerticalizado";
import { useStudentObjective } from "@/hooks/useStudentObjective";
import { ACTIVE_STUDY_EDITION_EVENT, readActiveStudyEdition } from "@/lib/activeStudyEdition";
import { cargoAtivo } from "@/lib/cargoAtivo";

/** Cargo da PC-AC ativado pelo aluno (edital ativo ou concurso escolhido); null quando não há nenhum. */
export function useCargoAtivo(userId: string | undefined): PcAcVerticalCargoId | null {
  const [edition, setEdition] = useState(() => readActiveStudyEdition(userId));
  useEffect(() => {
    const sync = () => setEdition(readActiveStudyEdition(userId));
    sync();
    window.addEventListener(ACTIVE_STUDY_EDITION_EVENT, sync);
    return () => window.removeEventListener(ACTIVE_STUDY_EDITION_EVENT, sync);
  }, [userId]);
  const objective = useStudentObjective(userId).data;
  return cargoAtivo(edition?.contestName, edition?.roleName) ?? cargoAtivo(objective?.agency, objective?.role);
}
