import { Check, X } from "lucide-react";
import type { PreviousAnswer } from "@/lib/answerHistory";
import "@/styles/answered-tag.css";

const when = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" });
};

/** Selo discreto de "questão já respondida", com resultado e data da primeira tentativa (a única que vale). */
export function AnsweredTag({ past }: { past: PreviousAnswer | undefined }) {
  if (!past) return null;
  const date = when(past.at);
  return (
    <span className="ans-tag" data-ok={past.isCorrect} title={`Já respondida${date ? ` em ${date}` : ""}: ${past.isCorrect ? "acertou" : "errou"} (marcou ${past.selected}). Só a primeira tentativa conta.`}>
      {past.isCorrect ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
      Respondida{date ? ` · ${date}` : ""}
    </span>
  );
}
