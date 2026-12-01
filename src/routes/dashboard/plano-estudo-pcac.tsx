import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { markActive } from "@/lib/activity";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";

export const Route = createFileRoute("/dashboard/plano-estudo-pcac")({
  component: PlanoEstudoPcAc,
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

function PlanoEstudoPcAc() {
  const [html, setHtml] = useState<string | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const navigate = useNavigate();

  // Matéria clicada dentro do plano abre a área de estudo daquela matéria.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow) return;
      const go = (event.data as { ncGo?: unknown } | null)?.ncGo;
      if (typeof go !== "string") return;
      const match = /^\/dashboard\/estudo-pc-acre\?area=([a-z0-9_-]{1,40})(?:&topic=([a-z0-9_-]{1,60}))?$/i.exec(go);
      if (match)
        void navigate({
          to: "/dashboard/estudo-pc-acre",
          search: { area: match[1], topic: match[2] },
        });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate]);

  // O HTML do plano entra só depois do login, pela própria rota protegida.
  useEffect(() => {
    let alive = true;
    void import("@/estudo/plano-pcac.html?raw").then((mod) => {
      if (alive) setHtml(mod.default);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Tema do site (classe "dark" em <html>) repassado ao plano.
  const sendTheme = useCallback(() => {
    frame.current?.contentWindow?.postMessage(
      { ncDark: document.documentElement.classList.contains("dark") },
      "*",
    );
  }, []);
  useEffect(() => {
    const observer = new MutationObserver(sendTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [sendTheme]);

  return (
    <div className="w-full">
      <StudyHubNav />
      {html ? (
        <iframe
          ref={frame}
          title="Plano de estudo PC-AC"
          srcDoc={html}
          onLoad={(event) => {
            try {
              const inner = event.currentTarget.contentWindow;
              for (const name of ["mousedown", "keydown", "scroll", "touchstart", "click"]) {
                inner?.addEventListener(name, () => markActive(), { passive: true, capture: true });
              }
            } catch {
              /* iframe inacessível */
            }
            sendTheme();
          }}
          className="block w-full border-0"
          style={{ height: "calc(100dvh - 140px)", minHeight: 520 }}
        />
      ) : (
        <p className="p-6 text-sm text-muted-foreground" role="status">
          Carregando o plano de estudo…
        </p>
      )}
    </div>
  );
}
