import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { PCPI_EXAM } from "@/lib/pcpiExam";
import { PCPR_EXAM } from "@/lib/pcprExam";
import { PCSC_EXAM } from "@/lib/pcscExam";

/** Provas já disponíveis no banco de questões; cada capa pertence ao próprio concurso. */
const EXAMS = [
  {
    sigla: "PC-SC",
    name: "Polícia Civil de Santa Catarina",
    image: "/media/hero/pcsc-capa.webp",
    meta: `${PCSC_EXAM.board} · ${PCSC_EXAM.year}`,
    roles: PCSC_EXAM.roles.join(" · "),
  },
  {
    sigla: "PC-PR",
    name: "Polícia Civil do Paraná",
    image: "/media/hero/pcpr-capa.webp",
    meta: `${PCPR_EXAM.board} · aplicada em ${PCPR_EXAM.appliedOn}`,
    roles: PCPR_EXAM.roles.join(" · "),
  },
  {
    sigla: "PC-PI",
    name: "Polícia Civil do Piauí",
    image: "/media/hero/pcpi-capa.webp",
    meta: `${PCPI_EXAM.board} · ${PCPI_EXAM.year}`,
    roles: PCPI_EXAM.roles.join(" · "),
  },
];

/** Provas recentes já disponíveis para treinar. */
export function ContestShowcase() {
  const { isAuthenticated } = useAuthStatus();
  return (
    <section className="my-7" aria-labelledby="recent-exams">
      <h2 id="recent-exams" className="mb-4 text-2xl font-bold">
        Provas recentes para treinar
      </h2>
      <ul className="grid gap-3 lg:grid-cols-3">
        {EXAMS.map((exam) => (
          <li
            key={exam.sigla}
            className="flex items-center gap-3 rounded-2xl border bg-card p-3 lg:flex-col lg:items-stretch"
          >
            <img
              src={exam.image}
              alt=""
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              className="w-1/3 rounded-xl object-contain lg:w-full"
            />
            <article className="flex min-w-0 flex-1 flex-col items-start gap-1 lg:px-2">
              <h3 className="text-base font-bold">{exam.sigla}</h3>
              <p className="text-sm font-medium">{exam.name}</p>
              <small className="text-muted-foreground">{exam.meta}</small>
              <p className="grow text-xs text-muted-foreground">{exam.roles}</p>
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"
                >
                  Treinar questões <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  to="/auth"
                  search={{ mode: "register" }}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"
                >
                  Treinar questões <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </article>
          </li>
        ))}
      </ul>
      <p className="sx-note sx-note--highlight">
        <ShieldAlert className="sx-note__icon" aria-hidden="true" />
        <span>
          <strong>Iniciativa educacional independente</strong>, sem vínculo ou endosso das Polícias
          Civis, governos ou bancas. Artes ilustrativas. Consulte os documentos oficiais de cada
          concurso.
        </span>
      </p>
    </section>
  );
}
