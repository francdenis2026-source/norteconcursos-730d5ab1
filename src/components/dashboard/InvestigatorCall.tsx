import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BrainCircuit, ChevronRight, ShieldCheck, Target } from "lucide-react";
import "@/styles/investigator-call.css";

/** Blocos do edital do Oficial Investigador (PC-AC) e as disciplinas de cada um. */
const BLOCKS = [
  { key: "especificos", short: "Específicos", pct: 75, discs: [
    ["contabilidade-analise-financeira", "Contabilidade"], ["estatistica", "Estatística"], ["nocoes-administracao", "Administração"],
    ["arquivologia", "Arquivologia"], ["tecnologia-informacao-seguranca", "TI e Segurança"], ["analise-dados", "Análise de Dados"],
  ] },
  { key: "basicos", short: "Básicos", pct: 15, discs: [
    ["portugues", "Português"], ["raciocinio-logico", "Raciocínio Lógico"], ["informatica", "Informática"], ["realidade-acre", "Realidade do Acre"],
  ] },
  { key: "juridicos", short: "Jurídicos", pct: 10, discs: [
    ["nocoes-constitucional", "Constitucional"], ["nocoes-administrativo", "Administrativo"],
    ["nocoes-penal-processual", "Penal e Processual"], ["legislacao-institucional-nocoes", "Legislação Institucional"],
  ] },
] as const;

/** Chamada do Painel do Investigador: a lanterna segue o mouse ou o dedo e cada bloco abre suas disciplinas. */
export function InvestigatorCall() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const block = BLOCKS[active]!;
  const light = (event: PointerEvent<HTMLElement>) => {
    const el = root.current;
    const box = el?.querySelector(".ivc-photo")?.getBoundingClientRect();
    if (!el || !box) return;
    el.dataset["live"] = "";
    el.style.setProperty("--x", `${event.clientX - box.left}px`);
    el.style.setProperty("--y", `${event.clientY - box.top}px`);
  };
  const arrows = (event: KeyboardEvent<HTMLElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const to = (active + step + BLOCKS.length) % BLOCKS.length;
    setActive(to);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };
  return (
    <section ref={root} className="ivc" data-k={block.key} aria-labelledby="ivc-title" onPointerMove={light} onPointerDown={light}>
      <div className="ivc-main">
        <h2 id="ivc-title">Estudar para Investigador</h2>
        <p>Escolha o bloco e vá direto à disciplina. O percentual é o peso na prova.</p>
        <Link to="/dashboard/painel-investigador" search={{ d: undefined }} className="ivc-go">
          Abrir painel <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="ivc-photo" aria-hidden="true">
        <img src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" />
        <img className="ivc-lit" src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" />
      </div>
      <div className="ivc-pick">
        <div className="ivc-map" role="tablist" aria-label="Blocos da prova" onKeyDown={arrows}>
          {BLOCKS.map((b, i) => (
            <button key={b.key} type="button" role="tab" id={`ivc-tab-${b.key}`} aria-controls={`ivc-${b.key}`} data-k={b.key}
              aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
              <span>{b.short}</span>
              <b>{b.pct}%</b>
              <i aria-hidden="true"><em style={{ width: `${b.pct}%` }} /></i>
            </button>
          ))}
        </div>
        {/* As três listas ocupam o mesmo espaço: trocar de bloco não muda a altura da faixa. */}
        <div className="ivc-lists">
          {BLOCKS.map((b, i) => (
            <ul key={b.key} role="tabpanel" id={`ivc-${b.key}`} aria-labelledby={`ivc-tab-${b.key}`} data-n={b.discs.length} data-on={i === active || undefined} inert={i !== active}>
              {b.discs.map(([id, name]) => (
                <li key={id}>
                  <Link to="/dashboard/painel-investigador" search={{ d: id }}>{name} <ChevronRight aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {/* Inteligência IDECAN: só o que não existe em outro menu (edital, erros e desempenho já estão na barra). */}
      <nav className="ivc-intel" aria-label="Inteligência IDECAN">
        <h3>Inteligência IDECAN</h3>
        <Link to="/dashboard/inteligencia-idecan" data-t="a">
          <BrainCircuit aria-hidden="true" />
          <span><b>Tendências da banca</b><small>O que a IDECAN mais cobra</small></span>
        </Link>
        <Link to="/dashboard/cruzamento-provas-pc-2026" data-t="b">
          <ShieldCheck aria-hidden="true" />
          <span><b>Provas policiais</b><small>Histórico das carreiras de PC</small></span>
        </Link>
        <Link to="/dashboard/mock-exams" search={{ board: "IDECAN" }} data-t="c">
          <Target aria-hidden="true" />
          <span><b>Simulado estratégico</b><small>Distribuição oficial do edital</small></span>
        </Link>
      </nav>
    </section>
  );
}
