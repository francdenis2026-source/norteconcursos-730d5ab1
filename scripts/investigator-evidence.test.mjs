import test from "node:test";
import assert from "node:assert/strict";
import { recentPoliceEvidence } from "../src/lib/investigatorPriority.ts";
import { reviewedStudyTopic, matchesReviewedStudyLesson } from "../src/lib/investigatorStudyAliases.ts";
import { matchesMaterialScope } from "../src/lib/materialPractice.ts";

test("amostra policial conta cadernos distintos recentes e exclui autorais", () => {
  const q = { source: "official", board: "IDECAN", contest: "Polícia Civil do Acre", career: "Investigador", year: "2026" };
  assert.deepEqual(recentPoliceEvidence([q, q, { ...q, year: "2010" }, { ...q, source: "curated" },
    { ...q, board: "FGV", career: "Escrivão" }], 2027), { police: 2, idecan: 1 });
});
test("rótulos revisados ligam painel e material sem cruzar disciplinas", () => {
  assert.equal(reviewedStudyTopic("penal", ["Cadeia de custódia"]), "penal_prova");
  assert.equal(reviewedStudyTopic("port", ["Cadeia de custódia"]), undefined);
  assert.equal(matchesReviewedStudyLesson("Direito Processual Penal", ["Cadeia de custódia"], "Prova, perícia e identificação criminal"), true);
  assert.equal(matchesMaterialScope({ subject: "Direito Processual Penal", testedTopic: "Cadeia de custódia" },
    { subject: "Direito Processual Penal", topic: "Prova, perícia e identificação criminal" }), true);
  assert.equal(matchesReviewedStudyLesson("Direito Processual Penal", ["Cadeia de custódia"], "Inquérito policial"), false);
});

import { arqReadTopic } from "../src/data/arqSubtemas.ts";
import { pointOfQuestion, topicOfQuestion } from "../src/lib/studyPoints.ts";

test("Arquivologia: a leitura prevalece sobre o rótulo genérico e não mistura aulas", () => {
  const q = { id: "51a3bf6c-c91a-4018-b820-382b18cdde1a", source: "official", board: "AUTORAL", subject: "Arquivologia",
    syllabusTopicId: "2d81efdc-c368-4a26-a615-e667f7e9f453", testedTopic: "Arquivologia: avaliação documental" };
  assert.equal(arqReadTopic(q.id), "arq_ciclo");
  assert.equal(pointOfQuestion("arq_ciclo", q.id, [q.testedTopic]).id, "ciclo_valor");
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Ciclo de vida dos documentos (três idades)" }), true);
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Gestão documental" }), false);
  assert.equal(matchesMaterialScope({ ...q, id: "01681d74-bb87-4935-9379-c5e083346fc1" }, { subject: q.subject, topic: "Descrição e instrumentos de pesquisa" }), true);
  assert.equal(pointOfQuestion("arq_gest", "1277f016-e6f9-44b6-a7ac-05b70141d8c9", []).id, "gest_prot");
});

test("Estatística: média ponderada, variação percentual e intervalo interquartil", () => {
  const q = { id: "10413067-6300-4c23-8223-b42116b76785", source: "curated", board: "AUTORAL", subject: "Estatística",
    syllabusTopicId: "dcf59d51-2edf-4244-afc3-9cc5c43b17ba", testedTopic: "Média ponderada" };
  assert.equal(topicOfQuestion("estatistica", q.id, []), "tendencia");
  assert.equal(pointOfQuestion("tendencia", q.id, []).id, "ten_pond");
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Medidas de tendência central" }), true);
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Distribuição de frequências, tabelas e gráficos" }), false);
  assert.equal(pointOfQuestion("series", "066c56cf-2024-42ba-8a97-c332c4ccc110", []).id, "ser_pct");
  assert.equal(pointOfQuestion("posicao", "1bfc8015-0007-4437-9c0a-2fca23ff4032", []).id, "pos_box");
});

