/** Only direct HTTPS PDF references (including the IDECAN public download endpoint).
 * Private archive identifiers and generic contest pages are not downloadable PDFs.
 */
export function publicExamPdfUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    if (!url.hostname.includes(".") || /^(?:\d+\.|\[)|\.(?:local|internal|localhost)$/i.test(url.hostname)) return null;
    if ([...url.searchParams.keys()].some((key) => /token|signature|credential|secret|password|api[_-]?key|^sig$|^x-amz-/i.test(key))) return null;
    if (/(?:^|\/)storage\/v1\/object\/(?:sign|authenticated)\//i.test(url.pathname)) return null;
    const direct = /\.pdf$/i.test(url.pathname);
    const idecan = /^(?:antigo-)?concurso\.idecan\.org\.br$/i.test(url.hostname) &&
      /^\/ConcursoDownloadArquivo\.aspx$/i.test(url.pathname) &&
      /\.pdf$/i.test(url.searchParams.get("ID") ?? "") &&
      [...url.searchParams.keys()].every((key) => key === "ID" || key === "ID2");
    return direct || idecan ? url.href : null;
  } catch { return null; }
}

type ExamPdfMetadata = { examSourceUrl?: string | undefined; examAnswerKeyUrl?: string | undefined };

/** Collect only links from the selected paper, preserving different booklets and answer keys. */
export function examPdfLinks(questions: readonly ExamPdfMetadata[]) {
  const proofs = new Set<string>();
  const keys = new Set<string>();
  for (const q of questions) {
    const proof = publicExamPdfUrl(q.examSourceUrl);
    const key = publicExamPdfUrl(q.examAnswerKeyUrl);
    if (proof) proofs.add(proof);
    if (key) keys.add(key);
  }
  // If metadata uses the answer key as the source, avoid presenting it as a booklet.
  for (const key of keys) proofs.delete(key);
  return { proofs: [...proofs].sort(), keys: [...keys].sort() };
}
