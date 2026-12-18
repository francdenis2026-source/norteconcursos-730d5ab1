import test from "node:test";
import assert from "node:assert/strict";
import {
  parseQuestion,
  questionAnswers,
  questionAnswerLabel,
  isLegallyVerified,
  isOfficialUrl,
  isEligibleQuestion,
} from "../src/lib/questionFormat.ts";
import { fetchAllRows } from "../src/lib/catalog.ts";

const question = {
  text: "Julgue o item a seguir. Uma afirmação.",
  source: "curated",
  board: "IBADE",
};
test("authorial judgment does not inherit multiple choice from the board", () => {
  assert.deepEqual(questionAnswers(question), ["C", "E"]);
  assert.equal(questionAnswerLabel("C", question), "Certo");
});
test("Cebraspe multiple-choice booklet preserves its actual alternatives", () => {
  const q = {
    ...question,
    source: "official",
    board: "Cebraspe",
    text: "Escolha.\n(A) Um\n(B) Dois\n(C) Três\n(D) Quatro\n(E) Cinco",
  };
  assert.deepEqual(questionAnswers(q), ["A", "B", "C", "D", "E"]);
  assert.equal(questionAnswerLabel("C", q), "Alternativa C");
});
test("inline parenthesized and legacy alternatives preserve their contents", () => {
  for (const text of [
    "Escolha (A) Um; (B) Dois; (C) Três; (D) Quatro",
    "Escolha\n(A) Um; (B) Dois; (C) Três; (D) Quatro",
    "Escolha A) Um; B) Dois; C) Três; D) Quatro",
  ]) {
    const parsed = parseQuestion(text);
    assert.equal(parsed.stem, "Escolha");
    assert.deepEqual(
      parsed.options.map((o) => o.text),
      ["Um", "Dois", "Três", "Quatro"],
    );
  }
});
test("personal multiple choice with correct answer C retains all choices", () => {
  assert.deepEqual(
    questionAnswers({
      ...question,
      source: "personal",
      board: "Meu caderno",
      answer: "C",
      text: "Escolha (A) Um; (B) Dois; (C) Três; (D) Quatro",
    }),
    ["A", "B", "C", "D"],
  );
});
test("legal gates reject missing evidence, invalid dates and mixed sources", () => {
  const official = { url: "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm" };
  assert.equal(isLegallyVerified([], null, true), false);
  assert.equal(isLegallyVerified([], null, false), true);
  assert.equal(isLegallyVerified([official], "invalid"), false);
  assert.equal(isLegallyVerified([official], "2999-01-01"), false);
  assert.equal(
    isLegallyVerified([official, { url: "https://example.org/lei" }], "2020-01-01"),
    false,
  );
  assert.equal(
    isLegallyVerified([{ url: "https://planalto.gov.br.evil.example/lei" }], "2020-01-01"),
    false,
  );
  assert.equal(isLegallyVerified([official], "2020-01-01"), true);
});
test("draft, missing legal evidence, cancelled and pending context stay outside training", () => {
  const row = {
    content_status: "active",
    subject: "Informática",
    legal_basis: [],
    official_answer: "C",
  };
  assert.equal(isEligibleQuestion(row), true);
  for (const patch of [
    { content_status: "under_review" },
    { content_status: "draft" },
    { official_answer: "X" },
    { subject: "Direito Penal" },
    { context_review_required: true },
  ])
    assert.equal(isEligibleQuestion({ ...row, ...patch }), false);
});
test("pagination handles a server cap below requested page size without gaps", async () => {
  const all = Array.from({ length: 7 }, (_, id) => ({ id }));
  assert.deepEqual(
    await fetchAllRows(
      (from, to) =>
        Promise.resolve({ data: all.slice(from, Math.min(to + 1, from + 2)), error: null }),
      5,
    ),
    all,
  );
});
test("pagination does not silently accept failed requests", async () => {
  await assert.rejects(
    fetchAllRows(() => Promise.resolve({ data: null, error: new Error("offline") })),
    /offline/,
  );
});

test('reviewed ALEPE norms pass legal eligibility while search pages and lookalike hosts stay blocked', () => {
  const url = 'https://legis.alepe.pe.gov.br/texto.aspx?id=4937&tipo=TEXTOATUALIZADO';
  assert.equal(isOfficialUrl(url), true);
  assert.equal(isOfficialUrl(url.replace('TEXTOATUALIZADO', 'TEXTOORIGINAL')), true);
  const row = {content_status:'active', official_answer:'C', subject:'Legislação Estadual de Pernambuco', legal_review_required:true, legal_audit_completed:true, context_review_required:false, legal_basis:[{url}], law_version_checked_at:'2026-10-16T00:00:00Z'};
  assert.equal(isEligibleQuestion(row), true);
  assert.equal(isEligibleQuestion({...row, legal_audit_completed:false}), false);
  assert.equal(isEligibleQuestion({...row, law_version_checked_at:null}), false);
  for (const invalid of ['https://legis.alepe.pe.gov.br/pesquisaAvancada.aspx', url.replace('https:', 'http:'), url.replace('legis.alepe.pe.gov.br', 'legis.alepe.pe.gov.br.evil.example'), url.replace('4937', 'not-a-norm'), url.replace('TEXTOATUALIZADO', 'SEARCH'), url.replace('https://', 'https://user:password@')]) {
    assert.equal(isOfficialUrl(invalid), false);
    assert.equal(isEligibleQuestion({...row, legal_basis:[{url:invalid}]}), false);
  }
});
test('ALE-RO constitutional compilation is accepted without opening generic legislature pages',()=>{
 const url='https://www.al.ro.leg.br/downloads/constituicao-do-estado-de-rondonia';assert.equal(isOfficialUrl(url),true);
 for(const wrong of ['https://www.al.ro.leg.br/','https://www.al.ro.leg.br/noticias/lei',url+'?redirect=elsewhere',url.replace('https:','http:'),url.replace('www.al.ro.leg.br','www.al.ro.leg.br.evil.example')])assert.equal(isOfficialUrl(wrong),false);
});

