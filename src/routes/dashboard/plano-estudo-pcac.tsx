import { createFileRoute } from "@tanstack/react-router";
import { PlanoEstudoPcAc } from "@/components/dashboard/PlanoEstudoPcAc";

export const Route = createFileRoute("/dashboard/plano-estudo-pcac")({
  component: PlanoEstudoPcAcPage,
  head: () => ({
    meta: [
      { title: "Plano de estudo PC-AC | Norte Concursos" },
      {
        name: "description",
        content:
          "Cronograma dia a dia até a prova da Polícia Civil do Acre: horários, revisão espaçada, redação e simulados para Oficial Investigador.",
      },
    ],
  }),
});

function PlanoEstudoPcAcPage() {
  return () => { observer.disconnect(); window.visualViewport?.removeEventListener("resize", measure); window.removeEventListener("resize", measure); document.removeEventListener("fullscreenchange", measure); };
  }, []);
  return (
    <div className="px-page planner-viewport planner-studio">
      <PlanoEstudoPcAc />
    </div>
  );
}
