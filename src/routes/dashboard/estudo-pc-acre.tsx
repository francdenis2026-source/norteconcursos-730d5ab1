import { createFileRoute, redirect } from "@tanstack/react-router";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { EstudoPcAcNativo } from "@/components/dashboard/EstudoPcAcNativo";

export const Route = createFileRoute("/dashboard/estudo-pc-acre")({
  component: EstudoPcAcre,
  // Sem disciplina escolhida, a entrada única de estudo é o Painel do Investigador.
  beforeLoad: ({ search }) => {
    if (!search.area) throw redirect({ to: "/dashboard/painel-investigador", search: { d: undefined }, replace: true });
  },
  validateSearch: (search: Record<string, unknown>) => {
    const value = search["area"];
    const topic = search["topic"];
    return {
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
