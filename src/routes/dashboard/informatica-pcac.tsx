import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/informatica-pcac")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/estudo-pc-acre", search: { area: "info", topic: undefined }, replace: true });
  },
});
