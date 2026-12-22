/* Receptor da TV. Escrito em ES5: navegador de televisão antiga não entende a sintaxe nova.
   Recebe comandos pelo canal em tempo real e mostra vídeo ou texto. Todo texto entra por
   textContent, nunca como HTML. */
(function () {
  "use strict";
  var body = document.body;
  function $(id) { return document.getElementById(id); }
  function store(key, value) {
    try {
      if (value === undefined) return sessionStorage.getItem(key);
      if (value === null) sessionStorage.removeItem(key); else sessionStorage.setItem(key, value);
    } catch (e) { /* sem armazenamento */ }
    return null;
  }

  // O código fica no endereço: recarregar a página não derruba o celular já conectado.
  try { history.replaceState(null, "", "/tv?c=" + TV.code); } catch (e) { /* navegador antigo */ }
  var PAIR = "norte-tv-" + TV.code;
  var remote = store(PAIR) || "";
  var view = "pair";
  var size = 1;

  function show(next) {
    view = next;
    body.setAttribute("data-view", next);
    if (next === "pair") $("sound").focus();
    if (next === "idle") $("other").focus();
    if (next === "video" || next === "page") { if (document.activeElement) document.activeElement.blur(); keepAwake(); }
  }
  var noteTimer = 0;
  function note(text, ms) {
    clearTimeout(noteTimer);
    var el = $("note");
    el.textContent = text;
    if (!text) return el.removeAttribute("data-on");
    el.setAttribute("data-on", "");
    if (ms) noteTimer = setTimeout(function () { note(""); }, ms);
  }
  function keepAwake() {
    try { if (navigator.wakeLock) navigator.wakeLock.request("screen")["catch"](function () {}); } catch (e) { /* sem suporte */ }
  }

  /* ---------- canal ---------- */
  var ws = null, ref = 1, joined = false, beat = 0, wait = 1000, lost = 0, lastReply = 0;
  function raw(topic, event, payload) {
    if (ws && ws.readyState === 1) ws.send(JSON.stringify({ topic: topic, event: event, payload: payload, ref: String(++ref), join_ref: "1" }));
  }
  function send(message) {
    if (joined) raw(TV.topic, "broadcast", { type: "broadcast", event: "tv", payload: message });
  }
  function connect() {
    var mine = new WebSocket(TV.socket);
    ws = mine;
    joined = false;
    mine.onopen = function () {
      lastReply = Date.now();
      raw(TV.topic, "phx_join", { config: { broadcast: { self: false, ack: false }, presence: { key: "" }, "private": false } });
      clearInterval(beat);
      beat = setInterval(function () {
        // Rede que caiu sem avisar: sem resposta às batidas, abre outra conexão.
        if (Date.now() - lastReply > 60000) return drop(mine);
        raw("phoenix", "heartbeat", {});
      }, 25000);
    };
    mine.onmessage = function (event) {
      if (mine !== ws) return;
      lastReply = Date.now();
      var data;
      try { data = JSON.parse(event.data); } catch (e) { return; }
      if (data.topic !== TV.topic) return;
      if (data.event === "phx_reply" && !joined && data.payload && data.payload.status === "ok") {
        joined = true;
        wait = 1000;
        clearTimeout(lost);
        $("net").textContent = "Pronta para conectar";
        note("");
        send({ t: "ready" });
        report();
      } else if (data.event === "phx_error" || data.event === "phx_close") drop(mine);
      else if (data.event === "broadcast" && data.payload && data.payload.event === "tv") receive(data.payload.payload || {});
    };
    mine.onclose = function () { drop(mine); };
  }
  function drop(which) {
    if (which !== ws) return;
    ws = null;
    joined = false;
    clearInterval(beat);
    try { which.close(); } catch (e) { /* já fechada */ }
    $("net").textContent = "Sem conexão. Tentando de novo…";
    clearTimeout(lost);
    lost = setTimeout(function () { if (!joined && view !== "pair") note("Sem internet. Tentando de novo…"); }, 6000);
    setTimeout(connect, wait);
    wait = Math.min(wait * 2, 15000);
  }

  function report() {
    if (!remote) return;
    send({ t: "state", to: remote, view: view === "pair" ? "idle" : view, size: size, video: view === "video" ? videoState() : null });
  }
  setInterval(function () { if (view === "video" && video && video.status === "playing") report(); }, 5000);

  function receive(m) {
    var from = typeof m.from === "string" ? m.from.slice(0, 40) : "";
    if (!from) return;
    if (m.t === "hello") {
      // Só o primeiro aparelho manda. Outro só entra depois de "Conectar outro aparelho".
      if (remote && remote !== from) return send({ t: "busy", to: from });
      if (!remote) { remote = from; store(PAIR, from); }
      if (view === "pair") show("idle");
      return report();
    }
    if (from !== remote) return;
    if (m.t === "bye") return leave();
    if (m.t === "video") playVideo(m);
    else if (m.t === "cmd") command(m);
    else if (m.t === "page") receivePage(m);
    else if (m.t === "goto") goTo(m.i);
    else if (m.t === "scroll") scrollBy(m.d > 0 ? 1 : -1);
    else if (m.t === "size") { size = Math.min(1.6, Math.max(0.7, Number(m.v) || 1)); layout(); report(); }
    else if (m.t === "stop") { stopVideo(); show("idle"); report(); }
  }
  function leave() {
    remote = "";
    store(PAIR, null);
    stopVideo();
    show("pair");
  }

  /* ---------- vídeo ---------- */
  var video = null, player = null, api = false, mutedByBrowser = false, barTimer = 0;
  function loadApi(done) {
    if (window.YT && window.YT.Player) return done();
    window.onYouTubeIframeAPIReady = done;
    if (api) return;
    api = true;
    var s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = function () { api = false; if (video) { video.status = "error"; note("O YouTube não respondeu. Confira a internet da TV.", 9000); report(); } };
    document.head.appendChild(s);
  }
  function videoState() {
    if (!video) return null;
    var s = { id: video.id, status: video.status, pos: 0, dur: 0, rate: 1, muted: false, volume: 100 };
    try { s.pos = player.getCurrentTime() || 0; s.dur = player.getDuration() || 0; s.rate = player.getPlaybackRate() || 1; s.muted = !!player.isMuted(); s.volume = player.getVolume(); } catch (e) { /* ainda carregando */ }
    return s;
  }
  function stopVideo() {
    video = null;
    mutedByBrowser = false;
    if (player) { try { player.destroy(); } catch (e) { /* já saiu */ } }
    player = null;
    $("stage").innerHTML = "";
  }
  function playVideo(m) {
    if (!/^[A-Za-z0-9_-]{8,60}$/.test(m.id || "")) return;
    stopVideo();
    note("");
    var mine = video = { id: m.id, status: "loading" };
    $("vtitle").textContent = String(m.title || "").slice(0, 200);
    show("video");
    bar();
    report();
    loadApi(function () {
      if (video !== mine) return;
      var node = document.createElement("div");
      $("stage").appendChild(node);
      var vars = { autoplay: 1, controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, iv_load_policy: 3, enablejsapi: 1, origin: location.origin, start: Math.max(0, Math.floor(Number(m.pos) || 0)) };
      if (m.list) { vars.listType = "playlist"; vars.list = m.id; }
      var options = { host: "https://www.youtube-nocookie.com", width: "100%", height: "100%", playerVars: vars, events: {
        onReady: function () {
          if (video !== mine) return;
          player.playVideo();
          setTimeout(function () {
            if (video !== mine) return;
            var s = player.getPlayerState();
            if (s === 1 || s === 3 || s === 0 || (s === 2 && mine.touched)) return;
            // O navegador só toca com som depois de um clique na TV: começa mudo e avisa.
            mutedByBrowser = true;
            player.mute();
            player.playVideo();
            note("Aperte OK no controle da TV para ligar o som");
          }, 3500);
        },
        onStateChange: function (e) {
          if (video !== mine) return;
          mine.status = e.data === 1 ? "playing" : e.data === 0 ? "ended" : e.data === 2 ? "paused" : "loading";
          bar();
          report();
        },
        onPlaybackRateChange: function () { if (video === mine) report(); },
        onError: function () {
          if (video !== mine) return;
          mine.status = "error";
          note("Esta aula não pode ser exibida aqui. Escolha outra no celular.", 9000);
          report();
        }
      } };
      if (!m.list) options.videoId = m.id;
      player = new window.YT.Player(node, options);
    });
  }
  function toggle() { if (player && player.getPlayerState) { if (player.getPlayerState() === 1) player.pauseVideo(); else player.playVideo(); } }
  function sound() {
    if (!player) return;
    mutedByBrowser = false;
    player.unMute();
    if (player.getVolume() < 10) player.setVolume(60);
    note("");
  }
  function command(m) {
    if (!player || !video || !player.getPlayerState) return;
    video.touched = true;
    if (m.c === "play") player.playVideo();
    else if (m.c === "pause") player.pauseVideo();
    else if (m.c === "seek") player.seekTo(Math.max(0, Number(m.v) || 0), true);
    else if (m.c === "rate") player.setPlaybackRate(Number(m.v) || 1);
    else if (m.c === "volume") { player.setVolume(Math.max(0, Math.min(100, Number(m.v) || 0))); if (m.v > 0 && !mutedByBrowser) player.unMute(); }
    else if (m.c === "mute") { if (m.v) player.mute(); else sound(); }
    bar();
    setTimeout(report, 350);
  }
  function clock(s) {
    s = Math.max(0, Math.floor(s || 0));
    var h = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
    return (h ? h + ":" + (mm < 10 ? "0" : "") : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
  }
  function tick() {
    var s = videoState();
    if (!s) return;
    $("fill").style.width = (s.dur ? Math.min(100, 100 * s.pos / s.dur) : 0) + "%";
    $("vtime").textContent = clock(s.pos) + (s.dur ? " / " + clock(s.dur) : "");
  }
  setInterval(function () { if (view === "video") tick(); }, 1000);
  function bar() {
    $("bar").setAttribute("data-on", "");
    tick();
    clearTimeout(barTimer);
    barTimer = setTimeout(function () { if (video && video.status === "playing") $("bar").removeAttribute("data-on"); }, 4000);
  }

  /* ---------- texto ---------- */
  var parts = null, box = $("scroll"), sheet = $("sheet"), pageKey = "";
  function receivePage(m) {
    if (!(m.parts > 0 && m.parts < 40) || !m.items) return;
    if (!parts || parts.id !== m.id) parts = { id: m.id, got: 0, list: [] };
    if (!parts.list[m.part]) { parts.list[m.part] = m.items; parts.got++; }
    if (parts.got < m.parts) return;
    var items = Array.prototype.concat.apply([], parts.list);
    parts = null;
    draw(m, items);
  }
  function safeImage(u) { return typeof u === "string" && (u.indexOf(location.origin + "/") === 0 || u.indexOf(TV.files + "/") === 0); }
  function draw(m, items) {
    stopVideo();
    note("");
    var key = m.kind + "|" + m.title;
    var keep = key === pageKey && view === "page" ? box.scrollTop : 0;
    pageKey = key;
    sheet.innerHTML = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i], el = document.createElement(it.k === "h" ? "h2" : it.k === "img" ? "img" : "div");
      if (it.k === "img") {
        if (safeImage(it.u)) { el.src = it.u; el.onload = layout; }
        el.alt = String(it.t || "");
      } else if (it.k === "tr") {
        el.className = "tr" + (it.h ? " th" : "");
        for (var c = 0; c < (it.c || []).length; c++) { var cell = document.createElement("span"); cell.textContent = it.c[c]; el.appendChild(cell); }
      } else if (it.k === "opt") {
        el.className = "opt";
        if (it.s) el.setAttribute("data-s", it.s);
        var letter = document.createElement("b"), text = document.createElement("span");
        letter.textContent = it.n;
        text.textContent = it.t;
        if (it.n) el.appendChild(letter);
        el.appendChild(text);
      } else {
        if (it.k === "li") el.className = "li";
        el.textContent = it.t;
      }
      sheet.appendChild(el);
    }
    $("ptitle").textContent = String(m.title || "");
    $("pkicker").textContent = String(m.kicker || "");
    body.setAttribute("data-kind", m.kind === "question" ? "question" : "text");
    if (m.dark) body.removeAttribute("data-light"); else body.setAttribute("data-light", "");
    show("page");
    layout();
    box.scrollTop = keep;
    progress();
    report();
  }
  function layout() {
    if (view !== "page") return;
    sheet.style.fontSize = (2 * size) + "em";
    // Questão: diminui a letra até caber inteira na tela; se nem assim couber, rola.
    if (body.getAttribute("data-kind") === "question") {
      for (var f = 2 * size; f > 1.35 * size && sheet.offsetHeight > box.clientHeight; f -= 0.08) sheet.style.fontSize = f + "em";
    }
    progress();
  }
  function progress() {
    var max = box.scrollHeight - box.clientHeight;
    $("read").style.width = (max > 4 ? Math.min(100, 100 * box.scrollTop / max) : 100) + "%";
  }
  var glide = 0;
  function slide(top) {
    clearInterval(glide);
    var from = box.scrollTop, to = Math.max(0, Math.min(top, box.scrollHeight - box.clientHeight)), start = Date.now();
    glide = setInterval(function () {
      var p = Math.min(1, (Date.now() - start) / 260);
      box.scrollTop = from + (to - from) * (1 - Math.pow(1 - p, 3));
      if (p === 1) clearInterval(glide);
      progress();
    }, 16);
  }
  function scrollBy(dir) { if (view === "page") slide(box.scrollTop + dir * box.clientHeight * 0.75); }
  function goTo(i) {
    var el = sheet.children[i];
    // Questão que já cabe inteira não precisa andar.
    if (view === "page" && el && sheet.offsetHeight > box.clientHeight) slide(el.offsetTop - box.clientHeight * 0.04);
  }

  /* ---------- controle remoto da TV ---------- */
  function unlock() {
    var root = document.documentElement, full = root.requestFullscreen || root.webkitRequestFullscreen;
    try { var p = full && full.call(root); if (p && p["catch"]) p["catch"](function () {}); } catch (e) { /* TV sem tela cheia */ }
    var b = $("sound");
    b.textContent = "Som e tela cheia ligados";
    b.setAttribute("data-done", "");
  }
  $("sound").onclick = unlock;
  $("other").onclick = function () { store(PAIR, null); send({ t: "bye", to: remote }); setTimeout(function () { location.href = "/tv"; }, 200); };
  $("cover").onclick = function () { if (mutedByBrowser) sound(); else toggle(); bar(); };
  document.addEventListener("keydown", function (e) {
    var k = e.keyCode;
    if (view === "video") {
      if (k === 13 || k === 32) { if (mutedByBrowser) sound(); else toggle(); }
      else if (k === 415) { if (player) player.playVideo(); }
      else if (k === 19 || k === 413) { if (player) player.pauseVideo(); }
      else if ((k === 37 || k === 39 || k === 412 || k === 417) && player && player.seekTo) player.seekTo(Math.max(0, player.getCurrentTime() + (k === 37 || k === 412 ? -10 : 10)), true);
      else return;
      if (video) video.touched = true;
      bar();
    } else if (view === "page") {
      if (k === 40 || k === 34 || k === 39) scrollBy(1);
      else if (k === 38 || k === 33 || k === 37) scrollBy(-1);
      else return;
    } else return;
    e.preventDefault();
  });
  window.onresize = layout;

  if (remote) show("idle"); else show("pair");
  connect();
})();
