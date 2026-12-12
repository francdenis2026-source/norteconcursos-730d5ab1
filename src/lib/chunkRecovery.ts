/** Runs before hydration: a missing entry or lazy chunk can precede React's boundary. */
export const CHUNK_RECOVERY_SCRIPT = `(function(){
  var pattern=/failed to fetch dynamically imported module|loading chunk|importing a module script failed|failed to load module script/i;
  function recover(value){
    if(!pattern.test(String(value&&value.message||value||''))||!navigator.onLine)return;
    try{
      var key='norte-stale-chunk-recovery',now=Date.now();
      if(sessionStorage.getItem(key))return;
      sessionStorage.setItem(key,String(now));
      var url=new URL(location.href);
      url.searchParams.set('_nc_reload',String(now));
      location.replace(url.href);
    }catch(e){ /* The visible error boundary remains available when storage is blocked. */ }
  }
  // Pré-carregamento ao passar o cursor/dedo num menu NÃO recarrega a página:
  // se o pedaço da versão antiga falhar, a navegação de verdade tenta de novo
  // e só então a recuperação abaixo age (uma vez por sessão).
  window.addEventListener('vite:preloadError',function(event){event.preventDefault();});
  window.addEventListener('unhandledrejection',function(event){recover(event.reason);});
  window.addEventListener('error',function(event){
    var t=event.target;
    // Failed <script type=module>/<link rel=modulepreload> loads fire a plain Event on the element (no message, no bubbling): capture them.
    if(t&&t!==window&&(t.tagName==='SCRIPT'&&t.type==='module'||t.tagName==='LINK'&&/modulepreload/.test(t.rel||''))){recover('failed to load module script');return;}
    recover(event.error||event.message);
  },true);
})();`;