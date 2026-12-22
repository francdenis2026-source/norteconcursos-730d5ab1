import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { examPaperFromRow, examPaperKey, parseExamPaperKey, examPaperMatchesRow, groupExamPapers, examItemOrder, examPaperTrainingSummary } from "../src/lib/examPaperScope.ts";
import { examPdfLinks } from "../src/lib/examPdfLinks.ts";
const row = {contest_name:"Polícia Civil do Rio Grande do Sul",career_name:"Escrivão e Inspetor de Polícia",board:"FUNDATEC",exam_year:2026,source_url:"urn:sha256:"+"a".repeat(64)};
const paper = examPaperFromRow("board_exam_questions",row);
test("exact physical scope roundtrips and rejects invalid links",()=>{
 assert.deepEqual(parseExamPaperKey(examPaperKey(paper)),paper);
 for(const bad of ["", "[]", "null", JSON.stringify(["question_bank","c","x","b",2026,null]),examPaperKey(paper)+"x"]) assert.equal(parseExamPaperKey(bad),null);
});
test("same contest and career never merge separate booklets, years or banks",()=>{
 const rows=[row,{...row,source_url:"urn:sha256:"+"b".repeat(64)},{...row,exam_year:2025},{...row,career_name:"Delegado"},{...row,board:"IDECAN"}];
 const questions=rows.map((r,i)=>({id:String(i),itemNumber:i,subject:"Português",examPaper:examPaperFromRow("board_exam_questions",r)}));
 assert.equal(groupExamPapers(questions).length,5);
 assert.deepEqual(rows.filter(r=>examPaperMatchesRow(paper,r)),[row]);
 assert.equal(groupExamPapers([questions[0],{...questions[0],id:"copy"}])[0].count,2);
});
test("keeps original item order even if database IDs are unordered",()=>{
 assert.deepEqual(examItemOrder([{id:"b",itemNumber:10},{id:"c",itemNumber:2},{id:"a"}]).map(q=>q.id),["c","b","a"]);
});
test("police paper link opens only scoped content; no global catalog or alias dependency",async()=>{
 const bank=await readFile(new URL("../src/routes/dashboard/question-bank.tsx",import.meta.url),"utf8");
 const trainer=await readFile(new URL("../src/routes/dashboard/question-trainer.tsx",import.meta.url),"utf8");
 const hook=await readFile(new URL("../src/hooks/useQuestionCatalog.ts",import.meta.url),"utf8");
 assert.match(bank,/paper: paper.key, go: "1"/);
 assert.match(trainer,/useQuestionCatalog\(userId, canLoad && !paperMode, onCatalogPartial\)/);
 assert.match(trainer,/useExamPaperQuestions\(userId, canLoad && paperMode, paper\)/);
 assert.match(trainer,/paperMode \? examItemOrder\(pool\) : shuffled\(pool\)/);
 assert.match(trainer,/canLoad && !paperMode && aliasesReadyFor/);
 assert.match(hook,/\.eq\("contest_name", paper.contest\).eq\("career_name", paper.career\)/);
 assert.match(hook,/\.eq\("source_url", paper.book\)/);
 assert.match(hook,/examPaperMatchesRow\(paper, row\)/);
});

test("PDF permanece disponível mesmo quando nenhuma questão está apta", () => {
 const pending = [{subject:"Direito Penal", examTrainingEligible:false, examPaper:paper}];
 assert.equal(groupExamPapers(pending).length,1);
 assert.deepEqual(examPaperTrainingSummary(pending),{registered:1,eligible:0,subjects:[]});
 assert.deepEqual(examPaperTrainingSummary([...pending,{subject:"Português",examTrainingEligible:true,examPaper:paper}]),{registered:2,eligible:1,subjects:["Português"]});
});
test("metadados de revisão não ampliam a elegibilidade do treinador",async()=>{
 const metadata=await readFile(new URL("../src/hooks/useQuestionCatalogMetadata.ts",import.meta.url),"utf8");
 const bank=await readFile(new URL("../src/routes/dashboard/question-bank.tsx",import.meta.url),"utf8");
 assert.match(metadata,/if \(!eligible && !papersOnly\) return null/);
 assert.match(metadata,/examTrainingEligible: eligible/);
 assert.match(bank,/training\.eligible > 0 \?/);
 assert.match(bank,/examPdfLinks\(paper.questions\)/);
 assert.match(bank,/training\.subjects\]/);
});

test("catálogo oficial consulta as duas referências PDF sem mudar escopo ou elegibilidade", async () => {
 const metadata = await readFile(new URL("../src/hooks/useQuestionCatalogMetadata.ts", import.meta.url), "utf8");
 assert.match(metadata, /proof_source:content_sources!official_exam_questions_question_source_id_fkey\(url\)/);
 assert.match(metadata, /key_source:content_sources!official_exam_questions_answer_key_source_id_fkey\(url\)/);
 assert.match(metadata, /papersOnly && table === "official_exam_questions" \? officialPaperDocuments/);
 assert.match(metadata, /examSourceUrl: documentUrl\(row\["proof_source"\]\), examAnswerKeyUrl: documentUrl\(row\["key_source"\]\)/);
 assert.match(metadata, /papersOnly, "v3"/);
 assert.deepEqual(examPdfLinks([{
   examSourceUrl: "https://ibade.org.br/wp-content/uploads/2026/05/V-4.pdf",
   examAnswerKeyUrl: "https://ibade.org.br/wp-content/uploads/2026/05/Gabarito-da-Prova-Objetiva-IBADE-PCACRE.pdf",
 }]), {
   proofs: ["https://ibade.org.br/wp-content/uploads/2026/05/V-4.pdf"],
   keys: ["https://ibade.org.br/wp-content/uploads/2026/05/Gabarito-da-Prova-Objetiva-IBADE-PCACRE.pdf"],
 });
});
