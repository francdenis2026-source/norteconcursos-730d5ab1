import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { pcAcVerticalKey } from "@/lib/pcAcreVerticalizado";
import { pcAcVerticalTopicGroups } from "@/lib/pcAcreTopicStructure";

/** Injeta no guia interativo a lista oficial do edital (a mesma do Checklist do edital) e a chave
 * de progresso do aluno, para que marcar "estudado" no guia e no checklist seja a mesma coisa. */
export function withEditalChecklist(html: string, userId: string | undefined, disciplineId: string) {
  if (!userId) return html;
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
  if (!cargo) return html;
  for (const block of cargo.blocks) {
    const discipline = block.disciplines.find((d) => d.id === disciplineId);
    if (!discipline) continue;
    const payload = {
      key: pcAcVerticalKey(userId, cargo.id),
      block: block.title,
      did: discipline.id,
      groups: pcAcVerticalTopicGroups(discipline).map((g) => ({ title: g.title, subtopics: g.subtopics })),
    };
    const script = `<script>window.__NC_EDL__=${JSON.stringify(payload).replace(/</g, "\\u003c")}</script>`;
    return html.replace("<head>", `<head>${script}`);
  }
  return html;
}
