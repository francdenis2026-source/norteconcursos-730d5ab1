const DAY_MS = 86_400_000;
const LETTERS = ["D", "S", "T", "Q", "Q", "S", "S"] as const;
const NAMES = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"] as const;

export type StreakDay = { key: string; letter: string; name: string; done: boolean; today: boolean };

/** Os 7 dias que terminam em `today` (AAAA-MM-DD, dia do Acre), marcando os que fazem parte da sequência. */
export function streakWeek(today: string, streak: number, lastDay = ""): StreakDay[] {
  const end = Date.parse(`${today}T00:00:00Z`);
  const last = Date.parse(`${lastDay || today}T00:00:00Z`);
  return Array.from({ length: 7 }, (_, i) => {
    const ms = end - (6 - i) * DAY_MS;
    const day = new Date(ms);
    const weekday = day.getUTCDay();
    return {
      key: day.toISOString().slice(0, 10),
      letter: LETTERS[weekday]!,
      name: NAMES[weekday]!,
      done: ms <= last && ms > last - streak * DAY_MS,
      today: i === 6,
    };
  });
}

/** "FEIJÓ DA SILVA" → "Feijó": os nomes são gravados em maiúsculas. */
export function friendlyFirstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return first.charAt(0).toLocaleUpperCase("pt-BR") + first.slice(1).toLocaleLowerCase("pt-BR");
}
