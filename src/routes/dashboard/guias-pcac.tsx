import { createFileRoute, redirect } from "@tanstack/react-router";

/** Os guias interativos agora ficam dentro de "Disciplinas e questões" (cada disciplina abre o seu guia). */
export const Route = createFileRoute("/dashboard/guias-pcac")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/estudo-pc-acre", search: { area: undefined, topic: undefined } });
  },
});
