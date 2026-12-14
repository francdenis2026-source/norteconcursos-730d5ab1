import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { createFileRoute } from "@tanstack/react-router";
import { IdecanTabs } from "@/components/dashboard/IdecanTabs";

export const Route = createFileRoute("/dashboard/cruzamento-provas-pc-2026")({
  component: CruzamentoProvasPc2026,
  head: () => ({
    meta: [
      { title: "Cruzamento das provas de PC 2026 | Norte Concursos" },
      {
        name: "description",
        content:
          "O que mais caiu nas provas de Polícia Civil de 2026: ranking de assuntos, matriz por disciplina e foco para a PC-AC.",
      },
    ],
  }),
});

function CruzamentoProvasPc2026() {
  return (
    <div className="px-page">
      <StudyHubNav />
      <IdecanTabs />
      <iframe
        title="Cruzamento das provas de Polícia Civil 2026"
        src="/cruzamento-provas-pc-2026/index.html"
        className="h-[calc(100vh-140px)] min-h-[760px] w-full border-0"
      />
    </div>
  );
}
