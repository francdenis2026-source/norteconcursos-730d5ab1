import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicPage } from "@/components/landing/PublicPage";
import "@/styles/areas-publicas.css";

export const Route = createFileRoute("/sobre")({
  component: About,
  head: () => ({ meta: [{ title: "Nossa história | Norte Concursos" }] }),
});

/** Só aprovações entram na linha do tempo; a prova de 2025 é registro de desempenho e fica à parte. */
const APPROVALS: [string, string, string][] = [
  ["2018", "Professor efetivo", "Educação municipal de Feijó, Acre."],
  ["2019", "Segundo cargo", "Nova aprovação no concurso do município de Feijó."],
  ["2021", "ISE/AC", "Agente socioeducativo e técnico de informática."],
  ["2023", "Agente penitenciário", "Aprovação no concurso do Estado do Acre."],
];

const PF_RESULT: [string, string][] = [
  ["82", "acertos"],
  ["56,00", "pontos"],
  ["13.104ª", "colocação"],
];

const PRINCIPLES: [string, string][] = [
  ["Direção", "O edital define prioridades e rotina, com metas por etapa."],
  ["Aprendizado", "Errar, entender a correção e voltar ao assunto."],
  ["Responsabilidade", "Fontes oficiais e vigência conferida em cada conteúdo."],
];

function About() {
  return (
    <PublicPage page="/sobre" name="story">
      <figure className="ap-story__photo">
        <img
          src="/media/franc-denis-recorte.webp"
          alt="Franc Denis, com camisa azul e colete"
          width={543}
          height={724}
          loading="eager"
          decoding="sync"
        />
        <figcaption>
          <strong>Franc Denis</strong>
          <span>Criador da Norte Concursos, professor e servidor público concursado em Feijó, Acre.</span>
        </figcaption>
      </figure>

      <div className="ap-story__body">
        <header>
          <h1>Quatro aprovações e o que aprendi estudando</h1>
          <p>
            A plataforma nasceu da rotina de quem trabalha e estuda em Feijó, no Acre. O histórico
            abaixo é a base do conteúdo do site.
          </p>
        </header>

        <ol className="ap-story__line" aria-label="Aprovações em concursos">
          {APPROVALS.map(([year, title, text]) => (
            <li key={year}>
              <time dateTime={year}>{year}</time>
              <h2>{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <section className="ap-story__exam" aria-labelledby="prova-pf">
          <div>
            <h2 id="prova-pf">Prova da Polícia Federal, 2025</h2>
            <p>Resultado registrado com o boletim da Cebraspe.</p>
          </div>
          <dl>
            {PF_RESULT.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <dl className="ap-story__method" aria-label="Como o conteúdo é feito">
          {PRINCIPLES.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>

        <footer>
          <Link to="/desafio-diario" className="nh-btn nh-btn--gold">
            Experimentar o desafio diário <ArrowRight aria-hidden="true" />
          </Link>
          <p>
            Trajetória informada pelo criador; aprovações passadas não garantem resultado a outros
            candidatos.
          </p>
        </footer>
      </div>
    </PublicPage>
  );
}
