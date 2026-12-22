import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenText, Check } from "lucide-react";
import type { BlockTopic } from "@/components/dashboard/MaterialBlocks";
import type { ChargeLevel, TopicCharge } from "@/lib/materialFocus";
import { topicTitle } from "@/lib/topicOrder";

export type ChargedTopic = BlockTopic & { charge?: TopicCharge | undefined };

const times = (c: TopicCharge) => `${c.exams} de ${c.pool} provas`;
export const chargeText = (c: TopicCharge) =>
  c.level ? `Caiu em ${times(c)}, ${c.questions} ${c.questions === 1 ? "questão" : "questões"}` : c.priority ? "Prioridade para este edital, sem cobrança identificada nas provas" : "Sem cobrança identificada nas provas analisadas";

/** Três barras: quanto mais cheias, mais provas cobraram o assunto. */
export function ChargeMeter({ level }: { level: ChargeLevel }) {
  return <span className="mb-meter" data-level={level} aria-hidden="true"><i /><i /><i /></span>;
}

const GROUPS: { id: string; title: string; hint: string; level: ChargeLevel; has: (c: TopicCharge) => boolean }[] = [
  { id: "3", title: "Mais cobrados", hint: "em metade ou mais das provas", level: 3, has: (c) => c.level === 3 },
  { id: "2", title: "Cobrados com frequência", hint: "de um quarto a metade das provas", level: 2, has: (c) => c.level === 2 },
  { id: "1", title: "Cobrados às vezes", hint: "em menos de um quarto das provas", level: 1, has: (c) => c.level === 1 },
  { id: "p", title: "Prioridade do edital", hint: "em destaque no plano para o cargo, sem cobrança identificada nas provas", level: 0, has: (c) => !c.level && c.priority },
  { id: "0", title: "Demais assuntos", hint: "sem cobrança identificada nas provas analisadas", level: 0, has: (c) => !c.level && !c.priority },
];

/** Assuntos na mesma sequência em que aparecem agrupados na tela. */
export const byCharge = (topics: ChargedTopic[]) =>
  GROUPS.flatMap((group) =>
    topics
      .filter((t) => t.charge && group.has(t.charge))
      .sort((a, b) => b.charge!.exams - a.charge!.exams || b.charge!.questions - a.charge!.questions),
  );

export function TopicList({ topics, read, discipline, grouped, empty }: { topics: ChargedTopic[]; read: Set<string>; discipline: string; grouped: boolean; empty: string }) {
  const row = (topic: ChargedTopic, index: number) => {
    const done = topic.slugs.filter((x) => read.has(x)).length;
    const charge = topic.charge;
    const inner = (
      <>
        {done && done === topic.slugs.length ? <Check aria-label="Lido" /> : grouped ? <BookOpenText aria-hidden="true" /> : <b className="mb-step" aria-hidden="true">{index + 1}</b>}
        <span>{topicTitle(topic.label)}</span>
        {charge ? (
          <small className="mb-charge">
            <span className="sr-only">{chargeText(charge)}</span>
            {charge.level > 0 ? <><span aria-hidden="true">{charge.exams} de {charge.pool}</span><ChargeMeter level={charge.level} /></> : <ArrowRight aria-hidden="true" />}
          </small>
        ) : topic.count > 1 ? <small>{done ? `${done} de ${topic.count}` : `${topic.count} materiais`}</small> : <ArrowRight aria-hidden="true" />}
      </>
    );
    const title = [charge && chargeText(charge), topic.count > 1 && `${done} de ${topic.count} materiais lidos`].filter(Boolean).join(". ") || undefined;
    return (
      <li key={topic.label}>
        {topic.estudo ? (
          <Link to="/dashboard/estudo-pc-acre" search={{ area: topic.estudo.area, topic: topic.estudo.topic }} title={title}>{inner}</Link>
        ) : topic.slug ? (
          <Link to="/dashboard/library/$slug" params={{ slug: topic.slug }} title={title}>{inner}</Link>
        ) : (
          <Link to="/dashboard/library" search={{ collection: "subjects", discipline, q: topic.label }} title={title}>{inner}</Link>
        )}
      </li>
    );
  };
  if (!topics.length) return <ol className="lx-index lx-topics"><li className="lx-empty">{empty}</li></ol>;
  if (!grouped) return <ol className="lx-index lx-topics">{topics.map(row)}</ol>;
  return (
    <div className="mb-groups">
      {GROUPS.map((group) => {
        const list = topics.filter((t) => t.charge && group.has(t.charge));
        return list.length ? (
          <section key={group.id} aria-label={group.title}>
            <h3>{group.level > 0 && <ChargeMeter level={group.level} />} {group.title} <small>{group.hint}</small></h3>
            <ol className="lx-index lx-topics">{list.map(row)}</ol>
          </section>
        ) : null;
      })}
    </div>
  );
}
