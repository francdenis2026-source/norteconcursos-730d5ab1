import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import conteudo from "../src/data/estudoPcAcConteudo.json";
import { AULA_VIDEOS } from "../src/data/aulaVideos.ts";
import { PACKAGE_CARDS } from "../src/data/visualPackages.ts";
import { VISUAL_CARDS } from "../src/data/visualCards.ts";
import { INVESTIGATOR_LOCAL_IDS } from "../src/lib/investigatorStudyRoutes.ts";
import { STATIC_MEDIA_ENTRIES } from "../src/lib/mediaCatalogMerge.ts";
import { lessonHtml, splitTheory } from "../src/lib/theoryParts.ts";
import { extraKey, extraQuestions, firstAnswers } from "../src/lib/extraQuestions.ts";
import { postEdital, postEditalSummary } from "../src/lib/postEditalLaw.ts";
import extras from "../src/data/questoesExtrasPcAc.json";
import { topicsFor } from "../src/data/studyTopics.ts";
import { D_OF } from "../src/lib/panelLink.ts";
import { TOPIC_LESSONS, lessonForTopic } from "../src/lib/topicLesson.ts";
import { errorsSearch, isSupportSubject, matchesErrorSubject, supportArea, videosSearch, visualSearch } from "../src/lib/lessonSupport.ts";

const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const areas = Object.values(INVESTIGATOR_LOCAL_IDS);
const aulas = (id) => (id === "estatistica" ? conteudo.topics : conteudo.subjects.find((s) => s.id === id).topics);

test("apoio: toda aula do painel tem vídeos mapeados, e todo tema existe na Videoteca", () => {
  const temas = new Set(STATIC_MEDIA_ENTRIES.map((e) => `${e.subject}|${e.topic}`));
  const materias = new Set(STATIC_MEDIA_ENTRIES.map((e) => e.subject));
  assert.deepEqual(Object.keys(AULA_VIDEOS).sort(), [...areas].sort());
  for (const area of areas) {
    assert.deepEqual(Object.keys(AULA_VIDEOS[area]).sort(), aulas(area).map((t) => t.id).sort(), area);
    for (const [materia, tema] of Object.values(AULA_VIDEOS[area]).flat()) assert.ok(temas.has(`${materia}|${tema}`), `${area}: ${materia} | ${tema}`);
    assert.ok(materias.has(supportArea(area).videos), area);
  }
});

test("apoio: cada atalho abre só a disciplina da aula", () => {
  const cards = [...VISUAL_CARDS, ...PACKAGE_CARDS];
  for (const area of areas) {
    assert.ok(cards.some((c) => c.area === area), `${area}: sem peça visual`);
    assert.deepEqual(visualSearch(area, aulas(area)[0].id), { area, assunto: aulas(area)[0].id });
    assert.deepEqual(visualSearch(area, "+extra"), { area });
    assert.ok(errorsSearch(area, aulas(area)[0].id).subject, area);
    assert.ok(videosSearch(area).subject, area);
  }
  assert.deepEqual(errorsSearch("penal", "penal_ip"), { subject: "Direito Processual Penal", area: "penal" });
  assert.deepEqual(errorsSearch("penal", "penal_esp"), { subject: "Direito Penal", area: "penal" });
  assert.ok(matchesErrorSubject("Direito Penal e Processual Penal", "Direito Processual Penal", "penal"));
  assert.ok(!matchesErrorSubject("Direito Penal", "Direito Processual Penal", "penal"));
  assert.ok(!matchesErrorSubject("Direito Penal e Processual Penal", "Direito Processual Penal"));
  assert.ok(isSupportSubject("info", "Noções de Informática"));
  assert.ok(!isSupportSubject("info", "Tecnologia da Informação e Segurança da Informação"));
  assert.ok(!isSupportSubject("adm", "Direito Administrativo"));
});

test("apoio: painel e aula não têm atalho de material para a página geral", () => {
  for (const f of ["TopicTheory", "InvestigatorDesk", "InvestigadorPanel"])
    assert.doesNotMatch(ler(`src/components/dashboard/${f}.tsx`), /to="\/dashboard\/(flashcards|errors|library|media)"\s*>|search=\{\{\} as never\}/, f);
});

