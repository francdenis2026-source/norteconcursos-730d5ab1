import "@/styles/pcac-edital-pro.css";
import { StudyHubNav } from "@/components/dashboard/StudyHubNav";
import { PcAcCronogramaOficial } from "@/components/dashboard/PcAcCronogramaOficial";
import { PcAcCronogramaCard } from "@/components/dashboard/PcAcCronogramaCard";
import { examDaysLeft } from "@/lib/examClock";
import * as React from "react";
import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  BookOpen,
  BookOpenCheck,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  Download,
  PlayCircle,
  Scale,
  Share2,
  ShieldCheck,
  Users,
  GraduationCap,
  ListChecks, Layers, FileText, MapPin, Flame, Flag, Info,
} from "lucide-react";
import { findPcAcStudyResource, pcAcStudyResourceUrl } from "@/lib/pcAcStudyResources";
import { VideoWatchDialog, type WatchableVideo } from "@/components/media/VideoWatchDialog";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStatus } from "@/hooks/useDashboard";
import { usePerformanceOverview } from "@/hooks/usePerformanceOverview";
import { supabase } from "@/integrations/supabase/client";
import {
  pcAcVerticalCargos,
  type PcAcVerticalCargoId,
  type PcAcVerticalDiscipline,
} from "@/data/pcAcreVerticalizado";
import {
  pcAcVerticalCargo,
  pcAcVerticalCounts,
  pcAcVerticalDisciplineCounts,
  pcAcVerticalItemId,
  pcAcVerticalTopicStatus,
  readPcAcVerticalProgress,
  writePcAcVerticalProgress,
  type PcAcVerticalStatus,
} from "@/lib/pcAcreVerticalizado";
import { pcAcVerticalTopicGroups } from "@/lib/pcAcreTopicStructure";
import { PCAC_ITEM_TOPICS } from "@/data/pcAcItemTopics";
import {
  ensureStudyProgress,
  markStudied,
  pcAcChecklistProgressId,
  subscribeStudyProgress,
  unmarkStudied,
} from "@/lib/studyProgress";
import { pcAcDisciplineLink } from "@/lib/pcAcreVerticalLinks";
import { useEditalIncidence } from "@/hooks/useEditalIncidence";
import { IncidenceSeal } from "@/components/edital/IncidenceSeal";
import { incidenceBasis, type Incidence, type IncidenceItem } from "@/lib/topicIncidence";
import { TIER_STYLE } from "@/lib/editalRadar";
import { cn } from "@/lib/utils";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import { useMediaCatalog } from "@/lib/mediaStore";
import { relatedVideos } from "@/lib/relatedVideos";
import {
  PCAC_IDECAN_PRIORITY,
} from "@/data/pcAcreIdecanRadar";
import "@/styles/pcac-edital.css";
import "@/styles/pcac-edital-photo.css";
import "@/styles/pcac-edital-v2.css";
import { platformDate } from "@/lib/platformClock";

const CRONOGRAMA_ANCHOR = "pcac-cronograma";

const PCAC_DISCIPLINE_GUIDE: Record<string, string> = {
  "Língua Portuguesa": "Interpretação, tipologia textual, coesão, coerência, sintaxe, concordância, regência, crase, pontuação e reescrita.",
  "Raciocínio Lógico": "Proposições, conectivos, equivalências, negações, argumentação, conjuntos, análise combinatória, probabilidade e gráficos.",
  "Raciocínio Lógico-Matemático": "Lógica proposicional, porcentagem, razão, proporção, conjuntos, sequências, combinatória, probabilidade e interpretação de dados.",
  "Informática": "Windows e Linux, editores de texto, planilhas, internet, e-mail, nuvem, segurança da informação e redes.",
  "Tecnologia da Informação": "Segurança cibernética, malware, phishing, autenticação, criptografia, redes, LGPD, crimes digitais e resposta a incidentes.",
  "Direito Penal": "Aplicação da lei penal, teoria do crime, concurso de pessoas, penas, crimes contra a pessoa, patrimônio e administração pública.",
  "Direito Processual Penal": "Inquérito, ação penal, competência, provas, prisões, medidas cautelares, procedimentos, recursos e cadeia de custódia.",
  "Direito Constitucional": "Princípios fundamentais, direitos e garantias, organização do Estado, poderes, segurança pública e controle de constitucionalidade.",
  "Direito Administrativo": "Atos, poderes, agentes públicos, organização administrativa, responsabilidade civil, licitações, contratos e improbidade.",
  "Legislação Institucional": "Lei Orgânica Nacional das Polícias Civis, legislação da PC-AC, estatuto dos servidores, deveres, direitos e regime disciplinar.",
  "Direitos Humanos": "Tratados, dignidade, igualdade, grupos vulneráveis, uso da força, segurança pública e proteção internacional.",
  "Contabilidade": "Patrimônio, escrituração, contas, demonstrações contábeis, análise financeira e princípios de contabilidade.",
  "Estatística": "População e amostra, tabelas, gráficos, medidas de posição, dispersão, probabilidade e análise de dados.",
  "Arquivologia": "Gestão documental, classificação, avaliação, protocolo, arquivo corrente, intermediário e permanente.",
  "Análise de Dados e Informações": "Coleta, tratamento, validação, indicadores, correlação, visualização e interpretação para investigação.",
  "Administração": "Funções administrativas, planejamento, organização, direção, controle, gestão pública e processos.",
  "Realidade do Acre": "História, formação territorial, Revolução Acreana, geografia, economia, cultura, povos indígenas e segurança pública.",
  "Criminalística": "Local de crime, vestígios, cadeia de custódia, documentação pericial e métodos de investigação.",
  "Medicina Legal": "Traumatologia, tanatologia, sexologia, toxicologia, identificação e psicopatologia forense.",
  "Ciências Forenses": "Vestígios, identificação, perícia, genética, química, balística, documentoscopia e cadeia de custódia.",
};

