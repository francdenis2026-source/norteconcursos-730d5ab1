import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateLegalReview } from './validate-legal-review.mjs';

const manifest = JSON.parse(readFileSync(new URL('./legal-review-20261215.json', import.meta.url), 'utf8'));
const rows = manifest.map(item => ({
  id: item.id, official_answer: item.answer, legal_basis: [item.source],
  content_status: item.issue ? 'under_review' : 'active', legal_review_required: !!item.pending || !!item.issue
}));
test('manifesto válido e respostas históricas preservadas', () => {
  assert.equal(new Set(manifest.map(x => x.id)).size, manifest.length);
  assert.deepEqual(validateLegalReview(rows, manifest), []);
});
test('detecta alteração de gabarito e fonte', () => {
  const altered = structuredClone(rows);
  altered[0].official_answer = 'X';
  altered[0].legal_basis = [];
  assert.equal(validateLegalReview(altered, manifest).length, 2);
});
test('mantém itens sinalizados em revisão', () => {
  const altered = structuredClone(rows);
  const index = manifest.findIndex(x => x.issue);
  altered[index].content_status = 'active';
  assert.ok(validateLegalReview(altered, manifest).length);
});
