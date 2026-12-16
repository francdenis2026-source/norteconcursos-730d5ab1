import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * A Central de exercícios foi unificada ao Treinador de questões, que cronometra, registra acertos,
 * erros e pulos e já traz o material de apoio. Esta rota existe só para favoritos e links antigos.
 */
export const Route = createFileRoute("/dashboard/exercicios")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/question-trainer", replace: true });
  },
});
