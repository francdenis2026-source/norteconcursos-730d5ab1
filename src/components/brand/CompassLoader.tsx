/** Tela de carregamento única da plataforma: bússola que aponta para o Norte, emblema e assinatura.
 *  Feita só de vetores (sem foto), então aparece na hora e é idêntica na abertura, na verificação de acesso e
 *  na confirmação da sessão — trocar de uma para outra não pisca. A animação de entrada só roda na abertura;
 *  as demais aparecem já no estado final, com apenas a barrinha em movimento. */
export const COMPASS_EMBLEM = "/media/brand/norte-identity/emblema.svg";
export const COMPASS_WORDMARK = "/media/brand/norte-identity/nome-escuro.svg";

const TICKS = `<circle cx="150" cy="150" r="138" fill="none" stroke="rgba(198,173,118,.14)" stroke-width="1"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(0 150 150)" class="ncl-tk M"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(5 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(10 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(15 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(20 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(25 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(30 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(35 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(40 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(45 150 150)" class="ncl-tk m"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(50 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(55 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(60 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(65 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(70 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(75 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(80 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(85 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(90 150 150)" class="ncl-tk M"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(95 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(100 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(105 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(110 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(115 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(120 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(125 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(130 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(135 150 150)" class="ncl-tk m"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(140 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(145 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(150 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(155 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(160 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(165 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(170 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(175 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(180 150 150)" class="ncl-tk M"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(185 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(190 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(195 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(200 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(205 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(210 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(215 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(220 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(225 150 150)" class="ncl-tk m"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(230 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(235 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(240 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(245 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(250 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(255 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(260 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(265 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(270 150 150)" class="ncl-tk M"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(275 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(280 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(285 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(290 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(295 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(300 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(305 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(310 150 150)" class="ncl-tk"/><line x1="150" y1="10" x2="150" y2="24" transform="rotate(315 150 150)" class="ncl-tk m"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(320 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(325 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(330 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(335 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(340 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(345 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(350 150 150)" class="ncl-tk"/><line x1="150" y1="16" x2="150" y2="24" transform="rotate(355 150 150)" class="ncl-tk"/><text class="ncl-n" x="150" y="-4" text-anchor="middle">N</text><circle class="ncl-trace" cx="150" cy="150" r="130" transform="rotate(-90 150 150)"/><g class="ncl-needle"><path d="M150 30 L157 46 L143 46 Z"/></g>`;

