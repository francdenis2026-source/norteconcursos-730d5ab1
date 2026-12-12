/* Simuladores e prática (hub .lbh) profissional e preenchendo a janela:
   disciplinas destacadas com a cor do bloco (Básicos dourado, Jurídicos
   violeta, Específicos esmeralda — mesmo sistema da barra lateral), grade de
   assuntos responsiva sem corte à direita e cartões distribuídos pela altura
   disponível, sem o vão vazio embaixo. Não muda dados, contagens, busca,
   navegação nem a prática; nas áreas sem esse hub, não faz nada.

   As camadas de CSS do HTML embutido usam seletores com dezenas de
   :not(#_) para vencer umas às outras; esta camada final usa o mesmo
   recurso (gerado, não digitado) para realmente prevalecer. */
(function () {
  if (window.__nvLabs) return;
  window.__nvLabs = 1;

  var P = "html" + ":not(#_)".repeat(150) + " body main ";
  var PD = "html.dark" + ":not(#_)".repeat(150) + " body main ";

  var R = [
    /* estrutura: ocupa largura e altura úteis, sem corte horizontal */
    P + ".lbh{display:flex!important;flex-direction:column!important;gap:10px!important;width:100%!important;max-width:100%!important;min-width:0!important;min-height:0!important;box-sizing:border-box!important}",
    P + ".lbh *{box-sizing:border-box!important}",
    "@media(min-width:961px){" +
      P + ":has(.lbh){display:flex!important;flex-direction:column!important;overflow:hidden!important}" +
      P + ":has(.lbh)>.lbh{flex:1 1 0%!important;min-height:0!important}" +
      P + ".lbh-body{flex:1 1 auto!important;min-height:0!important}" +
      "}",
    P + ".lbh-body{display:grid!important;grid-template-columns:228px minmax(0,1fr)!important;gap:12px!important;align-items:stretch!important;width:100%!important;min-width:0!important}",
    P + ".lbh-scroll{display:flex!important;flex-direction:column!important;min-width:0!important;min-height:0!important;overflow-y:auto!important;overflow-x:hidden!important;padding-right:2px!important;scrollbar-width:thin}",

    /* topo: título, busca e tipo sem corte */
    P + ".lbh-h{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px 14px!important;margin:0!important;padding:10px 14px!important;border:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface)!important;min-width:0!important}",
    P + ".lbh-t{flex:1 1 240px!important;min-width:0!important}",
    P + ".lbh-h h2{margin:0!important;font-size:18px!important;line-height:1.2!important;font-weight:800!important;color:var(--pro-text)!important}",
    P + ".lbh-h p{margin:2px 0 0!important;font-size:12.5px!important;line-height:1.35!important;color:var(--pro-muted)!important}",
    P + ".lbh-h p b{color:#B8860B!important}",
    PD + ".lbh-h p b{color:#E5B85E!important}",
    P + ".lbh-s{flex:1 1 220px!important;min-width:0!important;max-width:440px!important;display:block!important}",
    P + ".lbh-s input{width:100%!important;height:36px!important;padding:0 12px!important;border-radius:10px!important;border:1px solid var(--pro-line)!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font-size:13.5px!important}",
    P + ".lbh-s input:focus{outline:2px solid #E5B85E!important;outline-offset:1px!important;border-color:#E5B85E!important}",
    P + ".lbh-ty{flex:none!important;display:flex!important;gap:2px!important;padding:3px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface-2)!important;overflow:visible!important}",
    P + ".lbh-ty .lbh-c{min-height:28px!important;padding:0 13px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:var(--pro-text)!important;font-size:12.5px!important;font-weight:700!important;cursor:pointer!important}",
    P + ".lbh-ty .lbh-c:hover{background:var(--pro-surface)!important}",
    P + ".lbh-ty .lbh-c.on{background:#E5B85E!important;color:#241A02!important}",
    P + ".lbh-ty .lbh-c:focus-visible{outline:2px solid #E5B85E!important;outline-offset:1px!important}",

    /* cores por bloco (mesmas da barra lateral) */
    P + ".lbh [data-bloco]{--blk:#E5B85E;--blk-tx:#8A6408;--blk-soft:rgba(229,184,94,.14);--blk-line:rgba(184,134,11,.5)}",
    P + '.lbh [data-bloco="juridicos"]{--blk:#9AA8F5;--blk-tx:#4653B8;--blk-soft:rgba(154,168,245,.15);--blk-line:rgba(101,116,214,.5)}',
    P + '.lbh [data-bloco="especificos"]{--blk:#4CC38A;--blk-tx:#177245;--blk-soft:rgba(76,195,138,.13);--blk-line:rgba(35,150,92,.5)}',
    PD + ".lbh [data-bloco]{--blk-tx:#E5B85E;--blk-soft:rgba(229,184,94,.12);--blk-line:rgba(229,184,94,.45)}",
    PD + '.lbh [data-bloco="juridicos"]{--blk-tx:#B9C2FA;--blk-soft:rgba(154,168,245,.13);--blk-line:rgba(154,168,245,.45)}',
    PD + '.lbh [data-bloco="especificos"]{--blk-tx:#7BD8AB;--blk-soft:rgba(76,195,138,.11);--blk-line:rgba(76,195,138,.45)}',

    /* lista de disciplinas: preenche a altura, cada uma destacada */
    P + ".lbh-rail{display:flex!important;flex-direction:column!important;gap:4px!important;min-height:0!important;height:100%!important;overflow-y:auto!important;overflow-x:hidden!important;padding:8px!important;border:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface)!important;scrollbar-width:thin}",
    P + ".lbh-blk-t{display:flex!important;align-items:center!important;gap:7px!important;flex:none!important;padding:7px 6px 3px!important;color:var(--blk-tx)!important;font-size:10.5px!important;font-weight:800!important;letter-spacing:.07em!important;text-transform:uppercase!important}",
    P + ".lbh-blk-t::before{content:''!important;width:8px!important;height:8px!important;flex:none!important;border-radius:2px!important;background:var(--blk)!important}",
    P + ".lbh-rail .lbh-c{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;flex:1 1 0!important;width:100%!important;min-height:34px!important;padding:6px 9px 6px 11px!important;border:1px solid transparent!important;border-left:4px solid var(--blk,#C9A44C)!important;border-radius:9px!important;background:var(--blk-soft,transparent)!important;color:var(--pro-text)!important;text-align:left!important;font-size:13px!important;font-weight:650!important;line-height:1.25!important;cursor:pointer!important;transition:background .15s ease,border-color .15s ease,transform .15s ease!important}",
    P + ".lbh-rail .lbh-c span{min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}",
    P + ".lbh-rail .lbh-c small{flex:none!important;min-width:28px!important;text-align:center!important;padding:2px 7px!important;border:1px solid var(--blk-line,var(--pro-line))!important;border-radius:999px!important;background:var(--pro-surface)!important;color:var(--blk-tx,var(--pro-muted))!important;font-size:11px!important;font-weight:800!important;font-variant-numeric:tabular-nums!important}",
    P + ".lbh-rail .lbh-c:hover{border-color:var(--blk-line,var(--pro-line))!important;transform:translateX(1px)!important}",
    P + ".lbh-rail .lbh-c.on{background:linear-gradient(90deg,var(--blk-soft),transparent 85%)!important;border-color:var(--blk,#C9A44C)!important;color:var(--pro-text)!important;font-weight:800!important;box-shadow:inset 3px 0 0 var(--blk,#C9A44C),0 4px 12px rgba(0,0,0,.18)!important}",
    P + ".lbh-rail .lbh-c.on small{background:var(--blk,#C9A44C)!important;border-color:var(--blk,#C9A44C)!important;color:#1D1602!important}",
    P + ".lbh-rail .lbh-c:focus-visible{outline:2px solid var(--blk,#C9A44C)!important;outline-offset:1px!important}",

    /* cabeçalho da disciplina: faixa destacada na cor do bloco */
    P + ".lbh-g{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px 9px!important;flex:none!important;margin:0 0 8px!important;padding:9px 12px!important;border:1px solid var(--blk-line,var(--pro-line))!important;border-left:5px solid var(--blk,#C9A44C)!important;border-radius:12px!important;background:linear-gradient(90deg,var(--blk-soft,transparent),transparent 70%)!important;font-size:15px!important;font-weight:800!important;line-height:1.25!important;color:var(--pro-text)!important;text-align:left!important}",
    P + ".lbh-g:not(:first-child){margin-top:14px!important}",
    P + ".lbh-g span{padding:2px 9px!important;border:1px solid var(--blk-line,var(--pro-line))!important;border-radius:999px!important;background:var(--pro-surface)!important;color:var(--blk-tx,var(--pro-muted))!important;font-size:11.5px!important;font-weight:800!important;font-variant-numeric:tabular-nums!important;white-space:nowrap!important}",

    /* grade de assuntos: largura toda, altura distribuída, sem corte */
    P + ".lbh-l{display:grid!important;flex:1 0 auto!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))!important;grid-auto-rows:minmax(58px,1fr)!important;align-content:stretch!important;gap:8px!important;min-width:0!important}",
    P + ".lbh-i{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center!important;align-content:center!important;gap:3px 10px!important;min-width:0!important;min-height:58px!important;height:100%!important;padding:10px 12px!important;border:1px solid var(--pro-line)!important;border-left:5px solid var(--blk,var(--c,#C9A44C))!important;border-radius:12px!important;background:var(--pro-surface-2)!important;background:linear-gradient(120deg,var(--blk-soft,transparent),transparent 65%),var(--pro-surface-2)!important;color:var(--pro-text)!important;text-align:left!important;cursor:pointer!important;transition:border-color .15s ease,transform .15s ease,box-shadow .15s ease!important}",
    P + ".lbh-i:hover{border-color:var(--blk,var(--c,#C9A44C))!important;transform:translateY(-1px)!important;box-shadow:0 6px 16px rgba(0,0,0,.16)!important}",
    P + ".lbh-i:focus-visible{outline:2px solid var(--blk,var(--c,#C9A44C))!important;outline-offset:1px!important}",
    P + ".lbh-i b{display:block!important;min-width:0!important;font-size:14px!important;line-height:1.3!important;font-weight:750!important;overflow-wrap:break-word!important}",
    P + ".lbh-i span{display:block!important;min-width:0!important;font-size:12px!important;line-height:1.35!important;color:var(--pro-muted)!important;overflow-wrap:break-word!important}",
    P + ".lbh-i i{font-style:normal!important;font-weight:800!important;color:var(--blk-tx,var(--pro-text))!important}",
    P + ".lbh-i svg{grid-row:1/3!important;grid-column:2!important;flex:none!important;color:var(--blk-tx,var(--c,#C9A44C))!important}",
    P + ".lbh-e{flex:none!important;margin:0!important;padding:18px 14px!important;border:1px dashed var(--pro-line)!important;border-radius:12px!important;color:var(--pro-muted)!important;font-size:13.5px!important;line-height:1.5!important}",

    /* celular/tablet: lista vira faixa rolável, grade 1-2 colunas, sem corte */
    "@media(max-width:960px){" +
      P + ".lbh-body{grid-template-columns:minmax(0,1fr)!important;gap:8px!important}" +
      P + ".lbh-rail{flex-direction:row!important;align-items:center!important;height:auto!important;overflow-x:auto!important;overflow-y:hidden!important;padding:6px!important;scrollbar-width:none!important}" +
      P + ".lbh-blk-t{padding:0 2px 0 8px!important;white-space:nowrap!important}" +
      P + ".lbh-rail .lbh-c{flex:none!important;width:auto!important;min-height:36px!important;border:1px solid var(--blk-line,var(--pro-line))!important;border-left:4px solid var(--blk,#C9A44C)!important;border-radius:999px!important;padding:5px 8px 5px 11px!important}" +
      P + ".lbh-rail .lbh-c span{max-width:180px!important}" +
      P + ".lbh-s{max-width:none!important;flex-basis:100%!important}" +
      P + ".lbh-l{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))!important;grid-auto-rows:minmax(56px,auto)!important}" +
      P + ".lbh-i{height:auto!important}" +
      "}",
    "@media(max-width:560px){" +
      P + ".lbh-l{grid-template-columns:minmax(0,1fr)!important}" +
      P + ".lbh-h{padding:9px 11px!important}" +
      P + ".lbh-ty{flex:1 1 100%!important;justify-content:space-between!important}" +
      P + ".lbh-ty .lbh-c{flex:1 1 0!important;padding:0 6px!important}" +
      "}",
    "@media(prefers-reduced-motion:reduce){" +
      P + ".lbh-rail .lbh-c," + P + ".lbh-i{transition:none!important}" +
      P + ".lbh-rail .lbh-c:hover," + P + ".lbh-i:hover{transform:none!important}" +
      "}",
  ];

  /* disciplina -> bloco (mesmo BLOCOS do HTML embutido) */
  var BLOCO = {
    port: "basicos", rl: "basicos", info: "basicos", acre: "basicos",
    const: "juridicos", dadm: "juridicos", penal: "juridicos", leginst: "juridicos",
    contabilidade: "especificos", estatistica: "especificos", arquivologia: "especificos",
    ti: "especificos", analise: "especificos", adm: "especificos",
  };
  var NOME_BLOCO = {
    "língua portuguesa": "basicos", "raciocínio lógico": "basicos",
    "noções de informática": "basicos", "realidade do acre": "basicos",
    "direito constitucional": "juridicos", "direito administrativo": "juridicos",
    "direito penal e processual penal": "juridicos", "legislação institucional": "juridicos",
    "contabilidade geral e análise financeira": "especificos", "estatística": "especificos",
    "arquivologia": "especificos", "ti e segurança da informação": "especificos",
    "análise de dados e informações": "especificos", "noções de administração": "especificos",
  };
  var TITULO = {
    basicos: "Conhecimentos Básicos",
    juridicos: "Conhecimentos Jurídicos",
    especificos: "Conhecimentos Específicos",
  };

  function ensureStyle() {
    if (document.getElementById("nv-labs-css")) return;
    var st = document.createElement("style");
    st.id = "nv-labs-css";
    st.textContent = R.join("\n");
    /* no fim do body, depois das camadas do HTML embutido */
    (document.body || document.head || document.documentElement).appendChild(st);
  }

  function blocoDoTexto(txt) {
    var t = (txt || "").toLowerCase();
    for (var nome in NOME_BLOCO) {
      if (t.indexOf(nome) >= 0) return NOME_BLOCO[nome];
    }
    return null;
  }

  function enhanceRail(rail) {
    if (!rail || rail.dataset.nvLabs) return;
    rail.dataset.nvLabs = "1";
    var visto = {};
    [].forEach.call(rail.querySelectorAll(".lbh-c[data-g='d']"), function (btn) {
      var bloco = BLOCO[btn.dataset.v];
      if (!bloco) return; /* "Todas" fica no dourado padrão */
      btn.setAttribute("data-bloco", bloco);
      if (!visto[bloco]) {
        visto[bloco] = 1;
        var lab = document.createElement("div");
        lab.className = "lbh-blk-t";
        lab.setAttribute("data-bloco", bloco);
        lab.setAttribute("aria-hidden", "true");
        lab.textContent = TITULO[bloco];
        rail.insertBefore(lab, btn);
      }
    });
  }

  function enhanceGrid(grid) {
    if (!grid) return;
    [].forEach.call(grid.querySelectorAll(".lbh-g"), function (h) {
      if (h.dataset.nvLabs) return;
      h.dataset.nvLabs = "1";
      var list = h.nextElementSibling;
      var bloco = blocoDoTexto(h.textContent);
      if (bloco) {
        h.setAttribute("data-bloco", bloco);
        if (list) list.setAttribute("data-bloco", bloco);
      }
      if (!list) return;
      var cards = list.querySelectorAll(".lbh-i");
      var totalQ = 0;
      [].forEach.call(cards, function (card) {
        var b = bloco || blocoDoTexto(card.textContent);
        if (b) card.setAttribute("data-bloco", b);
        var m = /(\d+)\s+quest/.exec(card.textContent || "");
        if (m) totalQ += +m[1];
      });
      /* resumo com propósito no cabeçalho: áreas já vêm no selo original */
      if (totalQ > 0 && !h.querySelector(".lbh-sum")) {
        var sum = document.createElement("span");
        sum.className = "lbh-sum";
        sum.textContent = totalQ + " questões";
        h.appendChild(sum);
      }
    });
    /* cartões de busca sem cabeçalho de disciplina também ganham a cor */
    [].forEach.call(grid.querySelectorAll(".lbh-i:not([data-bloco])"), function (card) {
      var b = blocoDoTexto(card.textContent);
      if (b) card.setAttribute("data-bloco", b);
    });
  }

  var busy = false;
  function enhance() {
    if (busy) return;
    var hub = document.querySelector(".lbh");
    if (!hub) return;
    busy = true;
    try {
      ensureStyle();
      enhanceRail(hub.querySelector(".lbh-rail"));
      enhanceGrid(document.getElementById("lbhGrid"));
    } finally {
      busy = false;
    }
  }

  function init() {
    ensureStyle();
    enhance();
    if (window.MutationObserver && document.body) {
      /* labsDraw() redesenha a grade ao trocar disciplina/tipo/buscar e a
         área inteira é remontada ao navegar: reagrupa quando isso acontece.
         O próprio realce dispara o observador, mas enhance() não muda nada
         quando já está tudo marcado, então não há loop. */
      var queued = false;
      new MutationObserver(function () {
        if (queued) return;
        queued = true;
        setTimeout(function () {
          queued = false;
          enhance();
        }, 0);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
