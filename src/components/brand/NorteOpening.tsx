import { Fragment, type CSSProperties } from "react";
import wordmark from "@/assets/brand/norte-wordmark.json";

/** Brasão institucional com recorte limpo; o nome vem em vetor, abaixo dele. */
export const OPENING_EMBLEM = "/media/brand/abertura-brasao.webp";
export const OPENING_SCENE = "/media/brand/abertura-fundo.webp";
export const OPENING_DURATION_MS = 3400;

/** Trace the left stroke, descending diagonal, then the right stroke of N. */
export const ANSWER_N_ORDER = [
  [4, 0], [3, 0], [2, 0], [1, 0], [0, 0],
  [1, 1], [2, 2], [3, 3], [4, 4],
  [3, 4], [2, 4], [1, 4], [0, 4],
] as const;

/**
 * Roteiro (3,4 s): o cartão entra, as marcações formam o N, um traço liga as marcações,
 * o papel some e só o N dourado segue até o centro, de onde surge o brasão com o nome.
 */
export const NORTE_OPENING_CSS = `
html:has(.nop:not(#norte-initial-loading)),html:has(.nop:not(#norte-initial-loading)) body{overflow:hidden!important;scrollbar-width:none}
.nop{--nop-gold:#e1be75;--nop-ink:#f5f0e6;--nop-ease:cubic-bezier(.22,1,.36,1);--c:clamp(28px,min(5.6vh,10.5vw),42px);--g:clamp(5px,1.1vh,9px);position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;isolation:isolate;color:var(--nop-ink);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#0b1116;color-scheme:dark}
.nop-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 57%;z-index:-3;opacity:.5;animation:nop-scene 3.4s var(--nop-ease) both}
.nop::before{content:"";position:absolute;inset:0;z-index:-2;background:radial-gradient(ellipse at 50% 45%,#0b111673 0%,#0b1116a6 38%,#080d11eb 88%);pointer-events:none}
.nop-stage{position:absolute;inset:max(40px,calc(env(safe-area-inset-top) + 28px)) max(18px,env(safe-area-inset-right)) max(56px,calc(env(safe-area-inset-bottom) + 44px)) max(18px,env(safe-area-inset-left));display:grid;place-items:center;min-width:0;text-align:center}
.nop-sheet,.nop-brand{grid-area:1/1;min-width:0}
.nop-sheet{position:relative;padding:20px 22px 22px;box-sizing:border-box;animation:nop-card-in .4s var(--nop-ease) both,nop-n-out .5s 1.62s cubic-bezier(.5,0,.2,1) forwards;pointer-events:none}
.nop-paper{position:absolute;inset:0;z-index:-1;border-radius:16px;background:linear-gradient(160deg,#22303a,#141e26 70%);box-shadow:inset 0 0 0 1px #e1be7538,inset 0 1px 0 #ffffff14,0 24px 60px -16px #04070acc}
.nop-sheet-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:1px solid #ebd4a42e;margin-bottom:14px}
.nop-sheet-title{margin:0;font-size:13px;font-weight:600;line-height:1.3;color:var(--nop-ink)}
.nop-sheet-brand{font-size:12px;font-weight:600;color:var(--nop-gold);white-space:nowrap}
.nop-grid{position:relative;display:grid;grid-template-columns:22px repeat(5,var(--c));gap:var(--g);align-items:center;justify-items:center;font-variant-numeric:tabular-nums}
.nop-row-number{justify-self:start;font-size:12px;font-weight:500;color:#aeb9bf}
.nop-bubble{position:relative;display:grid;place-items:center;width:var(--c);height:var(--c);border-radius:50%;box-shadow:inset 0 0 0 1.25px #a0aeb36b;color:#aeb9bf;font-size:calc(var(--c)*.36);font-weight:600}
.nop-bubble::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(circle at 34% 26%,#f7e2a8,#e1be75 48%,#b98f48);opacity:0;transform:scale(.4)}
.nop-bubble[data-mark]{z-index:1}
.nop-bubble[data-mark]::after{animation:nop-fill .24s calc(.32s + var(--o)*52ms) var(--nop-ease) forwards}
.nop-trace{position:absolute;right:calc(var(--c)/2);top:calc(var(--c)/2);width:calc(4*(var(--c) + var(--g)));height:calc(4*(var(--c) + var(--g)));overflow:visible;fill:none;stroke:#c79f55;stroke-width:.13;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:nop-trace .42s 1.04s cubic-bezier(.5,0,.2,1) forwards}
:is(.nop-paper,.nop-sheet-head,.nop-row-number,.nop-bubble:not([data-mark])){animation:nop-fade .26s 1.42s ease-in forwards}
.nop-brand{display:grid;justify-items:center;align-content:center;gap:clamp(12px,2.6vh,24px);width:min(100%,540px);pointer-events:none}
.nop-shield{display:block;width:min(62vw,340px,calc((100vh - 290px)*.866));aspect-ratio:580/670;animation:nop-shield-in .74s 1.8s var(--nop-ease) both}
@supports(height:100dvh){.nop-shield{width:min(62vw,340px,calc((100dvh - 290px)*.866))}}
.nop-shield img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 18px 24px #04070ab3)}
.nop-brand-copy{display:grid;justify-items:center;gap:clamp(8px,1.6vh,14px);min-width:0}
.nop-name{display:block;width:clamp(190px,min(56vw,34vh),270px);height:auto;overflow:visible;animation:nop-name-in .6s 2.1s var(--nop-ease) both}
.nop-name-norte{fill:var(--nop-ink)}
.nop-name-concursos{fill:var(--nop-gold)}
.nop-motto{margin:0;color:#d3d8da;font-size:clamp(14px,2.2vh,17px);font-weight:450;line-height:1.45;text-wrap:balance;animation:nop-copy .5s 2.36s var(--nop-ease) both}
.nop-wait{position:absolute;left:50%;bottom:max(46px,calc(env(safe-area-inset-bottom) + 40px));width:120px;height:2px;margin-left:-60px;border-radius:2px;overflow:hidden;background:#e1be752e;opacity:0;animation:nop-show .4s 4s ease-out forwards}
.nop-wait::after{content:"";position:absolute;inset:0;width:40%;border-radius:inherit;background:var(--nop-gold);animation:nop-run 1.4s 4s cubic-bezier(.45,0,.55,1) infinite both}
.nop-credit{position:absolute;bottom:max(14px,calc(env(safe-area-inset-bottom) + 8px));left:16px;right:16px;text-align:center;font-size:12px;line-height:1.5;color:#a9b2b7;pointer-events:none;animation:nop-show .5s 2.5s ease-out both}
.nop-credit b{font-weight:600;color:var(--nop-gold)}
.nop--still :is(.nop-bg,.nop-shield,.nop-name,.nop-motto,.nop-credit){animation:none}
.nop--still .nop-wait{animation:nop-show .3s .5s ease-out forwards}.nop--still .nop-wait::after{animation-delay:.5s}
.nop-status{display:none;font-size:14px;color:#d5dadb;line-height:1.4}.nop--still .nop-status{display:block}
@keyframes nop-scene{from{opacity:.2;transform:scale(1.05)}to{opacity:.5;transform:none}}
@keyframes nop-card-in{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}
@keyframes nop-fill{to{opacity:1;transform:none}}
@keyframes nop-trace{to{stroke-dashoffset:0}}
@keyframes nop-fade{to{opacity:0}}
@keyframes nop-n-out{0%{opacity:1;transform:none}45%{opacity:1}100%{opacity:0;transform:translateY(-7vh) scale(.62)}}
@keyframes nop-shield-in{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}
@keyframes nop-name-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes nop-copy{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes nop-show{from{opacity:0}to{opacity:1}}
@keyframes nop-run{from{transform:translateX(-110%)}to{transform:translateX(260%)}}
@keyframes nop-leave{from{opacity:1;transform:none}to{opacity:0;transform:scale(1.02)}}
@keyframes nop-veil{to{opacity:0;visibility:hidden}}
@media(max-height:480px) and (min-width:481px){.nop{--c:clamp(20px,8vh,30px);--g:4px}.nop-stage{inset:16px 18px 40px}.nop-sheet{padding:12px 16px 14px}.nop-sheet-head{padding-bottom:6px;margin-bottom:8px}.nop-brand{grid-template-columns:auto auto;width:auto;gap:32px;align-items:center}.nop-shield{width:calc((100vh - 84px)*.866)}.nop-name{width:min(32vw,220px)}}
@media(prefers-reduced-motion:reduce){.nop *,.nop *::after{animation:none!important}.nop-sheet{display:none}}
@media(forced-colors:active){.nop{background:Canvas;color:CanvasText}.nop-bg{display:none}.nop-name path{fill:CanvasText}.nop-bubble{border:1px solid CanvasText}.nop-bubble[data-mark]{forced-color-adjust:none;background:#e1be75}}
@media print{.nop{display:none}}
`;