test("Os nomes do edital só aproximam disciplinas com vínculo PC-AC", () => {
  const q = { subject: "Realidade do Estado do Acre", testedTopic: "Geografia do Acre" };
  const scope = { subject: "Realidade do Acre", topic: "Geografia do Acre" };
  assert.equal(matchesMaterialScope(q, scope), false);
  assert.equal(matchesMaterialScope({ ...q, syllabusTopicId: "2e09c840-dc34-4ce5-9ce4-fde39a62ce61" }, scope), true);
});

import { reviewedPcacQuestion, distinctReviewedPcac, reviewedProgressIdentity, isSupplementaryLesson } from "../src/lib/pcacReviewedLessons.ts";
import { parseQuestion } from "../src/lib/questionFormat.ts";

const sample = [
  {"id":"e1cad586-253f-49ca-b101-012c262cfe4f","subject":"Língua Portuguesa","syllabusTopicId":"4a545820-c8db-449d-b9d2-29009a5f32de","testedTopic":"Pontuação","subtopic":"Ortografia oficial, acentuação e pontuação","answer":"C"},
  {"id":"686c6f52-3d26-476c-bd75-51697f3a1120","subject":"Língua Portuguesa","syllabusTopicId":"4a545820-c8db-449d-b9d2-29009a5f32de","testedTopic":"Semântica, ortografia e acentuação","subtopic":"Ortografia oficial, acentuação e pontuação","answer":"B"},
  {"id":"4fb15cd6-9ec1-489d-bd7c-49eb882ee3f1","subject":"Estatística","syllabusTopicId":"dcf59d51-2edf-4244-afc3-9cc5c43b17ba","testedTopic":"Eventos independentes e exclusivos","subtopic":"Probabilidade, eventos, espaço amostral e independência","answer":"B"},
  {"id":"fd929e18-e74a-4e2e-b5fa-1695cb9d4452","subject":"Estatística","syllabusTopicId":"dcf59d51-2edf-4244-afc3-9cc5c43b17ba","testedTopic":"Eventos independentes e exclusivos","subtopic":"Probabilidade, eventos, espaço amostral e independência","answer":"B"},
  {"id":"a9555d94-6b8d-4ec8-9f9b-d029ffa2464e","subject":"Raciocínio Lógico","syllabusTopicId":"92f3abc8-e74d-4eb2-9263-23e16e39d1d5","testedTopic":"Probabilidade","subtopic":"Probabilidade: união de eventos, condição e independência","answer":"C","text":"Se P(A) = 0,5, P(B) = 0,4 e P(A ∩ B) = 0,2, qual é o valor de P(A ∪ B)?\nA) 0,2\nB) 0,5\nC) 0,7\nD) 0,9\nE) 1,1."},
  {"id":"eb5741a6-c43e-436d-a06d-fa8496b0c9c6","subject":"Contabilidade Geral e Análise Financeira","syllabusTopicId":"9a3535c6-f720-472a-9138-8acf5f212b31","testedTopic":"Investimentos e consolidação","subtopic":"Investimentos, participação societária e dividendos","answer":"C"},
  {"id":"b639b1d9-50c6-45bc-bf19-9e497133c958","subject":"Legislação Institucional","syllabusTopicId":"d204d14f-8aa6-4c57-92ad-3fb3c3e901f1","testedTopic":"Investigação pelo delegado (Lei 12.830/2013)","subtopic":"Lei nº 12.830/2013: investigação criminal conduzida pelo delegado","answer":"B"},
  {"id":"ce151903-5f39-4897-96b9-786d3bab1250","subject":"Noções de Direito Administrativo","syllabusTopicId":"ec1c0da0-edef-4e18-b70a-ad0bc4a88aea","testedTopic":"Agentes públicos","subtopic":"Agentes públicos e regras constitucionais básicas","answer":"B"},
].map(q => ({ ...q, source: "curated", isOriginal: true, board: "AUTORAL — estilo IDECAN" }));

