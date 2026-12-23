// Regras das peças criadas pelas skills claude-*: vínculo com o edital, fontes, formato e legibilidade.
import { VISUAL_AREAS, VISUAL_CARDS } from "../../src/data/visualCards.ts";
import { PACKAGE_CARDS } from "../../src/data/visualPackages.ts";
import { ESTUDO_PCAC_INDEX } from "../../src/data/estudoPcAcIndex.ts";
import { desenhar } from "./desenho.mjs";

/** Disciplinas do bloco de peso 2 do Oficial Investigador (60 questões; Anexo II do Edital nº 001 SEAD/PCAC). */
export const PESO_2 = ["contabilidade", "estatistica", "arquivologia", "ti", "analise", "adm"];
export const ACERVO = [...VISUAL_CARDS, ...PACKAGE_CARDS];

const todos = (card, campo) => (card.body ?? []).flatMap((b) => b[campo] ?? []);
const letras = ["A", "B", "C", "D", "E"];
const naoConcentra = (gab) => gab.length < 4 || letras.every((l) => gab.filter((g) => g === l).length <= Math.ceil(gab.length / 2));

/** Formatos aceitos por skill e o que torna aquele formato útil. */
export const SKILLS = {
  "claude-mindmap": { kinds: ["esquema"], desenhos: ["mapa"] },
  "claude-flowchart": {
    kinds: ["fluxograma"], desenhos: ["fluxo"], corpo: true,
    extra: (c, d, e) => { if (!(d ? d.passos?.some((p) => p.tipo === "decisao") : todos(c, "steps").some((s) => s.includes("?")))) e("fluxograma sem decisão: use claude-steps ou inclua uma pergunta"); },
  },
  "claude-flashcards": {
    kinds: ["flashcard"], desenhos: ["cartao"],
    extra: (_c, d, e) => d?.cartoes?.forEach((x, i) => { if (!/\?|_{3}/.test(x.frente)) e(`cartão ${i + 1}: a frente precisa ser pergunta ou lacuna (___)`); }),
  },
  "claude-diagram": { kinds: ["resumo", "interativo"], desenhos: ["ciclo", "camadas"], corpo: true, extra: (c, d, e) => { if (!d && !c.body?.some((b) => b.network)) e("diagrama precisa de desenho (ciclo ou camadas) ou de network"); } },
  "claude-timeline": {
    kinds: ["linha"], corpo: true,
    extra: (c, _d, e) => {
      const marcos = [...todos(c, "items"), ...todos(c, "steps")];
      if (marcos.length < 3 || marcos.length > 9) e("linha do tempo: use de 3 a 9 marcos");
      marcos.forEach((m) => { if (!/^[^:—]{1,22}[:—]\s+.+/.test(m)) e(`marco fora do padrão "quando: o quê" (até 22 caracteres antes dos dois-pontos; hora como 14h30): ${m}`); });
    },
  },
  "claude-conceptmap": { kinds: ["esquema"], desenhos: ["conceitual"], extra: (_c, d, e) => { if (d && !d.foco) e("informe desenho.foco (conceito principal)"); } },
  "claude-memorypalace": { kinds: ["historia"], desenhos: ["palacio"], extra: (_c, d, e) => { const l = d?.locais?.map((x) => x.local) ?? []; if (new Set(l).size !== l.length) e("cada local do percurso deve ser diferente"); } },
  "claude-quizboard": {
    kinds: ["interativo"], corpo: true,
    extra: (c, _d, e) => {
      const q = c.body ?? [], gab = [];
      if (q.length < 3 || q.length > 6) e("painel: use de 3 a 6 questões, uma por bloco");
      q.forEach((b, i) => {
        if (!b.p) e(`questão ${i + 1}: falta o enunciado em p`);
        if (b.items?.length !== 5 || b.items.some((x, j) => !x.startsWith(`${letras[j]}) `))) e(`questão ${i + 1}: use cinco alternativas, de "A) " a "E) "`);
        const m = b.qa?.length === 1 && b.qa[0].a.match(/^([A-E])\. .{20,}/);
        if (!m) e(`questão ${i + 1}: qa deve ter uma resposta "X. comentário"`); else gab.push(m[1]);
      });
      if (!naoConcentra(gab)) e("gabarito concentrado em uma letra");
      if (!/inédit/i.test(c.caption ?? "")) e('a legenda deve dizer "Questões inéditas"');
    },
  },
  "claude-sticky-notes": { kinds: ["postit"], corpo: true, extra: (c, _d, e) => { if (c.body?.length > 2 || JSON.stringify(c.body ?? "").length > 620) e("post-it longo: uma ideia por bilhete"); } },
  "claude-summary": { kinds: ["resumo"], corpo: true, extra: (c, _d, e) => { if (!(c.body?.length >= 2 && c.body.length <= 5)) e("resumo: de 2 a 5 blocos"); if (!todos(c, "alert").length) e("resumo sem alerta: registre a exceção ou a confusão do tema"); } },
  "claude-explain": { kinds: ["interativo", "lei"], corpo: true, extra: (c, _d, e) => { const t = JSON.stringify(c.body ?? ""); if (!/exemplo/i.test(t)) e("explicação sem exemplo"); if (!/contraexemplo|não é o caso|cuidado/i.test(t)) e("explicação sem contraexemplo"); if (!todos(c, "qa").length) e("explicação sem pergunta de checagem"); } },
  "claude-analogy": { kinds: ["comparativo"], corpo: true, extra: (c, _d, e) => { if (!c.body?.some((b) => b.table?.head.length === 3)) e("analogia precisa da tabela [\"\", na analogia, no conceito]"); if (!/falha|limite/i.test(todos(c, "alert").join(" "))) e("diga onde a analogia falha (alert)"); } },
  "claude-steps": { kinds: ["exemplo"], corpo: true, extra: (c, _d, e) => { const s = todos(c, "steps"); if (s.length < 3 || s.length > 10) e("resolução: de 3 a 10 passos"); if (!/confira|conferência/i.test(JSON.stringify(c.body ?? ""))) e("resolução sem conferência do resultado"); } },
  "claude-infographic": { kinds: ["resumo"], desenhos: ["infografico"] },
  "claude-compare": { kinds: ["comparativo", "tabela"], corpo: true, extra: (c, _d, e) => { const t = c.body?.find((b) => b.table)?.table; if (!t) return e("comparação precisa de tabela"); if (t.rows.length < 3) e("compare ao menos 3 critérios"); if (c.kind === "comparativo" && t.head.length !== 3) e('comparativo é para dois itens; com 3 ou mais use kind "tabela"'); if (t.rows.some((r) => r.some((x) => !x.trim()))) e("célula vazia na tabela"); } },
  "claude-review": { kinds: ["checklist"], corpo: true, extra: (c, _d, e) => { if (todos(c, "qa").length < 3) e("revisão: ao menos 3 perguntas antes de rever o conteúdo"); if (!todos(c, "check").length) e("revisão sem itens de retomada para marcar"); } },
};

