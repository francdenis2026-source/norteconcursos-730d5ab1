import { useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BrainCircuit, ChevronRight, ShieldCheck } from "lucide-react";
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

/** Chamada do Investigador: fotografia estática e seleção direta por peso da prova. */
export function InvestigatorCall() {
  const [active, setActive] = useState(0);
  const block = BLOCKS[active]!;
  const arrows = (event: KeyboardEvent<HTMLElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const to = (active + step + BLOCKS.length) % BLOCKS.length;
    setActive(to);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[to]?.focus();
  };
  return (
    <section className="ivc ivc-studio pn-weights" data-k={block.key} aria-labelledby="ivc-title">
      <div className="ivc-main">
        <h2 id="ivc-title">Estudar para Investigador</h2>
        <p>Disciplinas por peso na prova.</p>
        <Link to="/dashboard/painel-investigador" search={{ d: undefined }} className="ivc-go">
          Abrir painel <ArrowRight aria-hidden="true" />
        </Link>
        <div className="ivc-secondary">
        <Link to="/dashboard/inteligencia-idecan" className="ivc-trend">
          <BrainCircuit aria-hidden="true" /> Tendências da banca
        </Link>
        <Link to="/dashboard/question-bank" search={{ area: "policia-civil" }} className="ivc-trend">
          <ShieldCheck aria-hidden="true" /> Provas da Polícia Civil
        </Link>
        </div>
      </div>
      <div className="ivc-photo" aria-hidden="true">
        <img src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" />
      </div>
      <div className="ivc-pick">
        {/* A prova inteira em uma barra: a largura de cada parte é o peso real do bloco. */}
        <div className="ivc-weight" aria-hidden="true">
          {BLOCKS.map((b, i) => <i key={b.key} data-k={b.key} data-on={i === active || undefined} style={{ flexGrow: b.pct }} onClick={() => setActive(i)} />)}
        </div>
        <div className="ivc-map" role="tablist" aria-label="Blocos da prova" onKeyDown={arrows}>
          {BLOCKS.map((b, i) => (
            <button key={b.key} type="button" role="tab" id={`ivc-tab-${b.key}`} aria-controls={`ivc-${b.key}`} data-k={b.key}
              aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
              <span>{b.short}</span>
              <b>{b.pct}%</b>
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
    </section>
  );
}
