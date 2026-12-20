import { useEffect, useRef, useState } from "react";
import { CirclePlay } from "lucide-react";
import { NorteOpening, OPENING_DURATION_MS } from "./NorteOpening";

/** Tempo extra após a animação antes do fechamento automático, para a pessoa apreciar o quadro final. */
const AUTO_CLOSE_EXTRA_MS = 2200;

export const OPENING_CSS = `
.north-film:not([open]) { display:none }
.north-film { position:fixed; inset:0; margin:0; padding:0; width:100%; height:100%; max-width:none; max-height:none; border:0; background:#0c0e11 }
.north-film .nop { z-index:0; position:absolute }
`;

export function OpeningReplay() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => dialog.current?.close(), OPENING_DURATION_MS + AUTO_CLOSE_EXTRA_MS);
    return () => clearTimeout(timer);
  }, [playing]);

  return (
    <>
      <button
        className="north-replay"
        type="button"
        onClick={() => {
          dialog.current?.showModal();
          setPlaying(true);
        }}
        aria-haspopup="dialog"
      >
        <CirclePlay size={18} /> Ver abertura
      </button>
      <dialog
        ref={dialog}
        className="north-film"
        aria-label="Abertura Norte Concursos. Toque em qualquer lugar ou pressione Esc para fechar."
        onClose={() => setPlaying(false)}
        onClick={() => dialog.current?.close()}
      >
        {playing && <NorteOpening status="Norte Concursos" />}
      </dialog>
    </>
  );
}
