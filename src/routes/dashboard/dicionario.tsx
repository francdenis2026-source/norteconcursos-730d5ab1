import React from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { DictionaryDesk } from "@/components/dictionary/DictionaryDesk";

export const Route = createFileRoute("/dashboard/dicionario")({
  component: DictionaryPage,
  validateSearch: (s: Record<string, unknown>): { q?: string | undefined } => ({ q: typeof s["q"] === "string" ? s["q"] : undefined }),
  head: () => ({ meta: [{ title: "Dicionário de estudo | Norte Concursos" }] }),
});

function DictionaryPage() {
  const { q = "" } = Route.useSearch();
  const navigate = useNavigate({ from: "/dashboard/dicionario" });
  // Um link novo com termo (busca do menu) reabre o dicionário nele; depois o endereço fica limpo.
  const [asked, setAsked] = React.useState({ q, n: 0 });
  React.useEffect(() => {
    if (!q) return;
    setAsked((a) => (a.q === q ? a : { q, n: a.n + 1 }));
    void navigate({ search: {}, replace: true });
  }, [q, navigate]);
  return <DictionaryDesk key={asked.n} initialQuery={asked.q} />;
}
