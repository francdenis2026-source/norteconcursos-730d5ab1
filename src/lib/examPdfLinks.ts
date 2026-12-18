/** Original exam PDFs recovered from the import files, verified by SHA-256.
 * Only entries in this manifest resolve to bundled public assets.
 */
const archivedFiles: Readonly<Record<string, string>> = {
  "2e5ca54a5ce8f2cfd89f5da59dca4ddfe7d07dbd3ea3f7efa65942ba9accea9d": "pc26_cebraspe-pc-ma-investigador-g1-prova.pdf",
  "33f7d623749e48d19e91263eddc916d0cac9713924a34ac90c2bda66eb16432a": "pc26_cebraspe-pc-ma-investigador-g2-prova.pdf",
  "a078bdd91da15d1311a63fb3b9426739fd6a3d7d7e920366ec31b046d4b24706": "pc26_cesgranrio-2026-pc-ap-delegado-de-policia-civil-prova.pdf",
  "928dc89c420c5b3baa971e7f862ae221883a6c0a08e0737ad2bb28752377896d": "pc26_cesgranrio-2026-pc-ap-oficial-investigador-de-policia-civil-prova.pdf",
  "5b8f6b70a46f0332ec0bf8dd1d078278ed785274df43bb3bb306eddf1f773d15": "pc26_cespe-cebraspe-2026-pc-ma-delegado-de-policia-civil-3-classe-prova.pdf",
  "975c42ff068ea2491ffb0ea54da392c0f6df01e77c0da70891492d1c7aaae33e": "pc26_fundatec-2026-pc-rs-escrivao-e-inspetor-de-policia-p1-prova.pdf",
  "fc2e288252cc30689e4bd69d8a733f326aa0e3e4085d6a7e8c9019b6ab9a3e09": "pc26_fundatec-2026-pc-rs-escrivao-e-inspetor-de-policia-p2-prova.pdf",
  "ba2049107d9ecf63c373c94cdca4e8ea8d8bf58b69e221f6eedda6232be5c63f": "pc26_ibade-2026-pc-es-oficial-investigador-de-policia-prova.pdf",
  "670b7d74ea4f00e1b4a3e833f116626fb789bc327d4ee6894fba6f6f1dde3f11": "pc26_instituto-aocp-2026-pc-ba-delegado-de-policia-prova.pdf",
  "8e74f20ce7e72a1f4646a5fb056662f57c6c7797499a51cf63ba615813600dc0": "pc26_instituto-aocp-2026-pc-ba-escrivao-de-policia-civil-prova.pdf",
  "4b21acfddf4f79aadcade40d65e689641bb0eb5c6b39784d404c81064971f8d9": "pc26_instituto-aocp-2026-pc-ba-investigador-de-policia-civil-prova.pdf",
  "8f8c8781ac2ff71c52bcd25a65d794f8eeac2a2f48ef58f1421be002bc76be78": "pc26_cesgranrio-2026-pc-ap-delegado-de-policia-civil-gabarito.pdf",
  "52bc7c5183484548d939536d28b3297b170a080c4525741c5f346a15b329c309": "pc26_instituto-aocp-2026-pc-ba-delegado-de-policia-gabarito.pdf",
  "f7e560216d8c2db988f8d73dd4610ff169301081aa5e020536b86ab8ba2a8726": "pc26_instituto-aocp-2026-pc-ba-investigador-de-policia-civil-gabarito.pdf"
};

const archivedKeysByPaper: Readonly<Record<string, string>> = {
  // AOCP generic download endpoint: match the stored answers before linking.
  "670b7d74ea4f00e1b4a3e833f116626fb789bc327d4ee6894fba6f6f1dde3f11": "52bc7c5183484548d939536d28b3297b170a080c4525741c5f346a15b329c309",
  "4b21acfddf4f79aadcade40d65e689641bb0eb5c6b39784d404c81064971f8d9": "f7e560216d8c2db988f8d73dd4610ff169301081aa5e020536b86ab8ba2a8726",
};

