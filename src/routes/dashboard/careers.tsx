import { createFileRoute, redirect } from "@tanstack/react-router";

/** A escolha de carreira e objetivo fica em "Meu concurso". Rota mantida só para links antigos. */
export const Route = createFileRoute("/dashboard/careers")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/my-contest", replace: true });
  },
});
