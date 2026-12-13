import { useRef } from "react";
import { CirclePlay, X } from "lucide-react";

export const OPENING_CSS = `
.north-opening {
  --night:var(--color-slate-950,CanvasText);
  --metal:var(--nc-primitive-gold-soft,Canvas);
  position:fixed; inset:0; display:grid; align-content:center; justify-items:center;
  overflow:hidden; isolation:isolate; background:var(--night); color:var(--metal);
  font-family:Archivo,system-ui,sans-serif;
}
.north-opening::before {
  content:""; position:absolute; inset:0; z-index:-1;
  background:linear-gradient(to bottom,transparent 20%,var(--night) 92%),url('/media/hero/carreiras-background.webp') 49% center/cover;
  opacity:.24; filter:blur(.45rem);
}
.north-opening figure {
  position:relative; width:min(62vw,42svh,22rem); aspect-ratio:1; border-radius:50%;
  margin:0 0 min(4svh,2rem); background:url('/media/hero/carreiras-background.webp') 48.9% 49% / 270% auto;
  box-shadow:0 0 0 .06rem currentColor,0 0 5rem color-mix(in srgb,currentColor 14%,transparent);
}
.north-opening figure::before,.north-opening figure::after {
  content:""; position:absolute; border-radius:50%; inset:-5%; border:thin solid currentColor;
  mask-image:conic-gradient(black,transparent 28%,black 50%,transparent 78%,black);
}
.north-opening figure::after { inset:-9%; opacity:.65; mask-image:repeating-conic-gradient(black 0deg 1deg,transparent 1deg 6deg);border-width:.22rem }
.north-opening img { width:min(55vw,30svh,16rem); height:auto; }
.north-opening p { text-align:center; margin:1rem 0 0; letter-spacing:.17em; text-transform:uppercase; font-size:clamp(.56rem,1.4vmin,.76rem); }
.north-opening small { position:absolute; bottom:max(4svh,env(safe-area-inset-bottom)); font-size:.68rem; color:var(--color-slate-300); letter-spacing:.1em; }
.north-film { position:fixed; inset:0; margin:0; padding:0; width:100%; height:100%; max-width:none; max-height:none; border:0; background:var(--color-slate-950); }
.north-film button { position:fixed; top:max(1rem,env(safe-area-inset-top)); right:1rem; display:flex; align-items:center; gap:.5rem; min-height:2.75rem; padding-inline:1rem; border-radius:2rem; color:var(--nc-primitive-white); background:var(--color-slate-800); }
@media(prefers-reduced-motion:no-preference){
  .north-opening figure {animation:north-arrive 1.25s cubic-bezier(.2,.75,.2,1) both}
  .north-opening figure::before {animation:north-turn 2.4s ease-out both}
  .north-opening img,.north-opening p {animation:north-name .85s ease-out both}
  .north-opening p {animation-delay:.14s}
}
@keyframes north-arrive {from{transform:scale(1.45);opacity:.12}to{transform:scale(1);opacity:1}}
@keyframes north-turn {from{transform:rotate(-200deg)}to{transform:rotate(20deg)}}
@keyframes north-name {from{transform:translateY(.8rem);opacity:.15}to{transform:translateY(0);opacity:1}}
@media(max-height:26rem){.north-opening small{display:none}}
`;

export function NorthOpening({ boot = false }: { boot?: boolean }) {
  return (
    <section
      className="north-opening"
      id={boot ? "norte-initial-loading" : undefined}
      aria-label="Norte Concursos"
    >
      <figure aria-hidden="true" />
      <img
        src="/media/brand/norte-identity/nome-escuro.svg"
        width={420}
        height={170}
        alt="Norte Concursos"
      />
      <p>Direção. Disciplina. Conquista.</p>
      <small>{boot ? "Preparando sua área de estudos…" : "Franc D’nis  ·  Feijó, Acre"}</small>
    </section>
  );
}

export function OpeningReplay() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="north-replay"
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
      >
        <CirclePlay size={18} /> Rever abertura
      </button>
      <dialog ref={dialog} className="north-film" aria-label="Abertura Norte Concursos">
        <NorthOpening />
        <button type="button" onClick={() => dialog.current?.close()}>
          <X size={17} /> Voltar ao site
        </button>
      </dialog>
    </>
  );
}
