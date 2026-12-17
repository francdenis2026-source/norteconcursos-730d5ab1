import { PanelTools } from "@/components/dashboard/PanelTools";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Archive, Columns2, ListChecks, BookOpen, Brain, BriefcaseBusiness, Calculator, ChartColumn,
  Database, FileText, Landmark, MapPin, Monitor, Scale,
  ShieldCheck, ScrollText, ChevronRight, Target } from "lucide-react";
import { hydrateQuestionTexts, useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import conteudo from "@/data/estudoPcAcConteudo.json";
import { TopicPanel } from "@/components/dashboard/TopicPanel";
import { LessonTheory } from "@/components/dashboard/EstudoPcAcNativo";
import { supabase } from "@/integrations/supabase/client";
import { indexCatalog, type InvestigatorItem, type MappedQuestion, originKeys, origins, originOf, type Origin } from "@/lib/investigatorCatalog";
import { questionIdentity } from "@/lib/questionIdentity";
import { useQuery } from "@tanstack/react-query";
import { materialPracticePool, materialTopic } from "@/lib/materialPractice";
import { classifyTopic } from "@/lib/questionTopics";
import type { Question } from "@/lib/questionFormat";
import "@/styles/investigador-panel.css";
import "@/styles/painel-home.css";
import { DisciplineContents, InvestigatorDesk, type DeskBlock } from "@/components/dashboard/InvestigatorDesk";
import { fetchAllRows } from "@/lib/catalog";


const LOCAL_ID: Record<string, string> = {
  portugues: "port", "raciocinio-logico": "rl", informatica: "info", "realidade-acre": "acre",
  "nocoes-constitucional": "const", "nocoes-administrativo": "dadm", "nocoes-penal-processual": "penal",
  "legislacao-institucional-nocoes": "leginst", "contabilidade-analise-financeira": "contabilidade",
  estatistica: "estatistica", arquivologia: "arquivologia", "tecnologia-informacao-seguranca": "ti",
  "analise-dados": "analise", "nocoes-administracao": "adm",
};
const DISC_ICON: Record<string, typeof BookOpen> = {
  port: BookOpen, rl: Brain, info: Monitor, acre: MapPin,
  const: Landmark, dadm: FileText, penal: Scale, leginst: ScrollText,
  contabilidade: Calculator, estatistica: ChartColumn, arquivologia: Archive,
  ti: ShieldCheck, analise: Database, adm: BriefcaseBusiness,
};
const BLOCO: [RegExp, "basicos" | "juridicos" | "especificos"][] = [[/b[aá]sic/i, "basicos"], [/jur[ií]d/i, "juridicos"], [/espec/i, "especificos"]];
const PESOS = {
  basicos: { points: 24, pct: 15, label: "Conhecimentos básicos" },
  juridicos: { points: 16, pct: 10, label: "Conhecimentos jurídicos" },
  especificos: { points: 120, pct: 75, label: "Conhecimentos específicos (peso 2)" },
} as const;
const QUESTOES: Record<string, number> = { port: 6, rl: 6, info: 8, acre: 4, const: 3, dadm: 3, penal: 6, leginst: 4 };
const TIER = { maxima: "Prioridade máxima", alta: "Alta incidência", media: "Média incidência", baixa: "Baixa incidência", sem: "Sem classificação" } as const;
const TIER_ORDER = ["maxima", "alta", "media", "baixa", "sem"] as const;
const PRIO_TIER: Record<string, Tier> = { maxima: "maxima", alta: "alta", media: "media", "média": "media", baixa: "baixa" };
type Tier = keyof typeof TIER;
type Local = { id: string; nome: string; teoria?: string; item?: string; prio?: string; motivo?: string; macete?: string };
const TREINO: Record<string, string> = {
  port: "Língua Portuguesa", rl: "Raciocínio Lógico", info: "Noções de Informática", acre: "Realidade do Acre",
  const: "Direito Constitucional", dadm: "Direito Administrativo", penal: "Direito Penal e Processual Penal", leginst: "Legislação Institucional",
  contabilidade: "Contabilidade Geral e Análise Financeira", estatistica: "Estatística", arquivologia: "Arquivologia",
  ti: "Tecnologia da Informação e Segurança da Informação", analise: "Análise de Dados e Informações", adm: "Noções de Administração",
};
const SHORT = { basicos: "Básicos", juridicos: "Jurídicos", especificos: "Específicos" } as const;
/** Página de teoria de cada disciplina do edital. */
const MATERIAL: Record<string, string> = Object.fromEntries(Object.entries({
  port: "portugues", rl: "raciocinio", info: "informatica", acre: "realidade-acre", const: "const", dadm: "dadm", penal: "penal",
  leginst: "leginst", contabilidade: "contabilidade", estatistica: "estatistica", arquivologia: "arquivologia", ti: "ti-seguranca",
  analise: "analise-dados", adm: "administracao",
}).map(([lid, slug]) => [lid, `/dashboard/${slug}-pcac`]));
const num = (n: number) => n.toLocaleString("pt-BR");
const subjects = (conteudo as unknown as { subjects: { id: string; topics?: Local[] }[]; topics: Local[] });
const localTopics = (id: string): Local[] => (id === "estatistica" ? subjects.topics : subjects.subjects.find((s) => s.id === id)?.topics ?? []);

const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const words = (t: string) => new Set(fold(t).split(/[^a-z0-9]+/).filter((w) => w.length >= 5));
function totals(pool: Question[]) {
  let idecan = 0, outras = 0, autorais = 0;
  for (const q of pool) {
    const bucket = originOf(q);
    if (bucket === "authored") autorais++;
    else if (bucket === "pc" || bucket === "idecan") idecan++;
    else outras++;
  }
  return { idecan, outras, autorais };
}

function StudyPool({ items, origin, subject, row, userId }: {
  items: Question[]; origin: Origin; subject: string; row: Sub; userId: string;
}) {
  const result = useQuery({
    queryKey: ["investigator-practice", userId, origin, subject, row.id, items.map(questionIdentity)],
    enabled: items.length > 0,
    staleTime: 3 * 60_000,
    retry: 1,
    queryFn: async () => {
      const full = await hydrateQuestionTexts(items);
      if (full.some(q => !q.text.trim())) throw new Error("Carregamento incompleto");
      // Nos cadernos da Bahia, a seta de implicação foi extraída na área privada da fonte.
      const readable = full.map(q => q.table === "board_exam_questions" && q.contest.startsWith("PC BA ") && q.year === "2022" &&
          (q.itemNumber === 11 || q.itemNumber === 14) && q.text.includes("\uf0e0")
        ? { ...q, text: q.text.replaceAll("\uf0e0", "→") } : q);
      return materialPracticePool(readable, {});
    },
  });
  if (items.length && result.isError) return <p role="alert">Não foi possível carregar as questões. <button type="button" onClick={() => void result.refetch()}>Tentar novamente</button></p>;
  if (items.length && !result.data) return <p role="status">Conferindo enunciados e alternativas…</p>;
  const pool = result.data ?? [];
  return <>
    {pool.length ? <TopicPanel subject={subject} topicLabel={row.text} selection={{ pool, origin }} />
      : <p>Este conteúdo ainda não tem questões nesta origem.</p>}
  </>;
}

type StudyMode = "both" | "theory" | "questions";
const MODE_KEY = "norte:painel-estudo";

/** Passo 3: teoria e questões do conteúdo, juntas ou uma de cada vez. */
function TopicStudy({ row, disc, subject, origin, userId, syncing, wide, previous, next }: {
  row: Sub; disc: { id: string; key: string }; subject: string; origin: Origin; userId: string; syncing: boolean; wide: boolean;
  previous: Sub | undefined; next: Sub | undefined;
}) {
  const theory = row.lesson?.teoria;
  const [mode, setMode] = useState<StudyMode>(() => {
    try { return (localStorage.getItem(MODE_KEY) as StudyMode | null) ?? "both"; } catch { return "both"; }
  });
  const choose = (value: StudyMode) => {
    setMode(value);
    try { localStorage.setItem(MODE_KEY, value); } catch { /* preferência opcional */ }
  };
  // Em tela estreita não há lado a lado: começa pela teoria.
  const current: StudyMode = !theory ? "questions" : mode === "both" && !wide ? "theory" : mode;
  const go = (to: Sub | undefined, label: string, Icon: typeof ArrowLeft) => to && (
    <Link to="/dashboard/painel-investigador" search={{ d: disc.id, a: to.id } as never} aria-label={`${label}: ${to.text}`} title={to.text}>
      <Icon aria-hidden="true" />
    </Link>
  );
  return (
    <div className="idk idk-study" data-k={disc.key} data-mode={current}>
      <header>
        <div>
          <h1>{row.text}</h1>
          <p>{row.id.startsWith("+") ? "Conteúdo complementar" : TIER[row.tier]}{row.items.length ? `, ${num(row.items.length)} questões` : ""}{row.provas ? ` de ${row.provas} ${row.provas === 1 ? "prova" : "provas"} e autorais` : ""}</p>
        </div>
        {theory && (
          <div className="idk-mode" role="group" aria-label="O que mostrar">
            <button type="button" aria-pressed={current === "theory"} onClick={() => choose("theory")}><BookOpen aria-hidden="true" /> Teoria</button>
            <button type="button" aria-pressed={current === "both"} onClick={() => choose("both")}><Columns2 aria-hidden="true" /> Lado a lado</button>
            <button type="button" aria-pressed={current === "questions"} onClick={() => choose("questions")}><ListChecks aria-hidden="true" /> Questões</button>
          </div>
        )}
        <nav aria-label="Outros conteúdos">{go(previous, "Conteúdo anterior", ArrowLeft)}{go(next, "Próximo conteúdo", ArrowRight)}</nav>
      </header>
      <div className="idk-split">
        {theory && (
          <section className="idk-theory" aria-label="Teoria" hidden={current === "questions"}>
            {row.lesson?.motivo && <p className="idk-tip">{row.lesson.motivo}</p>}
            {row.lesson?.macete && <p className="idk-tip"><b>Macete:</b> {row.lesson.macete}</p>}
            <LessonTheory html={theory} />
          </section>
        )}
        <section className="idk-questions" aria-label="Questões" hidden={current === "theory"}>
          {syncing && !row.items.length ? <p role="status">Carregando as questões…</p>
            : <StudyPool key={origin + ":" + row.id} items={row.items} origin={origin} subject={subject} row={row} userId={userId} />}
        </section>
      </div>
    </div>
  );
}

/** Casa o rótulo de assunto da questão com UM assunto do edital: igualdade, inclusão ou palavras em comum. */
function bestLesson(lessons: Local[], label: string): number {
  const l = fold(label);
  if (!l) return -1;
  const lw = words(label);
  let best = -1, bestScore = 0;
  lessons.forEach((lesson, i) => {
    const n = fold(lesson.nome);
    let score = 0;
    if (n === l) score = 100;
    else if (n.includes(l) || l.includes(n)) score = 50;
    else for (const w of words(lesson.nome)) if (lw.has(w)) score += 5;
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}
const labelsOf = (q: Question): string[] => {
  const explicit = [q.testedTopic, q.subtopic].filter((v): v is string => !!v && v !== "Sem microtema");
  if (explicit.length) return explicit;
  if (!q.text) return [];
  const c = classifyTopic(q.subject, q.text);
  return c ? [c] : [];
};

type Sub = { items: Question[]; id: string; text: string; lesson: Local | null; idecan: number; outras: number; autorais: number; provas: number; score: number; tier: Tier };
type DiscData = { subs: Sub[]; idecan: number; outras: number; autorais: number };

function buildDiscipline(pool: MappedQuestion[], lid: string): DiscData {
  const subject = TREINO[lid] ?? lid;
  const extras = Array.from(new Set(pool.map(q => q.panelTopic)
    .filter((key): key is string => !!key?.startsWith("+")))).sort();
  const lessons: Local[] = [...localTopics(lid), ...extras.map(key => ({
    id: key, nome: "Complementar · " + key.slice(1),
  }))];

  const buckets = lessons.map(() => [] as Question[]);
  const unmatched: Question[] = [];
  for (const q of pool) {
    let idx = q.panelTopic ? lessons.findIndex(l => l.id === q.panelTopic) : -1;
    if (!q.panelTopic) for (const label of labelsOf(q)) { idx = bestLesson(lessons, materialTopic(subject, label)); if (idx >= 0) break; }
    if (idx >= 0) buckets[idx]!.push(q); else unmatched.push(q);
  }
  const groups = lessons.map((lesson, i) => ({ lesson, qs: buckets[i]! }));
  if (unmatched.length) groups.push({ lesson: { id: lid + "_pending", nome: "Revisão geral · sem assunto definido" }, qs: unmatched });
  const subs: Sub[] = groups.map(({ lesson, qs }) => {
    const { idecan, outras, autorais } = totals(qs);
    const provas = new Set(qs.filter((q) => originOf(q) !== "authored").map((q) => q.contest)).size;
    const score = 2 * idecan + outras + 0.5 * autorais + (idecan + outras ? 3 * provas : 0);
    return { items: qs, id: lesson.id, text: lesson.nome, lesson, idecan, outras, autorais, provas, score, tier: "sem" as Tier };
  });
  const ranked = subs.filter((r) => r.score > 0 && !r.id.endsWith("_pending") && !r.id.startsWith("+")).sort((a, b) => b.score - a.score);
  for (const r of subs) {
    const i = ranked.indexOf(r);
    r.tier = i >= 0 ? (i / ranked.length < 0.15 ? "maxima" : i / ranked.length < 0.4 ? "alta" : i / ranked.length < 0.7 ? "media" : "baixa") : PRIO_TIER[r.lesson?.prio ?? ""] ?? "sem";
  }
  subs.sort((a, b) => b.score - a.score || (a.lesson?.nome ?? "").localeCompare(b.lesson?.nome ?? "", "pt-BR"));
  return { subs, ...totals(pool) };
}

export function InvestigadorPanel({ userId, disciplineId, topicId }: { userId: string; disciplineId: string | undefined; topicId?: string | undefined }) {
  const trainer = useQuestionCatalog(userId, true);
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
  const [origin, setOrigin] = useState<Origin>(() => {
    try { return originKeys.find(k => k === sessionStorage.getItem("pcac-origin")) ?? "all"; }
    catch { return "all"; }
  });
  const mapping = useQuery({
    queryKey: ["investigator-map-v1", userId],
    staleTime: 5 * 60_000,
    retry: 1,
    queryFn: async ({ signal }) => {
      const { data, error } = await supabase.from("pcac_investigator_items" as never)
        .select("question_id,representative_id,topic_key").abortSignal(signal);
      if (error) throw error;
      if (!data?.length) throw new Error("Mapeamento indisponível");
      return data as unknown as InvestigatorItem[];
    },
  });
  const indexed = useMemo(() => indexCatalog(mapping.data ? trainer.catalog : [], TREINO, mapping.data ?? []),
    [trainer.catalog, mapping.data]);
  // Primeira resposta do aluno em cada questão: base do progresso e do acerto por disciplina.
  const mine = useQuery({
    queryKey: ["investigator-progress", userId],
    staleTime: 60_000,
    queryFn: async () => {
      const rows = await fetchAllRows<{ question_id: string; is_correct: boolean }>((from, to) => supabase.from("question_first_answers" as never)
        .select("question_id,is_correct").eq("user_id", userId).order("answered_at").order("question_id").range(from, to) as never);
      return new Map(rows.map((r) => [r.question_id, r.is_correct]));
    },
  });
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 1001px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1001px)");
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Modo painel: ocupa a janela inteira, sem barra de menus; a página não rola no desktop.
  useEffect(() => {
    document.documentElement.classList.add("pnl-lock");
    return () => document.documentElement.classList.remove("pnl-lock");
  }, []);

  // Um passo só por disciplina: cada questão vai para UM assunto do edital (sem misturar conteúdos).
  const data = useMemo(() => {
    const m = new Map<string, DiscData>();
    for (const b of cargo?.blocks ?? []) for (const d of b.disciplines) {
      const lid = LOCAL_ID[d.id] ?? d.id;
      m.set(lid, buildDiscipline((indexed.get(lid) ?? []).filter(x => origin === "all" || x.origin === origin).map(x => x.q), lid));
    }
    return m;
  }, [cargo, indexed, origin]);

  const blocks = useMemo(() => (cargo?.blocks ?? []).map((b) => {
    const key = BLOCO.find(([re]) => re.test(b.title))?.[1] ?? "basicos";
    const discs = b.disciplines.map((d) => {
      const lid = LOCAL_ID[d.id] ?? d.id;
      const dd = data.get(lid);
      const qs = (QUESTOES[lid] ?? Math.round(60 / b.disciplines.length));
      return { id: d.id, lid, name: d.name, qs, idecan: dd?.idecan ?? 0, outras: dd?.outras ?? 0, autorais: dd?.autorais ?? 0,
        top: dd?.subs.filter((r) => r.tier === "maxima").length ?? 0, count: localTopics(lid).length };
    }).sort((a, b) => b.qs - a.qs || b.idecan + b.outras - (a.idecan + a.outras));
    return { key, title: PESOS[key].label, ...PESOS[key], discs };
  }).sort((a, b) => b.pct - a.pct), [cargo, data]);

  const syncing = trainer.loading || mapping.isPending;
  const Bar = ({ crumb, parent, stats }: { crumb?: string; parent?: string; stats?: ReactNode }) => (
    <header className="pnl-bar">
      <Link to="/dashboard" className="pnl-home" aria-label="Voltar ao início"><ArrowLeft aria-hidden="true" /><span>Início</span></Link>
      <nav className="pnl-crumb" aria-label="Você está em">
        {crumb ? (<><Link to="/dashboard/painel-investigador" search={{ d: undefined } as never} className="pnl-crumb-root">Disciplinas</Link><ChevronRight aria-hidden="true" />{parent && <><Link to="/dashboard/painel-investigador" search={{ d: parent } as never} className="pnl-crumb-root">{crumb}</Link><ChevronRight aria-hidden="true" /><b>Estudar</b></>}{!parent && <b>{crumb}</b>}</>) : (<b><Target aria-hidden="true" /> Painel do Investigador</b>)}
      </nav>
      {syncing && <span className="pnl-sync" role="status">Atualizando…</span>}
      {stats ?? <span className="pnl-tag">PC-AC · Oficial Investigador · IDECAN</span>}
      <PanelTools />
    </header>
  );

  const disc = disciplineId ? blocks.flatMap((b) => b.discs.map((d) => ({ ...d, block: b }))).find((d) => d.id === disciplineId) : undefined;

  const scope = disc ? [disc] : blocks.flatMap(b => b.discs);
  const counts = new Map<Origin, number>();
  for (const d of scope) for (const x of indexed.get(d.lid) ?? []) {
    counts.set(x.origin, (counts.get(x.origin) ?? 0) + 1);
    counts.set("all", (counts.get("all") ?? 0) + 1);
  }
  const filter = <div className="pnl-origin">
    <label>Origem
      <select value={origin} onChange={e => {
        const value = e.target.value as Origin;
        setOrigin(value);
        try { sessionStorage.setItem("pcac-origin", value); } catch { /* armazenamento indisponível */ }
      }}>
        {originKeys.map(k => <option key={k} value={k}>{origins[k]} · {syncing ? "…" : num(counts.get(k) ?? 0)}</option>)}
      </select>
    </label>
    {trainer.error || mapping.isError ? <span role="alert">Falha ao carregar. <button type="button" onClick={() => { void trainer.reload(); void mapping.refetch(); }}>Recarregar</button></span>
      : <small role="status">{syncing ? "Atualizando acervo…" : "As provas policiais auditadas contam uma vez por questão. Temas complementares ficam separados do edital."}</small>}
  </div>;
  const desk: DeskBlock[] = blocks.map((b) => ({
    key: b.key, title: b.title.replace(/\s*\(.*\)$/, ""), short: SHORT[b.key], points: b.points, pct: b.pct, weight2: b.key === "especificos",
    discs: b.discs.map((d) => {
      const subs = data.get(d.lid)?.subs ?? [];
      const max = Math.max(1, ...subs.map((r) => r.score));
      const answered = (items: Question[]) => {
        let n = 0, ok = 0;
        for (const q of items) {
          const hit = mine.data?.get(q.id);
          if (hit !== undefined) { n++; if (hit) ok++; }
        }
        return mine.data ? { done: n, right: ok } : { done: null, right: null };
      };
      return {
        id: d.id, name: d.name, subject: TREINO[d.lid] ?? d.name, icon: DISC_ICON[d.lid] ?? BookOpen, material: MATERIAL[d.lid],
        exam: d.qs, topicsCount: d.count, history: d.idecan + d.outras, authored: d.autorais,
        topics: subs.map((r) => ({ id: r.id, text: r.text, tier: r.tier, tierLabel: r.id.startsWith("+") ? "Complementar" : TIER[r.tier], weight: Math.round((100 * r.score) / max), questions: r.items.length, history: r.idecan + r.outras, hasTheory: !!r.lesson?.teoria, ...answered(r.items) })),
        ...answered(subs.flatMap((r) => r.items)),
      };
    }),
  }));
  if (disc) {
    const rows = data.get(disc.lid)?.subs ?? [];
    const at = topicId ? rows.findIndex((r) => r.id === topicId) : -1;
    const row = rows[at];
    const block = desk.find((b) => b.key === disc.block.key)!;
    const entry = block.discs.find((d) => d.id === disc.id)!;
    return (
      <div className="pnl" data-view="steps">
        <Bar crumb={disc.name} {...(row ? { parent: disc.id } : {})} />
        {row ? <TopicStudy key={row.id} row={row} disc={{ id: disc.id, key: disc.block.key }} subject={TREINO[disc.lid] ?? disc.name} origin={origin} userId={userId} syncing={syncing} wide={wide}
          previous={rows[at - 1]} next={rows[at + 1]} />
          : <DisciplineContents disc={entry} block={block} originFilter={filter} syncing={syncing} />}
      </div>
    );
  }

  const sum = (pick: (d: DeskBlock["discs"][number]) => number) => desk.reduce((n, b) => n + b.discs.reduce((m, d) => m + pick(d), 0), 0);
  const answered = sum((d) => d.done ?? 0);
  return (
    <div className="pnl" data-view="home">
      <Bar stats={
        <dl className="idk-stats">
          <div><dt>questões</dt><dd>{syncing ? "…" : num(sum((d) => d.history + d.authored))}</dd></div>
          <div><dt>respondidas</dt><dd>{syncing || !mine.data ? "…" : num(answered)}</dd></div>
          <div><dt>de acerto</dt><dd>{syncing || !mine.data ? "…" : answered ? `${Math.round((100 * sum((d) => d.right ?? 0)) / answered)}%` : "—"}</dd></div>
        </dl>
      } />
      <InvestigatorDesk blocks={desk} originFilter={filter} syncing={syncing} />
    </div>
  );
}
