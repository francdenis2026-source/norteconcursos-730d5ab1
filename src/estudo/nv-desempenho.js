/* Meu desempenho (.dsh) e Painel analítico (.an): painéis contidos, sem
   sobreposição, e rolagem destravada.

   Causa da sobreposição: uma camada posterior do HTML embutido redefiniu a
   classe .dc como grade de duas colunas largas (minmax(300px,1.1fr)
   minmax(280px,1fr)) para o cartão de conclusão do diagnóstico — e a mesma
   classe é usada pelos painéis do desempenho. Dentro de um painel de ~540px,
   a segunda coluna (disciplinas, gráfico, tabelas) vazava para cima do
   painel vizinho e as tabelas ficavam estreitas com vazio ao lado. Aqui os
   painéis .dc que NÃO são o cartão de diagnóstico (sem .dc-top) voltam a
   ser cartões de uma coluna só, contidos na grade.

   Rolagem: no desktop a página é travada (html/body overflow:hidden) e quem
   rola é o <main>; camadas legadas disputam altura/overflow do
   shell/content/main e a área longa ficava sem rolar. Esta camada fixa o
   contrato só quando .an/.dsh estão na tela: desktop rola o <main> (roda,
   teclado e toque), celular rola a página. Não muda dados, cálculos,
   ordenação, filtros, exportação nem as ações "estudar"/"Treinar"; nas
   áreas sem esses painéis, não faz nada.

   As camadas do HTML embutido usam seletores com dezenas de :not(#_) para
   vencer umas às outras; esta camada final usa o mesmo recurso (gerado). */