const CAMPOS = { h: "string", p: "string", alert: "string", items: "lista", steps: "lista", check: "lista", qa: "qa", table: "table", network: "network" };
const OFICIAL = /(^|\.)(planalto\.gov\.br|leg\.br|jus\.br|gov\.br|mp\.br)$/i;
const JURIDICO = /\bart(\.|igo)\s*\d|\blei (complementar |orgânica )?n[ºo°.]|\blei\s+\d|\bdecreto(-lei)?\s+n?[ºo°.]?\s*\d|\bsúmula\b|\bcódigo (penal|de processo)|\bconstituição\b/i;
const INCIDENCIA = /\bIDECAN\b[^.]{0,50}\b(cobrou|caiu|repetiu|repete|adora|sempre)|\b(caiu|caem|cobrad[ao]s?)\b[^.]{0,50}\bIDECAN\b|\d+\s?%\s+d[ao]s\s+(provas|questões)|\bmais (cobrad|cai)/i;

function conferirFontes(fontes, texto, erro) {
  if (!fontes?.length) return erro("informe ao menos uma fonte");
  for (const f of fontes) {
    if (!f.titulo || !(f.url || f.arquivo)) erro("fonte sem titulo ou sem url/arquivo");
    if (f.url && !/^\d{4}-\d{2}-\d{2}$/.test(f.conferidoEm ?? "")) erro(`fonte "${f.titulo}": falta conferidoEm (AAAA-MM-DD)`);
  }
  const oficial = fontes.some((f) => { try { return OFICIAL.test(new URL(f.url).hostname); } catch { return false; } });
  if (JURIDICO.test(texto) && !oficial) erro("texto cita norma ou súmula: inclua a fonte oficial (Planalto, Câmara, Senado, tribunal ou órgão) com a data da conferência");
  if (INCIDENCIA.test(texto) && !fontes.some((f) => f.tipo === "prova")) erro("afirma incidência ou cobrança da banca sem fonte do tipo \"prova\"");
}

