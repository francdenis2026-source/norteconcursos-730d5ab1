import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Megaphone, Target } from "lucide-react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { PC_AC_VERTICAL_CARGO_SUMMARY } from "@/data/pcAcVerticalCargoSummary";
import { PCAC_EXAM_DATE } from "@/lib/pcacCountdown";

const PCAC_EDITAL = "/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf";
// Resumo leve (sem o conteúdo programático completo, ~120 KB) — a home só precisa de vagas/salário.
const pcAcVerticalCargos = PC_AC_VERTICAL_CARGO_SUMMARY;
const PCAC_VAGAS = pcAcVerticalCargos.reduce((total, cargo) => total + cargo.vagas, 0);

export function PcacBanner({ heading = "h2", children }: { heading?: "h1" | "h2"; children?: ReactNode }) {
  const { isAuthenticated } = useAuthStatus();
  const Title = heading;
  return (
    <article className="nh-stage" id="concurso-pcac" aria-labelledby="acre-title">
      <img className="nh-stage__photo" src="/media/hero/landing-pcac.webp" alt="" width={1915} height={821} />
      <div className="nh-stage__body">
        <Title id="acre-title">Polícia Civil do Acre</Title>
        <dl className="nh-stage__facts">
          <div><dt>Vagas</dt><dd>{PCAC_VAGAS}</dd></div>
          <div><dt>Salário inicial</dt><dd>até {pcAcVerticalCargos[0]?.salario}</dd></div>
          <div><dt>Banca</dt><dd>IDECAN</dd></div>
          <div><dt>Prova</dt><dd><time dateTime={PCAC_EXAM_DATE}>28/02/2027</time></dd></div>
        </dl>
        {children}
        <nav aria-label="Preparação PC-AC">
          {isAuthenticated ? (
            <Link className="nh-btn nh-btn--gold" to="/dashboard">
              Estudar para a PC-AC <ArrowRight aria-hidden="true" />
            </Link>
          ) : (
            <Link className="nh-btn nh-btn--gold" to="/auth" search={{ mode: "register" }}>
              Estudar para a PC-AC <ArrowRight aria-hidden="true" />
            </Link>
          )}
          <Link className="nh-btn nh-btn--glass" to="/dashboard/mapa-idecan">
            <Target aria-hidden="true" /> Mapa da prova
          </Link>
          <a className="nh-btn nh-btn--glass" href={PCAC_EDITAL} target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" /> Edital
          </a>
          <a
            className="nh-btn nh-btn--glass"
            href="/media/news/pcac-inscricoes-divulgacao.webp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Megaphone aria-hidden="true" /> Divulgação
          </a>
        </nav>
      </div>
      <ul aria-label="Vagas por cargo">
        {pcAcVerticalCargos.map((cargo) => (
          <li key={cargo.id}>
            <b>{cargo.vagas}</b>
            <span>{cargo.label}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
