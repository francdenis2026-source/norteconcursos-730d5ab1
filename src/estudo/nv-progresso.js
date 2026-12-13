/* Ponte de progresso do Estudo PC-AC para o progresso único (etapa 5).
 *
 * O iframe é srcDoc (mesma origem, mesmo localStorage do pai), mas não
 * conhece o usuário logado: o Estudo PC-AC só recebe window.__PC__
 * (área/assunto) e as chaves próprias (pcac_seen, pcac_prog, ...) não têm
 * usuário. Por isso este runtime NÃO escreve na chave do usuário: espelha
 * os assuntos estudados numa chave-ponte sem usuário
 * (norte:study-progress:bridge:pcac-estudo) e o pai
 * (src/lib/studyProgress.ts) importa para o usuário logado, respeitando
 * desmarcações (lápides) feitas nas outras telas.
 *
 * Fontes lidas (só leitura, nada do iframe é alterado):
 *  - pcac_seen: { <topicId>: <timestamp> } — teoria vista/marcada.
 *  - pcac_prog: { t: { <topicId>: { studied, nm, sid } } } — publicado pelo
 *    próprio progPublish() do Estudo (estudado = visto ou >= 3 questões).
 * Cada assunto vira dois ids estáveis: pcac-estudo:<topicId> e
 * topico:<disciplina-normalizada>::<assunto-normalizado>, para as outras
 * telas poderem casar pelo nome. Nos guias por disciplina (que já escrevem
 * direto na chave do checklist via __NC_EDL__) as chaves pcac_* podem não
 * existir; aí o runtime simplesmente não faz nada.
 */
(function () {
  if (window.__NV_PROGRESSO__) return;
  window.__NV_PROGRESSO__ = true;
  var BRIDGE_KEY = "norte:study-progress:bridge:pcac-estudo";

  function norm(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  function readJson(key) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function publish() {
    try {
      var bridge = readJson(BRIDGE_KEY);
      var items =
        bridge && typeof bridge === "object" && bridge.items && typeof bridge.items === "object"
          ? bridge.items
          : {};
      var changed = false;
      var now = new Date().toISOString();
      function add(id, at, extra) {
        if (!id || items[id]) return;
        items[id] = Object.assign({ at: at || now }, extra || {});
        changed = true;
      }

      var seen = readJson("pcac_seen");
      if (seen && typeof seen === "object") {
        Object.keys(seen).forEach(function (tid) {
          var ts = seen[tid];
          add(
            "pcac-estudo:" + tid,
            typeof ts === "number" && ts > 0 ? new Date(ts).toISOString() : now,
          );
        });
      }

      var prog = readJson("pcac_prog");
      if (prog && typeof prog === "object" && prog.t && typeof prog.t === "object") {
        Object.keys(prog.t).forEach(function (tid) {
          var entry = prog.t[tid];
          if (!entry || entry.studied !== true) return;
          add("pcac-estudo:" + tid, now, { nome: entry.nm || "", disciplina: entry.sid || "" });
          if (entry.nm && entry.sid)
            add("topico:" + norm(entry.sid) + "::" + norm(entry.nm), now, {
              nome: entry.nm,
              disciplina: entry.sid,
            });
        });
      }

      if (changed) localStorage.setItem(BRIDGE_KEY, JSON.stringify({ v: 1, items: items }));
    } catch (e) {
      /* armazenamento indisponível: a ponte só não espelha nesta visita */
    }
  }

  publish();
  // O Estudo republica pcac_prog a cada mudança (progPublish): acompanha sem
  // reescrever o HTML, e um intervalo leve cobre marcações de teoria vista.
  try {
    var original = window.progPublish;
    if (typeof original === "function" && !original.__nvProgresso) {
      var wrapped = function () {
        var result = original.apply(this, arguments);
        publish();
        return result;
      };
      wrapped.__nvProgresso = true;
      window.progPublish = wrapped;
    }
  } catch (e) {}
  setInterval(publish, 5000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) publish();
  });
})();
