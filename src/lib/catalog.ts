export function isMissingQuestionTable(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const code = "code" in error ? error.code : undefined;
  if (code === "42P01" || code === "PGRST205") return true;
  // Tabela ainda não criada, mas a resposta chegou sem código (ex.: 404 puro ou texto do PostgREST).
  const status = "status" in error ? error.status : undefined;
  const message = "message" in error && typeof error.message === "string" ? error.message : "";
  return status === 404 || /could not find the table|schema cache|relation .* does not exist/i.test(message);
}

/**
 * Lê uma tabela inteira em páginas. Depois da primeira página cheia, as seguintes são pedidas em
 * lotes paralelos (antes eram uma por vez: um acervo de dezenas de milhares de linhas esperava
 * dezenas de idas e voltas ao banco). A ordem é preservada e o resultado é o mesmo da leitura
 * sequencial: se alguma página vier incompleta, o lote para ali e a leitura segue de onde as linhas
 * realmente terminaram, página a página, como antes.
 */
export async function fetchAllRows<T>(
  fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown; count?: number | null }>,
  pageSize = 500,
  concurrency = 4,
  onRows?: (count: number) => void,
): Promise<T[]> {
  const rows: T[] = [];
  let offset = 0;
  let parallel = false;
  // Only callers requesting an exact count supply a numeric total.
  // Without it, keep probing short pages in case the server caps the result.
  let total: number | null = null;
  for (;;) {
    const starts: number[] = Array.from(
      { length: parallel ? Math.min(concurrency, total === null ? concurrency : Math.ceil((total - offset) / pageSize)) : 1 },
      (_, i) => offset + i * pageSize,
    );
    const results: Array<{ data: T[] | null; error: unknown; count?: number | null }> = await Promise.all(
      starts.map((from: number) => fetchPage(from, from + pageSize - 1)),
    );
    parallel = false;
    for (let i = 0; i < results.length; i++) {
      const { data, error, count } = results[i]!;
      if (starts[i] === 0 && typeof count === "number" && Number.isSafeInteger(count) && count >= 0) total = count;
      if (error) throw error;
      if (!data?.length) return rows;
      rows.push(...data);
      onRows?.(data.length);
      const next = starts[i]! + data.length;
      if (total !== null && next >= total) return rows;
      if (data.length < pageSize) {
        // Página curta: o servidor limitou o lote; continua daqui, sem pular linhas.
        offset = next;
        break;
      }
      offset = next;
      parallel = i === results.length - 1;
    }
  }
}

/** Fila única para várias leituras: no máximo `limit` pedidos no ar, e o resto da página não fica esperando. */
export function requestQueue(limit: number) {
  let active = 0;
  const waiting: Array<() => void> = [];
  return async <T>(run: () => PromiseLike<T>): Promise<T> => {
    if (active < limit) active += 1;
    else await new Promise<void>((next) => waiting.push(next));
    try {
      return await run();
    } finally {
      const next = waiting.shift();
      if (next) next();
      else active -= 1;
    }
  };
}

/**
 * Divide os códigos (uuid) em faixas iguais, em ordem. Pedir por faixa evita que o banco releia,
 * a cada página, todas as linhas das páginas anteriores. `null` é a ponta aberta.
 */
export function uuidRanges(parts: number): Array<{ from: string | null; to: string | null }> {
  const edge = (i: number) => (i <= 0 || i >= parts ? null
    : `${Math.round((i * 256) / parts).toString(16).padStart(2, "0")}000000-0000-0000-0000-000000000000`);
  return Array.from({ length: parts }, (_, i) => ({ from: edge(i), to: edge(i + 1) }));
}

/** Executa a tarefa para cada item, com no máximo `limit` em andamento ao mesmo tempo. */
export async function eachLimited<T>(items: readonly T[], limit: number, run: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) await run(items[next++]!);
  }));
}

/** Retry without an optional support join only for schema compatibility errors. */
export function isMissingQuestionSupport(error: unknown): boolean {
  if (!error || typeof error !== "object" || !("code" in error)) return false;
  return ["PGRST200", "PGRST204", "42703"].includes(String(error.code));
}