test("O mesmo subassunto não mistura pontuação e acentuação", () => {
  const [comma, accent] = sample;
  assert.equal(comma.subtopic, accent.subtopic);
  assert.equal(reviewedPcacQuestion(comma).topic, "port_pont");
  assert.equal(reviewedPcacQuestion(accent).topic, "port_sem");
  assert.equal(matchesMaterialScope(comma, { subject: comma.subject, topic: "Pontuação" }), true);
  assert.equal(matchesMaterialScope(accent, { subject: comma.subject, topic: "Pontuação" }), false);
  assert.equal(reviewedPcacQuestion({ ...comma, source: "personal" }), undefined);
  assert.equal(reviewedPcacQuestion({ ...comma, testedTopic: "Outro tema" }), undefined);
  assert.equal(reviewedPcacQuestion({ ...comma, syllabusTopicId: sample[2].syllabusTopicId }), undefined);
});

test("Variantes autorais só são agrupadas se coexistirem na seleção", () => {
  const [a, b] = sample.slice(2, 4);
  assert.deepEqual(distinctReviewedPcac([b, a]), [a]);
  assert.deepEqual(distinctReviewedPcac([b]), [b]);
  assert.deepEqual(distinctReviewedPcac([a, { ...b, source: "official" }]), [a, { ...b, source: "official" }]);
});

test("A notação P(A) não vira alternativa e o gabarito C é preservado", () => {
  const q = sample[4];
  const parsed = parseQuestion(q.text);
  assert.match(parsed.stem, /P\(A\).*P\(B\)/);
  assert.equal(parsed.options.map(o => o.letter).join(""), "ABCDE");
  assert.equal(parsed.options.find(o => o.letter === q.answer).text, "0,7");
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Contagem e probabilidade" }), true);
});

test("Itens complementares ficam separados dos tópicos do edital", () => {
  assert.equal(reviewedPcacQuestion(sample[5]).topic, "+Normas contábeis avançadas");
  assert.equal(reviewedPcacQuestion(sample[6]).topic, "+Constituição, SUSP e Lei 12.830");
  assert.equal(reviewedPcacQuestion(sample[7]).topic, "dadm_ag");
});

test("O progresso de uma variante permanece acessível pela representante", () => {
  const id = q => "curated_question_catalog:" + q.id;
  assert.equal(reviewedProgressIdentity(id(sample[2])), reviewedProgressIdentity(id(sample[3])));
  assert.equal(reviewedProgressIdentity("board_exam_questions:" + sample[3].id), "board_exam_questions:" + sample[3].id);
});

test("Aulas de apoio não entram na prioridade do edital de Investigador", () => {
  for (const id of ["const_dp", "const_os", "comb", "cont_pericia", "ti_ia", "ti_leis", "port_red", "+Custos"])
    assert.equal(isSupplementaryLesson(id), true);
  for (const id of ["rl_comb", "rl_seq", "const_ac", "ti_cripto", "port_interp", "probabilidade"])
    assert.equal(isSupplementaryLesson(id), false);
});

test("Constituição do Acre: o nome curto leva à aula de segurança pública estadual", () => {
  const q = { subject: "Direito Constitucional", testedTopic: "Constituição do Acre" };
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Constituição do Acre: segurança pública e Polícia Civil" }), true);
  assert.equal(matchesMaterialScope(q, { subject: q.subject, topic: "Ordem social" }), false);
});

import { materialPracticePool } from "../src/lib/materialPractice.ts";
import { indexCatalog } from "../src/lib/investigatorCatalog.ts";

