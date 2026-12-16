import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen, ListChecks, Target } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import conteudo from "@/data/estudoPcAcConteudo.json";
import { loadPoliceMapping, type Item } from "@/components/dashboard/PoliceMappingStudy";
import { areaDe } from "@/components/dashboard/PrioridadeEdital";
import "@/styles/investigador-panel.css";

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
const TIER = { maxima: "Prioridade máxima", alta: "Alta", media: "Média", baixa: "Baixa", sem: "Sem registro" } as const;
type Tier = keyof typeof TIER;
type DbTopic = { id: string; discipline: string; order: number; text: string };
type Local = { id: string; nome: string; item?: string };
const num = (n: number) => n.toLocaleString("pt-BR");
const isIdecan = (q: Item) => q.board.toUpperCase().includes("IDECAN");
const dedup = (rows: Item[]) => [...new Map(rows.map((q) => [q.fingerprint, q])).values()];
const subjects = (conteudo as unknown as { subjects: { id: string; topics?: Local[] }[]; topics: Local[] });
const localTopics = (id: string): Local[] => (id === "estatistica" ? subjects.topics : subjects.subjects.find((s) => s.id === id)?.topics ?? []);

function matchLocal(localId: string, t: DbTopic): Local | undefined {
  return localTopics(localId).find((l) => {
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
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");

  const byTopic = useMemo(() => {
    const m = new Map<string, Item[]>();
    for (const q of police.data ?? []) if (q.linked && q.edTopicId) m.set(q.edTopicId, [...(m.get(q.edTopicId) ?? []), q]);
    return m;
  }, [police.data]);

  const topicsOf = (localId: string) => {
    const list = (edital.data ?? []).filter((t) => areaDe(t.discipline) === localId).sort((a, b) => a.order - b.order);
    const rows = list.map((t) => {
      const items = byTopic.get(t.id) ?? [];
      const idecan = dedup(items.filter(isIdecan));
      const outras = dedup(items.filter((q) => !isIdecan(q)));
      const provas = new Set([...idecan, ...outras].map((q) => q.contest)).size;
      const score = 2 * idecan.length + outras.length + (idecan.length + outras.length ? 3 * provas : 0);
      const ready = [...idecan, ...outras].filter((q) => eligible.has(q.id) && !q.legal && !q.visual && q.documented && q.explanation);
      return { t, idecan, outras, provas, score, ready, local: matchLocal(localId, t) };
    });
    const ranked = rows.filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
    return rows.map((r) => {
      const i = ranked.indexOf(r);
      const p = i < 0 ? 1 : i / ranked.length;
      const tier: Tier = i < 0 ? "sem" : p < 0.15 ? "maxima" : p < 0.4 ? "alta" : p < 0.7 ? "media" : "baixa";
      return { ...r, tier };
    }).sort((a, b) => b.score - a.score || a.t.order - b.t.order);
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

  if (police.isPending || edital.isPending || trainer.loading) return <p role="status" className="ip-note">Montando o painel do edital…</p>;
  if (edital.isError || police.isError) return <div role="alert" className="ip-note">Não foi possível carregar o painel. <button type="button" onClick={() => { void edital.refetch(); void police.refetch(); }}>Tentar novamente</button></div>;

  const disc = disciplineId ? blocks.flatMap((b) => b.discs.map((d) => ({ ...d, block: b }))).find((d) => d.id === disciplineId) : undefined;

  if (disc) {
    const topics = topicsOf(disc.lid);
    return (
      <section className="ip" aria-label={disc.name}>
        <Link to="/dashboard/painel-investigador" search={{ d: undefined } as never} className="ip-back"><ArrowLeft aria-hidden="true" /> Todas as disciplinas</Link>
        <header className="ip-head"><p className="ip-eyebrow">{disc.block.title}</p><h1>{disc.name}</h1><p>≈ {disc.qs} questões na prova · {num(disc.idecan + disc.outras)} questões históricas mapeadas ({num(disc.idecan)} IDECAN · {num(disc.outras)} outras bancas). Assuntos ordenados pelo que mais foi cobrado.</p></header>
        {!topics.length && (
          <ul className="ip-cards">
            {localTopics(disc.lid).map((l, i) => (
              <li key={l.id} className="ip-card" data-tier="sem">
                <div className="ip-card-top"><span className="ip-rank">{i + 1}</span><span className="ip-tier" data-tier="sem">Sem histórico mapeado</span></div>
                <h3>{l.nome}</h3>
                <div className="ip-actions"><Link to="/dashboard/estudo-pc-acre" search={{ area: disc.lid, topic: l.id } as never} className="ip-btn"><BookOpen aria-hidden="true" /> Estudar teoria</Link></div>
              </li>
            ))}
          </ul>
        )}
        <ul className="ip-cards">
          {topics.map((r, i) => {
            const ids = [...r.idecan, ...r.outras].filter((q) => r.ready.includes(q)).slice(0, 50).map((q) => q.id);
            return (
              <li key={r.t.id} className="ip-card" data-tier={r.tier}>
                <div className="ip-card-top"><span className="ip-rank">{i + 1}</span><span className="ip-tier" data-tier={r.tier}>{TIER[r.tier]}</span></div>
                <h3>{r.t.text}</h3>
                <p className="ip-meta">{num(r.idecan.length)} IDECAN · {num(r.outras.length)} outras bancas · {r.provas} prova(s)</p>
                <div className="ip-actions">
                  <Link to="/dashboard/estudo-pc-acre" search={(r.local ? { area: disc.lid, topic: r.local.id } : { area: disc.lid }) as never} className="ip-btn"><BookOpen aria-hidden="true" /> Estudar teoria</Link>
                  {ids.length ? (
                    <Link to="/dashboard/question-trainer" search={{ policeIds: ids.join(","), source: "official", limit: String(Math.min(50, ids.length)), go: "1" } as never} className="ip-btn ip-btn--p"><ListChecks aria-hidden="true" /> Questões ({ids.length})</Link>
                  ) : <span className="ip-none">Sem questões liberadas</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <section className="ip" aria-label="Painel do Investigador">
      <header className="ip-head"><p className="ip-eyebrow"><Target aria-hidden="true" /> PC-AC · Oficial Investigador · IDECAN</p><h1>Painel do Investigador</h1><p>Blocos do edital ordenados pelo peso na prova. Escolha uma disciplina para ver os assuntos por grau de cobrança, estudar a teoria e resolver até 50 questões cronometradas.</p></header>
      {blocks.map((b) => (
        <section key={b.key} className="ip-block" data-k={b.key}>
          <header><h2>{b.title}</h2><span>{b.pct}% da prova · {b.points} pontos</span></header>
          <div className="ip-bar" aria-hidden="true"><span style={{ width: `${b.pct}%` }} /></div>
          <ul className="ip-discs">
            {b.discs.map((d) => (
              <li key={d.id}>
                <Link to="/dashboard/painel-investigador" search={{ d: d.id } as never} className="ip-disc">
                  <b>{d.name}</b>
                  <small>≈ {d.qs} questões · {d.count || localTopics(d.lid).length} assuntos</small>
                  <small>{num(d.idecan + d.outras)} questões históricas{d.top ? ` · ${d.top} de prioridade máxima` : ""}</small>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="ip-note">Prioridade = quanto a IDECAN e as demais bancas de Polícia Civil cobraram o assunto (IDECAN pesa o dobro) somado à recorrência em provas distintas. É orientação de estudo, não previsão. O bloco específico tem 60 questões; o edital não divide por disciplina, então o valor é estimado.</p>
    </section>
  );
}
