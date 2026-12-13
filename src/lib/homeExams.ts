import { PCPI_EXAM, pcpiTrainerSearch } from "./pcpiExam";
import { PCPR_EXAM, PCPR_TRAINER_SEARCH } from "./pcprExam";
import { PCSC_EXAM, PCSC_TRAINER_SEARCH } from "./pcscExam";

export const homeExams = [
  {
    id: "PC-SC",
    name: "Polícia Civil de Santa Catarina",
    board: PCSC_EXAM.board,
    year: PCSC_EXAM.year,
    image: "/media/hero/pcsc-capa.webp",
    papers: [PCSC_TRAINER_SEARCH],
  },
  {
    id: "PC-PR",
    name: PCPR_EXAM.contest,
    board: PCPR_EXAM.board,
    year: PCPR_EXAM.year,
    image: "/media/hero/pcpr-capa.webp",
    papers: PCPR_EXAM.roles.map((career) => ({ ...PCPR_TRAINER_SEARCH, career })),
  },
  {
    id: "PC-PI",
    name: PCPI_EXAM.contest,
    board: PCPI_EXAM.board,
    year: PCPI_EXAM.year,
    image: "/media/hero/pcpi-capa.webp",
    papers: PCPI_EXAM.roles.map(pcpiTrainerSearch),
  },
];

// Only known papers can be restored after sign-in. Never store a destination URL.
export function findHomePaper(key: string) {
  for (const exam of homeExams) {
    for (const paper of exam.papers) {
      if (key === exam.id + "/" + paper.career) return paper;
    }
  }
  return null;
}
