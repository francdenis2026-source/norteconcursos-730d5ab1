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

const PRINCIPLES: [string, string][] = [
  ["Direção", "O edital vira prioridade e rotina com metas por etapa."],
  ["Aprendizado", "Errar, entender a correção e voltar ao assunto."],
  ["Responsabilidade", "Fontes oficiais e vigência conferida em cada conteúdo."],
];

const MILESTONES: [string, string, string][] = [
  ["2018", "Professor efetivo", "Educação municipal de Feijó, Acre."],
  ["2019", "Segundo cargo", "Nova aprovação no município de Feijó."],
  ["2021", "ISE/AC", "Agente socioeducativo e técnico de informática."],
  ["2023", "Agente penitenciário", "Aprovação no concurso do Estado do Acre."],
  ["2025", "Polícia Federal", "82 acertos · 56,00 pontos · 13.104ª colocação boletim Cebraspe."],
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
          <img src="/media/franc-denis-recorte.webp" alt="Franc Denis, com camisa azul e colete" />
        </figure>
        <div className="np-hist__body">
          <motion.h1 {...st(0)}>
            Franc Denis, <em>da sala de aula à Polícia Federal</em>
          </motion.h1>
          <motion.p className="np-hist__intro" {...st(1)}>
            Criada em Feijó, no Acre, para transformar editais em rotina de estudo com questões,
            correção e acompanhamento.
          </motion.p>
          <motion.dl className="np-hist__principles" {...st(2)}>
            {PRINCIPLES.map(([t, d]) => (
              <div key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </motion.dl>
          <motion.div className="np-hist__path" {...st(3)}>
            {MILESTONES.map(([y, t, d]) => (
              <div key={y}>
                <time>{y}</time>
                <p>
                  <b>{t}</b> <small>{d}</small>
                </p>
              </div>
            ))}
          </motion.div>
          <motion.div className="np-hist__foot" {...st(4)}>
            <Link to="/desafio-diario" className="nh-btn nh-btn--gold">
              Experimentar o desafio diário <ArrowRight aria-hidden="true" />
            </Link>
            <span className="np-hist__note">
              Trajetória informada pelo criador; aprovações passadas não garantem resultado.
            </span>
          </motion.div>
        </div>
      </div>
    </PublicPage>
  );
}
