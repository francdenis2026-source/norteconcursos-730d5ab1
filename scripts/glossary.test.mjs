import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
function load(file,overrides={}){const module={exports:{}};const native=createRequire(import.meta.url);const code=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(code,{module,exports:module.exports,require:name=>overrides[name]??native(name),URL},{filename:file});return module.exports;}
const curated=load('src/data/glossaryCurated.ts');
const edital=load('src/data/glossaryEdital.ts');
const generated=JSON.parse(readFileSync('src/data/glossary.generated.json','utf8'));
const g=load('src/lib/glossary.ts',{'@/data/glossary.generated.json':{default:generated},'@/data/glossaryCurated':curated,'@/data/glossaryEdital':edital});
test('annotate marca verbetes sem alterar o texto e só a primeira ocorrência',()=>{
 const text='O flagrante é a prisão em flagrante; o Habeas Corpus protege a liberdade.';
 const parts=g.annotate(text);
 assert.equal(parts.map(p=>p.text).join(''),text);
 assert.equal(parts.filter(p=>p.entry).length>=2,true);
 assert.equal(parts.filter(p=>p.entry&&g.normalize(p.text)==='flagrante').length,1);
});
test('respeita limites de palavra e acentos',()=>{
 const parts=g.annotate('Flagrantes e inflagrante não contam; SINÔNIMO conta.');
 const marked=parts.filter(p=>p.entry).map(p=>g.normalize(p.text));
 assert.ok(marked.includes('sinonimo'));assert.ok(!marked.includes('flagrante'));
});
test('termos ambíguos não são sublinhados sozinhos, mas existem no dicionário',()=>{
 assert.equal(g.annotate('A parada do ônibus.').some(p=>p.entry),false);
 assert.ok(g.GLOSSARY.some(e=>g.normalize(e.term)==='parada'));
});
test('busca no dicionário ignora acento e olha sinônimos',()=>{
 assert.ok(g.searchGlossary('negligencia').some(e=>e.term==='culpa'));
 assert.ok(g.searchGlossary('SURSIS','Direito').length>0);
});
test('todo verbete tem definição não vazia',()=>{for(const e of g.GLOSSARY){assert.ok(e.term.trim());assert.ok(e.meaning.trim().length>=8,e.term);}});
test('sigla só grifa escrita como sigla: pronome não vira verbete',()=>{
 assert.equal(g.annotate('Guarde suas anotações e revise suas respostas.',{discipline:'Legislação Especial'}).some(p=>p.entry),false);
 assert.equal(g.annotate('Suas decisões devem ser registradas.',{discipline:'Direito Administrativo'}).some(p=>p.entry),false);
 const marked=g.annotate('O SUAS organiza a assistência social no município.',{discipline:'Legislação Especial'}).filter(p=>p.entry);
 assert.equal(marked.length,1);assert.equal(marked[0].entry.term,'SUAS');
});
test('termo de outra área não grifa no material',()=>{
 const contabil='O habeas corpus e a tipicidade aparecem no exemplo; o balanço patrimonial fecha o exercício.';
 const marked=g.annotate(contabil,{discipline:'Contabilidade Geral'}).filter(p=>p.entry).map(p=>g.normalize(p.text));
 assert.ok(!marked.includes('habeas corpus'));assert.ok(!marked.includes('tipicidade'));
 assert.ok(marked.includes('balanco patrimonial'));
 const juridico=g.annotate('O balanço patrimonial foi citado; a tipicidade é o tema.',{discipline:'Direito Penal'}).filter(p=>p.entry).map(p=>g.normalize(p.text));
 assert.ok(!juridico.includes('balanco patrimonial'));assert.ok(juridico.includes('tipicidade'));
});
test('disciplina sem verbetes próprios não recebe grifo de outra área',()=>{
 assert.equal(g.annotate('O SUAS e o habeas corpus foram citados de passagem.',{discipline:'Realidade do Estado do Acre'}).some(p=>p.entry),false);
});
test('mesmo verbete grifa uma vez por material com seen compartilhado',()=>{
 const seen=new Set();
 const first=g.annotate('A tipicidade exige correspondência.',{discipline:'Direito Penal',seen}).filter(p=>p.entry);
 const second=g.annotate('Sem tipicidade não há crime; a tipicidade é elemento.',{discipline:'Direito Penal',seen}).filter(p=>p.entry);
 assert.equal(first.length,1);assert.equal(second.length,0);
});
test('sinônimo genérico não grifa pelo uso comum da palavra',()=>{
 assert.equal(g.annotate('A intenção do autor e o capital da empresa foram citados.',{discipline:'Contabilidade Geral'}).some(p=>p.entry),false);
});

test("solidária: ajuda mútua no art. 3º da CF/88 e dívida inteira nas obrigações", () => {
  const found = (text) => g.annotate(text, { discipline: "Direito Constitucional" }).flatMap((s) => (s.entry ? [s.entry.meaning] : []));
  const twice = found("construir uma sociedade livre, justa e solidária. Construir sociedade livre, justa e solidária é objetivo.");
  assert.ok(twice.some((m) => /se ajudam/.test(m)));
  assert.ok(!twice.some((m) => /devedor/.test(m)));
  assert.ok(found("A obrigação alimentar é solidária.").some((m) => /dívida inteira/.test(m)));
});
