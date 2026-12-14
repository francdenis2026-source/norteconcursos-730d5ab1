import { HeroBackdropClock } from "./HeroBackdropClock";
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
  ShieldCheck,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DailyChallengeBadge } from "@/components/landing/DailyChallengeBadge";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";

export const FEATURES = [
  {
    image: "card-edital",
    to: "/dashboard/edital",
    icon: MapIcon,
    title: "Edital organizado",
    text: "Veja os tópicos de cada disciplina e acompanhe o que já estudou.",
  },
  {
    image: "card-treinar",
    to: "/dashboard/question-trainer",
    icon: BrainCircuit,
    title: "Questões por banca",
    text: "Filtre por banca, disciplina e assunto. Confira os comentários após responder.",
  },
  {
    image: "card-simulados",
    to: "/dashboard/mock-exams",
    icon: Trophy,
    title: "Simulados",
    text: "Resolva um simulado com cronômetro e confira o resultado por disciplina.",
  },
  {
    image: "card-agenda",
    to: "/dashboard/cronograma",
    icon: Compass,
    title: "Plano de estudos",
    text: "Distribua as disciplinas do edital pelos dias que você tem para estudar.",
  },
  {
    image: "card-material",
    to: "/dashboard/errors",
    icon: FileSearch,
    title: "Caderno de erros",
    text: "Refaça as questões que errou e confira quais assuntos ainda exigem revisão.",
  },
  {
    image: "card-ranking",
    to: "/dashboard/performance",
    icon: LineChart,
    title: "Desempenho",
    text: "Compare seus acertos por matéria e acompanhe o tempo de estudo.",
  },
] as const satisfies readonly {
  icon: LucideIcon;
  title: string;
  text: string;
  image: string;
  to: `/dashboard/${string}`;
}[];

const fmt = (n: number | undefined) => (typeof n === "number" ? n.toLocaleString("pt-BR") : "—");

export function HomeIntro() {
  const { data, isError, refetch, isFetching } = usePlatformQuestionSummary();
  const { isAuthenticated } = useAuthStatus();
  const [selected, select] = useState(0);
  const tool = FEATURES[selected]!;

  return (
    <>
      <section id="inicio" aria-labelledby="home-hero-title" className="north-stage">
        <section className="north-wrap north-layout" aria-label="Preparação para concursos">
          <HeroBackdropClock />
          <article className="north-copy">
            <p className="north-eyebrow">
              <ShieldCheck size={17} /> Preparação para concursos
            </p>
            <h1 id="home-hero-title">
              Carreiras <br />
              <em>policiais.</em>
            </h1>
            <p className="north-lead">
              Pratique com provas anteriores e veja quais assuntos merecem mais atenção.
            </p>
            <nav aria-label="Comece a estudar">
              {isAuthenticated ? (
                <Link className="north-start" to="/dashboard">
                  Continuar estudando <ArrowRight size={18} />
                </Link>
              ) : (
                <Link className="north-start" to="/auth" search={{ mode: "register" }}>
                  Criar conta grátis <ArrowRight size={18} />
                </Link>
              )}
              <a href="#concursos" className="north-secondary">
                Ver concursos
              </a>
            </nav>
            <OpeningReplay />
          </article>
        </section>
      </section>

      <section className="north-wrap north-train" aria-label="Treino gratuito">
        <DailyChallengeBadge />
      </section>
      <section id="plataforma" className="north-wrap north-tools" aria-labelledby="study-heading">
        <header>
          <h2 id="study-heading">Ferramentas de estudo</h2>
          {data ? (
            <p>
              <b>{fmt(data.registered)}</b> questões cadastradas · <b>{fmt(data.available)}</b>{" "}
              disponíveis para treinar
            </p>
          ) : isError ? (
            <button
              type="button"
              className="north-retry"
              onClick={() => void refetch()}
              disabled={isFetching}
            >
              {isFetching ? "Consultando acervo…" : "Recarregar totais do acervo"}
            </button>
          ) : (
            <p role="status">Consultando acervo…</p>
          )}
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
            {isAuthenticated ? (
              <Link className="north-tool-open" to={tool.to} aria-label={`Abrir ${tool.title}`}>
                Abrir ferramenta <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <Link className="north-tool-open" to="/auth" search={{ mode: undefined }}>
                Entrar para usar <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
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
