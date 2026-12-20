import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { rememberHomePaper } from "@/lib/afterAuth";
import { homeExams } from "@/lib/homeExams";

/** Fotos sem texto: as capas já trazem o nome do órgão e repetiriam o título. */
const PHOTOS: Record<string, string> = {
  "PC-SC": "pcsc-viatura",
  "PC-PR": "pcpr-investigacao",
  "PC-PI": "plano-plus-carreira",
};

function ExamRow({
  exam,
  authenticated,
}: {
  exam: (typeof homeExams)[number];
  authenticated: boolean;
}) {
  const [choice, setChoice] = useState("");
  const paper = exam.papers.find((item) => item.career === choice) ?? exam.papers[0]!;
  return (
    <li>
      <img
        src={PHOTOS[exam.id] ? `/media/hero/${PHOTOS[exam.id]}.webp` : exam.image}
        loading="lazy"
        decoding="async"
        alt=""
        width={1672}
        height={941}
      />
      <div className="nh-exams__name">
        <h3>{exam.name}</h3>
        <p>
          Prova {exam.board} de {exam.year}
        </p>
      </div>
      {exam.papers.length > 1 ? (
        <select
          value={paper.career}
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
        <span className="nh-exams__role">{paper.career}</span>
      )}
      {authenticated ? (
        <Link
          className="nh-btn nh-btn--gold"
          to="/dashboard/question-trainer"
          search={paper}
          aria-label={`Treinar a prova da ${exam.id}`}
        >
          Treinar <ArrowRight aria-hidden="true" />
        </Link>
      ) : (
        <Link
          className="nh-btn nh-btn--gold"
          to="/auth"
          search={{ mode: undefined }}
          onClick={() => rememberHomePaper(exam.id + "/" + paper.career)}
          aria-label={`Entrar para treinar a prova da ${exam.id}`}
        >
          Treinar <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </li>
  );
}

export function ContestShowcase() {
  const { isAuthenticated } = useAuthStatus();
  return (
    <section className="nh-exams" aria-labelledby="recent-exams">
      <h2 id="recent-exams">Provas anteriores</h2>
      <ul>
        {homeExams.map((exam) => (
          <ExamRow key={exam.id} exam={exam} authenticated={isAuthenticated} />
        ))}
      </ul>
      <p className="nh-exams__note">
        A Norte Concursos é uma plataforma independente de preparação, sem vínculo com órgãos públicos ou bancas examinadoras. Confira sempre o edital e os comunicados oficiais do seu concurso.
      </p>
    </section>
  );
}
