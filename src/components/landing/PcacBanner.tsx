import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText, Target } from "lucide-react";
import { useAuthStatus } from "@/hooks/useDashboard";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { ExamClock } from "@/components/landing/ExamClock";

const PCAC_EDITAL = "/media/editais/edital-pcac-001-2026-norte-concursos-v2.pdf";
const PCAC_VAGAS = pcAcVerticalCargos.reduce((total, cargo) => total + cargo.vagas, 0);

/** Destaque da homepage: edital aberto da Polícia Civil do Acre, com dados do próprio edital. */
export function PcacBanner({ mobile = false }: { mobile?: boolean }) {
  const suffix = mobile ? "-mobile" : "";
  const { isAuthenticated } = useAuthStatus();
  return (
    <div className="sx sx-banner-wrap" id={suffix ? undefined : "concurso-pcac"}>
      <article className="pcx" aria-labelledby={"sx-pcac-title" + suffix}>
        <figure className="pcx__media">
          <img
            src="/media/news/pcac-inscricoes-divulgacao.webp"
            alt="Divulgação do concurso da Polícia Civil do Acre: Delegado e demais carreiras, nível superior, inscrições prorrogadas até 14 de janeiro de 2027"
            width={1255}
            height={507}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="pcx__body">
          <span className="sx-banner__tag">
            <i aria-hidden="true" /> Edital aberto
          </span>
          <h2 id={"sx-pcac-title" + suffix}>Concurso da Polícia Civil do Acre</h2>
          <p>Edital nº 001 SEAD/PCAC · Banca IDECAN · publicado em 05/11/2026</p>
          <dl className="pcx__facts">
            <div><dt>Vagas</dt><dd>{PCAC_VAGAS}</dd></div>
            <div><dt>Cargos</dt><dd>{pcAcVerticalCargos.length}</dd></div>
            <div><dt>Salário inicial até</dt><dd>{pcAcVerticalCargos[0]?.salario}</dd></div>
          </dl>
          <div className="pcx__actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="sx-btn sx-btn--primary">
                Estudar para a PC-AC <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <Link to="/auth" search={{ mode: "register" }} className="sx-btn sx-btn--primary">
                Estudar para a PC-AC <ArrowRight aria-hidden="true" />
              </Link>
            )}
            <Link to="/dashboard/mapa-idecan" className="sx-btn sx-btn--onimage">
              <Target aria-hidden="true" /> Mapa da prova
            </Link>
            <a href={PCAC_EDITAL} target="_blank" rel="noopener noreferrer" className="sx-btn sx-btn--onimage">
              <FileText aria-hidden="true" /> Ver edital
            </a>
          </div>
        </div>
        <footer className="pcx__foot">
          <div className="pcx__clock">
            <ExamClock examDate="2027-02-28" />
          </div>
          <p>Imagem: divulgação da Polícia Civil do Estado do Acre / Governo do Acre. A Norte Concursos não tem vínculo com a Polícia Civil nem com a banca.</p>
        </footer>
      </article>
    </div>
  );
}
