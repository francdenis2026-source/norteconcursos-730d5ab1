import { createFileRoute } from "@tanstack/react-router";
import { PenalDesk } from "@/components/penal/PenalDesk";

export const Route = createFileRoute("/dashboard/calculadora-penal")({
  component: PenalDesk,
  head: () => ({ meta: [{ title: "Calculadora penal | Norte Concursos" }] }),
});
