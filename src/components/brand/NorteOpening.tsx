import wordmark from "@/assets/brand/norte-wordmark.json";

/** Abertura da plataforma: um cartão-resposta. Sete questões, cinco alternativas (A a E); as marcações
 *  preenchidas formam o N de Norte e, em seguida, entram o emblema e a assinatura.
 *  Só CSS e SVG embutido, sem foto nem fonte externa: aparece no primeiro quadro em qualquer aparelho. */
export const OPENING_EMBLEM = "/media/brand/norte-identity/emblema.svg";

const SHEET = ["X...X", "XX..X", "XX..X", "X.X.X", "X..XX", "X..XX", "X...X"];
const LETTERS = "ABCDE";
const STEP = 40;

/** Ordem de marcação, seguindo o traço do N (linha + coluna). */
const STROKE = [
  ...[6, 5, 4, 3, 2, 1, 0].map((r) => `${r}0`),
  "11", "21", "32", "43", "53",
  ...[6, 5, 4, 3, 2, 1, 0].map((r) => `${r}4`),
];

/** Elementos React, e não innerHTML: a hidratação reescreveria o SVG e reiniciaria a animação no meio. */
function AnswerSheet() {
  return (
    <svg className="nop-sheet" viewBox="0 0 230 284">
      {SHEET.map((row, r) => (
        <g key={r}>
          <text x={14} y={26.5 + r * STEP} className="nop-q">{r + 1}</text>
          {[...row].map((mark, c) => {
            const x = 50 + c * STEP;
            const y = 22 + r * STEP;
            return (
              <g key={c}>
                <circle cx={x} cy={y} r={14} className="nop-o" />
                <text x={x} y={y + 4.5} className="nop-l">{LETTERS[c]}</text>
                {mark === "X" && (
                  <circle cx={x} cy={y} r={14.5} className="nop-m" style={{ ["--i" as string]: STROKE.indexOf(`${r}${c}`) }} />
                )}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export const NORTE_OPENING_CSS = `
.nop{--g:#e2c27a;--iv:#f6f2e9;--soft:#b4b6b6;position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;color:var(--iv);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#0c0e11;isolation:isolate}
.nop-c{display:flex;align-items:center;gap:clamp(2.25rem,6vw,5.5rem);padding:1.5rem}
.nop-sheet{display:block;flex:none;height:clamp(13rem,46vmin,27rem);width:auto;overflow:visible}
.nop-o{fill:none;stroke:#5d6063;stroke-width:1.5}
.nop-l{fill:#85888a;font:600 12px Inter,system-ui,sans-serif;text-anchor:middle}
.nop-q{fill:#85888a;font:600 13px Inter,system-ui,sans-serif;text-anchor:middle}
.nop-m{fill:var(--g);transform-box:fill-box;transform-origin:center;transform:scale(0);animation:nop-mark .2s calc(.08s + var(--i) * 38ms) cubic-bezier(.2,.8,.3,1) forwards}
.nop-brand{display:grid;justify-items:start;gap:clamp(.9rem,2.4vmin,1.5rem);opacity:0;transform:translateX(-14px);animation:nop-in .45s .72s cubic-bezier(.2,.8,.2,1) forwards}
.nop-id{display:flex;align-items:center;gap:clamp(.9rem,2vmin,1.4rem)}
.nop-emb{width:clamp(3.5rem,11vmin,6.25rem);height:auto;aspect-ratio:1;object-fit:contain}
.nop-wm{display:block;width:clamp(10rem,32vmin,19rem);height:auto;overflow:visible}
.nop-wm g:first-child{fill:var(--iv)}.nop-wm g:last-child{fill:var(--g)}
.nop-motto{margin:0;font-size:clamp(1rem,2.3vmin,1.3rem);line-height:1.4;color:var(--soft)}
.nop-bar{position:absolute;inset:auto 0 0;height:3px;background:#23262a}
.nop-bar i{display:block;height:100%;transform:scaleX(0);transform-origin:left;background:var(--g);animation:nop-bar 1.45s cubic-bezier(.4,.1,.3,1) forwards}
.nop-credit{position:absolute;left:1rem;right:1rem;bottom:max(1.4rem,calc(env(safe-area-inset-bottom) + .8rem));text-align:center;font-size:.8125rem;color:#9a9d9e}
.nop-credit b{font-weight:600;color:var(--iv)}
@keyframes nop-mark{to{transform:none}}
@keyframes nop-in{to{opacity:1;transform:none}}
@keyframes nop-bar{to{transform:none}}
@keyframes nop-out{to{opacity:0;visibility:hidden}}
@media(orientation:portrait){.nop-c{flex-direction:column;gap:clamp(1.75rem,5vh,3.5rem)}.nop-sheet{height:clamp(13rem,36vh,26rem)}.nop-brand{justify-items:center;text-align:center;transform:translateY(12px)}}
@media(max-height:30rem) and (orientation:landscape){.nop-sheet{height:62vh}.nop-credit{display:none}}
@media(prefers-reduced-motion:reduce){.nop *{animation-duration:.01ms!important;animation-delay:0s!important}}
@media(forced-colors:active){.nop{background:Canvas;color:CanvasText}}
@media print{.nop{display:none}}
`;

export function NorteOpening({ id, status = "Preparando sua área de estudos" }: { id?: string; status?: string }) {
  return (
    <div className="nop" id={id} role="status" aria-label={status}>
      <div className="nop-c" aria-hidden="true">
        <AnswerSheet />
        <div className="nop-brand">
          <div className="nop-id">
            <img className="nop-emb" src={OPENING_EMBLEM} width={256} height={256} alt="" decoding="sync" />
            <svg className="nop-wm" viewBox={wordmark.viewBox}>
              <g>{wordmark.norte.map((p, i) => <path key={i} d={p.d} transform={p.transform} />)}</g>
              <g>{wordmark.concursos.map((p, i) => <path key={i} d={p.d} transform={p.transform} />)}</g>
            </svg>
          </div>
          <p className="nop-motto">Direção. Disciplina. Conquista.</p>
        </div>
      </div>
      <div className="nop-credit">Desenvolvido por <b>Franc D’nis</b>, Feijó, Acre</div>
      <div className="nop-bar" aria-hidden="true"><i /></div>
    </div>
  );
}
