// Motor "o que estudar agora" para o Plano de estudo PC-AC (src/components/dashboard/PlanoEstudoPcAc.tsx,
// rota /dashboard/plano-estudo-pcac) — hoje a tela PRIMÁRIA/canônica do cronograma PC-AC (cronograma.tsx
// redireciona para ela quando não há cronograma genérico), e por isso o "plano que o usuário personalizou"
// que o widget flutuante deve seguir, em vez do cronograma genérico por edital (que só existe se o aluno
// criou um explicitamente) ou do gerador antigo pcAcreMasterPlan.ts/user_study_plan_configs (que autosalva
// sozinho ao só abrir uma tela de cargo — não é uma escolha real do aluno).
//
// Puro (sem React/Supabase): espelha deliberadamente a lógica de montagem de dias de PlanoEstudoPcAc.tsx
// (DADOS/montarDias/retimar/Horario) para abrir sempre exatamente o mesmo dia e os mesmos horários que a
// tela real mostra. Qualquer mudança nessa lógica em PlanoEstudoPcAc.tsx deve ser espelhada aqui.
import dados from "@/data/planoEstudoPcAc.json";
import { minutosDoBloco, tipoDoBloco, type TipoBloco } from "./planoBloco";

export type PlanoBloco = {
  t: string;
  k: string;
  x: string;
  m: string | null;
  c: boolean;
  tp?: string;
  tpd?: number;
};
type PlanoDia = { wd: string; s: PlanoBloco[]; f: number };
type PlanoDados = { dias: PlanoDia[]; areas: Record<string, string> };
const DADOS = dados as unknown as PlanoDados;

/** Área de estudo (edital verticalizado) da matéria do bloco, para `destinoDoBloco` abrir o
 * assunto marcado direto — mesmo mapeamento que PlanoEstudoPcAc.tsx usa (`DADOS.areas[m]`). */
export function areaDoBloco(materia: string | null): string | undefined {
  return materia ? DADOS.areas[materia] : undefined;
}

export const PLANO_KEYS = { start: "pcac-plano-start", horario: "pcac-plano-horario" } as const;

export type PlanoHorario = { inicio: string; fim: string; bloco: number; pausa: number; almoco: number };
export const PLANO_HORARIO_PADRAO: PlanoHorario = { inicio: "08:00", fim: "22:00", bloco: 120, pausa: 15, almoco: 75 };
const hhmm = (min: number) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

const DIA_MS = 86_400_000;
/** Dia da prova; o cronograma termina na véspera (mesmas datas de PlanoEstudoPcAc.tsx). */
const PROVA = Date.UTC(2027, 1, 28);
const FIM = PROVA - DIA_MS;
export const PLANO_INICIO_PADRAO = Date.UTC(2026, 11, 1);

/** Refaz os horários de cada dia a partir da preferência do aluno; o conteúdo dos blocos não muda. */
function retimar(dias: PlanoDia[], h: PlanoHorario): PlanoDia[] {
  const padrao = h.inicio === PLANO_HORARIO_PADRAO.inicio && h.bloco === PLANO_HORARIO_PADRAO.bloco && h.pausa === PLANO_HORARIO_PADRAO.pausa && h.almoco === PLANO_HORARIO_PADRAO.almoco;
  if (padrao) return dias;
  const minutos = (valor: string, reserva: number) => {
    const [a, b] = valor.split(":");
    const hh = Number(a);
    const mm = Number(b);
    return (Number.isFinite(hh) ? hh : reserva) * 60 + (Number.isFinite(mm) ? mm : 0);
  };
  const base = minutos(h.inicio, 8);
  const limite = Math.max(base + 60, minutos(h.fim, 22));
  return dias.map((d) => {
    const blocos = d.s.filter((b) => b.c).length;
    const almocos = d.s.filter((b) => !b.c && /almo/i.test(b.x)).length;
    const pausas = d.s.filter((b) => !b.c && !/almo/i.test(b.x)).length;
    const livre = limite - base - almocos * h.almoco - pausas * h.pausa;
    const bloco = h.bloco > 0 ? h.bloco : Math.max(30, Math.floor(livre / Math.max(1, blocos) / 5) * 5);
    let t = base;
    return {
      ...d,
      s: d.s.map((b) => {
        if (b.c) { const ini = t; t += bloco; return { ...b, t: `${hhmm(ini)}–${hhmm(t)}` }; }
        const almoco = /almo/i.test(b.x);
        const ini = t;
        t += almoco ? h.almoco : h.pausa;
        return { ...b, t: hhmm(ini), x: almoco ? b.x : `Pausa de ${h.pausa} min` };
      }),
    };
  });
}

