import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, Check, ChevronDown, ExternalLink, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { basisHref, formatDate, isPlaceholderExplanation, type Question } from "@/lib/questionFormat";
import "@/styles/answer-review.css";

/** Notas que só avisam que o comentário ainda não existe não são apresentadas como comentário. */
const PENDING = /coment[áa]rio(?: \S+)? em prepara[çc][ãa]o/i;

export interface ReviewOption {
  /** Letra da alternativa, ou C/E nos itens de certo ou errado. */
  mark: string;
  label: string;
  text?: string | undefined;
}

type Target = { slug: string; art: string; par?: string | undefined } | null;

/** Moldura comum das janelas do treino: título e ações fixos, conteúdo com rolagem própria. */
export function ReviewDialog({
  open,
  tone,
  title,
  description,
  onClose,
  footer,
  children,
}: {
  open: boolean;
  tone: "ok" | "err" | "help";
  title: string;
  description: ReactNode;
  onClose: () => void;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="ar" data-result={tone}>
        <header className="ar-head">
          <span className="ar-mark" aria-hidden="true">
            {tone === "ok" ? <Check /> : tone === "err" ? <X /> : <BookOpenCheck />}
          </span>
          <div>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </div>
        </header>
        <div className="ar-body">{children}</div>
        <footer className="ar-foot">{footer}</footer>
      </DialogContent>
    </Dialog>
  );
}

export function AnswerReview({
  question,
  correct,
  chosen,
  official,
  comment,
  example,
  targetOf,
  onStudy,
  materials,
}: {
  question: Question;
  correct: boolean;
  chosen: ReviewOption | null;
  official: ReviewOption;
  comment: string;
  example: string;
  targetOf: (basis: { url?: string; artigo?: string }) => Target;
  onStudy: () => void;
  /** No modo de estudo, os materiais entram no lugar do atalho. */
  materials?: ReactNode;
}) {
  const pending = !comment || isPlaceholderExplanation(comment) || PENDING.test(comment);
  const row = (kind: "ok" | "err", caption: string, option: ReviewOption) => (
    <div data-kind={kind}>
      <dt>{caption}</dt>
      <dd>
        <b>{option.mark}</b>
        <span>{option.text || option.label}</span>
      </dd>
    </div>
  );
  return (
    <>
      <dl className="ar-answers">
        {!correct && chosen && row("err", "Sua resposta", chosen)}
        {row("ok", correct ? "Sua resposta, conforme o gabarito" : "Gabarito", official)}
      </dl>
      {materials ? null : pending ? (
        <p className="ar-pending">O comentário desta questão está em elaboração. Enquanto isso, revise o assunto pelos materiais abaixo.</p>
      ) : (
        <section className="ar-text">
          <h3>Comentário</h3>
          <p>{comment}</p>
        </section>
      )}
      {!materials && example && (
        <section className="ar-text ar-example">
          <h3>Exemplo prático</h3>
          <p>{example}</p>
        </section>
      )}
      {question.legalBasis.length > 0 && (
        <details className="ar-basis">
          <summary>
            Fundamentação legal <small>{question.legalBasis.length}</small> <ChevronDown aria-hidden="true" />
          </summary>
          <ul>
            {question.legalBasis.map((basis, i) => {
              const target = targetOf(basis);
              return (
                <li key={i}>
                  <b>
                    {basis.title || basis.lei || "Fonte oficial"}
                    {basis.artigo ? `, ${basis.artigo}` : ""}
                  </b>
                  {target && (
                    <Link
                      to="/dashboard/legal-course/$slug"
                      params={{ slug: target.slug }}
                      search={{ art: target.art, ...(target.par ? { par: target.par } : {}) }}
                    >
                      Estudar na biblioteca
                    </Link>
                  )}
                  {basis.url && (
                    <a href={basisHref(basis)} target="_blank" rel="noopener noreferrer">
                      Fonte oficial <ExternalLink aria-hidden="true" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          {question.checkedAt && <p>Vigência conferida na fonte oficial em {formatDate(question.checkedAt)}.</p>}
        </details>
      )}
      {materials ?? (
        <button type="button" className="ar-study" onClick={onStudy}>
          <BookOpenCheck aria-hidden="true" />
          <span>
            <b>Revisar este assunto</b>
            <small>Materiais e flashcards de {question.subtopic || question.subject}</small>
          </span>
          <ArrowRight aria-hidden="true" />
        </button>
      )}
    </>
  );
}
