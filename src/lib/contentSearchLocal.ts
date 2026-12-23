// Parte local da busca de conteúdo do Ctrl+K (sem banco): disciplinas, guias, leis da curadoria e áreas.
import { searchLaws } from "./lawFinder";
import { DISCIPLINE_BRIDGES, SUBJECT_GUIDES } from "./materialAreas";
import { normalizeNavigationText } from "./navigationSearch";
import { panelOnlyLink } from "./panelOnly";

export interface ContentHit {
  key: string;
  label: string;
  hint: string;
  kind: "material" | "lei" | "disciplina";
  href: string;
  search?: Record<string, string>;
  params?: Record<string, string>;
}

/** Disciplinas e guias conhecidos sem ir ao banco (resposta imediata). */
export function localContentHits(query: string): ContentHit[] {
  const text = normalizeNavigationText(query);
  if (text.length < 2) return [];
  const hits: ContentHit[] = [];
  for (const bridge of DISCIPLINE_BRIDGES) {
    if (!normalizeNavigationText(bridge.name).includes(text)) continue;
    const panel = panelOnlyLink(bridge.name);
    if (panel) {
      hits.push({ key: `disciplina:${bridge.name}`, label: bridge.name, hint: "Disciplina · Aulas do Painel do Investigador", kind: "disciplina", href: "/dashboard/painel-investigador", search: { d: panel.d } });
      continue;
    }
    hits.push({
      key: `disciplina:${bridge.name}`,
      label: bridge.name,
      hint: "Disciplina · Material didático",
      kind: "disciplina",
      href: "/dashboard/disciplinas",
      search: { d: bridge.name },
    });
  }
  for (const guide of SUBJECT_GUIDES) {
    if (!normalizeNavigationText(guide.name).includes(text)) continue;
    if (hits.some((hit) => hit.label === guide.name)) continue;
    hits.push({
      key: `guia:${guide.id}`,
      label: guide.name,
      hint: `Biblioteca · ${guide.lessons} aulas`,
      kind: "disciplina",
      href: "/dashboard/library",
      search: { collection: "subjects", guia: guide.id },
    });
  }
  for (const { row } of searchLaws(query).slice(0, 5)) {
    hits.push({
      key: `lei:${row.slug}`,
      label: row.nickname,
      hint: `${row.kind !== "Outro" && row.numberLabel ? `${row.kind} ${row.numberLabel}` : row.group} · Leis especiais`,
      kind: "lei",
      href: "/dashboard/legal-course/$slug",
      params: { slug: row.slug },
    });
  }
  return hits.slice(0, 10);
}

/** Atalhos de área quando o aluno digita o nome da área ("material", "biblioteca"). */
export function areaContentHits(query: string): ContentHit[] {
  const text = normalizeNavigationText(query);
  const hits: ContentHit[] = [];
  if ("material didatico materiais".includes(text) && text.length >= 3)
    hits.push({
      key: "area:material",
      label: "Material didático",
      hint: "Disciplinas, legislação, vídeos e guias",
      kind: "disciplina",
      href: "/dashboard/material",
    });
  if ("biblioteca".includes(text) && text.length >= 3)
    hits.push({
      key: "area:biblioteca",
      label: "Biblioteca",
      hint: "Textos de estudo por disciplina e legislação",
      kind: "disciplina",
      href: "/dashboard/library",
      search: { collection: "subjects" },
    });
  return hits;
}
