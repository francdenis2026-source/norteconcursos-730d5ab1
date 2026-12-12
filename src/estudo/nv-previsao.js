/* Previsão da prova · Investigador PC-AC: desenho profissional e leitura clara.

   O que estava feio/desajustado (print do Franc):
   - "Itens esperados por disciplina" quebrava e colidia com a nota da
     suposição: o runtime do desempenho põe título e nota lado a lado numa
     grade (h2 + p.muted à direita), e aqui a nota é longa, espremendo o
     título numa coluna estreita.
   - As colunas Chance/Acertadas/treinar da tabela de assuntos ficavam fora
     do painel (só o assunto aparecia, cortado à direita): a tabela não tinha
     larguras contidas dentro do cartão.
   - Barra dourada igual para todas sem dizer o que representa, e
     "34/413 acertadas" sem explicar que o denominador é todo o banco de
     questões da disciplina (acertos já feitos / total do banco, não taxa
     de acerto) — por isso 0/113 em Língua Portuguesa parecia contradição.
   - Lista de assuntos plana, sem posição, disciplina em cinza colada no
     assunto; faixa "Treinar pelo que mais cai" solta, com a explicação
     escondida por uma camada legada no desktop.

   Dados (sem mudar cálculo, estimativa, ordem nem ações):
   - Itens esperados vêm da suposição INC.nd (específicas ≈ 10 cada;
     básicas ≈ 24 repartidas) e a barra já era proporcional a isso
     (nd × 10%, teto 100%) — aqui ela ganha a cor do bloco e legenda.
   - Acertadas = certas(ids) sobre todas as questões do banco da
     disciplina; o rótulo passa a dizer isso e mostra a cobertura do banco.
   - Chance dos assuntos é dado real (chanceOf/chanceHtml); ela volta para
     dentro do painel em selo, com posição no ranking e botão treinar.

   Mesmo padrão dos runtimes irmãos (nv-blocos/nv-labs/nv-desempenho):
   camada CSS final com especificidade gerada, realce idempotente via
   MutationObserver, inerte onde não há .pv-cta. Injetado por guideEdital.ts
   depois do nv-desempenho, para vencer as regras dele só nesta tela.

   Rodada compacta (prints de 2026-12-12 à noite, versão já publicada):
   a faixa "Treinar pelo que mais cai" aparecia no MEIO da tela cobrindo
   disciplinas/assuntos ao rolar, e só cabiam 3 disciplinas/5 assuntos.
   Causa: o desenho legado desta tela é de altura fixa (main em coluna,
   .dsh/.dg2 com flex:1 e min-height:0, painéis com rolagem interna);
   misturado ao modelo de rolagem da página do nv-desempenho, a grade
   ficou com altura limitada, o conteúdo dos painéis vazou por baixo da
   faixa (que pintava por cima) e as linhas .dm com flex:1 esticaram
   para preencher o painel. Correção: modelo único de rolagem da página
   — altura automática e overflow visível explícitos em .nvpv/.dg2/.dc/
   faixa, faixa em position:static no fluxo depois dos painéis, linhas
   enxutas sem flex:1. Especificidade sobe para 220 repetições, acima
   do nv-desempenho (190) e das camadas legadas. */