export const COMPASS_LOADER_CSS = `
.ncl{--ncl-bg:#14212A;--ncl-bg2:#0b141b;--ncl-gold:#C6AD76;--ncl-gold2:#e2cc96;--ncl-ivory:#F3EEE2;position:fixed;inset:0;z-index:9999;display:grid;place-items:center;overflow:hidden;color:var(--ncl-ivory);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(60% 55% at 50% 44%,#1b2c38 0%,var(--ncl-bg) 45%,var(--ncl-bg2) 100%)}
.ncl-topo{position:absolute;inset:-10%;opacity:.07;pointer-events:none;background:repeating-radial-gradient(circle at 30% 70%,transparent 0 22px,var(--ncl-gold) 22px 23px),repeating-radial-gradient(circle at 78% 22%,transparent 0 28px,var(--ncl-gold) 28px 29px);-webkit-mask:radial-gradient(70% 60% at 50% 50%,#000 20%,transparent 75%);mask:radial-gradient(70% 60% at 50% 50%,#000 20%,transparent 75%)}
.ncl-c{position:relative;display:flex;flex-direction:column;align-items:center;padding:24px;text-align:center}
.ncl-dial{position:relative;width:clamp(170px,32vmin,280px);aspect-ratio:1}
.ncl-ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ncl-tk{stroke:var(--ncl-gold);stroke-width:1;opacity:.3}.ncl-tk.m{opacity:.55;stroke-width:1.4}.ncl-tk.M{opacity:.9;stroke-width:2}
.ncl-n{fill:var(--ncl-gold2);font:800 15px system-ui,sans-serif;letter-spacing:.05em}
.ncl-trace{fill:none;stroke:var(--ncl-gold);stroke-width:2;stroke-linecap:round;stroke-dasharray:820;stroke-dashoffset:0}
.ncl-needle{transform-origin:150px 150px}.ncl-needle path{fill:var(--ncl-gold2)}
.ncl-emb{position:absolute;left:27%;top:27%;width:46%;height:46%;object-fit:contain}
.ncl-wm{display:block;width:clamp(160px,25vmin,230px);height:auto;margin-top:clamp(16px,3vmin,28px)}
.ncl-motto{margin:12px 0 0;font-size:clamp(10px,1.6vmin,13px);letter-spacing:.34em;padding-left:.34em;text-transform:uppercase;color:var(--ncl-gold)}
.ncl-bar{position:relative;display:block;width:150px;height:2px;margin-top:24px;border-radius:2px;background:rgba(198,173,118,.18);overflow:hidden}
.ncl-bar::after{content:"";position:absolute;inset:0;width:38%;border-radius:2px;background:linear-gradient(90deg,transparent,var(--ncl-gold2),transparent);animation:ncl-run 1.3s cubic-bezier(.45,0,.55,1) infinite}
.ncl-st{display:block;margin-top:10px;font-size:10px;letter-spacing:.24em;padding-left:.24em;text-transform:uppercase;color:#8d9aa3}
.ncl-sig{position:absolute;left:0;right:0;bottom:max(20px,env(safe-area-inset-bottom));text-align:center;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#6f7d86}.ncl-sig b{color:#c9c2b0;font-weight:700}
.ncl[data-intro]{background:radial-gradient(ellipse at 50% 38%,#253942 0%,var(--ncl-bg) 39%,var(--ncl-bg2) 78%)}
.ncl[data-intro] .ncl-topo{inset:0;width:100%;height:100%;background:none;opacity:.66;color:var(--ncl-gold)}
.ncl[data-intro] .ncl-c{gap:0;padding:1rem;width:min(100%,32rem);box-sizing:border-box}
.ncl[data-intro] .ncl-dial{width:clamp(10rem,31vmin,17rem);isolation:isolate}
.ncl[data-intro] .ncl-dial::before{content:"";position:absolute;inset:-12%;border:1px solid rgba(198,173,118,.19);border-radius:50%;pointer-events:none;animation:ncl-halo 1.18s cubic-bezier(.22,.72,.25,1) both}
.ncl[data-intro] .ncl-ring{animation:ncl-orient .68s cubic-bezier(.22,.72,.25,1) both}
.ncl[data-intro] .ncl-trace{stroke-dashoffset:820;animation:ncl-trace .78s cubic-bezier(.22,.72,.25,1) forwards}
.ncl[data-intro] .ncl-needle{animation:ncl-seek 1.18s cubic-bezier(.22,.72,.25,1) both}
.ncl[data-intro] .ncl-emb{animation:ncl-in .62s .12s cubic-bezier(.22,.72,.25,1) both}
.ncl[data-intro] .ncl-wm{width:clamp(12rem,31vmin,17rem);max-width:82vw;margin-top:clamp(1rem,3vmin,1.75rem);animation:ncl-up .56s .26s cubic-bezier(.22,.72,.25,1) both}
.ncl[data-intro] .ncl-motto{color:var(--ncl-gold2);font-size:clamp(.75rem,1.65vmin,.875rem);letter-spacing:.14em;line-height:1.5;animation:ncl-up .45s .48s cubic-bezier(.22,.72,.25,1) both}
.ncl[data-intro] .ncl-bar{width:min(46vw,11rem);height:2px;margin-top:1.25rem}
.ncl[data-intro] .ncl-st{color:var(--ncl-ivory);font-size:.75rem;letter-spacing:.08em;line-height:1.4}
.ncl[data-intro] .ncl-sig{font-size:.69rem;letter-spacing:.06em;color:var(--ncl-gold2);padding-inline:1rem}
html[data-home-intro] #norte-initial-loading .ncl-bar::after{width:100%;background:var(--ncl-gold2);animation:ncl-signature 1.05s cubic-bezier(.22,.72,.25,1) both;transform-origin:left}
html[data-home-intro] #norte-initial-loading .ncl-st{animation:ncl-up .4s .55s cubic-bezier(.22,.72,.25,1) both}
@keyframes ncl-halo{from{opacity:0;transform:scale(.8)}65%{opacity:1}to{opacity:.72;transform:scale(1)}}
@keyframes ncl-orient{from{opacity:.15;transform:rotate(-14deg) scale(.96)}to{opacity:1;transform:none}}
@keyframes ncl-signature{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(max-height:34rem){.ncl[data-intro] .ncl-dial{width:clamp(5.5rem,27vh,10rem)}.ncl[data-intro] .ncl-wm{width:clamp(8rem,36vh,12rem);margin-top:.5rem}.ncl[data-intro] .ncl-bar{margin-top:.75rem}.ncl[data-intro] .ncl-motto{margin-top:.5rem}}
@keyframes ncl-trace{to{stroke-dashoffset:0}}
@keyframes ncl-seek{0%{transform:rotate(-105deg);opacity:.35}62%{transform:rotate(4deg);opacity:1}82%,100%{transform:rotate(0);opacity:1}}
@keyframes ncl-in{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
@keyframes ncl-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes ncl-run{from{transform:translateX(-110%)}to{transform:translateX(270%)}}
@media(max-height:520px){.ncl-dial{width:clamp(110px,30vh,170px)}.ncl-motto,.ncl-sig{display:none}.ncl-bar{margin-top:14px}}
@media(prefers-reduced-motion:reduce){.ncl *,.ncl *::before,.ncl *::after{animation:none!important;transform:none!important;stroke-dashoffset:0!important}}
@media(forced-colors:active){.ncl{background:Canvas;color:CanvasText}.ncl-topo{display:none}}
@media print{.ncl{display:none}}
`;