/** O plano sempre cabe entre o início escolhido e a prova: tira dias de revisão e, se faltar, dias da fase 1. */
function montarDias(inicio: number): PlanoDia[] {
  let dias = DADOS.dias.map((d) => ({ ...d, s: d.s.map((b) => ({ ...b })) }));
  const disponiveis = Math.floor((FIM - inicio) / DIA_MS) + 1;
  if (disponiveis >= 12 && disponiveis < dias.length) {
    let faltam = dias.length - disponiveis;
    const indices = (fase: number) =>
      dias.map((d, i) => (d.f === fase && !d.s.some((x) => /Simulado/i.test(x.x)) ? i : -1)).filter((i) => i >= 0);
    const escolher = (arr: number[], k: number) => {
      const n = Math.max(0, Math.min(k, arr.length - 3));
      const out: number[] = [];
      for (let q = 0; q < n; q++) {
        const idx = arr[Math.floor(((q + 0.5) * arr.length) / n)];
        if (idx !== undefined) out.push(idx);
      }
      return out;
    };
    let tirar = escolher(indices(2), faltam);
    faltam -= tirar.length;
    if (faltam > 0) tirar = tirar.concat(escolher(indices(1), faltam));
    const set = new Set(tirar);
    dias = dias.filter((_, i) => !set.has(i));
  } else if (disponiveis > dias.length) {
    const base = dias.map((d, i) => (d.f === 2 && !d.s.some((x) => /Simulado/i.test(x.x)) ? i : -1)).filter((i) => i >= 0);
    const fonte = base.length ? base : dias.map((_, i) => i);
    const sobra = disponiveis - dias.length;
    const inserir = new Map<number, PlanoDia[]>();
    for (let q = 0; q < sobra; q++) {
      const alvo = fonte[q % fonte.length]!;
      const copia = dias[alvo]!;
      const lista = inserir.get(alvo) ?? [];
      lista.push({ ...copia, s: copia.s.map((b) => ({ ...b })) });
      inserir.set(alvo, lista);
    }
    dias = dias.flatMap((d, i) => [d, ...(inserir.get(i) ?? [])]);
  }
  return dias;
}

/** Início salvo pelo aluno (localStorage `pcac-plano-start`, mesma chave de PlanoEstudoPcAc.tsx), ou o padrão. */
export function lerPlanoInicio(): number {
  try {
    const salvo = window.localStorage.getItem(PLANO_KEYS.start);
    const parsed = salvo ? Date.parse(`${salvo}T00:00:00Z`) : NaN;
    return Number.isNaN(parsed) ? PLANO_INICIO_PADRAO : parsed;
  } catch {
    return PLANO_INICIO_PADRAO;
  }
}

export function lerPlanoHorario(): PlanoHorario {
  try {
    const raw = window.localStorage.getItem(PLANO_KEYS.horario);
    return raw ? { ...PLANO_HORARIO_PADRAO, ...(JSON.parse(raw) as Partial<PlanoHorario>) } : PLANO_HORARIO_PADRAO;
  } catch {
    return PLANO_HORARIO_PADRAO;
  }
}

/** Dias do plano (conteúdo + horários) para o início e a preferência de horário dados. */
export function montarPlanoDias(inicio: number, horario: PlanoHorario): PlanoDia[] {
  return retimar(montarDias(inicio), horario);
}

/** Índice de hoje no plano (mesma conta de `hoje`/`hojeNoPlano` em PlanoEstudoPcAc.tsx). */
export function indiceDoDia(inicio: number, hojeInicioMs: number): number {
  return Math.round((hojeInicioMs - inicio) / DIA_MS);
}

export interface PlanoTimelineBlock {
  bloco: PlanoBloco;
  tipo: TipoBloco | null;
  startMin: number;
  endMin: number;
}

/** Blocos de hoje (e os de ontem que ainda não acabaram à meia-noite), em minutos absolutos do dia de hoje. */
export function buildPlanoTimeline(diaHoje: PlanoDia | null, diaOntem: PlanoDia | null): PlanoTimelineBlock[] {
  const out: PlanoTimelineBlock[] = [];
  if (diaOntem) {
    for (const bloco of diaOntem.s) {
      const [ini, fim] = minutosDoBloco(bloco.t);
      if (fim > 1440) out.push({ bloco, tipo: bloco.c ? tipoDoBloco(bloco) : null, startMin: ini - 1440, endMin: fim - 1440 });
    }
  }
  if (diaHoje) {
    for (const bloco of diaHoje.s) {
      const [ini, fim] = minutosDoBloco(bloco.t);
      out.push({ bloco, tipo: bloco.c ? tipoDoBloco(bloco) : null, startMin: ini, endMin: fim });
    }
  }
  return out.sort((a, b) => a.startMin - b.startMin);
}

export type PlanoScheduleStatus =
  | { state: "estudando" | "pausa"; current: PlanoTimelineBlock; remainingMin: number; next: PlanoTimelineBlock | null }
  | { state: "antes"; next: PlanoTimelineBlock }
  | { state: "concluido" }
  | { state: "vazio" };

export function locatePlanoNow(timeline: PlanoTimelineBlock[], nowMin: number): PlanoScheduleStatus {
  if (timeline.length === 0) return { state: "vazio" };
  for (let i = 0; i < timeline.length; i++) {
    const block = timeline[i]!;
    if (nowMin >= block.startMin && nowMin < block.endMin) {
      const next = timeline[i + 1] ?? null;
      return {
        state: block.bloco.c ? "estudando" : "pausa",
        current: block,
        remainingMin: Math.max(0, block.endMin - nowMin),
        next,
      };
    }
  }
  const next = timeline.find((b) => b.startMin > nowMin) ?? null;
  if (next) return { state: "antes", next };
  return { state: "concluido" };
}
