import { markActive } from "@/lib/activity";
import { useIframeNav } from "@/lib/useIframeNav";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { examDaysLeft } from "@/lib/examClock";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import questoesPdf from "@/estudo/pdf/Estatistica_PC-AC_Questoes_Franc_DNis_Norte_Concursos.pdf?url";
import gabaritoPdf from "@/estudo/pdf/Estatistica_PC-AC_Gabarito_Franc_DNis_Norte_Concursos.pdf?url";
import { useQueryClient } from "@tanstack/react-query";
import { areaStateBootScript, flushAreaState, loadAreaState, queueAreaState, type AreaState } from "@/lib/pcAcAreaState";
import { supabase } from "@/integrations/supabase/client";
import { MOBILE_APP_QUERY } from "@/lib/appScroll";
import { withInitialTheme } from "@/lib/guideEdital";
import { loadPcAcTodayPlan, type PcAcTodayItem } from "@/lib/pcAcreTodayPlan";
import {
  PC_AC_STUDY_SAVED_EVENT,
  enqueueStudyAnswer,
  fetchAnsweredAreaQuestions,
  fetchAnsweredStudyResponses,
  flushStudyAnswers,
  pendingStudyCount,
  parseStudyMessage,
  recordStudySkip,
} from "@/lib/pcAcStudyBridge";

