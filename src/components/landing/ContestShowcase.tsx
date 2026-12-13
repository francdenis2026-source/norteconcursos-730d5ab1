import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { rememberHomePaper } from "@/lib/afterAuth";
import { homeExams } from "@/lib/homeExams";

const boards = ["Todas", ...new Set(homeExams.map((exam) => exam.board))];

function ExamCard({
  exam,
  authenticated,
}: {
  exam: (typeof homeExams)[number];
  authenticated: boolean;
}) {
  const [choice, setChoice] = useState("");
  const paper = exam.papers.find((item) => item.career === choice) ?? exam.papers[0]!;
  const remember = () => rememberHomePaper(exam.id + "/" + paper.career);
  return (
    <section className="exam-paper" aria-live="polite">
      <img src={exam.image} loading="lazy" decoding="async" alt="" width={1672} height={941} />
      <article>
        <small>
          {exam.board} · {exam.year}
        </small>
        <h3>{exam.name}</h3>
        <label htmlFor={exam.id}>Cargo</label>
        {exam.papers.length > 1 ? (
          <select
            value={paper.career}
            id={exam.id}
            aria-label={`Cargo na ${exam.id}`}
            onChange={(e) => setChoice(e.currentTarget.value)}
          >
            {exam.papers.map((item) => (
              <option key={item.career} value={item.career}>
                {item.career}
              </option>
            ))}
          </select>
        ) : (
          <output id={exam.id}>{paper.career}</output>
        )}
        {authenticated ? (
          <Link className="paper-start" to="/dashboard/question-trainer" search={paper}>
            Treinar esta prova <ArrowRight size={16} />
          </Link>
        ) : (
          <nav aria-label={`Acesso ao treino da ${exam.id}`}>
            <Link
              className="paper-start"
              to="/auth"
              search={{ mode: undefined }}
              onClick={remember}
            >
              Entrar para treinar <ArrowRight size={16} />
            </Link>
            <Link to="/auth" search={{ mode: "register" }} onClick={remember}>
              Criar conta
            </Link>
          </nav>
        )}
      </article>
    </section>
  );
}

export function ContestShowcase() {
  const { isAuthenticated } = useAuthStatus();
  const [board, setBoard] = useState("Todas");
  const [chosen, choose] = useState("");
  const matches = homeExams.filter((exam) => board === "Todas" || exam.board === board);
  const exam = matches.find((item) => item.id === chosen) ?? matches[0]!;
  return (
    <section className="exam-finder" aria-labelledby="recent-exams">
      <header>
        <h2 id="recent-exams">Provas anteriores</h2>
        <nav aria-label="Filtrar por banca">
          {boards.map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={board === b}
              onClick={() => {
                setBoard(b);
                choose("");
              }}
            >
              {b}
            </button>
          ))}
        </nav>
      </header>
      {matches.length > 1 && (
        <nav aria-label="Escolha a prova" className="paper-picker">
          {matches.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={item.id === exam.id}
              onClick={() => choose(item.id)}
            >
              {item.id}
            </button>
          ))}
        </nav>
      )}
      <ExamCard key={exam.id} exam={exam} authenticated={isAuthenticated} />
      <footer>
        Treino com questões disponíveis no acervo. Plataforma independente, sem vínculo com órgãos
        públicos ou bancas.
      </footer>
    </section>
  );
}
