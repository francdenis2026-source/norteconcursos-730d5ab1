import { isMissingQuestionTable } from "./catalog";

/** Session-scoped schema detection; transient failures and permissions never disable a table. */
export function createOptionalTableReader() {
  const missing = new Set<string>();
  return async function readOptionalTable<T>(table: string, load: () => Promise<T>): Promise<T | null> {
    if (missing.has(table)) return null;
    try {
      return await load();
    } catch (error) {
      if (!isMissingQuestionTable(error)) throw error;
      missing.add(table);
      return null;
    }
  };
}

export const readOptionalTable = createOptionalTableReader();