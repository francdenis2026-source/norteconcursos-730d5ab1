import { isMissingQuestionTable } from "./catalog";

const STORE_KEY = "norte:missing-tables";
const STORE_TTL_MS = 10 * 60_000;

function readStored(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

/**
 * Detecção de tabela ausente: a primeira leitura de cada tabela serve de sonda e as demais esperam por ela
 * (antes, cinco telas pediam a mesma tabela inexistente ao mesmo tempo). O resultado vale por 10 minutos na
 * sessão, então recarregar a página não repete a consulta que falha. Falha transitória ou de permissão nunca
 * desativa a tabela.
 */
export function createOptionalTableReader(persist = false) {
  const missing = new Set<string>();
  const probe = new Map<string, Promise<unknown>>();
  const isMissing = (table: string) => {
    if (missing.has(table)) return true;
    if (!persist) return false;
    const at = readStored()[table];
    if (at && Date.now() - at < STORE_TTL_MS) { missing.add(table); return true; }
    return false;
  };
  const remember = (table: string) => {
    missing.add(table);
    if (!persist) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ ...readStored(), [table]: Date.now() }));
    } catch { /* sem armazenamento: vale só nesta página */ }
  };
  return async function readOptionalTable<T>(table: string, load: () => Promise<T>): Promise<T | null> {
    if (isMissing(table)) return null;
    const first = probe.get(table);
    if (first) {
      await first.catch(() => undefined);
      if (isMissing(table)) return null;
    }
    const run = (async () => {
      try {
        return await load();
      } catch (error) {
        if (!isMissingQuestionTable(error)) throw error;
        remember(table);
        return null;
      }
    })();
    if (!probe.has(table)) {
      const p = run.then(() => undefined, () => undefined);
      probe.set(table, p);
      void p.then(() => { if (!missing.has(table)) probe.delete(table); });
    }
    return run;
  };
}

export const readOptionalTable = createOptionalTableReader(typeof window !== "undefined");
