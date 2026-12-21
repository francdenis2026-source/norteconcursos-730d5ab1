import type { PcAcVerticalCargoId } from "@/data/pcAcreVerticalizado";

/** Resumo leve dos cargos do PC-AC 2026 (vagas, salário), sem o conteúdo programático completo
 * (`blocks`) de `pcAcreVerticalizado.ts` — esse arquivo sozinho passava de 120 KB de JS e era
 * baixado na home só para o banner mostrar número de vagas e salário inicial. Mantido em sincronia
 * manualmente com `pcAcVerticalCargos`; se um cargo mudar lá (vagas/salário/novo cargo), atualizar aqui também. */
export const PC_AC_VERTICAL_CARGO_SUMMARY: { id: PcAcVerticalCargoId; label: string; vagas: number; salario: string }[] = [
  { id: "delegado", label: "Delegado de Polícia Civil", vagas: 8, salario: "R$ 19.505,66" },
  { id: "investigador", label: "Oficial Investigador de Polícia", vagas: 74, salario: "R$ 6.342,07" },
  { id: "papiloscopista", label: "Papiloscopista Policial", vagas: 35, salario: "R$ 6.342,07" },
  { id: "perito-criminal", label: "Perito Criminal", vagas: 11, salario: "R$ 14.629,25" },
  { id: "auxiliar-necropsia", label: "Auxiliar de Necropsia", vagas: 7, salario: "R$ 6.342,07" },
  { id: "perito-medico-legista", label: "Perito Médico-Legista", vagas: 4, salario: "R$ 14.629,25" },
];
