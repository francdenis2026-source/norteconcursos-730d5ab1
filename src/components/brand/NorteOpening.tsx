import { Fragment, type CSSProperties } from "react";
/** Abertura da plataforma: o vale do Acre ao entardecer, espelhado em torno do centro, e o escudo da marca
 *  surgindo na luz. O progresso são dez bolhas de um cartão-resposta. Só transform, opacity e máscara. */
export const OPENING_EMBLEM = "/media/brand/abertura-escudo.webp";
export const OPENING_SCENE = "/media/brand/abertura-fundo.webp";

export const NORTE_OPENING_CSS = `
html:has(.nop:not(#norte-initial-loading)),html:has(.nop:not(#norte-initial-loading)) body{overflow:hidden!important;scrollbar-width:none}
html:has(.nop:not(#norte-initial-loading))::-webkit-scrollbar,html:has(.nop:not(#norte-initial-loading)) body::-webkit-scrollbar{display:none}
.nop{--g:#e2c27a;--iv:#f6f2e9;position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;color:var(--iv);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#0c0e11;isolation:isolate}
.nop-bg{filter:brightness(1.12) contrast(1.04);position:absolute;z-index:-3;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 45%;opacity:0;animation:nop-scene 3.4s cubic-bezier(.16,.7,.2,1) forwards}
.nop::before{content:"";position:absolute;z-index:-2;inset:0;background:radial-gradient(85% 90% at 50% 46%,transparent 30%,rgb(12 14 17/62%) 82%),linear-gradient(0deg,#0c0e11 4%,transparent 34%)}
.nop-glow{position:absolute;z-index:-1;left:50%;top:44%;width:min(95vw,46rem);aspect-ratio:1;margin:calc(min(95vw,46rem)/-2) 0 0 calc(min(95vw,46rem)/-2);background:radial-gradient(closest-side,rgb(255 200 120/16%),rgb(226 160 70/6%) 50%,transparent);opacity:0;transform:scale(.35);animation:nop-glow 2s 2.95s cubic-bezier(.16,.8,.2,1) forwards}
.nop-c{display:grid;justify-items:center;gap:clamp(1rem,3.2vh,2rem);padding:1.25rem 1.25rem 4rem;text-align:center}
.nop-shield{position:relative;height:min(58vh,36rem,118vw);aspect-ratio:570/818;opacity:0;transform:translateY(5%) scale(.84);filter:brightness(.15);animation:nop-shield 1.5s 3.05s cubic-bezier(.16,.84,.24,1) forwards}
.nop-shield img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 26px 40px rgb(0 0 0/60%))}
.nop-shield i{position:absolute;inset:0;overflow:hidden;-webkit-mask:url(${OPENING_EMBLEM}) center/contain no-repeat;mask:url(${OPENING_EMBLEM}) center/contain no-repeat}
.nop-shield i::after{content:"";position:absolute;inset:-20% 0;background:linear-gradient(105deg,transparent 38%,rgb(255 240 206/45%) 50%,transparent 62%);transform:translateX(-110%);animation:nop-sweep 1.2s 4.3s cubic-bezier(.45,0,.3,1) forwards}
.nop-motto{margin:0;font-size:clamp(1.0625rem,2.5vmin,1.5rem);font-weight:500;line-height:1.35;color:var(--iv);opacity:0;transform:translateY(10px);animation:nop-in .7s 4.1s cubic-bezier(.2,.8,.2,1) forwards}
.nop-dots{display:flex;gap:.6rem}
.nop-dots span{position:relative;width:.8rem;height:.8rem;border:1.5px solid rgb(226 194 122/65%);border-radius:50%}
.nop-dots span::after{content:"";position:absolute;inset:-1.5px;border-radius:50%;background:var(--g);transform:scale(0);animation:nop-mark .22s calc(3.2s + var(--i)*240ms) cubic-bezier(.2,.8,.3,1) forwards}
.nop-sheet{position:absolute;left:50%;top:44%;width:min(16.5rem,66vw,40vh);translate:-50% -50%;display:grid;gap:.55em;padding:1.05em 1.15em 1.2em;font-size:clamp(.66rem,1.75vmin,.86rem);border:1px solid rgb(226 194 122/38%);border-radius:1em;background:linear-gradient(160deg,rgb(30 28 24/88%),rgb(14 15 17/92%));box-shadow:0 30px 70px rgb(0 0 0/55%),inset 0 1px 0 rgb(255 240 206/10%);backdrop-filter:blur(6px);opacity:0;transform:translateY(14px) scale(.94);animation:nop-sheet-in .7s .25s cubic-bezier(.16,.8,.24,1) forwards,nop-sheet-out .65s 2.95s cubic-bezier(.6,0,.4,1) forwards}
.nop-sheet header{display:flex;justify-content:space-between;align-items:center;padding-bottom:.55em;border-bottom:1px dashed rgb(226 194 122/30%);font-size:.9em;font-weight:650;letter-spacing:.08em;color:var(--g)}
.nop-sheet header i{font-style:normal;font-weight:500;letter-spacing:.02em;color:rgb(246 242 233/55%)}
.nop-grid{display:grid;grid-template-columns:1.8em repeat(5,2.3em);justify-content:space-between;align-items:center;row-gap:.55em}
.nop-grid b{font-size:.85em;font-weight:600;color:rgb(246 242 233/45%);text-align:center}
.nop-grid u{position:relative;justify-self:center;width:2.05em;aspect-ratio:1;border:1.5px solid rgb(226 194 122/34%);border-radius:50%;text-decoration:none;display:grid;place-items:center;font-size:.78em;font-weight:600;color:rgb(246 242 233/32%)}
.nop-grid u[data-o]::after{content:"";position:absolute;inset:-1.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff1c8,var(--g) 45%,#b8873a);box-shadow:0 0 .9em rgb(255 200 110/55%);transform:scale(0);animation:nop-fill .28s calc(.8s + var(--o)*120ms) cubic-bezier(.2,.9,.3,1.3) forwards,nop-pulse .7s 2.35s ease-in-out}
@keyframes nop-sheet-in{to{opacity:1;transform:none}}
@keyframes nop-sheet-out{0%{opacity:1;transform:none;filter:none}100%{opacity:0;transform:scale(.62) translateY(-6%);filter:blur(4px) brightness(1.6)}}
@keyframes nop-fill{to{transform:none}}
@keyframes nop-pulse{0%,100%{box-shadow:0 0 .9em rgb(255 200 110/55%)}50%{box-shadow:0 0 1.6em .2em rgb(255 214 140/90%)}}
@keyframes nop-scene{0%{opacity:0;transform:scale(1.16)}35%{opacity:1}100%{opacity:1;transform:none}}
@keyframes nop-glow{to{opacity:1;transform:none}}
@keyframes nop-shield{35%{opacity:1}100%{opacity:1;transform:none;filter:none}}
@keyframes nop-sweep{to{transform:translateX(110%)}}
@keyframes nop-in{to{opacity:1;transform:none}}
@keyframes nop-mark{to{transform:none}}
@keyframes nop-out{to{opacity:0;transform:scale(1.06);visibility:hidden}}
.nop-brand{display:grid;justify-items:center;gap:clamp(.85rem,2.3vh,1.4rem);opacity:0;animation:nop-in .01s 3.05s forwards}
.nop-mk{width:min(30vh,11.5rem,46vw);aspect-ratio:1;overflow:visible;opacity:0;transform:scale(.78);filter:blur(10px) drop-shadow(0 22px 34px rgb(0 0 0/55%));animation:nop-mk 1.15s 3.05s cubic-bezier(.16,.84,.24,1) forwards}
@keyframes nop-mk{to{opacity:1;transform:none;filter:blur(0) drop-shadow(0 22px 34px rgb(0 0 0/55%))}}
.nop-rim{stroke-dasharray:100;stroke-dashoffset:100;animation:nop-draw 1.3s 3.1s cubic-bezier(.5,0,.2,1) forwards}
@keyframes nop-draw{to{stroke-dashoffset:0}}
.nop-n{clip-path:inset(0 100% 0 0);animation:nop-wipe .95s 3.55s cubic-bezier(.65,0,.25,1) forwards}
@keyframes nop-wipe{to{clip-path:inset(0 0 0 0)}}
.nop-st{transform-box:fill-box;transform-origin:center;transform:scale(0) rotate(-120deg);animation:nop-star .8s 4.35s cubic-bezier(.2,1.3,.3,1) forwards}
@keyframes nop-star{to{transform:none}}
.nop-sw{transform:translateX(-140%);animation:nop-sw 1.1s 4.55s cubic-bezier(.45,0,.3,1) forwards}
@keyframes nop-sw{to{transform:translateX(140%)}}
.nop-word{margin:0;display:grid;justify-items:center;gap:.35em;line-height:1}
.nop-word b{display:flex;font-weight:900;font-size:clamp(2.3rem,9vmin,4.2rem);letter-spacing:.3em;margin-right:-.3em;color:#fff;text-shadow:0 4px 24px rgb(0 0 0/55%)}
.nop-word b span{display:inline-block;opacity:0;transform:translateY(.45em);animation:nop-in .7s calc(4.2s + var(--k)*70ms) cubic-bezier(.2,.8,.2,1) forwards}
.nop-word em{font-style:normal;font-weight:800;font-size:clamp(.95rem,3.4vmin,1.55rem);letter-spacing:.62em;margin-right:-.62em;color:var(--g);opacity:0;transform:translateY(.5em);animation:nop-in .8s 4.65s cubic-bezier(.2,.8,.2,1) forwards}
.nop-rule{width:min(46vw,11rem);height:1px;background:linear-gradient(90deg,transparent,var(--g),transparent);transform:scaleX(0);animation:nop-mark .9s 4.8s cubic-bezier(.2,.8,.2,1) forwards}
.nop .nop-motto{animation-delay:5s}
.nop--still :is(.nop-brand,.nop-mk,.nop-n,.nop-st,.nop-rim,.nop-sw,.nop-word b span,.nop-word em,.nop-rule){animation:none!important;opacity:1;transform:none;filter:none;clip-path:none;stroke-dashoffset:0}
.nop--still .nop-sw{animation:nop-sw 2.4s 0s cubic-bezier(.45,0,.3,1) infinite!important}
@media(max-height:30rem){.nop-mk{width:5.5rem}.nop-word b{font-size:1.8rem}}
@media(max-height:30rem){.nop-sheet{width:min(15rem,52vh)}.nop-c{gap:.6rem;padding-bottom:1rem}}
.nop--still .nop-sheet{display:none}
.nop--still :is(.nop-bg,.nop-glow,.nop-shield,.nop-motto){animation:none!important;opacity:1;transform:none;filter:none}
.nop--still .nop-bg{filter:brightness(1.12) contrast(1.04)}
.nop--still .nop-shield i::after{animation:nop-sweep 2.4s 0s cubic-bezier(.45,0,.3,1) infinite}
.nop--still .nop-dots span::after{animation:nop-blink 1.6s calc(var(--i)*120ms) ease-in-out infinite}
@keyframes nop-blink{0%,100%{transform:scale(0)}40%,60%{transform:none}}
.nop--skip{cursor:pointer}
.nop-skip{position:absolute;top:max(1rem,env(safe-area-inset-top));right:max(1rem,env(safe-area-inset-right));z-index:2;min-height:36px;padding:0 14px;border:1px solid rgb(226 194 122/45%);border-radius:99px;background:rgb(12 14 17/55%);color:#f6f2e9;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;opacity:0;animation:nop-in .5s 1.2s forwards}
@media(prefers-reduced-motion:reduce){.nop-sheet{display:none}.nop *,.nop *::after{animation-duration:.01ms!important;animation-delay:0s!important}}
@media(forced-colors:active){.nop{background:Canvas;color:CanvasText}}
@media print{.nop{display:none}}
`;

