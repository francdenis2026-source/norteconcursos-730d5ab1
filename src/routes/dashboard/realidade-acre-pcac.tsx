import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/realidade-acre-pcac")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/estudo-pc-acre", search: { area: "acre", topic: undefined }, replace: true });
  },
});
