import { useEffect, useRef } from "react";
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
  const workspace = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = workspace.current;
    if (!el) return;
    const measure = () => {
      const top = Math.max(0, el.getBoundingClientRect().top);
      const viewport = window.visualViewport;
      const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const content = document.getElementById("dashboard-content");
      const contentRect = content?.getBoundingClientRect();
      const contentBottom = contentRect && contentRect.bottom > top && contentRect.bottom <= bottom
        ? contentRect.bottom - (parseFloat(getComputedStyle(content!).paddingBottom) || 0)
        : bottom;
      el.style.setProperty("--planner-height", `${Math.max(0, Math.floor(contentBottom - top - 8))}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    const content = document.getElementById("dashboard-content");
    if (content) observer.observe(content);
    window.visualViewport?.addEventListener("resize", measure);
    window.addEventListener("resize", measure);
    document.addEventListener("fullscreenchange", measure);
    return () => { observer.disconnect(); window.visualViewport?.removeEventListener("resize", measure); window.removeEventListener("resize", measure); document.removeEventListener("fullscreenchange", measure); };
  }, []);
  return (
    <div ref={workspace} className="px-page planner-viewport planner-studio">
      <PlanoEstudoPcAc />
    </div>
  );
}
