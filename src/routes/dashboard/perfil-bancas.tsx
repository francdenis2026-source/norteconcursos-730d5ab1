import { createFileRoute, redirect } from "@tanstack/react-router";

/** Endereço antigo: o perfil de cada banca agora é a escolha de banca em "O que a banca cobra". */
export const Route = createFileRoute("/dashboard/perfil-bancas")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/inteligencia-idecan", replace: true });
  },
});
