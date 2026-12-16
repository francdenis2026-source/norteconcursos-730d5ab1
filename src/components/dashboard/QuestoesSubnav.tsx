import { Link, useLocation } from "@tanstack/react-router";

/** Abas que ligam as telas de questões do aluno (erros, guardadas, acervo, bateria em PDF). */
const TABS = [
  { to: "/dashboard/errors", label: "Caderno de erros" },
  { to: "/dashboard/notebooks", label: "Questões guardadas" },
  { to: "/dashboard/question-bank", label: "Acervo" },
  { to: "/dashboard/bateria-idecan", label: "Bateria IDECAN (PDF)" },
] as const;

export function QuestoesSubnav() {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Telas de questões"
      className="-mx-1 mb-2 flex flex-nowrap items-center overflow-x-auto whitespace-nowrap border-b border-border"
    >
      {TABS.map((tab) => {
        const active = pathname.startsWith(tab.to);
        return (
          <Link
            key={tab.to}
            to={tab.to}
            aria-current={active ? "page" : undefined}
            className={
              "shrink-0 border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors " +
              (active
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground")
            }
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
