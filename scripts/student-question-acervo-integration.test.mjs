import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = async (path) => readFile(new URL(path, import.meta.url), "utf8");

test("student home exposes the shared platform question inventory in Concursos e acervo", async () => {
  const dashboard = await source("../src/routes/dashboard/index.tsx");
  assert.match(dashboard, /import \{ PlatformQuestionCounts \} from "@\/components\/dashboard\/PlatformQuestionCounts"/);
  assert.match(
    dashboard,
    /<section className="sh2-resources" aria-labelledby="dashboard-resources-title">[\s\S]*?<PlatformQuestionCounts compact \/>[\s\S]*?<\/section>/,
  );
  const counts = await source("../src/components/dashboard/PlatformQuestionCounts.tsx");
  assert.match(counts, /usePlatformQuestionSummary\(enabled\)/);
  assert.match(counts, /to="\/dashboard\/question-bank"/);
  assert.match(counts, /Acervo da plataforma/);
});

test("student inventory cards lead to the complete question catalog", async () => {
  const component = await source("../src/components/dashboard/PlatformQuestionCounts.tsx");
  assert.match(component, /usePlatformQuestionSummary\(enabled\)/);
  assert.match(component, /to="\/dashboard\/question-bank"/);
  assert.match(component, /Acervo da plataforma/);
  assert.match(component, /aria-label=\{label\}/);
});

test("homepage and catalog use the same authenticated summary RPC and cache key", async () => {
  const hook = await source("../src/hooks/usePlatformQuestionSummary.ts");
  assert.match(hook, /queryKey: \["public-question-summary"\]/);
  assert.match(hook, /supabase\.rpc\("get_public_question_summary"\)/);
  assert.match(hook, /staleTime: 300_000/);
  assert.match(hook, /refetchInterval: 300_000/);
  assert.match(hook, /parsePlatformQuestionSummary\(data\)/);
});

test("student counter never substitutes a fabricated zero when summary data is unavailable", async () => {
  const component = await source("../src/components/dashboard/PlatformQuestionCounts.tsx");
  assert.match(component, /value !== undefined \? \([\s\S]*?value\.toLocaleString\("pt-BR"\)[\s\S]*?summary\.isPending \? \([\s\S]*?"—"/);
  assert.doesNotMatch(component, /value\s*\?\?\s*0/);
  assert.match(component, /summary\.isError/);
  assert.match(component, /Exibindo a última contagem recebida/);
});


test("police exam library is directly reachable and uses the exact exam trainer selection", async () => {
  const bank = await source("../src/routes/dashboard/question-bank.tsx");
  const call = await source("../src/components/dashboard/InvestigatorCall.tsx");
  assert.match(bank, /area === "policia-civil" \? <PoliceExamLibrary/);
  assert.match(bank, /q\.source === "official" && panoramaOrganization\(q\.contest\)\.family === "Polícia Civil"/);
  assert.match(bank, /questionBankSearch\("contests", "official", "", \{ exam: q/);
  assert.match(bank, /pc-exams__solve/);
  assert.match(bank, /Resolver/);
  assert.match(bank, /Estudar por disciplina/);
  assert.match(call, /to="\/dashboard\/question-bank" search=\{\{ area: "policia-civil" \}\}/);
});


test("police exam library has a permanent student menu entry and investigator shortcut", async () => {
  const layout = await source("../src/components/dashboard/DashboardLayout.tsx");
  const desk = await source("../src/components/dashboard/InvestigatorDesk.tsx");
  assert.match(layout, /group: "Provas",\s*label: "Provas da Polícia Civil",[\s\S]*?href: "\/dashboard\/question-bank",\s*search: \{ area: "policia-civil" \}/);
  assert.match(desk, /to="\/dashboard\/question-bank" search=\{\{ area: "policia-civil" \}\} className="idk-police-exams"/);
});
