/* Modo Simulado · Investigador PC-AC: reconstrução profissional e funcional.

   Avaliação antes de mudar (print do Franc + código de vSim/simStart/simFull):
   - Tudo funcionava: Matéria (#sMat: "todas" = Específicas misturadas ou uma
     disciplina), Nº de questões (#sN: 10/20/30/60), Minutos por questão
     (#sT: 1–10, com stepper −/+ que dispara input/change), interruptor
     #sExc (exclui questões já acertadas de verdade, via hit()) e
     "Começar simulado" (simStart: sorteia, cronômetro = questões × minutos).
     Simulados completos 1–5 (simFull) montam 100 questões na distribuição
     do edital (24 básicas, 16 jurídicas, 60 específicas), 5 h, nota em
     pontos (específicas valem 2, teto 160) e a última nota já fica guardada
     (SIMR/localStorage) — só aparecia miúda no botão e no title.
   - O que estava feio: hero com justify-content:flex-end deixando a metade
     superior vazia; formulário solto sem título nem resumo do que vai
     começar; texto de apoio do interruptor escondido por camada legada;
     simulados completos como 5 botões cinza colados num cartão vazio.

   Reconstrução sem mudar regra, sorteio, cronômetro, correção, distribuição
   nem ações — ids/handlers/valores dos controles preservados:
   - Apresentação no topo do hero (sem vão), fatos da prova em cartões e a
     distribuição 24/16/60 em mini-barra nas cores dos blocos.
   - Formulário como cartão de configuração com título e RESUMO VIVO
     derivado só dos controles: matéria, nº de questões, minutos por
     questão, tempo total estimado e regra de não repetir, atualizando ao
     mudar qualquer controle (o aluno sabe o que vai começar).
   - Simulados completos como cartões 1–5 com composição visual, nota
     guardada quando já feitos e ação clara; sem nota inventada.

   Mesmo padrão dos runtimes irmãos (nv-blocos/nv-labs/nv-desempenho/
   nv-previsao): camada CSS final com especificidade gerada, realce
   idempotente via MutationObserver, inerte onde não há a tela de
   configuração do simulado (a prova em andamento não é tocada). */
