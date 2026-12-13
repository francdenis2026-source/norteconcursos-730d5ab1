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

const primary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-(--nc-primitive-gold) px-5 text-sm font-bold text-slate-950 transition hover:brightness-110";

export function HomeIntro() {
  const { data } = usePlatformQuestionSummary();
  const { isAuthenticated } = useAuthStatus();
  const [selected, select] = useState(0);
  const tool = FEATURES[selected]!;

  return (
    <>
      <section
        id="inicio"
        aria-labelledby="home-hero-title"
        className="relative isolate scroll-mt-24 overflow-hidden rounded-3xl bg-slate-950 text-white shadow-md"
      >
        <img
          src="/media/hero/landing-hero.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-top"
        />
        <aside
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950 via-slate-950/80 to-slate-950/20 sm:bg-linear-to-r sm:from-slate-950 sm:via-slate-950/75 sm:to-transparent"
        />
        <article className="max-w-xl px-5 pb-6 pt-24 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-(--nc-primitive-gold-soft)">
            <ShieldCheck size={17} /> Carreiras policiais
          </p>
          <h1
            id="home-hero-title"
            className="mt-4 text-4xl font-extrabold leading-none sm:text-5xl lg:text-6xl"
          >
            Do edital ao <br />
            <em className="not-italic text-(--nc-primitive-gold-soft)">dia da prova.</em>
          </h1>
          <p className="pt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:text-base">
            Organize seu estudo pelo edital, resolva questões da sua banca e descubra o que revisar
            antes da prova.
          </p>
          <nav aria-label="Comece a estudar" className="mt-6 flex flex-wrap items-center gap-3">
            {isAuthenticated ? (
              <Link className={primary} to="/dashboard">
                Continuar estudando <ArrowRight size={18} />
              </Link>
            ) : (
              <Link className={primary} to="/auth" search={{ mode: "register" }}>
                Criar conta grátis <ArrowRight size={18} />
              </Link>
            )}
            <a
              href="#concursos"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/40 px-4 text-sm font-semibold hover:bg-white/10"
            >
              Ver concursos
            </a>
          </nav>
        </article>
      </section>
      <DailyChallengeBadge />
      <section id="plataforma" className="my-7 scroll-mt-24" aria-labelledby="study-heading">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="study-heading" className="text-2xl font-bold">
            Ferramentas de estudo
          </h2>
          {data && (
            <p className="text-sm text-muted-foreground">
              <b className="text-foreground">{fmt(data.registered)}</b> questões cadastradas ·{" "}
              <b className="text-foreground">{fmt(data.available)}</b> disponíveis para treinar
            </p>
          )}
        </header>
        <section className="grid gap-3 md:grid-cols-2">
          <nav
            id="ferramentas"
            aria-label="Explore as ferramentas"
            className="grid grid-cols-2 gap-2"
          >
            {FEATURES.map(({ title, icon: Icon }, i) => (
              <button
                type="button"
                key={title}
                aria-pressed={selected === i}
                aria-controls="tool-preview"
                onClick={() => select(i)}
                className="flex min-h-14 items-center gap-2 rounded-xl border bg-card px-3 text-left text-xs font-semibold transition hover:border-(--nc-primitive-gold) aria-pressed:border-(--nc-primitive-gold) aria-pressed:bg-(--nc-primitive-gold)/15 sm:gap-3 sm:text-sm"
              >
                <Icon className="size-5 shrink-0 text-(--home-accent)" aria-hidden="true" />
                {title}
              </button>
            ))}
          </nav>
          <article
            id="tool-preview"
            aria-live="polite"
            className="relative isolate flex min-h-40 flex-col justify-end overflow-hidden rounded-2xl bg-slate-950 p-5 text-white"
          >
            <img
              alt=""
              loading="lazy"
              src={`/media/hero/${tool.image}.webp`}
              className="absolute inset-0 -z-20 size-full object-cover"
            />
            <aside
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950 via-slate-950/80 to-slate-950/20"
            />
            <h3 className="text-xl font-bold text-(--nc-primitive-gold-soft)">{tool.title}</h3>
            <p className="mt-1 max-w-xs text-sm leading-relaxed">{tool.text}</p>
          </article>
        </section>
      </section>
    </>
  );
}