const ceLesson = "Constituição do Acre: segurança pública e Polícia Civil";
const cePoint = "Segurança pública e Polícia Civil na Constituição estadual";
const ceRows = [
  ["83d34d03-572f-46e6-8df8-c3f348a97b02", "A", cePoint, "Considerando a Emenda Constitucional estadual nº 63/2022 e a decisão do STF na ADI 7.466, a relação válida de órgãos do art. 131 da Constituição do Acre inclui:\r\n\r\nA) Polícia Civil, Polícia Militar, Corpo de Bombeiros Militar e Polícia Penal.\r\nB) apenas Polícia Civil e Polícia Militar.\r\nC) Polícia Civil, Guarda Municipal e Polícia Federal.\r\nD) Polícia Civil, agentes de trânsito e Forças Armadas.\r\nE) somente Polícia Penal e Corpo de Bombeiros Militar."],
  ["be50c84b-5440-4b22-9f80-e2256f8a7e31", "B", cePoint, "Uma equipe prepara um resumo do art. 131 da Constituição do Acre. Qual formulação reúne as finalidades da segurança pública indicadas no caput?\n\nA) Proteger o patrimônio público e assegurar a execução de decisões judiciais.\nB) Preservar a ordem pública e resguardar a integridade das pessoas e do patrimônio.\nC) Garantir a segurança dos estabelecimentos penais e fiscalizar as vias estaduais.\nD) Preservar a ordem pública e proteger exclusivamente os bens da administração.\nE) Assegurar a investigação criminal e a punição dos autores de infrações."],
  ["94d74e63-1718-4053-9247-e0427fcaa5db", "D", cePoint, "Uma delegacia recebe notícias de três fatos independentes: I. furto comum de competência estadual; II. crime militar; III. infração cuja apuração é de competência da União. Pelo art. 133 da Constituição do Acre, quais fatos se enquadram na atribuição ordinária de apuração da Polícia Civil estadual?\n\nA) I e II, apenas.\nB) II e III, apenas.\nC) I e III, apenas.\nD) I, apenas.\nE) I, II e III."],
  ["f90e85ee-ea88-44ed-9cd6-876845c48a8a", "C", cePoint, "Ao revisar o organograma da Polícia Civil do Acre, uma comissão precisa identificar a natureza da instituição, a direção e os princípios de organização previstos no art. 133 da Constituição estadual. Assinale a combinação correta.\n\nA) Permanente; direção por qualquer servidor efetivo da área de segurança; hierarquia e disciplina.\nB) Temporária; direção por delegado de carreira; hierarquia e disciplina.\nC) Permanente; direção por delegado de polícia de carreira; hierarquia e disciplina.\nD) Permanente; direção por delegado de carreira; independência funcional e unidade, sem hierarquia.\nE) Permanente; direção por oficial da Polícia Militar; hierarquia e disciplina militar."],
  ["d0cb0ebb-6ae5-47bc-98f8-e4db00605fb9", "E", cePoint, "Para fins de leitura do art. 133, inciso II, da Constituição do Acre, qual atividade consta expressamente entre as atribuições privativas da Polícia Civil?\n\nA) Fiscalização do trânsito urbano e rodoviário.\nB) Proteção dos bens, serviços e instalações dos municípios.\nC) Planejamento da defesa civil no território estadual.\nD) Guarda e segurança dos estabelecimentos penais.\nE) Processamento e arquivo dos registros de identificação civil e criminal."],
  ["5bd48255-226d-41f2-b6cb-69c7e63959df", "A", cePoint, "Na distribuição das atribuições previstas na Constituição do Acre, uma equipe precisa indicar a instituição responsável pela segurança dos estabelecimentos penais estaduais e a origem funcional de quem a dirige. Qual indicação atende ao art. 133-A?\n\nA) Polícia Penal, dirigida por integrante da carreira de policial penal.\nB) Polícia Civil, dirigida por delegado de polícia de carreira.\nC) Polícia Penal, dirigida por oficial da Polícia Militar.\nD) Polícia Militar, dirigida por integrante da carreira de policial penal.\nE) Polícia Civil, dirigida por integrante da carreira de policial penal."],
  ["2a63ba21-cdda-49fa-84b3-f72f04c4012c", "D", cePoint, "O Estado e um município acreano discutem como organizar a fiscalização das vias públicas. Segundo o art. 133-B da Constituição estadual, a segurança viária compete:\n\nA) À Polícia Civil, de forma exclusiva, nas vias do Estado e dos municípios.\nB) Ao Estado, cabendo aos municípios apenas a manutenção material das vias.\nC) Aos municípios, inclusive nas vias estaduais, independentemente da esfera de atuação.\nD) Aos órgãos ou entidades executivas de cada esfera e aos respectivos agentes de trânsito estruturados em carreira, na forma da lei.\nE) À Polícia Militar, com exclusão dos órgãos executivos de trânsito dos municípios."],
  ["f1b6a6a1-f578-4bff-9db9-0d269b16e5f3", "B", cePoint, "Uma comissão propõe que todas as promoções na Polícia Civil do Acre sejam decididas por merecimento, usando o tempo de serviço somente para desempatar. Considerando o caput do art. 134 da Constituição estadual, qual parecer é correto?\n\nA) A proposta é válida porque a antiguidade serve apenas para desempate.\nB) A proposta contraria a alternância entre antiguidade e merecimento.\nC) A proposta é válida se cada candidato tiver cumprido o estágio probatório.\nD) A proposta deveria combinar os dois critérios em todas as promoções, com peso idêntico.\nE) A proposta deveria substituir o merecimento pela antiguidade em todas as promoções."],
  ["367461f9-ff90-48bf-b891-3b0918c0ff86", "C", cePoint, "Uma minuta de edital prevê ingresso na classe inicial da Polícia Civil do Acre por concurso de provas e títulos realizado pela própria instituição. A minuta limita a participação da OAB à etapa de títulos. À luz da redação do art. 134, § 1º, da Constituição do Acre, qual ajuste é necessário?\n\nA) Permitir ingresso em classe intermediária para os candidatos com títulos de pós-graduação.\nB) Substituir o concurso de provas e títulos por concurso exclusivamente de provas.\nC) Prever participação da OAB em todas as fases do concurso.\nD) Transferir a realização do concurso à OAB e limitar a Polícia Civil à posse.\nE) Manter a minuta, pois a participação da OAB se restringe à avaliação de títulos."],
  ["55288f3b-f9a5-44d6-b76e-28c01088f576", "E", cePoint, "Um servidor efetivo de outra carreira estadual é cedido à Polícia Civil. A chefia cogita atribuir-lhe o exercício de um cargo policial civil sem que ele integre a carreira correspondente. Considerando o texto do art. 134, § 2º, da Constituição acreana, assinale a conclusão correta.\n\nA) A cessão basta se o servidor já tiver estabilidade no serviço público.\nB) A chefia pode autorizar o exercício enquanto não houver concurso aberto.\nC) O exercício é admitido se o servidor pertencer a qualquer carreira da segurança pública.\nD) A autorização é válida se a cessão ocorrer por prazo determinado.\nE) A cessão não substitui a condição de integrante da carreira correspondente."],
  ["8120450a-adba-4227-8875-4c24d74b6335", "A", cePoint, "Uma câmara municipal do Acre discute a criação de guarda municipal. Considerando especificamente o art. 135 da Constituição do Estado, qual afirmação corresponde ao dispositivo?\n\nA) O município pode constituir guarda para proteger seus bens, serviços e instalações, conforme a lei federal.\nB) O município deve constituir guarda sempre que houver uma delegacia estadual em seu território.\nC) A criação da guarda é facultativa, mas sua finalidade constitucional é a segurança de presídios estaduais.\nD) O Estado deve constituir a guarda e transferir sua direção à Polícia Civil do município.\nE) O município pode constituir guarda para substituir a Polícia Civil na apuração das infrações comuns."],
  ["39af208a-3218-4300-aeee-65985d7e8c78", "C", cePoint, "Ao comparar as instituições de segurança pública do Acre, um aluno afirmou que todas as polícias estaduais são forças auxiliares e reservas do Exército. Nos termos do art. 136, § 1º, da Constituição estadual, a quais instituições se aplica essa condição?\n\nA) Polícia Civil e Polícia Militar.\nB) Polícia Penal e Corpo de Bombeiros Militar.\nC) Polícia Militar e Corpo de Bombeiros Militar.\nD) Polícia Civil e Polícia Penal.\nE) Polícia Militar e Polícia Penal."],
  ["82f1469f-c899-47ca-a1ea-acd6f5bdb420", "B", cePoint, "Em uma atividade sobre resposta a enchentes, um instrutor pede que os alunos identifiquem a instituição à qual o art. 136, § 2º, da Constituição do Acre atribui expressamente a execução de atividades de defesa civil. Qual é a resposta?\n\nA) Polícia Penal.\nB) Corpo de Bombeiros Militar do Estado.\nC) Polícia Civil.\nD) Guarda Municipal.\nE) Polícia Militar, com exclusão do Corpo de Bombeiros Militar."],
  ["59b30860-ad67-444a-9d3a-5f18b9564f1d", "E", "Constituições estaduais e simetria", "Ao elaborar sua Constituição, o Estado deve observar qual parâmetro expresso da Constituição Federal?\nA) Somente as leis municipais.\nB) A independência para afastar toda norma federal.\nC) A inexistência de limites constitucionais.\nD) A aprovação do texto por todos os municípios.\nE) Os princípios da Constituição Federal."],
  ["2f6830ab-1d68-46f2-8441-cb122f4a82f3", "A", cePoint, "Após a Emenda Constitucional estadual nº 63/2022 e o julgamento da ADI 7.466 pelo STF, são órgãos da segurança pública no art. 131 da Constituição do Acre:\r\n\r\nA) Polícia Civil; Polícia Militar e Corpo de Bombeiros Militar; Polícia Penal.\r\nB) Polícia Civil; Polícia Federal; Polícia Rodoviária Federal; Guarda Municipal.\r\nC) Polícia Civil e apenas Polícia Militar.\r\nD) Polícia Civil; Ministério Público; Defensoria Pública; Poder Judiciário.\r\nE) Polícia Civil; Polícia Penal; agentes de trânsito; guardas privadas."],
  ["05ae9ac2-6741-48c7-ba01-bd9cd0443293", "E", cePoint, "O art. 133 da Constituição do Estado do Acre caracteriza a Polícia Civil como instituição permanente, dirigida por Delegado de Polícia de carreira, e lhe atribui:\n\nA) exclusivamente policiamento ostensivo e patrulhamento fardado.\nB) segurança dos estabelecimentos penais.\nC) defesa civil e combate a incêndios.\nD) julgamento de infrações penais comuns.\nE) funções de polícia judiciária e apuração das infrações penais no território estadual, exceto as militares e ressalvada a competência da União."],
].map(([id, answer, testedTopic, text]) => ({
  id, answer, testedTopic, text, subtopic: ceLesson, subject: "Noções de Direito Constitucional", syllabusTopicId: "f03fb59a-4ba9-483b-9d33-673fed427a26",
  board: "AUTORAL", isOriginal: true, source: "curated", table: "curated_question_catalog",
  contest: "Polícia Civil do Acre", year: "2026", career: "Oficial Investigador de Polícia"
}));

