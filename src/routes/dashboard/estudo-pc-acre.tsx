import { createFileRoute, redirect } from "@tanstack/react-router";
import { investigatorStudyDestination } from "@/lib/investigatorStudyRoutes";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { EstudoPcAcNativo } from "@/components/dashboard/EstudoPcAcNativo";

export const Route = createFileRoute("/dashboard/estudo-pc-acre")({
  component: EstudoPcAcre,
  // O Painel do Investigador é a entrada principal; a leitura contínua é opcional.
  beforeLoad: ({ search }) => {
    const destination = investigatorStudyDestination(search.area, search.topic, search.leitura === "continua");
    if (destination) throw redirect({ to: "/dashboard/painel-investigador", search: destination, replace: true });
  },
  validateSearch: (search: Record<string, unknown>): { area: string | undefined; topic: string | undefined; leitura?: "continua" | undefined } => {
    const value = search["area"];
    const topic = search["topic"];
    return {
      leitura: search["leitura"] === "continua" ? "continua" as const : undefined,
      area: typeof value === "string" && /^[a-z0-9_-]{1,40}$/i.test(value) ? value : undefined,
      topic:
        typeof topic === "string" && /^[a-z0-9_-]{1,60}$/i.test(topic) ? topic : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Estudo PC-AC | Norte Concursos" },
      {
        name: "description",
        content:
          "Área de estudo da Polícia Civil do Acre 2026: questões, teoria, cronograma e treino no estilo IDECAN.",
      },
      { property: "og:title", content: "Estudo PC-AC | Norte Concursos" },
      {
        property: "og:description",
        content: "Questões, teoria e acompanhamento da preparação para a Polícia Civil do Acre.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function EstudoPcAcre() {
  const { area, topic } = Route.useSearch();
  return (
    <div className="px-page" style={{ height: "auto", minHeight: 0 }}>
      <StudyHubNav />
      <EstudoPcAcNativo area={area} topic={topic} />
    </div>
  );
}
