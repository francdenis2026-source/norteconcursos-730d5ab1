/** Preserve lesson HTML verbatim while separating its existing headings for the reading index. */
export function lessonSections(html: string) {
  return html.split(/(?=<h[234](?:\s[^>]*)?>)/gi).filter(chunk => chunk.trim()).map((chunk, index) => {
    const match = chunk.match(/^<h([234])(?:\s[^>]*)?>([\s\S]*?)<\/h\1>/i);
    const label = match?.[2]?.replace(/<[^>]*>/g, "") ?? "Conceito inicial";
    const tone = /armadilha|pegadinha|atenção|cuidado|erro/i.test(label) ? "warning" : /exemplo|aplica|exercício/i.test(label) ? "example" : /tabela|resumo|revisão/i.test(label) ? "summary" : "theory";
    return { index, label, tone, chunk, level: match?.[1] ?? "intro" };
  });
}
export type LessonSection = ReturnType<typeof lessonSections>[number];