test("PC-AC: o painel separa os pontos de segurança e simetria; o treino não repete o art. 131", () => {
  const index = indexCatalog(ceRows, { const: "Direito Constitucional", leginst: "Legislação Institucional" });
  assert.equal(index.get("leginst").length, 0);
  const pool = index.get("const").map(x => x.q);
  assert.equal(pool.length, 16);
  for (const q of pool) {
    const labels = [q.testedTopic, q.subtopic];
    assert.equal(topicOfQuestion("const", q.id, labels), "const_ac");
    assert.equal(pointOfQuestion("const_ac", q.id, labels).id, q.testedTopic === cePoint ? "cc_seg" : "cc_sim");
    const parsed = parseQuestion(q.text);
    assert.equal(parsed.options.map(o => o.letter).join(""), "ABCDE");
    assert.equal(new Set(parsed.options.map(o => o.text)).size, 5);
    assert.ok(parsed.options.some(o => o.letter === q.answer));
  }
  const scope = { subject: "Direito Constitucional", topic: ceLesson };
  assert.equal(materialPracticePool(pool, scope).length, 15);
  const security = materialPracticePool(pool, { ...scope, topic: cePoint });
  assert.equal(security.length, 14);
  assert.ok(security.every(q => q.testedTopic === cePoint));
  assert.equal(materialPracticePool(pool, { ...scope, subject: "Legislação Institucional" }).length, 0);
  assert.equal(materialPracticePool(pool, { ...scope, topic: "Segurança pública (art. 144)" }).length, 0);
});

