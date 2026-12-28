import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import ts from 'typescript';
import vm from 'node:vm';

const compile = (path, require) => {
  const module = { exports: {} };
  const code = ts.transpileModule(readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  vm.runInNewContext(code, { module, exports: module.exports, require, URL });
  return module.exports;
};
const platformClock = compile('src/lib/platformClock.ts', () => { throw new Error('Unexpected dependency'); });
const acreTime = compile('src/lib/acreTime.ts', name => { if (name === './platformClock') return platformClock; throw new Error('Unexpected dependency'); });
const questionMedia = compile('src/lib/questionMedia.ts', () => { throw new Error('Unexpected media dependency'); });
const editorialHeader = compile('src/lib/questionEditorialHeader.ts', () => { throw new Error('Unexpected header dependency'); });
const format = compile('src/lib/questionFormat.ts', name => { if (name === './questionEditorialHeader') return editorialHeader; if (name === '@/lib/acreTime') return acreTime; if (name === '@/lib/questionMedia') return questionMedia; throw new Error('Unexpected dependency'); });
const { isStudySourceUrl } = compile('src/lib/studySourceUrl.ts', () => format);
test('Library primary sources accept HTTPS while rejecting misleading domains and credentials', () => {
  for (const url of ['https://www.planalto.gov.br/ccivil_03/', 'https://www.rfc-editor.org/rfc/rfc9114.html', 'https://support.microsoft.com/en-us/windows/', 'https://cdn.cebraspe.org.br/concursos/PF_25/edital.pdf']) assert.equal(isStudySourceUrl(url), true);
  for (const url of ['http://www.planalto.gov.br/', 'javascript:alert(1)', 'https://www.gnu.org.attacker.example/', 'https://password@www.gnu.org/', 'https://drive.google.com/private']) assert.equal(isStudySourceUrl(url), false);
  assert.equal(format.isOfficialUrl('https://www.rfc-editor.org/rfc/rfc9114.html'), false);
  assert.equal(isStudySourceUrl('https://cdn.cebraspe.org.br.attacker.example/edital.pdf'), false);
});

test('Syllabus evidence import rejects an unofficial source before database access', () => {
  const directory = mkdtempSync(join(tmpdir(), 'syllabus-test-'));
  try {
    for (const [kind, source] of [['topics', 'special-laws-topics'], ['sources', 'special-laws-sources']]) {
      const report = join(directory, `${kind}-report.json`);
      const run = path => spawnSync(process.execPath, [`scripts/import-library-${kind}.mjs`, path, report, '--dry-run'], { env: { ...process.env, TASK_SUPABASE_KEY: '', TASK_SUPABASE_PROJECT: '' }, encoding: 'utf8' });
      const path = `docs/library/${source}-2026-10-04.json`;
      assert.equal(run(path).status, 0);
      const rows = JSON.parse(readFileSync(path));
      rows[0][kind === 'topics' ? '_source_url' : 'url'] = 'https://cdn.cebraspe.org.br.attacker.example/edital.pdf';
      const invalid = join(directory, `${kind}-invalid.json`);
      writeFileSync(invalid, JSON.stringify(rows));
      assert.notEqual(run(invalid).status, 0);
    }
  } finally { rmSync(directory, { recursive: true, force: true }); }
});
test('Importer dry run does not need credentials and rejects duplicate slugs', () => {
  const directory = mkdtempSync(join(tmpdir(), 'library-test-'));
  try {
    const report = join(directory, 'report.json');
    const env = { ...process.env, TASK_SUPABASE_KEY: '', TASK_SUPABASE_PROJECT: '', TASK_LIBRARY_REVIEWER: '' };
    const run = path => spawnSync(process.execPath, ['scripts/import-library-materials.mjs', path, report, '--dry-run'], { env, encoding: 'utf8' });
    const source = 'docs/library/materials-2026-10-04.json';
    assert.equal(run(source).status, 0);
    assert.equal(JSON.parse(readFileSync(report)).validated, 26);
    assert.equal(run('docs/library/special-laws-2026-10-04.json').status, 0);
    assert.equal(JSON.parse(readFileSync(report)).validated, 35);
    const row = JSON.parse(readFileSync(source))[0];
    const invalid = join(directory, 'duplicate.json');
    writeFileSync(invalid, JSON.stringify([row, row]));
    assert.notEqual(run(invalid).status, 0);
  } finally { rmSync(directory, { recursive: true, force: true }); }
});


test('PC-AC revised study collection has 37 original lessons, links into the library and synced user progress', () => {
  const base = readFileSync('src/components/dashboard/UpdatedStudyCollections.tsx', 'utf8');
  const supplement = readFileSync('src/data/pcAcSupplementalStudyLessons.ts', 'utf8');
  const gaps = readFileSync('src/data/pcAcProgramGapLessons.ts', 'utf8');
  const library = readFileSync('src/routes/dashboard/library.index.tsx', 'utf8');
  const disciplines = readFileSync('src/routes/dashboard/material.tsx', 'utf8');
  const progress = readFileSync('src/lib/useStudyGuideProgress.ts', 'utf8');
  const numberOfLessons = (base.match(/\{title:"\d{2} ·/g) || []).length
    + (supplement.match(/\{title:"\d{2} ·/g) || []).length
    + (gaps.match(/\{title:"\d{2} ·/g) || []).length;
  assert.equal(numberOfLessons, 37);
  assert.match(base, /useStudyGuideProgress\(storageScope\)/);
  assert.match(library, /UpdatedStudyCollections/);
  assert.match(library, /guiaDisciplineName\(guia\)/);
  assert.match(disciplines, /guia: guide\.id/);
  assert.match(progress, /study_guide_progress/);
  assert.match(progress, /onConflict:"user_id,guide_id,lesson_key"/);
});

test('PC-AC authored true-false items use answerable option syntax for the question trainer', () => {
  const parsed = format.parseQuestion('Julgue a afirmação (questão autoral): Documentos digitais podem ser arquivísticos.\n\n(A) Certo\n(B) Errado');
  assert.equal(parsed.options.map(option => option.letter).join(','), 'A,B');
  assert.equal(parsed.stem.includes('Documentos digitais'), true);
});

test('PC-AC curriculum links avoid unrelated legal subjects and resolve both target guides', () => {
  const subjects = compile('src/lib/subjects.ts', name => { if (name === './memoText') return compile('src/lib/memoText.ts', () => { throw new Error('Unexpected dependency'); }); throw new Error('Unexpected dependency'); });
  const areas = compile('src/lib/materialAreas.ts', name => { if (name === './subjects') return subjects; throw new Error('Unexpected dependency: ' + name); });
  const { findPcAcStudyResource, pcAcStudyResourceUrl } = compile('src/lib/pcAcStudyResources.ts', name => { if (name === './materialAreas') return areas; throw new Error('Unexpected dependency: ' + name); });
  assert.equal(findPcAcStudyResource('Arquivologia')?.courseId,'arquivologia');
  assert.equal(findPcAcStudyResource('Noções de Administração')?.courseId,'administracao-geral');
  assert.equal(findPcAcStudyResource('Direito Administrativo'),undefined);
  assert.equal(pcAcStudyResourceUrl('arquivologia'),'/dashboard/painel-investigador?d=arquivologia');
});
test('PC-AC editorial source validation rejects credentials, impersonators and unlisted documents', () => {
  const { isPcAcOfficialStudySource, PCAC_OFFICIAL_EDITAL, DASP_1938_CAMARA } = compile('src/lib/pcAcStudySources.ts', () => {throw new Error('Unexpected dependency');});
  assert.equal(isPcAcOfficialStudySource(PCAC_OFFICIAL_EDITAL),true);
  assert.equal(isPcAcOfficialStudySource(DASP_1938_CAMARA),true);
  assert.equal(isPcAcOfficialStudySource('https://www.gov.br.attacker.example/conarq/pt-br/legislacao-arquivistica/'),false);
  assert.equal(isPcAcOfficialStudySource('https://user:secret@www.gov.br/conarq/pt-br/centrais-de-conteudo/publicacoes/'),false);
  assert.equal(isPcAcOfficialStudySource('https://agencia.ac.gov.br/wp-content/uploads/2025/11/unknown.pdf'),false);
});
