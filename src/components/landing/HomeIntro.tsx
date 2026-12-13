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
import "@/styles/home-saas.css";
import "@/styles/home-refine.css";

export const FEATURES: { icon: LucideIcon; title: string; text: string; image: string }[] = [
  {
    image: "card-edital",
    icon: MapIcon,
    title: "Edital organizado",
    text: "O conteúdo programático vira tópicos claros para estudar e acompanhar.",
  },
  {
    image: "card-treinar",
    icon: BrainCircuit,
    title: "Questões por banca",
    text: "Pratique por disciplina, assunto e organizadora, com correção comentada.",
  },
  {
    image: "card-simulados",
    icon: Trophy,
    title: "Simulados",
    text: "Treine tempo e estratégia em uma experiência próxima da prova.",
  },
  {
    image: "card-agenda",
    icon: Compass,
    title: "Plano de estudos",
    text: "Prioridades e revisões ajustadas ao seu edital e à sua rotina.",
  },
  {
    image: "card-material",
    icon: FileSearch,
    title: "Caderno de erros",
    text: "Seus erros viram metas de revisão, sem perder nenhum ponto fraco.",
  },
  {
    image: "card-ranking",
    icon: LineChart,
    title: "Desempenho",
    text: "Acertos, ritmo e lacunas para decidir onde concentrar o esforço.",
  },
];

const fmt = (n: number | undefined) => (typeof n === "number" ? n.toLocaleString("pt-BR") : "—");

export function HomeIntro() {
  const { data } = usePlatformQuestionSummary();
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
              Estude pelo edital, treine com questões da banca e acompanhe sua evolução até o dia da
              prova.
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
          <h2 id="study-heading">Sua preparação</h2>
          {data && (
            <p>
              <b>{fmt(data.registered)}</b> questões cadastradas · <b>{fmt(data.available)}</b>{" "}
              disponíveis para treinar
            </p>
          )}
        </header>
        <section className="north-explore" aria-label="Recursos de estudo">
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
