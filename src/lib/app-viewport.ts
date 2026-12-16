/* Altura real da tela para o "app shell" no celular.
   Em Safari/PWA a unidade vh inclui a barra do navegador e muda quando ela some ou volta, o que faz
   a tela se redimensionar ao abrir. Aqui a altura visível é medida uma vez, antes da primeira pintura,
   e só é refeita em rotação ou quando o teclado abre (visualViewport). */
export const APP_VIEWPORT_SCRIPT = `(function(){try{
var d=document.documentElement,w=window,last=0,raf=0;
function h(){var v=w.visualViewport;return Math.round(v&&v.height&&Math.abs(v.scale-1)<0.02?v.height:w.innerHeight)}
function typing(){var a=d.ownerDocument.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='checkbox'&&a.type!=='radio'&&a.type!=='range')}
function set(){raf=0;if(last&&typing())return;var v=w.visualViewport;var zoom=!!(v&&v.scale>1.02);if(zoom){d.setAttribute('data-app-zoom','1');return}d.removeAttribute('data-app-zoom');var n=h();if(n&&Math.abs(n-last)>=1){last=n;d.style.setProperty('--app-h',n+'px')}}
function queue(){if(!raf)raf=w.requestAnimationFrame(set)}
set();d.setAttribute('data-app-viewport','1');
try{if(w.matchMedia('(display-mode: standalone)').matches||w.navigator.standalone)d.setAttribute('data-standalone','1')}catch(e){}
w.addEventListener('resize',queue,{passive:true});
w.addEventListener('orientationchange',function(){setTimeout(set,250)},{passive:true});
w.addEventListener('pageshow',queue,{passive:true});
w.addEventListener('focusout',function(){setTimeout(set,350)},{passive:true});
if(w.visualViewport)w.visualViewport.addEventListener('resize',queue,{passive:true});
}catch(e){}})();`;
