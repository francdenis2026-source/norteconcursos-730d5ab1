import { Link } from "@tanstack/react-router";
import { BrainCircuit, ExternalLink, FileText, KeyRound, PenLine, Timer } from "lucide-react";
import { TopicLines } from "@/components/exam-board/ExamParts";

const ROOT = "https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos";
const PDF = "https://download.inep.gov.br/enem/provas_e_gabaritos/";
const PAPERS = [
  { title: "ENEM 2025, 1º dia", note: "Linguagens, Humanas e Redação, caderno azul, 5h30", code: "D1_CD1" },
  { title: "ENEM 2025, 2º dia", note: "Natureza e Matemática, caderno amarelo, 5h", code: "D2_CD5" },
];

/** Provas completas do Inep, simulado e treino por disciplina. */
export function EnemExams({ questions, failed, onRetry }: { questions: { subject: string; total: number }[] | null; failed: boolean; onRetry: () => void }) {
  const total = questions?.reduce((n, q) => n + q.total, 0) ?? 0;
  const top = Math.max(1, ...(questions ?? []).map((q) => q.total));
  return (
    <div className="eb-split">
      <article className="eb-open">
        <header className="eb-head">
          <div>
            <h2>Provas e questões</h2>
            <p>{total ? `${total.toLocaleString("pt-BR")} questões do ENEM com correção na hora, e as provas completas do Inep.` : "Provas completas do Inep e treino com correção na hora."}</p>
          </div>
          <span className="lx-acts">
            {total > 0 && <Link to="/dashboard/question-trainer" search={{ contest: "ENEM" }}><BrainCircuit aria-hidden="true" /> Treinar todas</Link>}
            <Link to="/dashboard/mock-exams" search={{ mode: "enem", contest: "ENEM" }} className="lx-go"><Timer aria-hidden="true" /> Montar simulado</Link>
          </span>
        </header>
        <div className="eb-sub"><h3>Provas completas</h3><small>PDF oficial, com todas as figuras</small></div>
        <ul className="en-papers">
          {PAPERS.map((p) => (
            <li key={p.code}>
              <span><b>{p.title}</b><small>{p.note}</small></span>
              <a className="lx-tool" href={`${PDF}2025_PV_impresso_${p.code}.pdf`} target="_blank" rel="noopener noreferrer"><FileText aria-hidden="true" /> Prova</a>
              <a className="lx-tool" href={`${PDF}2025_GB_impresso_${p.code}.pdf`} target="_blank" rel="noopener noreferrer"><KeyRound aria-hidden="true" /> Gabarito</a>
            </li>
          ))}
          <li>
            <span><b>Edições anteriores</b><small>Todos os cadernos e gabaritos no site do Inep</small></span>
            {[2025, 2024, 2023].map((year) => <a key={year} className="lx-tool" href={`${ROOT}/${year}`} target="_blank" rel="noopener noreferrer">{year} <ExternalLink aria-hidden="true" /></a>)}
          </li>
        </ul>
        <div className="eb-sub"><h3>Treinar por disciplina</h3><small>Questões na plataforma</small></div>
        {failed ? (
          <div className="lx-none"><h2>As questões não carregaram</h2><p>Verifique a conexão e tente de novo.</p><button type="button" className="lx-go" onClick={onRetry}>Tentar de novo</button></div>
        ) : !questions ? (
          <div className="lx-wait" role="status" aria-label="Carregando as questões">{Array.from({ length: 5 }, (_, i) => <i key={i} />)}</div>
        ) : (
          <TopicLines
            empty="As questões do ENEM ainda estão sendo cadastradas. Enquanto isso, use as provas completas acima."
            lines={questions.map((q) => ({
              key: q.subject,
              name: q.subject,
              bar: q.total / top,
              value: String(q.total),
              note: q.total === 1 ? "questão disponível" : "questões disponíveis",
              actions: <Link to="/dashboard/question-trainer" search={{ contest: "ENEM", subject: q.subject }} title={`Treinar ${q.subject}`} aria-label={`Treinar ${q.subject}`}><BrainCircuit aria-hidden="true" /></Link>,
            }))}
          />
        )}
        <aside className="lx-scene" aria-label="Próximo passo"><div><p>A redação vale até 1000 pontos e cai no primeiro dia. Escreva uma antes de simular.</p><Link to="/dashboard/essays"><PenLine aria-hidden="true" /> Treinar a redação</Link></div></aside>
      </article>
      <aside className="eb-side" aria-label="Como simular em casa">
        <h3>Como simular em casa</h3>
        <ol>
          <li><b>Separe o tempo de cada dia</b><p>5h30 no primeiro, com a redação, e 5h no segundo.</p></li>
          <li><b>Responda sem consultar nada</b><p>Abra o gabarito só no fim e desconsidere os itens anulados.</p></li>
          <li><b>Reveja cada erro</b><p>Volte ao assunto em Disciplinas e refaça a questão no Treinador.</p></li>
        </ol>
        <h3>Sobre a nota</h3>
        <p>O total de acertos não é a nota do ENEM. O Inep usa a TRI, que considera a dificuldade de cada questão.</p>
      </aside>
    </div>
  );
}
