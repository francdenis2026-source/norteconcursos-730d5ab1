import { TRACKS } from '../src/data/tracks/index.ts';
import { tracksOf } from '../src/lib/disciplineHub.ts';
import * as sharedSubjects from "../src/lib/subjects.ts";
import * as sharedTaxonomy from "../src/lib/filterTaxonomy.ts";
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {glossaryStub,signatureStub} from './library-component-stubs.mjs';
const native=createRequire(import.meta.url);
const contran=await import('../src/data/contranGuides.ts');
const contranStudy=await import('../src/lib/contranStudy.ts');
function load(file,overrides={}) { const module={exports:{}}; const code=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText; vm.runInNewContext(code,{module,exports:module.exports,require:n=>overrides[n]??(n.endsWith(".css")?{}:native(n)),URL}); return module.exports; }
const laws=load('src/lib/legalLibrary.ts');
const organization=load('src/lib/libraryOrganization.ts',{'./legalLibrary':laws,'./subjects':sharedSubjects});
test('CONTRAN current study rejects whole repeal and expired guides while preserving compatible amendments',()=>{
 const rows=contranStudy.currentContranGuides(contran.CONTRAN_GUIDES);
 assert.equal(contran.CONTRAN_GUIDES.length,100);assert.equal(rows.length,90);
 assert.equal(new Set(contran.CONTRAN_GUIDES.map(g=>g.number)).size,100);
 for(const n of [1029,1014,1011,1002,992,981,979,972,971,962])assert.ok(!rows.some(r=>r.number===n));
 const base=rows.find(r=>r.number===973);
 assert.equal(contranStudy.currentContranGuides([{...base,officialSituation:'Revoga a Resolução 180/05'}]).length,1);
 assert.equal(contranStudy.currentContranGuides([{...base,officialSituation:'Revogada pela Resolução 1020/25'}]).length,0);
 assert.equal(contranStudy.currentContranGuides([{...base,officialSituation:'Revogada em parte; artigos restantes em vigor'}]).length,1);
 assert.equal(contranStudy.currentContranGuides(contran.CONTRAN_GUIDES,'Resolução 1.026/2026')[0].number,1026);
 assert.equal(contranStudy.currentContranGuides(contran.CONTRAN_GUIDES,'álcool')[0].number,1031);
 assert.equal(rows[0].number,1026);
});
test('CONTRAN source editions match both audited batches and keep temporal and amendment caveats',()=>{
 const report=JSON.parse(readFileSync('docs/library/contran-review-2026-10-12.json','utf8'));
 const batch2=JSON.parse(readFileSync('docs/library/contran-review-2026-10-12-batch02.json','utf8'));
 assert.equal(report.batch_resolutions,50);
 assert.equal(batch2.batch_resolutions,50);assert.equal(batch2.current_guides,48);
 const evidence=[...report.evidence,...batch2.evidence];
 for(const guide of contranStudy.currentContranGuides(contran.CONTRAN_GUIDES)){
  const e=evidence.find(e=>e.number===guide.number);
  assert.equal(e.ok,true);assert.equal(guide.sourceSha256,e.sha256);
  const source=JSON.parse(readFileSync('public'+guide.textPath,'utf8'));
  assert.equal(source.source_url,guide.sourceUrl);assert.ok(source.text.length>80);
  assert.match(source.edition,/original.*não compilação/);
  assert.ok(guide.example.scenario&&guide.example.answer&&guide.example.variation&&guide.example.variationAnswer);
 }
 const get=n=>contran.CONTRAN_GUIDES.find(g=>g.number===n);
 assert.match(get(1031).warning,/12\/10\/2026.*vigência diferida/);
 assert.match(get(1026).warning,/12\/10\/2026.*novembro/);
 assert.match(get(1007).warning,/2026.*2027/);
 assert.match(get(1009).points.join(' '),/revogado pela 1020/);
 assert.match(get(923).points.join(' '),/15 para 30 dias/);
 assert.match(get(949).warning,/2026.*não apresentar.*futuro/);
 assert.match(get(939).warning,/28\/12\/2018.*retificado/);
 assert.match(get(936).points.join(' '),/1º\/01\/2021.*retificação/);
 assert.match(get(957).warning,/fronteira exata/);
 assert.equal(get(937).publicationDate,'2022-04-01');
 assert.equal(get(937).publicationIndexDate,'01.04.222');
 assert.match(get(917).example.answer,/superior a 2,50/);
 for(const e of batch2.evidence){
  const g=get(e.number);assert.ok(g.reviewedScope);
  assert.equal(g.sourceSha256,e.sha256);
 }
 for(const n of [954,948,949,939,936,924])assert.ok(get(n).relatedSources.some(s=>/delibera|retifica/i.test(s.label)));
});
test('CONTRAN library link respects discipline and contest filters, and cases keep their answers closed',()=>{
 const link=load('src/components/library/ContranLibraryLink.tsx',{
  '@/data/contranGuides':contran,'@/lib/contranStudy':contranStudy,
  '@tanstack/react-router':{Link:({to,search,children,...props})=>React.createElement('a',{...props,href:to+'?'+new URLSearchParams(search)},children)},
 }).ContranLibraryLink;
 const props={area:'legislation',discipline:'all',contest:'all',topic:'all',query:'1031'};
 const html=renderToStaticMarkup(React.createElement(link,props));
 assert.match(html,/Resoluções do CONTRAN/);assert.match(html,/\/dashboard\/ctb\?tab=resolucoes/);assert.ok(!html.includes('target="_blank"'));
 assert.equal(renderToStaticMarkup(React.createElement(link,{...props,contest:'PF'})),'');
 assert.equal(renderToStaticMarkup(React.createElement(link,{...props,discipline:'Direito Penal'})),'');
 const reader=load('src/components/library/ContranStudy.tsx',{'@/components/brand/MaterialSignature':signatureStub,'./StudyText':{StudyText:({text})=>text,HighlightToggle:()=>null},'@/data/contranGuides':contran,'@/lib/contranStudy':contranStudy,'@/data/ctbPanel':{RESOLUCOES_COBRADAS:[]},'@/components/ui/tabs':{Tabs:({children})=>React.createElement('div',null,children),TabsList:({children})=>React.createElement('div',null,children),TabsTrigger:({children})=>React.createElement('button',null,children),TabsContent:({children})=>React.createElement('div',null,children)}}).ContranStudy;
 const result=renderToStaticMarkup(React.createElement(reader,{query:'1031'}));
 assert.ok(result.includes('Caso prático'));assert.ok(result.includes('Agora é com você'));assert.ok(result.includes('Ver resposta comentada'));
 assert.ok(!/<details[^>]*\bopen(?:=|\s|>)/.test(result));
 assert.ok(result.includes('border-emerald-500')&&result.includes('border-amber-300'));
 assert.ok(!result.includes('Resolução 1.029/2026'));
});
const sample=(slug,discipline)=>({id:slug,slug,discipline,title:slug,topic_label:slug,summary:null,contest_name:'PF',content_status:'active',sort_order:1,syllabus_topic_order:1,law_version_checked_at:null});
const items=[
 sample('legislacao-armas-revisao','Legislação Especial'),
 sample('legislacao-drogas-revisao','Legislação Penal Especial'),
 sample('legislacao-cin-revisao','Legislação Especial'),
 sample('legislacao-maria-penha-revisao','Direito Penal'),
 sample('penal-principios-direito-penal','Legislação Especial'),
 sample('processo-penal-cpp-provas-flagrante-revisao','Direito Processual Penal'),
 sample('legislacao-uso-forca-revisao','Direitos Humanos'),
 sample('rlm-a','Raciocínio Lógico'), sample('port-a','Língua Portuguesa'),sample('admin-a','Direito Administrativo'),
];
test('Canonical study taxonomy separates laws despite historical mixed labels and preserves every material once',()=>{
 const groups=organization.libraryDisciplines(items);
 assert.equal(groups.flatMap(([,rows])=>rows).length,items.length);
 assert.equal(new Set(groups.flatMap(([,rows])=>rows.map(r=>r.id))).size,items.length);
 assert.equal(groups.find(([label])=>label==='Legislação penal extravagante')[1].length,2);
 assert.equal(organization.libraryDiscipline(items[3]),'Proteção de pessoas e violência doméstica');
 assert.equal(organization.libraryArea(items[4]),'legislation');
 assert.equal(organization.libraryArea(items[6]),'legislation');
 assert.equal(organization.libraryArea(items[7]),'general');
 assert.equal(organization.LIBRARY_AREAS.filter(a=>a.id!=='all').reduce((sum,a)=>sum+items.filter(i=>organization.libraryArea(i)===a.id).length,0),items.length);
});
/** Carrega a janela da biblioteca com as mesmas regras de organização, busca e cronologia da página. */
function explorerModules(router){
 const chronology=load('src/lib/legalChronology.ts');
 const search=load('src/lib/librarySearch.ts',{'./legalLibrary':laws,'./subjects':sharedSubjects});
 const match=load('src/components/library/LibrarySearchMatch.tsx',{'@/lib/librarySearch':search});
 const shelves=load('src/lib/libraryShelves.ts',{'./legalChronology':chronology,'./legalLibrary':laws,'./libraryOrganization':organization});
 const explorer=load('src/components/library/LibraryExplorer.tsx',{'@/components/library/RailHead':{useRail:()=>({mini:false,toggle(){}}),RailHead:()=>null},'@tanstack/react-router':router,'@/data/contranGuides':contran,'@/lib/contranStudy':contranStudy,'@/lib/filterTaxonomy':sharedTaxonomy,'@/lib/legalChronology':chronology,'@/lib/libraryOrganization':organization,'@/lib/libraryShelves':shelves,'@/lib/practiceLink':{disciplinePracticeSearch:()=>({})},'@/lib/studyPriority':{studyPriorityFor:()=>null,studyPriorityLabel:()=>''},'./LibrarySearchMatch':match});
 return {chronology,shelves,explorer};
}
const linkRouter={Link:({to,params,search,children,...props})=>React.createElement('a',{...props,href:to.replace('$slug',params?.slug??'')},children)};
const lawCourses=laws.LEGAL_LIBRARY.map(c=>({...c,id:c.slug,overview:{current_units:2,chapters:[]}}));
const noop=()=>{};
const explorerProps=(shelves,extra={})=>({collection:'laws',onCollection:noop,shelves,read:new Set(),loading:false,total:8,readCount:0,count:1,searching:false,query:'',onQuery:noop,area:'all',onArea:noop,topic:'all',topics:['Armas'],onTopic:noop,law:'all',laws:[{slug:'codigo-penal',title:'Código Penal'}],onLaw:noop,contest:'all',contests:['PF','PC'],onContest:noop,onReset:noop,onSubject:noop,articleCount:0,...extra});
test('Library window has one search, retractable filters and sections, and clears the search from two places',()=>{
 const {explorer,shelves}=explorerModules(linkRouter);
 const list=shelves.libraryShelves(items,lawCourses);
 const html=renderToStaticMarkup(React.createElement(explorer.LibraryExplorer,explorerProps(list,{query:'11.340',area:'legislation'})));
 assert.equal((html.match(/type="search"/g)??[]).length,1);
 assert.match(html,/aria-expanded="false" aria-controls="lx-filters"/);
 assert.equal((html.match(/<select/g)??[]).length,0);
 assert.ok((html.match(/class="lx-rail__fold" aria-expanded="true"/g)??[]).length>=1);
 assert.ok(html.includes('1</b> material encontrado'));assert.ok(html.includes('Limpar filtros'));
 assert.ok(html.includes('aria-label="Limpar busca"'));
 const source=readFileSync('src/components/library/LibraryExplorer.tsx','utf8');
 for(const label of ['Área','Assunto','Lei','Concurso'])assert.match(source,new RegExp('<label>'+label+'\\n'));
 assert.ok(source.includes('Todas as leis da seleção'));
});
test('Each legal section contains only its own discipline and retains chronology within that section',()=>{
 const {shelves,explorer,chronology}=explorerModules(linkRouter);
 const list=shelves.libraryShelves(laws.LEGAL_LIBRARY.map(e=>sample(e.material_slug,'Legislação Especial')),lawCourses);
 const withLaws=list.filter(s=>s.laws.length);
 assert.equal(withLaws.length,8);
 assert.equal(withLaws.flatMap(s=>s.laws).length,42);
 assert.equal(list.flatMap(s=>s.materials).length,0);
 for(const group of laws.LEGAL_GROUPS){
  const shelf=withLaws.find(s=>s.name===group||group.startsWith(s.name+' — '));
  assert.deepEqual(Array.from(shelf.laws,l=>l.course.slug).sort(),Array.from(laws.LEGAL_LIBRARY).filter(l=>l.group===group).map(l=>l.slug).sort());
  for(let i=1;i<shelf.laws.length;i++)assert.ok(chronology.compareLawChronology(shelf.laws[i-1].course,shelf.laws[i].course)<=0);
  const html=renderToStaticMarkup(React.createElement(explorer.LibraryExplorer,explorerProps([shelf])));
  assert.equal((html.match(/Estudar artigo por artigo/g)??[]).length,1);
  assert.ok(html.includes('/dashboard/legal-course/'+shelf.laws[0].course.slug));
 }
});

