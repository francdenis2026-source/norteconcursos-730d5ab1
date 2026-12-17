import { useRef, useState, type PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
  return (
    <section ref={root} className="ivc" data-k={block.key} aria-labelledby="ivc-title" onPointerMove={light} onPointerDown={light}>
      <div className="ivc-main">
        <h2 id="ivc-title">Estudar para Investigador</h2>
        <p>Escolha um bloco da prova e vá direto à disciplina.</p>
        <Link to="/dashboard/painel-investigador" search={{ d: undefined }} className="ivc-go">
          Abrir painel <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="ivc-photo" aria-hidden="true">
        <img src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" />
        <img className="ivc-lit" src="/media/hero/pcpr-investigacao.webp" alt="" decoding="async" />
      </div>
      <div className="ivc-pick">
        <div className="ivc-map" role="group" aria-label="Blocos da prova">
          {BLOCKS.map((b, i) => (
            <button key={b.key} type="button" data-k={b.key} aria-pressed={i === active} style={{ flexGrow: b.pct }} onClick={() => setActive(i)}>
              <b>{b.pct}%</b>
              <span>{b.short}</span>
            </button>
          ))}
        </div>
        <ul key={block.key} aria-label={`Disciplinas do bloco ${block.short}`}>
          {block.discs.map(([id, name]) => (
            <li key={id}>
              <Link to="/dashboard/painel-investigador" search={{ d: id }}>{name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
