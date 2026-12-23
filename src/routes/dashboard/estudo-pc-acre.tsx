import { createFileRoute, redirect } from "@tanstack/react-router";
import { investigatorStudyDestination } from "@/lib/investigatorStudyRoutes";

/** Endereço antigo: teoria, exemplo, lei e questões extras ficam na aula do Painel do Investigador. */
export const Route = createFileRoute("/dashboard/estudo-pc-acre")({
  validateSearch: (search: Record<string, unknown>): { area: string | undefined; topic: string | undefined } => {
    const id = (value: unknown, max: number) => (typeof value === "string" && value.length <= max && /^[a-z0-9_-]+$/i.test(value) ? value : undefined);
    return { area: id(search["area"], 40), topic: id(search["topic"], 60) };
  },
  beforeLoad: ({ search }) => {
    throw redirect({ to: "/dashboard/painel-investigador", search: investigatorStudyDestination(search.area, search.topic), replace: true });
  },
});
