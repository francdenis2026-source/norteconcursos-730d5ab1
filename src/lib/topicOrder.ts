/** Ordem didática dos assuntos: conceitos, depois a numeração do material, o restante e, por fim, simulados. */

const NUMBER = /^(\d{1,2})(?:\.(\d{1,2}))?\.?\s+(?=[A-ZÀ-Ú])/;
const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Título sem o número de capítulo, que perde o sentido quando a lista muda de ordem. */
export const topicTitle = (label: string) => label.replace(NUMBER, "");

function step(label: string): number {
  const name = plain(label);
  if (/simulado|revisao geral|questoes comentadas|prova comentada/.test(name)) return 9000;
  const number = NUMBER.exec(label);
  if (number) return 1000 + Number(number[1]) * 20 + Number(number[2] ?? 0);
  return /^(conceito|nocoes|introducao|fundamento|principios|estrutura conceitual)/.test(name) ? 0 : 5000;
}

export const studyOrder = <T extends { label: string }>(topics: T[]): T[] =>
  topics.map((topic) => ({ topic, at: step(topic.label) })).sort((a, b) => a.at - b.at).map(({ topic }) => topic);