function conferirVinculo({ area, topic, sub }, erro) {
  if (!VISUAL_AREAS.some((a) => a.id === area)) return erro(`área desconhecida: ${area}`);
  const assuntos = ESTUDO_PCAC_INDEX[area] ?? [];
  if (assuntos.length && !assuntos.some((t) => t.id === topic)) erro(`topic "${topic}" não pertence a "${area}"; use: ${assuntos.map((t) => t.id).join(", ")}`);
  if (!assuntos.length && topic) erro(`a área "${area}" não tem topic no índice: deixe só o sub`);
  if (!sub?.trim()) erro("informe sub (subassunto, nas palavras do edital)");
}

function conferirBloco(b, i, erro) {
  const onde = `bloco ${i + 1}`;
  for (const [k, v] of Object.entries(b)) {
    const tipo = CAMPOS[k];
    if (!tipo) { erro(`${onde}: campo desconhecido "${k}"`); continue; }
    if (tipo === "string" && typeof v !== "string") erro(`${onde}: ${k} deve ser texto`);
    if (tipo === "lista") {
      if (!Array.isArray(v) || !v.length || v.some((x) => typeof x !== "string")) { erro(`${onde}: ${k} deve ser lista de textos`); continue; }
      if (new Set(v).size !== v.length) erro(`${onde}: ${k} tem itens repetidos`);
      v.forEach((x) => { if (x.length > 200) erro(`${onde}: item com ${x.length} caracteres (máximo 200): ${x.slice(0, 40)}…`); });
    }
  }
  if ((b.p ?? "").length > 380) erro(`${onde}: parágrafo com ${b.p.length} caracteres (máximo 380)`);
  if ((b.alert ?? "").length > 300) erro(`${onde}: alerta com mais de 300 caracteres`);
  if (b.qa?.some?.((q) => !q.q || !q.a)) erro(`${onde}: qa precisa de q e a`);
  if (b.table && (b.table.rows ?? []).some((r) => r.length !== b.table.head.length)) erro(`${onde}: linha da tabela com número de colunas diferente do cabeçalho`);
  if (b.network && b.network.links?.length !== b.network.nodes?.length - 1) erro(`${onde}: network precisa de um vínculo entre cada par de nós seguidos`);
}

