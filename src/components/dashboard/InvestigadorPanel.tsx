import { PanelTools } from "@/components/dashboard/PanelTools";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Archive, BookOpen, Brain, BriefcaseBusiness, Calculator, ChartColumn,
  ChevronDown, ChevronsUpDown, Database, FileText, Landmark, MapPin, Monitor, Scale, Search,
  ShieldCheck, ScrollText, X, ChevronRight, ListChecks, Target } from "lucide-react";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import conteudo from "@/data/estudoPcAcConteudo.json";
import { TopicPanel } from "@/components/dashboard/TopicPanel";
import { LessonTheory } from "@/components/dashboard/EstudoPcAcNativo";
import { canonicalSubject } from "@/lib/subjects";
import { materialPracticePool, materialTopic } from "@/lib/materialPractice";
import { classifyTopic } from "@/lib/questionTopics";
import type { Question } from "@/lib/questionFormat";
import "@/styles/investigador-panel.css";
import "@/styles/painel-home.css";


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
const TIER = { maxima: "Prioridade máxima", alta: "Alta incidência", media: "Média incidência", baixa: "Baixa incidência", sem: "Sem registro" } as const;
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
const BLOCKS_KEY = "norte:painel-blocos:v1";
const BLOCO_ICON = { basicos: BookOpen, juridicos: Scale, especificos: Target } as const;
const num = (n: number) => n.toLocaleString("pt-BR");
const subjects = (conteudo as unknown as { subjects: { id: string; topics?: Local[] }[]; topics: Local[] });
const localTopics = (id: string): Local[] => (id === "estatistica" ? subjects.topics : subjects.subjects.find((s) => s.id === id)?.topics ?? []);

const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const words = (t: string) => new Set(fold(t).split(/[^a-z0-9]+/).filter((w) => w.length >= 5));
const isIdecan = (q: Question) => q.board.toUpperCase().includes("IDECAN");

/** Casa o rótulo de assunto da questão com UM assunto do edital: igualdade, inclusão ou palavras em comum. */
function bestLesson(lessons: Local[], label: string): number {
  const l = fold(label);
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
  const c = classifyTopic(q.subject, q.text);
  return c ? [c] : [];
};

type Sub = { id: string; text: string; lesson: Local | null; idecan: number; outras: number; autorais: number; provas: number; score: number; tier: Tier };
type DiscData = { subs: Sub[]; idecan: number; outras: number; autorais: number; outros: number };

function buildDiscipline(catalog: Question[], lid: string): DiscData {
  const subject = TREINO[lid] ?? lid;
  const lessons = localTopics(lid);
  const pool = materialPracticePool(catalog, { subject });
  const buckets = lessons.map(() => [] as Question[]);
  let outros = 0;
  for (const q of pool) {
    let idx = -1;
    for (const label of labelsOf(q)) { idx = bestLesson(lessons, materialTopic(subject, label)); if (idx >= 0) break; }
    if (idx >= 0) buckets[idx]!.push(q); else outros += 1;
  }
  const subs: Sub[] = lessons.map((lesson, i) => {
    const qs = buckets[i]!;
    const idecan = qs.filter((q) => q.source === "official" && isIdecan(q)).length;
    const outras = qs.filter((q) => q.source === "official" && !isIdecan(q)).length;
    const autorais = qs.filter((q) => q.source === "curated").length;
    const provas = new Set(qs.filter((q) => q.source === "official").map((q) => q.contest)).size;
    const score = 2 * idecan + outras + 0.5 * autorais + (idecan + outras ? 3 * provas : 0);
    return { id: lesson.id, text: lesson.nome, lesson, idecan, outras, autorais, provas, score, tier: "sem" as Tier };
  });
  const ranked = subs.filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
  for (const r of subs) {
    const i = ranked.indexOf(r);
    r.tier = i >= 0 ? (i / ranked.length < 0.15 ? "maxima" : i / ranked.length < 0.4 ? "alta" : i / ranked.length < 0.7 ? "media" : "baixa") : PRIO_TIER[r.lesson?.prio ?? ""] ?? "sem";
  }
  subs.sort((a, b) => b.score - a.score || (a.lesson?.nome ?? "").localeCompare(b.lesson?.nome ?? "", "pt-BR"));
  return {
    subs, outros,
    idecan: pool.filter((q) => q.source === "official" && isIdecan(q)).length,
    outras: pool.filter((q) => q.source === "official" && !isIdecan(q)).length,
    autorais: pool.filter((q) => q.source === "curated").length,
  };
}

