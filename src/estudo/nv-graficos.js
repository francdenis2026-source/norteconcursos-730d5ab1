/* PF Charts: sistema de gráficos do Estudo PC-AC (Painel analítico .an e Meu desempenho .dsh).

   Um único desenho para linha e barras: mesma grade, mesmos eixos, mesma
   linguagem de hover/toque/teclado e o mesmo par claro/escuro, sem cores
   fixas no JS (os tokens vêm da tela). O que muda por gráfico é só a série.

   Fontes de dados:
   - linha (Evolução do acerto): ANA_ROWS no Painel analítico, LOG no
     Meu desempenho — a mesma série de antes (média móvel das últimas
     10/20/30 respostas), recalculada da fonte real.
   - barras (Respostas por dia/horário/semana): o HTML entrega as séries
     já prontas em <figure class="pf-chart" data-rows="...">; o runtime
     só desenha, sem repetir o cálculo.

   Interação e estabilidade: tooltip com largura e altura fixas, leitura
   com 2 linhas reservadas, atualização só de nós de texto e atributos
   durante a interação (zero mutação de childList), pointermove coalescido
   em requestAnimationFrame com uma leitura de layout por quadro e
   observador que ignora as próprias mutações. Teclado: setas, Home/End.
   Movimento reduzido: sem transição. */
