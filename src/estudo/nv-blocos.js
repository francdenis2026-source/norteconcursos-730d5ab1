/* Barra lateral do Estudo PC-AC por blocos: Conhecimentos Básicos em dourado,
   Jurídicos em violeta, Específicos em esmeralda e Treino neutro. Agrupa os
   itens que side() renderiza em #nav dentro de cartões por bloco, com selo
   "N disc. · média%" e disciplinas em destaque. Não muda dados, navegação
   nem percentuais; nas áreas sem essa barra, não faz nada. */
(function () {
  if (window.__nvBlocos) return;
  window.__nvBlocos = 1;

  var CSS = [
    "#nav{padding:6px 10px 16px!important}",
    "#nav>.nv:first-child{margin:0 0 12px;padding:9px 10px!important;border:1px solid rgba(229,184,94,.4)!important;border-radius:10px!important;background:rgba(229,184,94,.1)!important;color:#F3E3B8!important;font-weight:700}",
    "#nav>.nv:first-child:hover{background:rgba(229,184,94,.18)!important;color:#fff!important}",
    "#nav>.nv:first-child.on{background:rgba(229,184,94,.22)!important;color:#fff!important;box-shadow:inset 3px 0 0 #E5B85E}",
    "#nav>.nv:first-child.on::before{display:none}",
    "#nav .nv-blk{--blk:#E5B85E;--blk-soft:rgba(229,184,94,.1);--blk-line:rgba(229,184,94,.45);margin:0 0 12px;padding:9px 8px 8px 10px;border:1px solid var(--blk-line);border-left:4px solid var(--blk);border-radius:12px;background:linear-gradient(180deg,var(--blk-soft),rgba(255,255,255,.02) 58%);box-shadow:0 6px 16px rgba(0,0,0,.18)}",
    '#nav .nv-blk[data-bloco="juridicos"]{--blk:#9AA8F5;--blk-soft:rgba(154,168,245,.11);--blk-line:rgba(154,168,245,.45)}',
    '#nav .nv-blk[data-bloco="especificos"]{--blk:#4CC38A;--blk-soft:rgba(76,195,138,.1);--blk-line:rgba(76,195,138,.45)}',
    '#nav .nv-blk[data-bloco="treino"]{--blk:#A9B6C6;--blk-soft:rgba(169,182,198,.08);--blk-line:rgba(169,182,198,.32)}',
    "#nav .nv-blk .nv-sec{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;padding:1px 2px 8px!important;color:var(--blk)!important;font-size:10.5px!important;font-weight:800;letter-spacing:.07em;text-transform:uppercase}",
    "#nav .nv-sec-t{display:flex;align-items:center;gap:7px;min-width:0}",
    '#nav .nv-sec-t::before{content:"";width:8px;height:8px;flex:none;border-radius:2px;background:var(--blk);box-shadow:0 0 0 3px var(--blk-soft)}',
    "#nav .nv-sec-m{margin-left:auto;flex:none;padding:2px 7px;border:1px solid var(--blk-line);border-radius:999px;background:rgba(0,0,0,.25);color:#E6EDF7;font-size:10px;font-weight:700;letter-spacing:.01em;text-transform:none;font-variant-numeric:tabular-nums}",
    "#nav .nv-blk .nv{display:flex;width:100%;align-items:center;gap:8px;margin:0 0 5px;padding:7px 8px 11px!important;min-height:36px!important;border:1px solid rgba(255,255,255,.07)!important;border-radius:9px!important;background:rgba(255,255,255,.035)!important;color:#E9EEF6!important;font-size:13px!important;font-weight:600;line-height:1.25;text-align:left;position:relative;cursor:pointer;transition:background .15s ease,border-color .15s ease,transform .15s ease}",
    "#nav .nv-blk .nv:last-child{margin-bottom:0}",
    "#nav .nv-blk .nv:hover{background:var(--blk-soft)!important;border-color:var(--blk-line)!important;color:#fff!important;transform:translateX(1px)}",
    "#nav .nv-blk .nv.on{background:linear-gradient(90deg,var(--blk-soft),rgba(255,255,255,.06))!important;border-color:var(--blk)!important;color:#fff!important;font-weight:800;box-shadow:inset 3px 0 0 var(--blk),0 4px 12px rgba(0,0,0,.22)}",
    "#nav .nv-blk .nv.on::before{display:none}",
    "#nav .nv-blk .nv:focus-visible{outline:2px solid var(--blk)!important;outline-offset:1px}",
    "#nav .nv-blk .nv .tx{flex:1;min-width:0;white-space:normal!important;line-height:1.25!important;display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}",
    "#nav .nv-blk .nv .dot{width:9px;height:9px;flex:none;box-sizing:border-box;border:2px solid var(--blk);border-radius:50%;background:transparent!important}",
    "#nav .nv-blk .nv .dot.p{background:var(--blk)!important;box-shadow:0 0 0 3px var(--blk-soft)}",
    "#nav .nv-blk .nv .pc{flex:none;min-width:38px;text-align:center;padding:2px 6px;border:1px solid var(--blk-line);border-radius:999px;background:rgba(0,0,0,.28);color:var(--blk)!important;font-size:11px!important;font-weight:800;font-variant-numeric:tabular-nums}",
    "#nav .nv-blk .nv .nvbar{position:absolute;left:25px;right:8px;bottom:4px;height:4px;border-radius:999px;background:rgba(255,255,255,.14)!important;overflow:hidden}",
    "#nav .nv-blk .nv .nvbar i{display:block;height:100%;border-radius:999px;background:var(--blk)!important}",
    "#nav .nv-blk .nv-tool{padding:7px 8px!important}",
    "#nav .nv-blk .nv-tool .ic{width:17px;height:17px;flex:none;color:var(--blk);opacity:1}",
    "#nav .nv-blk .nv.is-soon{opacity:.62;cursor:default}",
    "#nav .nv-blk .nv.is-soon .pc{min-width:0;font-size:10px!important}",
    "@media (max-width:1280px){#nav .nv-blk .nv{min-height:40px!important;font-size:13.5px!important}}",
    "@media (prefers-reduced-motion:reduce){#nav .nv-blk .nv{transition:none}#nav .nv-blk .nv:hover{transform:none}}",
  ].join("\n");

  var MAP = {
    "conhecimentos básicos": "basicos",
    "conhecimentos jurídicos": "juridicos",
    "conhecimentos específicos": "especificos",
    treino: "treino",
  };

  function ensureStyle() {
    if (document.getElementById("nv-blocos-css")) return;
    var st = document.createElement("style");
    st.id = "nv-blocos-css";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function pctOf(btn) {
    var pc = btn.querySelector ? btn.querySelector(".pc") : null;
    var m = pc ? /(\d+)%/.exec(pc.textContent || "") : null;
    return m ? +m[1] : null;
  }

  function wrap() {
    var nav = document.getElementById("nav");
    if (!nav || nav.querySelector(".nv-blk")) return;
    var secs = [].filter.call(nav.children, function (el) {
      return el.classList && el.classList.contains("nv-sec");
    });
    if (!secs.length) return;
    secs.forEach(function (sec) {
      var title = (sec.textContent || "").trim();
      var id = MAP[title.toLowerCase()];
      if (!id) return;
      var items = [];
      var n = sec.nextElementSibling;
      while (n && !(n.classList && n.classList.contains("nv-sec"))) {
        items.push(n);
        n = n.nextElementSibling;
      }
      var box = document.createElement("section");
      box.className = "nv-blk";
      box.setAttribute("data-bloco", id);
      box.setAttribute("aria-label", title);
      nav.insertBefore(box, sec);
      box.appendChild(sec);

      sec.textContent = "";
      var t = document.createElement("span");
      t.className = "nv-sec-t";
      t.textContent = title;
      sec.appendChild(t);
      var meta = document.createElement("span");
      meta.className = "nv-sec-m";
      if (id === "treino") {
        meta.textContent = items.length + " atalhos";
        items.forEach(function (b) {
          if (b.classList) b.classList.add("nv-tool");
        });
      } else {
        var ps = items
          .map(pctOf)
          .filter(function (x) {
            return x !== null;
          });
        var media = ps.length
          ? Math.round(
              ps.reduce(function (a, b) {
                return a + b;
              }, 0) / ps.length,
            )
          : 0;
        meta.textContent = items.length + " disc. · média " + media + "%";
        items.forEach(function (b) {
          if (!b.classList) return;
          b.classList.add("nv-disc");
          var p = pctOf(b);
          if (p !== null && p > 0) b.classList.add("has-p");
          if (b.disabled) b.classList.add("is-soon");
        });
      }
      sec.appendChild(meta);
      items.forEach(function (b) {
        box.appendChild(b);
      });
    });
  }

  function init() {
    ensureStyle();
    wrap();
    var nav = document.getElementById("nav");
    if (nav && window.MutationObserver) {
      /* side() redesenha #nav a cada navegação: reagrupa quando isso acontece.
         O próprio agrupamento dispara o observador, mas wrap() sai na hora
         se os blocos já estiverem agrupados. */
      new MutationObserver(function () {
        wrap();
      }).observe(nav, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