export function InvestigadorPanel({ userId, disciplineId }: { userId: string; disciplineId: string | undefined }) {
  const trainer = useQuestionCatalog(userId, true);
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
  const [query, setQuery] = useState("");
  // Blocos começam retraídos; o último estado de cada um fica salvo neste aparelho.
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(BLOCKS_KEY) ?? "{}") as Record<string, boolean>; } catch { return {}; }
  });
  const setOpen = (next: Record<string, boolean>) => {
    setOpenMap(next);
    try { localStorage.setItem(BLOCKS_KEY, JSON.stringify(next)); } catch { /* sem armazenamento: só nesta sessão */ }
  };
  const [picked, setPicked] = useState<string | null>(null);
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
  useEffect(() => setPicked(null), [disciplineId]);

  // Um passo só por disciplina: cada questão vai para UM assunto do edital (sem misturar conteúdos).
  const data = useMemo(() => {
    const m = new Map<string, DiscData>();
    for (const b of cargo?.blocks ?? []) for (const d of b.disciplines) {
      const lid = LOCAL_ID[d.id] ?? d.id;
      m.set(lid, buildDiscipline(trainer.catalog, lid));
    }
    return m;
  }, [cargo, trainer.catalog]);

  const blocks = useMemo(() => (cargo?.blocks ?? []).map((b) => {
    const key = BLOCO.find(([re]) => re.test(b.title))?.[1] ?? "basicos";
    const discs = b.disciplines.map((d) => {
      const lid = LOCAL_ID[d.id] ?? d.id;
      const dd = data.get(lid);
      const qs = (QUESTOES[lid] ?? Math.round(60 / b.disciplines.length));
      return { id: d.id, lid, name: d.name, qs, idecan: dd?.idecan ?? 0, outras: dd?.outras ?? 0, autorais: dd?.autorais ?? 0,
        top: dd?.subs.filter((r) => r.tier === "maxima").length ?? 0, count: dd?.subs.length ?? 0 };
    }).sort((a, b) => b.qs - a.qs || b.idecan + b.outras - (a.idecan + a.outras));
    return { key, title: PESOS[key].label, ...PESOS[key], discs };
  }).sort((a, b) => b.pct - a.pct), [cargo, data]);

  const syncing = trainer.loading;
  const Bar = ({ crumb }: { crumb?: string }) => (
    <header className="pnl-bar">
      <Link to="/dashboard" className="pnl-home" aria-label="Voltar ao início"><ArrowLeft aria-hidden="true" /><span>Início</span></Link>
      <nav className="pnl-crumb" aria-label="Você está em">
        {crumb ? (<><Link to="/dashboard/painel-investigador" search={{ d: undefined } as never} className="pnl-crumb-root">Disciplinas</Link><ChevronRight aria-hidden="true" /><b>{crumb}</b></>) : (<b><Target aria-hidden="true" /> Painel do Investigador</b>)}
      </nav>
      {syncing && <span className="pnl-sync" role="status">Atualizando…</span>}
      <span className="pnl-tag">PC-AC · Oficial Investigador · IDECAN</span>
      <PanelTools />
    </header>
  );

  const disc = disciplineId ? blocks.flatMap((b) => b.discs.map((d) => ({ ...d, block: b }))).find((d) => d.id === disciplineId) : undefined;

  if (disc) {
    const dd = data.get(disc.lid) ?? { subs: [], idecan: 0, outras: 0, autorais: 0, outros: 0 };
    const rows = dd.subs;
    const max = Math.max(1, ...rows.map((r) => r.score));
    const sel = rows.find((r) => r.id === picked) ?? rows[0];
    const cols = TIER_ORDER.map((t) => ({ t, list: rows.filter((r) => r.tier === t) })).filter((c) => c.list.length);
    const merged = cols.length > 4 ? [...cols.slice(0, 3), { t: "baixa" as Tier, list: cols.slice(3).flatMap((c) => c.list) }] : cols;
    const subject = TREINO[disc.lid];
    const Detail = ({ r }: { r: Sub }) => (
      <>
        <header>
          <span className="pnl-chip" data-tier={r.tier}>{TIER[r.tier]}</span>
          <h3>{r.text}</h3>
          <p>{r.idecan + r.outras + r.autorais ? `${num(r.idecan)} IDECAN · ${num(r.outras)} outras bancas · ${num(r.autorais)} autorais${r.provas ? ` · ${r.provas} ${r.provas === 1 ? "prova" : "provas"}` : ""}` : "Sem questões mapeadas neste assunto ainda."}</p>
        </header>
        {r.lesson?.motivo && <p className="pnl-why">{r.lesson.motivo}</p>}
        {r.lesson?.macete && <p className="pnl-why"><em>Macete:</em> {r.lesson.macete}</p>}
        <TopicPanel key={disc.lid + r.id} subject={subject ?? disc.name} topicLabel={r.text} renderTheory={r.lesson?.teoria ? () => <LessonTheory html={r.lesson?.teoria ?? ""} /> : undefined} />
      </>
    );
    return (
      <div className="pnl" data-view="disc">
        <Bar crumb={disc.name} />
        <div className="pnl-kpis">
          <span><b>≈ {disc.qs}</b> na prova</span>
          <span><b>{rows.length}</b> assuntos</span>
          <span><b>{num(dd.idecan + dd.outras)}</b> históricas</span>
          <span><b>{num(dd.autorais)}</b> autorais</span>
          <em>{disc.block.title} · {disc.block.pct}%</em>
        </div>
        <div className="pnl-work">
          <div className="pnl-tiers" style={{ gridTemplateColumns: `repeat(${merged.length || 1}, minmax(0,1fr))` }}>
            {merged.map((c) => (
              <section key={c.t} className="pnl-tier" data-tier={c.t} aria-label={TIER[c.t]}>
                <h2><i aria-hidden="true" />{TIER[c.t]}<small>{c.list.length}</small></h2>
                <ul>
                  {c.list.map((r) => (
                    <li key={r.id} data-on={sel?.id === r.id}>
                      <button type="button" className="pnl-topic" data-tier={r.tier} data-on={sel?.id === r.id} onClick={() => setPicked(picked === r.id ? null : r.id)} aria-expanded={picked === r.id} aria-pressed={sel?.id === r.id}>
                        <span className="pnl-topic-t">{r.text}</span>
                        <span className="pnl-topic-m">{r.idecan + r.outras + r.autorais ? `${num(r.idecan)} IDECAN · ${num(r.outras)} outras · ${num(r.autorais)} autorais` : "Sem questões mapeadas"}</span>
                        <span className="pnl-meter" aria-hidden="true"><i style={{ width: `${Math.max(0, Math.round((100 * r.score) / max))}%` }} /></span>
                      </button>
                      {!wide && picked === r.id && <div className="pnl-inline" data-tier={r.tier}><Detail r={r} /></div>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          {wide && <aside className="pnl-detail" aria-label="Assunto selecionado" data-tier={sel?.tier}>
            {sel && <Detail r={sel} />}
          </aside>}
        </div>
      </div>
    );
  }

  const term = fold(query);
  const visible = blocks.map((b) => ({
    ...b,
    discs: b.discs.filter((d) => fold(b.title + " " + d.name).includes(term)),
  })).filter((b) => b.discs.length);
  const totals = blocks.reduce((t, b) => {
    for (const d of b.discs) { t.disc += 1; t.sub += d.count; t.hist += d.idecan + d.outras; t.aut += d.autorais; }
    return t;
  }, { disc: 0, sub: 0, hist: 0, aut: 0 });
  const anyOpen = blocks.some((b) => openMap[b.key]);
  return (
    <div className="pnl" data-view="home">
      <Bar />
      <div className="pnh-top">
        <div className="pnh-stats" aria-label="Resumo do edital">
          <span><b>{totals.disc}</b> disciplinas</span>
          <span><b>{num(totals.sub)}</b> assuntos</span>
          <span><b>{num(totals.hist)}</b> históricas</span>
          <span><b>{num(totals.aut)}</b> autorais</span>
        </div>
        <div className="pnl-find">
          <Search aria-hidden="true" />
          <input type="text" inputMode="search" aria-label="Buscar disciplina ou bloco"
            placeholder="Buscar disciplina ou bloco" value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}><X aria-hidden="true" /></button>}
        </div>
        {!term && (
          <button type="button" className="pnh-all" onClick={() => setOpen(Object.fromEntries(blocks.map((b) => [b.key, !anyOpen])))}>
            <ChevronsUpDown aria-hidden="true" />{anyOpen ? "Recolher todos os blocos" : "Expandir todos os blocos"}
          </button>
        )}
      </div>
      <div className="pnl-home-grid pnh-list">
        {!visible.length && <p role="status">Nenhuma disciplina encontrada. Tente outro nome ou limpe a busca.</p>}
        {visible.map((b) => {
          const open = Boolean(term) || Boolean(openMap[b.key]);
          const BIcon = BLOCO_ICON[b.key];
          const subs = b.discs.reduce((n, d) => n + d.count, 0);
          const hist = b.discs.reduce((n, d) => n + d.idecan + d.outras, 0);
          const aut = b.discs.reduce((n, d) => n + d.autorais, 0);
          return (
            <section key={b.key} className="pnh-block" data-k={b.key} data-open={open}>
              <h2>
                <button type="button" className="pnh-head" aria-expanded={open} aria-controls={`discs-${b.key}`}
                  disabled={Boolean(term)}
                  onClick={() => setOpen({ ...openMap, [b.key]: !openMap[b.key] })}>
                  <span className="pnh-ico"><BIcon aria-hidden="true" /></span>
                  <span className="pnh-ttl">
                    <b>{b.title}</b>
                    <small>{b.pct}% da prova · {b.points} pontos</small>
                  </span>
                  <span className="pnh-pct" aria-hidden="true">{b.pct}%</span>
                  {!term && <ChevronDown className="pnh-chev" aria-hidden="true" />}
                </button>
              </h2>
              <div className="pnh-share" aria-hidden="true"><i style={{ width: `${b.pct}%` }} /></div>
              {!open && (
                <div className="pnh-peek">
                  <p>{b.discs.length} {b.discs.length === 1 ? "disciplina" : "disciplinas"} · {num(subs)} assuntos · {num(hist)} históricas · {num(aut)} autorais</p>
                  <ul>
                    {b.discs.map((d) => {
                      const Icon = DISC_ICON[d.lid] ?? BookOpen;
                      return <li key={d.id}><Icon aria-hidden="true" />{d.name}</li>;
                    })}
                  </ul>
                </div>
              )}
              <ul id={`discs-${b.key}`} className="pnh-discs" hidden={!open}>
                {b.discs.map((d) => {
                  const Icon = DISC_ICON[d.lid] ?? BookOpen;
                  const history = d.idecan + d.outras;
                  return (
                    <li key={d.id}>
                      <Link to="/dashboard/painel-investigador" search={{ d: d.id } as never} className="pnh-disc">
                        <span className="pnh-dh">
                          <span className="pnh-sym"><Icon aria-hidden="true" /></span>
                          <b>{d.name}</b>
                          <ChevronRight aria-hidden="true" />
                        </span>
                        <span className="pnh-chips">
                          <span>{d.count} {d.count === 1 ? "assunto" : "assuntos"}</span>
                          {d.top > 0 && <span className="pnh-pri">{d.top} {d.top === 1 ? "prioritário" : "prioritários"}</span>}
                          <span>≈ {d.qs} questões</span>
                        </span>
                        <span className="pnh-bank">
                          <span><strong>{num(history)}</strong> {history === 1 ? "histórica" : "históricas"}</span>
                          <span><strong>{num(d.autorais)}</strong> {d.autorais === 1 ? "autoral" : "autorais"}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