test("acesso: falha de rede não apaga a confirmação recente e repete sozinha", () => {
  const guard = ler("src/components/auth/AccountSessionGuard.tsx");
  assert.match(guard, /if \(state === 'verified' \|\| state === 'revoked'\) rememberVerified/);
  assert.match(guard, /const autoRetry = !!access && !access\.claim/);
});

test("caderno de erros: limpar o endereço não desfaz o filtro do link", () => {
  const erros = ler("src/routes/dashboard/errors.tsx");
  assert.match(erros, /if \(plannedSearch\.subject\) setFilterSubject\(canonicalSubject\(plannedSearch\.subject\)\);/);
  assert.match(erros, /linkScope\.current = plannedSearch/);
});

test("páginas curtas não mostram faixa com foto no rodapé", () => {
  const layout = ler("src/components/dashboard/DashboardLayout.tsx");
  assert.match(layout, /<div className="app-filler" aria-hidden="true" \/>/);
  assert.doesNotMatch(layout, /StudyScene|ak-scene/);
});

test("aula única: exemplo e passo a passo entram na aula sem perder nem repetir partes", () => {
  for (const area of areas) for (const aula of aulas(area)) {
    if (!aula.teoria) continue;
    const antes = splitTheory(aula.teoria), depois = splitTheory(lessonHtml(aula));
    const nova = depois.find((p) => /^(Exemplo e como resolver|Exemplo do assunto|Como resolver)$/.test(p.label));
    assert.deepEqual(depois.filter((p) => p !== nova).map((p) => p.label), antes.map((p) => p.label), aula.id);
    const html = depois.map((p) => p.html).join("");
    assert.ok(!aula.receita || html.includes(aula.receita), aula.id);
    assert.ok(nova || !aula.exemplo || html.includes(aula.exemplo), aula.id);
  }
});

test("página da disciplina: cinco passos com atalho direto e sem foto decorativa", () => {
  const mesa = ler("src/components/dashboard/InvestigatorDesk.tsx").split("function DisciplineContents")[1];
  for (const passo of ["Ler a aula", "Assistir", "Estudo visual", "Treinar", "Rever erros"]) assert.ok(mesa.includes(passo), passo);
  assert.doesNotMatch(mesa, /lx-scene/);
});

