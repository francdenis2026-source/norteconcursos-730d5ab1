import test from "node:test";
import assert from "node:assert/strict";
import { publicExamPdfUrl, examPdfLinks, examPdfLabel } from "../src/lib/examPdfLinks.ts";

test("accepts direct PDFs and the official IDECAN PDF download endpoint", () => {
  const paper = "https://conhecimento.fgv.br/sites/default/files/prova.PDF";
  const key = "https://concurso.idecan.org.br/ConcursoDownloadArquivo.aspx?ID=ABC.pdf&ID2=1";
  assert.equal(publicExamPdfUrl(paper), paper);
  assert.equal(publicExamPdfUrl(key), key);
  assert.equal(publicExamPdfUrl("https://cdn.cebraspe.org.br/concursos/caderno.pdf?id=1"), "https://cdn.cebraspe.org.br/concursos/caderno.pdf?id=1");
});
test("excludes missing, non-PDF and private or unsafe references", () => {
  for (const value of [undefined, "", "urn:sha256:abc", "javascript:alert(1)", "http://example.org/prova.pdf", "https://example.org/concurso", "https://user:pass@example.org/a.pdf", "https://example.org/prova.pdf?token=secret", "https://x.supabase.co/storage/v1/object/sign/exam/a.pdf", "https://example.org/ConcursoDownloadArquivo.aspx?ID=x.pdf", "https://192.168.1.1/prova.pdf"]) {
    assert.equal(publicExamPdfUrl(value), null, String(value));
  }
});
test("deduplicates paper links without mixing the answer key into the booklet", () => {
  const a = "https://example.org/a.pdf", b = "https://example.org/b.pdf", k = "https://example.org/gabarito.pdf";
  assert.deepEqual(examPdfLinks([{ examSourceUrl: a, examAnswerKeyUrl: k }, { examSourceUrl: a, examAnswerKeyUrl: k }, { examSourceUrl: b }, { examSourceUrl: k, examAnswerKeyUrl: k }]), { proofs: [a,b], keys: [k] });
  assert.deepEqual(examPdfLinks([{ examSourceUrl: "urn:sha256:abc", examAnswerKeyUrl: k }]), { proofs: [], keys: [k] });
});


test("recovers original PDFs from exact archived SHA-256 references", () => {
  const paper = "4b21acfddf4f79aadcade40d65e689641bb0eb5c6b39784d404c81064971f8d9";
  const key = "f7e560216d8c2db988f8d73dd4610ff169301081aa5e020536b86ab8ba2a8726";
  const links = examPdfLinks([{examSourceUrl: "urn:sha256:" + paper, examAnswerKeyUrl: "https://link.institutoaocp.org.br/visualizar-prova-public/index.jsp"}]);
  assert.deepEqual(links, {proofs: ["/media/provas/" + paper + "/pc26_instituto-aocp-2026-pc-ba-investigador-de-policia-civil-prova.pdf"], keys: ["/media/provas/" + key + "/pc26_instituto-aocp-2026-pc-ba-investigador-de-policia-civil-gabarito.pdf"]});
  assert.deepEqual(examPdfLinks([{examSourceUrl: "urn:sha256:" + "a".repeat(64)}]), {proofs: [], keys: []});
  const clerk = examPdfLinks([{examSourceUrl: "urn:sha256:8e74f20ce7e72a1f4646a5fb056662f57c6c7797499a51cf63ba615813600dc0"}]);
  assert.equal(clerk.keys.length, 0, "must not use the duplicated investigator key for clerk");
});
test("all bundled originals contain their registered bytes", async () => {
  const {readFile} = await import("node:fs/promises");
  const {createHash} = await import("node:crypto");
  const entries = [["2e5ca54a5ce8f2cfd89f5da59dca4ddfe7d07dbd3ea3f7efa65942ba9accea9d","pc26_cebraspe-pc-ma-investigador-g1-prova.pdf"],["33f7d623749e48d19e91263eddc916d0cac9713924a34ac90c2bda66eb16432a","pc26_cebraspe-pc-ma-investigador-g2-prova.pdf"],["a078bdd91da15d1311a63fb3b9426739fd6a3d7d7e920366ec31b046d4b24706","pc26_cesgranrio-2026-pc-ap-delegado-de-policia-civil-prova.pdf"],["928dc89c420c5b3baa971e7f862ae221883a6c0a08e0737ad2bb28752377896d","pc26_cesgranrio-2026-pc-ap-oficial-investigador-de-policia-civil-prova.pdf"],["5b8f6b70a46f0332ec0bf8dd1d078278ed785274df43bb3bb306eddf1f773d15","pc26_cespe-cebraspe-2026-pc-ma-delegado-de-policia-civil-3-classe-prova.pdf"],["975c42ff068ea2491ffb0ea54da392c0f6df01e77c0da70891492d1c7aaae33e","pc26_fundatec-2026-pc-rs-escrivao-e-inspetor-de-policia-p1-prova.pdf"],["fc2e288252cc30689e4bd69d8a733f326aa0e3e4085d6a7e8c9019b6ab9a3e09","pc26_fundatec-2026-pc-rs-escrivao-e-inspetor-de-policia-p2-prova.pdf"],["ba2049107d9ecf63c373c94cdca4e8ea8d8bf58b69e221f6eedda6232be5c63f","pc26_ibade-2026-pc-es-oficial-investigador-de-policia-prova.pdf"],["670b7d74ea4f00e1b4a3e833f116626fb789bc327d4ee6894fba6f6f1dde3f11","pc26_instituto-aocp-2026-pc-ba-delegado-de-policia-prova.pdf"],["8e74f20ce7e72a1f4646a5fb056662f57c6c7797499a51cf63ba615813600dc0","pc26_instituto-aocp-2026-pc-ba-escrivao-de-policia-civil-prova.pdf"],["4b21acfddf4f79aadcade40d65e689641bb0eb5c6b39784d404c81064971f8d9","pc26_instituto-aocp-2026-pc-ba-investigador-de-policia-civil-prova.pdf"],["8f8c8781ac2ff71c52bcd25a65d794f8eeac2a2f48ef58f1421be002bc76be78","pc26_cesgranrio-2026-pc-ap-delegado-de-policia-civil-gabarito.pdf"],["52bc7c5183484548d939536d28b3297b170a080c4525741c5f346a15b329c309","pc26_instituto-aocp-2026-pc-ba-delegado-de-policia-gabarito.pdf"],["f7e560216d8c2db988f8d73dd4610ff169301081aa5e020536b86ab8ba2a8726","pc26_instituto-aocp-2026-pc-ba-investigador-de-policia-civil-gabarito.pdf"]];
  for (const [hash, name] of entries) {
    const bytes = await readFile(new URL("../public/media/provas/" + hash + "/" + name, import.meta.url));
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash);
  }
});

