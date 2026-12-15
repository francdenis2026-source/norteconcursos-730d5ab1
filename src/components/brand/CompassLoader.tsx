/** Tela de carregamento única da plataforma: bússola que aponta para o Norte, emblema e assinatura.
 *  Feita só de vetores (sem foto), então aparece na hora e é idêntica na abertura, na verificação de acesso e
 *  na confirmação da sessão. A abertura institucional utiliza uma composição editorial separada;
 *  os carregamentos internos mantêm a bússola estática e o indicador de atividade. */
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
.ncl[data-intro]{background:#0b141b;background:linear-gradient(112deg,#14212a 0%,#0b141b 72%);isolation:isolate}
.ncl-brand-lockup{display:grid;grid-template-columns:clamp(8rem,20vmin,13rem) 1px minmax(0,22rem);align-items:center;gap:clamp(1.5rem,4vw,3rem);width:min(100% - 3rem,46rem);text-align:left;animation:ncl-brand-resolve 1.22s cubic-bezier(.22,1,.36,1) both}
.ncl-brand-stage{position:relative;width:100%;aspect-ratio:1}
.ncl-brand-emblem{display:block;width:100%;height:auto;object-fit:contain;animation:ncl-brand-emblem .58s .43s cubic-bezier(.22,1,.36,1) both}
.ncl-brand-compass{position:absolute;inset:8%;width:84%;height:84%;color:var(--ncl-gold2);pointer-events:none;animation:ncl-compass-dissolve .84s cubic-bezier(.22,1,.36,1) both}
.ncl-brand-needle{transform-origin:50% 50%;transform-box:view-box;animation:ncl-compass-align .54s cubic-bezier(.22,1,.36,1) both}
@keyframes ncl-compass-align{0%{transform:rotate(-65deg)}72%{transform:rotate(3deg)}100%{transform:rotate(0)}}
@keyframes ncl-compass-dissolve{0%{opacity:0}15%,62%{opacity:1}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.ncl-brand-compass{display:none}}

.ncl-brand-rule{width:1px;height:78%;min-height:4.5rem;background:var(--ncl-gold);opacity:.72;transform-origin:center;animation:ncl-brand-rule .54s .44s cubic-bezier(.22,1,.36,1) both}
.ncl-brand-name{min-width:0;animation:ncl-brand-name .58s .48s cubic-bezier(.22,1,.36,1) both}
.ncl-brand-wordmark{display:block;width:100%;height:auto;object-fit:contain}
.ncl-brand-motto{margin:clamp(.65rem,2vmin,1rem) 0 0;font-size:clamp(.75rem,1.55vmin,.9375rem);font-weight:500;line-height:1.55;letter-spacing:.10em;color:var(--ncl-ivory)}
.ncl-brand-status{position:absolute;bottom:max(4.5rem,calc(env(safe-area-inset-bottom) + 3.5rem));left:1rem;right:1rem;text-align:center;font-size:.875rem;line-height:1.4;color:var(--ncl-ivory)}
.ncl-brand-credit{position:absolute;bottom:max(1.5rem,calc(env(safe-area-inset-bottom) + .75rem));left:1rem;right:1rem;text-align:center;color:#a9b2b7;font-size:.75rem;line-height:1.5;letter-spacing:.035em}
.ncl-brand-credit b{font-weight:600;color:var(--ncl-ivory)}
html[data-home-intro] #norte-initial-loading .ncl-brand-status,.north-film .ncl-brand-status{display:none}
@keyframes ncl-brand-resolve{0%{opacity:.45;transform:translateY(5px)}45%,100%{opacity:1;transform:none}}
@keyframes ncl-brand-emblem{from{opacity:0;transform:translateY(7px) scale(.985)}to{opacity:1;transform:none}}
@keyframes ncl-brand-rule{from{opacity:0;transform:scaleY(.12)}to{opacity:.72;transform:none}}
@keyframes ncl-brand-name{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}
@media(max-width:42rem) and (orientation:portrait){
.ncl-brand-lockup{width:min(100% - 3rem,18rem);grid-template-columns:minmax(0,1fr);justify-items:center;gap:1.1rem;text-align:center}
.ncl-brand-stage{width:clamp(6.75rem,35vw,10.25rem)}
.ncl-brand-rule{width:2.5rem;height:1px;min-height:0;animation-name:ncl-brand-rule-horizontal}
.ncl-brand-name{width:100%;animation-name:ncl-brand-emblem}
.ncl-brand-wordmark{width:min(100%,15rem);margin-inline:auto}
}
@keyframes ncl-brand-rule-horizontal{from{opacity:0;transform:scaleX(.12)}to{opacity:.72;transform:none}}
@media(max-height:30rem) and (orientation:landscape){
.ncl-brand-lockup{grid-template-columns:clamp(5rem,26vh,8rem) 1px minmax(0,15rem);width:min(100% - 3rem,32rem);gap:1.25rem}
.ncl-brand-credit{bottom:max(.5rem,env(safe-area-inset-bottom))}
.ncl-brand-status{bottom:max(2rem,calc(env(safe-area-inset-bottom) + 1.5rem))}
}
@media(max-height:35rem) and (orientation:portrait){.ncl-brand-lockup{gap:.75rem}.ncl-brand-stage{width:clamp(4.5rem,20vh,7rem)}.ncl-brand-wordmark{width:min(100%,12rem)}.ncl-brand-credit{bottom:max(.5rem,env(safe-area-inset-bottom))}.ncl-brand-status{bottom:max(2rem,calc(env(safe-area-inset-bottom) + 1.5rem))}}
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
  if (intro) {
    return (
      <div
        className={className ? `ncl ${className}` : "ncl"}
        id={id}
        data-intro
        role="status"
        aria-label={label ?? status}
      >
        <div className="ncl-brand-lockup">
          <div className="ncl-brand-stage">
            <svg className="ncl-brand-compass" viewBox="0 0 160 160" fill="none" aria-hidden="true">
              <circle cx="80" cy="80" r="59" stroke="currentColor" strokeOpacity=".4" strokeWidth=".8" />
              <path d="M80 21v7M139 80h-7M80 139v-7M21 80h7" stroke="currentColor" strokeWidth="1.3" />
              <text x="80" y="15" fill="currentColor" fontSize="10" fontWeight="600" textAnchor="middle">N</text>
              <g className="ncl-brand-needle">
                <path d="M80 35 90 80 80 87 70 80Z" fill="currentColor" />
                <path d="M80 125 70 80 80 73 90 80Z" stroke="currentColor" strokeOpacity=".75" />
                <circle cx="80" cy="80" r="3" fill="#14212a" stroke="currentColor" />
              </g>
            </svg>
            <img
              className="ncl-brand-emblem"
              src={COMPASS_EMBLEM}
              width={512}
              height={512}
              alt=""
              decoding="sync"
            />
          </div>
          <span className="ncl-brand-rule" aria-hidden="true" />
          <div className="ncl-brand-name">
            <img
              className="ncl-brand-wordmark"
              src={COMPASS_WORDMARK}
              width={420}
              height={170}
              alt="Norte Concursos"
              decoding="sync"
            />
            <p className="ncl-brand-motto">Direção. Disciplina. Conquista.</p>
          </div>
        </div>
        <span className="ncl-brand-status">{status}</span>
        <div className="ncl-brand-credit">
          Desenvolvido por <b>Franc D’nis</b> · Feijó · Acre
        </div>
      </div>
    );
  }
  return (
    <div
      className={className ? `ncl ${className}` : "ncl"}
      id={id}
      data-intro={intro || undefined}
      role="status"
      aria-label={label ?? status}
      aria-busy="true"
    >
      <div className="ncl-topo" aria-hidden="true" />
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
