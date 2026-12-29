import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";

// O texto das aulas é grande: baixa ao mesmo tempo que as questões, em vez de segurar a abertura.
const loadPanel = () => import("@/components/dashboard/InvestigadorPanel").then((m) => ({ default: m.InvestigadorPanel }));
const InvestigadorPanel = lazy(loadPanel);
// Quem abre o site direto no Painel já começa a baixar as aulas, sem esperar a conferência da conta.
if (typeof window !== "undefined" && window.location.pathname.startsWith("/dashboard/painel-investigador")) void loadPanel().catch(() => undefined);

export const Route = createFileRoute("/dashboard/painel-investigador")({
  component: PainelInvestigador,
  validateSearch: (search: Record<string, unknown>): { d: string | undefined; a?: string | undefined; v?: "treino" | "questoes" | undefined; s?: number | undefined; peca?: string | undefined; sub?: string | undefined } => ({
    d: typeof search["d"] === "string" && /^[a-z0-9-]{1,60}$/i.test(search["d"]) ? search["d"] : undefined,
    a: typeof search["a"] === "string" && search["a"].length <= 160 ? search["a"] : undefined,
    v: search["v"] === "treino" || search["v"] === "questoes" ? search["v"] : undefined,
    s: Number.isInteger(search["s"]) && Number(search["s"]) >= 0 ? Number(search["s"]) : undefined,
    peca: typeof search["peca"] === "string" && /^[a-z0-9_-]{1,120}$/i.test(search["peca"]) ? search["peca"] : undefined,
    sub: typeof search["sub"] === "string" && search["sub"].length <= 160 ? search["sub"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Painel do Investigador | Norte Concursos" }, { name: "description", content: "Edital do Investigador PC-AC por blocos, disciplinas e assuntos ordenados pelo que a IDECAN e outras bancas cobraram." }] }),
});

function PainelInvestigador() {
  const { d, a, v, s, peca, sub } = Route.useSearch();
  const { user, isLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  useQuestionCatalog(user?.id, real);
  if (real) return <Suspense fallback={<p role="status" className="px-page text-sm text-muted-foreground">Abrindo o Painel do Investigador…</p>}><InvestigadorPanel userId={user.id} disciplineId={d} topicId={a} training={v === "treino"} hub={v === "questoes"} part={s ?? 0} subtopic={sub} pieceId={peca} /></Suspense>;
  return (
    <p className="px-page text-sm text-muted-foreground">
      {isLoading
        ? "Carregando…"
        : (
          <>
            Entre na sua conta para abrir o painel do Investigador.{" "}
            <Link to="/auth" className="font-medium underline underline-offset-4 hover:text-foreground">Entrar</Link>
          </>
        )}
    </p>
  );
}