export const Route = createFileRoute("/dashboard/estudo-pc-acre")({
  component: EstudoPcAcre,
  validateSearch: (search: Record<string, unknown>) => {
    const value = search["area"];
    const topic = search["topic"];
    return {
      area: typeof value === "string" && /^[a-z0-9_-]{1,40}$/i.test(value) ? value : undefined,
      topic:
        typeof topic === "string" && /^[a-z0-9_-]{1,60}$/i.test(topic) ? topic : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Estudo PC-AC | Norte Concursos" },
      {
        name: "description",
        content:
          "Área de estudo da Polícia Civil do Acre 2026: questões, teoria, cronograma e treino no estilo IDECAN.",
      },
      { property: "og:title", content: "Estudo PC-AC | Norte Concursos" },
      {
        property: "og:description",
        content: "Questões, teoria e acompanhamento da preparação para a Polícia Civil do Acre.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function EstudoPcAcre() {
  const { area, topic } = Route.useSearch();
  const [html, setHtml] = useState<string | null>(null);
  const [frameReady, setFrameReady] = useState(false);
  // "Hoje" do plano da conta; undefined = ainda carregando, null = sem plano.
  const [todayPlan, setTodayPlan] = useState<PcAcTodayItem[] | null | undefined>(undefined);
  // Estado pessoal da área (estudados, cronograma, marcações) vindo do banco; undefined = carregando.
  const [areaState, setAreaState] = useState<AreaState | null | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    void flushAreaState().then(() => loadAreaState()).then((v) => {
      if (alive) setAreaState(v);
    });
    const onHide = () => void flushAreaState();
    window.addEventListener("pagehide", onHide);
    return () => {
      alive = false;
      window.removeEventListener("pagehide", onHide);
    };
  }, []);
  useEffect(() => {
    let alive = true;
    void loadPcAcTodayPlan().then((v) => {
      if (alive) setTodayPlan(v);
    });
    return () => {
      alive = false;
    };
  }, []);
  // O quadro só aparece quando termina de carregar (onLoad); o prazo longo é apenas rede de segurança, para não mostrar a página pela metade.
  useEffect(() => {
    if (!html) return;
    const t = window.setTimeout(() => setFrameReady(true), 9000);
    return () => window.clearTimeout(t);
  }, [html]);

  // O HTML da área sai de public/ e entra só depois do login, pela própria rota protegida.
  useEffect(() => {
    let alive = true;
    void import("@/estudo/estudo-pc-acre.html?raw").then((mod) => {
      if (alive) setHtml(mod.default);
    });
    return () => {
      alive = false;
    };
  }, []);

  const srcDoc = useMemo(() => {
    if (!html || todayPlan === undefined || areaState === undefined) return null;
    const data = JSON.stringify({
      today: todayPlan,
      area: area ?? null,
      topic: topic ?? null,
      // Data/contagem canônicas (mesma fonte do painel): o quadro não deve
      // recalcular com outra regra nem usar a data antiga da prova.
      examDate: PCAC_EXAM_DATE,
      examDaysLeft: examDaysLeft(PCAC_EXAM_DATE),
      pdf: { questoes: questoesPdf, gabarito: gabaritoPdf },
    });
    return withInitialTheme(
      html.replace(
        "<head>",
        `<head>${areaStateBootScript(areaState)}<script>window.__PC__=${data.replace(/</g, "\\u003c")};</script>`,
      ),
    );
  }, [html, area, topic, todayPlan, areaState]);

  // Tema do site (classe "dark" em <html>): enviado ao iframe ao carregar e a cada troca na barra.
  const frame = useRef<HTMLIFrameElement>(null);
  useIframeNav(frame);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  // Respostas que o banco já tem (treinador, outro aparelho ou esta área) valem aqui: uma tentativa por questão.
  const postStatus = useCallback(() => {
    frame.current?.contentWindow?.postMessage(
      { ncPending: pendingStudyCount() },
      window.location.origin,
    );
  }, []);
  const syncAnswered = useCallback(async () => {
    const [rows, keyRows] = await Promise.all([fetchAnsweredAreaQuestions(), fetchAnsweredStudyResponses()]);
    // Só avisa a área quando a leitura do catálogo deu certo; a das respostas próprias da área é complementar.
    if (rows)
      frame.current?.contentWindow?.postMessage(
        { ncAnswered: rows, ncAnsweredKeys: keyRows ?? [] },
        window.location.origin,
      );
  }, []);
  useEffect(() => {
    const onSaved = () => {
      // O desempenho geral (painel, métricas do dia, histórico) passa a enxergar a resposta na hora.
      void queryClient.invalidateQueries({
        predicate: (q) => {
          const k = String(q.queryKey[0] ?? "");
          return (
            k === "student-home" ||
            k === "question-locked-answers" ||
            /performance|training|rank|activity|answers/i.test(k)
          );
        },
      });
      void syncAnswered();
      postStatus();
    };
    window.addEventListener(PC_AC_STUDY_SAVED_EVENT, onSaved);
    return () => window.removeEventListener(PC_AC_STUDY_SAVED_EVENT, onSaved);
  }, [queryClient, syncAnswered, postStatus]);
  useEffect(() => {
    // Reenvia respostas guardadas (rede instável, aba voltando ao foco) para os pontos entrarem logo no ranking.
    const retry = () => {
      if (pendingStudyCount() > 0) void flushStudyAnswers().finally(postStatus);
    };
    const id = window.setInterval(retry, 10_000);
    window.addEventListener("online", retry);
    document.addEventListener("visibilitychange", retry);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("online", retry);
      document.removeEventListener("visibilitychange", retry);
    };
  }, [postStatus]);
  const [frameH, setFrameH] = useState<number | null>(null);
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
      const visibleHeight = (selector: string) => {
        const node = document.querySelector<HTMLElement>(selector);
        return node && getComputedStyle(node).display !== "none"
          ? node.getBoundingClientRect().height
          : 0;
      };
      // O quadro termina exatamente onde a janela visível termina. Assim não sobra a
      // antiga margem inferior do painel nem uma segunda página para rolar.
      const viewport = window.visualViewport;
      const viewportHeight = viewport?.height ?? window.innerHeight;
      const viewportTop = viewport?.offsetTop ?? 0;
      const bottomNavH = window.matchMedia(MOBILE_APP_QUERY).matches
        ? visibleHeight(".app-bottom-nav")
        : 0;
      const available = viewportHeight + viewportTop - el.getBoundingClientRect().top
        - visibleHeight(".dev-strip") - bottomNavH - 1;
      setFrameH(Math.max(280, Math.floor(available)));
    };
    fit();
    const timers = [100, 300, 700].map((t) => window.setTimeout(fit, t));
    const box = document.getElementById("dashboard-content");
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    if (box) ro?.observe(box);
    window.addEventListener("resize", fit);
    document.addEventListener("fullscreenchange", fit);
    document.addEventListener("norte:workspace-state", fit);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      ro?.disconnect();
      window.removeEventListener("resize", fit);
      document.removeEventListener("fullscreenchange", fit);
      document.removeEventListener("norte:workspace-state", fit);
    };
  }, [srcDoc]);
  const sendTheme = useCallback(() => {
    frame.current?.contentWindow?.postMessage(
      { ncDark: document.documentElement.classList.contains("dark") },
      window.location.origin,
    );
  }, []);
  useEffect(() => {
    const observer = new MutationObserver(sendTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [sendTheme]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const codeReq = (event.data as { ncCodeReq?: unknown } | null)?.ncCodeReq;
      if (typeof codeReq === "string" && /^[0-9a-f-]{36}$/i.test(codeReq)) {
        const uid = codeReq.toLowerCase();
        void queryClient
          .fetchQuery({
            queryKey: ["question-short-code", "board_exam_questions", uid],
            staleTime: Infinity,
            queryFn: async () => {
              const { data } = await supabase.rpc("get_question_short_code" as never, { p_table: "board_exam_questions", p_id: uid } as never);
              return typeof data === "string" ? data : null;
            },
          })
          .then((code) => {
            if (code) frame.current?.contentWindow?.postMessage({ ncCode: { uid, code } }, window.location.origin);
          })
          .catch(() => {});
        return;
      }
      const nav = (event.data as { ncNav?: unknown } | null)?.ncNav;
      if (nav === "back") {
        if (window.history.length > 1) window.history.back();
        else void navigate({ to: "/dashboard" });
        return;
      }
      if (
        nav === "/dashboard/study-room" ||
        nav === "/dashboard/plano-estudo-pcac" ||
        nav === "/dashboard/estudo-pc-acre" ||
        nav === "/dashboard/pc-acre-edital" ||
        nav === "/dashboard/material"
      ) {
        void navigate({ to: nav });
        return;
      }
      if (queueAreaState(event.data)) return;
      if ((event.data as { type?: unknown } | null)?.type === "pcac-skip") {
        void recordStudySkip(event.data);
        return;
      }
      const row = parseStudyMessage(event.data);
      if (!row) return;
      markActive(true);
      enqueueStudyAnswer(row);
      postStatus();
      void flushStudyAnswers().finally(postStatus);
    };
    window.addEventListener("message", onMessage);
    void flushStudyAnswers();
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="w-full">
      <style>{`
        html[data-study-area] body .app-shell[data-area] #dashboard-content.app-content {
          padding: 0 !important;
          margin: 0 !important;
          width: 100% !important;
          max-width: none !important;
          overflow: hidden !important;
        }
        html[data-study-area] body .app-shell[data-area] #dashboard-content > .app-content__inner,
        html[data-study-area] body .app-shell[data-area] #dashboard-content > .app-content__inner > * {
          padding: 0 !important;
          margin: 0 !important;
          width: 100% !important;
          max-width: none !important;
          min-height: 0 !important;
        }
        html[data-study-area] body .app-shell[data-area],
        html[data-study-area] body .app-shell[data-area] .app-main,
        html[data-study-area] body .app-shell[data-area] #dashboard-content,
        html[data-study-area] body .app-shell[data-area] #dashboard-content > .app-content__inner {
          min-width: 0 !important;
          max-width: 100vw !important;
          box-sizing: border-box !important;
        }
        html[data-study-area] body .app-shell[data-area]:not(#_):not(#_):not(#_):not(#_):not(#_) #dashboard-content { padding-right: 0 !important; }
        html[data-study-area] body .app-shell[data-area] #dashboard-content iframe { width: 100% !important; max-width: 100% !important; }
        html[data-study-area] .app-footer,
        html[data-study-area] #dashboard-content .idx-tabs-slot { display: none !important; }
        @media (min-width: 768px) {
          html[data-study-area], html[data-study-area] body { overflow: hidden !important; height: 100dvh; }
        }
      `}</style>
      {srcDoc ? (
        <iframe
          ref={frame}
          title="Estudo PC-AC 2026"
          srcDoc={srcDoc}
          onLoad={(event) => {
            setFrameReady(true);
            // Eventos dentro do iframe não chegam à janela principal: repassa ao detector de atividade
            // para o relógio de estudo não pausar enquanto o aluno usa a área de estudo.
            try {
              const inner = event.currentTarget.contentWindow;
              for (const name of ["mousemove", "mousedown", "keydown", "scroll", "wheel", "touchstart", "pointerdown", "click"]) {
                inner?.addEventListener(name, () => markActive(), { passive: true, capture: true });
              }
            } catch {
              /* iframe inacessível: mantém o comportamento anterior */
            }
            window.dispatchEvent(new Event("resize"));
            sendTheme();
            void flushStudyAnswers().finally(() => {
              void syncAnswered();
              postStatus();
            });
          }}
          allow="clipboard-write; web-share"
          allowFullScreen
          className="block min-h-0 w-full border-0"
          style={{ height: frameH ?? "calc(100dvh - 140px)", opacity: frameReady ? 1 : 0, transition: "opacity 160ms ease-out", background: "transparent" }}
        />
      ) : (
        // Sem blocos cinzas piscando: só reserva a altura (a classe evita a pílula global de carregamento, que virava uma barra alta com círculo girando).
        <div className="study-boot" role="status" aria-label="Carregando a área de estudo" style={{ height: frameH ?? "calc(100dvh - 140px)" }} />
      )}
    </div>
  );
}
