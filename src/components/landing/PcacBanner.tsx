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
    <article className="nh-pcac" id="concurso-pcac" aria-labelledby="acre-title">
      <header>
        <img src="/media/brasao-acre-oficial.svg" alt="" width={48} height={48} />
        <div>
          <h2 id="acre-title">Polícia Civil do Acre</h2>
          <p>Edital nº 001 SEAD/PCAC, banca IDECAN</p>
        </div>
      </header>
      <dl>
        <div>
          <dt>Vagas</dt>
          <dd>{PCAC_VAGAS}</dd>
        </div>
        <div>
          <dt>Cargos</dt>
          <dd>{pcAcVerticalCargos.length}</dd>
        </div>
        <div>
          <dt>Salário inicial até</dt>
          <dd>{pcAcVerticalCargos[0]?.salario}</dd>
        </div>
        <div>
          <dt>Prova</dt>
          <dd>
            <time dateTime={PCAC_EXAM_DATE}>28/02/2027</time>
          </dd>
        </div>
      </dl>
      <ul aria-label="Vagas por cargo">
        {pcAcVerticalCargos.map((cargo) => (
          <li key={cargo.id}>
            <span>{cargo.label}</span> <b>{cargo.vagas}</b>
          </li>
        ))}
      </ul>
      <nav aria-label="Preparação PC-AC">
        {isAuthenticated ? (
          <Link className="nh-btn nh-btn--gold" to="/dashboard">
            Estudar <ArrowRight aria-hidden="true" />
          </Link>
        ) : (
          <Link className="nh-btn nh-btn--gold" to="/auth" search={{ mode: "register" }}>
            Estudar <ArrowRight aria-hidden="true" />
          </Link>
        )}
        <Link className="nh-btn" to="/dashboard/mapa-idecan">
          <Target aria-hidden="true" /> Mapa da prova
        </Link>
        <a className="nh-btn" href={PCAC_EDITAL} target="_blank" rel="noopener noreferrer">
          <FileText aria-hidden="true" /> Edital
        </a>
      </nav>
      <details>
        <summary>Divulgação oficial e cronograma</summary>
        <figure>
          <img
            src="/media/news/pcac-inscricoes-divulgacao.webp"
            width={1255}
            height={507}
            loading="lazy"
            alt="Divulgação do concurso da Polícia Civil do Acre. Inscrições prorrogadas até 14 de janeiro de 2027."
          />
          <figcaption>
            Divulgação da Polícia Civil do Acre e do Governo do Acre. Edital de 05/11/2026; data da
            prova conforme o edital de retificação nº 002 SEAD/PCAC.
          </figcaption>
        </figure>
      </details>
    </article>
  );
}