test("PC-AC: a variante do art. 131 preserva a resposta e o progresso mesmo se vier primeiro", () => {
  const a = ceRows.find(q => q.id === "83d34d03-572f-46e6-8df8-c3f348a97b02");
  const b = ceRows.find(q => q.id === "2f6830ab-1d68-46f2-8441-cb122f4a82f3");
  assert.equal(a.answer, "A");
  assert.equal(b.answer, "A");
  assert.deepEqual(distinctReviewedPcac([b, a]), [a]);
  assert.deepEqual(distinctReviewedPcac([b]), [b]);
  assert.equal(reviewedProgressIdentity("curated_question_catalog:" + b.id), "curated_question_catalog:" + a.id);
  assert.equal(distinctReviewedPcac([a, { ...b, source: "official" }]).length, 2);
});

test("A publicidade institucional do art. 37, § 1º, aparece no ponto de princípios da Administração", () => {
  const label = "Administração Pública e servidores (arts. 37 a 41)";
  const q = { ...ceRows[0], id: "e586d483-cbac-49f0-8001-07feed2602ee", testedTopic: label, subtopic: label };
  assert.equal(pointOfQuestion("const_adm", q.id, [label]).id, "ca_princ");
  const scope = { subject: "Direito Constitucional", topic: "Princípios e regras do art. 37" };
  assert.equal(matchesMaterialScope(q, scope), true);
  assert.equal(matchesMaterialScope(q, { ...scope, topic: label }), true);
  assert.equal(matchesMaterialScope(q, { ...scope, topic: "Acumulação de cargos e teto" }), false);
  assert.equal(matchesMaterialScope({ ...q, id: "e586d483-cccc-4999-8001-07feed2602ee" }, scope), false);
});

