/* Citações de lei clicáveis/apontáveis: mostra o que a lei traz (hipóteses, prazos, penas). Dados em window.__LEIS__. */
(function () {
  var D = window.__LEIS__ || {};
  if (!Object.keys(D).length) return;
  var RX = /(Decreto-Lei|Lei Complementar|LC|Lei)(?:\s+(?:n[ºo.°]+\s*)?)(\d{1,3}(?:\.\d{3})+|\d+)(?:\s*\/\s*(\d{2,4}))?/g;
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|SELECT|OPTION|INPUT|BUTTON|A|SUMMARY|SVG|CODE|NOSCRIPT)$/;
  function key(t, n) { var ty = t === 'Decreto-Lei' ? 'DL' : (t === 'LC' || t === 'Lei Complementar') ? 'LC' : 'L'; return ty + ':' + n.replace(/\./g, ''); }
  var css = document.createElement('style');
  css.textContent =
    '.lref{cursor:help;text-decoration:underline dotted;text-decoration-color:#b7791f;text-underline-offset:3px;text-decoration-thickness:1.5px}' +
    '.lref::after{content:"i";display:inline-grid;place-items:center;width:.95em;height:.95em;margin-left:.25em;border-radius:50%;background:#b7791f;color:#fff;font:700 .68em/1 system-ui,sans-serif;vertical-align:.12em}' +
    '.lref:hover,.lref:focus-visible,.lref.on{background:rgba(183,121,31,.14);outline:none;border-radius:3px}' +
    '#lref-pop{position:fixed;z-index:99999;width:min(460px,calc(100vw - 20px));max-height:min(72vh,560px);overflow:auto;background:#fff;color:#1c2433;border:1px solid #d9c28f;border-top:3px solid #b7791f;border-radius:12px;box-shadow:0 18px 44px rgba(10,20,40,.28);font:13px/1.45 system-ui,sans-serif;padding:0;display:none}' +
    '#lref-pop.show{display:block}' +
    '#lref-pop .lh{padding:12px 14px 8px;position:sticky;top:0;background:inherit;border-bottom:1px solid rgba(120,130,150,.25)}' +
    '#lref-pop .lh b{display:block;font-size:14px;line-height:1.3}#lref-pop .lh span{display:block;opacity:.75;margin-top:2px;font-size:12px}' +
    '#lref-pop .ls{padding:8px 14px 2px}#lref-pop h4{margin:6px 0 4px;font:700 11px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#8a5a12}' +
    '#lref-pop .li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;padding:5px 0;border-top:1px dashed rgba(120,130,150,.28)}#lref-pop .li:first-of-type{border-top:0}' +
    '#lref-pop .li i{font-style:normal;font-weight:700;color:#8a5a12;font-size:12px}' +
    '#lref-pop .lf{padding:8px 14px 12px;font-size:11.5px;opacity:.85;display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:space-between}' +
    '#lref-pop .lf a{color:#8a5a12;font-weight:700}' +
    'html.dark #lref-pop{background:#111f36;color:#e8eefb;border-color:#4a3d1f;border-top-color:#d9a441}html.dark #lref-pop h4,html.dark #lref-pop .li i,html.dark #lref-pop .lf a{color:#e5b85e}' +
    'html.dark .lref{text-decoration-color:#e5b85e}html.dark .lref::after{background:#e5b85e;color:#111f36}html.dark .lref:hover,html.dark .lref.on{background:rgba(229,184,94,.16)}' +
    '@media(max-width:520px){#lref-pop .li{grid-template-columns:52px minmax(0,1fr)}}';
  document.head.appendChild(css);

  var pop = document.createElement('div'); pop.id = 'lref-pop'; pop.setAttribute('role', 'dialog'); pop.tabIndex = -1;
  document.body.appendChild(pop);
  var cur = null, tOpen = 0, tClose = 0;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function render(k) {
    var L = D[k]; pop.textContent = '';
    var h = el('div', 'lh'); h.appendChild(el('b', '', L.nome)); h.appendChild(el('span', '', L.ementa)); pop.appendChild(h);
    L.secoes.forEach(function (s) {
      var w = el('div', 'ls'); w.appendChild(el('h4', '', s.titulo));
      s.itens.forEach(function (it) { var r = el('div', 'li'); r.appendChild(el('i', '', it[0])); r.appendChild(el('span', '', it[1])); w.appendChild(r); });
      pop.appendChild(w);
    });
    var f = el('div', 'lf'); f.appendChild(el('span', '', 'Resumo do texto oficial, conferido em ' + L.conferido + '. Não substitui a leitura da lei.'));
    var a = el('a', '', 'Abrir texto oficial ↗'); a.href = L.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; f.appendChild(a); pop.appendChild(f);
  }
  function place(t) {
    var r = t.getBoundingClientRect(), vw = innerWidth, vh = innerHeight, pw = pop.offsetWidth;
    var below = vh - r.bottom - 16, above = r.top - 16;
    pop.style.maxHeight = '';
    var ph = Math.min(pop.scrollHeight + 4, 560), useBelow = below >= Math.min(ph, 300) || below >= above;
    var room = useBelow ? below : above; pop.style.maxHeight = Math.max(160, Math.min(560, room)) + 'px';
    ph = pop.offsetHeight;
    var x = Math.max(10, Math.min(r.left, vw - pw - 10)), y = useBelow ? r.bottom + 8 : Math.max(10, r.top - ph - 8);
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
  }
  function open(t) {
    clearTimeout(tClose); if (cur) cur.classList.remove('on');
    cur = t; t.classList.add('on'); render(t.getAttribute('data-k')); pop.classList.add('show'); pop.scrollTop = 0; place(t);
  }
  function close() { clearTimeout(tOpen); if (cur) cur.classList.remove('on'); cur = null; pop.classList.remove('show'); }
  function later(fn, ms) { return setTimeout(fn, ms); }

  document.addEventListener('mouseover', function (e) {
    var t = e.target.closest && e.target.closest('.lref');
    if (t) { clearTimeout(tClose); clearTimeout(tOpen); if (t !== cur) tOpen = later(function () { open(t); }, 140); }
    else if (e.target.closest && e.target.closest('#lref-pop')) clearTimeout(tClose);
  });
  document.addEventListener('mouseout', function (e) {
    var from = e.target.closest && (e.target.closest('.lref') || e.target.closest('#lref-pop'));
    if (!from) return; var to = e.relatedTarget;
    if (to && to.closest && (to.closest('.lref') || to.closest('#lref-pop'))) return;
    clearTimeout(tOpen); tClose = later(close, 260);
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.lref');
    if (t) { e.preventDefault(); e.stopPropagation(); if (t === cur && pop.classList.contains('show')) close(); else open(t); return; }
    if (!(e.target.closest && e.target.closest('#lref-pop'))) close();
  }, true);
  document.addEventListener('focusin', function (e) { var t = e.target.closest && e.target.closest('.lref'); if (t) open(t); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('lref')) { e.preventDefault(); open(e.target); }
  });
  addEventListener('scroll', function () { if (cur) place(cur); }, true);
  addEventListener('resize', close);

  function wrap(node) {
    var txt = node.nodeValue; RX.lastIndex = 0; var m, last = 0, frag = null;
    while ((m = RX.exec(txt))) {
      var k = key(m[1], m[2]); if (!D[k]) continue;
      if (!frag) frag = document.createDocumentFragment();
      if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      var s = el('span', 'lref', m[0]); s.setAttribute('data-k', k); s.tabIndex = 0; s.setAttribute('role', 'button');
      s.setAttribute('aria-label', m[0] + ': ver o que a lei traz'); frag.appendChild(s); last = m.index + m[0].length;
    }
    if (frag) { if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last))); node.parentNode.replaceChild(frag, node); }
  }
  function scan(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.length < 6) return NodeFilter.FILTER_REJECT;
        for (var p = n.parentNode; p && p !== document.body; p = p.parentNode) {
          if (p.nodeType === 1 && (SKIP.test(p.nodeName.toUpperCase()) || p.id === 'lref-pop' || (p.classList && p.classList.contains('lref')))) return NodeFilter.FILTER_REJECT;
        }
        RX.lastIndex = 0; return RX.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var list = [], n; while ((n = w.nextNode())) list.push(n); list.forEach(wrap);
  }
  var q = 0;
  function sched() { if (!q) q = requestAnimationFrame(function () { q = 0; try { scan(document.body); } catch (e) {} }); }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.id === 'lref-pop') continue; if (ms[i].addedNodes.length) { sched(); return; } }
  }).observe(document.body, { childList: true, subtree: true });
  sched();
})();
