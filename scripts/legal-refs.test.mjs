import test from "node:test";
import assert from "node:assert/strict";
import { selfCheckRefs } from "../src/lib/legalRefs.ts";
import { isOfficialUrl, basisHref } from "../src/lib/questionFormat.ts";

test("referências legais: artigo e parágrafo exatos, outra lei por nome ou número, sem link para artigo inexistente", () => {
  selfCheckRefs();
});

test("fontes oficiais específicas do Acre são aceitas e caminhos genéricos continuam bloqueados", () => {
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/674"), true);
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/6527"), true);
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/3990"), true);
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/2499"), true);
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/2741"), true);
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/5749-0"), true);
  assert.equal(isOfficialUrl("https://legis.ac.gov.br/detalhar/110"), true);
  assert.equal(isOfficialUrl("https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5556/pdf-texto"), true);
  assert.equal(
    isOfficialUrl("https://legis.ac.gov.br/detalhar/999999"),
    false,
  );
  assert.equal(
    isOfficialUrl("http://legis.ac.gov.br/detalhar/674"),
    false,
  );
});


test("legal basis links preserve article numbers and reject ambiguous ranges", () => {
  const url = "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm";
  for (const [artigo, expected] of [["Art. 155","155"],["Art. 10-A","10-a"],["Art. 157, § 2º","157"],["33","33"]]) {
    assert.equal(basisHref({url, artigo}), url + "#art" + expected);
  }
  for (const artigo of ["arts. 155 a 180","arts. 2º e 3º","art. 2º da Lei 7960",""]) assert.equal(basisHref({url, artigo}), url);
  assert.equal(basisHref({url: url+"#art155", artigo:"156"}), url+"#art155");
  assert.equal(basisHref({artigo:"155"}), undefined);
});


test("fonte estadual da Bahia é restrita ao documento conferido", () => {
  const url = "https://www.ba.gov.br/trabalho/103/procedimentos-adminsitrativos-lei-667794";
  assert.equal(isOfficialUrl(url), true);
  for (const denied of [url + "?x=1", url + "#x", url.replace("https:", "http:"), url.replace("www.ba.gov.br", "www.ba.gov.br.evil.example"), "https://www.ba.gov.br/other"]) {
    assert.equal(isOfficialUrl(denied), false);
  }
});
