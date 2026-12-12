/* Evolução do acerto (Painel analítico .an e Meu desempenho .dsh):
   gráfico interativo e legível no lugar da linha verde em degraus.

   O que estava errado: uma linha sem grade legível, sem valores, sem
   referência e sem interação — não dava para saber o acerto atual, se
   estava subindo ou caindo, nem o que cada ponto significava.

   A série é a MESMA de antes, recalculada da fonte real das respostas:
   no Painel analítico, window.ANA_ROWS (respostas já filtradas, com data,
   disciplina e assunto); no Meu desempenho, o LOG completo. Média móvel
   das últimas N respostas (N=10 por padrão, como antes; 20/30 são a mesma
   conta com janela maior, a partir dos mesmos acertos/erros). No início da
   série o denominador é menor que a janela, igual ao cálculo original.
   Não muda cálculo, filtros nem dados; fora desses cartões, não faz nada.

   Interação: mouse, toque/arraste horizontal (a rolagem vertical da página
   continua livre) e teclado (setas) movem a mira e mostram a leitura do
   ponto: nº da resposta, média na janela em % e em acertos, data e
   disciplina/assunto quando a fonte tem.

   Estabilidade (tela tremendo ao interagir): a leitura abaixo do gráfico
   oscilava entre 1 e 2 linhas conforme a disciplina/assunto do ponto,
   mudando a altura do cartão e empurrando os painéis abaixo a cada
   movimento (com o scroll anchoring ajustando a rolagem por cima, em
   ciclo). Somado a isso, cada pointermove reescrevia innerHTML da
   leitura/tooltip — disparando os MutationObservers de todos os runtimes
   — e lia clientWidth/clientHeight depois de escrever, forçando reflow
   por evento. Correção: leitura e tooltip com altura/largura reservadas
   e texto contido em linhas fixas, atualização só de nós de texto e
   atributos (zero mutação de childList durante a interação), mira
   coalescida em requestAnimationFrame com uma leitura de layout por
   quadro antes das escritas, tooltip contido no gráfico e movido só por
   transform, e observador ignorando as próprias mutações. */
