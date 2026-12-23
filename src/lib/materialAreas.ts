// Fonte única dos nomes e das pontes do material didático (consolidação 2026-12-12).
// Um nome por tela, usado igual em menu, cartões, títulos e busca Ctrl+K:
// - "Material didático" é a área principal (hub /dashboard/material);
// - "Biblioteca" é a coleção de textos dentro dela (/dashboard/library);
// - "Legislação e súmulas" é a coleção de leis da Biblioteca;
// - "Leis especiais" é o localizador /dashboard/leis;
// - "Meu edital" é o edital geral (/dashboard/edital);
// - "Checklist do edital PC-AC" é o edital verticalizado por cargo;
// - "Estudo PC-AC" é a área interativa (teoria + questões + simuladores).
import { canonicalSubject } from "./subjects";

export const AREA_NAMES = {
  hub: "Material didático",
  library: "Biblioteca",
  lawsCollection: "Legislação e súmulas",
  lawFinder: "Leis especiais",
  myEdital: "Meu edital",
  pcAcChecklist: "Checklist do edital PC-AC",
  estudoPcAc: "Estudo PC-AC",
  planoHoje: "Plano de hoje",
  cronograma: "Agenda de estudos",
} as const;

/** Cursos autorais com guia na Biblioteca (antes duplicados no hub e em pcAcStudyResources). */
export interface SubjectGuide {
  id: "arquivologia" | "administracao-geral" | "administracao-publica";
  name: string;
  text: string;
  lessons: number;
  contestNote: string;
}
export const SUBJECT_GUIDES: SubjectGuide[] = [
  {
    id: "arquivologia",
    name: "Arquivologia",
    text: "Aulas do edital, em ordem de cobrança, com vídeos e peças visuais",
    lessons: 7,
    contestNote: "Oficial Investigador; Noções de Arquivologia para Papiloscopista",
  },
  {
    id: "administracao-geral",
    name: "Noções de Administração",
    text: "Planejamento, organização e controle",
    lessons: 15,
    contestNote: "Oficial Investigador",
  },
  {
    id: "administracao-publica",
    name: "Administração Pública",
    text: "Evolução e modelos de gestão",
    lessons: 6,
    contestNote: "Aprofundamento; verificar pertinência no edital",
  },
];
// Arquivologia tem uma única fonte de teoria: as aulas do Painel do Investigador (ver panelOnly.ts).
export const subjectGuideUrl = (id: SubjectGuide["id"]) =>
  id === "arquivologia" ? "/dashboard/painel-investigador?d=arquivologia" : `/dashboard/library?collection=subjects&guia=${id}#materiais-atualizados-pcac`;

/**
 * Ponte por disciplina entre as três teorias que coexistem (etapa 7, sem apagar nada):
 * texto na Biblioteca, guia/laboratório interativo PC-AC e treino no Estudo PC-AC.
 * Só entra disciplina com correspondência real conhecida; o resto não ganha link inventado.
 */
export interface DisciplineBridge {
  /** Nome canônico da disciplina (como aparece nos cartões). */
  name: string;
  /** Rota do guia interativo, quando existe. */
  guideRoute?: string;
  /** Área do Estudo PC-AC (search area), quando existe. */
  estudoArea?: string;
}
export const DISCIPLINE_BRIDGES: DisciplineBridge[] = [
  { name: "Língua Portuguesa", guideRoute: "/dashboard/portugues-pcac", estudoArea: "port" },
  { name: "Raciocínio Lógico", guideRoute: "/dashboard/raciocinio-pcac", estudoArea: "rl" },
  { name: "Informática", guideRoute: "/dashboard/informatica-pcac", estudoArea: "info" },
  { name: "Realidade do Acre", guideRoute: "/dashboard/realidade-acre-pcac", estudoArea: "acre" },
  { name: "Contabilidade", guideRoute: "/dashboard/contabilidade-pcac", estudoArea: "contabilidade" },
  { name: "Estatística", guideRoute: "/dashboard/estatistica-pcac", estudoArea: "estatistica" },
  { name: "Arquivologia", guideRoute: "/dashboard/arquivologia-pcac", estudoArea: "arquivologia" },
  { name: "Noções de Administração", guideRoute: "/dashboard/administracao-pcac", estudoArea: "adm" },
  { name: "Administração Pública", guideRoute: "/dashboard/administracao-pcac", estudoArea: "adm" },
  { name: "Direito Constitucional", guideRoute: "/dashboard/const-pcac", estudoArea: "const" },
  { name: "Direito Administrativo", guideRoute: "/dashboard/dadm-pcac", estudoArea: "dadm" },
  { name: "Direito Penal e Processual Penal", guideRoute: "/dashboard/penal-pcac", estudoArea: "penal" },
  { name: "Legislação Institucional", guideRoute: "/dashboard/leginst-pcac", estudoArea: "leginst" },
  { name: "Tecnologia da Informação e Segurança", guideRoute: "/dashboard/ti-seguranca-pcac", estudoArea: "ti" },
  { name: "Análise de Dados", guideRoute: "/dashboard/analise-dados-pcac", estudoArea: "analise" },
];

const norm = (value: string) =>
  canonicalSubject(value)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Ponte da disciplina pelo nome (aceita as grafias que o banco usa). */
export function disciplineBridge(name: string | undefined | null): DisciplineBridge | undefined {
  if (!name) return undefined;
  const key = norm(name);
  return DISCIPLINE_BRIDGES.find((bridge) => {
    const bridgeKey = norm(bridge.name);
    return key === bridgeKey || key.includes(bridgeKey) || bridgeKey.includes(key);
  });
}

/** Guia autoral da Biblioteca correspondente à disciplina, quando existe. */
export function subjectGuideFor(name: string | undefined | null): SubjectGuide | undefined {
  if (!name) return undefined;
  const key = norm(name);
  if (/arquivologia|gestao documental|protocolo documental|documentos arquivisticos/.test(key))
    return SUBJECT_GUIDES[0];
  if (/^(nocoes de )?administracao( geral)?$/.test(key) || /gestao de materiais|administracao de materiais/.test(key))
    return SUBJECT_GUIDES[1];
  if (/^(evolucao da )?administracao publica$/.test(key)) return SUBJECT_GUIDES[2];
  return undefined;
}