(function () {
  if (window.__pfCharts) return;
  window.__pfCharts = 1;

  var NS = "http://www.w3.org/2000/svg";
  var N = ":not(#_)".repeat(200);
  var P = "html" + N + " body main ";
  var PD = "html.dark" + N + " body main ";

  var R = [
    /* cores do sistema: tokens da tela + só o que é exclusivo do gráfico */
    P + ".pfc{--pfc-tip-bg:var(--pf-text);--pfc-tip-tx:var(--pf-surface);display:grid!important;gap:7px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;overflow-anchor:none!important}",
    P + ".pfc *{box-sizing:border-box!important}",
    PD + ".pfc{--pfc-tip-bg:var(--pf-text);--pfc-tip-tx:var(--pf-surface)}",

    P + ".pfc__head{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:6px 10px!important;min-width:0!important}",
    P + ".pfc__sub{margin:0!important;flex:1 1 200px!important;min-width:0!important;font-size:12px!important;line-height:1.45!important;color:var(--pf-muted)!important}",
    P + ".pfc__sub b{color:var(--pf-text)!important}",
    P + ".pfc__legend{display:inline-flex!important;flex:none!important;align-items:center!important;gap:12px!important;font-size:11px!important;font-weight:650!important;color:var(--pf-muted)!important}",
    P + ".pfc__legend span{display:inline-flex!important;align-items:center!important;gap:5px!important}",
    P + ".pfc__legend i{width:9px!important;height:9px!important;border-radius:3px!important;display:inline-block!important}",
    P + ".pfc__legend i.ok{background:var(--pf-ok)!important}",
    P + ".pfc__legend i.err{background:var(--pf-err)!important}",

    P + ".pfc__controls{display:inline-flex!important;flex:none!important;gap:2px!important;padding:2px!important;border:1px solid var(--pf-line)!important;border-radius:999px!important;background:var(--pf-surface-2)!important}",
    P + ".pfc__controls button{appearance:none!important;border:0!important;background:transparent!important;color:var(--pf-muted)!important;font:inherit!important;font-size:12px!important;font-weight:700!important;line-height:1!important;padding:6px 11px!important;border-radius:999px!important;cursor:pointer!important;font-variant-numeric:tabular-nums!important}",
    P + ".pfc__controls button.on{background:var(--pf-accent)!important;color:var(--pf-on-accent)!important}",
    P + ".pfc__controls button:disabled{opacity:.4!important;cursor:default!important}",
    P + ".pfc__controls button:focus-visible{outline:2px solid var(--pf-accent)!important;outline-offset:1px!important}",

    P + ".pfc__stats{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;min-width:0!important}",
    P + ".pfc__stat{display:grid!important;gap:0!important;align-content:start!important;min-width:0!important;padding:6px 9px!important;border:1px solid var(--pf-line)!important;border-radius:10px!important;background:var(--pf-surface-2)!important}",
    P + ".pfc__stat span{font-size:9.5px!important;font-weight:800!important;letter-spacing:.04em!important;text-transform:uppercase!important;color:var(--pf-muted)!important;line-height:1.3!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".pfc__stat b{font-size:17px!important;line-height:1.25!important;font-weight:850!important;color:var(--pf-text)!important;font-variant-numeric:tabular-nums!important;white-space:nowrap!important}",
    P + ".pfc__stat small{font-size:11px!important;line-height:1.3!important;color:var(--pf-muted)!important;white-space:normal!important;overflow-wrap:anywhere!important}",
    P + ".pfc__stat--now{border-color:var(--pf-accent)!important;background:linear-gradient(180deg,var(--pf-accent-soft),transparent),var(--pf-surface-2)!important}",
    P + ".pfc__stat--now b{color:var(--pf-accent-strong)!important}",
    P + ".pfc__stat b.up{color:var(--pf-ok)!important}",
    P + ".pfc__stat b.dn{color:var(--pf-err)!important}",

    P + ".pfc__plot{position:relative!important;min-width:0!important;max-width:100%!important;border-radius:10px!important;touch-action:pan-y!important;overflow:hidden!important;contain:layout paint!important;isolation:isolate!important;overflow-anchor:none!important}",
    P + ".pfc--line .pfc__plot{cursor:crosshair!important}",
    P + ".pfc__plot:focus-visible{outline:2px solid var(--pf-accent)!important;outline-offset:2px!important}",
    P + ".pfc__plot svg{display:block!important;width:100%!important;height:auto!important}",
    P + ".pfc--line .pfc__plot svg{aspect-ratio:640/216!important;max-height:220px!important}",
    P + ".pfc--bars .pfc__plot svg{aspect-ratio:640/236!important;max-height:250px!important}",

    P + ".pfc .pfc-grid{stroke:var(--pf-line)!important;stroke-width:1!important;stroke-dasharray:2 6!important}",
    P + ".pfc .pfc-axis{fill:var(--pf-muted)!important;font:11px Inter,system-ui,sans-serif!important;font-variant-numeric:tabular-nums!important}",
    P + ".pfc .pfc-mean{stroke:var(--pf-gold)!important;stroke-width:1.2!important;stroke-dasharray:5 4!important}",
    P + ".pfc .pfc-mean-tx{fill:var(--pf-gold)!important;font-weight:750!important}",
    P + ".pfc .pfc-line{fill:none!important;stroke:var(--pf-accent)!important;stroke-width:2.6!important;stroke-linejoin:round!important;stroke-linecap:round!important}",
    P + ".pfc .pfc-stop1{stop-color:var(--pf-accent)!important;stop-opacity:.16!important}",
    P + ".pfc .pfc-stop2{stop-color:var(--pf-accent)!important;stop-opacity:.02!important}",
    P + ".pfc .pfc-end{fill:var(--pf-surface)!important;stroke:var(--pf-accent)!important;stroke-width:2.4!important}",
    P + ".pfc .pfc-end-tx{fill:var(--pf-accent-strong)!important;font:700 12px Inter,system-ui,sans-serif!important;font-variant-numeric:tabular-nums!important}",
    P + ".pfc .pfc-cross{stroke:var(--pf-gold)!important;stroke-width:1.2!important;stroke-dasharray:3 3!important}",
    P + ".pfc .pfc-dot{fill:var(--pf-accent)!important;stroke:var(--pf-surface)!important;stroke-width:2!important}",
    P + ".pfc .pfc-hitband{fill:var(--pf-accent-soft)!important;opacity:0!important;transition:opacity .12s!important}",
    P + ".pfc .pfc-hitband.on{opacity:1!important}",
    P + ".pfc .pfc-bar-ok{fill:var(--pf-ok)!important;transition:filter .12s!important}",
    P + ".pfc .pfc-bar-err{fill:var(--pf-err)!important;transition:filter .12s!important}",
    P + ".pfc .pfc-zero{fill:var(--pf-line)!important}",
    P + ".pfc .pfc-bar-mid{fill:var(--pf-gold)!important}",
    P + ".pfc .pfc-col{transition:opacity .14s!important}",
    P + ".pfc .pfc-col[data-dim='1']{opacity:.45!important}",
    P + ".pfc .pfc-tag{fill:var(--pf-text)!important;font:700 11px Inter,system-ui,sans-serif!important;font-variant-numeric:tabular-nums!important}",
    P + ".pfc .pfc-line-raw{fill:none!important;stroke:var(--pf-accent)!important;stroke-width:1.2!important;opacity:.32!important;stroke-linejoin:round!important}",

    /* tooltip com largura e altura fixas: o texto muda, a caixa não */
    P + ".pfc__tip{position:absolute!important;left:0!important;top:0!important;z-index:5!important;width:min(232px,calc(100% - 16px))!important;height:72px!important;box-sizing:border-box!important;overflow:hidden!important;padding:7px 10px!important;border-radius:10px!important;background:var(--pfc-tip-bg)!important;color:var(--pfc-tip-tx)!important;box-shadow:0 8px 22px rgba(0,0,0,.28)!important;pointer-events:none!important;font-size:12px!important;line-height:1.45!important;will-change:transform!important}",
    P + ".pfc__tip b{display:block!important;font-size:13.5px!important;line-height:1.35!important;font-variant-numeric:tabular-nums!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".pfc__tip .pfc__tip-sub{display:-webkit-box!important;-webkit-box-orient:vertical!important;-webkit-line-clamp:2!important;height:34px!important;overflow:hidden!important;opacity:.8!important;font-size:11.5px!important;line-height:1.45!important;overflow-wrap:break-word!important}",

    /* leitura em exatamente 2 linhas reservadas: a altura do cartão não muda */
    P + ".pfc__read{margin:0!important;height:37px!important;min-height:37px!important;max-height:37px!important;overflow:hidden!important;font-size:12.5px!important;line-height:1.45!important;color:var(--pf-muted)!important;font-variant-numeric:tabular-nums!important;overflow-anchor:none!important}",
    P + ".pfc__read-1,.pfc__read-2{display:block!important;height:18px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}",
    P + ".pfc__read b{color:var(--pf-text)!important}",

    P + ".pfc__sortbar{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px 12px!important;margin:2px 0 8px!important}",
    P + ".pfc__badge{display:inline-block!important;margin-left:8px!important;padding:1px 8px!important;border-radius:999px!important;font-style:normal!important;font-size:10.5px!important;font-weight:800!important;letter-spacing:.03em!important;text-transform:uppercase!important;background:var(--pf-gold)!important;color:var(--pf-surface)!important;vertical-align:middle!important}",
    P + ".pfc__hint{font-size:11.5px!important;color:var(--pf-muted)!important}",
    P + "[data-prio='1']{box-shadow:inset 3px 0 0 var(--pf-gold)!important;border-radius:8px!important}",
    P + ".dm[data-prio='1'],.hb li[data-prio='1']{background:var(--pf-accent-soft)!important}",
    P + ".pfc__empty{margin:0!important;padding:14px 12px!important;border:1px dashed var(--pf-line)!important;border-radius:10px!important;font-size:12.5px!important;line-height:1.55!important;color:var(--pf-muted)!important;text-align:center!important}",
    "@media(max-width:640px){" + P + ".pfc__stats{grid-template-columns:repeat(2,minmax(0,1fr))!important}" + P + ".pfc__plot svg{min-height:170px!important}" + P + ".pfc__sub{font-size:11.5px!important}}",
    "@media(prefers-reduced-motion:reduce){.pfc *{transition:none!important;animation:none!important}}"
  ];

  function ensureStyle() {
    if (document.getElementById("pf-charts-css")) return;
    var st = document.createElement("style");
    st.id = "pf-charts-css";
    st.textContent = R.join("\n");
    (document.body || document.head || document.documentElement).appendChild(st);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function noDeTexto(node) {
    if (!node.firstChild) node.appendChild(document.createTextNode(""));
    return node.firstChild;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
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
  function niceMax(max) { return Math.max(1, Math.ceil(max / 4)) * 4; }

  /* Curva monotônica (Fritsch–Carlson): passa exatamente pelos pontos e
     não cria falsos picos entre eles, então a forma continua honesta. */
  function monotonePath(pts) {
    var n = pts.length;
    if (!n) return "";
    if (n === 1) return "M" + pts[0].x.toFixed(2) + " " + pts[0].y.toFixed(2);
    if (n === 2) return "M" + pts[0].x.toFixed(2) + " " + pts[0].y.toFixed(2) +
      " L" + pts[1].x.toFixed(2) + " " + pts[1].y.toFixed(2);
    var dx = [], dy = [], m = [], i;
    for (i = 0; i < n - 1; i++) {
      dx[i] = pts[i + 1].x - pts[i].x;
      dy[i] = pts[i + 1].y - pts[i].y;
      m[i] = dx[i] ? dy[i] / dx[i] : 0;
    }
    var t = [m[0]];
    for (i = 1; i < n - 1; i++) {
      if (m[i - 1] * m[i] <= 0) t[i] = 0;
      else {
        var w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1];
        t[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
      }
    }
    t[n - 1] = m[n - 2];
    var d = "M" + pts[0].x.toFixed(2) + " " + pts[0].y.toFixed(2);
    for (i = 0; i < n - 1; i++) {
      var h = dx[i] || 1;
      d += " C" + (pts[i].x + h / 3).toFixed(2) + " " + (pts[i].y + t[i] * h / 3).toFixed(2) +
        " " + (pts[i + 1].x - h / 3).toFixed(2) + " " + (pts[i + 1].y - t[i + 1] * h / 3).toFixed(2) +
        " " + pts[i + 1].x.toFixed(2) + " " + pts[i + 1].y.toFixed(2);
    }
    return d;
  }

  /* Remove o subtítulo antigo entre o título e o gráfico e devolve o título
     que governa esta figura (um cartão pode ter dois gráficos). */
  function governar(fig) {
    var card = fig.closest(".an-c, .dc");
    var p = fig.previousElementSibling;
    while (p && p.tagName !== "H2") p = p.previousElementSibling;
    var h2 = p || (card ? card.querySelector(":scope > h2") : null);
    var cursor = h2 ? h2.nextElementSibling : (card ? card.firstElementChild : null);
    while (cursor && cursor !== fig) {
      var nxt = cursor.nextElementSibling;
      if (cursor.tagName === "P") cursor.remove();
      cursor = nxt;
    }
    return h2;
  }

  /* ---------- linha: evolução do acerto ---------- */
  function fonteDeLinhas(scope) {
    if (scope === "an" && Array.isArray(window.ANA_ROWS)) {
      return window.ANA_ROWS.slice().reverse()
        .sort(function (a, b) { return (a.t || 0) - (b.t || 0); })
        .map(function (r) { return { ok: !!r.ok, t: r.t || null, sn: r.sn || "", tn: r.tn || "" }; });
    }
    if (scope === "dsh" && typeof LOG !== "undefined" && Array.isArray(LOG)) {
      return (Array.isArray(window.DASH_ROWS) ? window.DASH_ROWS : LOG).slice()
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

  function tendHtml(tend) {
    if (!tend) return "<b>—</b><small>responda mais para medir</small>";
    var cls = tend.dif >= 2 ? " up" : tend.dif <= -2 ? " dn" : "";
    var txt = tend.dif >= 2 ? "▲ +" + tend.dif + " p.p."
      : tend.dif <= -2 ? "▼ " + tend.dif + " p.p." : "estável";
    return '<b class="' + cls.trim() + '">' + txt + "</b><small>últimas " +
      tend.trecho + " vs. " + tend.trecho + " anteriores</small>";
  }

  function montarLinha(fig) {
    var scope = fig.closest(".an") ? "an" : "dsh";
    var rows = fonteDeLinhas(scope);
    if (!rows || rows.length < 3) {
      var msg = !rows || !rows.length
        ? "Ainda não há respostas neste filtro. Responda questões e a evolução aparece aqui."
        : "Você tem " + rows.length + (rows.length === 1 ? " resposta" : " respostas") +
          " neste filtro. Responda pelo menos 3 para ver a evolução do acerto.";
      governar(fig);
      fig.replaceWith(el("p", "pfc__empty", msg));
      return;
    }
    var box = el("div", "pfc pfc--line");
    var win = 10, sel = rows.length - 1, interagiu = false, uid = 0, montado = false;

    function desenhar() {
      var n = rows.length;
      var pts = serie(rows, win);
      var rs = resumo(rows, pts, win);
      if (sel < 0 || sel >= n) sel = n - 1;
      box.innerHTML = "";

      var W = 640, H = 216, pl = 38, pr = 14, pt = 16, pb = 30;
      var x = function (k) { return pl + (n === 1 ? 0 : k * (W - pl - pr) / (n - 1)); };
      var y = function (v) { return H - pb - v * (H - pb - pt) / 100; };

      var head = el("div", "pfc__head");
      var sub = el("p", "pfc__sub");
      sub.innerHTML = "De cada <b>" + win + " respostas seguidas</b>, quantas você acertou, em %. A linha sobe quando você acerta mais e desce quando erra mais." +
        (n > 60 ? " <b>Linha forte:</b> tendência suavizada · <b>linha fina:</b> valor exato a cada resposta." : "");
      var ctrl = el("div", "pfc__controls");
      ctrl.setAttribute("role", "group");
      ctrl.setAttribute("aria-label", "Janela da média");
      [10, 20, 30].forEach(function (w) {
        var b = el("button", w === win ? "on" : "");
        b.type = "button";
        b.setAttribute("data-win", String(w));
        b.setAttribute("aria-pressed", w === win ? "true" : "false");
        if (w > n && n >= 10) b.disabled = true;
        b.textContent = String(w);
        ctrl.appendChild(b);
      });
      head.appendChild(sub);
      head.appendChild(ctrl);
      box.appendChild(head);

      var stats = el("div", "pfc__stats");
      var nowStat = el("div", "pfc__stat pfc__stat--now");
      nowStat.innerHTML = "<span>Acerto agora</span><b>" + Math.round(rs.atual.pct) +
        "%</b><small>" + rs.atual.hits + " de " + rs.atual.den + " últimas</small>";
      var medStat = el("div", "pfc__stat");
      medStat.innerHTML = "<span>Média do período</span><b>" + Math.round(rs.mediaPeriodo) +
        "%</b><small>" + n + " respostas no filtro</small>";
      var bestStat = el("div", "pfc__stat");
      bestStat.innerHTML = "<span>Melhor média</span><b>" + Math.round(rs.melhor.pct) +
        "%</b><small>na resposta " + (rs.melhor.k + 1) + "</small>";
      var tendStat = el("div", "pfc__stat");
      tendStat.innerHTML = "<span>Tendência</span>" + tendHtml(rs.tend);
      [nowStat, medStat, bestStat, tendStat].forEach(function (s) { stats.appendChild(s); });
      box.appendChild(stats);

      var plot = el("div", "pfc__plot");
      plot.tabIndex = 0;
      plot.setAttribute("role", "slider");
      plot.setAttribute("aria-label", "Gráfico da evolução do acerto. Use as setas para percorrer as respostas.");
      plot.setAttribute("aria-valuemin", "1");
      plot.setAttribute("aria-valuemax", String(n));
      plot.setAttribute("aria-valuenow", String(sel + 1));

      var svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      svg.setAttribute("aria-hidden", "true");
      var gid = "pfc-grad-" + (++uid);
      var defs = document.createElementNS(NS, "defs");
      var grad = document.createElementNS(NS, "linearGradient");
      grad.setAttribute("id", gid);
      grad.setAttribute("x1", "0"); grad.setAttribute("y1", "0");
      grad.setAttribute("x2", "0"); grad.setAttribute("y2", "1");
      var s1 = document.createElementNS(NS, "stop");
      s1.setAttribute("offset", "0"); s1.setAttribute("class", "pfc-stop1");
      var s2 = document.createElementNS(NS, "stop");
      s2.setAttribute("offset", "1"); s2.setAttribute("class", "pfc-stop2");
      grad.appendChild(s1); grad.appendChild(s2);
      defs.appendChild(grad);
      svg.appendChild(defs);

      var ptsXY = pts.map(function (p, k) { return { x: x(k), y: y(p.pct) }; });
      var raw = monotonePath(ptsXY), suave = n > 60;
      var rad = Math.max(2, Math.round(n / 45));
      var ptsT = suave ? ptsXY.map(function (q, k) {
        var de = Math.max(0, k - rad), ate = Math.min(n - 1, k + rad), tot = 0, c = 0, j;
        for (j = de; j <= ate; j++) { tot += pts[j].pct; c++; }
        return { x: q.x, y: y(tot / c) };
      }) : ptsXY;
      var d = monotonePath(ptsT);
      var area = d + " L" + ptsXY[n - 1].x.toFixed(1) + " " + y(0).toFixed(1) +
        " L" + ptsXY[0].x.toFixed(1) + " " + y(0).toFixed(1) + " Z";
      var g = "";
      [0, 25, 50, 75, 100].forEach(function (v) {
        g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(v).toFixed(1) +
          '" y2="' + y(v).toFixed(1) + '" class="pfc-grid"/>';
        g += '<text x="' + (pl - 6) + '" y="' + (y(v) + 3).toFixed(1) +
          '" text-anchor="end" class="pfc-axis">' + v + "%</text>";
      });
      var ym = y(rs.mediaPeriodo);
      g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + ym.toFixed(1) +
        '" y2="' + ym.toFixed(1) + '" class="pfc-mean"/>';
      var meanY = ym < 34 ? ym + 13 : ym - 6;
      g += '<text x="' + (pl + 6) + '" y="' + meanY.toFixed(1) +
        '" class="pfc-axis pfc-mean-tx">média ' + Math.round(rs.mediaPeriodo) + "%</text>";
      g += '<path d="' + area + '" fill="url(#' + gid + ')" class="pfc-area"/>';
      if (suave) g += '<path d="' + raw + '" class="pfc-line-raw"/>';
      g += '<path d="' + d + '" class="pfc-line"/>';
      [0, Math.floor((n - 1) / 4), Math.floor((n - 1) / 2), Math.floor(3 * (n - 1) / 4), n - 1]
        .filter(function (k, i, a) { return a.indexOf(k) === i; })
        .forEach(function (k) {
          var anc = k === 0 ? "start" : k === n - 1 ? "end" : "middle";
          var rot = k === 0 ? "1ª resposta" : k === n - 1 ? "resposta " + n : String(k + 1);
          g += '<text x="' + x(k).toFixed(1) + '" y="' + (H - 16) + '" text-anchor="' + anc +
            '" class="pfc-axis">' + rot + "</text>";
          var dia = (k === 0 || k === n - 1) ? fmtDia(rows[k].t) : "";
          if (dia) g += '<text x="' + x(k).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="' + anc +
            '" class="pfc-axis">' + dia + "</text>";
        });
      var fim = pts[n - 1];
      g += '<circle cx="' + x(n - 1).toFixed(1) + '" cy="' + y(fim.pct).toFixed(1) +
        '" r="4" class="pfc-end"/>';
      g += '<text x="' + (x(n - 1) - 9).toFixed(1) + '" y="' + (y(fim.pct) < 30 ? y(fim.pct) + 16 : y(fim.pct) - 10).toFixed(1) +
        '" text-anchor="end" class="pfc-end-tx">' + Math.round(fim.pct) + "%</text>";
      var ps = pts[sel];
      g += '<g class="pfc-mira"' + (interagiu ? "" : ' style="display:none"') + ">" +
        '<line x1="' + x(sel).toFixed(1) + '" x2="' + x(sel).toFixed(1) + '" y1="' + pt +
        '" y2="' + (H - pb) + '" class="pfc-cross"/>' +
        '<circle cx="' + x(sel).toFixed(1) + '" cy="' + y(ps.pct).toFixed(1) +
        '" r="5" class="pfc-dot"/></g>';
      svg.innerHTML = g;

      var tip = el("div", "pfc__tip");
      tip.hidden = true;
      tip.innerHTML = '<b class="pfc__tip-t"></b><span class="pfc__tip-sub"></span>';
      plot.appendChild(svg);
      plot.appendChild(tip);
      box.appendChild(plot);

      var read = el("p", "pfc__read");
      read.innerHTML = '<span class="pfc__read-1"><b class="pfc__read-t"></b>' +
        '<span class="pfc__read-d"></span></span><span class="pfc__read-2"></span>';
      box.appendChild(read);

      if (!montado) { fig.replaceWith(box); montado = true; }

      var mira = box.querySelector(".pfc-mira");
      var miraLinha = mira ? mira.querySelector("line") : null;
      var miraPonto = mira ? mira.querySelector("circle") : null;
      var tipT = noDeTexto(box.querySelector(".pfc__tip-t"));
      var tipS = noDeTexto(box.querySelector(".pfc__tip-sub"));
      var readT = noDeTexto(box.querySelector(".pfc__read-t"));
      var readD = noDeTexto(box.querySelector(".pfc__read-d"));
      var read2 = noDeTexto(box.querySelector(".pfc__read-2"));
      var ultimo = null;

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
          sub: partes.join(" · ")
        };
      }
      function mostrar(k, comTip, rect) {
        k = Math.max(0, Math.min(n - 1, k));
        var chave = k + "|" + (comTip ? 1 : 0) + "|" + win;
        if (interagiu && chave === ultimo) return;
        if (comTip && !rect) rect = plot.getBoundingClientRect();
        ultimo = chave;
        sel = k;
        interagiu = true;
        var p = pts[sel], L = leitura(sel);
        if (mira) {
          mira.removeAttribute("style");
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
          var metade = Math.min(232, rect.width - 16) / 2;
          px = Math.max(metade + 8, Math.min(rect.width - metade - 8, px));
          tip.style.transform = py >= 92
            ? "translate3d(" + px.toFixed(1) + "px," + (py - 10).toFixed(1) + "px,0) translate(-50%,-100%)"
            : py <= rect.height - 94
              ? "translate3d(" + px.toFixed(1) + "px," + (py + 14).toFixed(1) + "px,0) translate(-50%,0)"
              : "translate3d(" + px.toFixed(1) + "px,8px,0) translate(-50%,0)";
          tip.hidden = false;
        } else tip.hidden = true;
      }
      function indice(rect, clientX) {
        if (!rect.width) return sel;
        var vx = (clientX - rect.left) / rect.width * W;
        var k = Math.round((vx - pl) / ((W - pl - pr) / Math.max(1, n - 1)));
        return Math.max(0, Math.min(n - 1, k));
      }
      var pendente = null, quadro = 0;
      function agendar(ev) {
        pendente = ev.clientX;
        if (quadro) return;
        quadro = requestAnimationFrame(function () {
          quadro = 0;
          if (pendente === null || !plot.isConnected) return;
          var rect = plot.getBoundingClientRect();
          var k = indice(rect, pendente);
          pendente = null;
          mostrar(k, true, rect);
        });
      }
      function esconderTip() {
        pendente = null;
        if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
        tip.hidden = true;
        ultimo = null;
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
      [].forEach.call(box.querySelectorAll(".pfc__controls button"), function (b) {
        b.addEventListener("click", function () {
          var w = Number(b.getAttribute("data-win"));
          if (!w || w === win) return;
          win = w;
          desenhar();
          var novo = box.querySelector('.pfc__controls button[data-win="' + w + '"]');
          if (novo) {
            try { novo.focus({ preventScroll: true }); } catch (e) { novo.focus(); }
          }
        });
      });
      if (interagiu) mostrar(sel, false);
      else {
        var L0 = leitura(n - 1);
        readT.nodeValue = "Você está em " + Math.round(rs.atual.pct) + "%";
        readD.nodeValue = " (" + rs.atual.hits + " de " + rs.atual.den + " últimas)";
        read2.nodeValue = "Passe o mouse, toque ou use as setas para percorrer as " + n + " respostas.";
        plot.setAttribute("aria-valuetext", L0.titulo + ", " + L0.detalhe);
      }
    }

    desenhar();
  }

  /* ---------- barras: acertos e erros por período ---------- */
  function montarBarras(fig) {
    var rows;
    try { rows = JSON.parse(fig.getAttribute("data-rows") || "[]"); } catch (e) { rows = []; }
    if (!Array.isArray(rows)) rows = [];
    rows = rows.map(function (r) {
      return { l: String(r.l == null ? "" : r.l), a: Number(r.a) || 0, e: Number(r.e) || 0 };
    });
    var label = fig.getAttribute("data-label") || "";
    var sub = fig.getAttribute("data-sub") || "";
    governar(fig);
    if (!rows.length) {
      fig.replaceWith(el("p", "pfc__empty", "Sem respostas neste período."));
      return;
    }
    var n = rows.length;
    var totA = 0, totE = 0, ativos = 0, melhor = -1, melhorV = 0;
    rows.forEach(function (r, i) {
      totA += r.a; totE += r.e;
      if (r.a + r.e > 0) ativos++;
      if (r.a + r.e > melhorV) { melhorV = r.a + r.e; melhor = i; }
    });
    var tot = totA + totE;
    var porHora = /hora/i.test(label);
    var unidade = porHora ? "hora" : /semana/i.test(label) ? "dia da semana" : "dia";
    var modo = "qtd";          /* qtd = contagem | pct = % de acerto por barra */
    var sel = -1, ultimo = null;

    var box = el("div", "pfc pfc--bars");

    var head = el("div", "pfc__head");
    if (sub) { var s = el("p", "pfc__sub"); s.textContent = sub; head.appendChild(s); }
    var ctrl = el("div", "pfc__controls");
    ctrl.setAttribute("role", "group");
    ctrl.setAttribute("aria-label", "Tipo de valor");
    ctrl.innerHTML = '<button type="button" class="on" data-m="qtd" aria-pressed="true">Quantidade</button>' +
      '<button type="button" data-m="pct" aria-pressed="false">% de acerto</button>';
    head.appendChild(ctrl);
    box.appendChild(head);

    var stats = el("div", "pfc__stats");
    var taxa = tot ? Math.round(100 * totA / tot) : 0;
    var media = ativos ? Math.round(tot / ativos) : 0;
    function st(cls, t, b, small) {
      var d = el("div", "pfc__stat" + (cls ? " " + cls : ""));
      d.innerHTML = "<span>" + t + "</span><b>" + b + "</b><small>" + small + "</small>";
      return d;
    }
    stats.appendChild(st("pfc__stat--now", "Respostas", tot.toLocaleString("pt-BR"), ativos + " de " + n + " com respostas"));
    stats.appendChild(st("", "Acerto", taxa + "%", totA + " acertos · " + totE + " erros"));
    stats.appendChild(st("", "Média por " + unidade, String(media), "nos períodos com respostas"));
    stats.appendChild(st("", "Pico", melhor >= 0 ? String(melhorV) : "—", melhor >= 0 ? rows[melhor].l + (porHora ? " h" : "") : "sem respostas"));
    box.appendChild(stats);

    var legend = el("div", "pfc__legend");
    legend.innerHTML = '<span><i class="ok"></i>acertos</span><span><i class="err"></i>erros</span>';
    box.appendChild(legend);

    var W = 640, H = 236, pl = 42, pr = 10, pt = 18, pb = 26;
    var iw = W - pl - pr, ih = H - pt - pb, base = pt + ih;
    var step = iw / n;
    var bw = Math.max(1, Math.min(34, step * .62));
    var x = function (k) { return pl + step * k + step / 2; };
    var maxQ = niceMax(Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.a + r.e; }))));
    var max = maxQ;
    var y = function (v) { return base - v * (ih / max); };

    var plot = el("div", "pfc__plot");
    plot.tabIndex = 0;
    plot.setAttribute("role", "group");
    plot.setAttribute("aria-label", (label || "Gráfico de respostas") + ". Use as setas para percorrer.");
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("aria-hidden", "true");
    var tip = el("div", "pfc__tip");
    tip.hidden = true;
    tip.innerHTML = '<b class="pfc__tip-t"></b><span class="pfc__tip-sub"></span>';
    plot.appendChild(svg);
    plot.appendChild(tip);
    box.appendChild(plot);

    var read = el("p", "pfc__read");
    read.setAttribute("aria-live", "polite");
    read.innerHTML = '<span class="pfc__read-1"><b class="pfc__read-t"></b>' +
      '<span class="pfc__read-d"></span></span><span class="pfc__read-2"></span>';
    box.appendChild(read);

    fig.replaceWith(box);

    var tipT = noDeTexto(box.querySelector(".pfc__tip-t"));
    var tipS = noDeTexto(box.querySelector(".pfc__tip-sub"));
    var readT = noDeTexto(box.querySelector(".pfc__read-t"));
    var readD = noDeTexto(box.querySelector(".pfc__read-d"));
    var read2 = noDeTexto(box.querySelector(".pfc__read-2"));

    function desenhar() {
      max = modo === "pct" ? 100 : maxQ;
      var g = "";
      var passo = 4;
      for (var k = 0; k <= passo; k++) {
        var v = max / passo * k, yy = y(v);
        g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy.toFixed(1) +
          '" y2="' + yy.toFixed(1) + '" class="pfc-grid"/>';
        g += '<text x="' + (pl - 6) + '" y="' + (yy + 3).toFixed(1) +
          '" text-anchor="end" class="pfc-axis">' + Math.round(v) + (modo === "pct" ? "%" : "") + "</text>";
      }
      if (modo === "pct" && tot) {
        g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(taxa).toFixed(1) + '" y2="' + y(taxa).toFixed(1) + '" class="pfc-mean"/>';
        g += '<text x="' + (W - pr) + '" y="' + (y(taxa) - 4).toFixed(1) + '" text-anchor="end" class="pfc-axis pfc-mean-tx">média ' + taxa + "%</text>";
      }
      g += '<rect class="pfc-hitband" x="0" y="' + pt + '" width="0" height="' + ih + '" rx="6"/>';
      var sparse = Math.max(1, Math.ceil(n / 12));
      rows.forEach(function (r, i) {
        var cx = x(i), bx = cx - bw / 2, t = r.a + r.e;
        var ha, he;
        if (modo === "pct") { ha = t ? r.a / t * 100 * (ih / max) : 0; he = 0; }
        else { ha = r.a * (ih / max); he = r.e * (ih / max); }
        var cls = modo === "pct" ? (t && r.a / t >= .7 ? "pfc-bar-ok" : t && r.a / t >= .5 ? "pfc-bar-mid" : "pfc-bar-err") : "pfc-bar-ok";
        g += '<g class="pfc-col" data-i="' + i + '">';
        if (he) g += '<rect class="pfc-bar-err" x="' + bx.toFixed(1) + '" y="' + (base - he - ha - 1).toFixed(1) +
          '" width="' + bw.toFixed(1) + '" height="' + he.toFixed(1) + '" rx="3"/>';
        if (ha) g += '<rect class="' + cls + '" x="' + bx.toFixed(1) + '" y="' + (base - ha).toFixed(1) +
          '" width="' + bw.toFixed(1) + '" height="' + ha.toFixed(1) + '" rx="3"/>';
        if (!ha && !he) g += '<rect class="pfc-zero" x="' + bx.toFixed(1) + '" y="' + (base - 2).toFixed(1) +
          '" width="' + bw.toFixed(1) + '" height="2" rx="1"/>';
        g += "</g>";
        if (step >= 22 && t && (modo === "pct" || i === melhor)) {
          var topo = base - ha - he;
          g += '<text x="' + cx.toFixed(1) + '" y="' + (topo - 5).toFixed(1) + '" text-anchor="middle" class="pfc-tag">' +
            (modo === "pct" ? Math.round(100 * r.a / t) + "%" : t) + "</text>";
        }
        if (i % sparse === 0) g += '<text x="' + cx.toFixed(1) + '" y="' + (H - 8) +
          '" text-anchor="middle" class="pfc-axis">' + r.l + "</text>";
      });
      svg.innerHTML = g;
      if (sel >= 0) marcar(sel);
    }

    function marcar(k) {
      var band = svg.querySelector(".pfc-hitband");
      if (band) {
        band.setAttribute("x", (x(k) - step / 2).toFixed(1));
        band.setAttribute("width", step.toFixed(1));
        band.setAttribute("class", "pfc-hitband on");
      }
      [].forEach.call(svg.querySelectorAll(".pfc-col"), function (c) {
        c.setAttribute("data-dim", c.getAttribute("data-i") === String(k) ? "0" : "1");
      });
    }
    function desmarcar() {
      var band = svg.querySelector(".pfc-hitband");
      if (band) band.setAttribute("class", "pfc-hitband");
      [].forEach.call(svg.querySelectorAll(".pfc-col"), function (c) { c.removeAttribute("data-dim"); });
    }

    function leitura(k) {
      var r = rows[k], t = r.a + r.e;
      var nome = porHora ? r.l + " h" : r.l;
      return {
        titulo: nome + " · " + t + (t === 1 ? " resposta" : " respostas"),
        detalhe: r.a + " acertos · " + r.e + " erros",
        sub: t ? Math.round(100 * r.a / t) + "% de acerto" : "sem respostas"
      };
    }
    function mostrar(k, comTip, rect) {
      k = Math.max(0, Math.min(n - 1, k));
      var chave = k + "|" + (comTip ? 1 : 0) + "|" + modo;
      if (chave === ultimo && sel === k) return;
      if (comTip && !rect) rect = plot.getBoundingClientRect();
      ultimo = chave;
      sel = k;
      var L = leitura(k);
      marcar(k);
      readT.nodeValue = L.titulo;
      readD.nodeValue = " — " + L.detalhe;
      read2.nodeValue = L.sub;
      if (comTip && rect && rect.width) {
        tipT.nodeValue = L.titulo;
        tipS.nodeValue = L.detalhe + " · " + L.sub;
        var r = rows[k], t = r.a + r.e;
        var px = x(k) / W * rect.width;
        var alt = modo === "pct" ? (t ? 100 * r.a / t : 0) : t;
        var py = (t ? y(alt) : base) / H * rect.height;
        var metade = Math.min(232, rect.width - 16) / 2;
        px = Math.max(metade + 8, Math.min(rect.width - metade - 8, px));
        tip.style.transform = py >= 92
          ? "translate3d(" + px.toFixed(1) + "px," + (py - 10).toFixed(1) + "px,0) translate(-50%,-100%)"
          : py <= rect.height - 94
            ? "translate3d(" + px.toFixed(1) + "px," + (py + 14).toFixed(1) + "px,0) translate(-50%,0)"
            : "translate3d(" + px.toFixed(1) + "px,8px,0) translate(-50%,0)";
        tip.hidden = false;
      } else tip.hidden = true;
    }
    function limpar() {
      ultimo = null;
      sel = -1;
      desmarcar();
      tip.hidden = true;
      readT.nodeValue = (label || "Respostas") + " · " + tot + " respostas";
      readD.nodeValue = " — " + totA + " acertos · " + totE + " erros";
      read2.nodeValue = tot
        ? Math.round(100 * totA / tot) + "% de acerto. Passe o mouse ou toque em uma barra para ver o detalhe."
        : "";
    }
    function indice(rect, clientX) {
      if (!rect.width) return sel < 0 ? 0 : sel;
      var vx = (clientX - rect.left) / rect.width * W;
      var k = Math.floor((vx - pl) / step);
      return Math.max(0, Math.min(n - 1, k));
    }
    var pendente = null, quadro = 0;
    function agendar(ev) {
      pendente = ev.clientX;
      if (quadro) return;
      quadro = requestAnimationFrame(function () {
        quadro = 0;
        if (pendente === null || !plot.isConnected) return;
        var rect = plot.getBoundingClientRect();
        var k = indice(rect, pendente);
        pendente = null;
        mostrar(k, true, rect);
      });
    }
    function cancelar() {
      pendente = null;
      if (quadro) { cancelAnimationFrame(quadro); quadro = 0; }
      limpar();
    }
    plot.addEventListener("pointermove", agendar);
    plot.addEventListener("pointerdown", agendar);
    plot.addEventListener("pointerleave", cancelar);
    plot.addEventListener("pointercancel", cancelar);
    plot.addEventListener("focus", function () { mostrar(sel < 0 ? (melhor >= 0 ? melhor : n - 1) : sel, false); });
    plot.addEventListener("blur", limpar);
    plot.addEventListener("keydown", function (ev) {
      var passo = ev.shiftKey ? 10 : 1, novo = null;
      if (ev.key === "ArrowLeft") novo = (sel < 0 ? n - 1 : sel) - passo;
      else if (ev.key === "ArrowRight") novo = (sel < 0 ? n - 1 : sel) + passo;
      else if (ev.key === "Home") novo = 0;
      else if (ev.key === "End") novo = n - 1;
      else if (ev.key === "Escape") { limpar(); return; }
      if (novo === null) return;
      ev.preventDefault();
      mostrar(novo, false);
    });
    [].forEach.call(ctrl.querySelectorAll("button"), function (b) {
      b.addEventListener("click", function () {
        var m = b.getAttribute("data-m");
        if (m === modo) return;
        modo = m;
        [].forEach.call(ctrl.querySelectorAll("button"), function (o) {
          var on = o === b;
          o.className = on ? "on" : "";
          o.setAttribute("aria-pressed", on ? "true" : "false");
        });
        ultimo = null;
        desenhar();
        if (sel >= 0) mostrar(sel, false);
      });
    });
    desenhar();
    limpar();
  }


  /* ---------- listas por disciplina: ordenar e destacar prioridade ---------- */
  function lerLinha(node, tipo) {
    var pct = 0, n = 0, t;
    if (tipo === "dm") {
      t = (node.querySelector("b") || {}).textContent || "";
      pct = parseInt(t, 10) || 0;
      var m = /(\d+)\s*\/\s*(\d+)/.exec(t);
      n = m ? Number(m[2]) : 0;
    } else {
      pct = parseInt(((node.querySelector(".hb-v b") || {}).textContent || ""), 10) || 0;
      var mm = /(\d+)\s*resp/.exec((node.querySelector(".hb-v small") || {}).textContent || "");
      n = mm ? Number(mm[1]) : 0;
    }
    return { pct: pct, n: n };
  }
  function montarOrdem(card, tipo) {
    if (card.getAttribute("data-pfs")) return;
    var h2 = card.querySelector(":scope > h2");
    var rows = tipo === "dm"
      ? [].slice.call(card.querySelectorAll(":scope > .dm"))
      : [].slice.call(card.querySelectorAll("ul.hb > li"));
    if (rows.length < 2 || !h2) return;
    card.setAttribute("data-pfs", "1");
    ensureStyle();
    var host = tipo === "dm" ? card : rows[0].parentElement;
    var info = rows.map(function (r, i) { var v = lerLinha(r, tipo); v.i = i; v.node = r; return v; });
    var pior = info.filter(function (x) { return x.n >= 3; })
      .sort(function (a, b) { return a.pct - b.pct || b.n - a.n; })[0];
    if (pior && pior.pct < 70) {
      pior.node.setAttribute("data-prio", "1");
      pior.node.setAttribute("title", "Prioridade de reforço: menor acerto com 3 ou mais respostas");
      var alvo = pior.node.querySelector(tipo === "dm" ? "span" : ".hb-l");
      if (alvo) { var tag = el("em", "pfc__badge", "Reforçar"); alvo.appendChild(tag); }
    }
    var ctrl = el("div", "pfc__controls pfc__sort");
    ctrl.setAttribute("role", "group");
    ctrl.setAttribute("aria-label", "Ordenar disciplinas");
    var opts = [["pior", "Menor acerto"], ["melhor", "Maior acerto"], ["n", "Mais respostas"]];
    opts.forEach(function (o) {
      var b = el("button", ""); b.type = "button"; b.setAttribute("data-o", o[0]);
      b.setAttribute("aria-pressed", "false"); b.textContent = o[1]; ctrl.appendChild(b);
    });
    var wrap = el("div", "pfc__sortbar");
    wrap.appendChild(ctrl);
    var legenda = el("span", "pfc__hint", "A etiqueta Reforçar marca a disciplina de menor acerto (3 ou mais respostas).");
    wrap.appendChild(legenda);
    if (tipo === "dm") card.insertBefore(wrap, h2.nextElementSibling);
    else host.parentNode.insertBefore(wrap, host);
    function aplicar(o) {
      var ord = info.slice().sort(function (a, b) {
        if (o === "pior") return a.pct - b.pct || b.n - a.n || a.i - b.i;
        if (o === "melhor") return b.pct - a.pct || b.n - a.n || a.i - b.i;
        return b.n - a.n || a.pct - b.pct || a.i - b.i;
      });
      ord.forEach(function (x) { host.appendChild(x.node); });
      [].forEach.call(ctrl.querySelectorAll("button"), function (b) {
        var on = b.getAttribute("data-o") === o;
        b.className = on ? "on" : ""; b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    ctrl.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button");
      if (b) aplicar(b.getAttribute("data-o"));
    });
    /* a ordem original (por bloco) é mantida até o aluno escolher */
  }

  function enhance() {
    var main = document.getElementById("main");
    if (!main) return;
    [].forEach.call(main.querySelectorAll(".dsh .dc"), function (c) {
      var h = c.querySelector(":scope > h2");
      if (h && /^por mat[eé]ria$/i.test((h.textContent || "").trim())) montarOrdem(c, "dm");
    });
    [].forEach.call(main.querySelectorAll(".an .an-c"), function (c) {
      var h = c.querySelector(":scope > h2");
      if (h && /acerto por disciplina/i.test(h.textContent || "")) montarOrdem(c, "hb");
    });
    var figs = [].slice.call(
      main.querySelectorAll(".an .an-c figure.pf-chart, .dsh .dc figure.pf-chart")
    );
    if (!figs.length) return;
    ensureStyle();
    figs.forEach(function (fig) {
      var card = fig.closest(".an-c, .dc");
      var h2 = card ? card.querySelector(":scope > h2") : null;
      if (!h2) return;
      var kind = fig.getAttribute("data-kind");
      if (kind === "line") {
        if (/evolu[cç][aã]o do acerto/i.test(h2.textContent || "")) montarLinha(fig);
        else fig.remove();
      } else if (kind === "bars") {
        montarBarras(fig);
      }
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
        /* mutação dentro do próprio gráfico (interação, troca de janela)
           não é troca de tela/filtro: ignorar, para nunca remontar */
        var relevante = records.some(function (r) {
          var t = r.target;
          var node = t && t.nodeType === 1 ? t : t && t.parentElement;
          return !(node && node.closest && node.closest(".pfc"));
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
