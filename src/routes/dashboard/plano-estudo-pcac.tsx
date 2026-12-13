import { useCallback, useEffect, useRef, useState } from "react";
import { useIframeNav } from "@/lib/useIframeNav";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { markActive } from "@/lib/activity";
import { MOBILE_APP_QUERY } from "@/lib/appScroll";
import { fetchAnsweredAreaQuestions, PC_AC_STUDY_SAVED_EVENT } from "@/lib/pcAcStudyBridge";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { examDaysLeft } from "@/lib/examClock";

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
  const [rawHtml, setRawHtml] = useState<string | null>(null);
  // Data/contagem canônicas (mesma fonte do painel e do cronograma): o plano
  // não deve exibir a data antiga (24/01) nem outra contagem de dias.
  const html = rawHtml
    ? rawHtml.replace(
        "<head>",
        `<head><script>window.__PC__=${JSON.stringify({
          examDate: PCAC_EXAM_DATE,
          examDaysLeft: examDaysLeft(PCAC_EXAM_DATE),
        }).replace(/</g, "\\u003c")};</script>`,
      )
    : null;
  const frame = useRef<HTMLIFrameElement>(null);
  useIframeNav(frame);
  const navigate = useNavigate();
  const [frameH, setFrameH] = useState<number | null>(null);

  // Comporta-se como aplicativo: o quadro ocupa a janela visível e só o conteúdo rola.
  useEffect(() => {
    document.documentElement.dataset["studyArea"] = "true";
    return () => {
      delete document.documentElement.dataset["studyArea"];
    };
  }, []);
  useEffect(() => {
    const fit = () => {
      const el = frame.current;
      if (!el) return;
      const visible = (selector: string) => {
        const node = document.querySelector<HTMLElement>(selector);
        return node && getComputedStyle(node).display !== "none"
          ? node.getBoundingClientRect().height
          : 0;
      };
      const vv = window.visualViewport;
      const bottomNav = window.matchMedia(MOBILE_APP_QUERY).matches ? visible(".app-bottom-nav") : 0;
      const available =
        (vv?.height ?? window.innerHeight) + (vv?.offsetTop ?? 0) -
        el.getBoundingClientRect().top - visible(".dev-strip") - bottomNav - 1;
      setFrameH(Math.max(280, Math.floor(available)));
    };
    fit();
    const timers = [100, 300, 700].map((t) => window.setTimeout(fit, t));
    const box = document.getElementById("dashboard-content");
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    if (box) ro?.observe(box);
    window.addEventListener("resize", fit);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      ro?.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [html]);

  // Respostas registradas no banco (treinador, outros aparelhos, área de estudo) entram no plano sem precisar abrir a área de estudo.
  const syncAnswered = useCallback(async () => {
    const rows = await fetchAnsweredAreaQuestions();
    if (rows) frame.current?.contentWindow?.postMessage({ ncAnswered: rows }, window.location.origin);
  }, []);
  useEffect(() => {
    if (!html) return;
    const t = window.setTimeout(() => void syncAnswered(), 600);
    const onVisible = () => {
      if (!document.hidden) void syncAnswered();
    };
    window.addEventListener(PC_AC_STUDY_SAVED_EVENT, syncAnswered);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(PC_AC_STUDY_SAVED_EVENT, syncAnswered);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [html, syncAnswered]);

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
      if (alive) setRawHtml(mod.default);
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
      <style>{`html[data-study-area] .app-footer{display:none!important}html[data-study-area] #dashboard-content,html[data-study-area] .app-content__inner{padding:0!important;margin:0!important;max-width:none!important;min-height:0!important;overflow:hidden!important}@media (min-width:768px){html[data-study-area],html[data-study-area] body{overflow:hidden!important;height:100dvh}}`}</style>
      {html ? (
        <iframe
          ref={frame}
          title="Plano de estudo PC-AC"
          srcDoc={html}
          onLoad={(event) => {
            try {
              const inner = event.currentTarget.contentWindow;
              inner?.addEventListener("keydown", (e: KeyboardEvent) => {
                const t = e.target as HTMLElement | null;
                if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
                window.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, shiftKey: e.shiftKey, bubbles: true, cancelable: true }));
              });
              for (const name of ["mousedown", "keydown", "scroll", "touchstart", "click"]) {
                inner?.addEventListener(name, () => markActive(), { passive: true, capture: true });
              }
            } catch {
              /* iframe inacessível */
            }
            sendTheme();
            void syncAnswered();
          }}
          className="block w-full border-0"
          style={{ height: frameH ?? "calc(100dvh - 140px)" }}
        />
      ) : (
        <p className="p-6 text-sm text-muted-foreground" role="status">
          Carregando o plano de estudo…
        </p>
      )}
    </div>
  );
}
