import "@/styles/subject-insights-panel.css";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllRows } from "@/lib/catalog";
import { trainingPeriodRows } from "@/lib/dailyStudyActivity";
import { disciplineSetupSearch } from "@/lib/practiceLink";
import { analyzeSubject, MIN_SAMPLE, type SubjectRow, type TopicLevel } from "@/lib/subjectInsights";

const LEVEL_LABEL: Record<TopicLevel, string> = {
  strong: "Forte",
  regular: "Regular",
  weak: "Fraco",
  few: "Poucos dados",
};
const fmtSec = (s: number | null) =>
  s === null ? "—" : s >= 90 ? `${Math.round(s / 60)} min` : `${Math.round(s)} s`;

const norm = (v: string | null | undefined) => (v ?? "").trim();

/** Respostas antigas não guardaram o assunto: busca no acervo (assunto cobrado, subassunto ou item do edital). */
export async function fillTopics(rows: SubjectRow[], subject: string): Promise<SubjectRow[]> {
  const isMissing = (r: SubjectRow) => !norm(r.topic) || norm(r.topic) === norm(subject);
  const ids = [...new Set(rows.filter(isMissing).map((r) => r.question_id).filter(Boolean))];
  if (!ids.length) return rows;
  const found = new Map<string, string>();
  const syllabusIds = new Set<string>();
  const pendingSyllabus: Array<[string, string]> = [];
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += 120) chunks.push(ids.slice(i, i + 120));
  const safe = async (fn: () => PromiseLike<unknown>) => {
    try {
      await fn();
    } catch {
      /* tabela ou coluna indisponível: segue sem este complemento */
    }
  };
  await Promise.all(
    chunks.flatMap((chunk) => [
      safe(async () => {
        const { data } = await supabase
          .from("board_exam_questions")
          .select("id,tested_topic,syllabus_topic_id")
          .in("id", chunk);
        for (const q of (data ?? []) as Array<{ id: string; tested_topic: string | null; syllabus_topic_id: string | null }>) {
          if (norm(q.tested_topic)) found.set(q.id, norm(q.tested_topic));
          else if (q.syllabus_topic_id) {
            pendingSyllabus.push([q.id, q.syllabus_topic_id]);
            syllabusIds.add(q.syllabus_topic_id);
          }
        }
      }),
      safe(async () => {
        const { data } = await supabase
          .from("curated_question_catalog")
          .select("id,subtopic")
          .in("id", chunk);
        for (const q of (data ?? []) as Array<{ id: string; subtopic: string | null }>)
          if (norm(q.subtopic)) found.set(q.id, norm(q.subtopic));
      }),
      safe(async () => {
        const { data } = await supabase
          .from("official_exam_questions")
          .select("id,syllabus_topic_id")
          .in("id", chunk);
        for (const q of (data ?? []) as Array<{ id: string; syllabus_topic_id: string | null }>)
          if (q.syllabus_topic_id && !found.has(q.id)) {
            pendingSyllabus.push([q.id, q.syllabus_topic_id]);
            syllabusIds.add(q.syllabus_topic_id);
          }
      }),
    ]),
  );
  if (syllabusIds.size) {
    const names = new Map<string, string>();
    const list = [...syllabusIds];
    await Promise.all(
      Array.from({ length: Math.ceil(list.length / 120) }, (_, i) => list.slice(i * 120, i * 120 + 120)).map((part) =>
        safe(async () => {
          const { data } = await supabase.from("syllabus_topics").select("id,topic_text").in("id", part);
          for (const t of (data ?? []) as Array<{ id: string; topic_text: string | null }>)
            if (norm(t.topic_text)) names.set(t.id, norm(t.topic_text));
        }),
      ),
    );
    for (const [qid, sid] of pendingSyllabus) {
      const name = names.get(sid);
      if (name && !found.has(qid)) found.set(qid, name);
    }
  }
  return rows.map((r) => (isMissing(r) && found.has(r.question_id) ? { ...r, topic: found.get(r.question_id) ?? null } : r));
}

