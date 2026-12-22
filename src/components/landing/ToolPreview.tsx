import { useState } from "react";
import { Check, X } from "lucide-react";

/* Miniaturas das ferramentas na página "A plataforma". Os dados são ilustrativos e a tela avisa. */

const TOPICS: [string, boolean][] = [
  ["Direitos e garantias fundamentais", true],
  ["Organização do Estado", true],
  ["Administração pública", true],
  ["Segurança pública", false],
  ["Poder Judiciário", false],
];

function Syllabus() {
  const [done, setDone] = useState(() => TOPICS.map(([, d]) => d));
  const total = done.filter(Boolean).length;
  return (
    <>
      <header>
        <strong>Direito Constitucional</strong>
        <span>
          {total} de {TOPICS.length} assuntos
        </span>
      </header>
      <ul className="tp-topics">
        {TOPICS.map(([name], i) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={done[i]}
              onClick={() => setDone((all) => all.map((d, n) => (n === i ? !d : d)))}
            >
              <i aria-hidden="true">{done[i] && <Check />}</i> {name}
            </button>
          </li>
        ))}
      </ul>
      <footer>Toque em um assunto para marcar como estudado.</footer>
    </>
  );
}

const OPTIONS = ["Começou à estudar cedo.", "Entregou o recurso à banca.", "Viajou à Feijó ontem."];
const RIGHT = 1;

function Question() {
  const [answer, setAnswer] = useState<number | null>(null);
  return (
    <>
      <header>
        <strong>Língua Portuguesa</strong>
        <span>Crase</span>
      </header>
      <p className="tp-ask">Em qual frase a crase está correta?</p>
      <ul className="tp-options">
        {OPTIONS.map((text, i) => {
          const state = answer === null ? undefined : i === RIGHT ? "right" : i === answer ? "wrong" : "off";
          return (
            <li key={text}>
              <button type="button" data-state={state} aria-pressed={answer === i} onClick={() => setAnswer(i)}>
                <i aria-hidden="true">
                  {state === "right" ? <Check /> : state === "wrong" ? <X /> : "ABC"[i]}
                </i>
                {text}
              </button>
            </li>
          );
        })}
      </ul>
      <footer role="status">
        {answer === null
          ? "Responda para ver o comentário."
          : `${answer === RIGHT ? "Certo." : "A correta é a B."} Quem entrega, entrega algo a alguém: a + a banca. Não há crase antes de verbo nem de cidade sem artigo.`}
      </footer>
    </>
  );
}

function Bars({ rows, unit }: { rows: [string, number, string][]; unit: string }) {
  return (
    <ul className="tp-bars" aria-label={unit}>
      {rows.map(([name, pct, value]) => (
        <li key={name}>
          <span>{name}</span>
          <b>{value}</b>
          <i aria-hidden="true">
            <em style={{ width: `${pct}%` }} />
          </i>
        </li>
      ))}
    </ul>
  );
}

function MockExam() {
  return (
    <>
      <header>
        <strong>Resultado do simulado</strong>
        <span>2 h 48 min</span>
      </header>
      <p className="tp-figure">
        <strong>43</strong> acertos em 60 questões
      </p>
      <Bars
        unit="Acertos por disciplina"
        rows={[
          ["Português", 80, "12 de 15"],
          ["Direito Penal", 75, "15 de 20"],
          ["Informática", 70, "7 de 10"],
          ["Raciocínio Lógico", 60, "9 de 15"],
        ]}
      />
      <footer>Perdeu mais pontos em Raciocínio Lógico.</footer>
    </>
  );
}

const WEEK: [string, string, string][] = [
  ["Seg", "Português", "1 h"],
  ["Ter", "Direito Penal", "1 h 30"],
  ["Qua", "Informática", "1 h"],
  ["Qui", "Revisão", "40 min"],
  ["Sex", "Raciocínio Lógico", "1 h"],
  ["Sáb", "Simulado", "3 h"],
];

function Plan() {
  return (
    <>
      <header>
        <strong>Semana de estudos</strong>
        <span>8 h 10 min</span>
      </header>
      <ul className="tp-week">
        {WEEK.map(([day, subject, time]) => (
          <li key={day}>
            <b>{day}</b>
            <span>{subject}</span>
            <small>{time}</small>
          </li>
        ))}
      </ul>
      <footer>Domingo ficou livre.</footer>
    </>
  );
}

const ERRORS: [string, string, number][] = [
  ["Concordância verbal", "Português", 6],
  ["Prisão em flagrante", "Processo Penal", 4],
  ["Proposições lógicas", "Raciocínio Lógico", 3],
  ["Atos administrativos", "Direito Administrativo", 2],
];

function Errors() {
  return (
    <>
      <header>
        <strong>Para refazer</strong>
        <span>15 questões</span>
      </header>
      <ul className="tp-errors">
        {ERRORS.map(([topic, subject, count]) => (
          <li key={topic}>
            <span>
              {topic}
              <small>{subject}</small>
            </span>
            <b>{count} {count === 1 ? "erro" : "erros"}</b>
          </li>
        ))}
      </ul>
      <footer>A questão sai da lista quando você acerta.</footer>
    </>
  );
}

function Performance() {
  return (
    <>
      <header>
        <strong>Acertos por matéria</strong>
        <span>Últimos 30 dias</span>
      </header>
      <Bars
        unit="Percentual de acertos por matéria"
        rows={[
          ["Direito Constitucional", 82, "82%"],
          ["Português", 74, "74%"],
          ["Informática", 66, "66%"],
          ["Direito Penal", 61, "61%"],
          ["Raciocínio Lógico", 48, "48%"],
        ]}
      />
      <footer>Raciocínio Lógico é a próxima a revisar.</footer>
    </>
  );
}

const PREVIEWS = {
  edital: Syllabus,
  questoes: Question,
  simulados: MockExam,
  plano: Plan,
  erros: Errors,
  desempenho: Performance,
};

export type ToolId = keyof typeof PREVIEWS;

export function ToolPreview({ tool }: { tool: ToolId }) {
  const Preview = PREVIEWS[tool];
  return (
    <figure className="tp">
      <div className="tp__card">
        <Preview />
      </div>
      <figcaption>Exemplo com dados ilustrativos</figcaption>
    </figure>
  );
}