export const Route = createFileRoute("/dashboard/pc-acre-edital")({
  component: PcAcreEditalVerticalizadoPage,
  validateSearch: (s: Record<string, unknown>): { cargo?: string | undefined; view?: string | undefined } => ({
    cargo: typeof s["cargo"] === "string" ? s["cargo"] : undefined,
    view: typeof s["view"] === "string" ? s["view"] : undefined,
  }),
  head: () => ({ meta: [{ title: "Checklist do edital PC-AC | Norte Concurso" }] }),
});

const STATUS_CYCLE: Array<PcAcVerticalStatus | undefined> = [undefined, "a-estudar", "estudado"];

function nextStatus(current: PcAcVerticalStatus | undefined) {
  const index = STATUS_CYCLE.indexOf(current);
  return STATUS_CYCLE[(index + 1) % STATUS_CYCLE.length];
}

function StatusButton({
  status,
  onClick,
  size = "default",
}: {
  status: PcAcVerticalStatus | undefined;
  onClick: () => void;
  size?: "default" | "sm";
}) {
  const label =
    status === "estudado" ? "Estudado" : status === "a-estudar" ? "A estudar" : "Pendente";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={!!status}
      aria-label={`Checklist: ${label}`}
      title={label}
      className={
        "pcac-status-control inline-flex shrink-0 items-center justify-center rounded-md border font-bold transition-colors " +
        (size === "sm" ? "h-6 w-6 " : "h-8 w-8 ") +
        (status === "estudado"
          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
          : status === "a-estudar"
            ? "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-400"
            : "border-muted-foreground/30 bg-muted/40 text-muted-foreground")
      }
    >
      {status === "estudado" && <CheckCircle2 className="h-3 w-3" />}
      {status !== "estudado" && <span className="h-2.5 w-2.5 rounded-sm border border-current/60" aria-hidden="true" />}
      <span className="sr-only">{label}</span>
    </button>
  );
}

/** Liga o assunto ao material que já existe na plataforma (teoria e questões por disciplina)
 * ou, quando o assunto é só legislação institucional, aponta para a seção abaixo na própria
 * página. Assuntos sem correspondência confiável não recebem link. */
const PCAC_STUDY_AREA: Record<string, [string, string | null]> = {
  "contabilidade-analise-financeira": ["contabilidade", "contabilidade-pcac"],
  estatistica: ["estatistica", "estatistica-pcac"],
  arquivologia: ["arquivologia", "arquivologia-pcac"],
  "tecnologia-informacao-seguranca": ["ti", "ti-seguranca-pcac"],
  "analise-dados": ["analise", "analise-dados-pcac"],
  "nocoes-administracao": ["adm", "administracao-pcac"],
  informatica: ["info", "informatica-pcac"],
  portugues: ["port", "portugues-pcac"],
  "raciocinio-logico": ["rl", "raciocinio-pcac"],
  "realidade-acre": ["acre", "realidade-acre-pcac"],
  "nocoes-constitucional": ["const", "const-pcac"],
  "nocoes-administrativo": ["dadm", "dadm-pcac"],
  "nocoes-penal-processual": ["penal", "penal-pcac"],
  "legislacao-institucional-nocoes": ["leginst", "leginst-pcac"],
};

