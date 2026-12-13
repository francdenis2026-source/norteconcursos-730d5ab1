import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

/** Barra única que liga as áreas de estudo do PC-AC (plano, disciplinas, checklist e materiais). */
const items = [
  { to: "/dashboard/plano-estudo-pcac", label: "Plano de hoje" },
  { to: "/dashboard/estudo-pc-acre", label: "Disciplinas e questões" },
  { to: "/dashboard/estudo-pc-acre", label: "Simuladores e prática", search: { area: "simuladores" } },
  { to: "/dashboard/pc-acre-edital", label: "Checklist do edital PC-AC" },
  { to: "/dashboard/material", label: "Material didático" },
] as const;

export function StudyHubNav() {
  const { pathname } = useLocation();
  const onStudyArea = pathname.startsWith("/dashboard/estudo-pc-acre");
  return (
    <>
    {!onStudyArea && (
      <Link
        to="/dashboard/estudo-pc-acre"
        search={{ area: undefined, topic: undefined }}
        aria-label="Abrir o estudo interativo: disciplinas e questões"
        className="shn-fab fixed right-3 z-30 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold shadow-lg md:hidden"
        style={{ bottom: "calc(76px + env(safe-area-inset-bottom))", background: "linear-gradient(180deg,#f3c957,#dca12a)", color: "#2a1c00" }}
      >
        <Sparkles aria-hidden="true" className="h-4 w-4" /> Estudo interativo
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
        const active = pathname.startsWith(item.to) && !("search" in item);
        return (
          <Link
            key={`${item.to}:${item.label}`}
            to={item.to}
            search={("search" in item ? item.search : undefined) as never}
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
