import { createFileRoute } from "@tanstack/react-router";
import { InvestigadorPanel } from "@/components/dashboard/InvestigadorPanel";
import { useAuthStatus } from "@/hooks/useDashboard";

export const Route = createFileRoute("/dashboard/painel-investigador")({
  component: PainelInvestigador,
  validateSearch: (search: Record<string, unknown>): { d: string | undefined; a?: string | undefined } => ({
    d: typeof search["d"] === "string" && /^[a-z0-9-]{1,60}$/i.test(search["d"]) ? search["d"] : undefined,
    a: typeof search["a"] === "string" && search["a"].length <= 160 ? search["a"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Painel do Investigador | Norte Concursos" }, { name: "description", content: "Edital do Investigador PC-AC por blocos, disciplinas e assuntos ordenados pelo que a IDECAN e outras bancas cobraram." }] }),
});

function PainelInvestigador() {
  const { d, a } = Route.useSearch();
  const { user, isLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  if (real) return <InvestigadorPanel userId={user.id} disciplineId={d} topicId={a} />;
  return <p className="px-page text-sm text-muted-foreground">{isLoading ? "Carregando…" : "Entre na sua conta para abrir o painel do Investigador."}</p>;
}
