import { useCallback, useEffect, useRef, useState } from "react";
import { useIframeNav } from "@/lib/useIframeNav";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { markActive } from "@/lib/activity";
import { withEditalChecklist } from "@/lib/guideEdital";
import { useAuthStatus } from "@/hooks/useDashboard";
import { MOBILE_APP_QUERY } from "@/lib/appScroll";

export const Route = createFileRoute("/dashboard/penal-pcac")({
  component: PenalPcac,
  head: () => ({
    meta: [
      { title: "Direito Penal e Processual Penal PC-AC · Guia interativo | Norte Concursos" },
      {
        name: "description",
        content:
          "Noções de Direito Penal e Processual Penal do edital PC-AC 2026: inquérito, prisões, prova, teoria do crime, crimes em espécie, tortura e abuso de autoridade, com laboratórios interativos.",
      },
    ],
  }),
});

function PenalPcac() {
  const [html, setHtml] = useState<string | null>(null);
  const { user } = useAuthStatus();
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
    void import("@/estudo/penal-pcac.html?raw").then((mod) => {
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
      <style>{`html[data-study-area] .app-footer{display:none!important}html[data-study-area] #dashboard-content,html[data-study-area] .app-content__inner{padding:0!important;margin:0!important;max-width:none!important;min-height:0!important;overflow:hidden!important}@media (min-width:768px){html[data-study-area],html[data-study-area] body{overflow:hidden!important;height:100dvh}}`}</style>
      {html ? (
        <iframe
          ref={frame}
          title="Direito Penal e Processual Penal PC-AC · Guia interativo"
          srcDoc={withEditalChecklist(html, user?.id, "nocoes-penal-processual")}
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
          }}
          className="block w-full border-0"
          style={{ height: frameH ?? "calc(100dvh - 140px)" }}
        />
      ) : (
        <p className="p-6 text-sm text-muted-foreground" role="status">
          Carregando…
        </p>
      )}
    </div>
  );
}