function AnswerSheetN() {
  const order = new Map<string, number>(ANSWER_N_ORDER.map(([r, c], i) => [`${r}-${c}`, i]));
  return (
    <div className="nop-sheet">
      <span className="nop-paper" />
      <header className="nop-sheet-head">
        <p className="nop-sheet-title">Cartão-resposta</p>
        <span className="nop-sheet-brand">Norte</span>
      </header>
      <div className="nop-grid">
        {Array.from({ length: 5 }, (_, row) => (
          <Fragment key={row}>
            <b className="nop-row-number">{String(row + 1).padStart(2, "0")}</b>
            {"ABCDE".split("").map((letter, col) => {
              const index = order.get(`${row}-${col}`);
              return (
                <span className="nop-bubble" key={letter}
                  data-mark={index === undefined ? undefined : ""}
                  style={index === undefined ? undefined : { "--o": index } as CSSProperties}>
                  {letter}
                </span>
              );
            })}
          </Fragment>
        ))}
        <svg className="nop-trace" viewBox="0 0 4 4">
          <path d="M0 4V0L4 4V0" pathLength={1} />
        </svg>
      </div>
    </div>
  );
}

function OpeningName() {
  return (
    <svg className="nop-name" viewBox={wordmark.viewBox} width={420} height={170}>
      <g className="nop-name-norte">{wordmark.norte.map((l, i) => <path key={i} d={l.d} transform={l.transform} />)}</g>
      <g className="nop-name-concursos">{wordmark.concursos.map((l, i) => <path key={i} d={l.d} transform={l.transform} />)}</g>
    </svg>
  );
}

export function NorteOpening({
  id,
  status = "Preparando sua área de estudos",
  still = false,
}: {
  id?: string;
  status?: string;
  still?: boolean;
}) {
  return (
    <div className={`nop${still ? " nop--still" : ""}`} id={id} role="status" aria-label={status}>
      <img className="nop-bg" src={OPENING_SCENE} width={1720} height={941} alt="" fetchPriority="low" />
      <div className="nop-stage" aria-hidden="true">
        {!still && <AnswerSheetN />}
        <div className="nop-brand">
          <span className="nop-shield">
            <img src={OPENING_EMBLEM} width={580} height={670} alt="" fetchPriority="high" />
          </span>
          <div className="nop-brand-copy">
            <OpeningName />
            <p className="nop-motto">Direção. Disciplina. Conquista.</p>
            <span className="nop-status">{status}</span>
          </div>
        </div>
      </div>
      <span className="nop-wait" aria-hidden="true" />
      <small className="nop-credit">Desenvolvido por <b>Franc D’nis</b> · Feijó, Acre</small>
    </div>
  );
}
