import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PublicPage, useViews, ViewSwitch } from "@/components/landing/PublicPage";
import "@/styles/about-window-pro.css";

export const Route = createFileRoute("/sobre")({
  component: About,
  head: () => ({ meta: [{ title: "Nossa história | Norte Concursos" }] }),
});

const VIEWS = [
  ["projeto", "O projeto"],
  ["quem-somos", "Quem criou"],
  ["trajetoria", "Trajetória"],
] as const;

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
  const [view, setView] = useViews(VIEWS.map(([id]) => id));
  return (
    <PublicPage page="/sobre" name="about">
      <header lang="pt-BR">
        <img src="/media/brand/carreiras-escudo.webp" alt="" width={570} height={818} />
        <div>
          <h1>Franc Denis: da sala de aula à Polícia Federal</h1>
          <p>Criada em Feijó, no Acre, para transformar editais em rotina de estudo com questões, correção e acompanhamento.</p>
        </div>
      </header>
      <ViewSwitch label="Escolha a parte da história" options={VIEWS} value={view} onChange={setView} />
      <section id="projeto" data-active={view === "projeto" || undefined} className="np-about__project" lang="pt-BR">
        <h2>Estudar pode caber na vida real</h2>
        <p>
          Nasceu de quem ensina e de quem estuda para concurso: um edital extenso em passos claros,
          com correção e acompanhamento que cabem na rotina de quem trabalha.
        </p>
        <dl>
          {PRINCIPLES.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <Link to="/desafio-diario" className="nh-btn nh-btn--gold">
          Experimentar o desafio diário <ArrowRight aria-hidden="true" />
        </Link>
      </section>
      <section id="quem-somos" data-active={view === "quem-somos" || undefined} className="np-about__founder" lang="pt-BR">
        <img
          src="/media/franc-denis-recorte.webp"
          alt="Franc Denis, com camisa azul e colete"
          width={1086}
          height={1448}
        />
        <div>
          <span>Quem criou a plataforma</span>
          <h2>Franc Denis</h2>
          <p>
            Criador da plataforma, concurseiro e agente de segurança pública concursado. A trajetória
            passa pela sala de aula, pelo serviço público e pelo estudo.
          </p>
        </div>
      </section>
      <section id="trajetoria" data-active={view === "trajetoria" || undefined} className="np-about__path" lang="pt-BR">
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
        <p>Trajetória informada pelo criador; aprovações passadas não garantem resultado.</p>
      </section>
    </PublicPage>
  );
}