const courseSearchLibrary = load('src/lib/librarySearch.ts', {'./legalLibrary': laws});
const courseSearch = load('src/lib/legalCourseSearch.ts', {'./librarySearch': courseSearchLibrary});
const searchUnit = (key, body, chapter = 'Crimes') => ({id:key,unit_key:key,label:`Art. ${key.slice(4)}`,chapter,body_text:body,recall:{prompts:[],checklist:[],figures:[]},content_status:'current'});
test('Article search finds deep text, accents and combined terms without numeric false positives', () => {
 const unit = searchUnit('art-213', 'Introdução. '.repeat(80) + 'Estupro mediante violência ou grave ameaça. Lesão corporal.');
 for (const query of ['estupro', 'AMEACA', 'lesao corporal', 'grave violencia', 'Art.213', 'artigo 213', '213']) assert.equal(courseSearch.matchesLegalUnit(unit, query), true, query);
 for (const query of ['estupro homicidio', 'art. 21', '21']) assert.equal(courseSearch.matchesLegalUnit(unit, query), false, query);
 assert.equal(courseSearch.matchesLegalUnit(searchUnit('art-798-a', 'Suspensão'), 'Art. 798-A'), true);
 const excerpt = courseSearch.legalSearchExcerpt(unit.body_text, 'estupro');
 assert.ok(excerpt.includes('Estupro')); assert.ok(excerpt.length < 260); assert.ok(excerpt.startsWith('…'));
 assert.equal(courseSearch.legalSearchExcerpt(unit.body_text, 'inexistente'), '');
});
test('A selected article outside the results is replaced; an empty result never opens an unrelated article', () => {
 const a=searchUnit('art-1','Estupro'), b=searchUnit('art-2','Outra regra');
 assert.equal(courseSearch.selectVisibleLegalUnit([a],b),a);
 assert.equal(courseSearch.selectVisibleLegalUnit([a,b],b),b);
 assert.equal(courseSearch.selectVisibleLegalUnit([],b),undefined);
});
test('Search highlighting preserves original text and remains available with study highlights disabled', () => {
 const highlights = load('src/lib/legalHighlights.ts');
 const {LegalSearchText} = load('src/components/library/LegalStudyReading.tsx', {
  '@/lib/legalHighlights': highlights, '@/lib/librarySearch': courseSearchLibrary,
  './LegalRefText': {LegalRefText:({text})=>text}, './GlossaryText': glossaryStub, './Markdown': {}, '@/lib/legalRefs': {},
 });
 const text='Lesão corporal mediante violência. <script>não executar</script>';
 for (const highlighted of [true,false]) {
  const html=renderToStaticMarkup(React.createElement(LegalSearchText,{text,query:'lesao',highlighted}));
  assert.match(html, /data-search-hit="true" class="library-search-match">Lesão<\/mark>/);
  assert.ok(html.includes('&lt;script&gt;')); assert.ok(!html.includes('<script>'));
  const parts=courseSearchLibrary.libraryMatchParts(text,'lesao');
  assert.equal(parts.map(p=>p.text).join(''),text);
 }
});
function renderCourseSearch(query, linkedSearch = {}, linkedExplanation = {simples:'Explicação geral',pontos:[],atencao:[],exemplo:'',prova:[]}) {
 let stateCall=0;
 const rows=[searchUnit('art-1','Preâmbulo. '.repeat(80)+'Estupro consta no inciso V.'),searchUnit('art-2','Regra sem o termo pesquisado.')];
 const course={id:'course',slug:'hediondos',title:'Crimes hediondos',material_slug:'hediondos',overview:{intro:'',jurisprudence:[],contest:'PF',objectives:[]}};
 const none=()=>null;
 const stubs={
  react:{...React,useState:initial=>{const result=React.useState(initial);return ++stateCall===2?[query,result[1]]:result;}},
  '@tanstack/react-router':{createFileRoute:()=>options=>({...options,useSearch:()=>({art:'art-2',...linkedSearch})}),useParams:()=>({slug:'hediondos'}),useNavigate:()=>none,Link:({children})=>React.createElement('a',null,children)},
  '@tanstack/react-query':{useQueryClient:()=>({})},sonner:{toast:{}},
  '@/components/ui/button':{Button:({children,onClick,disabled})=>React.createElement('button',{onClick,disabled},children)},
  '@/hooks/useDashboard':{useAuthStatus:()=>({user:{id:'test'},isLoading:false})},
  '@/hooks/useFocusMode':{useFocusMode:()=>({focus:false,bar:none,containerClass:''})},
  '@/components/library/RailHead':{useRail:()=>({mini:false,toggle:none}),RailHead:none},'@/lib/legalRubric':load('src/lib/legalRubric.ts'),
  '@/components/library/LawWindow':{usePaper:()=>({paper:null,choose:none}),lawName:t=>t,lawSubject:t=>t,PaperPicker:none,ReadingLines:none,LawOpening:none},
  '@/lib/legalCourses':{useLegalCourses:()=>({data:[course]}),useLegalUnits:()=>({data:rows}),useLegalProgress:()=>({data:[],isPending:false}),useLegalExplanationCoverage:()=>({data:[]}),useLegalRefIndex:()=>({data:null}),useLegalExplanation:()=>({isSuccess:true,data:linkedExplanation})},
  '@/lib/legalLearning':{selectNextLegalUnit:()=>rows[1],legalProgressSummary:()=>({read:0,practiced:0,difficult:0,due:0})},
  '@/lib/legalCourseSearch':courseSearch,'@/lib/librarySearch':courseSearchLibrary,
  '@/components/library/LibrarySearchMatch':load('src/components/library/LibrarySearchMatch.tsx',{'@/lib/librarySearch':courseSearchLibrary}),
  '@/components/library/LegalRefText':{LegalRefProvider:({children})=>children},
  '@/components/dashboard/LibraryDailyGate':{LibraryDailyGate:({children})=>children},
  '@/lib/studyMaterials':{useStudyMaterial:()=>({})},'@/lib/mediaStore':{useMediaCatalog:()=>({catalog:[]})},'@/lib/relatedVideos':{lawVideos:()=>[]},
  '@/lib/cobrancaData':{topArticles:()=>[],cobrancaOf:none},'@/lib/cobrancas':{CARGO_GROUPS:[],countFor:()=>0},
  '@/components/study/StudyTools':{toolsAreaFor:none},'@/lib/legalStudyCaveats':{legalStudyCaveat:none},'@/lib/postEditalLaw':load('src/lib/postEditalLaw.ts'),'@/lib/studySourceUrl':{isStudySourceUrl:()=>false},'@/integrations/supabase/client':{supabase:{}},
 };
 // Peripheral panels do not affect the search or article selection under test.
 const nullModule=new Proxy({}, {get:()=>none});
 const imports=[...readFileSync('src/routes/dashboard/legal-course.$slug.tsx','utf8').matchAll(/from "([^"]+)"/g)].map(m=>m[1]);
 for(const name of imports) if(!stubs[name]) stubs[name]=nullModule;
 const {Route}=load('src/routes/dashboard/legal-course.$slug.tsx',stubs);
 return renderToStaticMarkup(React.createElement(Route.component));
}
test('The course screen shows the found excerpt instead of the previously opened article',()=>{
 const html=renderCourseSearch('estupro');
 assert.match(html,/Trecho encontrado na busca/);assert.match(html,/>Estupro<\/mark>/);
 assert.match(html,/<h2[^>]*>Art\. 1<\/h2>/);assert.ok(!/<h2[^>]*>Art\. 2<\/h2>/.test(html));
 assert.ok(html.includes('Ver no texto oficial'));
});
test('The course screen explicitly reports no matches without leaving the previous lesson visible',()=>{
 const html=renderCourseSearch('inexistente');
 assert.ok(html.includes('Nenhum artigo corresponde'));assert.ok(!html.includes('id="dispositivo-aberto"'));
 assert.ok(html.includes('Limpar busca e filtros'));
});