import { historicalIncidence } from "../src/lib/investigatorPriority.ts";
import { boardFilterGroup } from "../src/lib/subjects.ts";
import { originOf } from "../src/lib/investigatorCatalog.ts";

const cfTopics = {"cp_pod":"Separação dos Poderes","cp_int":"Relações internacionais","cd_prop":"Propriedade e função social","cd_trat":"Tratados de direitos humanos"};
const cfLessons = { const_pf: "Princípios fundamentais (arts. 1º a 4º)", const_dir: "Direitos e garantias fundamentais e remédios" };
const cfBatch = [
  ["63dbfbef-6f6a-4390-a440-f767eb8b297b", "cp_pod", "E"],
  ["9210706a-c36a-490b-aa6d-04aa2d21d2b8", "cp_pod", "B"],
  ["f142ba6b-0c5e-4c7e-9ade-f9e28a77bcea", "cp_pod", "C"],
  ["30a2c8fa-3802-4904-afba-eb0e34269ce1", "cp_int", "D"],
  ["86080fee-a685-407b-a0c8-475c7a9c07ed", "cp_int", "A"],
  ["fa11f93e-f063-4296-a5d4-bece1b199a05", "cp_int", "C"],
  ["dac3055a-8fdb-4f88-940b-f43377a56aaa", "cd_prop", "B"],
  ["df430f41-3592-4df1-8444-246afda1ebf0", "cd_prop", "E"],
  ["765491fd-b590-4ea2-8866-1760892f57f8", "cd_prop", "A"],
  ["4bc24182-418c-46ca-a278-dea2ed564760", "cd_trat", "D"],
  ["36224ea4-bded-477f-9288-4985ca970623", "cd_trat", "B"],
  ["36563346-240f-4ce9-b8b4-dcf53082ac98", "cd_trat", "A"],
  ["cb55227d-c4d5-4308-9a56-c8c689bca6d5", "cd_prop", "D"],
  ["14e60d75-b880-4b65-c38c-b45492eb5dcd", "cp_pod", "C", "Princípios fundamentais (arts. 1º a 4º)"],
  ["d7dad2ce-71d9-4267-83bd-2d4ded8a7060", "cd_trat", "C", "Tratados de direitos humanos — hierarquia normativa"],
  ["df740a4c-0d85-ebe0-8f73-7c06049192a6", "cp_int", "B", "Princípios fundamentais (arts. 1º a 4º)"],
].map(([id, point, answer, testedTopic]) => {
  const lesson = point.startsWith("cp_") ? "const_pf" : "const_dir";
  const old = !!testedTopic;
  const ma = old && point === "cd_trat";
  return {
    id, point, lesson, answer, testedTopic: testedTopic ?? cfTopics[point], subtopic: old ? null : cfLessons[lesson],
    board: ma ? "CEBRASPE" : "AUTORAL", source: old ? "official" : "curated",
    table: old ? "board_exam_questions" : "curated_question_catalog", isOriginal: !old,
    subject: ma ? "Direitos Humanos" : "Direito Constitucional", syllabusTopicId: "f03fb59a-4ba9-483b-9d33-673fed427a26",
    contest: ma ? "Polícia Civil do Maranhão" : old ? "PC-AC 2026 — questão autoral" : "Polícia Civil do Acre",
    year: "2026", career: "Oficial Investigador", text: "Enunciado de teste " + id + "\nA) Um\nB) Dois\nC) Três\nD) Quatro\nE) Cinco"
  };
});

