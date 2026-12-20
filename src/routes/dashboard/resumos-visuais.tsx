import { createFileRoute, redirect } from "@tanstack/react-router";

/** Endereço antigo: preservado como atalho para o Estudo visual (flashcards). */
export const Route = createFileRoute("/dashboard/resumos-visuais")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/flashcards" });
  },
});
