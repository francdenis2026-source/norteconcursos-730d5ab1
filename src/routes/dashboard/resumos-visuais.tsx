import * as React from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { Download, Image as ImageIcon, Printer, X } from "lucide-react";
import { RESUMOS_VISUAIS, resumoNomeArquivo, resumoUrl, type ResumoVisual } from "@/lib/resumosVisuais";

export const Route = createFileRoute("/dashboard/resumos-visuais")({
  head: () => ({ meta: [{ title: "Resumos visuais | Norte Concursos" }] }),
  // Unificado com o Estudo visual: o endereço antigo leva à área nova.
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/flashcards" });
  },
  component: ResumosVisuaisPage,
});

function imprimir(r: ResumoVisual) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(
    `<!doctype html><title>${r.titulo}</title><style>@page{margin:8mm}body{margin:0}img{width:100%;max-height:100vh;object-fit:contain}</style><img src="${resumoUrl(r)}" onload="setTimeout(()=>{print()},200)">`,
  );
  w.document.close();
}

function ResumosVisuaisPage() {
  const [aberto, setAberto] = React.useState<ResumoVisual | null>(null);

  React.useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAberto(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto]);

  return (
    <div className="rv">
      <header className="rv__head">
        <p className="rv__kicker">
          <ImageIcon aria-hidden="true" /> Questões
        </p>
        <h1>Resumos visuais</h1>
        <p className="rv__sub">
          Contabilidade: lucro bruto, lucro líquido, despesas operacionais e deduções. Toque para ampliar, baixe ou imprima.
        </p>
      </header>

      <ul className="rv__grid">
        {RESUMOS_VISUAIS.map((r) => (
          <li key={r.id} className="rv__card">
            <button type="button" className="rv__thumb" onClick={() => setAberto(r)} aria-label={`Ampliar: ${r.titulo} (${r.versao})`}>
              <img src={resumoUrl(r)} alt="" loading="lazy" decoding="async" />
            </button>
            <div className="rv__meta">
              <span className="rv__tag">{r.versao}</span>
              <h2>{r.titulo}</h2>
              <p>{r.uso}</p>
              <div className="rv__btns">
                <a className="rv__btn rv__btn--main" href={resumoUrl(r)} download={resumoNomeArquivo(r)}>
                  <Download aria-hidden="true" /> Baixar
                </a>
                <button type="button" className="rv__btn" onClick={() => imprimir(r)}>
                  <Printer aria-hidden="true" /> Imprimir
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {aberto && (
        <div className="rv__modal" role="dialog" aria-modal="true" aria-label={`${aberto.titulo} (${aberto.versao})`} onClick={() => setAberto(null)}>
          <div className="rv__modal-in" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="rv__close" onClick={() => setAberto(null)} aria-label="Fechar">
              <X aria-hidden="true" />
            </button>
            <img src={resumoUrl(aberto)} alt={`${aberto.titulo}, versão ${aberto.versao}`} />
          </div>
        </div>
      )}
    </div>
  );
}
