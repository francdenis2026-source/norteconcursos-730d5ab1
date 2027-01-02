import fs from 'node:fs';
import { pcacSyllabusSubjects } from '../src/lib/investigatorCatalog.ts';
import { pointsOf, pointOfQuestion } from '../src/lib/studyPoints.ts';
import { alignArquivologia } from '../src/data/arquivologiaInvestigador.ts';

const rows = JSON.parse(fs.readFileSync(new URL('./fixtures/pcac-coverage-originals.json', import.meta.url)));
const raw = JSON.parse(fs.readFileSync(new URL('../src/data/estudoPcAcConteudo.json', import.meta.url)));
const content = alignArquivologia(raw);
const disciplines = {
 port:'Língua Portuguesa',rl:'Raciocínio Lógico',info:'Noções de Informática',acre:'Realidade do Estado do Acre',
 const:'Noções de Direito Constitucional',dadm:'Noções de Direito Administrativo',penal:'Noções de Direito Penal e Processual Penal',
 leginst:'Legislação Institucional',contabilidade:'Contabilidade Geral e Análise Financeira',estatistica:'Estatística',
 arquivologia:'Arquivologia',ti:'Tecnologia da Informação e Segurança da Informação',analise:'Análise de Dados e Informações',adm:'Noções de Administração'
};
const topics = new Map();
for (const [lid] of Object.entries(disciplines)) {
 const list=lid==='estatistica'?content.topics:content.subjects.find(s=>s.id===lid)?.topics;
 if (!list) throw Error('Disciplina sem aulas: '+lid);
 for (const t of list) topics.set(t.id,{...t,lid});
}
const cf='https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm';
const refs={
 ...Object.fromEntries([5,25,14,17,193,194,205,227,231,37].map(n=>['cf'+n,{title:'Constituição Federal de 1988',url:cf,artigo:'Art. '+n+(n<10?'º':'')}])),
 sum473:{title:'Lei 9.784/1999',url:'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',artigo:'Art. 53'},
 cpp158:{title:'Código de Processo Penal',url:'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',artigo:'Art. 158-A'},
 lon19:{title:'Lei 14.735/2023',url:'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14735.htm',artigo:'Art. 19'}
};
const lit=s=>"'"+String(s).replaceAll("'","''")+"'";
const dollar=(s,tag)=>{if(String(s).includes('$'+tag+'$'))throw Error('Delimitador inválido');return '$'+tag+'$'+s+'$'+tag+'$'};
const seen=new Set();
const values=rows.map(([id,point,stem,correct,wrong,explanation,ref],i)=>{
 const topic=topics.get(id);if(!topic||wrong.length!==4||new Set([correct,...wrong]).size!==5||seen.has(stem))throw Error('Questão inválida '+id);
 seen.add(stem);
 if(point&&!pointsOf(id)?.some(p=>p.nome===point))throw Error('Ponto inexistente '+id+': '+point);
 if(point&&pointOfQuestion(id,'new-'+i,[point])?.nome!==point)throw Error('Ponto não reconhecido '+id);
 if(ref&&!refs[ref])throw Error('Referência inválida '+ref);
 const pos=i%5,options=[...wrong];options.splice(pos,0,correct);
 const answer='ABCDE'[pos],key='pcac26-cobertura-v1-'+String(i+1).padStart(3,'0');
 const text=stem+'\n'+options.map((v,j)=>'ABCDE'[j]+') '+v).join('\n');
 const feedback='Gabarito '+answer+'. '+explanation;
 return '('+[lit(key),lit(disciplines[topic.lid]),lit(topic.nome),lit(point??topic.nome),dollar(text,'question'),lit(answer),dollar(feedback,'feedback'),dollar(JSON.stringify(ref?[refs[ref]]:[]),'basis')+'::jsonb',lit(i%3===0?'média':i%3===1?'fácil':'difícil'),ref?'now()':'null'].join(', ')+')';
});
const sql=`-- Questões autorais de cobertura do edital PC-AC, sem atribuição a provas oficiais.
begin;
do $guard$
begin
 if (select count(*) from public.syllabus_editions where contest_name='Polícia Civil do Acre' and role_name='Oficial Investigador de Polícia' and contest_year=2026) <> 1 then
  raise exception 'Edição PC-AC Investigador ausente ou ambígua';
 end if;
end $guard$;
with edition as (
 select id,source_id from public.syllabus_editions where contest_name='Polícia Civil do Acre' and role_name='Oficial Investigador de Polícia' and contest_year=2026
), q(key,discipline,lesson,point,question_text,answer,explanation,basis,difficulty,checked_at) as (
 values
 ${values.join(',\n ')}
)
insert into public.curated_question_catalog
 (source_id,syllabus_topic_id,external_item_key,contest_name,contest_year,career_name,exam_board,subject,subtopic,question_text,official_answer,explanation,legal_basis,difficulty,content_status,is_original,law_version_checked_at,tested_topic)
select e.source_id,t.id,q.key,'Polícia Civil do Acre',2026,'Oficial Investigador de Polícia','AUTORAL',q.discipline,q.lesson,q.question_text,q.answer,q.explanation,q.basis,q.difficulty,'active',true,q.checked_at,q.point
from edition e cross join q join public.syllabus_topics t on t.edition_id=e.id and t.discipline=q.discipline
where not exists (select 1 from public.curated_question_catalog c where c.source_id=e.source_id and c.external_item_key=q.key);
do $check$
begin
 if (select count(*) from public.curated_question_catalog where external_item_key like 'pcac26-cobertura-v1-%' and is_original) <> ${rows.length} then
  raise exception 'Quantidade de questões de cobertura divergente';
 end if;
end $check$;
commit;
`;
const dest=new URL('../supabase/migrations/20270102040000_pcac_cobertura_autoral.sql',import.meta.url);
if(process.argv.includes('--check')) {
 if(fs.readFileSync(dest,'utf8')!==sql) throw Error('Migração divergente');
} else fs.writeFileSync(dest,sql);
console.log(rows.length+' questões, '+new Set(rows.map(r=>topics.get(r[0]).lid)).size+' disciplinas');
