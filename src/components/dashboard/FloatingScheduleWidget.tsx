import * as React from "react";
import { Link } from "@tanstack/react-router";
import { CalendarClock, ChevronDown, Clock3, Coffee, GripHorizontal, ShieldHalf } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useFloatingSchedule } from "@/hooks/useFloatingSchedule";
import { usePcAcFloatingSchedule } from "@/hooks/usePcAcFloatingSchedule";
import { PCAC_ACTIVITY_LABEL } from "@/lib/pcAcreMasterPlan";
import "@/styles/floating-schedule-widget.css";

const two = (n: number) => String(n).padStart(2, "0");
const fmtRemaining = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}h${min % 60 ? two(min % 60) : ""}` : `${min} min`);

/** sessionStorage (não localStorage): a posição/estado do widget vale só para a sessão de
 * login atual. `setStorageOwner` (userStorage.ts) limpa essas chaves sempre que a conta muda
 * ou o aluno sai, para o widget voltar ao padrão no próximo login. */
const STORAGE_PREFIX = "norte:floating-schedule:v2:";

interface StoredState { minimized: boolean; x: number; y: number }

function readStored(userId: string): StoredState {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + userId);
    if (!raw) return { minimized: false, x: 0, y: 0 };
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      minimized: !!parsed.minimized,
      x: Number.isFinite(parsed.x) ? Number(parsed.x) : 0,
      y: Number.isFinite(parsed.y) ? Number(parsed.y) : 0,
    };
  } catch {
    return { minimized: false, x: 0, y: 0 };
  }
}

function writeStored(userId: string, state: StoredState) {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + userId, JSON.stringify(state));
  } catch {
    /* preferência opcional */
  }
}

type NormalizedState = "estudando" | "intervalo" | "antes" | "concluido";

interface NormalizedSummary {
  icon: React.ReactNode;
  state: NormalizedState;
  sourceLabel: string;
  title: string;
  detail: string | null | undefined;
  chip: string | null;
  progress: number | null;
  next: string | null;
  footerHref: string;
  footerSearch: Record<string, string>;
  footerLabel: string;
}

/** Combina os dois motores de cronograma (genérico por edital e PC-AC por cargo) num único
 * resumo "de agora": prioriza quem está com estudo em andamento neste minuto; sem nenhum dos
 * dois em andamento, mostra quem tem o próximo bloco de estudo mais próximo. Os dois planos são
 * independentes (fontes de dados e motores distintos — ver pcAcreMasterPlan.ts), então o widget
 * só decide qual exibir, sem misturar os dados de um dentro do outro. */
function pickSummary(
  generic: ReturnType<typeof useFloatingSchedule>,
  pcac: ReturnType<typeof usePcAcFloatingSchedule>,
): NormalizedSummary | null {
  const g = generic.ready && generic.status && generic.status.state !== "vazio" ? generic.status : null;
  const p = pcac.ready && pcac.status && pcac.status.state !== "vazio" ? pcac.status : null;
  if (!g && !p) return null;

  const genericNextMin = g
    ? g.state === "estudando" || g.state === "intervalo"
      ? g.next?.startMin ?? null
      : g.state === "antes"
        ? g.next.startMin
        : null
    : null;
  const pcacNextMin = p
    ? p.state === "estudando" || p.state === "pausa"
      ? p.next?.startMin ?? null
      : p.state === "antes"
        ? p.next.startMin
        : null
    : null;

  const gActive = g?.state === "estudando";
  const pActive = p?.state === "estudando";
  const useGeneric = gActive || (!pActive && (!p || genericNextMin === null ? !!g : pcacNextMin === null || (genericNextMin !== null && genericNextMin <= pcacNextMin)));

  if (g && (useGeneric || !p)) {
    switch (g.state) {
      case "estudando": {
        const total = g.block.endMin - g.block.startMin;
        const elapsed = Math.min(total, Math.max(0, total - g.remainingMin));
        return {
          icon: <Clock3 aria-hidden />,
          state: "estudando",
          sourceLabel: "Cronograma do edital",
          title: g.block.nome ?? "Estudo",
          detail: g.block.topic,
          chip: `faltam ${fmtRemaining(g.remainingMin)}`,
          progress: total > 0 ? elapsed / total : 0,
          next: g.next ? `Depois: ${g.next.nome} às ${g.next.start}` : null,
          footerHref: "/dashboard/cronograma",
          footerSearch: { plano: generic.plan?.id ?? "", painel: "1" },
          footerLabel: "Ver cronograma completo",
        };
      }
      case "intervalo":
        return {
          icon: <Coffee aria-hidden />,
          state: "intervalo",
          sourceLabel: "Cronograma do edital",
          title: "Fora do horário de estudo",
          detail: null,
          chip: g.next ? `volta em ${fmtRemaining(g.remainingMin)}` : null,
          progress: null,
          next: g.next ? `Próximo: ${g.next.nome} às ${g.next.start}` : null,
          footerHref: "/dashboard/cronograma",
          footerSearch: { plano: generic.plan?.id ?? "", painel: "1" },
          footerLabel: "Ver cronograma completo",
        };
      case "antes":
        return {
          icon: <Coffee aria-hidden />,
          state: "antes",
          sourceLabel: "Cronograma do edital",
          title: `Seu estudo começa às ${g.next.start}`,
          detail: g.next.nome,
          chip: null,
          progress: null,
          next: null,
          footerHref: "/dashboard/cronograma",
          footerSearch: { plano: generic.plan?.id ?? "", painel: "1" },
          footerLabel: "Ver cronograma completo",
        };
      default:
        return {
          icon: <CalendarClock aria-hidden />,
          state: "concluido",
          sourceLabel: "Cronograma do edital",
          title: "Cronograma de hoje concluído",
          detail: "Bom descanso. Volte no próximo dia programado.",
          chip: null,
          progress: null,
          next: null,
          footerHref: "/dashboard/cronograma",
          footerSearch: { plano: generic.plan?.id ?? "", painel: "1" },
          footerLabel: "Ver cronograma completo",
        };
    }
  }

  if (p && pcac.cargo) {
    const cargoId = pcac.cargo.id;
    const cargoLabel = `PC-AC · ${pcac.cargo.label}`;
    const footer = { footerHref: "/dashboard/pc-acre-edital", footerSearch: { cargo: cargoId }, footerLabel: "Ver cronograma do cargo" };
    switch (p.state) {
      case "estudando": {
        const total = p.current.endMin - p.current.startMin;
        const elapsed = Math.min(total, Math.max(0, total - p.remainingMin));
        const activity = p.current.activity;
        return {
          icon: <Clock3 aria-hidden />,
          state: "estudando",
          sourceLabel: cargoLabel,
          title: activity.subject ?? PCAC_ACTIVITY_LABEL[activity.type],
          detail: activity.topic ?? PCAC_ACTIVITY_LABEL[activity.type],
          chip: `faltam ${fmtRemaining(p.remainingMin)}`,
          progress: total > 0 ? elapsed / total : 0,
          next: p.next ? `Depois: ${p.next.activity.subject ?? PCAC_ACTIVITY_LABEL[p.next.activity.type]} às ${p.next.activity.start}` : null,
          ...footer,
        };
      }
      case "pausa": {
        const activity = p.current.activity;
        return {
          icon: <Coffee aria-hidden />,
          state: "intervalo",
          sourceLabel: cargoLabel,
          title: activity.subject ?? PCAC_ACTIVITY_LABEL[activity.type],
          detail: null,
          chip: p.next ? `volta em ${fmtRemaining(p.remainingMin)}` : null,
          progress: null,
          next: p.next ? `Próximo: ${p.next.activity.subject ?? PCAC_ACTIVITY_LABEL[p.next.activity.type]} às ${p.next.activity.start}` : null,
          ...footer,
        };
      }
      case "antes":
        return {
          icon: <Coffee aria-hidden />,
          state: "antes",
          sourceLabel: cargoLabel,
          title: `Seu estudo começa às ${p.next.activity.start}`,
          detail: p.next.activity.subject ?? PCAC_ACTIVITY_LABEL[p.next.activity.type],
          chip: null,
          progress: null,
          next: null,
          ...footer,
        };
      default:
        return {
          icon: <ShieldHalf aria-hidden />,
          state: "concluido",
          sourceLabel: cargoLabel,
          title: "Cronograma de hoje concluído",
          detail: "Bom descanso. Volte no próximo dia programado.",
          chip: null,
          progress: null,
          next: null,
          ...footer,
        };
    }
  }
  return null;
}

/**
 * Widget flutuante do cronograma: mostra o bloco de estudo de agora (ou o intervalo/próximo
 * horário) sem o aluno precisar abrir e fechar a página do cronograma. Segue tanto o
 * cronograma genérico por edital quanto o plano do PC-AC por cargo (o que estiver com estudo
 * em andamento agora, ou o mais próximo). Recolhível, arrastável livremente pela tela e com
 * posição/estado lembrados só durante a sessão de login (sessionStorage, limpo ao sair — ver
 * userStorage.ts). Escondido em telas de tela cheia (simulado, leitura) para não distrair.
 */
export function FloatingScheduleWidget({ hidden }: { hidden?: boolean }) {
  const { user } = useAuthStatus();
  const userId = user?.id;
  const generic = useFloatingSchedule(userId);
  const pcac = usePcAcFloatingSchedule(userId);

  const [stored, setStored] = React.useState<StoredState>({ minimized: false, x: 0, y: 0 });
  React.useEffect(() => {
    if (userId) setStored(readStored(userId));
  }, [userId]);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const dragState = React.useRef<{ startX: number; startY: number; baseX: number; baseY: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = React.useState(false);

  const clamp = React.useCallback((x: number, y: number) => {
    const el = rootRef.current;
    const margin = 8;
    if (!el) return { x, y };
    const rect = el.getBoundingClientRect();
    const maxX = margin;
    const minX = -(window.innerWidth - rect.width - margin);
    const maxY = -margin;
    const minY = -(window.innerHeight - rect.height - margin);
    return { x: Math.min(maxX, Math.max(minX, x)), y: Math.min(maxY, Math.max(minY, y)) };
  }, []);

  const persist = React.useCallback(
    (next: StoredState) => {
      setStored(next);
      if (userId) writeStored(userId, next);
    },
    [userId],
  );

  // Dispositivo adaptativo: ao girar a tela ou redimensionar a janela, reencaixa a posição
  // salva dentro dos novos limites em vez de deixar o widget sair da área visível.
  React.useEffect(() => {
    const onResize = () => {
      setStored((prev) => {
        const next = { ...prev, ...clamp(prev.x, prev.y) };
        if (userId && (next.x !== prev.x || next.y !== prev.y)) writeStored(userId, next);
        return next;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clamp, userId]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragState.current = { startX: e.clientX, startY: e.clientY, baseX: stored.x, baseY: stored.y, moved: false };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragState.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true;
    const next = clamp(drag.baseX + dx, drag.baseY + dy);
    setStored((prev) => ({ ...prev, ...next }));
  };
  const onPointerUp = () => {
    const drag = dragState.current;
    dragState.current = null;
    setDragging(false);
    if (drag) persist({ ...stored });
  };

  const toggleMinimized = () => persist({ ...stored, minimized: !stored.minimized });

  const summary = React.useMemo(() => pickSummary(generic, pcac), [generic, pcac]);

  if (!userId || hidden || !summary) return null;

  const style: React.CSSProperties = { transform: `translate(${stored.x}px, ${stored.y}px)` };

  return (
    <div
      ref={rootRef}
      className="floating-schedule"
      data-minimized={stored.minimized}
      data-state={summary.state}
      data-dragging={dragging}
      style={style}
    >
      {stored.minimized ? (
        <button
          type="button"
          className="floating-schedule__chip"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onClick={() => {
            if (dragState.current?.moved) return;
            toggleMinimized();
          }}
          aria-label="Abrir o cronograma de agora"
        >
          {summary.icon}
          <span className="floating-schedule__chip-text">{summary.chip ?? summary.title}</span>
        </button>
      ) : (
        <section className="floating-schedule__card" role="status" aria-label="Cronograma de agora">
          <header
            className="floating-schedule__head"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
          >
            <GripHorizontal className="floating-schedule__grip" aria-hidden />
            <span className="floating-schedule__head-label">{summary.sourceLabel}</span>
            <button type="button" className="floating-schedule__iconbtn" onClick={toggleMinimized} aria-label="Recolher">
              <ChevronDown aria-hidden />
            </button>
          </header>
          <div className="floating-schedule__body">
            {summary.progress !== null && (
              <div
                className="floating-schedule__ring"
                style={{ "--fsw-progress": String(Math.max(0, Math.min(1, summary.progress))) } as React.CSSProperties}
                aria-hidden
              >
                {summary.icon}
              </div>
            )}
            <div className="floating-schedule__text">
              <p className="floating-schedule__title">{summary.title}</p>
              {summary.detail && <p className="floating-schedule__detail">{summary.detail}</p>}
              {summary.chip && <p className="floating-schedule__chip-inline">{summary.chip}</p>}
              {summary.next && <p className="floating-schedule__next">{summary.next}</p>}
            </div>
          </div>
          <footer className="floating-schedule__foot">
            <Link to={summary.footerHref} search={summary.footerSearch}>
              {summary.footerLabel}
            </Link>
          </footer>
        </section>
      )}
    </div>
  );
}
