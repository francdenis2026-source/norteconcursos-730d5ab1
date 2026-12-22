import * as React from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { createPortal } from "react-dom";
import { ArrowLeft, ChevronDown, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import "@/styles/study-hub-fab.css";
import "@/styles/study-hub-menu.css";

/** Barra única que liga as cinco áreas do PC-AC: plano, estudo, edital, prova e banca, e material. */
const items = [
  { to: "/dashboard/plano-estudo-pcac", label: "Plano de estudo", short: "Plano" },
  { to: "/dashboard/painel-investigador", label: "Estudar", also: ["/dashboard/estudo-pc-acre"] },
  { to: "/dashboard/pc-acre-edital", label: "Edital e checklist", short: "Edital" },
  {
    to: "/dashboard/mapa-idecan",
    label: "Prova e banca",
    short: "Provas",
    also: ["/dashboard/inteligencia-idecan", "/dashboard/cruzamento-provas-pc-2026"],
  },
  { to: "/dashboard/material", label: "Material didático", short: "Material" },
] as const;

export function StudyHubNav() {
  const { pathname } = useLocation();
  const onStudyArea = pathname.startsWith("/dashboard/estudo-pc-acre");
  // Na agenda os blocos já têm o botão "Estudar"; o atalho flutuante cobria o último bloco.
  const onPlanner = pathname.startsWith("/dashboard/plano-estudo-pcac");
  const onCrossExam = pathname.startsWith("/dashboard/cruzamento-provas-pc-2026");
  // A antiga faixa de links virou um menu compacto na barra superior do app, sem ocupar altura da tela.
  const [slot, setSlot] = React.useState<HTMLElement | null>(null);
  React.useEffect(() => setSlot(document.getElementById("app-topbar-slot")), []);
  return (
    <>
    {!onStudyArea && !onPlanner && !onCrossExam && <StudyFab />}
    {slot ? createPortal(<StudyHubMenu inTopbar />, slot) : null}
    </>
  );
}

/**
 * Versão compacta para telas de janela única: o botão de voltar e um menu suspenso
 * com as cinco áreas, para caber na barra de ferramentas da própria tela.
 */
export function StudyHubMenu({ inTopbar = false }: { inTopbar?: boolean }) {
  const { pathname } = useLocation();
  const atual =
    items.find((i) => pathname.startsWith(i.to) || ("also" in i && i.also.some((p) => pathname.startsWith(p)))) ?? items[0];
  return (
    <span className={inTopbar ? "shm shm--top" : "shm"}>
      {inTopbar ? null : <button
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
      </button>}
      <DropdownMenu>
        <DropdownMenuTrigger className="shm__trigger" data-has-short={"short" in atual ? "" : undefined} aria-label={`Trocar de área de estudo: ${atual.label}`}>
          <span className="shm__full-label">{atual.label}</span>
          {"short" in atual && <span className="shm__short-label">{atual.short}</span>}
          <ChevronDown aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="shm-menu">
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