test('reviewed biosafety source accepts only the exact Ministry of Health RDC capture',()=>{
 const url='https://bvsms.saude.gov.br/bvs/saudelegis/anvisa/2018/rdc0222_28_03_2018.pdf';
 assert.equal(isLegallyVerified([{url}],'2026-10-15T00:00:00Z',true),true);
 for(const wrong of [url.replace('https:','http:'),url+'?preview=1',url.replace('2018.pdf','2019.pdf'),url.replace('bvsms.saude.gov.br','bvsms.saude.gov.br.evil.test'),'https://bvsms.saude.gov.br/'])assert.equal(isOfficialUrl(wrong),false);
 assert.equal(isLegallyVerified([{url}],null,true),false);
});

test('MPRJ LC106 gate accepts only the reviewed official PDF and retains legal/date/context safeguards', () => {
  const url='https://www.mprj.mp.br/documents/20184/4361398/lei_complementar_estadual_106_2003.pdf/3c1e67b6-64db-850b-a005-7189e3f41e80?t=1764846735952';
  assert.equal(isOfficialUrl(url),true);
  for(const invalid of ['https://www.mprj.mp.br/',url.replace('106_2003','999_2026'),url.replace('www.mprj.mp.br','www.mprj.mp.br.evil.test'),url.replace('https:','http:'),url+'&old=1',url.split('?')[0]])assert.equal(isOfficialUrl(invalid),false);
  const row={content_status:'active',official_answer:'A',subject:'Direito Administrativo',legal_review_required:false,legal_audit_completed:true,context_review_required:false,legal_basis:[{url},{url:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12830.htm'}],law_version_checked_at:'2026-10-19T19:00:00Z'};
  assert.equal(isEligibleQuestion(row),true);
  for(const patch of [{content_status:'under_review'},{context_review_required:true},{law_version_checked_at:null},{law_version_checked_at:'2999-01-01'},{legal_basis:[{url:'https://www.mprj.mp.br/'}]}])assert.equal(isEligibleQuestion({...row,...patch}),false);
});


test("PC-BA reviewed sources allow only individually verified paths", () => {
  const urls = [
  "https://www.ba.gov.br/conselhodeeducacao/sites/site-cee/files/migracao_2024/arquivos/arquivos/File/Lei13182.pdf",
  "https://www.ba.gov.br/administracao/noticias/2026-03/8742/estado-cria-instrumento-para-desburocratizar-processos-correicionais",
  "https://portalsei.mpba.mp.br/wp-content/uploads/2019/06/lei-estadual-20-209-2011-dispoe-sobre-processo-administrativo.pdf",
  "https://www.ba.gov.br/policiacivil/sites/site-pcba/files/2025-01/LEI%20N%C2%BA%2011.370%20DE%2004%20DE%20FEVEREIRO%20DE%202009.pdf",
  "https://www.gov.br/gestao/pt-br/assuntos/estruturas-organizacionais/arquivos/manual-de-estruturas-organizacionais_2edicao.pdf",
  "https://legis.senado.leg.br/norma/528776/publicacao/34620736"
];
  for (const url of urls) {
    assert.equal(isOfficialUrl(url), true, url);
    assert.equal(isLegallyVerified([{ norma: "Fonte conferida", url }], "2024-01-01T00:00:00Z", true), true);
    for (const invalid of [url + "?unverified=1", url + "#other", url + "/unverified", url.replace("https://", "http://"), url.replace("https://", "https://user@")]) {
      assert.equal(isOfficialUrl(invalid), false, invalid);
    }
  }
});


test("PC cadernos lote 09 validates only exact official documents", () => {
  const urls = [
  "https://www.legislabahia.ba.gov.br/documentos/lei-no-14634-de-28-de-novembro-de-2023",
  "https://www.ba.gov.br/policiacivil/sites/site-pcba/files/2025-01/LEI%20N%C2%BA%2014.394%20DE%2015%20DE%20DEZEMBRO%20DE%202021.pdf",
  "https://consulta.tce.sc.gov.br/relatoriosdecisao/relatoriotecnico/2893035.HTM",
  "https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/51045_2434252/MCASP%20-%2011%C2%AA%20Edi%C3%A7%C3%A3o.pdf",
  "https://www.gov.br/coaf/pt-br/assuntos/noticias/ultimas-noticias/dia-nacional-de-prevencao-a-lavagem-de-dinheiro-1",
  "https://compras.es.gov.br/Media/Documentos/NLLC/Legisla%C3%A7%C3%A3o/Decreto%20Estadual%205545-R-2023%20-%20NLLC%20-%20Gest%C3%A3o%20de%20Contratos.pdf"
];
  for (const url of urls) {
    assert.equal(isOfficialUrl(url), true, url);
    assert.equal(isLegallyVerified([{ norma: "Fonte conferida", url }], "2024-01-01T00:00:00Z", true), true);
    for (const invalid of [url + "?unverified=1", url + "#other", url + "/unverified", url.replace("https://", "http://"), url.replace("https://", "https://user@")]) {
      assert.equal(isOfficialUrl(invalid), false, invalid);
    }
  }
});
