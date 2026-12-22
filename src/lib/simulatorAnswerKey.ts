type KeyRow = { id: string; official_answer: string | null; content_status: string | null };
type LoadKeys = (table: string, ids: string[]) => PromiseLike<{ data: KeyRow[] | null; error: unknown }>;

/**
 * A lista de questões pode vir da cópia guardada no aparelho. Antes da prova, o gabarito é relido do banco:
 * correções recentes valem e questões retiradas do acervo ficam de fora. Falha de leitura interrompe o início.
 */
export async function withCurrentAnswers<Q extends { id: string; originalId: string; answer: string }>(
  questions: Q[],
  load: LoadKeys,
  size = 200,
): Promise<Q[]> {
  const byTable = new Map<string, string[]>();
  for (const q of questions) {
    const table = q.id.split(":")[0]!;
    byTable.set(table, [...(byTable.get(table) ?? []), q.originalId]);
  }
  const current = new Map<string, string>();
  await Promise.all(
    [...byTable].flatMap(([table, ids]) =>
      Array.from({ length: Math.ceil(ids.length / size) }, async (_, i) => {
        const { data, error } = await load(table, ids.slice(i * size, (i + 1) * size));
        if (error) throw error;
        for (const row of data ?? [])
          if (row.content_status === "active" && row.official_answer)
            current.set(`${table}:${row.id}`, String(row.official_answer));
      }),
    ),
  );
  return questions.flatMap((q) => {
    const answer = current.get(q.id);
    return answer ? [{ ...q, answer }] : [];
  });
}
