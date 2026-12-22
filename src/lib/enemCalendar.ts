import { platformDate } from "@/lib/platformClock";

/** Datas oficiais da edição de 2026 (Inep, conferidas em 14/10/2026) e o lembrete para o calendário do aluno. */

export const ENEM_SCHEDULE_URL =
  "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/orientacoes/cronograma";

export const ENEM_DAYS = [
  { date: "2026-11-08", end: "20261109", short: "8/11/2026", title: "1º dia", subjects: "Linguagens, Ciências Humanas e Redação", time: "5h30" },
  { date: "2026-11-15", end: "20261116", short: "15/11/2026", title: "2º dia", subjects: "Ciências da Natureza e Matemática", time: "5h" },
];

function todayKey() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Rio_Branco", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(platformDate());
  return ["year", "month", "day"].map((part) => parts.find((p) => p.type === part)!.value).join("-");
}

/** Dias que faltam para cada prova; negativo quando já passou. */
export const enemDaysLeft = (today = todayKey()) => ENEM_DAYS.map((d) => Math.round((Date.parse(d.date) - Date.parse(today)) / 86_400_000));

export function enemCalendarFile() {
  const foldLine = (line: string) => {
    let result = "";
    let width = 0;
    for (const character of line) {
      const size = new TextEncoder().encode(character).length;
      if (width + size > 75) {
        result += "\r\n ";
        width = 1;
      }
      result += character;
      width += size;
    }
    return result;
  };
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Norte Concursos//ENEM//PT-BR", "CALSCALE:GREGORIAN",
    ...ENEM_DAYS.flatMap((exam, index) => [
      "BEGIN:VEVENT",
      `UID:enem-2026-day-${index + 1}@norteconcursos.xyz`,
      "DTSTAMP:20261014T000000Z",
      `DTSTART;VALUE=DATE:${exam.date.replaceAll("-", "")}`,
      `DTEND;VALUE=DATE:${exam.end}`,
      `SUMMARY:ENEM 2026, ${exam.title}`.replace(",", "\\,"),
      `DESCRIPTION:${exam.subjects.replaceAll(",", "\\,")}. Confira horário e local na Página do Participante.`,
      `URL:${ENEM_SCHEDULE_URL}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-P1D", "DESCRIPTION:Prova do ENEM amanhã", "END:VALARM", "END:VEVENT",
    ]),
    "END:VCALENDAR", "",
  ].map(foldLine).join("\r\n");
}

export function saveEnemDates() {
  const url = URL.createObjectURL(new Blob([enemCalendarFile()], { type: "text/calendar;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "enem-2026.ics";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
