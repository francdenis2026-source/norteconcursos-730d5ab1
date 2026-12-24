import type { TopicInfos } from "@/data/tableInfos";

const plain = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const QUIZ = "Teste rápido";

/** Só para a tela: põe o (i) nas categorias das tabelas e nas respostas do "Teste rápido". A caixa é um `popover` do navegador (Esc ou toque fora fecha). */
export function addTableInfos(topicId: string, html: string, topic?: TopicInfos): string {
  if (!topic) return html;
  // O código usa a posição, não o nome: "r" e "r²" ou "p ∧ q" e "p ∨ q" dariam o mesmo código.
  const groups = Object.keys(topic);
  const quiz = Object.hasOwn(topic, QUIZ) ? topic[QUIZ]! : {};
  // Pergunta do "Teste rápido": o (i) vem no fim da resposta, para não entregar nada antes de o aluno abrir.
  const asked = html.replace(/(<details class="t-quiz"><summary[^>]*>)([\s\S]*?)(<\/summary><p>[\s\S]*?)(<\/p><\/details>)/gi, (whole, open: string, question: string, answer: string) => {
    const name = plain(question), info = Object.hasOwn(quiz, name) ? quiz[name] : undefined;
    if (!info) return whole;
    const id = `ci-${topicId}-q-${groups.indexOf(QUIZ)}-${Object.keys(quiz).indexOf(name)}`;
    return `${open}${question}${answer}</p><p><button type="button" class="ci ci-more" popovertarget="${id}">Entender melhor<i aria-hidden="true">i</i></button></p><div class="ci-box" id="${id}" popover role="note"><strong>${escape(name)}</strong><p>${escape(info[0])}</p><p><b>Exemplo:</b> ${escape(info[1])}</p></div></details>`;
  });
  return asked.replace(/<table\b[\s\S]*?<\/table>/gi, (table) => {
    const head = plain(/<th\b[^>]*>([\s\S]*?)<\/th>/i.exec(table)?.[1] ?? "");
    const infos = Object.hasOwn(topic, head) ? topic[head] : undefined;
    if (!infos) return table;
    // A mesma categoria pode estar em duas tabelas da aula, e cada caixa precisa de um código só dela.
    const mark = [...table].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
    const button = (id: string, shown: string) => `<button type="button" class="ci" popovertarget="${id}" title="Entenda melhor">${shown}<i aria-hidden="true">i</i></button>`;
    // No celular o cabeçalho some (cada linha vira um cartão): os títulos com (i) vão para uma linha antes da tabela.
    let heads = "", boxes = "";
    const marked = table.replace(/<(t[dh])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (cell, tag: string, attrs: string, inner: string) => {
      const name = plain(inner);
      const info = Object.hasOwn(infos, name) ? infos[name] : undefined;
      if (!info) return cell;
      const id = `ci-${topicId}-${mark}-${groups.indexOf(head)}-${Object.keys(infos).indexOf(name)}`, shown = escape(name);
      const box = `<div class="ci-box" id="${id}" popover role="note"><strong>${shown}</strong><p>${escape(info[0])}</p><p><b>Exemplo:</b> ${escape(info[1])}</p></div>`;
      if (tag.toLowerCase() === "td") return `<${tag}${attrs}>${button(id, shown)}${box}</${tag}>`;
      heads += button(id, shown);
      boxes += box;
      return `<${tag}${attrs}>${button(id, shown)}</${tag}>`;
    });
    return `${heads && `<div class="ci-heads">${heads}</div>`}${marked}${boxes}`;
  });
}
