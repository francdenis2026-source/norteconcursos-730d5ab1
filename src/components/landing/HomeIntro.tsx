import { AreaCube } from "@/components/landing/AreaCube";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BrainCircuit,
  CalendarDays,
  FileSearch,
  LineChart,
  Map as MapIcon,
  Timer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PcacHeroCountdown } from "./PcacHeroCountdown";
import { GUEST_DAILY_LIMIT } from "@/lib/guestQuota";
import { useChallengeProgress } from "@/hooks/useDailyChallenge";
import { DailyChallengeBadge } from "@/components/landing/DailyChallengeBadge";
import { HomePulse } from "@/components/landing/HomePulse";
import { RotatingText } from "@/components/landing/RotatingText";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";

const FEATURES: { icon: LucideIcon; title: string; text: string; to: string }[] = [
  {
    icon: MapIcon,
    title: "Edital organizado",
    text: "O conteúdo programático dividido por disciplina, com o seu avanço registrado tópico a tópico.",
    to: "/dashboard/edital",
  },
  {
    icon: BrainCircuit,
    title: "Questões por banca",
    text: "Questões filtradas por banca, disciplina e assunto, com comentário para entender cada resposta.",
    to: "/dashboard/question-trainer",
  },
  {
    icon: Timer,
    title: "Simulados",
    text: "Simulação com cronômetro, correção ao final e resultado detalhado por disciplina.",
    to: "/dashboard/mock-exams",
  },
  {
    icon: CalendarDays,
    title: "Plano de estudos",
    text: "As disciplinas do edital organizadas em um cronograma compatível com a sua rotina.",
    to: "/dashboard/cronograma",
  },
  {
    icon: FileSearch,
    title: "Caderno de erros",
    text: "Os seus erros reunidos para refazer, revisar e não repetir a mesma falha na prova.",
    to: "/dashboard/errors",
  },
  {
    icon: LineChart,
    title: "Desempenho",
    text: "Acertos, evolução e tempo de estudo reunidos para decidir o que revisar primeiro.",
    to: "/dashboard/performance",
  },
];

const fmt = (n: number | undefined) => (typeof n === "number" ? n.toLocaleString("pt-BR") : "—");

export function HomeIntro() {
  const { data } = usePlatformQuestionSummary();
  const { isAuthenticated } = useAuthStatus();
  const challenge = useChallengeProgress();

  return (
    <>
      <section id="inicio" aria-labelledby="home-hero-title" className="nh-hero">
        <img
          className="nh-hero__photo"
          src="/media/hero/field-map.webp"
          alt=""
          width={1672}
          height={941}
          decoding="async"
          fetchPriority="high"
        />
        {/* Foto do modo claro: lazy e oculta, só baixa quando o tema pede. */}
        <img
          className="nh-hero__photo nh-hero__photo--light"
          src="/media/hero/preparacao-norte.webp"
          alt=""
          width={1672}
          height={941}
          loading="lazy"
          decoding="async"
        />
        <div className="nh-hero__cube">
          <AreaCube />
        </div>
        <div className="nh-hero__copy">
          <h1 id="home-hero-title">Carreiras policiais</h1>
          <p className="nh-hero__roles">
            O caminho de quem mira{" "}
            <RotatingText words={["Investigador", "Escrivão", "Agente", "Papiloscopista"]} /> da
            Polícia Civil
          </p>
          <p>
            {isAuthenticated
              ? "Escolha o seu concurso, treine com provas anteriores e identifique, com dados, o que precisa revisar."
              : challenge.done
                ? "Desafio de hoje concluído. Crie a sua conta gratuita para continuar com todas as ferramentas de estudo."
                : challenge.started
                  ? "Continue de onde parou, leia o comentário de cada questão e avance sem precisar de cadastro."
                  : `Estude pelo edital, treine com provas reais e comece hoje com ${GUEST_DAILY_LIMIT} questões gratuitas, sem cadastro.`}
          </p>
          <nav aria-label="Comece a estudar">
            {isAuthenticated ? (
              <Link className="nh-btn nh-btn--gold" to="/dashboard">
                Continuar estudando <ArrowRight aria-hidden="true" />
              </Link>
            ) : challenge.done ? (
              <Link className="nh-btn nh-btn--gold" to="/auth" search={{ mode: "register" }}>
                Criar conta grátis <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <Link className="nh-btn nh-btn--gold" to="/desafio-diario">
                {challenge.started ? "Continuar desafio" : "Treinar grátis"}
                <ArrowRight aria-hidden="true" />
              </Link>
            )}
            <a href="#concursos" className="nh-btn nh-btn--glass">
              Ver concursos
            </a>
          </nav>
          <HomePulse />
          <dl aria-label="A plataforma em números">
            <div>
              <dt>questões cadastradas</dt>
              <dd>{fmt(data?.registered)}</dd>
            </div>
            <div>
              <dt>disponíveis para treinar</dt>
              <dd>{fmt(data?.available)}</dd>
            </div>
          </dl>
        </div>
        <div className="nh-dock">
          <PcacHeroCountdown />
          <DailyChallengeBadge challenge={challenge} isAuthenticated={isAuthenticated} />
        </div>
      </section>

      <section id="plataforma" className="nh-tools" aria-labelledby="study-heading">
        <h2 id="study-heading" className="sr-only">
          Ferramentas de estudo
        </h2>
        <ul>
          {FEATURES.map(({ title, text, icon: Icon, to }) => (
            <li key={title}>
              <Link to={to}>
                <Icon aria-hidden="true" />
                <strong>{title}</strong>
                <span>{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
