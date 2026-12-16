/** Abertura da plataforma: preto tático, anel de bússola que se desenha, emblema, nome em revelação e linha de progresso.
 *  Só CSS e um SVG pequeno, sem vídeo nem fontes externas: aparece no primeiro quadro e funciona igual em
 *  celular, tablet, notebook e desktop. Toca uma vez por sessão e some assim que o app está pronto. */
export const OPENING_EMBLEM = "/media/brand/norte-identity/emblema.svg";

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const major = i % 6 === 0;
  return `<line x1="100" y1="${major ? 4 : 8}" x2="100" y2="14" transform="rotate(${i * 5} 100 100)" class="nop-tk${major ? " M" : ""}"/>`;
}).join("");

export const NORTE_OPENING_CSS = `
.nop{--g:#c6ad76;--g2:#ead9a8;--iv:#f3eee2;position:fixed;inset:0;z-index:10000;display:grid;place-items:center;overflow:hidden;color:var(--iv);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#07090b;isolation:isolate}
.nop::before{content:"";position:absolute;inset:0;z-index:-2;background:radial-gradient(48% 42% at 50% 46%,rgba(198,173,118,.16),transparent 70%),radial-gradient(90% 70% at 50% 110%,#101820 0%,transparent 70%);animation:nop-glow 1.6s ease-out both}
.nop::after{content:"";position:absolute;inset:0;z-index:-1;opacity:.5;background-image:linear-gradient(rgba(198,173,118,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(198,173,118,.07) 1px,transparent 1px);background-size:56px 56px;-webkit-mask:radial-gradient(60% 55% at 50% 48%,#000,transparent 78%);mask:radial-gradient(60% 55% at 50% 48%,#000,transparent 78%);animation:nop-fade .9s .1s both}
.nop-c{display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px}
.nop-dial{position:relative;width:clamp(150px,30vmin,248px);aspect-ratio:1}
.nop-ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.nop-tk{stroke:var(--g);stroke-width:1;opacity:0;animation:nop-tick .5s .1s ease-out forwards}
.nop-tk.M{stroke-width:1.8}
.nop-arc{fill:none;stroke:var(--g2);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:540;stroke-dashoffset:540;transform:rotate(-90deg);transform-origin:50% 50%;animation:nop-draw 1.05s .12s cubic-bezier(.65,0,.2,1) forwards}
.nop-sweep{position:absolute;inset:6%;border-radius:50%;background:conic-gradient(from 0deg,rgba(198,173,118,0) 0 70%,rgba(198,173,118,.28) 100%);-webkit-mask:radial-gradient(circle,transparent 62%,#000 63%);mask:radial-gradient(circle,transparent 62%,#000 63%);opacity:0;animation:nop-sweep 1.3s .2s cubic-bezier(.4,0,.2,1) forwards}
.nop-emb{position:absolute;left:26%;top:26%;width:48%;height:48%;object-fit:contain;opacity:0;transform:scale(.9);animation:nop-emb .6s .55s cubic-bezier(.2,.9,.25,1) forwards}
.nop-name{margin:clamp(18px,3.4vmin,30px) 0 0;display:flex;gap:.34em;font-weight:800;font-size:clamp(1.45rem,4.2vmin,2.3rem);letter-spacing:.34em;padding-left:.34em;line-height:1}
.nop-name span{display:inline-block;opacity:0;transform:translateY(.55em);filter:blur(4px);animation:nop-rise .5s calc(.7s + var(--i) * 55ms) cubic-bezier(.2,.9,.25,1) forwards}
.nop-sub{margin:.7rem 0 0;font-size:clamp(.66rem,1.55vmin,.82rem);font-weight:600;letter-spacing:.5em;padding-left:.5em;text-transform:uppercase;color:var(--g);opacity:0;animation:nop-fade .6s 1.05s ease-out forwards}
.nop-rule{display:block;width:min(15rem,52vw);height:1px;margin-top:clamp(14px,2.6vmin,22px);background:linear-gradient(90deg,transparent,var(--g),transparent);transform:scaleX(0);animation:nop-rule .7s .9s cubic-bezier(.2,.9,.25,1) forwards}
.nop-motto{margin:clamp(10px,2vmin,16px) 0 0;font-size:clamp(.72rem,1.6vmin,.88rem);letter-spacing:.14em;color:#b9b4a6;opacity:0;animation:nop-fade .6s 1.15s ease-out forwards}
.nop-bar{position:absolute;left:0;right:0;bottom:0;height:2px;background:rgba(198,173,118,.1)}
.nop-bar i{display:block;height:100%;width:100%;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,var(--g),var(--g2));animation:nop-bar 1.5s .05s cubic-bezier(.45,.05,.2,1) forwards}
.nop-credit{position:absolute;left:1rem;right:1rem;bottom:max(1.1rem,calc(env(safe-area-inset-bottom) + .6rem));text-align:center;font-size:.72rem;letter-spacing:.06em;color:#8f9aa1;opacity:0;animation:nop-fade .6s 1.1s ease-out forwards}
.nop-credit b{font-weight:600;color:#d9d2bf}
@keyframes nop-draw{to{stroke-dashoffset:0}}
@keyframes nop-tick{to{opacity:.55}}
@keyframes nop-sweep{0%{opacity:0;transform:rotate(-120deg)}20%{opacity:1}100%{opacity:0;transform:rotate(360deg)}}
@keyframes nop-emb{to{opacity:1;transform:none}}
@keyframes nop-rise{to{opacity:1;transform:none;filter:none}}
@keyframes nop-fade{to{opacity:1}}
@keyframes nop-glow{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
@keyframes nop-rule{to{transform:scaleX(1)}}
@keyframes nop-bar{to{transform:scaleX(1)}}
@keyframes nop-out{0%{opacity:1;transform:none}100%{opacity:0;transform:scale(1.035);visibility:hidden}}
@media(max-height:30rem) and (orientation:landscape){.nop-dial{width:clamp(96px,34vh,140px)}.nop-motto,.nop-credit{display:none}}
@media(prefers-reduced-motion:reduce){.nop *,.nop::before,.nop::after{animation-duration:.01ms!important;animation-delay:0s!important}}
@media(forced-colors:active){.nop{background:Canvas;color:CanvasText}.nop::before,.nop::after{display:none}}
@media print{.nop{display:none}}
`;

const LETTERS = "NORTE".split("");

export function NorteOpening({ id, status = "Preparando sua área de estudos" }: { id?: string; status?: string }) {
  return (
    <div className="nop" id={id} role="status" aria-label={status}>
      <div className="nop-c">
        <div className="nop-dial" aria-hidden="true">
          <svg className="nop-ring" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="94" stroke="rgba(198,173,118,.16)" strokeWidth="1" />
            <g dangerouslySetInnerHTML={{ __html: TICKS }} />
            <circle className="nop-arc" cx="100" cy="100" r="86" />
          </svg>
          <span className="nop-sweep" />
          <img className="nop-emb" src={OPENING_EMBLEM} width={256} height={256} alt="" decoding="sync" />
        </div>
        <h1 className="nop-name" aria-label="Norte Concursos">
          {LETTERS.map((l, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>{l}</span>
          ))}
        </h1>
        <p className="nop-sub">Concursos</p>
        <span className="nop-rule" />
        <p className="nop-motto">Direção. Disciplina. Conquista.</p>
      </div>
      <div className="nop-credit">Desenvolvido por <b>Franc D’nis</b> · Feijó · Acre</div>
      <div className="nop-bar" aria-hidden="true"><i /></div>
    </div>
  );
}