const searchScope=load('src/lib/librarySearchScope.ts',{
 './libraryOrganization':organization,'./legalLibrary':laws,'./filterTaxonomy':sharedTaxonomy,'./librarySearch':courseSearchLibrary,'./tolerantWords':load('src/lib/tolerantWords.ts'),
});
const contentModule = overrides => load('src/lib/contentSearch.ts',{
 '@/integrations/supabase/client':{supabase:{}},'./legalCourseSearch':courseSearch,'./librarySearch':courseSearchLibrary,...overrides,
});
const legalHitUnit=(slug,key,text)=>({...searchUnit(key,text),legal_courses:{slug,title:slug,status:'active'}});
test('Content terms search all laws; only explicit law identifiers restrict identity',()=>{
 for(const q of ['crimes','drogas','hediondos','estupro'])assert.equal(courseSearchLibrary.identifyingLibraryLaws(q).length,0,q);
 assert.equal(courseSearchLibrary.identifyingLibraryLaws('CP').join(','),'codigo-penal');
 assert.equal(courseSearchLibrary.identifyingLibraryLaws('Lei 8.072').join(','),'hediondos');
 const {collectContentHits}=contentModule();
 const units=Array.from({length:45},(_,i)=>legalHitUnit('codigo-penal',`art-${i+1}`,'Estupro está no caso.'));
 units.push(legalHitUnit('hediondos','art-1','Estupro consta no catálogo.'),legalHitUnit('eca','art-2','Estupro no contexto de proteção.'));
 const hits=collectContentHits('estupro',units,[]);
 assert.equal(hits.length,47);assert.equal(new Set(hits.map(h=>h.slug)).size,3);
 const scoped=collectContentHits('estupro',units,[],['hediondos']);
 assert.equal(scoped.length,1);assert.equal(scoped[0].slug,'hediondos');
});
test('Content search checks exact accents and tokens, includes examples and excludes unpublished or excluded units',()=>{
 const {collectContentHits}=contentModule();
 const u=legalHitUnit('codigo-penal','art-129','Lesão corporal por violência.');
 const falsePositive=legalHitUnit('hediondos','art-1','Lesou corpolar: falso candidato SQL.');
 const excluded={...u,unit_key:'art-999',content_status:'excluded'};
 const inactive={...u,unit_key:'art-998',legal_courses:{...u.legal_courses,status:'under_review'}};
 assert.equal(collectContentHits('lesao corporal',[u,falsePositive,excluded,inactive],[]).length,1);
 const e={simples:'Regra geral.',exemplo:'Lesão corporal está neste caso resolvido.',status:'published',legal_course_units:legalHitUnit('hediondos','art-1','')};
 const hits=collectContentHits('lesao corporal',[u],[e,{...e,status:'under_review',legal_course_units:legalHitUnit('eca','art-3','')}]);
 assert.equal(hits.length,2);assert.equal(hits[1].via,'explicação');assert.ok(hits[1].snippet.includes('Lesão corporal'));
 assert.equal(collectContentHits('lesao corporal',[u],[{...e,legal_course_units:u}]).length,1);
 assert.equal(collectContentHits('lesao inexistente',[u],[e]).length,0);
});
test('Every material and article match obeys area, discipline, law, topic and contest scope',()=>{
 const scope={area:'all',discipline:'all',contest:'all',topic:'all',law:'all'};
 const index=new Map(items.map(i=>[i.id,'sem a palavra pesquisada']));
 const {collectContentHits}=contentModule();
 const hits=collectContentHits('estupro',[legalHitUnit('codigo-penal','art-213','Estupro'),legalHitUnit('armas','art-1','Estupro')],[]);
 assert.equal(searchScope.matchingLibraryMaterials(items,'estupro',index,hits).length,2);
 const cp=searchScope.scopeLibraryMaterials(items,{...scope,discipline:'Direito Penal'});
 assert.equal(searchScope.matchingLibraryMaterials(cp,'estupro',index,hits).length,1);
 assert.equal(laws.materialLawSlug(cp[0]),'codigo-penal');
 const armas=searchScope.scopeLibraryMaterials(items,{...scope,law:'armas'});
 assert.equal(searchScope.matchingLibraryMaterials(armas,'estupro',index,hits).length,1);
 assert.equal(laws.materialLawSlug(armas[0]),'armas');
 assert.equal(searchScope.scopeLibraryMaterials(items,{...scope,area:'general',law:'armas'}).length,0);
 assert.equal(searchScope.scopeLibraryMaterials(items,{...scope,contest:'PC',law:'armas'}).length,0);
 const topic=sharedTaxonomy.scopedTopic(organization.libraryDiscipline(armas[0]),organization.libraryTopic(armas[0]));
 assert.equal(searchScope.scopeLibraryMaterials(items,{...scope,topic}).length,1);
 assert.equal(searchScope.matchingLibraryMaterials(items,'CP',index,hits).length,1);
});
test('Backend pagination reads beyond server caps, applies nested scope and propagates errors',async()=>{
 const calls=[];
 const units=Array.from({length:6},(_,i)=>legalHitUnit(i===5?'hediondos':'codigo-penal',`art-${i+1}`,'Estupro'));
 const fake={from:table=>{
  const filters=[];
  const builder={select:value=>{filters.push(['select',value]);return builder;},eq:(...args)=>{filters.push(['eq',...args]);return builder;},or:value=>{filters.push(['or',value]);return builder;},order:value=>{filters.push(['order',value]);return builder;},in:(...args)=>{filters.push(['in',...args]);return builder;},abortSignal:()=>builder,
   range:async(start,end)=>{calls.push({table,start,end,filters});return {data:table==='legal_course_units'?units.slice(start,start+2):[],error:null};}};
  return builder;
 }};
 const {searchContent}=contentModule({'@/integrations/supabase/client':{supabase:fake}});
 const hits=await searchContent('estupro',['codigo-penal','hediondos']);
 assert.equal(hits.length,6);assert.ok(hits.some(h=>h.slug==='hediondos'));
 assert.deepEqual(calls.filter(c=>c.table==='legal_course_units').map(c=>c.start),[0,2,4,6]);
 assert.ok(calls.every(c=>c.filters.some(f=>f[0]==='in'&&f[1].endsWith('legal_courses.slug'))));
 assert.ok(calls.filter(c=>c.table==='legal_unit_explanations').every(c=>c.filters.some(f=>f[0]==='eq'&&f[1]==='status'&&f[2]==='published')));
 const broken={from:()=>{const b={select:()=>b,eq:()=>b,or:()=>b,order:()=>b,range:async()=>({data:null,error:new Error('network failed')})};return b;}};
 await assert.rejects(contentModule({'@/integrations/supabase/client':{supabase:broken}}).searchContent('estupro'),/network failed/);
});
test('All matching laws stay visible in grouped results, without a global twelve-hit cutoff',()=>{
 const hits=laws.LEGAL_LIBRARY.slice(0,20).map((law,i)=>({key:law.slug+':art-1',slug:law.slug,lawTitle:law.title,chapter:'Crimes',unitKey:'art-1',label:'Art. 1',snippet:'Estupro neste dispositivo.',via:'texto'}));
 const matches=load('src/components/library/LibrarySearchMatch.tsx',{'@/lib/librarySearch':courseSearchLibrary});
 const {ContentSearchResults}=load('src/components/library/ContentSearchResults.tsx',{
  '@/lib/contentSearch':{useContentSearch:()=>({data:[],isFetching:false,isError:false})},'@/lib/glossary':{searchGlossary:()=>[]},'@/lib/librarySearch':courseSearchLibrary,
  '@/lib/legalChronology':load('src/lib/legalChronology.ts'),'./LibrarySearchMatch':matches,'@/lib/legalCourseSearch':courseSearch,
  '@tanstack/react-router':{Link:({to,params,search,children,...props})=>React.createElement('a',{...props,href:to.replace('$slug',params?.slug??'')+'?'+new URLSearchParams(search)},children)},
 });
 const html=renderToStaticMarkup(React.createElement(ContentSearchResults,{query:'estupro',userId:'test',result:{data:hits,isFetching:false,isError:false,refetch:()=>{}}}));
 assert.equal((html.match(/<details/g)??[]).length,20);assert.match(html.replace(/<!--.*?-->/g,''),/20\s+leis encontradas/);
 for(const h of hits)assert.ok(html.includes('/dashboard/legal-course/'+h.slug));
 assert.ok(html.includes('find=estupro'));assert.ok(html.includes('>Estupro</mark>'));assert.ok(!html.includes('target="_blank"'));
});
test('Search inside a subject offers a law filter without mixing disciplines',()=>{
 const {LibraryNavigation}=load('src/components/library/LibraryNavigation.tsx',{'@/lib/filterTaxonomy':sharedTaxonomy});
 const html=renderToStaticMarkup(React.createElement(LibraryNavigation,{items,query:'estupro',onQuery:noop,discipline:'Direito Penal',topic:'all',onTopic:noop,topics:[],law:'codigo-penal',onLaw:noop,laws:[{slug:'codigo-penal',title:'Código Penal'}],count:1,searchingContent:false,onReset:noop}));
 assert.match(html,/<option value="codigo-penal" selected="">Código Penal<\/option>/);
 assert.ok(html.includes('Todas as leis'));assert.ok(!html.includes('<option value="armas"'));
});
test('A global explanation hit preserves the term and displays its explanation excerpt in the article',()=>{
 const html=renderCourseSearch('',{find:'estupro'},{simples:'Estupro aparece nesta explicação.',pontos:[],atencao:[],exemplo:'',prova:[]});
 assert.match(html,/<h2[^>]*>Art\. 2<\/h2>/);assert.ok(html.includes('>Estupro</mark>'));assert.ok(html.includes('Ver a explicação'));
 assert.ok(!html.includes('Nenhum artigo corresponde'));
});
test('New queries never display the previous query data or error while debouncing, and scopes use separate cache keys',()=>{
 const captures=[];
 const {useContentSearch}=contentModule({react:{useEffect:()=>{},useState:()=>['estupro',()=>{}]},'@tanstack/react-query':{useQuery:options=>{captures.push(options);return {data:[{slug:'codigo-penal'}],isFetching:false,isError:true};}}});
 const waiting=useContentSearch('homicidio','user',['hediondos']);
 assert.equal(waiting.data,undefined);assert.equal(waiting.isFetching,true);assert.equal(waiting.isError,false);
 assert.equal(captures[0].enabled,false);
 useContentSearch('estupro','user',['hediondos']);
 assert.deepEqual(JSON.parse(JSON.stringify(captures[1].queryKey)),['content-search','estupro','user',['hediondos']]);
 const none=useContentSearch('estupro','user',[]);assert.equal(none.data.length,0);assert.equal(none.isFetching,false);
});
function renderGlobalLibrary(filters={}, search={q:"estupro"}) {
 let stateCall=0;
 const fixture=[...items,sample('legislacao-hediondos-revisao','Legislação Especial'),{...sample('digital-marco-civil','Direito Digital'),title:'Marco Civil da Internet',topic_label:'Internet e privacidade'}];
 const rawHits=['codigo-penal','hediondos','armas'].map(slug=>({key:slug+':art-1',slug,lawTitle:courseSearchLibrary.libraryLawResultTitle(slug),chapter:'Crimes',unitKey:'art-1',label:'Art. 1',snippet:'Estupro no texto.',via:'texto'}));
 const calls=[];const none=()=>null;
 const fakeSearch={useContentSearch:(query,user,allowed)=>{if(user)calls.push(allowed);return {data:!query?.trim()?[]:rawHits.filter(hit=>!allowed||allowed.includes(hit.slug)),isFetching:false,isError:false,refetch:none};}};
 const chronology=load('src/lib/legalChronology.ts');
 const match=load('src/components/library/LibrarySearchMatch.tsx',{'@/lib/librarySearch':courseSearchLibrary});
 const router={createFileRoute:()=>options=>({...options,useSearch:()=>search,useNavigate:()=>()=>{}}),Link:({to,params,search,children,...props})=>React.createElement('a',{...props,href:to.replace('$slug',params?.slug??'')+(search?'?'+new URLSearchParams(search):'')},children)};
 const courses=laws.LEGAL_LIBRARY.map(c=>({...c,id:c.slug,overview:{current_units:1,chapters:[]}}));
 const windowModules=explorerModules(router);
 const results=load('src/components/library/ContentSearchResults.tsx',{'@/lib/contentSearch':fakeSearch,'@/lib/glossary':{searchGlossary:()=>[]},'@/lib/librarySearch':courseSearchLibrary,'@/lib/legalCourseSearch':courseSearch,'@/lib/legalChronology':chronology,'./LibrarySearchMatch':match,'@tanstack/react-router':router});
 const stubs={
  react:{...React,useState:initial=>{const pair=React.useState(initial);const name=['query','area','discipline','contest','topic','law'][stateCall++];return name&&filters[name]!==undefined?[filters[name],pair[1]]:pair;}},
  '@tanstack/react-router':router,'@/lib/filterTaxonomy':sharedTaxonomy,'@/lib/librarySearch':courseSearchLibrary,'@/lib/librarySearchScope':searchScope,'@/lib/contentSearch':fakeSearch,
  '@/lib/legalLibrary':laws,'@/lib/libraryOrganization':organization,'@/lib/legalChronology':chronology,
  '@/data/tracks':{TRACKS},'@/lib/disciplineHub':{tracksOf},'@/lib/mediaStore':{useMediaCatalog:()=>({catalog:{topicVideos:{}}})},'@/lib/relatedVideos':{relatedVideos:()=>[]},'@/lib/practiceLink':{disciplinePracticeSearch:()=>({})},'@/lib/tolerantWords':load('src/lib/tolerantWords.ts'),
  '@/hooks/useDashboard':{useAuthStatus:()=>({user:{id:'test'},isLoading:false})},'@/lib/studyMaterials':{useStudyMaterialList:()=>({data:fixture,isPending:false,isError:false}),useLibrarySearchContent:()=>({data:[],isPending:false,isError:false}),readSlugs:()=>[]},
  '@/components/library/StartHere':{StartHere:()=>React.createElement('div',null,'GENERAL_RECOMMENDATIONS')},
  '@/components/library/LibraryExplorer':windowModules.explorer,'@/lib/libraryShelves':windowModules.shelves,'@/lib/legalCourses':{useLegalCourses:()=>({data:courses})},'@/components/library/ContentSearchResults':results,'@/components/library/LibrarySearchMatch':match,
  '@/components/library/LibraryNavigation':load('src/components/library/LibraryNavigation.tsx',{'@/lib/libraryOrganization':organization,'@/lib/filterTaxonomy':sharedTaxonomy}),
  '@/lib/subjects':sharedSubjects,
  '@/components/dashboard/UpdatedStudyCollections':{UpdatedStudyCollections:()=>React.createElement('div',null,'TRILHA_GUIADA'),COURSES:[],COURSE_ICONS:{}},
 };
 const nullModule=new Proxy({}, {get:()=>none});
 for(const m of readFileSync('src/routes/dashboard/library.index.tsx','utf8').matchAll(/from "([^"]+)"/g))if(!stubs[m[1]])stubs[m[1]]=nullModule;
 const {Route}=load('src/routes/dashboard/library.index.tsx',stubs);
 return {html:renderToStaticMarkup(React.createElement(Route.component)),calls};
}
test('Library page unifies guide and article results and passes selected discipline and law into the actual search panel',()=>{
 const all=renderGlobalLibrary();
 for(const slug of ['codigo-penal','hediondos','armas'])assert.ok(all.html.includes('/dashboard/legal-course/'+slug));
 const cp=renderGlobalLibrary({discipline:'Direito Penal'});
 assert.deepEqual(JSON.parse(JSON.stringify(cp.calls[0])),['codigo-penal']);
 assert.ok(cp.html.includes('/dashboard/legal-course/codigo-penal'));assert.ok(!cp.html.includes('/dashboard/legal-course/hediondos'));assert.ok(!cp.html.includes('/dashboard/legal-course/armas'));
 const hed=renderGlobalLibrary({law:'hediondos'});
 assert.deepEqual(JSON.parse(JSON.stringify(hed.calls[0])),['hediondos']);
 assert.ok(hed.html.includes('/dashboard/legal-course/hediondos'));assert.ok(!hed.html.includes('/dashboard/legal-course/codigo-penal'));
 const general=renderGlobalLibrary({area:'general'});assert.equal(general.calls[0].length,0);assert.ok(!general.html.includes('Resultados nos artigos'));
});