export function SubjectInsightsPanel({
  userId,
  subject,
  period,
  day,
  setupFresh,
  onBack,
}: {
  userId: string;
  subject: string;
  period: Parameters<typeof trainingPeriodRows>[1];
  day: string;
  setupFresh: string;
  onBack: () => void;
}) {
  const query = useQuery({
    queryKey: ["subject-insights", userId, subject],
    staleTime: 15_000,
    queryFn: async () => {
      const data = await fetchAllRows<SubjectRow>((from, to) =>
        supabase
          .from("question_training_responses")
          .select("id,question_id,question_source,subject,is_correct,created_at,topic,response_seconds")
          .eq("user_id", userId)
          .eq("subject", subject)
          .order("created_at")
          .order("id")
          .range(from, to),
      );
      return fillTopics(data, subject);
    },
  });
  const rows = query.data ? trainingPeriodRows(query.data, period, day) : [];
  const a = analyzeSubject(rows);
  const spark = a.blocks;

  return (
    <div className="student-metric-panel__body sip" data-metric="subject">
      <div className="sip__top">
        <button type="button" className="sip__back" onClick={onBack}>
          <ArrowLeft aria-hidden="true" /> Voltar
        </button>
        <h3 title={subject}>{subject}</h3>
        <Link
          to="/dashboard/question-trainer"
          search={disciplineSetupSearch(subject, setupFresh)}
          className="sip__train"
        >
          Treinar <ArrowRight aria-hidden="true" />
        </Link>
      </div>

      {query.isLoading ? (
        <p role="status" className="student-metric-panel__empty">Analisando suas respostas…</p>
      ) : query.isError ? (
        <p role="alert" className="student-metric-panel__empty">
          Não foi possível carregar a análise desta disciplina.{" "}
          <button type="button" className="sip__back" onClick={() => query.refetch()}>Tentar novamente</button>
        </p>
      ) : !a.total ? (
        <p className="student-metric-panel__empty">Nenhuma resposta desta disciplina no período escolhido.</p>
      ) : (
        <>
          <div className="sip__kpis">
            <div><span>Questões</span><strong>{a.total}</strong></div>
            <div><span>Acerto</span><strong data-tone={a.accuracy >= 75 ? "ok" : a.accuracy < 55 ? "bad" : "warn"}>{a.accuracy}%</strong></div>
            <div><span>Acertos · Erros</span><strong>{a.correct} · {a.wrong}</strong></div>
            <div><span>Tempo médio</span><strong>{fmtSec(a.avgSeconds)}</strong></div>
            {spark.length >= 2 && (
              <div className="sip__evo">
                <span>Acerto a cada<br />10 respostas</span>
                <ol className="sip__bars" aria-label={`Acerto por bloco de 10 respostas: ${spark.join("%, ")}%`}>
                  {spark.slice(-8).map((v, i, arr) => {
                    const n = spark.length - arr.length + i;
                    return (
                      <li key={n} data-tone={v >= 75 ? "ok" : v < 55 ? "bad" : "warn"} title={`Respostas ${n * 10 + 1} a ${n * 10 + 10}: ${v}% de acerto`}>
                        <b>{v}%</b>
                        <u><i style={{ height: `${Math.max(v, 8)}%` }} /></u>
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}
          </div>

          <div className="sip__cols">
            <section aria-label="Desempenho por assunto">
              <h4>Assuntos <small>mais fracos primeiro · classifica com {MIN_SAMPLE}+ questões</small></h4>
              <ul className="sip__topics">
                {a.topics.map((t) => (
                  <li key={t.topic} data-level={t.level}>
                    <span className="sip__name" title={t.topic}>{t.topic}</span>
                    <span className="sip__bar" role="img" aria-label={`${t.accuracy}% de acerto, ${t.correct} acertos e ${t.wrong} erros`}>
                      <i style={{ width: `${t.accuracy}%` }} />
                    </span>
                    <b>{t.accuracy}%</b>
                    <small>{t.correct}✓ {t.wrong}✗ · {fmtSec(t.avgSeconds)}</small>
                    <em>{LEVEL_LABEL[t.level]}</em>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-label="Diagnóstico">
              <h4>Diagnóstico</h4>
              <ul className="sip__insights">
                {a.insights.map((i) => (
                  <li key={i.title} data-tone={i.tone}>
                    <strong>{i.title}</strong>
                    <p>{i.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
