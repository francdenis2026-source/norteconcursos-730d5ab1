import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicPage } from "@/components/landing/PublicPage";
import "@/styles/about-editorial.css";

export const Route = createFileRoute("/sobre")({
  component: About,
  head: () => ({ meta: [{ title: "Nossa história | Norte Concursos" }] }),
});

/** Histórico real: as aprovações são as de 2018–2023; a prova de 2025 é registro de desempenho. */
const CONQUESTS: [string, string, string][] = [
  ["2018", "Professor efetivo", "Educação municipal de Feijó, Acre."],
  ["2019", "Segundo cargo", "Nova aprovação no concurso do município de Feijó."],
  ["2021", "ISE/AC", "Agente socioeducativo e técnico de informática."],
  ["2023", "Agente penitenciário", "Aprovação no concurso do Estado do Acre."],
  ["2025", "Prova da Polícia Federal", "82 acertos · 56,00 pontos · 13.104ª colocação, registrada com o boletim da Cebraspe."],
];

const PRINCIPLES: [string, string][] = [
  ["Direção", "O edital define prioridades e rotina, com metas por etapa."],
  ["Aprendizado", "Errar, entender a correção e voltar ao assunto."],
  ["Responsabilidade", "Fontes oficiais e vigência conferida em cada conteúdo."],
];

function About() {
  const reduced = useReducedMotion();
  const st = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0.75, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.26, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] as const },
        };
  return (
    <PublicPage page="/sobre" name="historia">
      <div className="np-hist" lang="pt-BR">
        <figure className="np-hist__photo">
          <img
            src="/media/franc-denis-recorte.webp"
            alt="Franc Denis, com camisa azul e colete"
            width={543}
            height={724}
            loading="eager"
            decoding="sync"
          />
          <figcaption>
            <span>Quem criou a plataforma</span>
            <strong>Franc Denis</strong>
            <small>Criador da Norte Concursos, professor e servidor público concursado em Feijó, Acre.</small>
          </figcaption>
        </figure>

        <div className="np-hist__body">
          <motion.header {...st(0)}>
            <h1>
              Quatro aprovações e <em>o que aprendi estudando</em>
            </h1>
            <p>
              A plataforma nasceu da rotina de quem trabalha e estuda em Feijó, no Acre. O
              histórico abaixo é a base do conteúdo do site.
            </p>
          </motion.header>

          <motion.section aria-label="Histórico de conquistas" className="np-hist__conquests" {...st(1)}>
            <h2>Histórico de conquistas</h2>
            <ol>
              {CONQUESTS.map(([year, title, text], i) => (
                <li key={year} data-ultima={i === CONQUESTS.length - 1 || undefined}>
                  <time>{year}</time>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.section>

          <motion.dl aria-label="Como o conteúdo é feito" className="np-hist__principles" {...st(2)}>
            {PRINCIPLES.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div className="np-hist__foot" {...st(3)}>
            <Link to="/desafio-diario" className="nh-btn nh-btn--gold">
              Experimentar o desafio diário <ArrowRight aria-hidden="true" />
            </Link>
            <span className="np-hist__note">
              Trajetória informada pelo criador; aprovações passadas não garantem resultado a outros candidatos.
            </span>
          </motion.div>
        </div>
      </div>
    </PublicPage>
  );
}