/** Cartão-resposta 5×5: as marcações acendem em sequência e desenham a letra N (coluna A, diagonal, coluna E). */
const N_ORDER: [number, number][] = [
  [4, 0], [3, 0], [2, 0], [1, 0], [0, 0],
  [1, 1], [2, 2], [3, 3], [4, 4],
  [3, 4], [2, 4], [1, 4], [0, 4],
];
function AnswerSheetN() {
  const ordem = new Map(N_ORDER.map(([r, c], i) => [`${r}-${c}`, i]));
  return (
    <div className="nop-sheet" aria-hidden="true">
      <header>
        CARTÃO-RESPOSTA <i>Norte</i>
      </header>
      <div className="nop-grid">
        {Array.from({ length: 5 }, (_, r) => (
          <Fragment key={r}>
            <b>{String(r + 1).padStart(2, "0")}</b>
            {"ABCDE".split("").map((letra, c) => {
              const o = ordem.get(`${r}-${c}`);
              return (
                <u key={letra} data-o={o === undefined ? undefined : ""} style={o === undefined ? undefined : ({ ["--o" as string]: o } as CSSProperties)}>
                  {letra}
                </u>
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function NorteOpening({
  id,
  status = "Preparando sua área de estudos",
  still = false,
  onSkip,
}: {
  id?: string;
  status?: string;
  /** Versão parada para carregamentos curtos: cena e escudo já visíveis, sem reiniciar a abertura. */
  still?: boolean;
  onSkip?: () => void;
}) {
  return (
    <div className={`nop${still ? " nop--still" : ""}`} id={id} role="status" aria-label={status}>
      {onSkip ? (
        <button type="button" className="nop-skip" onClick={onSkip}>
          Pular
        </button>
      ) : null}
      <img className="nop-bg" src={OPENING_SCENE} width={1720} height={941} alt="" />
      <div className="nop-glow" aria-hidden="true" />
      <AnswerSheetN />
      <div className="nop-c" aria-hidden="true">
        <div className="nop-brand">
          <svg className="nop-mk" viewBox="0 0 64 64" aria-hidden="true">
            <defs>
              <linearGradient id="nopbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1b3354" /><stop offset=".55" stopColor="#0f1d33" /><stop offset="1" stopColor="#08101d" /></linearGradient>
              <linearGradient id="nopgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8" /><stop offset=".5" stopColor="#f0be55" /><stop offset="1" stopColor="#b9822a" /></linearGradient>
              <clipPath id="nopclip"><rect x="1" y="1" width="62" height="62" rx="14" /></clipPath>
            </defs>
            <rect x="1" y="1" width="62" height="62" rx="14" fill="url(#nopbg)" />
            <rect className="nop-rim" x="1.6" y="1.6" width="60.8" height="60.8" rx="13.4" fill="none" stroke="#f5d98a" strokeOpacity=".8" strokeWidth="1.2" pathLength="100" />
            <path className="nop-n" fill="url(#nopgold)" d="M14 50V19h9.2L38 38.2V19h10.6v31h-9.2L24.6 30.8V50z" />
            <path className="nop-st" fill="url(#nopgold)" d="M47.5 6.5l2.1 5.3 5.3 2.1-5.3 2.1-2.1 5.3-2.1-5.3-5.3-2.1 5.3-2.1z" />
            <g clipPath="url(#nopclip)"><rect className="nop-sw" x="-10" y="-10" width="26" height="84" fill="#fff6dc" opacity=".28" transform="skewX(-18)" /></g>
          </svg>
          <p className="nop-word">
            <b>{"NORTE".split("").map((l, k) => (<span key={k} style={{ ["--k" as string]: k } as CSSProperties}>{l}</span>))}</b>
            <em>CONCURSOS</em>
          </p>
          <span className="nop-rule" />
        </div>
        <p className="nop-motto">Direção. Disciplina. Conquista.</p>
        <div className="nop-dots">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} style={{ ["--i" as string]: i }} />
          ))}
        </div>
      </div>
    </div>
  );
}
