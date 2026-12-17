import * as React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import "@/styles/study-hub-fab.css";

/** Barra única que liga as cinco áreas do PC-AC: plano, estudo, edital, prova e banca, e material. */
const items = [
  { to: "/dashboard/plano-estudo-pcac", label: "Plano de estudo" },
  { to: "/dashboard/painel-investigador", label: "Estudar", also: ["/dashboard/estudo-pc-acre"] },
  { to: "/dashboard/pc-acre-edital", label: "Edital e checklist" },
  {
    to: "/dashboard/mapa-idecan",
    label: "Prova e banca",
    also: ["/dashboard/inteligencia-idecan", "/dashboard/cruzamento-provas-pc-2026", "/dashboard/exam-panorama", "/dashboard/perfil-bancas"],
  },
  { to: "/dashboard/material", label: "Material didático" },
] as const;

export function StudyHubNav() {
  const { pathname } = useLocation();
  const onStudyArea = pathname.startsWith("/dashboard/estudo-pc-acre");
  // Na agenda os blocos já têm o botão "Estudar"; o atalho flutuante cobria o último bloco.
  const onPlanner = pathname.startsWith("/dashboard/plano-estudo-pcac");
  return (
    <>
    {!onStudyArea && !onPlanner && <StudyFab />}
    <nav
      aria-label="Áreas de estudo PC-AC"
      className="study-hub-nav sticky top-0 md:top-[var(--app-topbar-h,46px)] z-20 -mx-1 mb-2 flex flex-nowrap items-center gap-0 overflow-x-auto whitespace-nowrap border-b border-border bg-background"
    >
      <button
        type="button"
        onClick={() => {
          if (window.history.length > 1) window.history.back();
          else window.location.assign("/dashboard");
        }}
        className="shrink-0 px-3 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        ← Voltar
      </button>
      {items.map((item) => {
        const active =
          pathname.startsWith(item.to) ||
          ("also" in item && item.also.some((path) => pathname.startsWith(path)));
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            className={
              "shrink-0 px-3 py-3 text-sm font-semibold border-b-2 transition-colors " +
              (active
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground")
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
    </>
  );
}

/**
 * Versão compacta para telas de janela única: o botão de voltar e um menu suspenso
 * com as cinco áreas, para caber na barra de ferramentas da própria tela.
 */
export function StudyHubMenu() {
  const { pathname } = useLocation();
  const atual =
    items.find((i) => pathname.startsWith(i.to) || ("also" in i && i.also.some((p) => pathname.startsWith(p)))) ?? items[0];
  return (
    <span className="shm">
      <button
        type="button"
        className="shm__back"
        aria-label="Voltar"
        title="Voltar"
        onClick={() => {
          if (window.history.length > 1) window.history.back();
          else window.location.assign("/dashboard");
        }}
      >
        <ArrowLeft aria-hidden="true" />
      </button>
      <DropdownMenu>
        <DropdownMenuTrigger className="shm__trigger" aria-label="Trocar de área de estudo">
          {atual.label} <ChevronDown aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-52">
          {items.map((i) => (
            <DropdownMenuItem key={i.to} asChild>
              <Link to={i.to} aria-current={i === atual ? "page" : undefined} className={i === atual ? "font-semibold text-primary" : undefined}>
                {i.label}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}

/**
 * Atalho discreto para o estudo interativo (só no celular): um botão redondo no canto,
 * acima da navegação. Mostra o nome por alguns segundos ao abrir a tela, se recolhe
 * ao rolar para baixo e volta ao rolar para cima.
 */
function StudyFab() {
  const [label, setLabel] = React.useState(true);
  const [hidden, setHidden] = React.useState(false);
  React.useEffect(() => {
    const timer = window.setTimeout(() => setLabel(false), 2600);
    let last = new WeakMap<EventTarget, number>();
    const onScroll = (event: Event) => {
      const el = event.target;
      const top =
        el === document || el === window
          ? window.scrollY
          : el instanceof HTMLElement
            ? el.scrollTop
            : 0;
      const prev = last.get(el ?? window) ?? top;
      if (Math.abs(top - prev) < 6) return;
      setHidden(top > prev && top > 80);
      setLabel(false);
      last.set(el ?? window, top);
    };
    window.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll, { capture: true });
      last = new WeakMap();
    };
  }, []);
  return (
    <Link
      to="/dashboard/painel-investigador"
      search={{ d: undefined }}
      aria-label="Abrir o estudo interativo: disciplinas e questões"
      title="Estudo interativo"
      className="shn-dot md:hidden"
      data-label={label ? "1" : undefined}
      data-hidden={hidden ? "1" : undefined}
    >
      <Sparkles aria-hidden="true" />
      <span>Estudo interativo</span>
    </Link>
  );
}
