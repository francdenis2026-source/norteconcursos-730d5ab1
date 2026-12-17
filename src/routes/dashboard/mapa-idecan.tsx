import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { createFileRoute } from "@tanstack/react-router";
import { PcAcExamMap } from "@/components/dashboard/PcAcExamMap";

export const Route = createFileRoute("/dashboard/mapa-idecan")({
  component: MapaIdecan,
  head: () => ({
    meta: [
      { title: "Mapa IDECAN | Norte Concursos" },
      {
        name: "description",
        content:
          "Mapa interativo da prova objetiva da PC-AC 2026: questões por bloco e disciplina e assuntos mais prováveis.",
      },
    ],
  }),
});

function MapaIdecan() {
  return (
    <div className="px-page">
      <StudyHubNav />
      <PcAcExamMap hideTitle />
    </div>
  );
}
