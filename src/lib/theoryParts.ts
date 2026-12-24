/** Divide a teoria em partes curtas (uma por tela) e acha a parte que trata do assunto de uma questão. */
export type TheoryPart = { label: string; html: string; text: string; tone: "theory" | "warning" | "example" | "summary" };

// As explicações do botão (i) ficam fora do texto lido em voz alta e da busca.
const plain = (html: string) => html.replace(/<details class="info">[\s\S]*?<\/details>/g, "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const STOP = new Set(["assinale", "alternativa", "correta", "incorreta", "opcao", "questao", "seguinte", "seguintes", "segundo", "acordo", "sobre", "apenas", "afirmar", "resposta", "passo", "quando", "entre", "mesmo", "outro", "outra", "porque", "todos", "todas"]);
/** Palavras relevantes, sem acento e reduzidas ao radical (contas/conta, débito/débitos). */
export function terms(text: string): string[] {
  const words = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().match(/[a-z]{4,}/g) ?? [];
  return words.filter((w) => !STOP.has(w)).map((w) => w.replace(/s$/, "").slice(0, 7));
}

/**
 * Aula completa: a teoria com o exemplo resolvido e o passo a passo do assunto, antes da revisão final.
 * Os títulos de dentro do exemplo viram negrito para ele continuar sendo uma parte só.
 */
export function lessonHtml(lesson: { teoria?: string | undefined; exemplo?: string | undefined; receita?: string | undefined } | undefined): string {
  const theory = lesson?.teoria ?? "";
  if (!theory || (!lesson?.exemplo && !lesson?.receita)) return theory;
  const example = (lesson.exemplo ?? "").replace(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi, "<p><b>$1</b></p>").replace(/([^>\s])\s+(?=(?:<b>)?Passo \d+:)/g, "$1<br>");
  const label = example && lesson.receita ? "Exemplo e como resolver" : example ? "Exemplo do assunto" : "Como resolver";
  const body = `${example ? `<div>${example}</div>` : ""}${lesson.receita ? `<p><b>Como resolver:</b> ${lesson.receita}</p>` : ""}`;
  // Curto demais para ser uma parte: fecha a parte anterior, sem título próprio.
  const block = plain(body).length < 60 ? `<p><b>${label}:</b> ${lesson.exemplo ?? ""}${lesson.receita ?? ""}</p>` : `<h3>${label}</h3>${body}`;
  const last = [...theory.matchAll(/<h[234](?:\s[^>]*)?>/gi)].at(-1)?.index;
  return last ? theory.slice(0, last) + block + theory.slice(last) : theory + block;
}

export function splitTheory(html: string): TheoryPart[] {
  const chunks = html.split(/(?=<h[234](?:\s[^>]*)?>)/gi).filter((s) => s.trim());
  const parts: TheoryPart[] = [];
  let carry = "";
  chunks.forEach((piece, i) => {
    const chunk = carry + piece;
    const heading = chunk.match(/<h([234])(?:\s[^>]*)?>([\s\S]*?)<\/h\1>/i);
    const label = heading ? plain(heading[2] ?? "") : "Para começar";
    const body = plain(chunk.replace(/<h([234])(?:\s[^>]*)?>[\s\S]*?<\/h\1>/gi, ""));
    // Título sem texto próprio acompanha a parte seguinte.
    if (body.length < 60 && i < chunks.length - 1) { carry = chunk; return; }
    carry = "";
    parts.push({
      label: label.replace(/^\d+\.\s*/, ""), html: heading ? chunk : `<h3>${label}</h3>${chunk}`, text: plain(chunk),
      tone: /armadilha|pegadinha|aten[çc][ãa]o|cuidado|erro/i.test(label) ? "warning" : /exemplo|aplica|exerc[íi]cio/i.test(label) ? "example" : /tabela(?!s? de temporalidade)|resumo|revis[ãa]o|macete/i.test(label) ? "summary" : "theory",
    });
  });
  return parts;
}

/** Índice da parte que mais combina com o texto da questão; termos raros na aula e termos do título pesam mais. */
export function locatePart(parts: Pick<TheoryPart, "label" | "text">[], question: string): number {
  const bags = parts.map((p) => new Set(terms(p.text)));
  const titles = parts.map((p) => new Set(terms(p.label)));
  const wanted = new Set(terms(question));
  let best = 0, top = 0;
  parts.forEach((_, i) => {
    let score = 0;
    for (const w of wanted) {
      if (!bags[i]!.has(w)) continue;
      const seen = bags.filter((b) => b.has(w)).length;
      score += Math.log(1 + parts.length / seen) * (titles[i]!.has(w) ? 2.5 : 1);
    }
    score /= Math.sqrt(Math.max(30, bags[i]!.size));
    // Resumos e testes citam tudo; a explicação do tema tem preferência.
    if (/diferenciar|macete|teste|resumo|revis[ãa]o|para começar/i.test(parts[i]!.label)) score *= 0.7;
    if (score > top) { top = score; best = i; }
  });
  return best;
}

const NUMBERED = /^(\s*<h[234](?:\s[^>]*)?>(?:\s*<[^>]+>)*\s*)(\d+\.)?(\d+)(?:[.)]\s*|\s+)(?=\S)/i;
/** Leva o nome da coluna para cada célula: na coluna estreita, cada linha da tabela vira um cartão legível. */
export function labelTables(html: string): string {
  return html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (table) => {
    const rows = table.match(/<tr\b[\s\S]*?<\/tr>/gi) ?? [];
    const heads = [...(rows[0] ?? "").matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => plain(m[1] ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;"));
    const span = (attrs: string) => Number(/colspan\s*=\s*["']?(\d+)/i.exec(attrs)?.[1] ?? 1);
    const width = (row: string) => [...row.matchAll(/<t[dh]\b([^>]*)>/gi)].reduce((sum, cell) => sum + span(cell[1] ?? ""), 0);
    if (heads.length < 2 || /rowspan/i.test(table) || rows.some((row) => width(row) !== heads.length)) return table;
    return table.replace(/<tr\b[\s\S]*?<\/tr>/gi, (row) => {
      if (row === rows[0]) return row;
      let i = 0;
      return row.replace(/<(t[dh])\b([^>]*)>/gi, (_, tag: string, attrs: string) => {
        const from = i;
        i += span(attrs);
        return `<${tag} data-l="${heads.slice(from, i).join(" e ")}"${attrs}>`;
      });
    }).replace(/^<table\b/i, `<table data-cols="${heads.length}"`);
  });
}

/**
 * O roteiro já numera as partes. Quando a aula também numera os títulos (1, 2, 3…), a tela mostraria
 * dois números diferentes: aqui sai o do título. "3.1" é o item do edital: sai do roteiro e fica na aula.
 * O `label` original não muda, porque é ele que identifica a parte já lida.
 */
export function shownParts(parts: TheoryPart[]): (TheoryPart & { shown: string; minutes: number })[] {
  const found = parts.map((p) => NUMBERED.exec(p.html));
  const plainNumbers = found.filter((m) => !!m && !m[2]).map((m) => Number(m![3]));
  const sequence = plainNumbers.length > 1 && plainNumbers.every((n, i) => n === i + 1);
  return parts.map((p, i) => {
    const m = found[i], edital = !!m?.[2], drop = edital || (!!m && sequence);
    return { ...p, html: labelTables(drop && !edital ? p.html.replace(NUMBERED, "$1") : p.html), shown: drop ? p.label.replace(/^(?:\d+\.)?\d+[.)]?\s+/, "") : p.label, minutes: Math.max(1, Math.round(p.text.split(" ").length / 180)) };
  });
}