/** Questões autorais ficam em rascunho para revisão humana; nunca vão ao banco por aqui. */
function validarQuestoes(p) {
  const erros = [], erro = (m) => erros.push(m);
  conferirVinculo(p, erro);
  conferirFontes(p.fontes, JSON.stringify(p.questoes ?? ""), erro);
  if (p.status !== "rascunho") erro('status deve ser "rascunho": a publicação depende de revisão');
  if (p.origem !== "inédita") erro('origem deve ser "inédita"');
  if (!p.questoes?.length) erro("sem questões");
  for (const [i, q] of (p.questoes ?? []).entries()) {
    const n = `questão ${i + 1}`, alts = letras.map((l) => q.alternativas?.[l] ?? "");
    if (!q.enunciado) erro(`${n}: sem enunciado`);
    if (alts.some((a) => !a) || Object.keys(q.alternativas ?? {}).length !== 5) { erro(`${n}: use cinco alternativas, de A a E`); continue; }
    if (new Set(alts.map((a) => a.trim().toLowerCase())).size !== 5) erro(`${n}: alternativas repetidas`);
    if (!letras.includes(q.gabarito)) { erro(`${n}: gabarito inválido`); continue; }
    if (letras.some((l) => !q.comentarios?.[l])) erro(`${n}: comente as cinco alternativas`);
    if (alts.some((a) => /(todas|nenhuma) (as|das) (alternativas|anteriores)/i.test(a))) erro(`${n}: evite "todas/nenhuma das anteriores"`);
    const certa = q.alternativas[q.gabarito].length, media = (alts.join("").length - certa) / 4;
    if (certa > 40 && certa > media * 1.6) erro(`${n}: a alternativa correta se entrega pelo tamanho`);
  }
  if (!naoConcentra((p.questoes ?? []).map((q) => q.gabarito))) erro("gabarito concentrado em uma letra");
  return { erros, avisos: [] };
}

/** `atualizar`: a peça já publicada pela mesma skill pode manter o próprio id. */
export function validar(p, { atualizar = false } = {}) {
  if (p?.skill === "claude-questions") return validarQuestoes(p);
  const erros = [], avisos = [], erro = (m) => erros.push(m), regra = SKILLS[p?.skill], c = p?.card, d = p?.desenho;
  if (!regra) return { erros: [`skill desconhecida: ${p?.skill}`], avisos };
  if (!c) return { erros: ["falta card"], avisos };
  const texto = JSON.stringify([c, d ?? ""]);
  if (!/^claude-[a-z0-9]+(-[a-z0-9]+)+$/.test(c.id ?? "")) erro("id deve seguir claude-<area>-<tema>-<formato>, em minúsculas e sem acento");
  if (!regra.kinds.includes(c.kind)) erro(`${p.skill} usa kind ${regra.kinds.join(" ou ")}`);
  if (!c.title || c.title.length > 70) erro("title obrigatório, até 70 caracteres");
  if (!c.caption || c.caption.length > 170) erro("caption obrigatória, até 170 caracteres");
  if (!c.alt || c.alt.length < 40 || c.alt.length > 320) erro("alt deve descrever a peça em 40 a 320 caracteres");
  if (c.generatedWith !== "claude") erro('generatedWith deve ser "claude"');
  if (!Number.isInteger(c.order)) erro("order deve ser um número inteiro (posição no pacote de estudo)");
  if (c.image || c.back) erro("não informe image/back: o comando publicar preenche");
  conferirVinculo(c, erro);
  conferirFontes(p.fontes, texto, erro);
  if (d && c.body) erro("use desenho ou body, não os dois");
  if (d && !regra.desenhos?.includes(d.tipo)) erro(`${p.skill} não usa desenho "${d.tipo}"`);
  if (!d && !(regra.corpo && c.body?.length)) erro(regra.corpo ? "falta body" : `falta desenho do tipo ${regra.desenhos.join(" ou ")}`);
  c.body?.forEach((b, i) => conferirBloco(b, i, erro));
  if (texto.split(/\s+/).length > 420) erro("peça com mais de 420 palavras: divida em duas");
  regra.extra?.(c, d, erro);
  if (d && regra.desenhos?.includes(d.tipo)) { try { desenhar(d, c.title ?? "", "teste"); } catch (x) { erro(`desenho: ${x.message}`); } }
  const outras = ACERVO.filter((x) => !(atualizar && x.id === c.id));
  if (outras.some((x) => x.id === c.id)) erro(`já existe peça com o id ${c.id}`);
  const norm = (s) => (s ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  if (outras.some((x) => x.area === c.area && norm(x.title) === norm(c.title))) erro(`já existe peça com o título "${c.title}"`);
  const parecidas = outras.filter((x) => x.area === c.area && x.kind === c.kind && (x.topic ?? "") === (c.topic ?? ""));
  if (parecidas.length) avisos.push(`mesmo formato já existe neste assunto, confira se não repete: ${parecidas.map((x) => x.title).join("; ")}`);
  return { erros, avisos };
}
