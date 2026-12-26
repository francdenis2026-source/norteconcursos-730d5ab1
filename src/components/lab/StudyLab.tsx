import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { MaterialSignature } from "@/components/brand/MaterialSignature";
import type { LabId } from "@/lib/lab/drills";
import { Choice, Practice } from "./parts";
import { ConnectivesLab, EquivalenceLab, NegationLab, TautologyLab, TruthTableLab } from "./LogicLabs";
import { CountingLab, PercentLab, ProbabilityLab, SequenceLab, SetsLab } from "./MathLabs";
import "@/styles/study-lab.css";

/** `edital`: o trecho do edital do Investigador que cada área treina. */
export const LABS: { id: LabId; group: "Lógica" | "Matemática"; sym: string; name: string; text: string; edital: string; Lab: React.ComponentType }[] = [
  { id: "conectivos", group: "Lógica", sym: "p → q", name: "Conectivos e símbolos", text: "Ligue e desligue as proposições e veja a frase, a fórmula e o resultado mudarem juntos.", edital: "Conectivos lógicos: conjunção, disjunção, condicional e bicondicional", Lab: ConnectivesLab },
  { id: "tabela", group: "Lógica", sym: "V F", name: "Tabela-verdade", text: "Escreva uma fórmula, veja a tabela nascer coluna a coluna e depois monte a sua.", edital: "Tabelas-verdade", Lab: TruthTableLab },
  { id: "negacao", group: "Lógica", sym: "~p", name: "Negação", text: "Negue frases e fórmulas na hora, com a regra e o erro mais comum.", edital: "Negação de proposições", Lab: NegationLab },
  { id: "equivalencias", group: "Lógica", sym: "≡", name: "Equivalências", text: "Descubra quais trocas mantêm o sentido do “se… então”.", edital: "Equivalências lógicas", Lab: EquivalenceLab },
  { id: "tautologia", group: "Lógica", sym: "V V V", name: "Tautologia e contradição", text: "Tente derrubar a fórmula: sempre V é tautologia, sempre F é contradição, e o resto é contingência.", edital: "Tabelas-verdade e estruturas lógicas", Lab: TautologyLab },
  { id: "conjuntos", group: "Matemática", sym: "A ∩ B", name: "Conjuntos", text: "Pinte a união, a interseção e a diferença, e resolva problemas pelo diagrama.", edital: "Problemas com conjuntos", Lab: SetsLab },
  { id: "probabilidade", group: "Matemática", sym: "P(A)", name: "Probabilidade", text: "Veja os casos contados na tela: união, condicional, independência e sorteios.", edital: "Probabilidade da união de dois eventos, condicional e de eventos independentes", Lab: ProbabilityLab },
  { id: "contagem", group: "Matemática", sym: "n!", name: "Fatorial e contagem", text: "Abra e corte fatoriais, e decida entre arranjo e combinação com duas perguntas.", edital: "Análise combinatória", Lab: CountingLab },
  { id: "sequencias", group: "Matemática", sym: "aₙ", name: "PA e PG", text: "Mude o início e a razão, veja os termos crescerem e ache qualquer um deles.", edital: "Progressões aritmética e geométrica; sequências numéricas", Lab: SequenceLab },
  { id: "porcentagem", group: "Matemática", sym: "%", name: "Porcentagem e juros", text: "Porcentagem, aumentos seguidos, juros e regra de três com a conta aberta.", edital: "Porcentagem; juros simples e compostos; regra de três simples e composta", Lab: PercentLab },
];

const NAV_COLLAPSE_KEY = "norte_lab_nav_collapsed";
export default function StudyLab({ modeSwitch, lab, onLab }: { modeSwitch: React.ReactNode; lab?: string | undefined; onLab: (id: LabId) => void }) {
  const current = LABS.find((l) => l.id === lab) ?? LABS[0]!;
  const [tab, setTab] = React.useState<"explorar" | "treinar">("explorar");
  const [navCollapsed, setNavCollapsed] = React.useState(() => {
    try { return localStorage.getItem(NAV_COLLAPSE_KEY) === "1"; } catch { return false; }
  });
  const toggleNav = () => setNavCollapsed((v) => {
    try { localStorage.setItem(NAV_COLLAPSE_KEY, v ? "0" : "1"); } catch { /* storage unavailable */ }
    return !v;
  });
  return (
    <div className="lab" data-group={current.group === "Lógica" ? "logica" : "matematica"}>
      <header className="lab-head"><h1>Laboratório de lógica e matemática</h1>{modeSwitch}</header>
      <div className="lab-body">
        <nav className="lab-nav" aria-label="Áreas do Laboratório" data-collapsed={navCollapsed || undefined}>
          <button type="button" className="lab-nav__toggle" onClick={toggleNav} aria-label={navCollapsed ? "Expandir a lista de áreas" : "Recolher a lista de áreas"}>
            {navCollapsed ? <ChevronsRight aria-hidden="true" /> : <><ChevronsLeft aria-hidden="true" /><span className="lab-nav__label">Recolher</span></>}
          </button>
          {(["Lógica", "Matemática"] as const).map((g) => (
            <div key={g} data-g={g === "Lógica" ? "logica" : "matematica"}><h2>{g}</h2><ul>{LABS.filter((l) => l.group === g).map((l) => (
              <li key={l.id}><button type="button" aria-current={l.id === current.id ? "page" : undefined} title={l.name} aria-label={navCollapsed ? l.name : undefined} onClick={() => onLab(l.id)}><span aria-hidden="true">{l.sym}</span><span className="lab-nav__label">{l.name}</span></button></li>
            ))}</ul></div>
          ))}
        </nav>
        <label className="lab-pick">Área
          <select value={current.id} onChange={(e) => onLab(e.target.value as LabId)}>
            {(["Lógica", "Matemática"] as const).map((g) => <optgroup key={g} label={g}>{LABS.filter((l) => l.group === g).map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</optgroup>)}
          </select>
        </label>
        <section className="lab-main-area" aria-labelledby="lab-title">
          <div className="lab-title"><div><h2 id="lab-title">{current.name}</h2><p>{current.text}</p></div>
            <Choice label="Explorar ou treinar" value={tab} onChange={setTab} options={[{ id: "explorar", label: "Explorar" }, { id: "treinar", label: "Treinar" }]} /></div>
          <div className="lab-work" key={current.id + tab}>{tab === "treinar" ? <Practice id={current.id} /> : <current.Lab />}</div>
          <footer className="lab-foot"><p>No edital do Investigador: {current.edital}. <Link to="/dashboard/painel-investigador" search={{ d: "raciocinio" } as never}>Ver as aulas e questões de prova</Link></p><MaterialSignature claude /></footer>
        </section>
      </div>
    </div>
  );
}
