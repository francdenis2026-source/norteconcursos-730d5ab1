import { topicStems } from "@/lib/topicIncidence";

/** Palavras que aparecem em quase todo item de edital e não dizem qual é o assunto. */
const LOOSE = new Set(topicStems("textos linguagem elementos tipos formas estrutura estruturas aplicada aplicação uso emprego palavras expressões análise princípios básicos características classificação organização sistema sistemas gestão dados informação informações noções geral verbal nominal documentos documental digitais financeiras contábeis"));
const single = (stem: string) => stem.replace(/s$/, "");
const stems = (text: string) => [...new Set(topicStems(text).map(single))];

/**
 * Materiais que tratam de um item do edital, do mais próximo ao menos próximo.
 * Um material entra quando pelo menos metade das palavras do título dele está no item
 * e uma delas identifica o assunto; "análise" ou "texto" sozinhas não bastam.
 */
export function readingFor(item: string, labels: string[], limit = 4): number[] {
  const asked = new Set(stems(item));
  const found = labels
    .map((label, index) => {
      const words = stems(label);
      const shared = words.filter((w) => asked.has(w));
      const firm = shared.filter((w) => !LOOSE.has(w) && !LOOSE.has(`${w}s`)).length;
      return { index, firm, shared: shared.length, fit: words.length ? shared.length / words.length : 0 };
    })
    .filter((m) => m.fit >= 0.5 && (m.firm > 0 || (m.shared > 1 && m.fit === 1)))
    .sort((a, b) => b.firm - a.firm || b.fit - a.fit || b.shared - a.shared);
  return found
    .filter((m) => m.firm > 0 || !found[0]!.firm)
    .slice(0, limit)
    .map((m) => m.index);
}
