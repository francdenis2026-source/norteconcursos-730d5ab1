import * as React from "react";
import { FileText, History, SlidersHorizontal } from "lucide-react";
import "@/styles/library-explorer.css";
import "@/styles/exam-desk.css";

const num = (n: number) => n.toLocaleString("pt-BR");
const NAMES = [62, 78, 54, 70, 84, 58, 74, 66, 80];
const BARS = [96, 82, 71, 63, 52, 44, 36, 28];

/** Abertura do simulador: a própria janela, já no lugar, com o progresso real da leitura do acervo. */
export function SimulatorOpening({
  isEnem,
  progress,
  retry,
}: {
  isEnem: boolean;
  progress: { read: number; total: number };
  retry: () => void;
}) {
  const [slow, setSlow] = React.useState(false);
  React.useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 10_000);
    return () => window.clearTimeout(timer);
  }, []);
  const { read, total } = progress;
  return (
    <section className="lx sd so" data-step="detail" aria-label="Abrindo os simulados" aria-busy="true">
      <header className="lx-bar">
        <h1>{isEnem ? "Simulados ENEM" : "Simulados"}</h1>
        <div className="sd-seg" aria-hidden="true">
          {!isEnem && (
            <span data-on>
              <FileText /> Prova pronta
            </span>
          )}
          <span data-on={isEnem || undefined}>
            <SlidersHorizontal /> Montar o meu
          </span>
          <span>
            <History /> Histórico
          </span>
        </div>
      </header>
      <div className="so-load">
        <p role="status">
          {slow
            ? "Sua conexão está lenta. O acervo continua chegando."
            : read && total
              ? "Abrindo o acervo de questões"
              : "Preparando os simulados"}
        </p>
        {slow && (
          <button type="button" onClick={retry}>
            Tentar de novo
          </button>
        )}
        {read > 0 && total > 0 && (
          <span aria-hidden="true">
            {num(Math.min(read, total))} de {num(total)}
          </span>
        )}
        <progress max={total || 1} value={total ? Math.min(read, total) : 0} aria-label="Acervo carregado" />
      </div>
      <div className="lx-body" aria-hidden="true">
        <div className="lx-rail">
          {NAMES.map((width) => (
            <p key={width}>
              <i style={{ width: `${width}%` }} />
              <i style={{ width: `${width - 28}%` }} />
            </p>
          ))}
        </div>
        <div className="lx-main">
          <header className="sd-head">
            <p>
              <i />
              <i />
            </p>
          </header>
          <div className="sd-cols">
            <section>
              {BARS.map((width) => (
                <p key={width}>
                  <i style={{ width: `${20 + (width % 17)}%` }} />
                  <i style={{ width: `${width}%` }} />
                </p>
              ))}
            </section>
            <section className="sd-side">
              <p>
                <i />
                <i />
                <i />
              </p>
            </section>
          </div>
          <footer className="sd-foot">
            <i />
          </footer>
        </div>
      </div>
    </section>
  );
}
