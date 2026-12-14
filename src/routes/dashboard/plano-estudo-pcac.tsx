import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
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
  const workspace = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = workspace.current;
    if (!el) return;
    const measure = () => {
      const top = Math.max(0, el.getBoundingClientRect().top);
      el.style.setProperty("--planner-height", `${Math.max(320, window.innerHeight - top - 36)}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    document.addEventListener("fullscreenchange", measure);
    return () => { window.removeEventListener("resize", measure); document.removeEventListener("fullscreenchange", measure); };
  }, []);
  return (
    <div ref={workspace} className="px-page planner-viewport">
      <StudyHubNav />
      <PlanoEstudoPcAc />
    </div>
  );
}
