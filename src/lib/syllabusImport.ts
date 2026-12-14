/**
 * Importação real de edital para syllabus_editions/syllabus_topics.
 *
 * Formatos aceitos (texto colado ou arquivo .json/.csv/.txt):
 * 1. JSON objeto: { contest_name, role_name, contest_year, exam_board?,
 *    source: { title, url, issuer?, published_on? },
 *    topics: [{ block_name, discipline, topic_text, topic_order?, content_status? }] }
 * 2. JSON lista de tópicos: [{ block_name, discipline, topic_text, ... }]
 *    (os dados da edição vêm do formulário do admin)
 * 3. CSV com cabeçalho: bloco,disciplina,topico[,ordem] (ou block_name,discipline,topic_text[,topic_order]),
 *    separador "," ou ";", campos entre aspas suportados.
 * 4. Texto simples: "# Bloco" e "## Disciplina" como títulos; cada outra
 *    linha não vazia é um tópico. Também aceita "Bloco | Disciplina | texto".
 *
 * Nada é gravado aqui: este módulo só interpreta e valida. A gravação
 * (com prévia e confirmação) fica no AdminContentManager.
 */

export type SyllabusTopicInput = {
  block_name: string;
  discipline: string;
  topic_order: number;
  topic_text: string;
  content_status: "current" | "obsolete" | "revoked" | "under_review";
};

export type SyllabusEditionMeta = {
  contest_name: string;
  role_name: string;
  contest_year: number;
  exam_board: string | null;
  source_title: string;
  source_url: string;
  source_issuer: string;
  source_published_on: string | null;
};

export type SyllabusParseResult = {
  /** Metadados vindos do próprio arquivo (JSON objeto), quando presentes. */
  meta: Partial<SyllabusEditionMeta> | null;
  topics: SyllabusTopicInput[];
  errors: string[];
  warnings: string[];
};

const CONTENT_STATUSES = ["current", "obsolete", "revoked", "under_review"] as const;

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function normalizeTopic(
  raw: Record<string, unknown>,
  index: number,
  errors: string[],
): Omit<SyllabusTopicInput, "topic_order"> & { topic_order: number | null } | null {
  const block = clean(raw["block_name"] ?? raw["bloco"] ?? raw["block"]);
  const discipline = clean(raw["discipline"] ?? raw["disciplina"] ?? raw["subject"]);
  const text = clean(raw["topic_text"] ?? raw["topico"] ?? raw["tópico"] ?? raw["topic"] ?? raw["texto"]);
  if (!discipline || !text) {
    errors.push(`Item ${index + 1}: disciplina e texto do tópico são obrigatórios.`);
    return null;
  }
  const statusRaw = clean(raw["content_status"] ?? raw["status"]) || "current";
  if (!(CONTENT_STATUSES as readonly string[]).includes(statusRaw)) {
    errors.push(
      `Item ${index + 1}: content_status "${statusRaw}" inválido (use ${CONTENT_STATUSES.join(", ")}).`,
    );
    return null;
  }
  const orderRaw = raw["topic_order"] ?? raw["ordem"] ?? raw["order"];
  const order = orderRaw === undefined || orderRaw === null || orderRaw === "" ? null : Number(orderRaw);
  if (order !== null && (!Number.isInteger(order) || order < 1)) {
    errors.push(`Item ${index + 1}: ordem "${String(orderRaw)}" inválida (inteiro a partir de 1).`);
    return null;
  }
  return {
    block_name: block || "Geral",
    discipline,
    topic_text: text,
    topic_order: order,
    content_status: statusRaw as SyllabusTopicInput["content_status"],
  };
}

