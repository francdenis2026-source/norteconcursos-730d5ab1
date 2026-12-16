import { PanelTools } from "@/components/dashboard/PanelTools";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, ListChecks, Target } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import conteudo from "@/data/estudoPcAcConteudo.json";
import { loadPoliceMapping, type Item } from "@/components/dashboard/PoliceMappingStudy";
import { areaDe } from "@/components/dashboard/PrioridadeEdital";
import { canonicalSubject } from "@/lib/subjects";
import "@/styles/investigador-panel.css";

/** Questões autorais de treino contam para a disciplina do edital mesmo quando o nome varia ("Noções de…", "Direito Penal" etc.). */
const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function pertenceDisciplina(subject: string, disciplina: string): boolean {
  const s = semAcento(canonicalSubject(subject));
  const d = semAcento(canonicalSubject(disciplina));
  if (s === d) return true;
  if (d.includes("penal e processual penal")) return /^(direito )?(penal|processual penal)$|^legislacao penal/.test(s) || s.includes("penal e processual penal");
  if (d.startsWith("analise de dados")) return s.startsWith("analise de dados");
  if (d.includes("acre")) return s.includes("acre");
  if (d.startsWith("contabilidade")) return s.startsWith("contabilidade geral") || s === "contabilidade";
  if (d.includes("administracao")) return /^(nocoes de )?administracao/.test(s);
  if (d.startsWith("tecnologia da informacao")) return s.startsWith("tecnologia da informacao");
  if (d.includes("legislacao institucional")) return s.startsWith("legislacao institucional");
  return false;
}

