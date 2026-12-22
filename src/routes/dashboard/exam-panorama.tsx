import { createFileRoute, redirect } from "@tanstack/react-router";
import { pcAcreRole } from "@/lib/pcAcreOutlook";

/** Endereço antigo: o edital ficou no Mapa da prova e o acervo em "O que a banca cobra". */
export const Route = createFileRoute("/dashboard/exam-panorama")({
  beforeLoad: ({ search }) => {
    const cargo = (search as Record<string, unknown>)["pcCargo"];
    if (cargo) throw redirect({ to: "/dashboard/mapa-idecan", search: { cargo: pcAcreRole(cargo) }, replace: true });
    throw redirect({ to: "/dashboard/inteligencia-idecan", replace: true });
  },
});
