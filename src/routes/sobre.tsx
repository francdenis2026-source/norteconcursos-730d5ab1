import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PublicPage, useViews, ViewSwitch } from "@/components/landing/PublicPage";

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
  [
    "Direção",
    "Ler o edital, identificar o que merece prioridade e transformar o conteúdo em uma rotina executável, com metas claras para cada etapa do estudo.",
  ],
  [
    "Aprendizado",
    "Resolver questões, compreender a correção de cada erro e voltar ao assunto com uma pergunta melhor, até o conteúdo ficar firme e aplicável na prova.",
  ],
  [
    "Responsabilidade",
    "Valorizar fontes confiáveis, sinalizar o que precisa de revisão e tratar a preparação com seriedade, sem promessa de atalho para a aprovação.",
  ],
];

const MILESTONES = [
  ["2018", "Professor efetivo", "Ingresso na educação municipal de Feijó, no Acre."],
  ["2019", "Segundo cargo de professor", "Nova aprovação no concurso do município de Feijó."],
  ["2021", "Segurança e tecnologia no ISE/AC", "Aprovado para agente socioeducativo e técnico de informática, com efetivação como agente."],
  ["2023", "Agente penitenciário", "Aprovação no concurso do Estado do Acre."],
  ["2025", "Agente da Polícia Federal", "56,00 pontos líquidos e 13.104ª colocação na prova objetiva, ampla concorrência: 82 acertos, 26 erros e 12 em branco. Resultado registrado na plataforma, com o boletim da Cebraspe como fonte."],
];

function About() {
  const [view, setView] = useViews(VIEWS.map(([id]) => id));
  return (
    <PublicPage page="/sobre" name="about">
      <header lang="pt-BR">
        <img src="/media/brand/carreiras-escudo.webp" alt="" width={570} height={818} />
        <div>
          <h1>Nossa história tem um norte</h1>
          <p>
            De Feijó, no Acre, uma plataforma que une educação, segurança pública e tecnologia para
            preparar candidatos com direção, método e responsabilidade.
          </p>
        </div>
      </header>
      <ViewSwitch label="Escolha a parte da história" options={VIEWS} value={view} onChange={setView} />
      <section id="projeto" data-active={view === "projeto" || undefined} className="np-about__project" lang="pt-BR">
        <h2>Estudar pode caber na vida real</h2>
        <p>
          A Norte Concursos nasceu da experiência de quem ensina e de quem estuda para concurso:
          transformar um edital extenso em próximos passos claros, com questões, correções e
          acompanhamento que cabem na rotina de quem trabalha e tem pouco tempo, sem perder o rigor
          que a aprovação exige.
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
            Desenvolvedor da Norte Concursos, concurseiro e agente de segurança pública concursado.
            Sua trajetória foi construída entre a sala de aula, o serviço público e o estudo para
            concursos.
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
        <p>
          Trajetória informada pelo desenvolvedor. As aprovações individuais não representam garantia
          de resultado para outros candidatos.
        </p>
      </section>
    </PublicPage>
  );
}
