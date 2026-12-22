import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

type Step = { to: string; label: string; search?: Record<string, string> };
type Scene = { image: string; text: string; steps: Step[] };

const TRAIN: Step = { to: "/dashboard/question-trainer", label: "Treinar questões" };
const ERRORS: Step = { to: "/dashboard/errors", label: "Rever meus erros" };
const PANEL: Step = { to: "/dashboard/painel-investigador", label: "Painel do Investigador" };
const PLAN: Step = { to: "/dashboard/plano-estudo-pcac", label: "Plano de estudo" };
const MATERIAL: Step = { to: "/dashboard/material", label: "Material didático" };
const MOCK: Step = { to: "/dashboard/mock-exams", label: "Fazer um simulado" };

const SCENES: Record<string, Scene> = {
  "Questões": { image: "trainer", text: "Pratique por disciplina e volte aos erros antes de avançar.", steps: [TRAIN, ERRORS, MOCK] },
  "Provas": { image: "exam-hall", text: "Treine no tempo da prova e veja onde perdeu pontos.", steps: [MOCK, TRAIN, ERRORS] },
  "Mapa IDECAN": { image: "pcpr-investigacao", text: "Estude na proporção em que cada disciplina cai na prova.", steps: [PANEL, TRAIN, PLAN] },
  "Desempenho": { image: "painel-aluno-direcao-estudos", text: "Sua evolução muda a cada sessão. Escolha a próxima.", steps: [TRAIN, ERRORS, PLAN] },
  "Material didático": { image: "study-desk", text: "Leia um assunto e confirme com questões em seguida.", steps: [MATERIAL, TRAIN, PANEL] },
  "Planejamento": { image: "field-map", text: "Comece hoje pelo conteúdo que mais pesa na sua prova.", steps: [PLAN, PANEL, MATERIAL] },
};

/** Ocupa só o espaço que sobra abaixo de uma tela curta, com os próximos passos da área; some quando não há sobra. */
export function StudyScene({ group, pathname }: { group: string | undefined; pathname: string }) {
  const scene = SCENES[group ?? ""] ?? SCENES["Planejamento"]!;
  const steps = scene.steps.filter((step) => step.to !== pathname.replace(/\/$/, "")).slice(0, 2);
  return (
    <aside className="ak-scene no-print" aria-label="Próximos passos">
      <div style={{ backgroundImage: `linear-gradient(0deg, rgb(10 15 19 / 92%), rgb(10 15 19 / 25%) 75%), url(/media/hero/${scene.image}.webp)` }}>
        <p>{scene.text}</p>
        {steps.map((step) => (
          <Link key={step.to} to={step.to} search={(step.search ?? {}) as never}>
            {step.label} <ArrowRight aria-hidden="true" />
          </Link>
        ))}
      </div>
    </aside>
  );
}
