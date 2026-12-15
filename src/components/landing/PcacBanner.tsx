import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Target } from "lucide-react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { PCAC_EXAM_DATE } from "@/lib/pcacCountdown";

const PCAC_EDITAL = "/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf";
const PCAC_VAGAS = pcAcVerticalCargos.reduce((total, cargo) => total + cargo.vagas, 0);

export function PcacBanner() {
  const { isAuthenticated } = useAuthStatus();
  return (
    <article className="acre-focus" id="concurso-pcac" aria-labelledby="acre-title">
      <header>
        <img src="/media/brasao-acre-oficial.svg" alt="" width={54} height={54} />
        <section>
          <small>PC-AC · IDECAN</small>
          <h2 id="acre-title">Polícia Civil do Acre</h2>
          <p>
            {PCAC_VAGAS} vagas · {pcAcVerticalCargos.length} cargos · Prova em{" "}
            <time dateTime={PCAC_EXAM_DATE}>28/02/2027</time>
          </p>
        </section>
      </header>
      <nav aria-label="Preparação PC-AC">
        {isAuthenticated ? (
          <Link to="/dashboard">
            Estudar <ArrowRight size={16} />
          </Link>
        ) : (
          <Link to="/auth" search={{ mode: "register" }}>
            Estudar <ArrowRight size={16} />
          </Link>
        )}
        <Link to="/dashboard/mapa-idecan">
          <Target size={16} /> Mapa da prova
        </Link>
        <a href={PCAC_EDITAL} target="_blank" rel="noopener noreferrer">
          <FileText size={16} /> Edital
        </a>
      </nav>
      <details>
        <summary>Salário, divulgação e cronograma</summary>
        <section>
          <figure>
            <img
              src="/media/news/pcac-inscricoes-divulgacao.webp"
              width={1255}
              height={507}
              loading="lazy"
              alt="Divulgação do concurso da Polícia Civil do Acre. Inscrições prorrogadas até 14 de janeiro de 2027."
            />
            <figcaption>Divulgação da Polícia Civil do Acre e do Governo do Acre.</figcaption>
          </figure>
          <article>
            <p>Edital nº 001 SEAD/PCAC · 05/11/2026</p>
            <strong>Salário inicial de até {pcAcVerticalCargos[0]?.salario}</strong>
            <p>Prova prevista para <time dateTime={PCAC_EXAM_DATE}>28/02/2027</time>, conforme edital de retificação nº 002 SEAD/PCAC.</p>
            <a href="#pcac-hero-title">Ver contagem regressiva</a>
          </article>
        </section>
      </details>
    </article>
  );
}
