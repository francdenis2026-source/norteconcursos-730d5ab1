// Uso (na raiz do projeto):
//   node --import ./scripts/alias.mjs scripts/claude-visual/pecas.mjs acervo [area]
//   ... pecas.mjs validar <rascunho.json>...
//   ... pecas.mjs desenhar <rascunho.json>... [--png]   grava o SVG (e o PNG, para olhar) ao lado do rascunho
//   ... pecas.mjs publicar <rascunho.json> [--atualizar]
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { VISUAL_AREAS } from "../../src/data/visualCards.ts";
import { ESTUDO_PCAC_INDEX } from "../../src/data/estudoPcAcIndex.ts";
import { ACERVO, PESO_2, validar } from "./regras.mjs";
import { desenhar } from "./desenho.mjs";

const RAIZ = path.resolve(import.meta.dirname, "../.."), PECAS = path.join(import.meta.dirname, "pecas");
const IMAGENS = "/media/visuais/claude", SAIDA = path.join(RAIZ, "src/data/visualClaude.json");
const FORMATO = { mapa: "Mapa mental", conceitual: "Mapa conceitual", ciclo: "Diagrama", camadas: "Diagrama", fluxo: "Fluxograma", palacio: "Palácio da memória", cartao: "Flashcards", infografico: "Infográfico" };
const ler = (f) => JSON.parse(readFileSync(f, "utf8"));
const svgs = (p) => desenhar(p.desenho, p.card.title, `${FORMATO[p.desenho.tipo]}  /  ${VISUAL_AREAS.find((a) => a.id === p.card.area).label}`);

function checar(f, opcoes) {
  let r;
  try { r = validar(ler(f), opcoes); } catch (e) { r = { erros: [e.message], avisos: [] }; }
  console.log(`${r.erros.length ? "REPROVADA" : "OK"}  ${f}`);
  r.erros.forEach((e) => console.log(`  erro: ${e}`));
  r.avisos.forEach((a) => console.log(`  aviso: ${a}`));
  if (r.erros.length) process.exitCode = 1;
  return !r.erros.length;
}

/** PNG só para conferência visual; depende do Playwright instalado na máquina. */
async function gravarPng(lista) {
  let chromium;
  try { ({ chromium } = createRequire(import.meta.url)("playwright")); } catch { return console.log("PNG não gerado (sem Playwright): abra o SVG no navegador para conferir."); }
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 720, height: 900 } });
  for (const f of lista) {
    await pg.setContent(`<body style="margin:0">${readFileSync(f, "utf8")}`);
    await pg.screenshot({ path: f.replace(/svg$/, "png"), fullPage: true });
    console.log(f.replace(/svg$/, "png"));
  }
  await b.close();
}

const [cmd, ...resto] = process.argv.slice(2), arquivos = resto.filter((a) => !a.startsWith("--")), atualizar = resto.includes("--atualizar");
if (cmd === "acervo") {
  for (const a of VISUAL_AREAS.filter((x) => (arquivos.length ? arquivos.includes(x.id) : PESO_2.includes(x.id)))) {
    console.log(`\n## ${a.id} (${a.label})${PESO_2.includes(a.id) ? " · peso 2" : ""}`);
    const linhas = [...(ESTUDO_PCAC_INDEX[a.id] ?? []), { id: undefined, title: "sem topic" }];
    for (const t of linhas) {
      const itens = ACERVO.filter((c) => c.area === a.id && c.topic === t.id);
      if (t.id || itens.length || linhas.length === 1) console.log(`- ${t.id ?? "(só sub)"} · ${t.title}: ${itens.map((c) => `${c.kind} "${c.title}"`).join("; ") || "nenhuma peça"}`);
    }
  }
} else if (cmd === "validar" && arquivos.length) {
  arquivos.forEach((f) => checar(f));
} else if (cmd === "desenhar" && arquivos.length) {
  const feitos = [];
  for (const f of arquivos) {
    const p = ler(f);
    if (!p.desenho) { console.log(`${f}: peça de texto, sem imagem`); continue; }
    const s = svgs(p), base = f.replace(/\.json$/, "");
    writeFileSync(`${base}.svg`, s.frente);
    if (s.verso) writeFileSync(`${base}-verso.svg`, s.verso);
    const novos = [`${base}.svg`, ...(s.verso ? [`${base}-verso.svg`] : [])];
    console.log(novos.join(" e "));
    feitos.push(...novos);
  }
  if (feitos.length && resto.includes("--png")) await gravarPng(feitos);
} else if (cmd === "publicar" && arquivos.length === 1) {
  const p = ler(arquivos[0]);
  if (p.skill === "claude-questions") { console.log("Questões não são publicadas por aqui: ficam em docs/content-review/claude-questoes para revisão."); process.exit(1); }
  if (!checar(arquivos[0], { atualizar: atualizar && existsSync(path.join(PECAS, `${p.card?.id}.json`)) })) process.exit(1);
  const pub = (s) => path.join(RAIZ, "public", s);
  if (p.desenho) {
    const s = svgs(p);
    mkdirSync(pub(IMAGENS), { recursive: true });
    writeFileSync(pub(`${IMAGENS}/${p.card.id}.svg`), s.frente);
    if (s.verso) writeFileSync(pub(`${IMAGENS}/${p.card.id}-verso.svg`), s.verso);
  }
  writeFileSync(path.join(PECAS, `${p.card.id}.json`), `${JSON.stringify(p, null, 2)}\n`);
  const cards = readdirSync(PECAS).filter((f) => f.endsWith(".json")).sort().map((f) => {
    const q = ler(path.join(PECAS, f));
    return { ...q.card, ...(q.desenho && { image: `${IMAGENS}/${q.card.id}.svg` }), ...(q.desenho?.tipo === "cartao" && { back: `${IMAGENS}/${q.card.id}-verso.svg` }) };
  });
  writeFileSync(SAIDA, `${JSON.stringify(cards, null, 2)}\n`);
  console.log(`Registrada no Estudo Visual: ${p.card.title}. Rode tsc, testes e build antes de enviar.`);
} else {
  console.log("Comandos: acervo [area] · validar <arquivo...> · desenhar <arquivo...> [--png] · publicar <arquivo> [--atualizar]");
  process.exitCode = 1;
}