const EDITION = "d936c29e-89fd-4242-8041-0842eed5ca2c";
const LOCAL_ID: Record<string, string> = {
  portugues: "port", "raciocinio-logico": "rl", informatica: "info", "realidade-acre": "acre",
  "nocoes-constitucional": "const", "nocoes-administrativo": "dadm", "nocoes-penal-processual": "penal",
  "legislacao-institucional-nocoes": "leginst", "contabilidade-analise-financeira": "contabilidade",
  estatistica: "estatistica", arquivologia: "arquivologia", "tecnologia-informacao-seguranca": "ti",
  "analise-dados": "analise", "nocoes-administracao": "adm",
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
type DbTopic = { id: string; discipline: string; order: number; text: string };
type Local = { id: string; nome: string; item?: string; prio?: string; motivo?: string; macete?: string };
const TREINO: Record<string, string> = {
  port: "Língua Portuguesa", rl: "Raciocínio Lógico", info: "Noções de Informática", acre: "Realidade do Acre",
  const: "Direito Constitucional", dadm: "Direito Administrativo", penal: "Direito Penal e Processual Penal", leginst: "Legislação Institucional",
  contabilidade: "Contabilidade Geral e Análise Financeira", estatistica: "Estatística", arquivologia: "Arquivologia",
  ti: "Tecnologia da Informação e Segurança da Informação", analise: "Análise de Dados e Informações", adm: "Noções de Administração",
};
const num = (n: number) => n.toLocaleString("pt-BR");
const isIdecan = (q: Item) => q.board.toUpperCase().includes("IDECAN");
const dedup = (rows: Item[]) => [...new Map(rows.map((q) => [q.fingerprint, q])).values()];
const subjects = (conteudo as unknown as { subjects: { id: string; topics?: Local[] }[]; topics: Local[] });
const localTopics = (id: string): Local[] => (id === "estatistica" ? subjects.topics : subjects.subjects.find((s) => s.id === id)?.topics ?? []);

function matchLocals(localId: string, t: DbTopic): Local[] {
  return localTopics(localId).filter((l) => {
    const item = (l.item ?? "").trim();
    if (/^\d+(\s*,\s*\d+)*$/.test(item)) return item.split(",").some((n) => Number(n.trim()) === t.order);
    if (/^\d+(\.\d+)+$/.test(item)) return new RegExp(`(^|\\s)${item.replace(/\./g, "\\.")}(\\s|$)`).test(t.text);
    return false;
  });
}

async function loadTopics(): Promise<DbTopic[]> {
  const rows = await fetchAllRows<Record<string, unknown>>((from, to) =>
    supabase.from("syllabus_topics").select("id,discipline,topic_order,topic_text").eq("edition_id", EDITION).eq("content_status", "current").order("id").range(from, to) as never);
  return rows.map((r) => ({ id: String(r["id"]), discipline: String(r["discipline"]), order: Number(r["topic_order"]), text: String(r["topic_text"]) }));
}

export function InvestigadorPanel({ userId, disciplineId }: { userId: string; disciplineId: string | undefined }) {
  const police = useQuery({ queryKey: ["police-mapping-study-v1", userId], queryFn: loadPoliceMapping, staleTime: 60000 });
  const edital = useQuery({ queryKey: ["investigador-edital-topics-v1"], queryFn: loadTopics, staleTime: 300000 });
  const trainer = useQuestionCatalog(userId, true);
  const eligible = useMemo(() => new Set(trainer.catalog.filter((q) => q.table === "board_exam_questions" && q.source === "official" && !q.preliminaryKey).map((q) => q.id)), [trainer.catalog]);
  const autorais = useMemo(() => trainer.catalog.filter((q) => q.source === "curated"), [trainer.catalog]);
  const autoraisDe = (nome: string) => autorais.filter((q) => pertenceDisciplina(q.subject, nome)).length;
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
  const [picked, setPicked] = useState<string | null>(null);

  // Modo painel: ocupa a janela inteira, sem barra de menus; a página não rola.
  useEffect(() => {
    document.documentElement.classList.add("pnl-lock");
    return () => document.documentElement.classList.remove("pnl-lock");
  }, []);
  useEffect(() => setPicked(null), [disciplineId]);

  const byTopic = useMemo(() => {
    const m = new Map<string, Item[]>();
    for (const q of police.data ?? []) if (q.linked && q.edTopicId) m.set(q.edTopicId, [...(m.get(q.edTopicId) ?? []), q]);
    return m;
  }, [police.data]);

  type Row = { id: string; text: string; idecan: Item[]; outras: Item[]; provas: number; score: number; ready: Item[]; locals: Local[]; tier: Tier; order: number };
  const topicsOf = (localId: string): Row[] => {
    const list = (edital.data ?? []).filter((t) => areaDe(t.discipline) === localId).sort((a, b) => a.order - b.order);
    const locals = localTopics(localId);
    const used = new Set<string>();
    const rows = list.map((t) => {
      const items = byTopic.get(t.id) ?? [];
      const idecan = dedup(items.filter(isIdecan));
      const outras = dedup(items.filter((q) => !isIdecan(q)));
      const provas = new Set([...idecan, ...outras].map((q) => q.contest)).size;
      const score = 2 * idecan.length + outras.length + (idecan.length + outras.length ? 3 * provas : 0);
      const ready = [...idecan, ...outras].filter((q) => eligible.has(q.id) && !q.legal && !q.visual && q.documented && q.explanation);
      const ls = matchLocals(localId, t);
      ls.forEach((l) => used.add(l.id));
      return { id: t.id, text: t.text, idecan, outras, provas, score, ready, locals: ls, order: t.order, tier: "sem" as Tier };
    });
    const ranked = rows.filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
    const out: Row[] = rows.map((r) => {
      const i = ranked.indexOf(r);
      const p = i < 0 ? 1 : i / ranked.length;
      return { ...r, tier: (i < 0 ? "sem" : p < 0.15 ? "maxima" : p < 0.4 ? "alta" : p < 0.7 ? "media" : "baixa") as Tier };
    });
    if (!rows.length) {
      // Sem edital no banco: cada assunto local vira um conteúdo, ordenado pela prioridade editorial.
      for (const [i, l] of locals.entries())
        out.push({ id: l.id, text: l.nome, idecan: [], outras: [], provas: 0, score: 0, ready: [], locals: [l], order: i, tier: PRIO_TIER[l.prio ?? ""] ?? "sem" });
    } else {
      const rest = locals.filter((l) => !used.has(l.id));
      if (rest.length) out.push({ id: "__outros__", text: "Outros assuntos da disciplina", idecan: [], outras: [], provas: 0, score: 0, ready: [], locals: rest, order: 9999, tier: "sem" });
    }
    return out.sort((a, b) => b.score - a.score || a.order - b.order);
  };

  const blocks = useMemo(() => (cargo?.blocks ?? []).map((b) => {
    const key = BLOCO.find(([re]) => re.test(b.title))?.[1] ?? "basicos";
    const discs = b.disciplines.map((d) => {
      const lid = LOCAL_ID[d.id] ?? d.id;
      const rows = topicsOf(lid);
      const qs = (QUESTOES[lid] ?? Math.round(60 / b.disciplines.length));
      const idecan = rows.reduce((a, r) => a + r.idecan.length, 0);
      const outras = rows.reduce((a, r) => a + r.outras.length, 0);
      return { id: d.id, lid, name: d.name, qs, idecan, outras, top: rows.filter((r) => r.tier === "maxima").length, count: rows.length };
    }).sort((a, b) => b.qs - a.qs || b.idecan + b.outras - (a.idecan + a.outras));
    return { key, title: PESOS[key].label, ...PESOS[key], discs };
  }).sort((a, b) => b.pct - a.pct), [cargo, edital.data, byTopic, eligible]); // eslint-disable-line react-hooks/exhaustive-deps

  const Bar = ({ crumb }: { crumb?: string }) => (
    <header className="pnl-bar">
      <Link to="/dashboard" className="pnl-home" aria-label="Voltar ao início"><ArrowLeft aria-hidden="true" /> Início</Link>
      <nav className="pnl-crumb" aria-label="Você está em">
        {crumb ? (<><Link to="/dashboard/painel-investigador" search={{ d: undefined } as never}>Painel do Investigador</Link><ChevronRight aria-hidden="true" /><b>{crumb}</b></>) : (<b><Target aria-hidden="true" /> Painel do Investigador</b>)}
      </nav>
      {syncing && <span className="pnl-sync" role="status">Atualizando contagens…</span>}
      <span className="pnl-tag">PC-AC · Oficial Investigador · IDECAN</span>
      <PanelTools />
    </header>
  );

  const syncing = police.isPending || edital.isPending || trainer.loading;
  if (edital.isError || police.isError) return <div className="pnl"><Bar /><div role="alert" className="pnl-note">Não foi possível carregar o painel. <button type="button" onClick={() => { void edital.refetch(); void police.refetch(); }}>Tentar de novo</button></div></div>;

  const disc = disciplineId ? blocks.flatMap((b) => b.discs.map((d) => ({ ...d, block: b }))).find((d) => d.id === disciplineId) : undefined;

  if (disc) {
    const rows = topicsOf(disc.lid);
    const max = Math.max(1, ...rows.map((r) => r.score));
    const sel = rows.find((r) => r.id === picked) ?? rows[0];
    const cols = TIER_ORDER.map((t) => ({ t, list: rows.filter((r) => r.tier === t) })).filter((c) => c.list.length);
    // Baixa e "sem registro" dividem a última coluna quando a disciplina é pequena.
    const merged = cols.length > 4 ? [...cols.slice(0, 3), { t: "baixa" as Tier, list: cols.slice(3).flatMap((c) => c.list) }] : cols;
    const ids = sel ? [...sel.idecan, ...sel.outras].filter((q) => sel.ready.includes(q)).slice(0, 50).map((q) => q.id) : [];
    return (
      <div className="pnl" data-view="disc">
        <Bar crumb={disc.name} />
        <div className="pnl-kpis">
          <span><b>≈ {disc.qs}</b> questões na prova</span>
          <span><b>{rows.length}</b> conteúdos do edital</span>
          <span><b>{num(disc.idecan + disc.outras)}</b> questões históricas</span>
          <span><b>{num(disc.idecan)}</b> da IDECAN</span>
          <span><b>{num(autoraisDe(disc.name))}</b> autorais de treino</span>
          <em>{disc.block.title} · {disc.block.pct}% da prova</em>
        </div>
        <div className="pnl-work">
          <div className="pnl-tiers" style={{ gridTemplateColumns: `repeat(${merged.length || 1}, minmax(0,1fr))` }}>
            {merged.map((c) => (
              <section key={c.t} className="pnl-tier" data-tier={c.t} aria-label={TIER[c.t]}>
                <h2><i aria-hidden="true" />{TIER[c.t]}<small>{c.list.length}</small></h2>
                <ul>
                  {c.list.map((r) => (
                    <li key={r.id}>
                      <button type="button" className="pnl-topic" data-tier={r.tier} data-on={sel?.id === r.id} onClick={() => setPicked(r.id)} aria-pressed={sel?.id === r.id}>
                        <span className="pnl-topic-t">{r.text}</span>
                        <span className="pnl-topic-m">{r.idecan.length + r.outras.length ? `${num(r.idecan.length)} IDECAN · ${num(r.outras.length)} outras` : `${r.locals.length} assunto${r.locals.length === 1 ? "" : "s"}`}</span>
                        <span className="pnl-meter" aria-hidden="true"><i style={{ width: `${Math.max(6, Math.round((100 * r.score) / max))}%` }} /></span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <aside className="pnl-detail" aria-label="Assuntos do conteúdo selecionado" data-tier={sel?.tier}>
            {sel && (
              <>
                <header>
                  <span className="pnl-chip" data-tier={sel.tier}>{TIER[sel.tier]}</span>
                  <h3>{sel.text}</h3>
                  <p>{sel.idecan.length + sel.outras.length ? `${num(sel.idecan.length)} IDECAN · ${num(sel.outras.length)} outras bancas · ${sel.provas} prova(s)` : "Sem histórico mapeado para este conteúdo."}</p>
                  {ids.length ? (
                    <Link to="/dashboard/question-trainer" search={{ policeIds: ids.join(","), source: "official", limit: String(Math.min(50, ids.length)), go: "1" } as never} className="pnl-btn pnl-btn--gold"><ListChecks aria-hidden="true" /> Treinar {Math.min(50, ids.length)} questões do conteúdo</Link>
                  ) : null}
                </header>
                <h4>Assuntos para estudar</h4>
                <ul className="pnl-micro">
                  {sel.locals.map((l) => (
                    <li key={l.id} className="pnl-m" data-tier={PRIO_TIER[l.prio ?? ""] ?? "sem"}>
                      <b>{l.nome}</b>
                      {l.motivo && <small>{l.motivo}</small>}
                      {l.macete && <small><em>Macete:</em> {l.macete}</small>}
                      <span>
                        <Link to="/dashboard/estudo-pc-acre" search={{ area: disc.lid, topic: l.id } as never} className="pnl-btn"><BookOpen aria-hidden="true" /> Estudar</Link>
                        <Link to="/dashboard/question-trainer" search={{ studySubject: TREINO[disc.lid], materialTopic: l.nome } as never} className="pnl-btn pnl-btn--ghost"><ListChecks aria-hidden="true" /> Treinar</Link>
                      </span>
                    </li>
                  ))}
                  {!sel.locals.length && (
                    <li className="pnl-m"><b>Teoria em preparação</b><small>Este conteúdo ainda não tem aula própria. Treine as questões do histórico ou veja a disciplina completa.</small>
                      <span><Link to="/dashboard/estudo-pc-acre" search={{ area: disc.lid } as never} className="pnl-btn"><BookOpen aria-hidden="true" /> Abrir a disciplina</Link></span></li>
                  )}
                </ul>
                <footer className="pnl-foot">
                  <Link to="/dashboard/estudo-pc-acre" search={{ area: disc.lid } as never} className="pnl-btn pnl-btn--ghost"><BookOpen aria-hidden="true" /> Teoria da disciplina</Link>
                  <Link to="/dashboard/question-trainer" search={{ studySubject: TREINO[disc.lid] } as never} className="pnl-btn pnl-btn--ghost"><ListChecks aria-hidden="true" /> Treinar a disciplina</Link>
                </footer>
              </>
            )}
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="pnl" data-view="home">
      <Bar />
      <div className="pnl-home-grid">
        {blocks.map((b) => (
          <section key={b.key} className="pnl-block" data-k={b.key} style={{ ["--w" as string]: b.pct }}>
            <header><h2>{b.title}</h2><span>{b.pct}% da prova · {b.points} pts</span></header>
            <div className="pnl-bar2" aria-hidden="true"><i style={{ width: `${b.pct}%` }} /></div>
            <ul className="pnl-discs" style={{ ["--cols" as string]: b.discs.length > 4 ? 2 : 1 }}>
              {b.discs.map((d) => {
                const hist = d.idecan + d.outras;
                return (
                  <li key={d.id}>
                    <Link to="/dashboard/painel-investigador" search={{ d: d.id } as never} className="pnl-disc">
                      <span className="pnl-disc-q">≈ {d.qs} questões</span>
                      <b>{d.name}</b>
                      <small>{d.count || localTopics(d.lid).length} conteúdos{d.top ? ` · ${d.top} de prioridade máxima` : ""}</small>
                      <small>{num(hist)} históricas{d.idecan ? ` · ${num(d.idecan)} IDECAN` : ""} · {num(autoraisDe(d.name))} autorais</small>
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
