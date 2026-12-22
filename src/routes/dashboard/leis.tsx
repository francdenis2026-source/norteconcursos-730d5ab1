import { createFileRoute } from "@tanstack/react-router";
import { SpecialLaws, type LawSearch } from "@/components/laws/SpecialLaws";

const text = (v: unknown) => (typeof v === "string" || typeof v === "number" ? String(v) : undefined);

export const Route = createFileRoute("/dashboard/leis")({
  component: SpecialLawsPage,
  validateSearch: (s: Record<string, unknown>): LawSearch => ({ q: text(s["q"]), tema: text(s["tema"]), lei: text(s["lei"]) }),
  head: () => ({ meta: [{ title: "Leis especiais | Norte Concursos" }] }),
});

function SpecialLawsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return <SpecialLaws initial={search} onChange={(next) => void navigate({ search: next, replace: true })} />;
}
