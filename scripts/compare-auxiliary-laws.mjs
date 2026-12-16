// Read-only auxiliary legislative comparison. No automatic legal approval.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
export function extractArticles(text) {
  const pattern = /^(?:\*\*)?Art\.\s*(\d+|l97)(?:[ºo°])?((?:[-–][A-Z]+)*)(?:\.)?(?:\*\*)?(?=\s|$)/gm;
  const matches = [...text.matchAll(pattern)];
  const result = new Map();
  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const key = "art-" + (m[1] === "l97" ? "197" : m[1]) + m[2].replace(/–/g,"-").toLowerCase();
    const entry = { text: text.slice(m.index, matches[i+1]?.index ?? text.length).trim(), transcriptionWarning: m[1] === "l97" };
    result.set(key, [...(result.get(key) ?? []), entry]);
  }
  return result;
}
export function normalizeText(s) {
  return s.normalize("NFKC").replace(/\*/g,"").replace(/\s+/g," ").trim().toLowerCase();
}
export function compareArticles(markdown, units) {
  const articles = extractArticles(markdown);
  const rows = units.map(u => {
    const candidates = articles.get(u.unit_key) ?? [];
    return { key: u.unit_key, status: u.content_status, result: candidates.length === 0 ? "missing" : candidates.length > 1 ? "ambiguous" : candidates[0].transcriptionWarning ? "transcription_warning" : normalizeText(candidates[0].text) === normalizeText(u.body_text) ? "normalized_equal" : "review_difference" };
  });
  const keys = new Set(units.map(u => u.unit_key));
  return { legalValidation: false, rows, extra: [...articles.keys()].filter(k => !keys.has(k)) };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [, , markdownPath, unitsPath] = process.argv;
  if (!markdownPath || !unitsPath) throw new Error("Usage: node scripts/compare-auxiliary-laws.mjs law.md units.json");
  console.log(JSON.stringify(compareArticles(readFileSync(markdownPath,"utf8"), JSON.parse(readFileSync(unitsPath,"utf8"))), null, 2));
}
