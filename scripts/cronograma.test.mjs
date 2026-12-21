import test from "node:test";
import { selfCheckReserva, selfCheck, disciplineNamesCheck, canonicalDiscipline, isGenericDiscipline } from "../src/lib/cronograma.ts";

test("cronograma: semana soma o tempo semanal e respeita pesos", () => {
  selfCheck();
});

test("cronograma: nomes de disciplinas padronizados", () => {
  disciplineNamesCheck(["Informática"]);
  if (canonicalDiscipline("Língua Portuguesa") !== "Língua Portuguesa") throw new Error("português mudou");
  if (!isGenericDiscipline("Conhecimentos Específicos")) throw new Error("genérica");
});

test("cronograma: painel do dia divide blocos em etapas sem perder minutos", async () => {
  const { selfCheckDia } = await import("../src/lib/cronogramaDia.ts");
  selfCheckDia();
});

test("cronograma: teoria liga o conteúdo ao material certo", async () => {
  const { selfCheckTeoria } = await import("../src/lib/cronogramaTeoria.ts");
  selfCheckTeoria();
});

test("widget flutuante: localiza o bloco atual sem embaralhar a virada da meia-noite", async () => {
  const { default: assert } = await import("node:assert/strict");
  const { buildTodayTimeline, locateNow } = await import("../src/lib/floatingSchedule.ts");
  const mk = (start, end, nome) => ({
    discId: "d", nome, topic: "t", topicId: "d.0", minutes: 0, first: false,
    start, end, rawStart: Number(start.slice(0, 2)) * 60 + Number(start.slice(3)),
    rawEnd: Number(end.slice(0, 2)) * 60 + Number(end.slice(3)) + (end < start ? 1440 : 0),
  });
  // Plantão de ontem 22:30–00:50 (vira a noite) + estudo de hoje às 09:00–10:00.
  const yesterday = [mk("22:30", "00:50", "Plantão")];
  const today = [mk("09:00", "10:00", "Matemática")];
  const timeline = buildTodayTimeline(today, yesterday);
  assert.equal(locateNow(timeline, 0).state, "estudando"); // 00:00, ainda dentro do plantão de ontem
  assert.equal(locateNow(timeline, 5).state, "estudando"); // 00:05, ainda dentro
  const afterPlantao = locateNow(timeline, 60); // 01:00, já acabou: intervalo até o próximo bloco
  assert.equal(afterPlantao.state, "intervalo");
  assert.equal(afterPlantao.next.nome, "Matemática");
  const studying = locateNow(timeline, 9 * 60 + 30); // 09:30
  assert.equal(studying.state, "estudando");
  assert.equal(studying.remainingMin, 30);
  assert.equal(locateNow(timeline, 23 * 60).state, "concluido"); // 23:00, dia encerrado
  assert.equal(locateNow([], 0).state, "vazio");
  // Sem plantão de ontem: antes do primeiro bloco do dia não há nada cobrindo o horário.
  const noCarry = buildTodayTimeline([mk("19:00", "20:00", "Português")], []);
  const early = locateNow(noCarry, 8 * 60);
  assert.equal(early.state, "antes");
  assert.equal(early.next.nome, "Português");
});

test("widget flutuante PC-AC: localiza a atividade atual sem embaralhar a virada da meia-noite", async () => {
  const { default: assert } = await import("node:assert/strict");
  const { buildPcAcTodayTimeline, locatePcAcNow } = await import("../src/lib/floatingPcAcSchedule.ts");
  const mk = (type, start, end, subject) => ({ type, subject, topic: "t", detail: "d", start, end, minutes: 0 });
  // Plantão (compromisso) de ontem 22:30–00:50 (vira a noite) + teoria de hoje às 09:00–10:00.
  const yesterday = [mk("compromisso", "22:30", "00:50", "Plantão")];
  const today = [mk("teoria", "09:00", "10:00", "Direito Penal")];
  const timeline = buildPcAcTodayTimeline(today, yesterday);
  assert.equal(locatePcAcNow(timeline, 0).state, "pausa"); // 00:00, ainda dentro do plantão (não é estudo)
  assert.equal(locatePcAcNow(timeline, 5).state, "pausa"); // 00:05, ainda dentro
  const afterPlantao = locatePcAcNow(timeline, 60); // 01:00, já acabou: antes do próximo bloco de estudo
  assert.equal(afterPlantao.state, "antes");
  assert.equal(afterPlantao.next.activity.subject, "Direito Penal");
  const studying = locatePcAcNow(timeline, 9 * 60 + 30); // 09:30
  assert.equal(studying.state, "estudando");
  assert.equal(studying.remainingMin, 30);
  assert.equal(locatePcAcNow(timeline, 23 * 60).state, "concluido"); // 23:00, dia encerrado
  assert.equal(locatePcAcNow([], 0).state, "vazio");
  // Sem plantão de ontem: antes do primeiro bloco do dia não há nada cobrindo o horário.
  const noCarry = buildPcAcTodayTimeline([mk("questoes", "19:00", "20:00", "Português")], []);
  const early = locatePcAcNow(noCarry, 8 * 60);
  assert.equal(early.state, "antes");
  assert.equal(early.next.activity.subject, "Português");
});