(function () {
  if (window.__nvSimulado) return;
  window.__nvSimulado = 1;

  var N = ":not(#_)".repeat(170);
  var P = "html" + N + " body main ";
  var PD = "html.dark" + N + " body main ";

  var R = [
    /* ---------- estrutura: painel equilibrado, sem metade vazia ---------- */
    P + "section.nvsim{display:grid!important;grid-template-columns:minmax(0,1.08fr) minmax(320px,1fr)!important;gap:0!important;border:1px solid var(--pro-line)!important;border-radius:18px!important;overflow:hidden!important;background:var(--pro-surface)!important;min-height:0!important;width:100%!important;min-width:0!important;padding:0!important;box-shadow:0 10px 30px rgba(5,10,18,.14)!important}",
    P + ".nvsim .sm-hero{display:flex!important;flex-direction:column!important;justify-content:flex-start!important;gap:12px!important;min-height:0!important;padding:26px 28px!important;color:#fff!important;background-size:cover!important;background-position:center!important}",
    P + ".nvsim .sm-eyebrow{display:inline-flex!important;align-self:flex-start!important;padding:3px 11px!important;border:1px solid rgba(229,184,94,.55)!important;border-radius:999px!important;background:rgba(10,16,24,.45)!important;font-size:11px!important;font-weight:800!important;letter-spacing:.07em!important;text-transform:uppercase!important;color:#E5B85E!important}",
    P + ".nvsim .sm-hero h1{margin:0!important;font-size:32px!important;line-height:1.12!important;font-weight:850!important;letter-spacing:-.01em!important;color:#fff!important}",
    P + ".nvsim .sm-hero>p{margin:0!important;max-width:520px!important;font-size:14px!important;line-height:1.55!important;color:#D7E1EC!important}",
    P + ".nvsim .sm-facts{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;margin:2px 0 0!important;padding:0!important;list-style:none!important}",
    P + ".nvsim .sm-facts li{display:grid!important;gap:1px!important;padding:10px 12px!important;border:1px solid rgba(255,255,255,.2)!important;border-radius:12px!important;background:rgba(10,16,24,.5)!important;backdrop-filter:blur(4px)!important}",
    P + ".nvsim .sm-facts b{font-size:19px!important;line-height:1.1!important;font-weight:850!important;color:#fff!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvsim .sm-facts span{font-size:11px!important;line-height:1.3!important;color:#B9C6D4!important}",

    /* distribuição da prova real em mini-barra (cores dos blocos) */
    P + ".nvsim-dist{display:grid!important;gap:7px!important;margin-top:auto!important;padding:13px 14px!important;border:1px solid rgba(255,255,255,.18)!important;border-radius:12px!important;background:rgba(10,16,24,.5)!important;backdrop-filter:blur(4px)!important}",
    P + ".nvsim-dist-t{font-size:11px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#E5B85E!important}",
    P + ".nvsim-bar{display:flex!important;height:10px!important;border-radius:99px!important;overflow:hidden!important;background:rgba(255,255,255,.14)!important}",
    P + ".nvsim-bar i{display:block!important;height:100%!important}",
    P + ".nvsim-bar .b{background:#E5B85E!important}.nvsim-bar .j{background:#9AA8F5!important}.nvsim-bar .e{background:#4CC38A!important}",
    P + ".nvsim-leg{display:flex!important;flex-wrap:wrap!important;gap:5px 16px!important;font-size:12px!important;color:#D7E1EC!important}",
    P + ".nvsim-leg span{display:inline-flex!important;align-items:center!important;gap:6px!important;white-space:nowrap!important}",
    P + ".nvsim-leg i{width:9px!important;height:9px!important;border-radius:3px!important;flex:none!important}",
    P + ".nvsim-leg .b{background:#E5B85E!important}.nvsim-leg .j{background:#9AA8F5!important}.nvsim-leg .e{background:#4CC38A!important}",
    P + ".nvsim-leg b{color:#fff!important;font-variant-numeric:tabular-nums!important}",

    /* ---------- cartão de configuração ---------- */
    P + ".nvsim .sm-form{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;align-content:start!important;gap:14px 12px!important;padding:26px 26px 24px!important;background:var(--pro-surface)!important;min-width:0!important}",
    P + ".nvsim-form-t{grid-column:1/-1!important;display:grid!important;gap:2px!important}",
    P + ".nvsim-form-t b{font-size:16.5px!important;font-weight:850!important;color:var(--pro-text)!important}",
    P + ".nvsim-form-t span{font-size:12.5px!important;line-height:1.45!important;color:var(--pro-muted)!important}",
    P + ".nvsim .sm-wide{grid-column:1/-1!important}",
    P + ".nvsim .sm-f{display:grid!important;gap:6px!important;min-width:0!important;font-size:12px!important;font-weight:750!important;letter-spacing:.02em!important;color:var(--pro-muted)!important}",
    P + ".nvsim .sm-f select," + P + ".nvsim .sm-f input[type=number]{width:100%!important;min-height:46px!important;margin:0!important;padding:0 12px!important;border:1px solid var(--pro-line)!important;border-radius:11px!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font:inherit!important;font-size:14.5px!important;font-weight:650!important}",
    P + ".nvsim .sm-f select:focus-visible," + P + ".nvsim .sm-f input[type=number]:focus-visible{outline:2px solid #E5B85E!important;outline-offset:1px!important}",
    P + ".nvsim .ncs{display:flex!important;width:100%!important;min-height:46px!important;border:1px solid var(--pro-line)!important;border-radius:11px!important;overflow:hidden!important;background:var(--pro-surface-2)!important}",
    P + ".nvsim .ncs>button{flex:none!important;width:46px!important;min-height:46px!important;border:0!important;background:transparent!important;color:var(--pro-text)!important;font-size:19px!important;font-weight:800!important;cursor:pointer!important}",
    P + ".nvsim .ncs>button:hover{background:rgba(229,184,94,.16)!important}",
    P + ".nvsim .ncs input[type=number]{flex:1 1 auto!important;min-width:0!important;border:0!important;border-radius:0!important;background:transparent!important;text-align:center!important}",
    P + ".nvsim .sm-sw{display:flex!important;gap:12px!important;align-items:center!important;padding:12px 14px!important;border:1px solid var(--pro-line)!important;border-radius:12px!important;background:var(--pro-surface-2)!important;cursor:pointer!important}",
    P + ".nvsim .sm-sw b{display:block!important;font-size:13.5px!important;line-height:1.35!important;color:var(--pro-text)!important}",
    P + ".nvsim .sm-sw small{display:block!important;margin-top:1px!important;font-size:12px!important;line-height:1.4!important;color:var(--pro-muted)!important}",
    P + ".nvsim .sm-sw i{flex:none!important;width:40px!important;height:23px!important;border-radius:999px!important;background:var(--pro-line)!important;position:relative!important;transition:background .15s!important}",
    P + ".nvsim .sm-sw i::after{content:\"\"!important;position:absolute!important;left:3px!important;top:3px!important;width:17px!important;height:17px!important;border-radius:50%!important;background:#fff!important;transition:transform .15s!important}",
    P + ".nvsim .sm-sw input:checked+i{background:#2F9E63!important}",
    P + ".nvsim .sm-sw input:checked+i::after{transform:translateX(17px)!important}",
    P + ".nvsim .sm-sw input:focus-visible+i{outline:2px solid #E5B85E!important;outline-offset:2px!important}",

    /* resumo vivo da configuração */
    P + ".nvsim-resumo{grid-column:1/-1!important;display:grid!important;gap:8px!important;padding:13px 14px!important;border:1px solid rgba(184,134,11,.5)!important;border-radius:12px!important;background:linear-gradient(90deg,rgba(229,184,94,.14),transparent 75%),var(--pro-surface-2)!important}",
    P + ".nvsim-resumo-t{font-size:11px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#8A6408!important}",
    PD + ".nvsim-resumo-t{color:#E5B85E!important}",
    P + ".nvsim-resumo-l{display:flex!important;flex-wrap:wrap!important;gap:6px!important}",
    P + ".nvsim-resumo-l span{padding:3px 11px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;background:var(--pro-surface)!important;color:var(--pro-text)!important;font-size:12.5px!important;font-weight:700!important;white-space:nowrap!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvsim-resumo-l span.total{border-color:rgba(184,134,11,.6)!important;background:rgba(229,184,94,.18)!important;font-weight:850!important}",
    P + ".nvsim .sm-go{grid-column:1/-1!important;min-height:52px!important;height:auto!important;border:none!important;border-radius:13px!important;background:#E5B85E!important;color:#231A05!important;font-size:16px!important;font-weight:850!important;cursor:pointer!important;box-shadow:0 6px 18px rgba(184,134,11,.3)!important}",
    P + ".nvsim .sm-go:hover{background:#EFC878!important}",
    P + ".nvsim .sm-go:focus-visible{outline:2px solid #E5B85E!important;outline-offset:2px!important}",

    /* ---------- simulados completos como cartões ---------- */
    P + ".nvsim-full{grid-column:1/-1!important;margin:14px 0 0!important;padding:18px 20px!important;border:1px solid var(--pro-line)!important;border-radius:18px!important;background:var(--pro-surface)!important;box-shadow:0 10px 30px rgba(5,10,18,.1)!important;min-width:0!important}",
    P + ".nvsim-full>b{display:block!important;font-size:17px!important;font-weight:850!important;color:var(--pro-text)!important}",
    P + ".nvsim-full>p.muted{margin:5px 0 0!important;max-width:860px!important;font-size:13px!important;line-height:1.55!important;color:var(--pro-muted)!important;display:block!important}",
    P + ".nvsim-full .cart{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:10px!important;margin:14px 0 0!important}",
    P + ".nvsim-full .cart button{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:7px!important;min-height:0!important;padding:14px!important;border:1px solid var(--pro-line)!important;border-radius:14px!important;background:var(--pro-surface-2)!important;color:var(--pro-text)!important;font:inherit!important;text-align:left!important;cursor:pointer!important;transition:border-color .15s,transform .15s,background .15s!important}",
    P + ".nvsim-full .cart button:hover{border-color:rgba(184,134,11,.65)!important;background:linear-gradient(180deg,rgba(229,184,94,.12),transparent 70%),var(--pro-surface-2)!important;transform:translateY(-2px)!important}",
    P + ".nvsim-full .cart button:focus-visible{outline:2px solid #E5B85E!important;outline-offset:2px!important}",
    P + ".nvsim-full .cart button.fe{border-color:rgba(47,158,99,.55)!important}",
    P + ".nvsim-num{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:34px!important;height:34px!important;border-radius:50%!important;border:1px solid rgba(184,134,11,.6)!important;background:rgba(229,184,94,.16)!important;color:#8A6408!important;font-size:16px!important;font-weight:850!important;font-variant-numeric:tabular-nums!important}",
    PD + ".nvsim-num{color:#E5B85E!important}",
    P + ".nvsim-full .cart button.fe .nvsim-num{border-color:rgba(47,158,99,.6)!important;background:rgba(76,195,138,.16)!important;color:#177245!important}",
    PD + ".nvsim-full .cart button.fe .nvsim-num{color:#7BD8AB!important}",
    P + ".nvsim-nome{font-size:15px!important;font-weight:850!important;line-height:1.25!important}",
    P + ".nvsim-meta{font-size:12px!important;line-height:1.4!important;color:var(--pro-muted)!important;font-variant-numeric:tabular-nums!important}",
    P + ".nvsim-nota{display:inline-flex!important;align-self:flex-start!important;padding:2px 10px!important;border-radius:999px!important;background:rgba(76,195,138,.16)!important;color:#177245!important;font-size:12px!important;font-weight:800!important;font-variant-numeric:tabular-nums!important}",
    PD + ".nvsim-nota{color:#7BD8AB!important}",
    P + ".nvsim-semnota{display:inline-flex!important;align-self:flex-start!important;padding:2px 10px!important;border:1px solid var(--pro-line)!important;border-radius:999px!important;color:var(--pro-muted)!important;font-size:12px!important;font-weight:700!important}",
    P + ".nvsim-cta{margin-top:auto!important;padding-top:4px!important;font-size:13px!important;font-weight:850!important;color:#8A6408!important}",
    PD + ".nvsim-cta{color:#E5B85E!important}",

    /* ---------- celular/tablet: empilha, controles tocáveis ---------- */
    "@media(max-width:900px){" +
      P + "section.nvsim{grid-template-columns:minmax(0,1fr)!important}" +
      P + ".nvsim .sm-hero{padding:20px!important}" +
      P + ".nvsim-dist{margin-top:4px!important}" +
      P + ".nvsim-full .cart{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))!important}" +
      "}",
    "@media(max-width:560px){" +
      P + ".nvsim .sm-hero{padding:16px!important}" +
      P + ".nvsim .sm-hero h1{font-size:25px!important}" +
      P + ".nvsim .sm-facts{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}" +
      P + ".nvsim .sm-facts li{padding:8px!important}" +
      P + ".nvsim .sm-facts b{font-size:16px!important}" +
      P + ".nvsim .sm-form{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;padding:16px!important}" +
      P + ".nvsim-full{padding:14px!important}" +
      P + ".nvsim-full .cart{grid-template-columns:repeat(2,minmax(0,1fr))!important}" +
      P + ".nvsim-resumo-l span{white-space:normal!important}" +
      "}",
    "@media(prefers-reduced-motion:reduce){" +
      P + ".nvsim *{transition:none!important;animation:none!important}" +
      "}",
  ];

  function ensureStyle() {
    if (document.getElementById("nv-simulado-css")) return;
    var st = document.createElement("style");
    st.id = "nv-simulado-css";
    st.textContent = R.join("\n");
    (document.body || document.head || document.documentElement).appendChild(st);
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* mini-barra da distribuição do edital: 24 básicas, 16 jurídicas,
     60 específicas (mesmos números do texto e de SIM_COMP) */
  function distBar() {
    var bar = el("span", "nvsim-bar");
    bar.setAttribute("aria-hidden", "true");
    [["b", 24], ["j", 16], ["e", 60]].forEach(function (p) {
      var i = el("i", p[0]);
      i.style.width = p[1] + "%";
      bar.appendChild(i);
    });
    return bar;
  }

  function distLegenda() {
    var leg = el("div", "nvsim-leg");
    [["b", "24", "básicas"], ["j", "16", "jurídicas"], ["e", "60", "específicas"]].forEach(function (p) {
      var s = el("span");
      s.appendChild(el("i", p[0]));
      s.appendChild(el("b", null, p[1]));
      s.appendChild(document.createTextNode(p[2]));
      leg.appendChild(s);
    });
    return leg;
  }

  function fmtTotal(min) {
    if (min < 60) return min + " min";
    var h = Math.floor(min / 60), m = min % 60;
    return m ? h + " h " + m + " min" : h + " h";
  }

  /* resumo vivo: só lê os controles existentes, sem tocar nos valores */
  function atualizarResumo(form) {
    var box = form.querySelector(".nvsim-resumo-l");
    if (!box) return;
    var mat = form.querySelector("#sMat");
    var nEl = form.querySelector("#sN");
    var tEl = form.querySelector("#sT");
    var exc = form.querySelector("#sExc");
    var n = nEl ? +nEl.value || 0 : 0;
    var mins = tEl ? +tEl.value || 3 : 3;
    if (mins < 1) mins = 1;
    if (mins > 10) mins = 10;
    var matTxt = "Todas as Específicas";
    if (mat && mat.value !== "todas") {
      var opt = mat.options && mat.options[mat.selectedIndex];
      matTxt = opt ? opt.textContent.trim() : mat.value;
    }
    box.textContent = "";
    box.appendChild(el("span", null, matTxt));
    box.appendChild(el("span", null, n + " questões"));
    box.appendChild(el("span", null, mins + " min por questão"));
    box.appendChild(el("span", "total", "Tempo total: " + fmtTotal(n * mins)));
    box.appendChild(el("span", null,
      exc && exc.checked ? "Sem repetir as que já acertei" : "Pode repetir questões já acertadas"));
  }

  function enhanceForm(form) {
    if (!form.querySelector(".nvsim-form-t")) {
      var t = el("div", "nvsim-form-t");
      t.appendChild(el("b", null, "Configure seu simulado"));
      t.appendChild(el("span", null,
        "Escolha a matéria, a quantidade e o ritmo. O cronômetro usa o tempo total abaixo."));
      form.insertBefore(t, form.firstChild);
    }
    var go = form.querySelector(".sm-go");
    if (go && !form.querySelector(".nvsim-resumo")) {
      var r = el("div", "nvsim-resumo");
      r.setAttribute("aria-live", "polite");
      r.appendChild(el("span", "nvsim-resumo-t", "Você vai começar"));
      r.appendChild(el("div", "nvsim-resumo-l"));
      form.insertBefore(r, go);
    }
    if (!form.getAttribute("data-nvsim")) {
      form.setAttribute("data-nvsim", "1");
      form.addEventListener("input", function () { atualizarResumo(form); });
      form.addEventListener("change", function () { atualizarResumo(form); });
    }
    atualizarResumo(form);
  }

  function enhanceFull(card) {
    card.classList.add("nvsim-full");
    var btns = card.querySelectorAll(".cart button:not([data-nvsim])");
    [].forEach.call(btns, function (btn, idx) {
      var txt = btn.textContent;
      var mNome = txt.match(/Simulado\s*(\d+)/i);
      var num = mNome ? mNome[1] : String(idx + 1);
      var mNota = txt.match(/(\d+)\s*\/\s*160/);
      btn.setAttribute("data-nvsim", "1");
      btn.textContent = "";
      btn.appendChild(el("span", "nvsim-num", num));
      btn.appendChild(el("span", "nvsim-nome", "Simulado " + num));
      btn.appendChild(el("span", "nvsim-meta", "100 questões · 5 h · nota em pontos (específicas valem 2)"));
      btn.appendChild(distBar());
      btn.appendChild(el("span", "nvsim-meta", "24 básicas · 16 jurídicas · 60 específicas"));
      if (mNota) {
        btn.appendChild(el("span", "nvsim-nota", "Última nota: " + mNota[1] + "/160"));
      } else {
        btn.appendChild(el("span", "nvsim-semnota", "Ainda não feito"));
      }
      btn.appendChild(el("span", "nvsim-cta", mNota ? "Refazer simulado →" : "Começar simulado →"));
    });
  }

  function enhance() {
    var main = document.getElementById("main") || document.body;
    if (!main) return;
    var form = main.querySelector("form.sm-form #sMat");
    if (!form) return; /* inerte fora da tela de configuração */
    var section = form.closest ? form.closest("section.sm") : null;
    if (!section) return;
    ensureStyle();
    section.classList.add("nvsim");

    var hero = section.querySelector(".sm-hero");
    if (hero && !hero.querySelector(".nvsim-dist")) {
      var d = el("div", "nvsim-dist");
      d.appendChild(el("span", "nvsim-dist-t", "Distribuição da prova real · 100 questões"));
      d.appendChild(distBar());
      d.appendChild(distLegenda());
      hero.appendChild(d);
    }

    enhanceForm(form.closest("form"));

    var cards = section.querySelectorAll(":scope > .card");
    [].forEach.call(cards, function (card) {
      if (card.querySelector(".cart button")) enhanceFull(card);
    });
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      try { enhance(); } catch (e) {}
    });
  }

  function boot() {
    try { enhance(); } catch (e) {}
    var target = document.getElementById("main") || document.body;
    if (target && window.MutationObserver) {
      new MutationObserver(schedule).observe(target, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
