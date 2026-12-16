import { useRef, useState } from "react";
import { CirclePlay, X } from "lucide-react";
import { NorteOpening } from "./NorteOpening";

export const OPENING_CSS = `
.north-film:not([open]) { display:none }
.north-film { position:fixed; inset:0; margin:0; padding:0; width:100%; height:100%; max-width:none; max-height:none; border:0; background:#0b141b }
.north-film .nop { z-index:0; position:absolute }
.north-film button { position:absolute; z-index:1; top:max(1rem,env(safe-area-inset-top)); right:max(1rem,env(safe-area-inset-right)); display:flex; align-items:center; gap:.5rem; min-height:44px; padding-inline:1rem; border-radius:2rem; color:#f3eee2; background:#14212a; border:1px solid #c6ad76 }
.north-film .ncl-bar { display:none }
`;

export function OpeningReplay() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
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
        aria-label="Abertura Norte Concursos"
        onClose={() => setPlaying(false)}
      >
        {playing && <NorteOpening status="Norte Concursos" />}
        <button type="button" onClick={() => dialog.current?.close()}>
          <X size={17} /> Voltar ao site
        </button>
      </dialog>
    </>
  );
}
