/** Notas de alteração da norma: "(Redação dada pela Lei nº ...)", "(Incluído pela ...)", "(Vide ...)". */
export const LEGAL_NOTE = /(\((?:Reda[çc][ãa]o|Inclu[íi]d|Vide|Renumerad|Revogad|Vig[êe]ncia|Regulament|Promulga|Acrescid|Alterad)[^()]*\))/gi;

const MARKER = /^(?:Art\b|§|Par[áa]grafo|Pena\b|[IVXLCDM]+\s*[-–—.]|[a-z]\)|ANEXO|T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|LIVRO|PARTE)/i;

/**
 * No texto compilado, o título de um artigo ("Lei penal no tempo") vem na linha acima dele e ficou guardado
 * no fim do artigo anterior. Separa essa última linha, só quando ela não pode ser texto normativo.
 */
export function splitTrailingRubric(body: string): { body: string; rubric?: string } {
  const text = body.trimEnd();
  const cut = text.lastIndexOf("\n");
  if (cut < 0 || !text.slice(0, cut).trim()) return { body };
  const line = text.slice(cut + 1).replace(LEGAL_NOTE, "").trim();
  if (line.length < 4 || line.length > 90 || /\d|[.;:!?),]$/.test(line) || !/^\p{Lu}/u.test(line) || MARKER.test(line))
    return { body };
  // A linha anterior precisa ter terminado: texto quebrado no meio de uma frase não é título.
  if (!/[.;:!?)"”]$/.test(text.slice(0, cut).trimEnd())) return { body };
  return { body: text.slice(0, cut).trimEnd(), rubric: line };
}

/** Título de cada artigo, pelo id, e o texto sem o título que pertence ao artigo seguinte. */
export function legalRubrics<T extends { id: string; body_text: string; unit_key: string }>(units: readonly T[]) {
  const titles = new Map<string, string>();
  const bodies = new Map<string, string>();
  units.forEach((unit, i) => {
    const next = units[i + 1];
    if (!next || !/^art-/.test(unit.unit_key) || !/^art-/.test(next.unit_key)) return;
    const { body, rubric } = splitTrailingRubric(unit.body_text);
    if (!rubric) return;
    titles.set(next.id, rubric);
    bodies.set(unit.id, body);
  });
  return { titles, bodies };
}