(function () {
  if (window.__nvPrevisao) return;
  window.__nvPrevisao = 1;

  var N = ":not(#_)".repeat(220);
  var P = "html" + N + " body main ";
  var PD = "html.dark" + N + " body main ";

  var R = [
    /* ---------- cores por bloco (mesmas da barra lateral) ---------- */
    P + ".nvpv [data-bloco]{--blk:#E5B85E;--blk-tx:#8A6408;--blk-soft:rgba(229,184,94,.14);--blk-line:rgba(184,134,11,.55)}",
    P + '.nvpv [data-bloco="juridicos"]{--blk:#9AA8F5;--blk-tx:#4653B8;--blk-soft:rgba(154,168,245,.16);--blk-line:rgba(101,116,214,.55)}',
    P + '.nvpv [data-bloco="especificos"]{--blk:#4CC38A;--blk-tx:#177245;--blk-soft:rgba(76,195,138,.13);--blk-line:rgba(35,150,92,.55)}',
    PD + ".nvpv [data-bloco]{--blk-tx:#E5B85E}",
    PD + '.nvpv [data-bloco="juridicos"]{--blk-tx:#B9C2FA}',
    PD + '.nvpv [data-bloco="especificos"]{--blk-tx:#7BD8AB}',

    /* ---------- cabeçalho ---------- */
    P + ".nvpv-h{margin:0 0 8px!important;padding:0!important;height:auto!important;max-height:none!important;position:static!important}",
    P + ".nvpv-tag{display:inline-block!important;margin:0 0 4px!important;padding:1px 9px!important;border:1px solid var(--blk-line,rgba(184,134,11,.55))!important;border-radius:999px!important;background:rgba(229,184,94,.13)!important;color:#8A6408!important;font-size:10.5px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important}",
    PD + ".nvpv-tag{color:#E5B85E!important}",
    P + ".nvpv-h h1{margin:0 0 2px!important;font-size:21px!important;line-height:1.2!important;color:var(--pro-text)!important}",
    P + ".nvpv-h p{margin:0!important;max-width:940px!important;font-size:12.5px!important;line-height:1.4!important;color:var(--pro-muted)!important;display:block!important;-webkit-line-clamp:none!important;overflow:visible!important}",

    /* ---------- grade e painéis contidos ---------- */
    P + ".nvpv{display:grid!important;gap:8px!important;width:100%!important;min-width:0!important;height:auto!important;max-height:none!important;overflow:visible!important;position:static!important;flex:none!important}",
    P + ".nvpv .dg2{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.18fr)!important;gap:8px!important;align-items:start!important;width:100%!important;min-width:0!important;height:auto!important;max-height:none!important;overflow:visible!important;position:static!important;flex:none!important}",
    P + ".nvpv .dg2>.dc," + P + ".nvpv>.dc{display:flex!important;flex-direction:column!important;gap:6px!important;margin:0!important;padding:10px 12px!important;height:auto!important;max-height:none!important;position:static!important;flex:none!important;border:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface)!important;min-width:0!important;max-width:100%!important;overflow:visible!important}",
    P + ".nvpv .dc>h2:first-child{display:flex!important;align-items:center!important;gap:8px!important;margin:0!important;min-height:0!important;font-size:15px!important;line-height:1.3!important;font-weight:800!important;color:var(--pro-text)!important;white-space:normal!important}",
    /* a nota da suposição desce para baixo do título, com largura própria */
    P + ".nvpv .dc>h2:first-child+p.muted{display:block!important;margin:0!important;padding:5px 8px!important;border-radius:8px!important;background:var(--pro-surface-2)!important;text-align:left!important;font-size:11.5px!important;line-height:1.35!important;color:var(--pro-muted)!important}",
    P + ".nvpv-legenda{margin:0!important;font-size:11px!important;line-height:1.35!important;color:var(--pro-muted)!important}",
    P + ".nvpv-legenda b{color:var(--pro-text)!important}",

    /* ---------- itens esperados por disciplina ---------- */
    P + ".nvpv-itens .dm{flex:none!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;gap:3px!important;margin:0!important;padding:6px 9px!important;height:auto!important;border:1px solid var(--pro-line)!important;border-left:4px solid var(--blk,var(--pro-line))!important;border-radius:10px!important;background:linear-gradient(90deg,var(--blk-soft,transparent),transparent 72%),var(--pro-surface-2)!important;min-width:0!important}",
    P + ".nvpv-dtop{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;min-width:0!important}",
    P + ".nvpv-dnome{min-width:0!important;font-size:13px!important;line-height:1.3!important;font-weight:700!important;color:var(--pro-text)!important;overflow-wrap:break-word!important}",
    P + ".nvpv-itens-selo{flex:none!important;padding:1px 8px!important;border:1px solid var(--blk-line)!important;border-radius:999px!important;background:var(--blk-soft)!important;color:var(--blk-tx)!important;font-size:11.5px!important;font-weight:800!important;white-space:nowrap!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvpv-itens .dmb{display:block!important;width:100%!important;height:5px!important;border-radius:99px!important;background:var(--pro-line)!important;overflow:hidden!important}",
    P + ".nvpv-itens .dmb i{display:block!important;height:100%!important;border-radius:99px!important;background:var(--blk,#E5B85E)!important}",
    P + ".nvpv-dmeta{display:flex!important;align-items:baseline!important;justify-content:space-between!important;gap:10px!important;font-size:11px!important;line-height:1.3!important;color:var(--pro-muted)!important}",
    P + ".nvpv-dmeta b{color:var(--pro-text)!important;font-variant-numeric:tabular-nums!important;white-space:nowrap!important}",

    /* ---------- assuntos com maior chance: ranking de verdade ---------- */
    P + ".nvpv-assuntos table.t{display:table!important;width:100%!important;max-width:100%!important;table-layout:fixed!important;border-collapse:collapse!important;font-size:12.5px!important;background:transparent!important}",
    P + ".nvpv-assuntos table.t th{text-align:left!important;padding:5px 6px!important;border-bottom:1px solid var(--pro-line)!important;color:var(--pro-muted)!important;font-size:10.5px!important;font-weight:800!important;letter-spacing:.05em!important;text-transform:uppercase!important;white-space:nowrap!important;overflow:hidden!important}",
    P + ".nvpv-assuntos table.t td{padding:5px 6px!important;border-top:1px solid var(--pro-line)!important;color:var(--pro-text)!important;vertical-align:middle!important;min-width:0!important}",
    P + ".nvpv-assuntos table.t th:nth-child(1)," + P + ".nvpv-assuntos table.t td:nth-child(1){width:32px!important;text-align:center!important}",
    P + ".nvpv-assuntos table.t th:nth-child(3)," + P + ".nvpv-assuntos table.t td:nth-child(3){width:64px!important;text-align:center!important}",
    P + ".nvpv-assuntos table.t th:nth-child(4)," + P + ".nvpv-assuntos table.t td:nth-child(4){width:70px!important;text-align:center!important}",
    P + ".nvpv-assuntos table.t th:nth-child(5)," + P + ".nvpv-assuntos table.t td:nth-child(5){width:80px!important;text-align:right!important}",
    P + ".nvpv-rank{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:24px!important;height:24px!important;border-radius:50%!important;border:1px solid var(--pro-line)!important;background:var(--pro-surface-2)!important;color:var(--pro-muted)!important;font-size:12.5px!important;font-weight:800!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvpv-rank.top{border-color:rgba(184,134,11,.6)!important;background:rgba(229,184,94,.18)!important;color:#8A6408!important}",
    PD + ".nvpv-rank.top{color:#E5B85E!important}",
    P + ".nvpv-assunto{display:inline!important;font-size:13px!important;line-height:1.35!important;font-weight:650!important;color:var(--pro-text)!important;overflow-wrap:break-word!important}",
    P + ".nvpv-disc{display:inline-block!important;margin:0 0 0 6px!important;padding:0 7px!important;vertical-align:1px!important;border:1px solid var(--blk-line,var(--pro-line))!important;border-radius:999px!important;background:var(--blk-soft,var(--pro-surface-2))!important;color:var(--blk-tx,var(--pro-muted))!important;font-size:11px!important;font-weight:700!important;line-height:1.5!important}",
    P + ".nvpv-semprova{display:inline-block!important;margin:0 0 0 6px!important;font-size:11px!important;color:var(--pro-muted)!important}",
    P + ".nvpv-chance{display:inline-block!important;min-width:48px!important;padding:2px 7px!important;border-radius:999px!important;font-size:12.5px!important;font-weight:800!important;text-align:center!important;font-variant-numeric:tabular-nums!important;background:var(--pro-surface-2)!important;color:var(--pro-muted)!important}",
    P + ".nvpv-chance.alta{background:rgba(76,195,138,.17)!important;color:#177245!important}",
    P + ".nvpv-chance.media{background:rgba(229,184,94,.2)!important;color:#8A6408!important}",
    PD + ".nvpv-chance.alta{color:#7BD8AB!important}",
    PD + ".nvpv-chance.media{color:#E5B85E!important}",
    P + ".nvpv-ac{font-variant-numeric:tabular-nums!important;white-space:nowrap!important}",
    P + ".nvpv-ac b{font-size:13px!important;color:var(--pro-text)!important}",
    P + ".nvpv-ac small{font-size:11.5px!important;color:var(--pro-muted)!important}",
    P + ".nvpv-assuntos table.t button.link{min-height:32px!important;height:32px!important;padding:0 12px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font-size:12.5px!important;font-weight:750!important;white-space:nowrap!important;cursor:pointer!important}",
    P + ".nvpv-assuntos table.t button.link:hover{border-color:#E5B85E!important;background:rgba(229,184,94,.14)!important}",
    P + ".nvpv-assuntos table.t button.link:focus-visible{outline:2px solid #E5B85E!important;outline-offset:1px!important}",
    P + ".nvpv-assuntos table.t tbody tr:hover td{background:var(--pro-surface-2)!important}",

    /* ---------- faixa treinar pelo que mais cai ---------- */
    P + ".nvpv>.dc:has(.pv-cta){position:static!important;height:auto!important;max-height:none!important;overflow:visible!important;flex:none!important;z-index:auto!important;transform:none!important;border-color:rgba(184,134,11,.45)!important;background:linear-gradient(90deg,rgba(229,184,94,.13),transparent 65%),var(--pro-surface)!important}",
    P + ".nvpv .pv-cta{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px 16px!important;min-width:0!important;position:static!important;height:auto!important;max-height:none!important;overflow:visible!important;transform:none!important}",
    P + ".nvpv .pv-cta>div{flex:1 1 320px!important;min-width:0!important;display:grid!important;gap:2px!important}",
    P + ".nvpv .pv-cta h2{margin:0!important;font-size:15px!important;font-weight:800!important;color:var(--pro-text)!important}",
    P + ".nvpv .pv-cta p{display:block!important;margin:0!important;font-size:12px!important;line-height:1.4!important;color:var(--pro-muted)!important}",
    P + ".nvpv-cta-meta{display:flex!important;flex-wrap:wrap!important;gap:5px!important;margin-top:2px!important}",
    P + ".nvpv-cta-meta span{padding:1px 8px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface)!important;color:var(--pro-text)!important;font-size:11px!important;font-weight:700!important;white-space:nowrap!important}",
    P + ".nvpv .pv-cta .btn{flex:none!important;height:40px!important;min-height:40px!important;padding:0 18px!important;border:none!important;border-radius:11px!important;background:#E5B85E!important;color:#231a05!important;font-size:14px!important;font-weight:800!important;white-space:nowrap!important;cursor:pointer!important}",
    P + ".nvpv .pv-cta .btn:hover{background:#EFC878!important}",
    P + ".nvpv .pv-cta .btn:focus-visible{outline:2px solid #E5B85E!important;outline-offset:2px!important}",

    /* ---------- lacunas do banco ---------- */
    P + ".nvpv-lac .dm{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:5px 10px!important;margin:0!important;padding:6px 9px!important;border:1px solid var(--pro-line)!important;border-left:4px solid var(--blk,var(--pro-line))!important;border-radius:10px!important;background:var(--pro-surface-2)!important;min-width:0!important}",
    P + ".nvpv-lac .dm>div{display:flex!important;flex:1 1 auto!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;min-width:0!important;font-size:13px!important;color:var(--pro-text)!important}",
    P + ".nvpv-lac .dm b{flex:none!important;white-space:nowrap!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvpv-lac .dm small{color:var(--pro-muted)!important;font-weight:600!important}",

    /* ---------- celular/tablet: empilha, sem corte horizontal ---------- */
    "@media(max-width:900px){" +
      P + ".nvpv .dg2{grid-template-columns:minmax(0,1fr)!important}" +
      P + ".nvpv-h h1{font-size:19px!important}" +
      "}",
    "@media(max-width:560px){" +
      P + ".nvpv .dg2>.dc," + P + ".nvpv>.dc{padding:10px!important}" +
      P + ".nvpv-assuntos table.t{font-size:12px!important}" +
      P + ".nvpv-assuntos table.t th:nth-child(1)," + P + ".nvpv-assuntos table.t td:nth-child(1){width:30px!important}" +
      P + ".nvpv-assuntos table.t th:nth-child(3)," + P + ".nvpv-assuntos table.t td:nth-child(3){width:56px!important}" +
      P + ".nvpv-assuntos table.t th:nth-child(4)," + P + ".nvpv-assuntos table.t td:nth-child(4){width:60px!important}" +
      P + ".nvpv-assuntos table.t th:nth-child(5)," + P + ".nvpv-assuntos table.t td:nth-child(5){width:74px!important}" +
      P + ".nvpv-rank{width:23px!important;height:23px!important;font-size:11.5px!important}" +
      P + ".nvpv-chance{min-width:44px!important;padding:2px 5px!important;font-size:12px!important}" +
      P + ".nvpv-assuntos table.t button.link{padding:0 9px!important;font-size:12px!important}" +
      P + ".nvpv .pv-cta .btn{flex:1 1 100%!important}" +
      "}",
    "@media(prefers-reduced-motion:reduce){" +
      P + ".nvpv *{transition:none!important;animation:none!important}" +
      "}",
  ];

  var NOME_BLOCO = {
    "língua portuguesa": "basicos", "raciocínio lógico": "basicos",
    "noções de informática": "basicos", "realidade do acre": "basicos",
    "direito constitucional": "juridicos", "direito administrativo": "juridicos",
    "direito penal e processual penal": "juridicos", "direito penal": "juridicos",
    "legislação institucional": "juridicos",
    "contabilidade geral e análise financeira": "especificos", "estatística": "especificos",
    "arquivologia": "especificos", "ti e segurança da informação": "especificos",
    "análise de dados e informações": "especificos", "noções de administração": "especificos",
  };

  function blocoDoNome(nome) {
    return NOME_BLOCO[(nome || "").trim().toLowerCase()] || null;
  }

  function ensureStyle() {
    if (document.getElementById("nv-previsao-css")) return;
    var st = document.createElement("style");
    st.id = "nv-previsao-css";
    st.textContent = R.join("\n");
    (document.body || document.head || document.documentElement).appendChild(st);
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* Itens esperados: nome + selo de itens, barra na cor do bloco e
     acertos rotulados pelo que são (acertos / total do banco). */
  function enhanceItens(panel) {
    panel.classList.add("nvpv-itens");
    var nota = panel.querySelector("h2 + p.muted");
    if (nota && !panel.querySelector(".nvpv-legenda")) {
      var leg = el("p", "nvpv-legenda");
      leg.innerHTML = "<b>Barra:</b> itens esperados na prova (escala até ≈ 10). " +
        "<b>Acertos no banco:</b> questões da disciplina que você já acertou, " +
        "sobre o total cadastrado — não é a sua taxa de acerto.";
      nota.insertAdjacentElement("afterend", leg);
    }
    var rows = panel.querySelectorAll(".dm:not([data-nvpv])");
    [].forEach.call(rows, function (dm) {
      var nomeEl = dm.querySelector("div > span");
      var bEl = dm.querySelector("div > b");
      if (!nomeEl || !bEl) return;
      var nome = nomeEl.textContent.trim();
      var m = bEl.textContent.match(/≈\s*(\d+)[\s\S]*?(\d+)\s*\/\s*(\d+)/);
      if (!m) return;
      var nd = +m[1], ac = +m[2], n = +m[3];
      var bloco = blocoDoNome(nome);
      if (bloco) dm.setAttribute("data-bloco", bloco);
      dm.setAttribute("data-nvpv", "1");
      dm.textContent = "";
      var top = el("div", "nvpv-dtop");
      top.appendChild(el("span", "nvpv-dnome", nome));
      top.appendChild(el("span", "nvpv-itens-selo", "≈ " + nd + (nd === 1 ? " item" : " itens")));
      var bar = el("span", "dmb");
      var fill = el("i");
      fill.style.width = Math.min(100, nd * 10) + "%";
      bar.appendChild(fill);
      var meta = el("div", "nvpv-dmeta");
      var metaL = el("span");
      metaL.appendChild(document.createTextNode("Acertos no banco: "));
      metaL.appendChild(el("b", null, ac + " de " + n));
      meta.appendChild(metaL);
      if (n > 0) meta.appendChild(el("span", null, Math.round((100 * ac) / n) + "% do banco"));
      dm.appendChild(top);
      dm.appendChild(bar);
      dm.appendChild(meta);
    });
    return panel.querySelectorAll(".dm").length;
  }

  /* Assuntos: posição no ranking, disciplina em selo na cor do bloco,
     chance real em selo e acertos rotulados, tudo dentro do painel. */
  function enhanceAssuntos(panel) {
    panel.classList.add("nvpv-assuntos");
    var table = panel.querySelector("table.t");
    if (!table) return 0;
    var head = table.querySelector("tr");
    if (head && !head.querySelector(".nvpv-th-rank")) {
      var th = el("th", "nvpv-th-rank", "#");
      head.insertBefore(th, head.firstChild);
      var ths = head.querySelectorAll("th");
      if (ths[3]) ths[3].textContent = "No banco";
    }
    var rows = table.querySelectorAll("tr:not([data-nvpv])");
    var count = 0;
    [].forEach.call(rows, function (tr, idx) {
      var tds = tr.querySelectorAll("td");
      if (!tds.length) return; /* linha do cabeçalho */
      tr.setAttribute("data-nvpv", "1");
      count++;
      var pos = count;
      var rankTd = el("td");
      rankTd.appendChild(el("span", "nvpv-rank" + (pos <= 3 ? " top" : ""), String(pos)));
      tr.insertBefore(rankTd, tr.firstChild);

      /* assunto + disciplina em selo */
      var tdAssunto = tds[0];
      var small = tdAssunto.querySelector("small");
      var discNome = "";
      var semProva = false;
      if (small) {
        var parts = small.textContent.split("·").map(function (s) { return s.trim(); });
        discNome = parts[0] || "";
        semProva = parts.some(function (s) { return /sem prova/i.test(s); });
        small.remove();
      }
      var assuntoTxt = tdAssunto.textContent.trim();
      tdAssunto.textContent = "";
      tdAssunto.appendChild(el("span", "nvpv-assunto", assuntoTxt));
      if (discNome) {
        var selo = el("span", "nvpv-disc", discNome);
        var bloco = blocoDoNome(discNome);
        if (bloco) selo.setAttribute("data-bloco", bloco);
        tdAssunto.appendChild(selo);
      }
      if (semProva) tdAssunto.appendChild(el("span", "nvpv-semprova", "sem prova no acervo"));

      /* chance real em selo curto (o título completo fica no title) */
      var tdChance = tds[1];
      if (tdChance) {
        var qprob = tdChance.querySelector(".qprob");
        var txt = tdChance.textContent;
        var mc = txt.match(/(\d+)\s*%/);
        if (mc) {
          var tier = qprob ? (qprob.className.match(/alta|media|baixa/) || [""])[0] : "";
          var pill = el("span", "nvpv-chance" + (tier ? " " + tier : ""), mc[1] + "%");
          pill.title = qprob && qprob.title ? qprob.title : "Chance estimada de cair";
          tdChance.textContent = "";
          tdChance.appendChild(pill);
        } else {
          tdChance.textContent = "—";
        }
      }
      /* acertos no banco */
      var tdAc = tds[2];
      if (tdAc) {
        var ma = tdAc.textContent.match(/(\d+)\s*\/\s*(\d+)/);
        if (ma) {
          tdAc.className = (tdAc.className + " nvpv-ac").trim();
          tdAc.textContent = "";
          tdAc.appendChild(el("b", null, ma[1]));
          tdAc.appendChild(el("small", null, "/" + ma[2]));
          tdAc.title = ma[1] + " acertos em " + ma[2] + " questões do banco do assunto";
        }
      }
      var btn = tr.querySelector("button.link");
      if (btn && btn.textContent.trim().toLowerCase() === "treinar") btn.textContent = "Treinar";
    });
    return table.querySelectorAll("tr[data-nvpv]").length;
  }

  function enhance() {
    var main = document.getElementById("main");
    if (!main) return;
    var cta = main.querySelector(".pv-cta");
    if (!cta) return; /* inerte fora da Previsão */
    var dsh = cta.closest ? cta.closest(".dsh") : null;
    if (!dsh) return;
    ensureStyle();
    dsh.classList.add("nvpv");
    if (main.tabIndex < 0) main.tabIndex = 0;

    var header = main.querySelector(".dsh-h");
    if (header) {
      header.classList.add("nvpv-h");
      if (!header.querySelector(".nvpv-tag")) {
        header.insertBefore(el("span", "nvpv-tag", "Estimativa pela incidência nas provas"), header.firstChild);
      }
    }

    var panels = dsh.querySelectorAll(".dg2 > .dc");
    var nDisc = 0, nAssuntos = 0;
    if (panels[0]) nDisc = enhanceItens(panels[0]);
    if (panels[1]) nAssuntos = enhanceAssuntos(panels[1]);

    /* faixa de treino: contexto com os números que já estão na tela */
    var ctaBox = cta.querySelector("div");
    if (ctaBox && !ctaBox.querySelector(".nvpv-cta-meta")) {
      var meta = el("div", "nvpv-cta-meta");
      if (nDisc) meta.appendChild(el("span", null, nDisc + " disciplinas estimadas"));
      if (nAssuntos) meta.appendChild(el("span", null, nAssuntos + " assuntos em destaque"));
      meta.appendChild(el("span", null, "só questões não respondidas"));
      ctaBox.appendChild(meta);
    }

    /* lacunas do banco: acento na cor do bloco da disciplina */
    [].forEach.call(dsh.querySelectorAll(":scope > .dc"), function (sec) {
      var h2 = sec.querySelector("h2");
      if (!h2 || !/lacunas/i.test(h2.textContent)) return;
      sec.classList.add("nvpv-lac");
      [].forEach.call(sec.querySelectorAll(".dm:not([data-bloco])"), function (dm) {
        var small = dm.querySelector("small");
        var nome = small ? small.textContent.replace(/^·\s*/, "") : "";
        var bloco = blocoDoNome(nome);
        if (bloco) dm.setAttribute("data-bloco", bloco);
      });
    });
  }

  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    try { enhance(); } finally { busy = false; }
  }

  function init() {
    run();
    if (window.MutationObserver && document.body) {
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
