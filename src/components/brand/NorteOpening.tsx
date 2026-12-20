import { Fragment, type CSSProperties } from "react";

/** The original institutional artwork, distinct from the everyday app icon. */
export const OPENING_EMBLEM = "/media/brand/abertura-escudo.webp";
export const OPENING_SCENE = "/media/brand/abertura-fundo.webp";
export const OPENING_DURATION_MS = 3400;

/** Trace the left stroke, descending diagonal, then the right stroke of N. */
export const ANSWER_N_ORDER = [
  [4, 0], [3, 0], [2, 0], [1, 0], [0, 0],
  [1, 1], [2, 2], [3, 3], [4, 4],
  [3, 4], [2, 4], [1, 4], [0, 4],
] as const;

export const NORTE_OPENING_CSS = `
html:has(.nop:not(#norte-initial-loading)),html:has(.nop:not(#norte-initial-loading)) body{overflow:hidden!important;scrollbar-width:none}
.nop{--nop-gold:#e1be75;--nop-ink:#f5f0e6;--nop-ease:cubic-bezier(.22,1,.36,1);position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;isolation:isolate;color:var(--nop-ink);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#0b1116;color-scheme:dark}
.nop-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 57%;z-index:-3;opacity:.62;animation:nop-scene 3.4s var(--nop-ease) both}
.nop::before{content:"";position:absolute;inset:0;z-index:-2;background:radial-gradient(ellipse at 50% 43%,transparent 0%,#0b11164d 34%,#080d11d9 86%),linear-gradient(0deg,#090f14 0%,transparent 30%,transparent 75%,#090f1470 100%);pointer-events:none}
.nop-halo{position:absolute;z-index:-1;width:min(90vw,570px);aspect-ratio:1;background:radial-gradient(circle,#e6bb6940 0%,#bb8e3320 27%,transparent 68%);opacity:0;animation:nop-halo 1.25s 1.65s var(--nop-ease) both;pointer-events:none}
.nop-stage{position:absolute;inset:max(64px,calc(env(safe-area-inset-top) + 52px)) max(18px,env(safe-area-inset-right)) max(55px,calc(env(safe-area-inset-bottom) + 38px)) max(18px,env(safe-area-inset-left));display:grid;place-items:center;min-width:0;text-align:center}
.nop-sheet,.nop-brand{grid-area:1/1;min-width:0}
.nop-sheet{width:min(100%,290px,62vh);padding:5px;box-sizing:border-box;border-radius:19px;background:linear-gradient(145deg,#e1be753e,#c4a2710b 50%,#e1be7526);box-shadow:0 16px 70px #080b1070;animation:nop-card-in .38s var(--nop-ease) both,nop-card-out .40s 1.64s cubic-bezier(.5,0,.25,1) forwards;pointer-events:none}
.nop-paper{padding:clamp(9px,3vmin,19px);border-radius:14px;background:linear-gradient(145deg,#253039,#121b22 68%);box-shadow:inset 0 1px 0 #ffffff12;text-align:left}
.nop-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-bottom:11px;border-bottom:1px solid #ebd4a42c;margin-bottom:11px}
.nop-sheet-title{margin:0;font-size:clamp(10px,2.8vmin,12px);font-weight:650;letter-spacing:.065em;color:#f5f0e6}
.nop-sheet-brand{font-size:clamp(9px,2.5vmin,11px);font-weight:650;color:var(--nop-gold);white-space:nowrap}
.nop-grid{display:grid;grid-template-columns:23px repeat(5,minmax(0,1fr));gap:clamp(3px,1.4vmin,7px);align-items:center;justify-items:center;font-variant-numeric:tabular-nums}
.nop-row-number{font-size:clamp(10px,2.8vmin,12px);font-weight:550;color:#c3cbd0}
.nop-bubble{position:relative;display:grid;place-items:center;width:100%;max-width:32px;aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1px #a0aeb36b;background:#101920;color:#c5ced2;font-size:clamp(9px,2.6vmin,12px);font-weight:600;isolation:isolate}
.nop-bubble::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:radial-gradient(circle at 30% 22%,#fff0b8,#e1be75 54%,#b68b46);opacity:0;transform:scale(.55)}
.nop-bubble[data-mark]::after{animation:nop-fill .20s calc(.26s + var(--o)*85ms) var(--nop-ease) forwards}
.nop-bubble[data-mark]{animation:nop-ink .01s calc(.34s + var(--o)*85ms) forwards}
.nop-paper-line{display:block;height:1px;background:linear-gradient(90deg,transparent,#e1be75,transparent);margin-top:14px;transform:scaleX(.15);opacity:0;animation:nop-rule .28s 1.37s var(--nop-ease) forwards}
.nop-brand{display:grid;justify-items:center;align-content:center;gap:clamp(8px,2vh,17px);width:min(100%,540px);opacity:0;animation:nop-brand-in .54s 1.72s var(--nop-ease) forwards;pointer-events:none}
.nop-shield{position:relative;display:block;width:min(65vw,clamp(236px,29vw,310px),calc((100vh - 210px)*.69));max-width:100%;aspect-ratio:570/818;isolation:isolate}
@supports(height:100dvh){.nop-shield{width:min(65vw,clamp(236px,29vw,310px),calc((100dvh - 210px)*.69))}}
.nop-shield img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 12px 18px #06090bb0)}
.nop-shield-shine{position:absolute;inset:0;overflow:hidden;mask:url(${OPENING_EMBLEM}) center/contain no-repeat;-webkit-mask:url(${OPENING_EMBLEM}) center/contain no-repeat;pointer-events:none}
.nop-shield-shine::after{content:"";position:absolute;inset:-15%;background:linear-gradient(113deg,transparent 38%,#fff5d628 46%,#fff6dc66 50%,#fff5d622 54%,transparent 63%);transform:translateX(-110%);opacity:0;animation:nop-sweep .95s 2.08s cubic-bezier(.35,.1,.3,1) both}
.nop-brand-copy{display:grid;justify-items:center;gap:9px;min-width:0}
.nop-rule{width:70px;height:1px;background:linear-gradient(90deg,transparent,var(--nop-gold),transparent);animation:nop-rule .42s 2.12s var(--nop-ease) both}
.nop-motto{margin:0;color:#f5efe4;font-size:clamp(13px,3.5vmin,19px);font-weight:550;letter-spacing:.015em;line-height:1.45;text-wrap:balance;animation:nop-copy .42s 2.18s var(--nop-ease) both}
.nop-credit{position:absolute;bottom:max(14px,calc(env(safe-area-inset-bottom) + 8px));left:16px;right:16px;text-align:center;font-size:clamp(10px,2.6vmin,12px);line-height:1.5;color:#b6bdc2;pointer-events:none}
.nop-credit b{font-weight:600;color:#e1be75}
.nop-skip{position:absolute;z-index:2;top:max(9px,calc(env(safe-area-inset-top) + 6px));right:max(12px,env(safe-area-inset-right));min-height:44px;padding:0 16px;border:1px solid #e1be754d;border-radius:100px;background:#111c25e8;color:var(--nop-ink);font:600 12px system-ui,sans-serif;cursor:pointer;transition:background .18s var(--nop-ease),transform .16s var(--nop-ease)}
.nop-skip:hover{background:#2b3640}.nop-skip:active{transform:scale(.97)}.nop-skip:focus-visible{outline:2px solid var(--nop-gold);outline-offset:3px}
.nop--still .nop-sheet,html[data-norte-splash-skipped] #norte-initial-loading .nop-sheet{display:none}
.nop--still :is(.nop-brand,.nop-bg,.nop-halo,.nop-rule,.nop-motto),html[data-norte-splash-skipped] #norte-initial-loading :is(.nop-brand,.nop-bg,.nop-halo,.nop-rule,.nop-motto){animation:none!important;opacity:1;transform:none}
.nop--still .nop-shield-shine,html[data-norte-splash-skipped] #norte-initial-loading :is(.nop-shield-shine,.nop-skip){display:none}
.nop--still .nop-status{display:block}.nop-status{display:none;font-size:13px;color:#d5dadb;line-height:1.4}
html[data-norte-splash-skipped] #norte-initial-loading .nop-status{display:block}
@keyframes nop-scene{from{opacity:.35;transform:scale(1.06)}to{opacity:.62;transform:scale(1)}}
@keyframes nop-card-in{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
@keyframes nop-card-out{to{opacity:0;transform:translateY(-4px) scale(.97)}}
@keyframes nop-fill{to{opacity:1;transform:scale(1)}}
@keyframes nop-ink{to{color:#332515}}
@keyframes nop-halo{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}
@keyframes nop-brand-in{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
@keyframes nop-sweep{0%{opacity:0;transform:translateX(-110%)}20%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translateX(110%)}}
@keyframes nop-rule{to{opacity:1;transform:scaleX(1)}}
@keyframes nop-copy{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
@keyframes nop-out{to{opacity:0;visibility:hidden}}
@media(max-height:480px) and (min-width:481px){.nop-stage{inset:55px 18px 38px}.nop-brand{grid-template-columns:auto minmax(0,1fr);width:min(100%,470px);gap:24px;align-items:center}.nop-shield{width:min(29vw,calc((100vh - 112px)*.69),155px)}.nop-sheet{width:min(48vw,225px);padding:4px}.nop-paper{padding:8px}.nop-grid{gap:3px}.nop-bubble{max-width:23px}.nop-sheet-head{padding-bottom:6px;margin-bottom:6px}.nop-paper-line{margin-top:7px}}
@media(prefers-reduced-motion:reduce){.nop *,.nop *::after{animation:none!important;transform:none!important}.nop-sheet,.nop-shield-shine{display:none}.nop-brand,.nop-bg,.nop-halo,.nop-rule,.nop-motto{opacity:1}}
@media(forced-colors:active){.nop{background:Canvas;color:CanvasText}.nop-bg,.nop-halo{display:none}.nop-bubble{border:1px solid CanvasText}.nop-bubble[data-mark]{forced-color-adjust:none;background:#e1be75;color:#332515}}
@media print{.nop{display:none}}
`;