test("widget flutuante Plano PC-AC: monta os dias certos e localiza o bloco de agora", async () => {
  const { default: assert } = await import("node:assert/strict");
  const {
    montarPlanoDias,
    indiceDoDia,
    buildPlanoTimeline,
    locatePlanoNow,
    PLANO_INICIO_PADRAO,
    PLANO_HORARIO_PADRAO,
  } = await import("../src/lib/floatingPlanoEstudoPcAc.ts");
  const dias = montarPlanoDias(PLANO_INICIO_PADRAO, PLANO_HORARIO_PADRAO);
  assert.ok(dias.length > 0);
  // O primeiro dia do plano começa num bloco de estudo às 08:00.
  assert.equal(indiceDoDia(PLANO_INICIO_PADRAO, PLANO_INICIO_PADRAO), 0);
  const diaHoje = dias[0];
  const timeline = buildPlanoTimeline(diaHoje, null);
  assert.equal(locatePlanoNow(timeline, 7 * 60).state, "antes"); // antes das 08:00
  const estudando = locatePlanoNow(timeline, 8 * 60 + 30); // 08:30, dentro do 1º bloco
  assert.equal(estudando.state, "estudando");
  assert.equal(estudando.current.bloco.c, true);
  assert.equal(locatePlanoNow(timeline, 23 * 60).state, "concluido"); // 23:00, dia encerrado
  assert.equal(locatePlanoNow([], 0).state, "vazio");
  // Pausa (bloco sem duração "HH:MM–HH:MM", só "HH:MM"): minutosDoBloco dá 60min por padrão.
  const pausaBloco = diaHoje.s.find((b) => !b.c);
  assert.ok(pausaBloco);
});

test("edital: aulas relacionadas exigem assunto e disciplina compatíveis", async () => {
  const { default: assert } = await import("node:assert/strict");
  const { editalLessonLinks } = await import("../src/lib/editalStudy.ts");
  const tracks = [
    { slug: "portugues", title: "Português", discipline: "Língua Portuguesa", lessons: [
      { id: "crase", title: "Emprego da crase", edital: "Emprego da crase" },
      { id: "verbos", title: "Conjugação verbal", edital: "Conjugação verbal" },
    ] },
    { slug: "outra", title: "Outra disciplina", discipline: "Informática", lessons: [
      { id: "crase", title: "Emprego da crase", edital: "Emprego da crase" },
    ] },
  ];
  const result = editalLessonLinks("Língua Portuguesa", "Emprego da crase", tracks);
  assert.deepEqual(result.lessons.map(l => [l.track, l.lesson]), [["portugues", "crase"]]);
  assert.deepEqual(result.tracks.map(t => t.slug), ["portugues"]);
  assert.equal(editalLessonLinks("Língua Portuguesa", "Figuras de linguagem", tracks).lessons.length, 0);
});

test("cronograma: simulado e redação saem das horas semanais", () => { selfCheckReserva(); });

test("PC-AC: os pontos por disciplina somam o total de cada prova e cada cargo tem disciplina pontuada", async () => {
  const { pcAcDisciplinePoints } = await import("../src/lib/pcAcreExamWeights.ts");
  const { pcAcVerticalCargos } = await import("../src/data/pcAcreVerticalizado.ts");
  for (const cargo of pcAcVerticalCargos) {
    const rows = pcAcDisciplinePoints(cargo);
    const total = rows.reduce((s, r) => s + r.points, 0);
    const want = cargo.exam?.objectivePoints;
    if (!want) continue;
    if (Math.abs(total - want) > 0.01) throw new Error(`${cargo.id}: pontos ${total} != ${want}`);
    if (rows.some((r) => !(r.points > 0))) throw new Error(`${cargo.id}: disciplina sem pontos`);
  }
});

test("PC-AC: modelos com prova discursiva são identificados pelo método", async () => {
  const { MODELOS_CRONOGRAMA } = await import("../src/data/cronogramaModelos.ts");
  const pc = MODELOS_CRONOGRAMA.filter((m) => m.id.startsWith("pcac-2026-"));
  if (!pc.length) throw new Error("sem modelos PC-AC");
  if (pc.some((m) => !/discursiva/i.test(m.metodo))) throw new Error("modelo PC-AC sem discursiva no método");
});
