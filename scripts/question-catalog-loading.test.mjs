import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fetchAllRows, requestQueue, uuidRanges } from "../src/lib/catalog.ts";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("faixas de códigos cobrem tudo, em ordem, sem buraco nem repetição", async () => {
  const ids = Array.from({ length: 256 * 12 }, (_, i) => `${(i % 256).toString(16).padStart(2, "0")}${String(i).padStart(6, "0")}-0000-4000-8000-000000000000`).sort();
  for (const partes of [1, 3, 4, 5, 8]) {
    const faixas = uuidRanges(partes);
    assert.equal(faixas[0].from, null);
    assert.equal(faixas.at(-1).to, null);
    const lidas = (await Promise.all(faixas.map((f) => {
      const linhas = ids.filter((id) => (!f.from || id >= f.from) && (!f.to || id < f.to));
      return fetchAllRows(async (de, ate) => ({ data: linhas.slice(de, ate + 1), error: null, count: linhas.length }), 100, 10);
    }))).flat();
    assert.deepEqual(lidas, ids, `${partes} faixas`);
  }
});

test("a fila respeita o limite, termina todos e segue depois de um erro", async () => {
  const fila = requestQueue(2);
  let ativos = 0, maior = 0;
  const tarefa = (falha) => fila(async () => {
    maior = Math.max(maior, ++ativos);
    await new Promise((r) => setTimeout(r, 3));
    ativos -= 1;
    if (falha) throw new Error("rede");
    return 1;
  });
  const r = await Promise.allSettled([tarefa(), tarefa(true), tarefa(), tarefa(), tarefa(true), tarefa()]);
  assert.equal(r.filter((x) => x.status === "fulfilled").length, 4);
  assert.equal(maior, 2);
  assert.equal(await tarefa(), 1);
});

test("o acervo leve não baixa a anotação de revisão, e a marca de gabarito preliminar continua", () => {
  const hook = ler("src/hooks/useQuestionCatalog.ts");
  const carga = hook.slice(hook.indexOf("async function loadQuestionCatalog("), hook.indexOf("export function useExamPaperQuestions"));
  assert.doesNotMatch(carga, /"id,[^"]*review_note/);
  assert.match(carga, /like\("review_note", `%\$\{PRELIMINARY_KEY_MARK\}%`\)/);
  assert.match(carga, /marked\.has\(String\(row\["id"\]\)\) \? \{ \.\.\.row, review_note: PRELIMINARY_KEY_MARK \}/);
});

test("questões comentadas são marcadas nas quatro tabelas, sem baixar os comentários", () => {
  const hook = ler("src/hooks/useQuestionCatalog.ts");
  assert.doesNotMatch(hook, /get_reviewed_question_ids/); // a função não existe no banco: o filtro ficava vazio
  for (const par of [/"official_exam_questions", "review_note"\]/, /"curated_question_catalog", "explanation"\]/, /"board_exam_questions", "explanation"\]/, /"question_bank", "explanation"\]/])
    assert.match(hook, par);
  assert.match(hook, /"imatch", "Exemplo\( pr\[aá\]tico\)\?:"/);
  // duas leituras da mesma tabela com as mesmas colunas não podem dividir a mesma cópia em memória
  assert.match(hook, /table, base, extra, purpose,/);
});

test("telas que mostram enunciado ou comentário buscam o texto das questões", () => {
  for (const tela of ["src/components/dashboard/MetricQuestionList.tsx", "src/components/library/MaterialPractice.tsx", "src/routes/dashboard/edital.$topicId.tsx"])
    assert.match(ler(tela), /useQuestionTexts\(/, tela);
});

test("o Painel pede as questões sem esperar o texto das aulas, e as marcas dos filtros vêm depois", () => {
  const rota = ler("src/routes/dashboard/painel-investigador.tsx");
  assert.doesNotMatch(rota, /^import .*InvestigadorPanel"/m);
  assert.match(rota, /lazy\(loadPanel\)/);
  assert.match(rota, /useQuestionCatalog\(user\?\.id, real\)/);
  const hook = ler("src/hooks/useQuestionCatalog.ts");
  assert.match(hook, /await Promise\.all\(\[loadCurrency\(\), loadReviewed\(\)\]\)/);
  // carga antiga ou conta encerrada não pode sobrescrever o acervo atual
  assert.match(hook, /!== turn \|\| !queryClient\.getQueryData\(viewKey\)\) return/);
});
