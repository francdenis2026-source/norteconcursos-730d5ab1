import { HeroBackdropClock } from "./HeroBackdropClock";
import { PcacHeroCountdown } from "./PcacHeroCountdown";
import { OpeningReplay } from "@/components/brand/NorthOpening";
import { useState } from "react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BrainCircuit,
  Compass,
  FileSearch,
  LineChart,
  Map as MapIcon,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GUEST_DAILY_LIMIT } from "@/lib/guestQuota";
import { useChallengeProgress } from "@/hooks/useDailyChallenge";
import { DailyChallengeBadge } from "@/components/landing/DailyChallengeBadge";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import "@/styles/home-web-pro.css";

const FEATURES: { icon: LucideIcon; title: string; text: string; image: string }[] = [
  {
    image: "card-edital",
    icon: MapIcon,
    title: "Edital organizado",
    text: "Veja os tópicos de cada disciplina e acompanhe o que já estudou.",
  },
  {
    image: "card-treinar",
    icon: BrainCircuit,
    title: "Questões por banca",
    text: "Filtre por banca, disciplina e assunto. Confira os comentários após responder.",
  },
  {
    image: "card-simulados",
    icon: Trophy,
    title: "Simulados",
    text: "Resolva um simulado com cronômetro e confira o resultado por disciplina.",
  },
  {
    image: "card-agenda",
    icon: Compass,
    title: "Plano de estudos",
    text: "Distribua as disciplinas do edital pelos dias que você tem para estudar.",
  },
  {
    image: "card-material",
    icon: FileSearch,
    title: "Caderno de erros",
    text: "Refaça as questões que errou e confira quais assuntos ainda exigem revisão.",
  },
  {
    image: "card-ranking",
    icon: LineChart,
    title: "Desempenho",
    text: "Compare seus acertos por matéria e acompanhe o tempo de estudo.",
  },
];

const fmt = (n: number | undefined) => (typeof n === "number" ? n.toLocaleString("pt-BR") : "—");

export function HomeIntro() {
  const { data } = usePlatformQuestionSummary();
  const { isAuthenticated } = useAuthStatus();
  const challenge = useChallengeProgress();
  const [selected, select] = useState(0);
  const tool = FEATURES[selected]!;

  return (
    <>
      <section id="inicio" aria-labelledby="home-hero-title" className="north-stage">
        <section className="north-wrap north-layout" aria-label="Preparação para concursos">
          <article className="north-copy">
            <p className="nw-eyebrow"><span aria-hidden="true" />Preparação para a PC-AC · IDECAN 2026</p>
            <h1 id="home-hero-title">
              Carreiras <br />
              <em>policiais.</em>
            </h1>
            <p className="north-lead">
              {isAuthenticated
                ? "Escolha seu concurso, resolva provas anteriores e descubra o que revisar."
                : challenge.done
                  ? "Desafio concluído! Crie uma conta grátis para explorar as ferramentas de estudo."
                  : challenge.started
                    ? "Continue de onde parou. Confira o comentário de cada questão sem precisar se cadastrar."
                    : `Resolva ${GUEST_DAILY_LIMIT} questões grátis por dia, com comentários e sem cadastro.`}
            </p>
            <nav aria-label="Comece a estudar">
              {isAuthenticated ? (
                <Link className="north-start" to="/dashboard">
                  Continuar estudando <ArrowRight size={18} />
                </Link>
              ) : challenge.done ? (
                <Link className="north-start" to="/auth" search={{ mode: "register" }}>
                  Criar conta grátis <ArrowRight size={18} />
                </Link>
              ) : (
                <Link className="north-start" to="/desafio-diario">
                  {challenge.started ? "Continuar desafio" : "Treinar grátis"}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              )}
              <a href="#concursos" className="north-secondary">
                Ver concursos
              </a>
            </nav>
            <dl className="nw-stats" aria-label="A plataforma em números">
              <div><dt>Questões cadastradas</dt><dd>{fmt(data?.registered)}</dd></div>
              <div><dt>Disponíveis para treinar</dt><dd>{fmt(data?.available)}</dd></div>
              <div><dt>Grátis por dia</dt><dd>{GUEST_DAILY_LIMIT}</dd></div>
            </dl>
            <OpeningReplay />
          </article>
          <PcacHeroCountdown />
          <HeroBackdropClock />
        </section>
      </section>

      <section className="north-wrap north-train" aria-label="Treino gratuito">
        <DailyChallengeBadge challenge={challenge} isAuthenticated={isAuthenticated} />
      </section>
      <section id="plataforma" className="north-wrap north-tools" aria-labelledby="study-heading">
        <header className="nw-head">
          <small>Plataforma</small>
          <h2 id="study-heading">Ferramentas de estudo</h2>
          <p>Tudo o que você precisa para estudar pelo edital, treinar e medir a evolução.</p>
        </header>
        <section className="north-explore" aria-label="Recursos de estudo">
          <select
            className="north-tool-picker"
            aria-label="Ferramenta de estudo"
            value={selected}
            onChange={(event) => select(Number(event.currentTarget.value))}
          >
            {FEATURES.map(({ title }, index) => (
              <option key={title} value={index}>
                {title}
              </option>
            ))}
          </select>
          <nav id="ferramentas" aria-label="Explore as ferramentas">
            {FEATURES.map(({ title, icon: Icon }, i) => (
              <button
                key={title}
                type="button"
                aria-pressed={selected === i}
                aria-controls="tool-preview"
                onClick={() => select(i)}
              >
                <Icon size={20} aria-hidden="true" />
                {title}
              </button>
            ))}
          </nav>
          <article id="tool-preview" aria-live="polite">
            <img alt="" key={tool.image} loading="lazy" src={`/media/hero/${tool.image}.webp`} />
            <small>
              0{selected + 1} / 0{FEATURES.length}
            </small>
            <h3>{tool.title}</h3>
            <p>{tool.text}</p>
            <nav aria-label="Navegar pelas ferramentas">
              <button
                type="button"
                aria-label="Ferramenta anterior"
                onClick={() => select((selected + FEATURES.length - 1) % FEATURES.length)}
              >
                <ArrowRight className="rotate-180" size={16} />
              </button>
              <button
                type="button"
                aria-label="Próxima ferramenta"
                onClick={() => select((selected + 1) % FEATURES.length)}
              >
                <ArrowRight size={16} />
              </button>
            </nav>
          </article>
        </section>
      </section>
    </>
  );
}
