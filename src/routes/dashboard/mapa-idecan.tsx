import { createFileRoute } from "@tanstack/react-router";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { ExamMap } from "@/components/exam-board/ExamMap";
import { pcAcreRole, type PcAcreRole } from "@/lib/pcAcreOutlook";

export const Route = createFileRoute("/dashboard/mapa-idecan")({
  validateSearch: (search: Record<string, unknown>): { cargo?: PcAcreRole } => (search["cargo"] ? { cargo: pcAcreRole(search["cargo"]) } : {}),
  component: MapaIdecan,
  head: () => ({
    meta: [
      { title: "Mapa da prova PC-AC | Norte Concursos" },
      { name: "description", content: "Quanto vale cada disciplina da prova objetiva da PC-AC 2026 e quais assuntos do edital estudar em cada uma." },
    ],
  }),
});

function MapaIdecan() {
  const { cargo } = Route.useSearch();
  return (
    <>
      <StudyHubNav />
      <ExamMap initialCargo={cargo ?? "investigador"} />
    </>
  );
}