/** Completa ordens ausentes por disciplina e detecta duplicidades (disciplina+ordem). */
function finalize(
  partial: (Omit<SyllabusTopicInput, "topic_order"> & { topic_order: number | null })[],
  errors: string[],
  warnings: string[],
): SyllabusTopicInput[] {
  const nextByDiscipline = new Map<string, number>();
  for (const t of partial) {
    if (t.topic_order !== null) {
      const key = t.discipline.toLowerCase();
      nextByDiscipline.set(key, Math.max(nextByDiscipline.get(key) ?? 0, t.topic_order));
    }
  }
  const seen = new Set<string>();
  const topics: SyllabusTopicInput[] = [];
  for (const t of partial) {
    const key = t.discipline.toLowerCase();
    let order = t.topic_order;
    if (order === null) {
      order = (nextByDiscipline.get(key) ?? 0) + 1;
      nextByDiscipline.set(key, order);
    }
    const dedupeKey = `${key}#${order}`;
    if (seen.has(dedupeKey)) {
      errors.push(
        `Duplicidade: "${t.discipline}" já tem um tópico na ordem ${order} ("${t.topic_text.slice(0, 60)}…"). Ajuste a ordem ou remova a linha repetida.`,
      );
      continue;
    }
    seen.add(dedupeKey);
    topics.push({ ...t, topic_order: order });
  }
  if (topics.length === 0 && errors.length === 0) {
    errors.push("Nenhum tópico reconhecido no conteúdo informado.");
  }
  const disciplines = new Set(topics.map((t) => t.discipline));
  if (topics.length > 0) {
    warnings.push(
      `${topics.length} tópico(s) em ${disciplines.size} disciplina(s) prontos para conferência.`,
    );
  }
  return topics;
}

function parseJson(text: string): SyllabusParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (e) {
    return {
      meta: null,
      topics: [],
      errors: [`JSON inválido: ${e instanceof Error ? e.message : String(e)}`],
      warnings,
    };
  }
  let meta: Partial<SyllabusEditionMeta> | null = null;
  let rawTopics: unknown[] = [];
  if (Array.isArray(data)) {
    rawTopics = data;
  } else if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    const source = (obj["source"] ?? {}) as Record<string, unknown>;
    meta = {
      exam_board: clean(obj["exam_board"] ?? obj["banca"]) || null,
      source_published_on: clean(source["published_on"] ?? obj["source_published_on"]) || null,
    };
    const contestName = clean(obj["contest_name"] ?? obj["concurso"]);
    const roleName = clean(obj["role_name"] ?? obj["cargo"]);
    const contestYear = Number(obj["contest_year"] ?? obj["ano"]);
    const sourceTitle = clean(source["title"] ?? obj["source_title"]);
    const sourceUrl = clean(source["url"] ?? obj["source_url"]);
    const sourceIssuer = clean(source["issuer"] ?? obj["source_issuer"]);
    if (contestName) meta.contest_name = contestName;
    if (roleName) meta.role_name = roleName;
    if (contestYear) meta.contest_year = contestYear;
    if (sourceTitle) meta.source_title = sourceTitle;
    if (sourceUrl) meta.source_url = sourceUrl;
    if (sourceIssuer) meta.source_issuer = sourceIssuer;
    const list = obj["topics"] ?? obj["topicos"] ?? obj["tópicos"];
    if (!Array.isArray(list)) {
      errors.push('JSON sem a lista "topics" de tópicos.');
    } else {
      rawTopics = list;
    }
  } else {
    errors.push("JSON precisa ser um objeto de edição ou uma lista de tópicos.");
  }
  const partial = rawTopics
    .map((raw, i) =>
      raw && typeof raw === "object"
        ? normalizeTopic(raw as Record<string, unknown>, i, errors)
        : (errors.push(`Item ${i + 1}: não é um objeto de tópico.`), null),
    )
    .filter((t): t is NonNullable<typeof t> => t !== null);
  return { meta, topics: finalize(partial, errors, warnings), errors, warnings };
}

/** CSV mínimo com suporte a aspas ("" escapa a aspa) e separador , ou ; */
export function parseCsvRows(text: string): string[][] {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? "";
  const delimiter = (firstLine.match(/;/g)?.length ?? 0) > (firstLine.match(/,/g)?.length ?? 0) ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.some((c) => c.trim() !== "")) rows.push(row);
  return rows;
}

const HEADER_ALIASES: Record<string, string> = {
  bloco: "block_name",
  block: "block_name",
  block_name: "block_name",
  disciplina: "discipline",
  discipline: "discipline",
  subject: "discipline",
  topico: "topic_text",
  tópico: "topic_text",
  topic: "topic_text",
  topic_text: "topic_text",
  texto: "topic_text",
  ordem: "topic_order",
  order: "topic_order",
  topic_order: "topic_order",
  status: "content_status",
  content_status: "content_status",
};

