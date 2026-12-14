import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

/** Barra única que liga as cinco áreas do PC-AC: plano, estudo, edital, prova e banca, e material. */
const items = [
  { to: "/dashboard/plano-estudo-pcac", label: "Plano de estudo" },
  { to: "/dashboard/estudo-pc-acre", label: "Estudar" },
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
    {!onStudyArea && !onPlanner && (
      <Link
        to="/dashboard/estudo-pc-acre"
        search={{ area: undefined, topic: undefined }}
        aria-label="Abrir o estudo interativo: disciplinas e questões"
        className="shn-fab fixed right-3 z-30 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold shadow-lg md:hidden"
        style={{ bottom: "calc(76px + env(safe-area-inset-bottom))", background: "linear-gradient(180deg,#f3c957,#dca12a)", color: "#2a1c00" }}
      >
        <Sparkles aria-hidden="true" className="h-4 w-4" style={{ color: "#2a1c00", opacity: 1 }} /> Estudo interativo
      </Link>
    )}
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
