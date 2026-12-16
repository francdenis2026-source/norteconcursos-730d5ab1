import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function validateLegalReview(rows, manifest) {
  const byId = new Map(rows.map(row => [row.id, row]));
  const errors = [];
  for (const item of manifest) {
    const row = byId.get(item.id);
    if (!row) { errors.push(item.id + ': ausente'); continue; }
    if (row.official_answer !== item.answer) errors.push(item.id + ': gabarito divergente');
    const bases = Array.isArray(row.legal_basis) ? row.legal_basis : [];
    if (!bases.some(b => b.url === item.source.url && b.artigo === item.source.artigo &&
      b.blob_sha === item.source.blob_sha)) errors.push(item.id + ': fonte divergente');
    if (item.issue && row.content_status !== 'under_review') errors.push(item.id + ': revisão necessária');
    if (item.pending && !row.legal_review_required) errors.push(item.id + ': pendência removida');
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const manifest = JSON.parse(readFileSync(new URL('./legal-review-20261215.json', import.meta.url), 'utf8'));
  const rows = JSON.parse(readFileSync(0, 'utf8'));
  const errors = validateLegalReview(rows, manifest);
  if (errors.length) { process.stderr.write(errors.join('\n') + '\n'); process.exitCode = 1; }
  else process.stdout.write('Registros conferidos: ' + manifest.length + '\n');
}
