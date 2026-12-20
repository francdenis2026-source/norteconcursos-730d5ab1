import test from 'node:test';
import assert from 'node:assert/strict';
import {studentSections, studentSectionChildren} from '../src/lib/studentNavigation.ts';
const items=[
 {group:'Planejamento',href:'/dashboard'},
 {group:'Planejamento',href:'/dashboard/cronograma'},
 {group:'Planejamento',href:'/dashboard/study-coach'},
 {group:'Material didático',href:'/dashboard/library',search:{collection:'laws'}},
 {group:'Material didático',href:'/dashboard/material'},
 {group:'Provas',href:'/dashboard/student-exams'},
 {group:'Provas',href:'/dashboard/mock-exams'},
];
test('section clicks open the actual workspace entry instead of the first arbitrary child',()=>{
 assert.deepEqual(studentSections(items).map(s=>s.entry.href),['/dashboard/study-coach','/dashboard/material','/dashboard/mock-exams']);
});
test('every available secondary destination is retained with its exact query parameters',()=>{
 const sections=studentSections(items);
 assert.equal(sections.flatMap(s=>s.entries).length,items.length-1);
 assert.equal(sections[1].entries[0],items[3]);
 assert.deepEqual(sections[1].entries[0].search,{collection:'laws'});
});
test('unavailable and administrator routes never become student destinations',()=>{
 const sections=studentSections([...items,{group:'Administração',href:'/dashboard/admin',adminOnly:true},{group:'Questões',href:'/dashboard/ai-solver',soon:true}]);
 assert.equal(sections.length,3);
});
test('an absent landing route falls back to an authorized destination',()=>{
 const only=[{group:'Questões',href:'/dashboard/errors'}];
 assert.equal(studentSections(only)[0].entry,only[0]);
});

test('Central de Estudos opens its own workspace and keeps Redação as a secondary destination',()=>{
 const central=[
  {group:'Central de Estudos',href:'/dashboard/study-tools',label:'Central de Estudos'},
  {group:'Central de Estudos',href:'/dashboard/essays',label:'Redação para concursos'},
 ];
 const section=studentSections(central)[0];
 assert.equal(section.entry.href,'/dashboard/study-tools');
 assert.deepEqual(section.entries.map(item=>item.href),['/dashboard/study-tools','/dashboard/essays']);
});

test('Estudo visual has a direct, visible entry in the main material toolbar and retains Estudos navigation', async () => {
  const { readFileSync } = await import('node:fs');
  const { navigationActive, activeNavigation } = await import('../src/lib/dashboardNavigation.ts');
  const source = readFileSync(new URL('../src/routes/dashboard/material.tsx', import.meta.url), 'utf8');
  const toolbar = source.split('<header className="mtp-bar">')[1].split('</header>')[0];
  assert.match(toolbar, /<Link to="\/dashboard\/flashcards" search=\{\{\}\} className="mtp-visual-entry">/);
  assert.match(toolbar, /<span>Estudo visual<\/span>/);
  const layout = readFileSync(new URL('../src/styles/material-panel.css', import.meta.url), 'utf8');
  assert.match(layout, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  const nav = [{href:'/dashboard/material'}, {href:'/dashboard/flashcards'}];
  assert.equal(navigationActive('/dashboard/flashcards', '/dashboard/material'), true);
  assert.equal(activeNavigation(nav, '/dashboard/flashcards')?.href, '/dashboard/flashcards');
});

test('mobile drawer exposes every authorized secondary destination including query variants', async () => {
 const {readFileSync}=await import('node:fs');
 const {activeNavigation}=await import('../src/lib/dashboardNavigation.ts');
 const extra=[
  {group:'Material didático',href:'/dashboard/library',search:{collection:'subjects'}},
  {group:'Questões',href:'/dashboard/question-trainer'},
  {group:'Questões',href:'/dashboard/notebooks'},
  {group:'Questões',href:'/dashboard/ai-solver',soon:true},
  {group:'Conta',href:'/dashboard/profile'},
  {group:'Conta',href:'/dashboard/subscriptions'},
  {group:'Administração',href:'/dashboard/admin',adminOnly:true},
 ];
 const all=[...items,...extra];
 const revealed=studentSections(all).flatMap(({entry,entries})=>[entry,...studentSectionChildren(entry,entries)]);
 assert.equal(revealed.length,all.filter(i=>i.href!=='/dashboard'&&!i.soon&&!i.adminOnly).length);
 assert.ok(revealed.includes(extra[0]));
 assert.ok(!revealed.includes(extra[3]));
 const nav=readFileSync('src/components/dashboard/DashboardNavigation.tsx','utf8');
 assert.match(nav,/mobileDrawer \|\| group === "Central de Estudos"/);
 assert.match(nav,/aria-controls=\{entriesId\}/);
 assert.match(nav,/hidden=\{!open\}/);
 assert.match(nav,/studentSectionChildren\(entry, entries\)/);
 const layout=readFileSync('src/components/dashboard/DashboardLayout.tsx','utf8');
 assert.match(layout,/nav\(false, true\)/);
 const menu=layout.split('const MENU: MenuItem[] = [')[1].split('const ADMIN_MOBILE_NAV')[0];
 const restored=['my-contest','edital','questions','cronograma','estudo-pc-acre','pc-acre-edital','inteligencia-idecan','cruzamento-provas-pc-2026','exam-panorama','perfil-bancas','disciplinas','trilhas','notebooks','student-exams'];
 for(const route of restored) assert.ok(menu.includes('href: "/dashboard/'+route+'"'),route);
 const routes=[{href:'/dashboard/painel-investigador'},{href:'/dashboard/estudo-pc-acre'}];
 assert.equal(activeNavigation(routes,'/dashboard/estudo-pc-acre')?.href,'/dashboard/estudo-pc-acre');
});
