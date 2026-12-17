// Verifica a página oficial do Cebraspe (SEAP-MA 2026) e baixa, sem autenticação, os documentos públicos de provas e gabaritos.
// Uso: NODE_PATH=$(npm root -g) node scripts/seap-ma-2026-fetch.mjs <pasta-de-saida>
// Não acessa as "consultas individuais" (exigem credenciais do candidato) e não contorna nenhuma restrição.
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "node:fs";
import path from "node:path";
const out = process.argv[2] || "tmp/seap-ma-2026";
fs.mkdirSync(out, { recursive: true });
const PAGES = [
  ["inspetor_monitor", "https://www.cebraspe.org.br/concursos/SEAP_MA_26_INSPETOR_MONITOR"],
  ["especialista_assistente", "https://www.cebraspe.org.br/concursos/seap_ma_26_especialista_assistente"],
];
const browser = await chromium.launch();
const page = await browser.newPage();
const found = [];
for (const [nome, url] of PAGES) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  const links = await page.evaluate(() => [...document.querySelectorAll("a")].map(a => [a.innerText.trim().replace(/\s+/g, " "), a.href]));
  for (const [t, h] of links) {
    if (!/cdn\.cebraspe\.org\.br.*\.pdf$/i.test(h)) continue;
    if (!/(prova|caderno|gabarito|padr[aã]o|discursiv|objetiv)/i.test(t)) continue;
    if (/inscri|locais|isen|taxa|relaç|atendimento|quantitativo|retifica/i.test(t)) continue;
    found.push({ concurso: nome, titulo: t, url: h });
  }
}
await browser.close();
fs.writeFileSync(path.join(out, "documentos_publicos.json"), JSON.stringify(found, null, 1));
for (const f of found) {
  const nome = f.concurso + "__" + f.titulo.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "_").slice(0, 70) + ".pdf";
  const r = await fetch(f.url);
  if (r.ok) fs.writeFileSync(path.join(out, nome), Buffer.from(await r.arrayBuffer()));
  console.log(r.status, nome);
}
console.log(found.length ? "documentos encontrados: " + found.length : "nenhum caderno/gabarito público ainda");
