import * as React from "react";
import { examDaysLeft } from "@/lib/examClock";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, GraduationCap, ListChecks, Target, LibraryBig, Network } from "lucide-react";
import "@/styles/edital-command-center.css";
import { PlatformQuestionCounts } from "@/components/dashboard/PlatformQuestionCounts";

const EXAM_DATE = "2027-02-28";

/** Número que sobe suavemente até o valor (sem animação para quem pede menos movimento). */
const actions = [
  {
    to: "/dashboard/estudo-pc-acre",
    title: "Estudar",
    text: "Disciplinas, questões, teoria e simuladores",
    icon: GraduationCap,
    tone: "gold",
    primary: true,
  },
  {
    to: "/dashboard/pc-acre-edital",
    title: "Edital e checklist",
    text: "Conteúdo programático, progresso e guia em PDF",
    icon: ListChecks,
    tone: "violet",
  },
  {
    to: "/dashboard/plano-estudo-pcac",
    title: "Plano de estudo",
    text: "Cronograma dia a dia até a prova",
    icon: CalendarDays,
    tone: "teal",
  },
  {
    to: "/dashboard/mapa-idecan",
    title: "Prova e banca",
    text: "Mapa da prova, estatísticas e como a IDECAN cobra",
    icon: Target,
    tone: "blue",
  },
  {
    to: "/dashboard/inteligencia-idecan",
    title: "Acervo IDECAN",
    text: "Provas oficiais, textos-base e gabaritos",
    icon: LibraryBig,
    tone: "gold",
  },
  {
    to: "/dashboard/inteligencia-idecan",
    hash: "conteudos-idecan",
    title: "Mapa de conteúdos",
    text: "Disciplinas, assuntos e subassuntos",
    icon: Network,
    tone: "teal",
  },
] as const;

/** Concurso ativo e acervo da plataforma num só bloco, com ações diretas. */
export function EditalCommandCenter() {
  const days = examDaysLeft(EXAM_DATE) ?? 0;
  return (
    <div className="ecc no-print">
      <article className="ecc-contest" aria-labelledby="ecc-title">
        <img className="ecc-contest__bg" src="/media/hero/landing-pcac.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="ecc-banner" role="img" aria-label="PC-AC 2026: edital verticalizado, questões da banca IDECAN e plano de 8 semanas">
          <img className="ecc-banner__crest" src="/media/brasao-pcac-oficial.jpg" alt="" aria-hidden="true" width={56} height={68} loading="lazy" decoding="async" />
          <div className="ecc-banner__txt">
            <small>Concurso em foco · PC-AC 2026</small>
            <strong>Do edital à aprovação, com método.</strong>
            <span>Edital verticalizado, questões da banca IDECAN e plano de 8 semanas.</span>
          </div>
          <span className="ecc-banner__seal" aria-hidden="true">001/2026</span>
        </div>
        <div className="ecc-contest__top">
          <div className="ecc-contest__copy">
            <p className="ecc-eyebrow">
              <span className="ecc-live" aria-hidden="true" /> Edital aberto · IDECAN
            </p>
            <h3 id="ecc-title">Polícia Civil do Acre 2026</h3>
            <ul className="ecc-facts" aria-label="Dados do concurso">
              <li>
                <b>139</b> vagas
              </li>
              <li>
                <b>6</b> cargos
              </li>
              <li>
                Prova <b>28/02/2027</b>
              </li>
            </ul>
          </div>
          {days >= 0 && (
            <div className="ecc-countdown" aria-label={`Faltam ${days} dias para a prova`}>
              <b>{days}</b>
              <span>{days === 1 ? "dia" : "dias"} para a prova</span>
            </div>
          )}
        </div>
        <nav className="ecc-actions" aria-label="Acessos do concurso PC-AC 2026">
          {actions.map((a, i) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.title}
                to={a.to}
                {...("hash" in a ? { hash: a.hash as string } : {})}
                {...("search" in a ? { search: a.search as never } : {})}
                className="ecc-action"
                data-tone={a.tone}
                data-primary={"primary" in a || undefined}
                                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="ecc-action__icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="ecc-action__text">
                  <strong>{a.title}</strong>
                  <small>{a.text}</small>
                </span>
                <ArrowRight className="ecc-action__go" aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
      </article>
      <PlatformQuestionCounts compact />
    </div>
  );
}