(function () {
  if (window.__nvDesempenho) return;
  window.__nvDesempenho = 1;

  var N = ":not(#_)".repeat(150);
  var P = "html" + N + " body main ";
  var PD = "html.dark" + N + " body main ";
  var B = "html" + N + " body";
  var BD = "html.dark" + N + " body";

  var R = [
    /* ---------- rolagem destravada (só com .an/.dsh na tela) ---------- */
    "@media(min-width:901px){" +
      B + ":has(main .an)," + B + ":has(main .dsh){height:100%!important;overflow:hidden!important}" +
      B + ":has(main .an) .shell," + B + ":has(main .dsh) .shell{height:100dvh!important;min-height:0!important}" +
      B + ":has(main .an) .content," + B + ":has(main .dsh) .content{display:flex!important;flex-direction:column!important;height:100%!important;min-height:0!important;overflow:hidden!important}" +
      P + ":has(.an)," + P + ":has(.dsh){display:block!important;flex:1 1 auto!important;height:auto!important;min-height:0!important;max-height:none!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior-y:contain!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;scrollbar-gutter:stable!important}" +
      "}",
    "@media(max-width:900px){" +
      "html" + N + ":has(body main .an),html" + N + ":has(body main .dsh)," +
      B + ":has(main .an)," + B + ":has(main .dsh){height:auto!important;overflow-y:auto!important;overflow-x:clip!important}" +
      B + ":has(main .an) .shell," + B + ":has(main .dsh) .shell{height:auto!important;min-height:100dvh!important}" +
      B + ":has(main .an) .content," + B + ":has(main .dsh) .content{display:flex!important;flex-direction:column!important;height:auto!important;min-height:100dvh!important;overflow:visible!important}" +
      P + ":has(.an)," + P + ":has(.dsh){display:block!important;flex:1 1 auto!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;touch-action:pan-y!important}" +
      "}",

    /* ---------- cores por bloco (mesmas da barra lateral) ---------- */
    P + ".dsh [data-bloco]," + P + ".an [data-bloco]{--blk:#E5B85E;--blk-tx:#8A6408;--blk-soft:rgba(229,184,94,.13);--blk-line:rgba(184,134,11,.5)}",
    P + '.dsh [data-bloco="juridicos"],' + P + '.an [data-bloco="juridicos"]{--blk:#9AA8F5;--blk-tx:#4653B8;--blk-soft:rgba(154,168,245,.15);--blk-line:rgba(101,116,214,.5)}',
    P + '.dsh [data-bloco="especificos"],' + P + '.an [data-bloco="especificos"]{--blk:#4CC38A;--blk-tx:#177245;--blk-soft:rgba(76,195,138,.12);--blk-line:rgba(35,150,92,.5)}',
    PD + ".dsh [data-bloco]," + PD + ".an [data-bloco]{--blk-tx:#E5B85E}",
    PD + '.dsh [data-bloco="juridicos"],' + PD + '.an [data-bloco="juridicos"]{--blk-tx:#B9C2FA}',
    PD + '.dsh [data-bloco="especificos"],' + PD + '.an [data-bloco="especificos"]{--blk-tx:#7BD8AB}',

    /* ---------- Meu desempenho: grade e painéis contidos ---------- */
    P + ".dsh{display:grid!important;gap:10px!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}",
    P + ".dsh *," + P + ".an *{box-sizing:border-box!important}",
    P + ".dks{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))!important;gap:8px!important;min-width:0!important}",
    P + ".dsh .dk{display:grid!important;align-content:start!important;gap:1px!important;min-width:0!important;padding:10px 12px!important;border:1px solid var(--pro-line)!important;border-top:4px solid var(--kc,var(--pro-accent))!important;border-radius:12px!important;background:var(--pro-surface)!important}",
    P + ".dsh .dk b{font-size:21px!important;line-height:1.15!important;color:var(--pro-text)!important;font-variant-numeric:tabular-nums!important}",
    P + ".dsh .dk span{font-size:12px!important;line-height:1.35!important;color:var(--pro-muted)!important}",
    P + ".dg2{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;align-items:stretch!important;width:100%!important;min-width:0!important}",
    /* o conserto da colisão .dc: painel de uma coluna, nada vazando */
    P + ".dg2>.dc:not(:has(>.dc-top))," + P + ".dsh>.dc:not(:has(>.dc-top)){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;grid-template-rows:none!important;align-content:start!important;gap:6px 12px!important;margin:0!important;padding:12px 14px!important;border:1px solid var(--pro-line)!important;border-top:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface)!important;min-width:0!important;max-width:100%!important;overflow:hidden!important}",
    P + ".dg2>.dc:not(:has(>.dc-top))>*," + P + ".dsh>.dc:not(:has(>.dc-top))>*{grid-column:1/-1!important;min-width:0!important;max-width:100%!important}",
    P + ".dsh .dc>h2:first-child{grid-column:1!important;display:flex!important;align-items:center!important;gap:8px!important;margin:0!important;min-height:26px!important;font-size:15px!important;line-height:1.3!important;font-weight:800!important;color:var(--pro-text)!important;cursor:pointer!important;user-select:none!important}",
    P + ".dsh .dc>h2:first-child+p.muted{grid-column:2!important;align-self:center!important;margin:0!important;text-align:right!important;font-size:12px!important;line-height:1.35!important;color:var(--pro-muted)!important}",
    P + ".dsh .dc.cl>:not(h2:first-child){display:none!important}",
    P + ".dsh svg{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:220px!important}",
    /* por matéria */
    P + ".dsh .dm{display:grid!important;gap:5px!important;margin:0!important;padding:8px 10px!important;border:1px solid var(--pro-line)!important;border-left:4px solid var(--blk,var(--pro-line))!important;border-radius:10px!important;background:linear-gradient(90deg,var(--blk-soft,transparent),transparent 70%),var(--pro-surface-2)!important;min-width:0!important}",
    P + ".dsh .dm>div{display:flex!important;align-items:baseline!important;justify-content:space-between!important;gap:10px!important;min-width:0!important}",
    P + ".dsh .dm>div>span{min-width:0!important;font-size:13.5px!important;line-height:1.3!important;font-weight:650!important;color:var(--pro-text)!important;overflow-wrap:break-word!important}",
    P + ".dsh .dm>div>b{flex:none!important;font-size:14px!important;font-weight:800!important;color:var(--pro-text)!important;white-space:nowrap!important;font-variant-numeric:tabular-nums!important}",
    P + ".dsh .dm small{font-size:11.5px!important;font-weight:600!important;color:var(--pro-muted)!important}",
    P + ".dsh .dmb{display:block!important;width:100%!important;height:7px!important;border-radius:99px!important;background:var(--pro-line)!important;overflow:hidden!important}",
    P + ".dsh .dmb i{display:block!important;height:100%!important;border-radius:99px!important}",
    /* tabelas ocupando o cartão inteiro */
    P + ".dsh table.t{display:table!important;width:100%!important;max-width:100%!important;border-collapse:collapse!important;font-size:13px!important;background:transparent!important;border-radius:0!important;overflow:visible!important}",
    P + ".dsh table.t th{text-align:left!important;padding:6px 8px!important;border-bottom:1px solid var(--pro-line)!important;color:var(--pro-muted)!important;font-size:11px!important;font-weight:800!important;letter-spacing:.05em!important;text-transform:uppercase!important;white-space:nowrap!important}",
    P + ".dsh table.t td{padding:7px 8px!important;border-top:1px solid var(--pro-line)!important;color:var(--pro-text)!important;vertical-align:middle!important;overflow-wrap:break-word!important}",
    P + ".dsh table.t td:first-child{min-width:0!important}",
    P + ".dsh table.t button.link{min-height:32px!important;padding:0 13px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font-size:12.5px!important;font-weight:750!important;white-space:nowrap!important;cursor:pointer!important}",
    P + ".dsh table.t button.link:hover{border-color:#E5B85E!important}",
    P + ".dsh table.t button.link:focus-visible{outline:2px solid #E5B85E!important;outline-offset:1px!important}",
    P + ".nvp-res{display:inline-block!important;padding:2px 10px!important;border-radius:999px!important;font-size:12px!important;font-weight:800!important;white-space:nowrap!important}",
    P + ".nvp-res.ok{background:rgba(76,195,138,.16)!important;color:#177245!important}",
    P + ".nvp-res.no{background:rgba(240,120,106,.16)!important;color:#B3261E!important}",
    PD + ".nvp-res.ok{color:#7BD8AB!important}",
    PD + ".nvp-res.no{color:#FF9D8F!important}",
    P + ".dsh details.dbk summary{cursor:pointer!important;font-size:14px!important;font-weight:750!important;color:var(--pro-text)!important}",
    P + ".dsh details.dbk textarea{width:100%!important;min-height:90px!important;box-sizing:border-box!important}",

    /* ---------- Painel analítico ---------- */
    P + ".an{display:grid!important;gap:10px!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}",
    P + ".an-h{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:8px 14px!important;min-width:0!important}",
    P + ".an-h h1{margin:0!important;font-size:22px!important;line-height:1.2!important;color:var(--pro-text)!important}",
    P + ".an-hb{display:flex!important;flex:none!important;flex-wrap:wrap!important;gap:8px!important;margin-left:auto!important}",
    P + ".an-hb .b2{flex:none!important;width:auto!important;min-height:36px!important;padding:0 16px!important;border:1px solid var(--pro-line)!important;border-radius:10px!important;background:var(--pro-surface)!important;color:var(--pro-text)!important;font-size:13px!important;font-weight:700!important;white-space:nowrap!important;cursor:pointer!important}",
    P + ".an-hb .b2:hover:not(:disabled){border-color:#E5B85E!important}",
    P + ".an-hb .b2:disabled{opacity:.5!important;cursor:default!important}",
    P + ".an-fil{display:grid!important;gap:8px!important;padding:10px 12px!important;border:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface)!important;min-width:0!important}",
    P + ".an-per{display:flex!important;flex-wrap:wrap!important;gap:6px!important}",
    P + ".an-sel{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr))!important;gap:8px!important;min-width:0!important}",
    P + ".an-sel label{display:grid!important;gap:3px!important;min-width:0!important;font-size:10.5px!important;font-weight:800!important;letter-spacing:.05em!important;text-transform:uppercase!important;color:var(--pro-muted)!important}",
    P + ".an-sel select," + P + ".an-sel input{width:100%!important;min-width:0!important;min-height:34px!important;padding:0 8px!important;border:1px solid var(--pro-line)!important;border-radius:9px!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font-size:13px!important}",
    P + ".an-kpis{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))!important;gap:8px!important;min-width:0!important}",
    P + ".an-k{display:grid!important;align-content:start!important;gap:2px!important;min-width:0!important;min-height:74px!important;padding:10px 12px!important;border:1px solid var(--pro-line)!important;border-left:4px solid var(--pro-accent)!important;border-radius:12px!important;background:var(--pro-surface)!important}",
    P + ".an-k span{font-size:10.5px!important;font-weight:800!important;letter-spacing:.05em!important;text-transform:uppercase!important;color:var(--pro-muted)!important;line-height:1.3!important}",
    P + ".an-k b{font-size:20px!important;line-height:1.2!important;color:var(--pro-text)!important;overflow-wrap:break-word!important;font-variant-numeric:tabular-nums!important}",
    P + ".an-k small{font-size:11.5px!important;line-height:1.35!important;color:var(--pro-muted)!important}",
    P + ".an-k.nvp-name b{font-size:15px!important;line-height:1.3!important}",
    P + ".an-k.nvp-empty b{color:var(--pro-muted)!important}",
    P + ".an-g2," + P + ".an-g3{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;align-items:stretch!important;width:100%!important;min-width:0!important}",
    P + ".an-c{display:block!important;margin:0!important;padding:12px 14px!important;border:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface)!important;min-width:0!important;max-width:100%!important;overflow:hidden!important}",
    P + ".an-c>h2:first-child{display:flex!important;align-items:center!important;gap:8px!important;margin:0 0 4px!important;min-height:26px!important;font-size:15px!important;line-height:1.3!important;font-weight:800!important;color:var(--pro-text)!important;cursor:pointer!important;user-select:none!important}",
    P + ".an-c.cl>:not(h2:first-child){display:none!important}",
    P + ".an-l{margin:2px 0 8px!important;font-size:12px!important;line-height:1.4!important;color:var(--pro-muted)!important}",
    P + ".an .chart{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}",
    P + ".an .hb," + P + ".an .hist{list-style:none!important;margin:0 0 6px!important;padding:0!important;display:grid!important;gap:6px!important}",
    P + ".an .hb li{display:grid!important;grid-template-columns:minmax(90px,1.1fr) minmax(60px,1.4fr) auto!important;gap:10px!important;align-items:center!important;min-width:0!important}",
    P + ".an .hb-l{min-width:0!important;font-size:13px!important;font-weight:650!important;color:var(--pro-text)!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}",
    P + ".an .hb li[data-bloco] .hb-l::before{content:''!important;display:inline-block!important;width:8px!important;height:8px!important;margin-right:7px!important;border-radius:2px!important;background:var(--blk)!important;vertical-align:1px!important}",
    P + ".an .hb-b{display:block!important;height:9px!important;border-radius:99px!important;background:var(--pro-line)!important;overflow:hidden!important}",
    P + ".an .hb-b i{display:block!important;height:100%!important;border-radius:99px!important}",
    P + ".an .hb-v{display:grid!important;text-align:right!important;line-height:1.25!important;white-space:nowrap!important}",
    P + ".an .hb-v b{font-size:13px!important;color:var(--pro-text)!important;font-variant-numeric:tabular-nums!important}",
    P + ".an .hb-v small{font-size:11px!important;color:var(--pro-muted)!important}",
    P + ".an .hist li{display:grid!important;grid-template-columns:70px minmax(0,1fr) auto!important;gap:10px!important;align-items:center!important;font-size:12.5px!important;color:var(--pro-text)!important}",
    P + ".an-tw{overflow-x:auto!important;max-width:100%!important;scrollbar-width:thin!important}",
    P + ".an-t{display:table!important;width:100%!important;max-width:100%!important;border-collapse:collapse!important;font-size:13px!important}",
    P + ".an-t th{position:sticky!important;top:0!important;text-align:left!important;padding:7px 8px!important;border-bottom:1px solid var(--pro-line)!important;background:var(--pro-surface)!important;color:var(--pro-muted)!important;font-size:11px!important;font-weight:800!important;letter-spacing:.05em!important;text-transform:uppercase!important;white-space:nowrap!important}",
    P + ".an-t td{padding:7px 8px!important;border-bottom:1px solid var(--pro-line)!important;color:var(--pro-text)!important;vertical-align:middle!important;overflow-wrap:break-word!important}",
    P + ".an-t .r{text-align:right!important;white-space:nowrap!important}",
    P + ".an-t button.link{min-height:32px!important;padding:0 13px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font-size:12.5px!important;font-weight:750!important;white-space:nowrap!important;cursor:pointer!important}",
    P + ".an-t button.link:hover{border-color:#E5B85E!important}",
    P + ".an-pg{display:flex!important;flex-wrap:wrap!important;justify-content:space-between!important;align-items:center!important;gap:8px!important;margin-top:10px!important;font-size:12.5px!important;color:var(--pro-muted)!important}",
    P + ".an-note{margin:0!important;font-size:12px!important;line-height:1.55!important;color:var(--pro-muted)!important}",

    /* ---------- celular/tablet: empilha, sem corte horizontal ---------- */
    "@media(max-width:900px){" +
      P + ".dg2," + P + ".an-g2," + P + ".an-g3{grid-template-columns:minmax(0,1fr)!important}" +
      P + ".an-hb{margin-left:0!important}" +
      P + ".an .hb li{grid-template-columns:minmax(80px,1fr) minmax(56px,1fr) auto!important;gap:8px!important}" +
      P + ".dsh table.t th," + P + ".dsh table.t td{padding:6px 5px!important}" +
      "}",
    "@media(max-width:520px){" +
      P + ".an-hb{flex:1 1 100%!important}" +
      P + ".an-hb .b2{flex:1 1 0!important;padding:0 8px!important}" +
      P + ".dsh .dc>h2:first-child+p.muted{grid-column:1/-1!important;text-align:left!important}" +
      "}",
    "@media(prefers-reduced-motion:reduce){" +
      P + ".dsh *," + P + ".an *{transition:none!important;animation:none!important}" +
      "}",
  ];

  /* disciplina -> bloco (mesmo sistema da barra lateral) */
  var NOME_BLOCO = {
    "língua portuguesa": "basicos", "raciocínio lógico": "basicos",
    "noções de informática": "basicos", "realidade do acre": "basicos",
    "direito constitucional": "juridicos", "direito administrativo": "juridicos",
    "direito penal e processual penal": "juridicos", "legislação institucional": "juridicos",
    "contabilidade geral e análise financeira": "especificos", "estatística": "especificos",
    "arquivologia": "especificos", "ti e segurança da informação": "especificos",
    "análise de dados e informações": "especificos", "noções de administração": "especificos",
  };

  function ensureStyle() {
    if (document.getElementById("nv-desempenho-css")) return;
    var st = document.createElement("style");
    st.id = "nv-desempenho-css";
    st.textContent = R.join("\n");
    (document.body || document.head || document.documentElement).appendChild(st);
  }

  function blocoDoNome(nome) {
    return NOME_BLOCO[(nome || "").trim().toLowerCase()] || null;
  }

  function enhance() {
    var main = document.getElementById("main");
    if (!main) return;
    var area = main.querySelector(".an, .dsh");
    if (!area) return;
    ensureStyle();
    /* teclado: clicar na área foca o contêiner que rola */
    if (main.tabIndex < 0) main.tabIndex = 0;

    /* por matéria: acento na cor do bloco da disciplina */
    [].forEach.call(main.querySelectorAll(".dsh .dm:not([data-bloco])"), function (dm) {
      var nome = dm.querySelector("div > span");
      var bloco = nome && blocoDoNome(nome.textContent);
      if (bloco) dm.setAttribute("data-bloco", bloco);
    });
    /* acerto por disciplina: marcador na cor do bloco */
    [].forEach.call(main.querySelectorAll(".an .hb li:not([data-bloco])"), function (li) {
      var nome = li.querySelector(".hb-l");
      var bloco = nome && blocoDoNome(nome.textContent);
      if (bloco) li.setAttribute("data-bloco", bloco);
    });
    /* KPI: nome de disciplina não é número gigante; "—" fica discreto */
    [].forEach.call(main.querySelectorAll(".an-k"), function (k) {
      var b = k.querySelector("b");
      if (!b) return;
      var txt = (b.textContent || "").trim();
      k.classList.toggle("nvp-empty", txt === "—" || txt === "-");
      k.classList.toggle("nvp-name", txt.length > 12 && !/^\d/.test(txt));
    });
    /* histórico recente: Certa/Errada em selo legível */
    [].forEach.call(main.querySelectorAll(".dsh table.t td.ok-t, .dsh table.t td.no-t"), function (td) {
      if (td.querySelector(".nvp-res")) return;
      var ok = td.classList.contains("ok-t");
      var span = document.createElement("span");
      span.className = "nvp-res " + (ok ? "ok" : "no");
      span.textContent = td.textContent.trim();
      td.textContent = "";
      td.appendChild(span);
    });
  }

  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    try { enhance(); } finally { busy = false; }
  }

  function init() {
    ensureStyle();
    run();
    if (window.MutationObserver && document.body) {
      /* render() remonta o <main> a cada navegação/filtro: realça de novo.
         O próprio realce dispara o observador, mas enhance() não muda nada
         quando já está tudo marcado, então não há loop. */
      var queued = false;
      new MutationObserver(function () {
        if (queued) return;
        queued = true;
        setTimeout(function () { queued = false; run(); }, 0);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
