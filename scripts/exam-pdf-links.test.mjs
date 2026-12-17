import test from "node:test";
import assert from "node:assert/strict";
import { publicExamPdfUrl, examPdfLinks } from "../src/lib/examPdfLinks.ts";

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