function parseCsv(text: string): SyllabusParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const rows = parseCsvRows(text);
  if (rows.length < 2) {
    return { meta: null, topics: [], errors: ["CSV precisa de cabeçalho e ao menos uma linha de tópico."], warnings };
  }
  const header = rows[0]!.map((h) => HEADER_ALIASES[h.trim().toLowerCase()] ?? "");
  if (!header.includes("discipline") || !header.includes("topic_text")) {
    return {
      meta: null,
      topics: [],
      errors: [
        `Cabeçalho CSV não reconhecido: "${rows[0]!.join(" | ")}". Use bloco,disciplina,topico[,ordem].`,
      ],
      warnings,
    };
  }
  const partial = rows
    .slice(1)
    .map((cells, i) => {
      const raw: Record<string, unknown> = {};
      header.forEach((key, col) => {
        if (key) raw[key] = cells[col] ?? "";
      });
      return normalizeTopic(raw, i, errors);
    })
    .filter((t): t is NonNullable<typeof t> => t !== null);
  return { meta: null, topics: finalize(partial, errors, warnings), errors, warnings };
}

function parsePlainText(text: string): SyllabusParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const partial: (Omit<SyllabusTopicInput, "topic_order"> & { topic_order: number | null })[] = [];
  let block = "Geral";
  let discipline = "";
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    if (trimmed.startsWith("## ")) {
      discipline = clean(trimmed.slice(3));
      return;
    }
    if (trimmed.startsWith("# ")) {
      block = clean(trimmed.slice(2)) || "Geral";
      discipline = "";
      return;
    }
    if (trimmed.includes("|")) {
      const parts = trimmed.split("|").map((p) => clean(p));
      if (parts.length >= 3) {
        const t = normalizeTopic(
          { block_name: parts[0], discipline: parts[1], topic_text: parts.slice(2).join(" | ") },
          i,
          errors,
        );
        if (t) partial.push(t);
        return;
      }
    }
    if (!discipline) {
      errors.push(
        `Linha ${i + 1}: tópico sem disciplina. Antes dele, informe "## Nome da disciplina" (e, se quiser, "# Nome do bloco").`,
      );
      return;
    }
    const t = normalizeTopic(
      { block_name: block, discipline, topic_text: trimmed.replace(/^[-*•]\s*/, "") },
      i,
      errors,
    );
    if (t) partial.push(t);
  });
  return { meta: null, topics: finalize(partial, errors, warnings), errors, warnings };
}

/** Detecta o formato pelo conteúdo e interpreta. Nunca lança. */
export function parseSyllabusImport(text: string): SyllabusParseResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return { meta: null, topics: [], errors: ["Conteúdo vazio: cole o edital ou escolha um arquivo."], warnings: [] };
  }
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return parseJson(trimmed);
  const firstLine = trimmed.split(/\r?\n/, 1)[0]!.toLowerCase();
  const looksCsv =
    (firstLine.includes(",") || firstLine.includes(";")) &&
    Object.keys(HEADER_ALIASES).some((alias) => firstLine.includes(alias));
  return looksCsv ? parseCsv(trimmed) : parsePlainText(trimmed);
}

/** Valida os dados da edição antes de gravar (espelha as constraints do banco). */
export function validateSyllabusMeta(meta: SyllabusEditionMeta): string[] {
  const errors: string[] = [];
  if (!meta.contest_name.trim()) errors.push("Informe o nome do concurso.");
  if (!meta.role_name.trim()) errors.push("Informe o cargo.");
  if (!Number.isInteger(meta.contest_year) || meta.contest_year < 1990 || meta.contest_year > 2100) {
    errors.push("Informe um ano válido para a edição.");
  }
  if (!meta.source_title.trim()) errors.push("Informe o título da fonte oficial (ex.: Edital nº 1 – …).");
  if (!meta.source_issuer.trim()) errors.push("Informe o emissor da fonte (órgão/banca).");
  try {
    const url = new URL(meta.source_url.trim());
    if (url.protocol !== "https:") errors.push("A URL da fonte oficial precisa ser https.");
  } catch {
    errors.push("Informe a URL oficial do edital (https://…).");
  }
  if (meta.source_published_on && !/^\d{4}-\d{2}-\d{2}$/.test(meta.source_published_on)) {
    errors.push("Data de publicação da fonte deve ser AAAA-MM-DD.");
  }
  return errors;
}
