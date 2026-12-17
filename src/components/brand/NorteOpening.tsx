import { Fragment, type CSSProperties } from "react";
/** Abertura da plataforma: o vale do Acre ao entardecer, espelhado em torno do centro, e o escudo da marca
 *  surgindo na luz. O progresso são dez bolhas de um cartão-resposta. Só transform, opacity e máscara. */
export const OPENING_EMBLEM = "/media/brand/abertura-escudo.webp";
export const OPENING_SCENE = "/media/brand/abertura-fundo.webp";

export const NORTE_OPENING_CSS = `
.nop{--g:#e2c27a;--iv:#f6f2e9;position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;color:var(--iv);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#0c0e11;isolation:isolate}
.nop-bg{filter:brightness(1.35) contrast(1.05);position:absolute;z-index:-3;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 45%;opacity:0;animation:nop-scene 3.4s cubic-bezier(.16,.7,.2,1) forwards}
.nop::before{content:"";position:absolute;z-index:-2;inset:0;background:radial-gradient(85% 90% at 50% 46%,transparent 30%,rgb(12 14 17/62%) 82%),linear-gradient(0deg,#0c0e11 4%,transparent 34%)}
.nop-glow{position:absolute;z-index:-1;left:50%;top:44%;width:min(120vw,64rem);aspect-ratio:1;margin:calc(min(120vw,64rem)/-2) 0 0 calc(min(120vw,64rem)/-2);background:radial-gradient(closest-side,rgb(255 196 104/42%),rgb(226 160 70/14%) 45%,transparent);opacity:0;transform:scale(.35);animation:nop-glow 2s 2.95s cubic-bezier(.16,.8,.2,1) forwards}
.nop-c{display:grid;justify-items:center;gap:clamp(1rem,3.2vh,2rem);padding:1.25rem 1.25rem 4rem;text-align:center}
.nop-shield{position:relative;height:min(58vh,36rem,118vw);aspect-ratio:570/818;opacity:0;transform:translateY(5%) scale(.84);filter:brightness(.15);animation:nop-shield 1.5s 3.05s cubic-bezier(.16,.84,.24,1) forwards}
.nop-shield img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 26px 40px rgb(0 0 0/60%))}
.nop-shield i{position:absolute;inset:0;overflow:hidden;-webkit-mask:url(${OPENING_EMBLEM}) center/contain no-repeat;mask:url(${OPENING_EMBLEM}) center/contain no-repeat}
.nop-shield i::after{content:"";position:absolute;inset:-20% 0;background:linear-gradient(105deg,transparent 38%,rgb(255 240 206/75%) 50%,transparent 62%);transform:translateX(-110%);animation:nop-sweep 1.2s 4.3s cubic-bezier(.45,0,.3,1) forwards}
.nop-motto{margin:0;font-size:clamp(1.0625rem,2.5vmin,1.5rem);font-weight:500;line-height:1.35;color:var(--iv);opacity:0;transform:translateY(10px);animation:nop-in .7s 4.1s cubic-bezier(.2,.8,.2,1) forwards}
.nop-dots{display:flex;gap:.6rem}
.nop-dots span{position:relative;width:.8rem;height:.8rem;border:1.5px solid rgb(226 194 122/65%);border-radius:50%}
.nop-dots span::after{content:"";position:absolute;inset:-1.5px;border-radius:50%;background:var(--g);transform:scale(0);animation:nop-mark .22s calc(3.2s + var(--i)*240ms) cubic-bezier(.2,.8,.3,1) forwards}
.nop-credit{position:absolute;left:1rem;right:1rem;bottom:max(1.25rem,calc(env(safe-area-inset-bottom) + .75rem));text-align:center;font-size:.8125rem;color:#c3c4c3}
.nop-credit b{font-weight:600;color:var(--iv)}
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
@media(max-height:30rem){.nop-sheet{width:min(15rem,52vh)}.nop-c{gap:.6rem;padding-bottom:1rem}.nop-credit{display:none}}
.nop--still .nop-sheet{display:none}
.nop--still :is(.nop-bg,.nop-glow,.nop-shield,.nop-motto){animation:none!important;opacity:1;transform:none;filter:none}
.nop--still .nop-bg{filter:brightness(1.35) contrast(1.05)}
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
        <div className="nop-shield">
          <img src={OPENING_EMBLEM} width={570} height={818} alt="" decoding="sync" />
          <i />
        </div>
        <p className="nop-motto">Direção. Disciplina. Conquista.</p>
        <div className="nop-dots">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} style={{ ["--i" as string]: i }} />
          ))}
        </div>
      </div>
      <div className="nop-credit">Desenvolvido por <b>Franc D’nis</b>, Feijó, Acre</div>
    </div>
  );
}
