import { Link, useLocation } from "@tanstack/react-router";

/** Barra única que liga as áreas de estudo do PC-AC (plano, disciplinas, checklist e materiais). */
const items = [
  { to: "/dashboard/plano-estudo-pcac", label: "Plano de hoje" },
  { to: "/dashboard/estudo-pc-acre", label: "Disciplinas e questões" },
  { to: "/dashboard/pc-acre-edital", label: "Checklist do edital" },
  { to: "/dashboard/material", label: "Materiais" },
] as const;

export function StudyHubNav() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Áreas de estudo PC-AC" className="mb-3 flex flex-wrap gap-2">
      {items.map((item) => {
        const active = pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            className={
              "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors " +
              (active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted")
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
