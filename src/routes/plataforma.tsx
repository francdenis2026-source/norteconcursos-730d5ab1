import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BrainCircuit,
  CalendarDays,
  Check,
  FileSearch,
  LineChart,
  Map as MapIcon,
  Timer,
} from "lucide-react";
import { PublicPage } from "@/components/landing/PublicPage";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";

export const Route = createFileRoute("/plataforma")({
  component: Platform,
  head: () => ({
    meta: [
      { title: "A plataforma | Norte Concursos" },
      {
        name: "description",
        content:
          "Edital organizado, questões por banca, simulados, plano de estudos, caderno de erros e desempenho em um só lugar.",
      },
    ],
  }),
});

const TOOLS = [
  {
    icon: MapIcon,
    title: "Edital organizado",
    text: "O edital separado por disciplina e assunto, para você saber o que já estudou e o que falta.",
    points: ["Tópicos por disciplina", "Assuntos estudados marcados", "Questões ligadas ao assunto"],
    image: "study-desk",
    to: "/dashboard/edital",
  },
  {
    icon: BrainCircuit,
    title: "Questões por banca",
    text: "Treine do jeito que a prova cobra, com filtros e comentário depois de cada resposta.",
    points: ["Filtro por banca, disciplina e assunto", "Comentário após responder", "Provas anteriores completas"],
    image: "trainer",
    to: "/dashboard/question-trainer",
  },
  {
    icon: Timer,
    title: "Simulados",
    text: "Resolva com o tempo correndo e veja em quais disciplinas você ganhou ou perdeu pontos.",
    points: ["Cronômetro de prova", "Resultado por disciplina", "Histórico dos simulados"],
    image: "exam-hall",
    to: "/dashboard/mock-exams",
  },
  {
    icon: CalendarDays,
    title: "Plano de estudos",
    text: "Distribua as disciplinas do edital pelos dias que você realmente tem para estudar.",
    points: ["Rotina por dia da semana", "Disciplinas do seu edital", "Revisões na agenda"],
    image: "dashboard",
    to: "/dashboard/cronograma",
  },
  {
    icon: FileSearch,
    title: "Caderno de erros",
    text: "As questões que você errou ficam guardadas para refazer e entender o que ainda confunde.",
    points: ["Erros reunidos por assunto", "Refazer quando quiser", "Assuntos que pedem revisão"],
    image: "pcpr-investigacao",
    to: "/dashboard/errors",
  },
  {
    icon: LineChart,
    title: "Desempenho",
    text: "Acompanhe seus acertos por matéria e o tempo dedicado para decidir o próximo passo.",
    points: ["Acertos por matéria", "Tempo de estudo", "Evolução ao longo das semanas"],
    image: "plano-premium-equipe",
    to: "/dashboard/performance",
  },
] as const;

function Platform() {
  const { isAuthenticated } = useAuthStatus();
  const [selected, select] = useState(0);
  const tool = TOOLS[selected]!;
  return (
    <PublicPage page="/plataforma" name="platform">
      <div className="np-platform__menu">
        <header>
          <h1>A plataforma</h1>
          <p>Seis ferramentas que trabalham juntas, do edital ao dia da prova.</p>
        </header>
        <div role="group" aria-label="Ferramentas de estudo">
          {TOOLS.map(({ title, icon: Icon }, i) => (
            <button
              key={title}
              type="button"
              aria-pressed={i === selected}
              aria-controls="ferramenta"
              onClick={() => select(i)}
            >
              <Icon aria-hidden="true" /> {title}
            </button>
          ))}
        </div>
      </div>
      <article id="ferramenta" className="np-platform__stage" aria-live="polite">
        <img key={tool.image} src={`/media/hero/${tool.image}.webp`} alt="" width={1672} height={941} />
        <div>
          <h2>{tool.title}</h2>
          <p>{tool.text}</p>
          <ul>
            {tool.points.map((point) => (
              <li key={point}>
                <Check aria-hidden="true" /> {point}
              </li>
            ))}
          </ul>
          {isAuthenticated ? (
            <Link to={tool.to as string} className="nh-btn nh-btn--gold">
              Abrir ferramenta <ArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <Link to="/auth" search={{ mode: "register" }} className="nh-btn nh-btn--gold">
              Criar conta grátis <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    </PublicPage>
  );
}
