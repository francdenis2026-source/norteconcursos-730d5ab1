import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import "@/styles/subject-picker.css";

/** Seletor único de disciplina e assunto da Sala de estudo (usado também pelo cronômetro e pelos atalhos). */
export function StudySubjectPicker({
  subjects,
  suggested,
  subject,
  topic,
  topics,
  onChange,
}: {
  subjects: string[];
  suggested: string;
  subject: string;
  topic: string;
  topics: string[];
  onChange: (next: { subject: string; topic: string }) => void;
}) {
  return (
    <section aria-label="O que você vai estudar" className="nsp grid gap-3 md:grid-cols-[1fr_1.4fr] md:items-end">
      <div className="nsp__field">
        <span className="nsp__label" id="nsp-subject">Disciplina</span>
        <Select {...(subject ? { value: subject } : {})} onValueChange={(v) => onChange({ subject: v, topic: "" })}>
          <SelectTrigger className="nsp__trigger" aria-labelledby="nsp-subject">
            <SelectValue placeholder="Escolha a disciplina" />
          </SelectTrigger>
          <SelectContent className="nsp__menu" position="popper" sideOffset={6}>
            {subjects.map((name) => (
              <SelectItem key={name} value={name} className="nsp__item">
                {name}
                {name === suggested && <span className="nsp__tag">prioridade</span>}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="nsp__field">
        <span className="nsp__label" id="nsp-topic">Assunto</span>
        <Select {...(topic ? { value: topic } : {})} onValueChange={(v) => onChange({ subject, topic: v })}>
          <SelectTrigger className="nsp__trigger" aria-labelledby="nsp-topic">
            <SelectValue placeholder="Escolha o assunto" />
          </SelectTrigger>
          <SelectContent className="nsp__menu" position="popper" sideOffset={6}>
            {topics.map((name) => (
              <SelectItem key={name} value={name} className="nsp__item">
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </section>
  );
}
