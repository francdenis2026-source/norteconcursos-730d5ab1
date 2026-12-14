import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/ti-seguranca-pcac")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/estudo-pc-acre", search: { area: "ti", topic: undefined }, replace: true });
  },
});
