import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PublicPage } from "@/components/landing/PublicPage";
import "@/styles/about-page-pro.css";

export const Route = createFileRoute("/sobre")({
  component: About,
  head: () => ({ meta: [{ title: "Nossa história | Norte Concursos" }] }),
});

const PRINCIPLES = [
  ["Direção", "O edital vira prioridade e rotina com metas por etapa."],
  ["Aprendizado", "Errar, entender a correção e voltar ao assunto."],
  ["Responsabilidade", "Fontes oficiais e vigência conferida em cada conteúdo."],
];

const MILESTONES = [
  ["2018", "Professor efetivo", "Educação municipal de Feijó, Acre."],
  ["2019", "Segundo cargo", "Nova aprovação no município de Feijó."],
  ["2021", "ISE/AC", "Agente socioeducativo e técnico de informática."],
  ["2023", "Agente penitenciário", "Aprovação no concurso do Estado do Acre."],
  ["2025", "Polícia Federal", "82 acertos · 56,00 pontos · 13.104ª colocação boletim Cebraspe."],
];

function About() {
  return (
    <PublicPage page="/sobre" name="about2">
      <div className="np-about2" lang="pt-BR">
        <figure className="np-about2__portrait">
          <img
            src="/media/franc-denis-recorte.webp"
            alt="Franc Denis, com camisa azul e colete"
            width={1086}
            height={1448}
          />
          <figcaption>
            <span>Quem criou a plataforma</span>
            <strong>Franc Denis</strong>
            <small>Criador da Norte Concursos, concurseiro e agente de segurança pública concursado.</small>
          </figcaption>
        </figure>

        <div className="np-about2__body">
          <header>
            <h1>Franc Denis: da sala de aula à Polícia Federal</h1>
            <p>
              Criada em Feijó, no Acre, para transformar editais em rotina de estudo com questões,
              correção e acompanhamento.
            </p>
          </header>

          <section aria-label="Princípios" className="np-about2__principles">
            {PRINCIPLES.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </section>

          <section aria-label="Trajetória" className="np-about2__timeline">
            <h2>Quem conhece a jornada</h2>
            <ol>
              {MILESTONES.map(([year, title, text]) => (
                <li key={year}>
                  <time>{year}</time>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <footer>
            <Link to="/desafio-diario" className="nh-btn nh-btn--gold">
              Experimentar o desafio diário <ArrowRight aria-hidden="true" />
            </Link>
            <p>Trajetória informada pelo criador; aprovações passadas não garantem resultado.</p>
          </footer>
        </div>
      </div>
    </PublicPage>
  );
}