test("PC-AC: cada ponto constitucional recupera quatro exercícios, sem cruzar pontos da mesma aula", () => {
  const subject = "Direito Constitucional";
  const indexed = indexCatalog(cfBatch, { const: subject }).get("const");
  assert.equal(indexed.length, 16);
  for (const q of cfBatch) {
    const labels = [q.testedTopic, q.subtopic].filter(Boolean);
    assert.equal(topicOfQuestion("const", q.id, labels), q.lesson);
    assert.equal(pointOfQuestion(q.lesson, q.id, labels).id, q.point);
    assert.equal(matchesMaterialScope(q, { subject, topic: cfLessons[q.lesson] }), true);
  }
  for (const [key, topic] of Object.entries(cfTopics)) {
    const selected = materialPracticePool(cfBatch, { subject, topic });
    assert.equal(selected.length, 4, topic);
    assert.ok(selected.every(q => q.point === key));
  }
  const ma = cfBatch.find(q => q.board === "CEBRASPE");
  assert.equal(matchesMaterialScope(ma, { subject, topic: cfTopics.cd_trat, contest: "Polícia Civil do Acre" }), false);
  assert.equal(matchesMaterialScope({ ...ma, id: "d7dad2ce-1111-4111-8111-000000000000" }, { subject, topic: cfTopics.cd_trat }), false);
  assert.equal(matchesMaterialScope({ ...ma, source: "personal" }, { subject, topic: cfTopics.cd_trat }), false);
});

test("PC-AC: a correção de autoria não transforma exercícios em provas da IDECAN", () => {
  const old = cfBatch.filter(q => q.table === "board_exam_questions" && q.board === "AUTORAL");
  assert.equal(old.length, 2);
  for (const q of old) {
    assert.equal(boardFilterGroup(q.board), "AUTORAL");
    assert.equal(originOf(q), "authored");
    assert.equal(originOf({ ...q, board: "IDECAN" }), "authored");
  }
  assert.deepEqual(historicalIncidence(old, 2027), { papers: 0, score: 0 });
  assert.deepEqual(recentPoliceEvidence(cfBatch, 2027), { police: 1, idecan: 0 });
  assert.equal(historicalIncidence(cfBatch, 2027).papers, 1);
});
