import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpenCheck,
  BrainCircuit,
  NotebookPen,
  ShieldCheck,
  Target,
} from "lucide-react";
import "@/styles/idecan-intelligence-call.css";

/**
 * Área única Inteligência IDECAN no painel do aluno (PC-AC • Investigador).
 * Reúne os destinos que já existiam espalhados: edital, tendências da banca,
 * provas policiais, simulado estratégico, revisão de erros e desempenho.
 */
export function IdecanIntelligenceCall() {
  return (
    <section className="iic" aria-labelledby="iic-title">
      <header className="iic-head">
        <span className="iic-mark" aria-hidden="true">
          <BrainCircuit />
        </span>
        <div>
          <h2 id="iic-title">Inteligência IDECAN</h2>
          <p className="iic-sub">PC-AC • Investigador</p>
        </div>
        <p className="iic-lead">
          Estude pelo edital. Conheça a banca. Priorize o que realmente importa.
        </p>
      </header>
      <nav className="iic-grid" aria-label="Área Inteligência IDECAN">
        <Link to="/dashboard/painel-investigador" search={{ d: undefined }} className="iic-item">
          <BookOpenCheck aria-hidden="true" />
          <span>
            <strong>Estudar pelo edital</strong>
            <small>Tópicos, questões e progresso</small>
          </span>
        </Link>
        <Link to="/dashboard/inteligencia-idecan" className="iic-item">
          <BrainCircuit aria-hidden="true" />
          <span>
            <strong>Tendências IDECAN</strong>
            <small>O que a banca mais cobra</small>
          </span>
        </Link>
        <Link to="/dashboard/cruzamento-provas-pc-2026" className="iic-item">
          <ShieldCheck aria-hidden="true" />
          <span>
            <strong>Provas policiais</strong>
            <small>Histórico das carreiras de PC</small>
          </span>
        </Link>
        <Link to="/dashboard/mock-exams" search={{ board: "IDECAN" }} className="iic-item">
          <Target aria-hidden="true" />
          <span>
            <strong>Simulado estratégico</strong>
            <small>Distribuição oficial do edital</small>
          </span>
        </Link>
        <Link to="/dashboard/errors" className="iic-item">
          <NotebookPen aria-hidden="true" />
          <span>
            <strong>Revisar meus erros</strong>
            <small>Caderno de erros e reforço</small>
          </span>
        </Link>
        <Link to="/dashboard/performance" className="iic-item">
          <BarChart3 aria-hidden="true" />
          <span>
            <strong>Meu desempenho</strong>
            <small>Acertos, evolução e prioridades</small>
          </span>
        </Link>
      </nav>
    </section>
  );
}