test("recovers only verified legacy filenames without mixing booklets and keys", () => {
  const entries = [
  [
    "idecan-2022-pc-ba-perito-criminal-prova.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_prova/91008/idecan-2022-pc-ba-perito-criminal-de-policia-civil-prova.pdf",
    "idecan-2022-pc-ba-peritos-gabarito.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf"
  ],
  [
    "idecan-2022-pc-ba-perito-medico-legista-prova.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_prova/91007/idecan-2022-pc-ba-perito-medico-legista-de-policia-civil-prova.pdf",
    "idecan-2022-pc-ba-peritos-gabarito.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf"
  ],
  [
    "idecan-2022-pc-ba-perito-odonto-legal-prova.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_prova/91009/idecan-2022-pc-ba-perito-odonto-legal-de-policia-civil-prova.pdf",
    "idecan-2022-pc-ba-peritos-gabarito.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf"
  ],
  [
    "idecan-2022-pc-ba-perito-tecnico-prova.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_prova/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-prova.pdf",
    "idecan-2022-pc-ba-peritos-gabarito.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf"
  ],
  [
    "idecan-2021-pc-ce-escrivao-prova.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_prova/83736/idecan-2021-pc-ce-escrivao-de-policia-civil-prova.pdf",
    "idecan-2021-pc-ce-gabarito.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_gabarito/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-gabarito.pdf"
  ],
  [
    "idecan-2021-pc-ce-inspetor-prova.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_prova/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-prova.pdf",
    "idecan-2021-pc-ce-gabarito.pdf",
    "https://arquivos.qconcursos.com/prova/arquivo_gabarito/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-gabarito.pdf"
  ]
];
  for (const [paper, proofUrl, key, keyUrl] of entries) {
    assert.deepEqual(examPdfLinks([{examSourceUrl: paper, examAnswerKeyUrl: key}]), {proofs:[proofUrl], keys:[keyUrl]});
    assert.deepEqual(examPdfLinks([{examSourceUrl: key, examAnswerKeyUrl: paper}]), {proofs:[], keys:[]});
  }
  assert.deepEqual(examPdfLinks([{examSourceUrl: "../" + entries[0][0], examAnswerKeyUrl: "unverified.pdf"}]), {proofs:[], keys:[]});
  assert.equal(examPdfLabel("PDF da prova", "https://olivaesouza.com.br/wp-content/uploads/2026/09/Concurso-PCDF-Delegado-caderno-de-prova-1.pdf"), "Prova PDF (com justificativas)");
  assert.equal(examPdfLabel("Gabarito PDF", entries[5][3]), "Gabarito PDF (confira o tipo)");
  assert.equal(examPdfLabel("PDF da prova", entries[0][1]), "PDF da prova");
});