(function () {
  if (window.__nvGraficos) return;
  window.__nvGraficos = 1;

  var N = ":not(#_)".repeat(200);
  var P = "html" + N + " body main ";
  var PD = "html.dark" + N + " body main ";

  var R = [
    P + ".nvg{--nvg-line:#1E8A52;--nvg-gold:#B8860B;--nvg-tip-bg:#10233B;--nvg-tip-tx:#F2F6FC;display:grid!important;gap:7px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;overflow-anchor:none!important}",
    P + ".nvg *{transition:none!important}",
    PD + ".nvg{--nvg-line:#4CC38A;--nvg-gold:#E5B85E;--nvg-tip-bg:#EAF1FA;--nvg-tip-tx:#10233B}",
    P + ".nvg-top{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:6px 12px!important;min-width:0!important}",
    P + ".nvg-sub{margin:0!important;flex:1 1 220px!important;min-width:0!important;font-size:12px!important;line-height:1.45!important;color:var(--pro-muted)!important}",
    P + ".nvg-sub b{color:var(--pro-text)!important}",
    P + ".nvg-win{display:inline-flex!important;flex:none!important;gap:2px!important;padding:2px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface-2)!important}",
    P + ".nvg-win button{appearance:none!important;border:0!important;background:transparent!important;color:var(--pro-muted)!important;font:inherit!important;font-size:12px!important;font-weight:750!important;line-height:1!important;padding:6px 11px!important;border-radius:999px!important;cursor:pointer!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvg-win button.on{background:#E5B85E!important;color:#231A05!important}",
    P + ".nvg-win button:disabled{opacity:.4!important;cursor:default!important}",
    P + ".nvg-win button:focus-visible{outline:2px solid var(--nvg-gold)!important;outline-offset:1px!important}",
    P + ".nvg-stats{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;min-width:0!important}",
    P + ".nvg-stat{display:grid!important;gap:0!important;align-content:start!important;min-width:0!important;padding:6px 9px!important;border:1px solid var(--pro-line)!important;border-radius:10px!important;background:var(--pro-surface-2)!important}",
    P + ".nvg-stat span{font-size:9.5px!important;font-weight:800!important;letter-spacing:.04em!important;text-transform:uppercase!important;color:var(--pro-muted)!important;line-height:1.3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".nvg-stat b{font-size:17px!important;line-height:1.25!important;font-weight:850!important;color:var(--pro-text)!important;font-variant-numeric:tabular-nums!important;white-space:nowrap!important}",
    P + ".nvg-stat small{font-size:11px!important;line-height:1.3!important;color:var(--pro-muted)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".nvg-stat.now{border-color:var(--nvg-line)!important;background:linear-gradient(180deg,rgba(76,195,138,.14),transparent),var(--pro-surface-2)!important}",
    P + ".nvg-stat.now b{color:var(--nvg-line)!important}",
    P + ".nvg-trend-up{color:#1E8A52!important}",
    PD + ".nvg-trend-up{color:#7BD8AB!important}",
    P + ".nvg-trend-dn{color:#C0392B!important}",
    PD + ".nvg-trend-dn{color:#FF9D8F!important}",
    P + ".nvg-plot{position:relative!important;min-width:0!important;max-width:100%!important;border-radius:10px!important;touch-action:pan-y!important;cursor:crosshair!important;overflow:hidden!important;contain:layout paint!important;isolation:isolate!important;overflow-anchor:none!important}",
    P + ".nvg-plot:focus-visible{outline:2px solid var(--nvg-gold)!important;outline-offset:2px!important}",
    P + ".nvg-plot svg{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;aspect-ratio:640/216!important;max-height:220px!important}",
    P + ".nvg .nvg-grid{stroke:var(--pro-line)!important;stroke-width:1!important}",
    P + ".nvg .nvg-ax{fill:var(--pro-muted)!important;font:10px system-ui,sans-serif!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvg .nvg-mean{stroke:var(--nvg-gold)!important;stroke-width:1.3!important;stroke-dasharray:5 4!important}",
    P + ".nvg .nvg-mean-tx{fill:var(--nvg-gold)!important;font:700 10px system-ui,sans-serif!important}",
    P + ".nvg .nvg-area{fill:url(#nvg-grad)!important}",
    P + ".nvg .nvg-stop1{stop-color:var(--nvg-line)!important;stop-opacity:.32!important}",
    P + ".nvg .nvg-stop2{stop-color:var(--nvg-line)!important;stop-opacity:.02!important}",
    P + ".nvg .nvg-line{fill:none!important;stroke:var(--nvg-line)!important;stroke-width:2.4!important;stroke-linejoin:round!important;stroke-linecap:round!important}",
    P + ".nvg .nvg-end{fill:var(--pro-surface)!important;stroke:var(--nvg-line)!important;stroke-width:2.4!important}",
    P + ".nvg .nvg-end-tx{fill:var(--nvg-line)!important;font:800 12px system-ui,sans-serif!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvg .nvg-cross{stroke:var(--nvg-gold)!important;stroke-width:1.3!important;stroke-dasharray:3 3!important}",
    P + ".nvg .nvg-dot{fill:var(--nvg-gold)!important;stroke:var(--pro-surface)!important;stroke-width:2!important}",
    /* tooltip com largura e altura fixas: o texto muda, a caixa não —
       nada de expandir/encolher (e reflowing) a cada ponto */
    P + ".nvg-tip{position:absolute!important;left:0!important;top:0!important;z-index:5!important;width:min(248px,calc(100% - 16px))!important;height:72px!important;box-sizing:border-box!important;overflow:hidden!important;padding:7px 10px!important;border-radius:10px!important;background:var(--nvg-tip-bg)!important;color:var(--nvg-tip-tx)!important;box-shadow:0 8px 22px rgba(0,0,0,.28)!important;pointer-events:none!important;font-size:12px!important;line-height:1.45!important;will-change:transform!important}",
    P + ".nvg-tip b{display:block!important;font-size:13.5px!important;line-height:1.35!important;font-variant-numeric:tabular-nums!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".nvg-tip .nvg-tip-sub{display:-webkit-box!important;-webkit-box-orient:vertical!important;-webkit-line-clamp:2!important;height:34px!important;overflow:hidden!important;opacity:.78!important;font-size:11.5px!important;line-height:1.45!important;overflow-wrap:break-word!important}",
    /* leitura em exatamente 2 linhas reservadas, truncando com reticências:
       a altura do cartão é a mesma em qualquer ponto, sem empurrar o que
       está abaixo nem brigar com o scroll anchoring */
    P + ".nvg-read{margin:0!important;height:37px!important;min-height:37px!important;max-height:37px!important;overflow:hidden!important;font-size:12.5px!important;line-height:1.45!important;color:var(--pro-muted)!important;font-variant-numeric:tabular-nums!important;overflow-anchor:none!important}",
    P + ".nvg-read-1,.nvg-read-2{display:block!important;height:18px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".nvg-read b{color:var(--pro-text)!important}",
    P + ".nvg-empty{margin:0!important;padding:14px 12px!important;border:1px dashed var(--pro-line)!important;border-radius:10px!important;font-size:12.5px!important;line-height:1.55!important;color:var(--pro-muted)!important;text-align:center!important}",
    "@media(max-width:640px){" +
      P + ".nvg-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important}" +
      P + ".nvg-plot svg{max-height:190px!important}" +
      "}",
    "@media(prefers-reduced-motion:reduce){" +
      P + ".nvg *{transition:none!important;animation:none!important}" +
      "}",
  ];

  function ensureStyle() {
    if (document.getElementById("nv-graficos-css")) return;
    var st = document.createElement("style");
    st.id = "nv-graficos-css";
    st.textContent = R.join("\n");
    (document.body || document.head || document.documentElement).appendChild(st);
  }

  function fmtData(t) {
    if (!t) return "";
    var d = new Date(t);
    if (isNaN(d.getTime())) return "";
    function p(x) { return String(x).padStart(2, "0"); }
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + String(d.getFullYear()).slice(2) +
      " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function fmtDia(t) {
    if (!t) return "";
    var d = new Date(t);
    if (isNaN(d.getTime())) return "";
    function p(x) { return String(x).padStart(2, "0"); }
    return p(d.getDate()) + "/" + p(d.getMonth() + 1);
  }

  /* Fonte real das respostas, na ordem em que foram respondidas. */
  function respostasDoCartao(card) {
    if (card.closest(".an") && Array.isArray(window.ANA_ROWS)) {
      /* ANA_ROWS vem do filtro atual, da mais nova para a mais antiga. */
      return window.ANA_ROWS.slice().reverse()
        .sort(function (a, b) { return (a.t || 0) - (b.t || 0); })
        .map(function (r) {
          return { ok: !!r.ok, t: r.t || null, sn: r.sn || "", tn: r.tn || "" };
        });
    }
    try {
      /* LOG é o histórico completo do Meu desempenho (lexical global do
         HTML embutido; acessível a scripts seguintes pelo nome). */
      if (typeof LOG !== "undefined" && Array.isArray(LOG)) {
        return LOG.slice()
          .sort(function (a, b) { return (a.t || 0) - (b.t || 0); })
          .map(function (l) {
            var sn = "", tn = "";
            try {
              var sid = (typeof QSUBJ !== "undefined") ? QSUBJ[l.i] : null;
              var sb = sid && typeof sj === "function" ? sj(sid) : null;
              sn = sb ? sb.nome : "";
              var q = (typeof QS !== "undefined") ? QS[l.i] : null;
              var tp = q && typeof TOP !== "undefined"
                ? TOP.find(function (x) { return x.id === q.t; }) : null;
              tn = tp ? tp.nome : "";
            } catch (e) { /* sem nome, a leitura segue com data e média */ }
            return { ok: !!l.ok, t: l.t || null, sn: sn, tn: tn };
          });
      }
    } catch (e) { /* sem fonte: o cartão original fica como está */ }
    return null;
  }

  function serie(rows, win) {
    var pref = [0], pts = [], i, de, hits, den;
    for (i = 0; i < rows.length; i++) pref.push(pref[i] + (rows[i].ok ? 1 : 0));
    for (i = 0; i < rows.length; i++) {
      de = Math.max(0, i - win + 1);
      hits = pref[i + 1] - pref[de];
      den = i + 1 - de;
      pts.push({ k: i, hits: hits, den: den, pct: 100 * hits / den });
    }
    return pts;
  }

  function resumo(rows, pts, win) {
    var n = rows.length;
    var okTotal = rows.filter(function (r) { return r.ok; }).length;
    var atual = pts[n - 1];
    var mediaPeriodo = n ? 100 * okTotal / n : 0;
    var completos = pts.filter(function (p) { return p.den === win; });
    var base = completos.length ? completos : pts;
    var melhor = base.reduce(function (m, p) { return p.pct > m.pct ? p : m; }, base[0]);
    /* Tendência: acerto bruto do trecho recente contra o trecho anterior
       do mesmo tamanho (só com respostas suficientes dos dois lados). */
    var trecho = n >= 100 ? 50 : n >= 40 ? 20 : 0, tend = null;
    if (trecho) {
      var recentes = rows.slice(n - trecho);
      var anteriores = rows.slice(n - 2 * trecho, n - trecho);
      var pr = 100 * recentes.filter(function (r) { return r.ok; }).length / trecho;
      var pa = 100 * anteriores.filter(function (r) { return r.ok; }).length / trecho;
      tend = { trecho: trecho, dif: Math.round(pr - pa) };
    }
    return { n: n, atual: atual, mediaPeriodo: mediaPeriodo, melhor: melhor, tend: tend };
  }

  function montar(card, rows) {
    var h2 = card.querySelector(":scope > h2");
    if (!h2) return;
    /* tira o desenho antigo e o subtítulo antigo; o título fica */
    [].forEach.call(card.querySelectorAll(":scope > svg, :scope > p"), function (el) {
      el.remove();
    });
    var box = document.createElement("div");
    box.className = "nvg";
    box.setAttribute("data-nvg", "1");
    h2.insertAdjacentElement("afterend", box);

    var win = 10, sel = rows.length - 1, interagiu = false;

    function desenhar() {
      var n = rows.length;
      if (n < 3) {
        box.innerHTML =
          '<p class="nvg-empty">' +
          (n === 0
            ? "Ainda não há respostas neste filtro. Responda questões e a evolução aparece aqui."
            : "Você tem " + n + (n === 1 ? " resposta" : " respostas") +
              " neste filtro. Responda pelo menos 3 para ver a evolução do acerto.") +
          "</p>";
        return;
      }
      var pts = serie(rows, win);
      var rs = resumo(rows, pts, win);
      if (sel < 0 || sel >= n) sel = n - 1;

      var W = 640, H = 216, pl = 38, pr = 14, pt = 16, pb = 30;
      var x = function (k) { return pl + (n === 1 ? 0 : k * (W - pl - pr) / (n - 1)); };
      var y = function (v) { return H - pb - v * (H - pb - pt) / 100; };
      var d = pts.map(function (p, k) {
        return (k ? "L" : "M") + x(k).toFixed(1) + " " + y(p.pct).toFixed(1);
      }).join(" ");
      var area = d + " L" + x(n - 1).toFixed(1) + " " + y(0) +
        " L" + x(0).toFixed(1) + " " + y(0) + " Z";

      var g = "";
      [0, 25, 50, 75, 100].forEach(function (v) {
        g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v) + '" y2="' + y(v) +
          '" class="nvg-grid"/><text x="' + (pl - 6) + '" y="' + (y(v) + 3) +
          '" text-anchor="end" class="nvg-ax">' + v + "%</text>";
      });
      /* referência: média do período inteiro do filtro */
      var ym = y(rs.mediaPeriodo);
      g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + ym.toFixed(1) +
        '" y2="' + ym.toFixed(1) + '" class="nvg-mean"/>' +
        '<text x="' + (W - pr) + '" y="' + (ym - 5).toFixed(1) +
        '" text-anchor="end" class="nvg-mean-tx">média do período ' +
        Math.round(rs.mediaPeriodo) + "%</text>";
      g += '<path d="' + area + '" class="nvg-area"/><path d="' + d + '" class="nvg-line"/>';
      /* marcos do eixo x: nº da resposta (e data nas pontas, se houver) */
      var marcos = [0, Math.floor((n - 1) / 4), Math.floor((n - 1) / 2),
        Math.floor(3 * (n - 1) / 4), n - 1]
        .filter(function (k, i, a) { return a.indexOf(k) === i; });
      marcos.forEach(function (k) {
        var anc = k === 0 ? "start" : k === n - 1 ? "end" : "middle";
        var rot = k === 0 ? "1ª resposta" : k === n - 1 ? "resposta " + n : String(k + 1);
        var dia = (k === 0 || k === n - 1) ? fmtDia(rows[k].t) : "";
        g += '<text x="' + x(k).toFixed(1) + '" y="' + (H - 16) + '" text-anchor="' + anc +
          '" class="nvg-ax">' + rot + "</text>";
        if (dia) {
          g += '<text x="' + x(k).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="' + anc +
            '" class="nvg-ax">' + dia + "</text>";
        }
      });
      /* ponto atual em destaque, com o valor escrito */
      var fim = pts[n - 1];
      g += '<circle cx="' + x(n - 1).toFixed(1) + '" cy="' + y(fim.pct).toFixed(1) +
        '" r="4" class="nvg-end"/>' +
        '<text x="' + (x(n - 1) - 8).toFixed(1) + '" y="' + (y(fim.pct) - 9).toFixed(1) +
        '" text-anchor="end" class="nvg-end-tx">' + Math.round(fim.pct) + "%</text>";
      /* mira da interação */
      var ps = pts[sel];
      g += '<g class="nvg-mira" ' + (interagiu ? "" : 'style="display:none"') + ">" +
        '<line x1="' + x(sel).toFixed(1) + '" x2="' + x(sel).toFixed(1) + '" y1="' + pt +
        '" y2="' + (H - pb) + '" class="nvg-cross"/>' +
        '<circle cx="' + x(sel).toFixed(1) + '" cy="' + y(ps.pct).toFixed(1) +
        '" r="5" class="nvg-dot"/></g>';

      var tendHtml = rs.tend
        ? '<b class="' + (rs.tend.dif >= 2 ? "nvg-trend-up" : rs.tend.dif <= -2 ? "nvg-trend-dn" : "") + '">' +
          (rs.tend.dif >= 2 ? "▲ +" + rs.tend.dif + " p.p."
            : rs.tend.dif <= -2 ? "▼ " + rs.tend.dif + " p.p." : "estável") + "</b>" +
          "<small>últimas " + rs.tend.trecho + " vs. " + rs.tend.trecho + " anteriores</small>"
        : "<b>—</b><small>responda mais para medir</small>";

      box.innerHTML =
        '<div class="nvg-top">' +
          '<p class="nvg-sub">De cada <b>' + win + " respostas seguidas</b>, quantas você " +
          "acertou, em %. A linha sobe quando você acerta mais e desce quando erra mais.</p>" +
          '<div class="nvg-win" role="group" aria-label="Janela da média">' +
            [10, 20, 30].map(function (w) {
              return '<button type="button" data-win="' + w + '"' +
                (w === win ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') +
                (w > n && n >= 10 ? " disabled" : "") + ">" + w + "</button>";
            }).join("") +
          "</div>" +
        "</div>" +
        '<div class="nvg-stats">' +
          '<div class="nvg-stat now"><span>Acerto agora</span><b>' + Math.round(rs.atual.pct) +
            "%</b><small>" + rs.atual.hits + " de " + rs.atual.den + " últimas</small></div>" +
          '<div class="nvg-stat"><span>Média do período</span><b>' + Math.round(rs.mediaPeriodo) +
            "%</b><small>" + n + " respostas no filtro</small></div>" +
          '<div class="nvg-stat"><span>Melhor média</span><b>' + Math.round(rs.melhor.pct) +
            "%</b><small>na resposta " + (rs.melhor.k + 1) + "</small></div>" +
          '<div class="nvg-stat"><span>Tendência</span>' + tendHtml + "</div>" +
        "</div>" +
        '<div class="nvg-plot" tabindex="0" role="slider" ' +
          'aria-label="Gráfico da evolução do acerto. Use as setas para percorrer as respostas." ' +
          'aria-valuemin="1" aria-valuemax="' + n + '" aria-valuenow="' + (sel + 1) + '">' +
          '<svg viewBox="0 0 ' + W + " " + H + '" aria-hidden="true">' +
            '<defs><linearGradient id="nvg-grad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" class="nvg-stop1"/><stop offset="1" class="nvg-stop2"/>' +
            "</linearGradient></defs>" + g +
          "</svg>" +
          '<div class="nvg-tip" hidden><b class="nvg-tip-t"></b>' +
          '<span class="nvg-tip-sub"></span></div>' +
        "</div>" +
        '<p class="nvg-read"><span class="nvg-read-1"><b class="nvg-read-t"></b>' +
        '<span class="nvg-read-d"></span></span>' +
        '<span class="nvg-read-2"></span></p>';

      var plot = box.querySelector(".nvg-plot");
      var tip = box.querySelector(".nvg-tip");
      var read = box.querySelector(".nvg-read");

      function leitura(k) {
        var p = pts[k], r = rows[k];
        var partes = [];
        if (r.t) partes.push(fmtData(r.t));
        if (r.sn) partes.push(r.sn);
        if (r.tn && r.tn !== r.sn) partes.push(r.tn);
        partes.push(r.ok ? "essa resposta: certa" : "essa resposta: errada");
        return {
          titulo: "Resposta " + (k + 1) + " · " + Math.round(p.pct) + "%",
          detalhe: p.hits + " de " + p.den + " últimas",
          sub: partes.join(" · "),
        };
      }

      /* Elementos e nós de texto em cache: durante a interação só mudam
         nodeValue e atributos — nenhuma mutação de childList, então os
         MutationObservers dos runtimes nem acordam, e nada é remontado. */
      function noDeTexto(el) {
        if (!el.firstChild) el.appendChild(document.createTextNode(""));
        return el.firstChild;
      }
      var mira = box.querySelector(".nvg-mira");
      var miraLinha = mira ? mira.querySelector("line") : null;
      var miraPonto = mira ? mira.querySelector("circle") : null;
      var tipT = noDeTexto(box.querySelector(".nvg-tip-t"));
      var tipS = noDeTexto(box.querySelector(".nvg-tip-sub"));
      var readT = noDeTexto(box.querySelector(".nvg-read-t"));
      var readD = noDeTexto(box.querySelector(".nvg-read-d"));
      var read2 = noDeTexto(box.querySelector(".nvg-read-2"));
      var ultimoMostrado = null;

      function mostrar(k, comTip, rect) {
        k = Math.max(0, Math.min(n - 1, k));
        var chave = k + "|" + (comTip ? 1 : 0) + "|" + win;
        if (interagiu && chave === ultimoMostrado) return;
        /* única leitura de layout do quadro, antes de qualquer escrita */
        if (comTip && !rect) rect = plot.getBoundingClientRect();
        ultimoMostrado = chave;
        sel = k;
        interagiu = true;
        var p = pts[sel], L = leitura(sel);
        if (mira) {
          if (mira.hasAttribute("style")) mira.removeAttribute("style");
          miraLinha.setAttribute("x1", x(sel).toFixed(1));
          miraLinha.setAttribute("x2", x(sel).toFixed(1));
          miraPonto.setAttribute("cx", x(sel).toFixed(1));
          miraPonto.setAttribute("cy", y(p.pct).toFixed(1));
        }
        plot.setAttribute("aria-valuenow", String(sel + 1));
        plot.setAttribute("aria-valuetext",
          L.titulo + ", " + L.detalhe + (L.sub ? ", " + L.sub : ""));
        readT.nodeValue = L.titulo;
        readD.nodeValue = " — " + L.detalhe;
        read2.nodeValue = L.sub || "";
        if (comTip && rect && rect.width) {
          tipT.nodeValue = L.titulo + " · " + L.detalhe;
          tipS.nodeValue = L.sub || "";
          var px = x(sel) / W * rect.width;
          var py = y(p.pct) / H * rect.height;
          var metade = Math.min(248, rect.width - 16) / 2;
          px = Math.max(metade + 8, Math.min(rect.width - metade - 8, px));
          /* acima do ponto; perto do topo, abaixo; no meio, encostado no
             topo — sempre inteiro dentro do gráfico (72px de altura),
             movido só por transform, sem tocar no layout */
          tip.style.transform = py >= 92
            ? "translate3d(" + px.toFixed(1) + "px," + (py - 10).toFixed(1) +
              "px,0) translate(-50%,-100%)"
            : py <= rect.height - 94
              ? "translate3d(" + px.toFixed(1) + "px," + (py + 14).toFixed(1) +
                "px,0) translate(-50%,0)"
              : "translate3d(" + px.toFixed(1) + "px,8px,0) translate(-50%,0)";
          tip.hidden = false;
        } else {
          tip.hidden = true;
        }
      }

      function indiceDoPonteiro(rect, clientX) {
        if (!rect.width) return sel;
        var vx = (clientX - rect.left) / rect.width * W;
        var k = Math.round((vx - pl) / ((W - pl - pr) / Math.max(1, n - 1)));
        return Math.max(0, Math.min(n - 1, k));
      }

      /* pointermove coalescido: no máximo uma atualização por quadro,
         com a leitura de layout antes das escritas (sem thrashing) */
      var pendente = null, quadro = 0;
      function agendar(ev) {
        pendente = ev.clientX;
        if (quadro) return;
        quadro = requestAnimationFrame(function () {
          quadro = 0;
          if (pendente === null || !plot.isConnected) return;
          var rect = plot.getBoundingClientRect();
          var k = indiceDoPonteiro(rect, pendente);
          pendente = null;
          mostrar(k, true, rect);
        });
      }
      function esconderTip() {
        pendente = null;
        if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
        tip.hidden = true;
        ultimoMostrado = null;
      }

      plot.addEventListener("pointermove", agendar);
      plot.addEventListener("pointerdown", agendar);
      plot.addEventListener("pointerleave", esconderTip);
      plot.addEventListener("pointercancel", esconderTip);
      plot.addEventListener("focus", function () { mostrar(sel, false); });
      plot.addEventListener("keydown", function (ev) {
        var passo = ev.shiftKey ? 10 : 1, novo = null;
        if (ev.key === "ArrowLeft") novo = sel - passo;
        else if (ev.key === "ArrowRight") novo = sel + passo;
        else if (ev.key === "Home") novo = 0;
        else if (ev.key === "End") novo = n - 1;
        if (novo === null) return;
        ev.preventDefault();
        mostrar(novo, true);
      });

      [].forEach.call(box.querySelectorAll(".nvg-win button"), function (b) {
        b.addEventListener("click", function () {
          var w = Number(b.getAttribute("data-win"));
          if (!w || w === win) return;
          win = w;
          desenhar();
          /* o botão clicado foi remontado: devolve o foco ao equivalente
             sem rolar a tela (a leitura é mantida pelo desenhar) */
          var novo = box.querySelector('.nvg-win button[data-win="' + w + '"]');
          if (novo) {
            try { novo.focus({ preventScroll: true }); }
            catch (e) { novo.focus(); }
          }
        });
      });

      if (interagiu) {
        mostrar(sel, false);
      } else {
        var L0 = leitura(n - 1);
        readT.nodeValue = "Você está em " + Math.round(rs.atual.pct) + "%";
        readD.nodeValue = " (" + rs.atual.hits + " de " + rs.atual.den + " últimas)";
        read2.nodeValue = "Passe o mouse, toque ou use as setas para percorrer as " +
          n + " respostas.";
        plot.setAttribute("aria-valuetext", L0.titulo + ", " + L0.detalhe);
      }
    }

    desenhar();
  }

  function enhance() {
    var main = document.getElementById("main");
    if (!main) return;
    var cards = [].filter.call(
      main.querySelectorAll(".an .an-c, .dsh .dc"),
      function (card) {
        var h2 = card.querySelector(":scope > h2");
        return h2 && /evolu[cç][aã]o do acerto/i.test(h2.textContent || "") &&
          !card.querySelector(":scope > .nvg");
      }
    );
    if (!cards.length) return;
    ensureStyle();
    cards.forEach(function (card) {
      var rows = respostasDoCartao(card);
      if (!rows) return; /* sem fonte real, não inventa: fica o original */
      montar(card, rows);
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
      new MutationObserver(function (records) {
        /* mutação dentro do próprio gráfico (montagem, troca de janela)
           não é troca de tela/filtro: ignorar, para nunca remontar nem
           varrer o DOM por causa da própria interação */
        var relevante = records.some(function (r) {
          var t = r.target;
          var el = t && t.nodeType === 1 ? t : t && t.parentElement;
          return !(el && el.closest && el.closest(".nvg"));
        });
        if (!relevante || queued) return;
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
