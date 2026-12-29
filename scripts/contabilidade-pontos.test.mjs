import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import conteudo from "../src/data/estudoPcAcConteudo.json" with { type: "json" };
import { CONT_SUBTEMAS, contQuestionTopic, contSubtema } from "../src/data/contSubtemas.ts";
import { pointOfPart } from "../src/lib/studyPoints.ts";
import { lessonHtml, splitTheory } from "../src/lib/theoryParts.ts";

const ler = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const aulas = conteudo.subjects.find((s) => s.id === "contabilidade").topics;
const NOVA = "zzzzzzzz-0000";

test("Contabilidade: os pontos cobrem as aulas do edital e cada parte fica em um só", () => {
  assert.deepEqual(Object.keys(CONT_SUBTEMAS).filter((k) => !k.startsWith("+")).sort(), aulas.map((a) => a.id).sort());
  const ids = Object.values(CONT_SUBTEMAS).flat().map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const aula of aulas) {
    const partes = splitTheory(lessonHtml(aula)).map((p) => p.label);
    for (const ponto of CONT_SUBTEMAS[aula.id]) for (const inicio of ponto.partes) assert.ok(partes.some((p) => p.startsWith(inicio)), `${aula.id}: ${inicio}`);
    for (const parte of partes) assert.ok(CONT_SUBTEMAS[aula.id].filter((p) => p.partes.some((i) => parte.startsWith(i))).length <= 1, parte);
    for (const parte of partes.filter((p) => !pointOfPart(aula.id, p)))
      assert.match(parte, /^Para começar|^Resumo|^Macetes|^Como diferenciar|^Exemplos? |^Exemplos? resolvidos?$|^Pegadinhas|^Teste rápido|^Cuidado|^Ligação/, `${aula.id}: ${parte}`);
  }
});

test("Contabilidade: a leitura do enunciado vale mais que o rótulo genérico", () => {
  const lidas = [...ler("src/data/contSubtemas.ts").matchAll(/^ {2}(\w+): "([0-9a-f ]+)",$/gm)].flatMap(([, ponto, l]) => l.split(" ").map((id) => [id, ponto]));
  assert.ok(lidas.length > 450);
  assert.equal(new Set(lidas.map(([id]) => id)).size, lidas.length);
  for (const [id, ponto] of lidas) {
    assert.match(id, /^[0-9a-f]{8}$/);
    const assunto = contQuestionTopic(id, "Escrituração contábil");
    assert.equal(contSubtema(assunto, id, "Escrituração contábil")?.id, ponto, id);
  }
  // Pergunta de patrimônio líquido com rótulo de movimentações financeiras.
  assert.equal(contQuestionTopic("b8e4fbe9-0000", "Análise de movimentações financeiras"), "cont_conc");
});

test("Contabilidade: nomes do banco caem no assunto e no ponto certos", () => {
  for (const [nome, assunto, ponto] of [
    ["Contabilidade: conceito de patrimônio líquido", "cont_conc", "conc_pl"], ["Contabilidade: fatos modificativos e permutativos", "cont_conc", "conc_fatos"],
    ["Contabilidade: conceito de ciência que registra variações patrimoniais", "cont_conc", "conc_obj"], ["Sociedades por ações: operação de cisão", "cont_conc", "conc_soc"],
    ["Contabilidade: livro-razão", "cont_escrit", "esc_livros"], ["Balancete de verificação: número de colunas", "cont_escrit", "esc_bal"],
    ["Contabilidade: compra de terreno à vista e lançamento", "cont_escrit", "esc_lanc"], ["Índices de liquidez", "cont_dem", "dem_ind"],
    ["Contabilidade: regime de competência versus regime de caixa", "cont_dem", "dem_reg"], ["DRE: deduções sobre vendas", "cont_dem", "dem_bruto"],
    ["Contabilidade: natureza dos saldos de fornecedores e impostos a recolher", "cont_contas", "contas_plano"], ["Depreciação — métodos", "cont_contas", "contas_red"],
    ["Conciliação bancária", "cont_mov", "mov_conc"], ["Lavagem de dinheiro — fases", "cont_banco", "ban_lav"], ["Desconto comercial simples", "cont_mf", "mf_desc"],
    ["Impairment e goodwill", "+Normas contábeis avançadas", "nor_imp"], ["Despesa pública — estágios", "+Contabilidade pública", "pub_desp"],
  ]) {
    assert.equal(contQuestionTopic(NOVA, nome), assunto, nome);
    assert.equal(contSubtema(assunto, NOVA, nome)?.id, ponto, nome);
  }
  // Vínculo gravado manda no assunto; o ponto sai dentro dele.
  assert.equal(contSubtema("cont_conc", NOVA, "Regime de competência")?.id, "conc_obj");
  assert.equal(contSubtema("+Custos", NOVA, "Custos diretos e indiretos; rateio")?.id, "cus_rat");
  assert.equal(contSubtema("cont_dem", NOVA, "Tema desconhecido"), undefined);
});
