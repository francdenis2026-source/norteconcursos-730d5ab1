/** Brand entrance: a quiet editorial reveal, shared by startup, login and replay. */
export const OPENING_EMBLEM = "/media/brand/norte-mark.svg?v=gabarito-v3";
export const OPENING_LOCKUP = "/media/brand/norte-logo-escuro.svg?v=gabarito-v3";
export const OPENING_SCENE = "/media/brand/abertura-fundo.webp";

export const NORTE_OPENING_CSS = `
html:has(.nop:not(#norte-initial-loading)),html:has(.nop:not(#norte-initial-loading)) body{overflow:hidden!important;scrollbar-width:none}
.nop{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;isolation:isolate;color:#f3eee2;font-family:Inter,system-ui,sans-serif;background:#111c25}
.nop-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;opacity:.14;z-index:-2}
.nop::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 42%,#243c4a80,transparent 62%),linear-gradient(0deg,#111c25,transparent 75%)}
.nop-c{display:grid;justify-items:center;gap:16px;width:min(88vw,360px);padding:20px;text-align:center}
.nop-brand{display:grid;justify-items:center;gap:15px}
.nop-sheet{width:clamp(90px,23vmin,136px);height:auto;grid-area:1/1;justify-self:center;align-self:center;animation:nop-sheet-out .22s .72s ease both}
.nop-sheet circle{animation:nop-fill .22s cubic-bezier(.2,.75,.25,1) both;animation-delay:calc(var(--answer-index) * 48ms + 80ms)}
.nop-lockup{grid-area:1/1;align-self:center;display:block;width:min(78vw,320px);height:auto;animation:nop-lockup-in .38s .72s ease both}
.nop-stage{display:grid;place-items:center;min-height:clamp(108px,29vmin,156px);width:100%}
.nop--still .nop-sheet{display:none}
@keyframes nop-fill{from{fill:#40515d;opacity:.55;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
@keyframes nop-sheet-out{to{opacity:0;transform:scale(.88)}}
@keyframes nop-lockup-in{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.nop-sheet{display:none}.nop-lockup{opacity:1}}
.nop-mk{display:block;width:clamp(76px,20vmin,116px);height:auto;aspect-ratio:1;animation:nop-emblem .58s cubic-bezier(.2,.75,.25,1) both}
.nop-word{margin:0;display:grid;gap:5px;line-height:1;animation:nop-reveal .5s .17s cubic-bezier(.2,.75,.25,1) both}
.nop-word b{font-size:clamp(29px,7.8vmin,44px);font-weight:750;letter-spacing:.13em;margin-right:-.13em;color:#f3eee2}
.nop-word em{font-size:clamp(11px,3vmin,15px);font-style:normal;font-weight:650;letter-spacing:.32em;margin-right:-.32em;color:#e4c480}
.nop-rule{width:56px;height:2px;border-radius:2px;background:#e4c480;transform-origin:center;animation:nop-rule .48s .32s ease-out both}
.nop-motto{margin:0;font-size:13px;font-weight:450;color:#c8d2d8;line-height:1.5;animation:nop-reveal .42s .36s ease-out both}
.nop-credit{position:absolute;bottom:max(20px,env(safe-area-inset-bottom));left:16px;right:16px;text-align:center;font-size:10px;color:#aab9c1;line-height:1.5}
.nop--still .nop-brand,.nop--still .nop-brand *,.nop--still .nop-motto{animation:none!important}
.nop-skip{position:absolute;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));min-height:44px;padding:0 14px;border:1px solid #e4c48070;border-radius:8px;background:#14212a;color:#f3eee2;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}
@keyframes nop-emblem{from{opacity:0;transform:translateY(8px) scale(.94)}to{opacity:1;transform:none}}
@keyframes nop-reveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes nop-rule{from{opacity:0;transform:scaleX(.2)}to{opacity:1;transform:scaleX(1)}}
@keyframes nop-out{to{opacity:0;visibility:hidden}}
@media(prefers-reduced-motion:reduce){.nop *,.nop *::after{animation:none!important;transform:none!important}}
@media(forced-colors:active){.nop{background:Canvas;color:CanvasText}.nop-bg{display:none}}
@media print{.nop{display:none}}
`;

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
  return (
    <div className={`nop${still ? " nop--still" : ""}`} id={id} role="status" aria-label={status}>
      {onSkip && <button type="button" className="nop-skip" onClick={onSkip}>Pular</button>}
      <img className="nop-bg" src={OPENING_SCENE} width={1720} height={941} alt="" />
      <div className="nop-c" aria-hidden="true">
        <div className="nop-brand">
          <span className="nop-stage">
            {!still && <svg className="nop-sheet" viewBox="0 0 64 64" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#14212a" stroke="#40515d" />
              {Array.from({ length: 25 }, (_, i) => {
                const row = Math.floor(i / 5), col = i % 5;
                const marked = col === 0 || col === 4 || col === row;
                const cx = 14 + col * 9, cy = 14 + row * 9;
                return <circle key={i} cx={cx} cy={cy} r={marked ? 3.25 : 1.1}
                  fill={col === row ? "#e4c480" : marked ? "#f3eee2" : "#40515d"}
                  style={marked ? { animationDelay: `${80 + row * 90 + col * 14}ms`, transformOrigin: `${cx}px ${cy}px` } : { animation: "none" }} />;
              })}
            </svg>}
            <img className="nop-lockup" src={OPENING_LOCKUP} width={625} height={190} alt="" />
          </span>
          <span className="nop-rule" />
        </div>
        <p className="nop-motto">{still ? status : "Direção para a sua conquista."}</p>
      </div>
      <small className="nop-credit">Desenvolvido por Franc D’nis · Feijó, Acre</small>
    </div>
  );
}