test("leitura: texto justificado com sílabas separadas, quadro pela largura da coluna e enunciado visível no celular", () => {
  const css = ler("src/styles/investigator-reading-workspace.css").split("@layer nc-interface").at(-1);
  assert.match(css, /\.ir-text :is\(p, li, \.viz-box > span:last-child\)[^{]*\{ text-align: justify !important; text-align-last: left !important;[^}]*hyphens: auto !important/);
  assert.match(ler("src/styles/study-visuals.css"), /container-type: inline-size[\s\S]*@container \(min-width: 46rem\)/);
  assert.match(css, /max-width: 760px[\s\S]*\.tpn-body \{ height: auto !important; overflow: visible !important; \}/);
});

test("questões extras: as 710 aparecem em alguma aula com teoria, completas e com gabarito", () => {
  const vistas = new Set();
  for (const area of areas) for (const aula of aulas(area)) {
    const lista = extraQuestions(aula.id);
    if (lista.length) assert.ok(aula.teoria, aula.id);
    for (const q of lista) {
      vistas.add(q.u);
      assert.ok(q.q.trim() && q.exp.trim() && q.ops.length === 5 && q.ops[q.c], q.u);
      assert.ok(extraKey(q).endsWith(q.u) && extraKey(q).length <= 80, q.u);
    }
  }
  assert.equal(extras.length, 710);
  assert.equal(vistas.size, 710);
  for (const id of ["port_coesao", "port_coloc", "port_figuras", "port_tempos"]) {
    const novas = extraQuestions(id).filter((q) => q.nova);
    assert.equal(novas.length, 10, id);
    for (const q of novas) assert.equal(new Set(q.ops).size, 5, q.u);
  }
  assert.match(ler("src/components/dashboard/ExtraQuestions.tsx"), /q\.nova && [^\n]*Questão inédita/);
});

test("questões extras: vale a primeira resposta e o registro leva o código obrigatório", () => {
  const r = firstAnswers([{ question_key: "k", selected: "B", is_correct: false }, { question_key: "k", selected: "A", is_correct: true }]);
  assert.deepEqual(r.get("k"), { selected: 1, ok: false });
  assert.match(ler("src/components/dashboard/ExtraQuestions.tsx"), /insert\(\{\s*id: crypto\.randomUUID\(\)/);
});

test("acervo carregando: Treinar continua visível e a aula não afirma que faltam questões", () => {
  assert.match(ler("src/components/dashboard/InvestigatorDesk.tsx"), /\(syncing \|\| topic\.questions > 0\) && <Step kind="treinar"/);
  assert.match(ler("src/components/dashboard/LessonSupport.tsx"), /syncing \? "Carregando suas questões…"/);
});

test("janela da videoaula usa o player da Videoteca, com os mesmos botões e a mesma lista de assistidas", () => {
  const player = ler("src/components/media/VideoWatchDialog.tsx");
  assert.match(player, /<LessonPlayer\s+autoStart/);
  for (const parte of ["onPrevious={before", "onNext={after", "onCast={onClose}", "useWatchedVideos()"]) assert.ok(player.includes(parte), parte);
  assert.doesNotMatch(player, /<iframe/);
  assert.match(ler("src/components/media/VideoWorkspace.tsx"), /useWatchedVideos\(\)/);
  assert.match(ler("src/styles/video-player-window.css"), /\.vp \.vp2:is\(:fullscreen, \[data-display="expanded"\]\)/);
});

test("Arquivologia: a prática entra na parte certa e cobre o que as questões cobram", async () => {
  const { ARQ_PRATICA } = await import("../src/data/arquivologiaPratica.ts");
  const { alignArquivologia } = await import("../src/data/arquivologiaInvestigador.ts");
  const topics = Object.keys(ARQ_PRATICA).map((id) => ({ id }));
  const novas = alignArquivologia({ subjects: [{ id: "arquivologia", topics }] }).subjects[0].topics;
  assert.equal(novas.length, 7);
  for (const aula of novas) for (const { parte, html } of ARQ_PRATICA[aula.id]) {
    const trecho = aula.teoria.split(/<h[34]>/).find((t) => t.startsWith(parte));
    assert.ok(trecho?.endsWith(html), `${aula.id}: ${parte}`);
  }
  const texto = novas.map((a) => a.teoria).join(" ");
  for (const termo of ["Ostensivo", "inalienáveis e imprescritíveis", "interesse público e social", "RDC-Arq", "Cadeia de custódia", "Ativa"]) assert.ok(texto.includes(termo), termo);
});

test("assuntos ligados: Arquivologia tem motivo escrito e as demais seguem a ordem", async () => {
  const { relatedTopics } = await import("../src/lib/relatedTopics.ts");
  const { ARQ_ORDEM } = await import("../src/data/arquivologiaCobranca.ts");
  for (const id of ARQ_ORDEM) {
    const r = relatedTopics(id, [...ARQ_ORDEM]);
    assert.equal(r.length, 3, id);
    assert.ok(r.every((x) => x.id !== id && x.why), id);
  }
  assert.deepEqual(relatedTopics("b", ["a", "b", "c"]).map((r) => r.id), ["a", "c"]);
  assert.deepEqual(relatedTopics("x", ["a"]), []);
});

test("versão nova: troca ao mudar de tela, nunca durante treino ou prova", async () => {
  const { canRefreshBetween } = await import("../src/lib/silentUpdate.ts");
  assert.ok(canRefreshBetween("/dashboard", "/dashboard/painel-investigador?d=arquivologia"));
  for (const livre of ["/dashboard/mock-exams", "/dashboard/painel-investigador?d=arquivologia&v=treino", "/dashboard/essays"]) {
    assert.ok(!canRefreshBetween(livre, "/dashboard"), livre);
    assert.ok(!canRefreshBetween("/dashboard", livre), livre);
  }
  assert.ok(!canRefreshBetween("/dashboard", "/auth"));
});

test("Arquivologia: cada tema de questão cai na aula que o ensina", async () => {
  const { arqQuestionTopic: t } = await import("../src/lib/arqQuestionTopic.ts");
  const casos = {
    arq_gest: ["Gestão documental", "Arquivologia: finalidade do protocolo", "Protocolo: funções arquivísticas", "Arquivologia: plano de destinação de documentos", "Métodos de arquivamento", "Arquivologia: plano de classificação de documentos", "03 · Classificação, ordenação e protocolo", "SIGA: finalidade do sistema de gestão de documentos"],
    arq_conc: ["Conceitos fundamentais", "Princípio da organicidade", "Arquivologia: conceito de acervo", "08 · Fundo, série, espécie, tipo e suporte", "Tipologia documental", "Lei 8.159/1991"],
    arq_ciclo: ["Ciclo de vida dos documentos (três idades)", "Arquivologia: atividades do arquivo corrente", "Arquivologia: valores primário e secundário dos documentos", "Transferência e recolhimento"],
    arq_pres: ["Preservação e conservação", "Arquivologia: higienização de documentos", "Degradação de documentos", "Microfilmagem", "Gestão documental — acondicionamento de mídia digital"],
    arq_dig: ["Documentos digitais", "Preservação digital: modelo OAIS", "Metadados e indexação documental", "Sistema informatizado de gestão arquivística: requisitos do plano de classificação"],
    arq_info: ["Gestão da informação arquivística (acesso, sigilo)", "Segurança da informação", "16 · Gestão da informação e sigilo arquivístico"],
    arq_desc: ["NOBRADE: norma de descrição arquivística"],
  };
  for (const [aula, temas] of Object.entries(casos)) for (const tema of temas) assert.equal(t(tema), aula, tema);
  assert.equal(t("Arquivologia: enunciado não extraído (conferir caderno oficial)"), null);
});

test("nota de prova: só aparece quando cita prova ou banca", async () => {
  const { examNote } = await import("../src/lib/lessonSupport.ts");
  for (const vazia of [undefined, "Comum.", "Muito cobrado.", "Sem dados de incidência.", "Guia interativo com laboratório disponível."]) assert.equal(examNote(vazia), "");
  assert.equal(examNote("Guia interativo com laboratório disponível. A IDECAN cobra o texto da lei."), "A IDECAN cobra o texto da lei.");
  assert.equal(examNote("Já caiu em prova: papel do SIGAD."), "Já caiu em prova: papel do SIGAD.");
});

test("roteiro: título numerado na aula perde o número só na tela, sem trocar o código da parte lida", async () => {
  const { splitTheory, shownParts } = await import("../src/lib/theoryParts.ts");
  const corpo = "<p>" + "texto da aula ".repeat(8) + "</p>";
  const partes = splitTheory(`<p>${"abertura ".repeat(10)}</p><h3>1 Produção</h3>${corpo}<h3>2 Protocolo</h3>${corpo}<h3>6 dicas finais</h3>${corpo}`);
  assert.deepEqual(shownParts(partes).map((p) => p.shown), ["Para começar", "1 Produção", "2 Protocolo", "6 dicas finais"], "fora de sequência, o número faz parte do título");
  const seguidas = splitTheory(`<h3>1 Produção</h3>${corpo}<h3>2 Protocolo</h3>${corpo}`);
  const tela = shownParts(seguidas);
  assert.deepEqual(tela.map((p) => p.shown), ["Produção", "Protocolo"]);
  assert.deepEqual(tela.map((p) => p.label), seguidas.map((p) => p.label));
  assert.match(tela[0].html, /<h3>Produção<\/h3>/);
  const [item] = shownParts(splitTheory(`<h3>3.1 Produção</h3>${corpo}`));
  assert.equal(item.shown, "Produção");
  assert.match(item.html, /3\.1 Produção/, "o item do edital continua no título da aula");
  assert.equal(splitTheory(`<h3>6 Tabelas de temporalidade e destinação</h3>${corpo}`)[0].tone, "theory");
});

test("aula completa: uma coluna em etapas e tabela que vira cartão na coluna estreita", async () => {
  const { labelTables } = await import("../src/lib/theoryParts.ts");
  const tabela = '<table class="t"><tr><th>Conceito</th><th>Regra "fixa"</th></tr><tr><td>Proveniência</td><td>Não misturar</td></tr></table>';
  const saida = labelTables(tabela);
  assert.match(saida, /data-cols="2"/);
  assert.match(saida, /<td data-l="Regra &quot;fixa&quot;">Não misturar/);
  assert.equal(saida.replace(/ data-(l|cols)="[^"]*"/g, ""), tabela, "só entram atributos: o texto não muda");
  const mesclada = '<table><tr><th>A</th><th>B</th></tr><tr><td colspan="2">x</td></tr></table>';
  assert.match(labelTables(mesclada), /<td data-l="A e B" colspan="2">x/, "célula que ocupa duas colunas leva os dois nomes");
  const torta = "<table><tr><th>A</th><th>B</th></tr><tr><td>x</td></tr></table>";
  assert.equal(labelTables(torta), torta, "tabela irregular fica como está");
  const css = ler("src/styles/investigator-reading-workspace.css");
  assert.doesNotMatch(css, /\.ir-all \{[^}]*auto-fit/);
});

test("caixas de texto: uma regra única justifica, separa sílabas e vence as regras antigas", () => {
  const css = ler("src/styles/prose-alignment.css");
  assert.match(css, /@layer nc-interface\.prose-alignment \{/);
  assert.match(css, /\.un :is\(p, li\):not\(\.un-about, \.un-card \*, button \*\)/);
  assert.match(css, /text-align: justify !important; text-align-last: left !important;/);
  assert.match(css, /hyphens: auto !important;/);
  assert.match(ler("src/routes/__root.tsx"), /prose-alignment\.css/);
});

test("Sala de estudo: cada assunto ligado existe na lista da Sala e abre uma aula real, na disciplina certa", () => {
  const dono = new Map(conteudo.subjects.flatMap((s) => aulas(s.id).filter((t) => t.teoria).map((t) => [t.id, D_OF[s.id]])));
  const lista = readFileSync(new URL("../src/data/studyTopics.ts", import.meta.url), "utf8");
  for (const topic of Object.keys(TOPIC_LESSONS)) {
    assert.ok(lista.includes(`"${topic}"`), `assunto fora da lista: ${topic}`);
    const link = lessonForTopic(topic);
    assert.equal(link.d, dono.get(link.a), topic);
  }
  assert.ok(topicsFor("Direito Processual Penal").includes("Inquérito policial"));
  assert.deepEqual(lessonForTopic("Inquérito policial"), { d: "nocoes-penal-processual", a: "penal_ip" });
  for (const fora of ["Licitações e contratos", "Conceitos fundamentais", "constructor"]) assert.equal(lessonForTopic(fora), null);
});

test("Constituição: só o que entrou em vigor depois do edital leva o aviso de que não cai", () => {
  const cf = "direito-constitucional-cf";
  const nota = (tipo, n, ano = 2026) => `(${tipo} pela Emenda Constitucional nº ${n}, de ${ano})`;
  assert.equal(postEdital(cf, "art-144", `VII - polícias municipais. ${nota("Incluído", 142)}`), "novo");
  assert.equal(postEdital(cf, "art-144", `III - (revogado); ${nota("Redação dada", 142)}`), "mudou");
  assert.equal(postEdital(cf, "art-100", `§ 5º-A. Ato. ${nota("Incluído", 143)}`), "novo");
  assert.equal(postEdital(cf, "art-144", `VI - polícias penais. ${nota("Redação dada", 104, 2019)}`), undefined);
  // A EC 141 é anterior ao edital: só o inciso XV, com vigência adiada, fica de fora.
  assert.equal(postEdital(cf, "art-7", `XIII - 40 horas; ${nota("Redação dada", 141)}`), undefined);
  assert.equal(postEdital(cf, "art-7", `XV - repouso; ${nota("Redação dada", 141)} (Vigência)`), "mudou");
  assert.equal(postEdital("codigo-penal", "art-1", `I - x ${nota("Incluído", 142)}`), undefined);
  const todo = `Art. 144-B. X: ${nota("Incluído", 142)}\n\nI - y; ${nota("Incluída", 142)}`;
  assert.deepEqual(postEditalSummary(cf, "art-144-b", todo), { count: 2, whole: true, changed: false });
  assert.equal(postEditalSummary(cf, "art-144", `${todo}\n\nIV - polícias civis;`).whole, false);
  assert.equal(postEditalSummary(cf, "art-6", "Art. 6º São direitos sociais"), null);
});
