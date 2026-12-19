import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { isStoredQuestionFigureUrl, type QuestionIllustration } from "@/lib/questionMedia";

/** Original figures, including captions that identify graphs and alternative labels. */
export function QuestionFigures({
  urls,
  illustrations,
}: {
  urls?: string[] | undefined;
  illustrations?: QuestionIllustration[] | undefined;
}) {
  const figures = new Map<string, string>();
  for (const url of urls ?? []) if (isStoredQuestionFigureUrl(url)) figures.set(url, "Figura original do enunciado");
  for (const figure of illustrations ?? []) figures.set(figure.url, figure.description);
  if (!figures.size) return null;
  return (
    <div className="my-3 flex flex-wrap justify-center gap-3 sm:my-4">
      {[...figures].map(([url, description]) => (
        <FigureCard key={url} url={url} description={description} />
      ))}
    </div>
  );
}

/** A figura pode sair do armazenamento ou expirar: o erro vira aviso, não imagem quebrada. */
function FigureCard({ url, description }: { url: string; description: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <figure className="max-w-full space-y-2 rounded-lg border bg-white p-2 text-slate-900">
        <span className="block text-center text-xs text-slate-500" role="status">
          Figura indisponível no momento.
        </span>
        <figcaption className="text-center text-xs leading-5">{description}</figcaption>
      </figure>
    );
  return (
    <figure
      className="max-w-full space-y-2 rounded-lg border bg-white p-2 text-slate-900"
    >
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="block max-w-full cursor-zoom-in rounded focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`Ampliar: ${description}`}
          >
            <img
              src={url}
              alt={description}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-auto max-h-[720px] max-w-full object-contain"
            />
          </button>
        </DialogTrigger>
        <DialogContent className="max-h-[95dvh] w-[95vw] max-w-6xl grid-cols-[minmax(0,1fr)] overflow-auto bg-white text-slate-900">
          <DialogTitle className="pr-12 text-base">Figura da questão</DialogTitle>
          <DialogDescription className="pr-12 text-slate-600">{description}</DialogDescription>
          <FigureZoom url={url} description={description} />
        </DialogContent>
      </Dialog>
      <figcaption className="text-center text-xs leading-5">
        {description} · Selecione a imagem para ampliar
      </figcaption>
    </figure>
  );
}

function FigureZoom({ url, description }: { url: string; description: string }) {
  const [zoom, setZoom] = useState(150);
  const [naturalWidth, setNaturalWidth] = useState<number>();
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <p className="text-center text-sm text-slate-500" role="status">
        Figura indisponível no momento.
      </p>
    );
  return (
    <div className="min-w-0 space-y-2">
      <div role="group" aria-label="Zoom da figura" className="flex flex-wrap justify-center gap-1">
        {[100, 150, 200, 300].map((level) => (
          <button
            key={level}
            type="button"
            aria-pressed={zoom === level}
            onClick={() => setZoom(level)}
            className="min-h-11 min-w-11 rounded-lg border border-slate-300 px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-blue-700 aria-pressed:border-blue-700 aria-pressed:bg-blue-700 aria-pressed:text-white"
          >
            {level === 100 ? "Ajustar" : `${level}%`}
          </button>
        ))}
      </div>
      <div
        role="region"
        aria-label="Figura com rolagem"
        tabIndex={0}
        className="max-h-[55dvh] overflow-auto overscroll-contain rounded-lg focus-visible:outline-2 focus-visible:outline-blue-700"
      >
        <img
          src={url}
          alt={description}
          onError={() => setFailed(true)}
          onLoad={(event) => setNaturalWidth(event.currentTarget.naturalWidth)}
          style={{
            width: `${zoom}%`,
            maxWidth: naturalWidth ? (naturalWidth * zoom) / 100 : "none",
          }}
          className="mx-auto h-auto"
        />
      </div>
    </div>
  );
}