function DisciplineStudyLinks({
  discipline,
  cargoId,
}: {
  discipline: PcAcVerticalDiscipline;
  cargoId: PcAcVerticalCargoId;
}) {
  const link = pcAcDisciplineLink(discipline.id);
  // Curso autoral da plataforma correspondente a esta disciplina do Anexo III, quando existe.
  // Fica junto da própria matéria, que é onde o aluno procura o material — não no cronograma.
  const course = findPcAcStudyResource(discipline.name);
  const { catalog } = useMediaCatalog();
  // Assistir não navega pra fora da plataforma: abre num modal sobre o edital, então fechar
  // (ou Esc) volta direto pra lista de matérias, sem precisar "voltar" pelo navegador.
  const [watching, setWatching] = React.useState<WatchableVideo | null>(null);
  const videos = link?.subjects?.flatMap((subject) => relatedVideos(catalog, subject, "*", 2)).slice(0, 3) ?? [];
  const topicVideos = link?.subjects
    ?.flatMap((subject) =>
      (discipline.topics ?? []).flatMap((topic) =>
        relatedVideos(catalog, subject, topic, 2)
          .filter((video) => video.topic !== "*")
          .map((video) => ({ ...video, editalTopic: topic })),
      ),
    )
    .filter((video, index, all) => all.findIndex((item) => item.id === video.id) === index)
    .slice(0, 24) ?? [];
  if (!link && !course && !videos.length && !topicVideos.length && !PCAC_STUDY_AREA[discipline.id]) return null;
  const linkClass =
    "inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/5 px-2.5 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/10";
  const courseChip = course ? (
    <a
      href={pcAcStudyResourceUrl(course.courseId)}
      className="inline-flex items-center gap-1 rounded-md border border-emerald-600/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
      title="Aulas autorais em revisão editorial; consulte o programa do cargo para confirmar a abrangência."
    >
      <GraduationCap className="h-3 w-3" aria-hidden="true" />
      Aulas Norte: {course.label}
    </a>
  ) : null;
  const back = `/dashboard/pc-acre-edital?cargo=${cargoId}`;
  const area = PCAC_STUDY_AREA[discipline.id];
  const studyChips = area ? (
    <>
      <a href={`/dashboard/estudo-pc-acre?area=${area[0]}`} className={linkClass}>
        <BrainCircuit className="h-3 w-3" aria-hidden="true" />
        Estudar e responder questões
      </a>
      {area[1] ? (
        <a href={`/dashboard/${area[1]}`} className={linkClass}>
          <GraduationCap className="h-3 w-3" aria-hidden="true" />
          Laboratório interativo
        </a>
      ) : null}
    </>
  ) : null;
  if (link?.anchor)
    return (
      <div className="pcac-discipline-actions flex flex-wrap gap-1.5">
        {studyChips}
        <a href={`#${link.anchor}`} className={linkClass}>
          <Scale className="h-3 w-3" aria-hidden="true" />
          Ver leis institucionais abaixo
        </a>
        {courseChip}
      </div>
    );
  return (
    <div className="pcac-discipline-actions space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {studyChips}
        {courseChip}
        {link?.subjects?.map((subject) => {
          // Só a matéria certa: se ninguém pegou vídeo dela em nenhum dos dois levantamentos
          // acima, não há conteúdo nenhum aqui — nunca mandar pra um vídeo de outra matéria.
          const subjectHasVideo =
            videos.some((video) => video.subject === subject) ||
            topicVideos.some((video) => video.subject === subject);
          return (
            <React.Fragment key={subject}>
              <Link
                to="/dashboard/library"
                search={{ collection: "subjects", discipline: subject, back }}
                className={linkClass}
              >
                <BookOpen className="h-3 w-3" aria-hidden="true" />
                Teoria{link.subjects!.length > 1 ? `: ${subject}` : ""}
              </Link>
              <Link to="/dashboard/question-trainer" search={{ subject, back }} className={linkClass}>
                <BrainCircuit className="h-3 w-3" aria-hidden="true" />
                Questões{link.subjects!.length > 1 ? `: ${subject}` : ""}
              </Link>
              {subjectHasVideo ? null : (
                <span
                  className="pcac-video-link pcac-video-link--empty inline-flex items-center gap-1 rounded-md border border-dashed border-muted-foreground/30 bg-muted/10 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground"
                  title={`Ainda não há videoaula cadastrada para ${subject}`}
                  aria-label={`Vídeo indisponível para ${subject}`}
                >
                  <PlayCircle className="h-3 w-3" aria-hidden="true" />
                  Vídeo{link.subjects!.length > 1 ? `: ${subject}` : ""} · indisponível
                </span>
              )}
            </React.Fragment>
          );
        })}
        {videos.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setWatching(video)}
            className="pcac-video-link inline-flex items-center gap-1 rounded-md border border-rose-500/30 bg-rose-500/5 px-2.5 py-1 text-[11px] font-semibold text-rose-600 transition-colors hover:bg-rose-500/10"
          >
            <PlayCircle className="h-3 w-3" aria-hidden="true" />
            Vídeo{video.channel ? " · " + video.channel : ""}
          </button>
        ))}
      </div>
      {topicVideos.length > 0 && (
        <details className="rounded-md border border-rose-500/20 bg-rose-500/[0.03] px-2.5 py-2">
          <summary className="cursor-pointer text-[11px] font-bold text-rose-700 dark:text-rose-300">
            Videoteca por assunto · {topicVideos.length} aulas encontradas
          </summary>
          <ul className="mt-2 grid gap-1.5">
            {topicVideos.map((video) => (
              <li key={`${video.editalTopic}:${video.id}`}>
                <button
                  type="button"
                  onClick={() => setWatching(video)}
                  className="flex w-full min-w-0 items-start gap-2 rounded-md border border-rose-500/15 bg-background/70 px-2 py-1.5 text-left text-[11px] hover:bg-rose-500/10"
                >
                  <PlayCircle className="mt-0.5 h-3 w-3 shrink-0 text-rose-600" aria-hidden="true" />
                  <span className="min-w-0">
                    <strong className="block truncate font-semibold">{video.title}</strong>
                    <small className="block truncate text-muted-foreground">{video.editalTopic} · {video.channel ?? "YouTube"}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
      <VideoWatchDialog video={watching} onClose={() => setWatching(null)} />
    </div>
  );
}

/** Uma disciplina do edital: cabeçalho com nome, selo de progresso e links de estudo, e — quando
 * o Anexo III detalha itens de conteúdo programático — a lista de itens, cada um com seu próprio
 * clique para marcar "a estudar"/"estudado". */
function DisciplineAccordionItem({
  block,
  discipline,
  cargoId,
  progress,
  onToggleTopic,
  subjectStats,
  incidence,
  incidenceLabel,
}: {
  incidence?: Map<string, Incidence> | null;
  incidenceLabel?: string | undefined;
  block: string;
  discipline: PcAcVerticalDiscipline;
  cargoId: PcAcVerticalCargoId;
  progress: Record<string, PcAcVerticalStatus>;
  onToggleTopic: (
    disciplineId: string,
    topicIndex: number | undefined,
    subtopicIndex?: number,
    forcedStatus?: PcAcVerticalStatus | null,
  ) => void;
  subjectStats?: Map<string, { correct: number; total: number }>;
}) {
  const counts = pcAcVerticalDisciplineCounts(block, discipline, progress);
  const groups = pcAcVerticalTopicGroups(discipline);
  const hasTopics = groups.length > 0;
  // Chance de cair (provas da IDECAN): só existe quando o aluno ativou o edital.
  const incidenceOf = (index: number) => incidence?.get(`${discipline.id}:${index}`);
  const classified = groups.some((_, i) => {
    const tier = incidenceOf(i)?.tier;
    return !!tier && tier !== "amostra";
  });
  const highCount = groups.filter((_, i) => incidenceOf(i)?.tier === "alta").length;
  const [onlyHigh, setOnlyHigh] = React.useState(false);
  const [openBasis, setOpenBasis] = React.useState<Set<number>>(() => new Set());
  const toggleBasis = (index: number) =>
    setOpenBasis((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  const segmentClass = (on: boolean) =>
    cn(
      "rounded-full border px-3 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
      on ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50",
    );
  const value = `${block}::${discipline.id}`;
  const link = pcAcDisciplineLink(discipline.id);
  // Revisões (quantas vezes o aluno já respondeu questões) e acertos desta disciplina, somados
  // a partir do desempenho real no treinador — não é contagem manual como no checklist em papel.
  const questionStats = React.useMemo(() => {
    if (!link?.subjects?.length || !subjectStats) return null;
    let correct = 0;
    let total = 0;
    for (const subject of link.subjects) {
      const stat = subjectStats.get(subject);
      if (stat) {
        correct += stat.correct;
        total += stat.total;
      }
    }
    return total > 0 ? { correct, total, accuracy: Math.round((correct / total) * 100) } : null;
  }, [link, subjectStats]);

  const header = (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-left">
      <span className="text-sm font-semibold">{discipline.name}</span>
      <span className="pc-mini" aria-hidden="true"><i style={{ width: `${counts.total ? Math.round((counts.estudado / counts.total) * 100) : 0}%` }} /></span>
      <Badge
        variant="outline"
        className={
          "shrink-0 text-[10px] " +
          (counts.estudado === counts.total && counts.total > 0
            ? "border-emerald-500/50 text-emerald-700 dark:text-emerald-400"
            : "")
        }
      >
        {counts.estudado}/{counts.total}
      </Badge>
      {highCount > 0 && (
        <span
          className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold", TIER_STYLE.alta)}
          title="Assuntos desta matéria com alta chance de cair, pelas provas da IDECAN"
        >
          {highCount} de alta chance
        </span>
      )}
      {questionStats && (
        <Badge
          variant="outline"
          className="shrink-0 border-primary/30 text-[10px] text-primary"
          title="Questões respondidas e % de acertos nesta matéria, pelo treinador de questões"
        >
          {questionStats.total} questões · {questionStats.accuracy}% acertos
        </Badge>
      )}
    </div>
  );

  const extras = (
    <div className="mt-2 space-y-2 border-t border-border/60 pt-2">
      <div className="rounded-md border border-primary/20 bg-primary/5 p-2.5">
        <p className="text-[10px] font-bold uppercase tracking-wide text-primary">Conteúdo cobrado</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{PCAC_DISCIPLINE_GUIDE[discipline.name] ?? discipline.note ?? "Consulte os itens detalhados do edital nesta disciplina."}</p>
      </div>
      <DisciplineStudyLinks discipline={discipline} cargoId={cargoId} />
    </div>
  );

  if (!hasTopics) {
    return (
      <li className={`pcac-discipline-item pcac-discipline-${discipline.id} flex items-start gap-2 rounded-lg border bg-background/60 p-3`}>
        <span onClick={(event) => event.stopPropagation()} className="shrink-0">
          <StatusButton
            status={progress[pcAcVerticalItemId(block, discipline.id)]}
            onClick={() => onToggleTopic(discipline.id, undefined)}
          />
        </span>
        <div className="min-w-0 flex-1">
          {header}
          {extras}
        </div>
      </li>
    );
  }

  return (
    <li className={`pcac-discipline-item pcac-discipline-${discipline.id} rounded-lg border bg-background/60`}>
      <Accordion type="single" collapsible>
        <AccordionItem value={value} className="border-0">
          <AccordionTrigger onClick={(event) => event.stopPropagation()} className="px-3 py-2.5 hover:no-underline">{header}</AccordionTrigger>
          <AccordionContent className="px-3 pb-3">
            {extras}
            {classified && (
              <div role="group" aria-label="Assuntos exibidos" className="mt-2 flex flex-wrap items-center gap-2">
                <button type="button" aria-pressed={!onlyHigh} onClick={() => setOnlyHigh(false)} className={segmentClass(!onlyHigh)}>
                  Todos os assuntos
                </button>
                <button
                  type="button"
                  aria-pressed={onlyHigh}
                  disabled={highCount === 0}
                  title={highCount === 0 ? "Nenhum assunto desta matéria está classificado como alta chance" : undefined}
                  onClick={() => setOnlyHigh(true)}
                  className={segmentClass(onlyHigh)}
                >
                  Alta chance ({highCount})
                </button>
              </div>
            )}
            <ul className="mt-2 space-y-1.5">
              {groups.map((group, i) => {
                const inc = incidenceOf(i);
                if (onlyHigh && inc?.tier !== "alta") return null;
                const units = group.subtopics.length ? group.subtopics : [group.title];
                const statuses = units.map((_, j) =>
                  pcAcVerticalTopicStatus(
                    progress,
                    block,
                    discipline.id,
                    i,
                    group.subtopics.length ? j : undefined,
                  ),
                );
                const groupStatus: PcAcVerticalStatus | undefined = statuses.every((status) => status === "estudado")
                  ? "estudado"
                  : statuses.some(Boolean)
                    ? "a-estudar"
                    : undefined;
                const nextGroupStatus = groupStatus === "estudado" ? undefined : groupStatus === "a-estudar" ? "estudado" : "a-estudar";
                return (
                  <li key={i} className="rounded-md border border-border/60 bg-muted/20 p-2">
                    <details open={group.subtopics.length === 0} className="group/topic">
                      <summary className="flex cursor-pointer list-none items-start gap-2 [&::-webkit-details-marker]:hidden">
                      <span onClick={(event) => event.stopPropagation()} className="shrink-0">
                        <StatusButton
                          size="sm"
                          status={groupStatus}
                          onClick={() => units.forEach((_, j) => onToggleTopic(discipline.id, i, group.subtopics.length ? j : undefined, nextGroupStatus ?? null))}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block break-words text-xs font-semibold leading-relaxed text-foreground/90">{group.title}</span>
                        {(() => {
                          const topicId = PCAC_ITEM_TOPICS[discipline.id]?.[i];
                          const areaId = PCAC_STUDY_AREA[discipline.id]?.[0];
                          if (!topicId || !areaId) return null;
                          return (
                            <a
                              href={`/dashboard/estudo-pc-acre?area=${areaId}&topic=${topicId}`}
                              onClick={(event) => event.stopPropagation()}
                              className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-primary underline-offset-2 hover:underline"
                            >
                              <BrainCircuit className="h-3 w-3" aria-hidden="true" />
                              Estudar este item
                            </a>
                          );
                        })()}
                        {inc && inc.tier !== "amostra" && (
                          <span className="mt-1 flex">
                            <IncidenceSeal incidence={inc} expanded={openBasis.has(i)} onToggle={() => toggleBasis(i)} {...(incidenceLabel ? { edital: incidenceLabel } : {})} />
                          </span>
                        )}
                      </span>
                      {group.subtopics.length > 0 && (
                        <span className="shrink-0 rounded-md border border-primary/20 px-2 py-1 text-[10px] font-bold text-primary group-open/topic:bg-primary/10">
                          <span className="group-open/topic:hidden">Ver subitens</span>
                          <span className="hidden group-open/topic:inline">Ocultar subitens</span>
                        </span>
                      )}
                      </summary>
                    {group.subtopics.length > 0 && (
                      <ul className="mt-1.5 space-y-1 border-l-2 border-primary/20 pl-2.5">
                        {group.subtopics.map((subtopic, j) => (
                          <li key={j} className="flex items-start gap-2 rounded border border-border/50 bg-background/60 px-2 py-1.5">
                            <StatusButton
                              size="sm"
                              status={statuses[j]}
                              onClick={() => onToggleTopic(discipline.id, i, j)}
                            />
                            <span className="min-w-0 flex-1 break-words text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">{subtopic}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    </details>
                    {inc && openBasis.has(i) && (
                      <p className="mt-1.5 rounded-md bg-muted/50 px-2 py-1.5 text-[11px] leading-relaxed text-muted-foreground">{incidenceBasis(inc)}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </li>
  );
}

function PcAcreEditalVerticalizadoPage() {
  const { user } = useAuthStatus();
  const userId = user?.id ?? "guest";
  const search = useSearch({ strict: false }) as { cargo?: string; view?: string };
  const navigateTop = useNavigate();
  const [cargoParam, setCargoParam] = React.useState(search.cargo);
  // O cargo escolhido e o parâmetro inicial (vindo de um link) não devem
  // continuar visíveis na barra de endereço enquanto o aluno navega.
  const [digitalView, setDigitalView] = React.useState(search.view === "digital");
  React.useEffect(() => {
    if (search.cargo || search.view) void navigateTop({ to: "/dashboard/pc-acre-edital", search: {} });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só na montagem
  }, []);
  const workspaceRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const node = workspaceRef.current;
    if (!node) return;
    const resize = () => node.style.setProperty("--pcac-available-height", `${Math.max(320, window.innerHeight - node.getBoundingClientRect().top - 12)}px`);
    const observer = new ResizeObserver(resize);
    observer.observe(document.documentElement);
    if (node.parentElement) observer.observe(node.parentElement);
    const shell = node.closest(".app-shell");
    const chromeObserver = new MutationObserver(resize);
    if (shell) chromeObserver.observe(shell, { attributes: true, attributeFilter: ["data-focus-mode", "class"] });
    document.addEventListener("fullscreenchange", resize);
    window.addEventListener("resize", resize);
    resize();
    return () => { observer.disconnect(); chromeObserver.disconnect(); document.removeEventListener("fullscreenchange", resize); window.removeEventListener("resize", resize); };
  }, [digitalView]);
  const [editalTab, setEditalTab] = React.useState(() =>
    typeof window !== "undefined" && window.location.hash === "#pcac-cronograma" ? "cronograma" : "resumo",
  );
  React.useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#pcac-cronograma") setEditalTab("cronograma");
    };
    window.addEventListener("hashchange", syncHash);
    syncHash();
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  const [shareFeedback, setShareFeedback] = React.useState("");
  const shareDigitalEdital = async () => {
    const url = new URL("/dashboard/pc-acre-edital?view=digital", window.location.origin).href;
    const data = { title: "Conteúdo programático PC-AC 2026", text: "Consulte o edital digital PC-AC 2026", url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareFeedback("Link copiado!");
      } else {
        window.prompt("Copie o link do edital digital:", url);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      window.prompt("Copie o link do edital digital:", url);
    }
  };
  const cargo = pcAcVerticalCargo(cargoParam);
  const [clockNow, setClockNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const timer = window.setInterval(() => setClockNow(new Date()), 1_000);
    return () => window.clearInterval(timer);
  }, []);
  const daysToExam = examDaysLeft(PCAC_EXAM_DATE, clockNow.getTime()) ?? 0;

  const [progress, setProgress] = React.useState<Record<string, PcAcVerticalStatus>>({});

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    // Progresso único: a chave do checklist continua sendo escrita (guias e
    // PDF leem dela), mas o serviço é a fonte que as outras telas enxergam —
    // aqui ele entra por cima: estudado lá marca aqui, desmarcado lá limpa.
    const sync = () => {
      const merged = { ...readPcAcVerticalProgress(window.localStorage, userId, cargo.id) };
      const state = ensureStudyProgress(userId);
      const prefix = `pcac-checklist:${cargo.id}:`;
      for (const [id, item] of Object.entries(state.items)) {
        if (!id.startsWith(prefix)) continue;
        const itemId = id.slice(prefix.length);
        if (item.done) merged[itemId] = "estudado";
        else if (merged[itemId] === "estudado") delete merged[itemId];
      }
      setProgress(merged);
    };
    sync();
    return subscribeStudyProgress(sync);
  }, [userId, cargo.id]);

  // Só busca o desempenho real quando a aba de conteúdo está visível, que é onde os
  // selos de "questões · % acertos" por disciplina aparecem.
  const { data: performance } = usePerformanceOverview(user?.id, !!user?.id && editalTab === "conteudo");
  const subjectStats = React.useMemo(() => {
    const map = new Map<string, { correct: number; total: number }>();
    for (const item of performance?.trainer.bySubject ?? [])
      map.set(item.subject, { correct: item.correct, total: item.total });
    return map;
  }, [performance]);

  // Assuntos do edital que podem receber a indicação (só matérias com correspondência na plataforma).
  const incidenceItems = React.useMemo<IncidenceItem[]>(
    () =>
      cargo.blocks.flatMap((block) =>
        block.disciplines.flatMap((discipline) => {
          const subjects = pcAcDisciplineLink(discipline.id)?.subjects;
          if (!subjects?.length) return [];
          return pcAcVerticalTopicGroups(discipline).map((group, index) => ({
            id: `${discipline.id}:${index}`,
            subjects,
            text: [group.title, ...group.subtopics].join(" "),
          }));
        }),
      ),
    [cargo],
  );
  const chance = useEditalIncidence(user?.id, incidenceItems, editalTab === "conteudo");

  const toggle = (
    block: string,
    disciplineId: string,
    topicIndex?: number,
    subtopicIndex?: number,
    forcedStatus?: PcAcVerticalStatus | null,
  ) => {
    const itemId = pcAcVerticalItemId(block, disciplineId, topicIndex, subtopicIndex);
    setProgress((prev) => {
      const next = { ...prev };
      const nextValue = forcedStatus === undefined ? nextStatus(prev[itemId]) : forcedStatus;
      if (nextValue) next[itemId] = nextValue;
      else delete next[itemId];
      // Ao marcar um subtópico novo, remove o status legado do tópico-pai.
      if (topicIndex !== undefined && subtopicIndex !== undefined) {
        delete next[pcAcVerticalItemId(block, disciplineId, topicIndex)];
      }
      if (typeof window !== "undefined")
        writePcAcVerticalProgress(window.localStorage, userId, cargo.id, next);
      // Espelha no progresso único para as outras telas enxergarem.
      if (nextValue === "estudado")
        markStudied(userId, pcAcChecklistProgressId(cargo.id, itemId), "checklist-pcac");
      else unmarkStudied(userId, pcAcChecklistProgressId(cargo.id, itemId), "checklist-pcac");
      return next;
    });
  };

  const counts = pcAcVerticalCounts(cargo, progress);
  const percent = counts.total ? Math.round((counts.estudado / counts.total) * 100) : 0;

  const exportPdf = async () => {
    const { generatePcAcVerticalPdf } = await import("@/lib/pcAcreVerticalPdf");
    await generatePcAcVerticalPdf(cargo, progress);
  };

  if (digitalView) {
    return (
      <div className="pcac-edital-page pcac-digital-fullscreen -mt-4 space-y-3 pb-6">
        <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/30 ring-1 ring-cyan-400/35 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 py-3 text-white shadow-sm">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-cyan-200"><BookOpenCheck className="h-3.5 w-3.5 text-amber-300" /> Área do aluno · conteúdo programático</p>
            <h1 className="mt-1 text-xl font-black tracking-tight">Edital digital PC-AC 2026</h1>
            <p className="mt-0.5 text-xs text-slate-300">Leitura e pesquisa do conteúdo programático completo. O progresso fica centralizado no checklist do edital.</p>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <div className="text-right text-[10px] leading-tight text-slate-300"><strong className="block text-slate-100">Inscrições</strong>11/11/2026 a 14/01/2027</div>
            <div className="h-7 w-px bg-white/15" />
            <div className="text-right text-[10px] leading-tight text-slate-300"><strong className="block text-slate-100">Prova objetiva</strong>28/02/2027</div>
            <div className="rounded-lg border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-center"><strong className="block text-lg leading-none text-amber-200">{daysToExam}</strong><span className="text-[9px] font-bold uppercase tracking-wide text-amber-100">dias restantes</span></div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
            <Button size="sm" variant="outline" className="border-cyan-300/50 bg-cyan-400/15 text-white hover:bg-cyan-400/25" onClick={() => void shareDigitalEdital()} aria-label="Compartilhar edital digital">
              <Share2 className="mr-2 h-4 w-4" />{shareFeedback || "Compartilhar"}
            </Button>
            <Button size="sm" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10" onClick={() => setDigitalView(false)}>Abrir checklist e progresso</Button>
          </div>
        </div>
        <Card className="overflow-hidden border-primary/20">
          <CardContent className="p-0">
            <iframe title="Conteúdo programático digital PC-AC 2026" src={`/pcac-edital-digital/index.html?cargo=${encodeURIComponent(cargo.id)}`} className="h-[calc(100vh-140px)] min-h-[760px] w-full border-0" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div ref={workspaceRef} data-view={editalTab} className="pcac-edital-page pcac-compact-workspace">
      <StudyHubNav />
      <header className="pcac-command-bar">
        <svg className="pcac-command-bar__flag" viewBox="0 0 50 35" role="img" aria-label="Bandeira do Acre">
          <rect width="50" height="35" fill="#f5da25" />
          <path d="M0 35L50 0V35Z" fill="#078348" />
          <path d="M11 3.8l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1Z" fill="#ce2935" />
        </svg>
        <div className="pcac-command-bar__title">
          <span>POLÍCIA CIVIL DO ACRE · IDECAN</span>
          <h1>Edital PC-AC <small>001/2026</small></h1>
        </div>
      <div className="pcac-metrics" aria-label="Resumo do cargo e da preparação">
        <span><Users aria-hidden="true" /> <strong>{cargo.vagas}</strong> vagas · {cargo.salario}</span>
        <span><CheckCircle2 aria-hidden="true" /> <strong>{percent}%</strong> estudado</span>
        <span><CalendarClock aria-hidden="true" /> Prova 28/02/2027 · <strong>{daysToExam} dias</strong></span>
      </div>
        <label className="pcac-command-bar__cargo">
          <span>Seu cargo</span>
          <select value={cargo.id} onChange={(event) => setCargoParam(event.target.value)}>
            {pcAcVerticalCargos.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <div className="pcac-command-bar__actions">
          <Button variant="outline" asChild><Link to="/dashboard/edital" title="Estudar por assunto" aria-label="Estudar por assunto"><BookOpenCheck aria-hidden="true" className="h-4 w-4" /><span>Estudar por assunto</span></Link></Button>
          <Button variant="outline" onClick={() => setDigitalView(true)} title="Ler o conteúdo programático completo" aria-label="Ler o edital digital"><BookOpen aria-hidden="true" className="h-4 w-4" /><span>Ler edital digital</span></Button>
          <Button variant="outline" asChild><a href="/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf" target="_blank" rel="noreferrer" title="Guia explicativo do edital em PDF" aria-label="Baixar o guia explicativo em PDF"><FileText aria-hidden="true" className="h-4 w-4" /><span>Guia em PDF</span></a></Button>
          <Button variant="secondary" onClick={() => void exportPdf()} title="Exportar checklist em PDF" aria-label="Exportar checklist"><Download aria-hidden="true" className="h-4 w-4" /><span>Exportar</span></Button>
        </div>
      </header>

      <Tabs
        value={editalTab}
        onValueChange={(next) => {
          setEditalTab(next);
          const url = new URL(window.location.href);
          url.hash = next === "cronograma" ? CRONOGRAMA_ANCHOR : "";
          window.history.replaceState(window.history.state, "", url);
        }}
        className="pcac-edital-tabs pcac-astrix-section-tabs"
      >
        <TabsList className="pcac-edital-tabs__list" aria-label="Navegação pelas seções do edital">
          <TabsTrigger value="resumo"><BookOpenCheck aria-hidden="true" className="h-4 w-4" /> Visão geral</TabsTrigger>
          <TabsTrigger value="conteudo"><CheckCircle2 aria-hidden="true" className="h-4 w-4" /> Conteúdo e progresso</TabsTrigger>
          <TabsTrigger value="cronograma"><CalendarClock aria-hidden="true" className="h-4 w-4" /> Cronograma</TabsTrigger>
        </TabsList>
        <TabsContent value="resumo" className="pcac-astrix-summary">
          <div className="pe-ov">
            <ul className="pe-kpis" aria-label="Resumo da seleção">
              {cargo.exam && (
                <>
                  <li style={{ "--d": "0ms" } as React.CSSProperties}><span className="pe-ico" data-a="tick"><ListChecks aria-hidden="true" /></span><div><b>{cargo.exam.objectiveQuestions} questões</b><small>objetiva · {cargo.exam.objectivePoints} pontos</small></div></li>
                  <li style={{ "--d": "60ms" } as React.CSSProperties}><span className="pe-ico" data-a="bob"><Layers aria-hidden="true" /></span><div><b>60 específicas · peso {cargo.exam.specificWeight}</b><small>24 básicas + 16 jurídicas</small></div></li>
                  <li style={{ "--d": "120ms" } as React.CSSProperties}><span className="pe-ico" data-a="write"><FileText aria-hidden="true" /></span><div><b>Prova discursiva</b><small>{cargo.exam.discursive}</small></div></li>
                </>
              )}
              <li style={{ "--d": "180ms" } as React.CSSProperties}><span className="pe-ico" data-a="pulse"><Users aria-hidden="true" /></span><div><b>{cargo.vagas} vagas</b><small>{cargo.salario}</small></div></li>
            </ul>
            <div className="pe-grid">
              <section className="pe-pane" aria-labelledby="pe-prio">
                <header><h3 id="pe-prio"><span className="pe-ico" data-a="flame"><Flame aria-hidden="true" /></span> Onde concentrar seu tempo</h3><small>Ordem pelo histórico recente da IDECAN em provas policiais</small></header>
                <ol className="pe-prio">
                  {PCAC_IDECAN_PRIORITY.map((item, index) => (
                    <li key={item.subject} data-level={item.level} style={{ "--d": `${index * 45}ms` } as React.CSSProperties}>
                      <span className="pe-prio__n">{index + 1}</span>
                      <div className="pe-prio__t"><b>{item.subject}</b><small>{item.reason}</small></div>
                      <span className="pe-chip" data-level={item.level}>{item.level}</span>
                      <span className="pe-acts">
                        <Link to="/dashboard/question-trainer" search={{ subject: item.filter }} title="Treinar questões" aria-label={`Treinar ${item.subject}`}><BrainCircuit aria-hidden="true" /></Link>
                        <Link to="/dashboard/library" search={{ collection: "subjects", discipline: item.filter }} title="Estudar teoria" aria-label={`Teoria de ${item.subject}`}><BookOpen aria-hidden="true" /></Link>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
              <div className="pe-col">
                {cargo.id === "investigador" && (
                  <section className="pe-pane pe-steps" aria-labelledby="pe-steps">
                    <header><h3 id="pe-steps"><span className="pe-ico" data-a="bob"><Flag aria-hidden="true" /></span> Trilha de preparação</h3><small>Quatro frentes, nesta ordem</small></header>
                    <ol>
                      {["Português e Raciocínio Lógico", "Penal, Processual Penal e Constitucional", "Contabilidade, Estatística e Dados", "Arquivologia e Tecnologia da Informação"].map((focus, index) => (
                        <li key={focus} style={{ "--d": `${index * 60}ms` } as React.CSSProperties}><i>{index + 1}</i><span>{focus}</span></li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="conteudo" className="space-y-5">
          {user?.id && !chance.checking && !chance.edital && (
            <p className="pc-notice flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card px-3 py-1.5 text-xs">
              <span>Ative o edital da PC-AC para ver, em cada assunto, a chance de cair na prova pelas provas da IDECAN.</span>
              <Link to="/dashboard/my-contest" className="font-semibold text-primary underline-offset-4 hover:underline">Ativar em Meu concurso →</Link>
            </p>
          )}
          {chance.error && (
            <p className="rounded-xl border px-4 py-3 text-sm text-muted-foreground">Não foi possível carregar a análise das provas agora. O edital continua disponível.</p>
          )}

      <div className="pc-ct" data-pct={percent}>
        <header className="pc-head">
          <span className="pc-ring" style={{ "--v": percent } as React.CSSProperties} aria-label={`${percent}% estudado`}><b>{percent}%</b></span>
          <div className="pc-head__t">
            <h3>{cargo.label}</h3>
            <p><span>{cargo.salario}</span><span><b>{counts.estudado}</b>/{counts.total} estudado</span></p>
          </div>
          <p className="pc-hint" title='Toque no status de cada assunto para alternar entre Pendente → A estudar → Estudado. O progresso fica salvo neste navegador. O selo "questões · % acertos" vem do seu desempenho real no treinador de questões.'>
            <Info aria-hidden /> Toque no status para alternar: Pendente → A estudar → Estudado
          </p>
          {cargo.locations && (
            <details className="pc-vagas">
              <summary><MapPin aria-hidden="true" /> Vagas por município <em>{cargo.locations.length}</em></summary>
              <div className="pc-vagas__body">
                <p>{cargo.vagas} vagas no total · Anexo I do edital</p>
                <ul>
                  {cargo.locations.map((location) => (
                    <li key={location.name}><b>{location.name}</b><span>{location.vacancies}{location.pcd ? ` · ${location.pcd} PcD` : ""}</span></li>
                  ))}
                </ul>
              </div>
            </details>
          )}
          <div className="pc-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${percent}%` }} /></div>
        </header>
        <div className="pc-scroll">
          {cargo.blocks.map((block, bi) => {
            const bc = block.disciplines.reduce((acc, d) => { const c = pcAcVerticalDisciplineCounts(block.title, d, progress); return { e: acc.e + c.estudado, t: acc.t + c.total }; }, { e: 0, t: 0 });
            return (
              <section key={block.title} className="pc-block" data-tone={bi % 3}>
                <h4><span className="pc-dot" /> {block.title} <em>{bc.e}/{bc.t}</em></h4>
                <ul className="pc-grid">
                  {block.disciplines.map((discipline) => (
                    <DisciplineAccordionItem
                      key={discipline.id}
                      block={block.title}
                      discipline={discipline}
                      cargoId={cargo.id}
                      progress={progress}
                      subjectStats={subjectStats}
                      incidence={chance.incidence}
                      incidenceLabel={chance.edital?.label}
                      onToggleTopic={(disciplineId, topicIndex, subtopicIndex, forcedStatus) =>
                        toggle(block.title, disciplineId, topicIndex, subtopicIndex, forcedStatus)
                      }
                    />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

        </TabsContent>
        <TabsContent value="cronograma" className="pcac-astrix-outer-tab">
      <PcAcCronogramaOficial />
      <PcAcCronogramaCard cargo={cargo} userId={userId} />

        </TabsContent>

      </Tabs>
    </div>
  );
}
