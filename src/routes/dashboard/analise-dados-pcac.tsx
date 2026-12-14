import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/analise-dados-pcac")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/estudo-pc-acre", search: { area: "analise", topic: undefined }, replace: true });
  },
});
