import * as React from "react";
import { legalLibraryEntry } from "@/lib/legalLibrary";
import "@/styles/library-explorer.css";
import "@/styles/law-window.css";

/** Nome curto da lei: a janela já diz que o texto é o atualizado. */
export const lawName = (title: string) => title.replace(/\s+[—–-]\s+leitura atualizada$/i, "");

/** Disciplina a que a lei pertence, para o relógio de estudo e o topo da página. */
export const lawSubject = (slug: string) => {
  const group = legalLibraryEntry(slug)?.group.split(" — ")[0];
  return !group || group === "Legislação penal extravagante" ? "Legislação Penal Extravagante" : group;
};

const PAPERS = [
  ["escuro", "Fundo escuro"],
  ["papel", "Fundo papel"],
  ["claro", "Fundo claro"],
] as const;
export type Paper = (typeof PAPERS)[number][0];
const PAPER_KEY = "norte:lei-fundo";

/** Fundo da área de leitura, lembrado neste aparelho. Sem escolha, acompanha o tema da plataforma. */
export function usePaper() {
  const [paper, setPaper] = React.useState<Paper | null>(null);
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(PAPER_KEY);
      setPaper(PAPERS.find(([id]) => id === saved)?.[0] ?? null);
    } catch {
      /* sem armazenamento */
    }
  }, []);
  const choose = (next: Paper) => {
    setPaper(next);
    try {
      localStorage.setItem(PAPER_KEY, next);
    } catch {
      /* sem armazenamento */
    }
  };
  return { paper, choose };
}

export function PaperPicker({ paper, onChoose }: { paper: Paper | null; onChoose: (paper: Paper) => void }) {
  return (
    <div className="lw-papers" role="group" aria-label="Fundo da leitura">
      {PAPERS.map(([id, label]) => (
        <button key={id} type="button" data-p={id} aria-pressed={paper === id} aria-label={label} title={label} onClick={() => onChoose(id)} />
      ))}
    </div>
  );
}

const LINES = [96, 88, 92, 54, 0, 90, 94, 61, 0, 87, 42];

/** Texto que ainda está chegando, no lugar exato em que será lido. */
export const ReadingLines = () => (
  <div className="lw-lines" aria-hidden="true">
    {LINES.map((width, i) => (
      <i key={i} style={{ width: `${width}%` }} />
    ))}
  </div>
);

/** A própria janela da lei, já no lugar, enquanto o texto chega na primeira visita. */
export function LawOpening({ slug }: { slug: string }) {
  return (
    <section className="lx lw" data-step="detail" aria-busy="true" aria-label="Abrindo a lei">
      <header className="lx-bar">
        <h1>{lawName(legalLibraryEntry(slug)?.title ?? "Legislação")}</h1>
      </header>
      <div className="lx-body">
        <aside className="lx-rail" aria-hidden="true" />
        <div className="lx-main">
          <p className="sr-only" role="status">Abrindo o texto da lei</p>
          <ReadingLines />
        </div>
      </div>
    </section>
  );
}
