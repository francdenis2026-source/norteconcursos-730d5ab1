import * as React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { CalendarClock, CalendarPlus, ChevronDown, Clock3, Coffee, GripHorizontal, ShieldHalf } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useFloatingSchedule } from "@/hooks/useFloatingSchedule";
import { useFloatingPlanoEstudoPcAc } from "@/hooks/useFloatingPlanoEstudoPcAc";
import { areaDoBloco } from "@/lib/floatingPlanoEstudoPcAc";
import { ROTULO_TIPO, destinoDoBloco, tipoDoBloco } from "@/lib/planoBloco";
import { plannedPractice } from "@/lib/plannedStudy";
import "@/styles/floating-schedule-widget.css";

const two = (n: number) => String(n).padStart(2, "0");
const fmtRemaining = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}h${min % 60 ? two(min % 60) : ""}` : `${min} min`);
const WEEKDAY_NAMES = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const fmtClock = (min: number) => {
  const m = ((min % 1440) + 1440) % 1440;
  return `${two(Math.floor(m / 60))}:${two(m % 60)}`;
};

/** sessionStorage (não localStorage): a posição/estado do widget vale só para a sessão de
 * login atual. `setStorageOwner` (userStorage.ts) limpa essas chaves sempre que a conta muda
 * ou o aluno sai, para o widget voltar ao padrão no próximo login. */
const STORAGE_PREFIX = "norte:floating-schedule:v3:";

interface StoredState { minimized: boolean; x: number; y: number }

/** Primeiro carregamento da sessão (sem estado salvo ainda): começa recolhido (só o selo), porque
 * o cartão expandido fica por cima de atalhos reais da tela (ex.: "Ranking" em /dashboard) antes
 * de o aluno sequer tocar nele. Uma vez que ele expande ou recolhe manualmente, essa escolha é
 * respeitada pelo resto da sessão de login. */
const DEFAULT_STATE: StoredState = { minimized: true, x: 0, y: 0 };

/** Recolhido e nunca arrastado: mora na faixa do rodapé, então não há posição para reencaixar. */
const isDocked = (s: StoredState) => s.minimized && s.x === 0 && s.y === 0;

function readStored(userId: string): StoredState {
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + userId);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      minimized: !!parsed.minimized,
      x: Number.isFinite(parsed.x) ? Number(parsed.x) : 0,
      y: Number.isFinite(parsed.y) ? Number(parsed.y) : 0,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeStored(userId: string, state: StoredState) {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + userId, JSON.stringify(state));
  } catch {
    /* preferência opcional */
  }
}

type NormalizedState = "estudando" | "intervalo" | "antes" | "concluido" | "descanso" | "indisponivel";

interface NormalizedSummary {
  icon: React.ReactNode;
  state: NormalizedState;
  sourceLabel: string;
  title: string;
  detail: string | null | undefined;
  chip: string | null;
  /** Legenda curta só do selo recolhido, quando o `chip` do cartão não cabe ou seria repetido. */
  caption?: string;
  progress: number | null;
  next: string | null;
  footerHref: string;
  footerSearch: Record<string, string>;
  footerLabel: string;
  /** Atalho direto pra tarefa programada agora (ou a próxima, antes de começar): clicar no corpo
   * do widget leva direto pra ela, sem passar pela tela do cronograma. Sem tarefa acionável
   * (intervalo, concluído, sem plano), fica null e só o rodapé ("Ver cronograma") é clicável. */
  taskHref: string | null;
  taskSearch: Record<string, string> | undefined;
}

/** Combina os dois motores de cronograma num único resumo "de agora". O cronograma genérico
 * (cronograma_plans) tem prioridade quando o aluno tem um: ele só existe se o aluno explicitamente
 * criou um plano em /dashboard/cronograma (nome, disciplinas, data da prova). Sem ele, o widget
 * segue o Plano de estudo PC-AC (/dashboard/plano-estudo-pcac) — hoje a tela canônica do cronograma
 * PC-AC (cronograma.tsx já redireciona pra lá quando não há plano genérico) e o "plano que o usuário
 * personalizou" de fato (início + preferência de horário que ele mesmo ajustou nela), ao contrário do
 * gerador antigo pcAcreMasterPlan.ts/user_study_plan_configs, que salvava sozinho (autosave) ao só
 * abrir a tela de um cargo, sem o aluno escolher nada — por isso não é mais usado aqui. */
function pickSummary(
  generic: ReturnType<typeof useFloatingSchedule>,
  plano: ReturnType<typeof useFloatingPlanoEstudoPcAc>,
): NormalizedSummary | null {
  const g = generic.ready && generic.status && generic.status.state !== "vazio" ? generic.status : null;
  const p = !g && plano.ready && plano.status && plano.status.state !== "vazio" ? plano.status : null;
  // Sem nenhum cronograma ativo agora: em vez de o widget simplesmente sumir sem explicação
  // (o que parecia "o widget não aparece" quando, na real, não havia nada programado pra agora
  // nesse dispositivo/conta), mostra um aviso com link pra configurar. Só decide isso quando o
  // Plano PC-AC já terminou de calcular (plano.status !== null) — enquanto os dados ainda
  // carregam, melhor não mostrar nada a mostrar um aviso que pode piscar e sumir.
  if (!g && !p) {
    // Dia sem estudo marcado, mas o aluno TEM cronograma: diz que hoje é descanso e quando volta,
    // em vez de pedir para configurar algo que já existe.
    if (generic.ready && generic.status?.state === "vazio" && generic.rest) {
      const { offset, weekday, start, nome } = generic.rest;
      return {
        icon: <Coffee aria-hidden />,
        state: "descanso",
        sourceLabel: "Cronograma do edital",
        title: "Hoje é dia de descanso",
        detail: `Próximo estudo: ${offset === 1 ? "amanhã" : WEEKDAY_NAMES[weekday]}, ${start}`,
        chip: null,
        caption: "descanso",
        progress: null,
        next: nome ? `Começa com ${nome}` : null,
        footerHref: "/dashboard/cronograma",
        footerSearch: { plano: generic.plan?.id ?? "", painel: "1" },
        footerLabel: "Ver cronograma completo",
        taskHref: null,
        taskSearch: undefined,
      };
    }
    if (!plano.ready || plano.status === null) return null;
    return {
      icon: <CalendarPlus aria-hidden />,
      state: "indisponivel",
      sourceLabel: "Plano de estudo",
      title: "Nenhum estudo programado para agora",
      detail: "Configure seu cronograma ou o Plano de estudo PC-AC para o widget mostrar o que estudar.",
      chip: null,
      progress: null,
      next: null,
      footerHref: "/dashboard/plano-estudo-pcac",
      footerSearch: {},
      footerLabel: "Configurar plano",
      taskHref: null,
      taskSearch: undefined,
    };
  }

  // Tarefa do cronograma genérico: o treinador de questões já filtrado pela disciplina/assunto
  // do bloco — é o destino mais direto pro "o que estudar agora" (mesmo link de /dashboard/cronograma).
  const genericTask = (block: { nome?: string; topic?: string }) =>
    block.nome ? { taskHref: "/dashboard/question-trainer", taskSearch: plannedPractice(block.nome, block.topic) } : { taskHref: null, taskSearch: undefined };

  if (g) {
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
          ...genericTask(g.block),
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
          taskHref: null,
          taskSearch: undefined,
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
          ...genericTask(g.next),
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
          taskHref: null,
          taskSearch: undefined,
        };
    }
  }

  if (p) {
    const footer = { footerHref: "/dashboard/plano-estudo-pcac", footerSearch: {}, footerLabel: "Ver plano de estudo" };
    const rotulo = (entry: { bloco: { m: string | null; x: string }; tipo: ReturnType<typeof tipoDoBloco> | null }) =>
      entry.bloco.m ?? (entry.tipo ? ROTULO_TIPO[entry.tipo] : entry.bloco.x);
    // Tarefa do Plano PC-AC: mesma lógica de "pra onde este bloco leva" que a tela do plano usa
    // (questões filtradas, simulado, redação, revisão de erros ou o assunto marcado do edital).
    const planoTask = (entry: { bloco: { m: string | null; x: string; c: boolean; k: string; tp?: string } }) => {
      const dest = destinoDoBloco(entry.bloco, areaDoBloco(entry.bloco.m));
      return dest ? { taskHref: dest.to, taskSearch: dest.search as Record<string, string> | undefined } : { taskHref: null, taskSearch: undefined };
    };
    switch (p.state) {
      case "estudando": {
        const total = p.current.endMin - p.current.startMin;
        const elapsed = Math.min(total, Math.max(0, total - p.remainingMin));
        return {
          icon: <Clock3 aria-hidden />,
          state: "estudando",
          sourceLabel: "Plano PC-AC",
          title: rotulo(p.current),
          detail: p.current.bloco.x,
          chip: `faltam ${fmtRemaining(p.remainingMin)}`,
          progress: total > 0 ? elapsed / total : 0,
          next: p.next ? `Depois: ${rotulo(p.next)} às ${fmtClock(p.next.startMin)}` : null,
          ...footer,
          ...planoTask(p.current),
        };
      }
      case "pausa":
        return {
          icon: <Coffee aria-hidden />,
          state: "intervalo",
          sourceLabel: "Plano PC-AC",
          title: p.current.bloco.x,
          detail: null,
          chip: p.next ? `volta em ${fmtRemaining(p.remainingMin)}` : null,
          progress: null,
          next: p.next ? `Próximo: ${rotulo(p.next)} às ${fmtClock(p.next.startMin)}` : null,
          ...footer,
          taskHref: null,
          taskSearch: undefined,
        };
      case "antes":
        return {
          icon: <Coffee aria-hidden />,
          state: "antes",
          sourceLabel: "Plano PC-AC",
          title: `Seu estudo começa às ${fmtClock(p.next.startMin)}`,
          detail: rotulo(p.next),
          chip: null,
          progress: null,
          next: null,
          ...footer,
          ...planoTask(p.next),
        };
      default:
        return {
          icon: <ShieldHalf aria-hidden />,
          state: "concluido",
          sourceLabel: "Plano PC-AC",
          title: "Cronograma de hoje concluído",
          detail: "Bom descanso. Volte no próximo dia programado.",
          chip: null,
          progress: null,
          next: null,
          ...footer,
          taskHref: null,
          taskSearch: undefined,
        };
    }
  }
  return null;
}

/**
 * Widget flutuante do cronograma: mostra o bloco de estudo de agora (ou o intervalo/próximo
 * horário) sem o aluno precisar abrir e fechar a página do cronograma. Segue o cronograma
 * genérico por edital quando existe; senão, o Plano de estudo PC-AC (ver pickSummary). Recolhível
 * (vira um ícone compacto), arrastável segurando qualquer parte dele e com posição/estado
 * lembrados só durante a sessão de login (sessionStorage, limpo ao sair — ver userStorage.ts).
 * Em tela cheia (simulado, leitura) some o cartão grande e sobra só o ícone minimizado.
 */
export function FloatingScheduleWidget({ hidden }: { hidden?: boolean }) {
  const { user } = useAuthStatus();
  const userId = user?.id;
  const generic = useFloatingSchedule(userId);
  const plano = useFloatingPlanoEstudoPcAc(userId);

  const [stored, setStored] = React.useState<StoredState>(DEFAULT_STATE);
  React.useEffect(() => {
    if (userId) setStored(readStored(userId));
  }, [userId]);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const dragState = React.useRef<{ startX: number; startY: number; baseX: number; baseY: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = React.useState(false);

  // Nunca deixa o widget embaixo da barra superior ou da barra/dock inferior do app: mede as
  // barras de verdade (em vez de só respeitar a borda da janela) e trava o arraste acima/abaixo
  // delas. `right`/`bottom` computados já incluem o que a media query resolveu (mobile, tablet
  // ou desktop), então o mesmo cálculo serve para qualquer tamanho de tela.
  const clamp = React.useCallback((x: number, y: number) => {
    const el = rootRef.current;
    const margin = 8;
    if (!el) return { x, y };
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    const anchorRight = parseFloat(cs.right) || 0;
    const anchorBottom = parseFloat(cs.bottom) || 0;
    const baseLeft = window.innerWidth - anchorRight - rect.width;
    const baseTop = window.innerHeight - anchorBottom - rect.height;

    // Workspaces de tela cheia (Painel do Investigador, Material didático, Treinador) têm seu
    // próprio cabeçalho fixo, separado do `.app-topbar` comum — considera o mais baixo deles
    // também, para o widget nunca flutuar sobre o "Início"/busca local dessas telas.
    const localHeaders = [".app-topbar", ".pnl-bar", ".mtp-bar", ".tqx-head"];
    const topLimit = localHeaders.reduce((limit, selector) => {
      const header = document.querySelector<HTMLElement>(selector);
      if (!header) return limit;
      const bottom = header.getBoundingClientRect().bottom;
      return bottom > 0 ? Math.max(limit, bottom + margin) : limit;
    }, margin);

    const bottomNav = document.querySelector<HTMLElement>(".app-bottom-nav");
    const bottomNavRect = bottomNav?.getBoundingClientRect();
    const bottomLimit = bottomNavRect && bottomNavRect.height > 0 ? bottomNavRect.top - margin : window.innerHeight - margin;

    // Painéis fixos do lado direito (calendário do Plano de estudo):
    // sem isso, o widget fica preso na borda direita da janela e cobre parte deles, mesmo que o
    // aluno nunca tenha arrastado o widget para cima desses painéis especificamente.
    const rightPanels = [".pl-side"];
    const rightLimit = rightPanels.reduce((limit, selector) => {
      const panel = document.querySelector<HTMLElement>(selector);
      if (!panel) return limit;
      const panelRect = panel.getBoundingClientRect();
      if (panelRect.width === 0 || panelRect.right <= 0 || panelRect.bottom <= 0) return limit;
      return Math.min(limit, panelRect.left - margin);
    }, window.innerWidth - margin);

    const minX = margin - baseLeft;
    const maxX = Math.min(window.innerWidth - margin, rightLimit) - rect.width - baseLeft;
    const minY = topLimit - baseTop;
    const maxY = bottomLimit - rect.height - baseTop;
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
        if (isDocked(prev)) return prev;
        const next = { ...prev, ...clamp(prev.x, prev.y) };
        if (userId && (next.x !== prev.x || next.y !== prev.y)) writeStored(userId, next);
        return next;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [clamp, userId]);

  // Franc pediu explicitamente que o widget fique onde o aluno o deixou ("permita que possa
  // arrastar ele pra qualquer lugar... é só voltar pra posição inicial ao sair e voltar a
  // logar"), não que ele volte ao canto padrão a cada troca de tela. Outras telas (Painel do
  // Investigador, Material didático, Treinador) têm cabeçalho local em formato diferente do
  // `.app-topbar` comum, então aqui só reencaixamos a posição arrastada se ela ficar cobrindo
  // esse cabeçalho na tela nova — o mesmo `clamp` do resize, nunca um reset para (0,0).
  const pathname = useLocation({ select: (l) => l.pathname });
  const pathnameRef = React.useRef(pathname);
  React.useEffect(() => {
    if (pathnameRef.current === pathname) return;
    pathnameRef.current = pathname;
    const id = requestAnimationFrame(() => {
      setStored((prev) => {
        if (isDocked(prev)) return prev;
        const next = { ...prev, ...clamp(prev.x, prev.y) };
        if (userId && (next.x !== prev.x || next.y !== prev.y)) writeStored(userId, next);
        return next;
      });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, clamp, userId]);

  // Evita que o "click" sintético disparado logo após o pointerup alterne minimizado de novo
  // (duplo toggle cancelando o efeito), mas deixa o clique por teclado (Enter/Espaço, que não
  // passa por pointerdown) continuar funcionando pelo onClick normal.
  const pointerHandledRef = React.useRef(false);

  // Minimizado e nunca arrastado, fica encaixado na faixa do rodapé, sem cobrir o conteúdo.
  const docked = !dragging && isDocked(stored);

  // Arrastar segurando qualquer parte do widget (não só a peginha): só não inicia o arraste
  // quando o toque começa num controle de verdade (botão, link), para esses continuarem clicáveis.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const interactive = e.target instanceof HTMLElement ? e.target.closest("button, a") : null;
    if (interactive && interactive !== e.currentTarget) return;
    dragState.current = { startX: e.clientX, startY: e.clientY, baseX: stored.x, baseY: stored.y, moved: false };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragState.current;
    if (!drag) return;
    if (docked && !drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 3) {
      // Saiu do encaixe: o botão redondo passa a acompanhar o dedo a partir de onde foi pego.
      drag.baseX = drag.startX - (window.innerWidth - 40);
      drag.baseY = drag.startY - (window.innerHeight - 115);
    }
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) drag.moved = true;
    const next = clamp(drag.baseX + dx, drag.baseY + dy);
    setStored((prev) => ({ ...prev, ...next }));
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const drag = dragState.current;
    dragState.current = null;
    setDragging(false);
    if (!drag) return;
    pointerHandledRef.current = true;
    if (drag.moved) {
      // Solto sobre a barra de baixo, volta ao encaixe do rodapé.
      const barTop = document.querySelector(".app-bottom-nav")?.getBoundingClientRect().top || window.innerHeight - 40;
      persist(stored.minimized && e.clientY > barTop - 28 ? { ...stored, x: 0, y: 0 } : { ...stored });
    } else {
      // Toque sem arrastar em qualquer parte do widget (fora de um botão/link próprio) alterna
      // minimizado/expandido — é como Franc pediu para "clicar no widget e minimizar".
      persist({ ...stored, minimized: !stored.minimized });
    }
  };

  const toggleMinimized = () => persist({ ...stored, minimized: !stored.minimized });

  // Em tela cheia (simulado, leitura) o widget não desaparece mais: vira só o ícone minimizado,
  // para não cobrir a aula/questão mas ainda deixar o aluno abrir se quiser.
  React.useEffect(() => {
    if (hidden && userId) {
      setStored((prev) => {
        if (prev.minimized) return prev;
        const next = { ...prev, minimized: true };
        writeStored(userId, next);
        return next;
      });
    }
  }, [hidden, userId]);

  // O widget é renderizado fora do painel rolável (#dashboard-content, ver DashboardLayout), então
  // a roda do mouse sobre ele não encontra nenhum ancestral rolável e trava a página inteira. Repassa
  // manualmente a rolagem para o painel real, do mesmo jeito que o atalho de teclado já faz.
  const onWheel = (e: React.WheelEvent) => {
    const scroller = document.getElementById("dashboard-content");
    scroller?.scrollBy({ top: e.deltaY, left: e.deltaX });
  };

  const summary = React.useMemo(() => pickSummary(generic, plano), [generic, plano]);

  // Altura real da barra de baixo do celular: a tira encaixada fica logo acima dela.
  React.useEffect(() => {
    const root = document.documentElement;
    const measure = () => {
      const height = document.querySelector<HTMLElement>(".app-bottom-nav")?.offsetHeight ?? 0;
      root.style.setProperty("--fsw-nav", `${height}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      root.style.removeProperty("--fsw-nav");
    };
  }, [pathname]);

  if (!userId || !summary) return null;

  const style: React.CSSProperties = { transform: `translate(${stored.x}px, ${stored.y}px)` };

  return (
    <div
      ref={rootRef}
      className="floating-schedule"
      data-minimized={stored.minimized}
      data-state={summary.state}
      data-dragging={dragging}
      data-docked={docked}
      style={style}
      onWheel={onWheel}
    >
      {stored.minimized ? (
        <button
          type="button"
          className="floating-schedule__fab"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onClick={() => {
            if (pointerHandledRef.current) {
              pointerHandledRef.current = false;
              return;
            }
            toggleMinimized();
          }}
          title={`${summary.title}${summary.chip ? ` · ${summary.chip}` : ""}${summary.caption ? ` · ${summary.detail ?? ""}` : ""}`}
          aria-label={`Abrir o cronograma de agora: ${summary.title}`}
        >
          <span
            className="floating-schedule__fab-ring"
            style={summary.progress !== null ? ({ "--fsw-progress": String(Math.max(0, Math.min(1, summary.progress))) } as React.CSSProperties) : undefined}
            aria-hidden
          >
            {summary.icon}
          </span>
          {(summary.caption ?? summary.chip) && <span className="floating-schedule__fab-caption">{summary.caption ?? summary.chip}</span>}
        </button>
      ) : (
        <section
          className="floating-schedule__card"
          role="status"
          aria-label="Cronograma de agora"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <header className="floating-schedule__head">
            <GripHorizontal className="floating-schedule__grip" aria-hidden />
            <span className="floating-schedule__head-label">{summary.sourceLabel}</span>
            <button type="button" className="floating-schedule__iconbtn" onClick={toggleMinimized} aria-label="Recolher">
              <ChevronDown aria-hidden />
            </button>
          </header>
          {(() => {
            const bodyInner = (
              <>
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
              </>
            );
            // Com tarefa programada (estudando agora, ou a próxima antes de começar): o corpo
            // inteiro é um link direto pra ela (treinador já filtrado, simulado, redação, assunto
            // marcado...) — clicar no widget leva direto pra tarefa, sem passar pela tela do
            // cronograma. Sem tarefa acionável, o corpo fica só informativo (nada pra abrir ali).
            return summary.taskHref ? (
              <Link
                to={summary.taskHref}
                search={summary.taskSearch ?? {}}
                className="floating-schedule__body floating-schedule__body--link"
                aria-label={`Ir para a tarefa: ${summary.title}`}
              >
                {bodyInner}
              </Link>
            ) : (
              <div className="floating-schedule__body">{bodyInner}</div>
            );
          })()}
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
