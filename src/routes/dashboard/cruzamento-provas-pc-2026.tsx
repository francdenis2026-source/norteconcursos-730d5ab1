import { createFileRoute } from "@tanstack/react-router";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { Exams2026 } from "@/components/exam-board/Exams2026";

export const Route = createFileRoute("/dashboard/cruzamento-provas-pc-2026")({
  component: CruzamentoProvasPc2026,
  head: () => ({
    meta: [
      { title: "Provas de Polícia Civil de 2026 | Norte Concursos" },
      { name: "description", content: "O que caiu nas 16 provas de Polícia Civil de 2026: peso das disciplinas, assuntos e comparação entre bancas." },
    ],
  }),
});

function CruzamentoProvasPc2026() {
  return (
    <>
      <StudyHubNav />
      <Exams2026 />
    </>
  );
}
