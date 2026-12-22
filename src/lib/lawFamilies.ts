import { LAW_THEMES, type LawRow } from "@/lib/lawFinder";
import type { pcAcInstitutionalLaws } from "@/data/pcAcreVerticalizado";

/** Temas de lei reunidos pela pergunta que respondem; a cor é a mesma dos blocos do edital. */
export const LAW_FAMILIES = [
  { id: "complementares", title: "O que é crime", themes: ["drogas-armas", "crime-organizado", "violencia-protecao"] },
  { id: "juridicos", title: "Como se investiga e pune", themes: ["investigacao", "identificacao", "prisao-execucao"] },
  { id: "especificos", title: "Polícia, força e trânsito", themes: ["forca-seguranca", "transito-outros"] },
  { id: "basicos", title: "Leis de base", themes: ["codigos"] },
] as const;

export const familyOf = (theme: string | undefined) => LAW_FAMILIES.find((f) => (f.themes as readonly string[]).includes(theme ?? ""));
export const themeLabel = (theme: string | undefined) => LAW_THEMES.find((t) => t.id === theme)?.label ?? "Outras leis";

/** Leis separadas pelo tema principal, na ordem das famílias; cada lei aparece uma vez. */
export function groupLaws<T extends LawRow>(rows: T[]): { id: string; label: string; rows: T[] }[] {
  const order = [...LAW_FAMILIES.flatMap((f) => f.themes as readonly string[]), ""];
  const known = new Set(order);
  return order
    .map((id) => ({ id, label: themeLabel(id), rows: rows.filter((r) => { const t = r.themes[0] ?? ""; return (known.has(t) ? t : "") === id; }) }))
    .filter((g) => g.rows.length > 0);
}

type InstitutionalId = (typeof pcAcInstitutionalLaws)[number]["id"];
/** Leis da Polícia Civil do Acre, com a página oficial de cada uma. */
export const PCAC_LAW_SOURCES: { id: InstitutionalId; name: string; act: string; url: string }[] = [
  { id: "lc-129-2004", name: "Lei Orgânica e Estatuto da Polícia Civil do Acre", act: "LC 129/2004", url: "https://legis.ac.gov.br/detalhar/674" },
  { id: "lc-39-1993", name: "Estatuto dos Servidores Públicos do Acre", act: "LC 39/1993", url: "https://legis.ac.gov.br/detalhar/110" },
  { id: "lei-2250-2009", name: "Plano de Cargos, Carreiras e Remuneração da PC-AC", act: "Lei 2.250/2009", url: "https://legis.ac.gov.br/detalhar/417-0" },
  { id: "lei-14735-2023", name: "Lei Orgânica Nacional das Polícias Civis", act: "Lei 14.735/2023", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm" },
  { id: "constituicao-ac", name: "Constituição do Estado do Acre", act: "Constituição estadual de 1989", url: "https://legis.ac.gov.br/detalhar_constituicao" },
];
export const FEDERAL_CONSTITUTION_URL = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
