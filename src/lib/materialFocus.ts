import { pcAcVerticalCargos, type PcAcVerticalCargoId } from "@/data/pcAcreVerticalizado";
import { subjectFamily } from "./examFocus";
import { exams2026, topicCounts2026 } from "./exams2026";
import { pcAcDisciplinePoints } from "./pcAcreExamWeights";
import { studyPriorityFor } from "./studyPriority";
import { isPoliceExam, topicStems, type IdecanGroup } from "./topicIncidence";

/**
 * Assuntos mais cobrados para o edital e o cargo que o aluno ativou.
 * Base: provas da IDECAN cadastradas e provas de Polícia Civil de 2026 do mesmo grupo de cargo.
 * É contagem do que já caiu; não é previsão.
 */

/** 3 = em metade ou mais das provas; 2 = de um quarto à metade; 1 = menos que isso; 0 = sem registro. */
export type ChargeLevel = 0 | 1 | 2 | 3;

export interface TopicCharge {
  level: ChargeLevel;
  exams: number;
  pool: number;
  questions: number;
  /** Destaque da matriz de estudo da plataforma para este edital. */
  priority: boolean;
}

export interface MaterialFocus {
  cargo: string;
  exams: number;
  /** Parte da prova da PC-AC que cabe a cada disciplina do edital (0..1). */
  weights: Map<string, number>;
  rank: (discipline: string, topics: string[]) => TopicCharge[];
}

const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const examId = (g: IdecanGroup) => `${plain(g.contest)}|${plain(g.career)}|${g.year}`;

/** "Direito Penal e Processual Penal" reúne duas disciplinas das provas. */
function families(discipline: string): Set<string> {
  const name = plain(discipline);
  const out = new Set([subjectFamily(discipline)]);
  if (/penal/.test(name) && /process/.test(name)) ["penal", "processual"].forEach((f) => out.add(f));
  if (/seguranca da informacao/.test(name)) out.add("informatica");
  return out;
}

/** Palavras que dizem do que o assunto trata, sem plural e sem as que só repetem a disciplina. */
const COMMON = ["fundam", "outro", "crimes", "contra", "lei"];
const single = (stem: string) => (stem === "crimes" ? stem : stem.replace(/s$/, ""));
function keywords(text: string, discipline: string): string[] {
  // Só o primeiro nome da disciplina é repetição: em "TI e Segurança da Informação", segurança é assunto.
  const own = new Set([...topicStems(discipline.split(/ e |,/)[0]!).map(single), ...COMMON]);
  return [...new Set(topicStems(text).map(single))].filter((stem) => !own.has(stem));
}

const FIT = 0.33;
/** Assuntos do material que correspondem ao assunto cobrado; o que sobrar do texto pode apontar para um segundo. */
function matches(asked: string[], words: string[][]): number[] {
  const out: number[] = [];
  let rest = asked;
  for (let round = 0; round < 2 && rest.length; round++) {
    let best = 0;
    let picked: number[] = [];
    words.forEach((list, i) => {
      const shared = rest.filter((stem) => list.includes(stem)).length;
      if (!shared || out.includes(i)) return;
      // Na segunda volta, uma palavra solta só basta se for boa parte do assunto do material.
      if (shared / list.length < FIT && (shared / rest.length < FIT || (round > 0 && shared < 2))) return;
      const score = (2 * shared) / (rest.length + list.length);
      if (score > best) [best, picked] = [score, [i]];
      else if (score === best) picked.push(i);
    });
    if (!picked.length) break;
    out.push(...picked);
    rest = rest.filter((stem) => !picked.some((i) => words[i]!.includes(stem)));
  }
  return out;
}

export function buildMaterialFocus(cargoId: PcAcVerticalCargoId, history: IdecanGroup[]): MaterialFocus {
  const cargo = pcAcVerticalCargos.find((c) => c.id === cargoId)!;
  const chief = cargoId === "delegado";
  const own = history.filter((g) => g.n > 0 && /delegad/.test(plain(g.career)) === chief);
  // As provas da IDECAN de 2026 podem estar nas duas fontes: vale a do banco.
  const seen = new Set(own.filter((g) => g.year === 2026).map((g) => plain(g.contest)).filter((c) => /santa catarina|\bsc\b/.test(c)));
  const groups = [...own, ...topicCounts2026(chief ? "D" : "A").filter((g) => !(seen.size && / SC\b/.test(g.contest)))];

  const lastYear = Math.max(0, ...groups.map((g) => g.year));
  const weightOf = (g: IdecanGroup) => Math.pow(0.5, (lastYear - g.year) / 3) * (isPoliceExam(g.contest, g.career) ? 1 : 0.5);

  const points = pcAcDisciplinePoints(cargo);
  const total = points.reduce((sum, p) => sum + p.points, 0) || 1;

  return {
    cargo: cargo.label,
    exams: new Set(groups.map(examId)).size,
    weights: new Map(points.map((p) => [p.id, p.points / total])),
    rank(discipline, topics) {
      const wanted = families(discipline);
      const pool = new Map<string, number>();
      const found = topics.map(() => ({ exams: new Set<string>(), questions: 0 }));
      const words = topics.map((topic) => keywords(topic, discipline));
      for (const g of groups) {
        if (!wanted.has(subjectFamily(g.subject))) continue;
        pool.set(examId(g), weightOf(g));
        if (!g.topic) continue;
        for (const i of matches(keywords(g.topic, discipline), words)) {
          found[i]!.exams.add(examId(g));
          found[i]!.questions += g.n;
        }
      }
      const all = [...pool.values()].reduce((sum, w) => sum + w, 0);
      return topics.map((topic, i) => {
        const hit = found[i]!;
        const share = all ? [...hit.exams].reduce((sum, id) => sum + (pool.get(id) ?? 0), 0) / all : 0;
        const priority = cargoId === "investigador" ? studyPriorityFor("Polícia Civil do Acre", discipline, topic) : null;
        // Com menos de duas provas da disciplina não há base para comparar assuntos.
        const level: ChargeLevel = pool.size < 2 || !hit.exams.size ? 0 : share >= 0.5 ? 3 : share >= 0.25 ? 2 : 1;
        return { level, exams: hit.exams.size, pool: pool.size, questions: hit.questions, priority: !!priority && priority.level !== "media" };
      });
    },
  };
}
