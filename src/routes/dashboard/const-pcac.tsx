import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/const-pcac")({
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/estudo-pc-acre", search: { area: "const", topic: undefined }, replace: true });
  },
});
