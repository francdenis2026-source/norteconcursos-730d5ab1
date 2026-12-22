import { createFileRoute } from "@tanstack/react-router";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { BoardHistory } from "@/components/exam-board/BoardHistory";

export const Route = createFileRoute("/dashboard/inteligencia-idecan")({
  component: InteligenciaIdecan,
  head: () => ({
    meta: [
      { title: "O que a banca cobra | Norte Concursos" },
      { name: "description", content: "Peso das disciplinas e assuntos que mais caíram nas provas da IDECAN e de outras bancas, com foco na PC-AC." },
    ],
  }),
});

function InteligenciaIdecan() {
  return (
    <>
      <StudyHubNav />
      <BoardHistory />
    </>
  );
}
