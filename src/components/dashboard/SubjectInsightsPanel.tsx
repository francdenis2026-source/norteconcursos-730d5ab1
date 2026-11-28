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
    queryFn: () =>
      fetchAllRows<SubjectRow>((from, to) =>
        supabase
          .from("question_training_responses")
          .select("id,question_id,question_source,subject,is_correct,created_at,topic,response_seconds")
          .eq("user_id", userId)
          .eq("subject", subject)
          .order("created_at")
          .order("id")
          .range(from, to),
      ),
  });
  const rows = query.data ? trainingPeriodRows(query.data, period, day) : [];
  const a = analyzeSubject(rows);
  const spark = a.blocks;
  const points = spark.map((v, i) => `${spark.length === 1 ? 50 : (i / (spark.length - 1)) * 100},${40 - (v / 100) * 36 - 2}`).join(" ");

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
          </div>

          <section aria-label="Desempenho por assunto">
            <h4>Desempenho por assunto <small>mais fracos primeiro · mínimo de {MIN_SAMPLE} questões para classificar</small></h4>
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

          {spark.length >= 2 && (
            <section aria-label="Evolução do acerto">
              <h4>Evolução <small>acerto a cada 10 respostas</small></h4>
              <svg className="sip__spark" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label={`Acerto por bloco: ${spark.join("%, ")}%`}>
                <line x1="0" x2="100" y1="20" y2="20" />
                <polyline points={points} />
              </svg>
            </section>
          )}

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
        </>
      )}
    </div>
  );
}
