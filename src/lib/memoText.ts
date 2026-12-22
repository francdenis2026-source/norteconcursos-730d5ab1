/**
 * Guarda o resultado de funções puras de texto. O acervo tem milhares de questões, mas poucas
 * disciplinas, bancas e assuntos diferentes: sem isto, o mesmo nome é normalizado de novo a cada
 * questão, a cada filtro.
 */
export function memoText<A extends (string | number | null | undefined)[], T>(
  fn: (...args: A) => T,
  max = 20_000,
): (...args: A) => T {
  const saved = new Map<string, T>();
  return (...received: A) => {
    // `lista.map(fn)` também manda o índice e a lista: só contam os argumentos que a função declara.
    const args = received.slice(0, fn.length) as A;
    // null, "" e números precisam de chaves diferentes: a função original pode tratá-los de outro jeito.
    const key = args.length === 1 && typeof args[0] === "string" ? args[0] : JSON.stringify(args) + "\u0000";
    const hit = saved.get(key);
    if (hit !== undefined || saved.has(key)) return hit as T;
    const value = fn(...args);
    if (saved.size >= max) saved.clear();
    saved.set(key, value);
    return value;
  };
}
