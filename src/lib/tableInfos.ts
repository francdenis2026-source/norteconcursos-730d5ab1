import { TABLE_INFOS } from "@/data/tableInfos";

const plain = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const slug = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** Só para a tela: põe o (i) nas categorias das tabelas. A caixa é um `popover` do navegador (Esc ou toque fora fecha). */
export function addTableInfos(topicId: string, html: string): string {
  const topic = TABLE_INFOS[topicId];
  if (!topic) return html;
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (table) => {
    const head = plain(/<th\b[^>]*>([\s\S]*?)<\/th>/i.exec(table)?.[1] ?? "");
    const infos = topic[head];
    if (!infos) return table;
    const button = (id: string, shown: string) => `<button type="button" class="ci" popovertarget="${id}" title="Entenda melhor">${shown}<i aria-hidden="true">i</i></button>`;
    // No celular o cabeçalho some (cada linha vira um cartão): os títulos com (i) vão para uma linha antes da tabela.
    let heads = "", boxes = "";
    const marked = table.replace(/<(t[dh])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (cell, tag: string, attrs: string, inner: string) => {
      const name = plain(inner);
      const info = Object.hasOwn(infos, name) ? infos[name] : undefined;
      if (!info) return cell;
      const id = `ci-${topicId}-${slug(head)}-${slug(name)}`, shown = escape(name);
      const box = `<div class="ci-box" id="${id}" popover role="note"><strong>${shown}</strong><p>${escape(info[0])}</p><p><b>Exemplo:</b> ${escape(info[1])}</p></div>`;
      if (tag.toLowerCase() === "td") return `<${tag}${attrs}>${button(id, shown)}${box}</${tag}>`;
      heads += button(id, shown);
      boxes += box;
      return `<${tag}${attrs}>${button(id, shown)}</${tag}>`;
    });
    return `${heads && `<div class="ci-heads">${heads}</div>`}${marked}${boxes}`;
  });
}
