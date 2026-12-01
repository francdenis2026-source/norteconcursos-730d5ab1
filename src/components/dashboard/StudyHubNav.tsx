import { Link, useLocation } from "@tanstack/react-router";

/** Barra única que liga as áreas de estudo do PC-AC (plano, disciplinas, checklist e materiais). */
const items = [
  { to: "/dashboard/plano-estudo-pcac", label: "Plano de hoje" },
  { to: "/dashboard/estudo-pc-acre", label: "Disciplinas e questões" },
  { to: "/dashboard/pc-acre-edital", label: "Checklist do edital" },
  { to: "/dashboard/material", label: "Materiais" },
  { to: "/dashboard/guias-pcac", label: "Guias interativos" },
] as const;

export function StudyHubNav() {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Áreas de estudo PC-AC"
      className="sticky top-0 z-20 -mx-1 mb-2 flex flex-nowrap items-center gap-0 overflow-x-auto whitespace-nowrap border-b border-border bg-background"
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
        const active = pathname.startsWith(item.to);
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
  );
}