function archiveHash(value: unknown): string | null {
  return typeof value === "string" ? /^urn:sha256:([a-f0-9]{64})$/i.exec(value.trim())?.[1]?.toLowerCase() ?? null : null;
}

function archivedPdf(hash: string | null): string | null {
  const name = hash && Object.prototype.hasOwnProperty.call(archivedFiles, hash) ? archivedFiles[hash] : null;
  return name ? `/media/provas/${hash}/${name}` : null;
}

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

/** Exact legacy filenames, matched to public copies by booklet and item samples.
 * Do not change physical paper identity or infer a URL from an arbitrary filename.
 */
const legacyProofs: Readonly<Record<string, string>> = {
  "idecan-2022-pc-ba-perito-criminal-prova.pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/91008/idecan-2022-pc-ba-perito-criminal-de-policia-civil-prova.pdf",
  "idecan-2022-pc-ba-perito-medico-legista-prova.pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/91007/idecan-2022-pc-ba-perito-medico-legista-de-policia-civil-prova.pdf",
  "idecan-2022-pc-ba-perito-odonto-legal-prova.pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/91009/idecan-2022-pc-ba-perito-odonto-legal-de-policia-civil-prova.pdf",
  "idecan-2022-pc-ba-perito-tecnico-prova.pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-prova.pdf",
  "idecan-2021-pc-ce-escrivao-prova.pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/83736/idecan-2021-pc-ce-escrivao-de-policia-civil-prova.pdf",
  "idecan-2021-pc-ce-inspetor-prova.pdf": "https://arquivos.qconcursos.com/prova/arquivo_prova/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-prova.pdf"
};
const legacyKeys: Readonly<Record<string, string>> = {
  "idecan-2022-pc-ba-peritos-gabarito.pdf": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf",
  "idecan-2021-pc-ce-gabarito.pdf": "https://arquivos.qconcursos.com/prova/arquivo_gabarito/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-gabarito.pdf"
};

function legacyPdf(value: unknown, manifest: Readonly<Record<string, string>>): string | null {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(manifest, value.trim())
    ? publicExamPdfUrl(manifest[value.trim()]) : null;
}

/** Indicate copies with answers/justifications and combined key documents. */
export function examPdfLabel(label: string, url: string): string {
  if (url === "https://olivaesouza.com.br/wp-content/uploads/2026/09/Concurso-PCDF-Delegado-caderno-de-prova-1.pdf" && label === "PDF da prova") return "Prova PDF (com justificativas)";
  if (url === legacyKeys["idecan-2021-pc-ce-gabarito.pdf"] && label === "Gabarito PDF") return "Gabarito PDF (confira o tipo)";
  return label;
}

type ExamPdfMetadata = { examSourceUrl?: string | undefined; examAnswerKeyUrl?: string | undefined };

/** Collect only links from the selected paper, preserving different booklets and answer keys. */
export function examPdfLinks(questions: readonly ExamPdfMetadata[]) {
  const proofs = new Set<string>();
  const keys = new Set<string>();
  for (const q of questions) {
    const sourceHash = archiveHash(q.examSourceUrl);
    const proof = archivedPdf(sourceHash) ?? publicExamPdfUrl(q.examSourceUrl) ?? legacyPdf(q.examSourceUrl, legacyProofs);
    const key = archivedPdf(archiveHash(q.examAnswerKeyUrl)) ?? publicExamPdfUrl(q.examAnswerKeyUrl) ?? legacyPdf(q.examAnswerKeyUrl, legacyKeys) ??
      archivedPdf(sourceHash ? archivedKeysByPaper[sourceHash] ?? null : null);
    if (proof) proofs.add(proof);
    if (key) keys.add(key);
  }
  // If metadata uses the answer key as the source, avoid presenting it as a booklet.
  for (const key of keys) proofs.delete(key);
  return { proofs: [...proofs].sort(), keys: [...keys].sort() };
}
