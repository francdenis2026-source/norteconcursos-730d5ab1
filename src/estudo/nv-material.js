/* Consolidação do material didático: rótulos honestos dentro do Estudo PC-AC.
   - Rodapé "Provas em PDF" só tem Questões/Gabarito de Estatística: diz isso.
   - Aba "Materiais" vira "Material didático" (mesmo nome da área principal).
   Idempotente e inerte onde o texto não existe. */
(function () {
  function fix() {
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        var text = node.nodeValue;
        if (!text) continue;
        if (text.indexOf("Provas em PDF:") !== -1 && text.indexOf("Estatística") === -1) {
          node.nodeValue = text.replace("Provas em PDF:", "Provas em PDF de Estatística:");
        }
      }
      var tabs = document.querySelectorAll("a,button,[role='tab']");
      for (var i = 0; i < tabs.length; i++) {
        if ((tabs[i].textContent || "").trim() === "Materiais") {
          tabs[i].textContent = "Material didático";
        }
      }
    } catch (e) {
      /* rótulo é cosmético: nunca quebra a área */
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix);
  else fix();
  var scheduled = false;
  new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      fix();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