function AnswerSheetN() {
  const order = new Map<string, number>(ANSWER_N_ORDER.map(([r, c], i) => [`${r}-${c}`, i]));
  return (
    <div className="nop-sheet">
      <div className="nop-paper">
        <header className="nop-sheet-head">
          <p className="nop-sheet-title">CARTÃO-RESPOSTA</p>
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
        </div>
        <span className="nop-paper-line" />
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
  still?: boolean;
  onSkip?: () => void;
}) {
  const initial = id === "norte-initial-loading";
  return (
    <div className={`nop${still ? " nop--still" : ""}`} id={id} role="status" aria-label={status}>
      {(onSkip || initial) && <button type="button" className="nop-skip" data-norte-skip={initial ? "" : undefined} onClick={onSkip}>Pular abertura</button>}
      <img className="nop-bg" src={OPENING_SCENE} width={1720} height={941} alt="" />
      <span className="nop-halo" aria-hidden="true" />
      <div className="nop-stage" aria-hidden="true">
        {!still && <AnswerSheetN />}
        <div className="nop-brand">
          <span className="nop-shield">
            <img src={OPENING_EMBLEM} width={570} height={818} alt="Norte Concursos — Carreiras Policiais" decoding="async" />
            <span className="nop-shield-shine" />
          </span>
          <div className="nop-brand-copy">
            <span className="nop-rule" />
            <p className="nop-motto">Direção. Disciplina. Conquista.</p>
            <span className="nop-status">{status}</span>
          </div>
        </div>
      </div>
      <small className="nop-credit">Desenvolvido por <b>Franc D’nis</b> · Feijó, Acre</small>
    </div>
  );
}