export function CompassLoader({
  status,
  intro = false,
  id,
  label,
  className,
}: {
  status: string;
  intro?: boolean;
  id?: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={className ? `ncl ${className}` : "ncl"}
      id={id}
      data-intro={intro || undefined}
      role="status"
      aria-label={label ?? status}
      aria-busy="true"
    >
      {intro ? (
        <svg
          className="ncl-topo"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          {Array.from({ length: 26 }, (_, i) => (
            <path
              key={i}
              opacity={i === 8 ? 0.48 : 0.12}
              vectorEffect="non-scaling-stroke"
              d={`M -10 ${430 + i * 12} C 260 ${440 + i * 5}, 318 ${860 + i * 4}, 620 ${735 + i * 6} S 950 ${400 + i * 18}, 1210 ${350 + i * 10}`}
            />
          ))}
        </svg>
      ) : (
        <div className="ncl-topo" aria-hidden="true" />
      )}
      <div className="ncl-c">
        <div className="ncl-dial">
          <svg
            className="ncl-ring"
            viewBox="0 0 300 300"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: TICKS }}
          />
          <img
            className="ncl-emb"
            src={COMPASS_EMBLEM}
            width={512}
            height={512}
            alt=""
            decoding="sync"
          />
        </div>
        <img
          className="ncl-wm"
          src={COMPASS_WORDMARK}
          width={420}
          height={170}
          alt="Norte Concursos"
          decoding="sync"
        />
        <p className="ncl-motto">Direção. Disciplina. Conquista.</p>
        <span className="ncl-bar" aria-hidden="true" />
        <span className="ncl-st">{status}</span>
      </div>
      <div className="ncl-sig">
        Desenvolvido por <b>Franc D’nis</b> · Feijó · Acre
      </div>
    </div>
  );
}
