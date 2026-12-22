import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { EnemDesk, type EnemView } from "@/components/enem/EnemDesk";
import { ENEM_AREAS } from "@/data/enem";
import { ESSAY } from "@/lib/enemDesk";

const TABS = ["visao", "materiais", "videos", "redacao", "questoes"];

export const Route = createFileRoute("/dashboard/enem")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => (TABS.includes(String(search["tab"])) ? { tab: String(search["tab"]) } : {}),
  head: () => ({ meta: [{ title: "Área ENEM | Norte Concursos" }] }),
  component: EnemPage,
});

function EnemPage() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [first] = React.useState(tab);
  // O parâmetro que veio de um link é lido uma vez e sai da barra de endereço.
  React.useEffect(() => {
    if (first) void navigate({ search: {}, replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const view: EnemView = first === "materiais" ? "materiais" : first === "questoes" ? "provas" : "disciplinas";
  return <EnemDesk initialView={view} initialSubject={first === "redacao" ? ESSAY : ENEM_AREAS[0]!.subjects[0]!.name} />;
}