test('Selected discipline exposes its existing study itinerary without creating another curriculum',()=>{
 const {html}=renderGlobalLibrary({discipline:'Direito Administrativo'});
 assert.ok(html.includes('/dashboard/trilhas?t=administrativo'));
 assert.ok(!html.includes('/dashboard/trilhas?t=contabilidade'));
});

test('Filtered material results never include the broad law index while scoped article matches remain accessible',()=>{
 const {html}=renderGlobalLibrary({discipline:'Direito Penal'});
 assert.ok(!html.includes('aria-label="Estudo por lei"'));
 assert.ok(html.includes('/dashboard/legal-course/codigo-penal'));
 assert.ok(!html.includes('/dashboard/legal-course/armas'));
});

test('Overview deep link opens the requested subject without unrelated recommendations or collection panels',()=>{
 const {html}=renderGlobalLibrary({}, {collection:'laws',discipline:'Direito Digital'});
 assert.ok(html.includes('<h1>Direito Digital</h1>'));
 assert.ok(html.includes('/dashboard/library/digital-marco-civil'));
 assert.ok(html.includes('Internet e privacidade'));
 assert.ok(!html.includes('GENERAL_RECOMMENDATIONS'));
 assert.ok(!html.includes('aria-label="Coleções de estudo"'));
 assert.ok(!html.includes('aria-label="Áreas de estudo"'));
 assert.ok(!html.includes('aria-label="Estudo por lei"'));
 assert.ok(!html.includes('/dashboard/legal-course/codigo-processo-penal'));
 assert.ok(!html.includes('/dashboard/library/admin-a'));
 assert.ok(html.includes('/dashboard/material'));
});

test('General recommendations remain limited to the unfiltered catalogue',()=>{
 assert.ok(renderGlobalLibrary({}, {}).html.includes('GENERAL_RECOMMENDATIONS'));
 assert.ok(!renderGlobalLibrary({area:'law'}, {}).html.includes('GENERAL_RECOMMENDATIONS'));
});

test('Personal data protection belongs to the legal collection and keeps its own discipline',()=>{
 const item=sample('lgpd-guide','Proteção de Dados Pessoais (LGPD)');
 assert.equal(organization.libraryCollection(item),'laws');
 assert.equal(organization.libraryDiscipline(item),'Proteção de Dados Pessoais (LGPD)');
});
