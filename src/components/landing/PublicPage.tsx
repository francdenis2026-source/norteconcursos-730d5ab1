import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Home, Menu } from "lucide-react";
import { NorteBrand } from "@/components/brand/NorteBrand";
import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { FullscreenToggle } from "@/components/landing/FullscreenToggle";
import { PublicTabBar } from "@/components/landing/PublicTabBar";
import "@/styles/home-landing.css";
import "@/styles/public-pages.css";
import "@/styles/home-copy-polish.css";

export const PUBLIC_PAGES = [
  ["/plataforma", "A plataforma"],
  ["/concursos", "Concursos"],
  ["/desafio-diario", "Desafio diário"],
  ["/sobre", "Nossa história"],
  ["/privacy", "Privacidade"],
  ["/terms", "Termos de uso"],
  ["/suporte", "Central de suporte"],
] as const;

type PublicPath = (typeof PUBLIC_PAGES)[number][0];

/** Moldura das áreas públicas: topo fixo e um palco que cabe em uma janela, sem rolagem no computador. */
export function PublicPage({
  page,
  name,
  children,
}: {
  page: PublicPath;
  /** Nome da composição: vira a classe np-<name>. */
  name: string;
  children: ReactNode;
}) {
  const topLinks = PUBLIC_PAGES.filter(([to]) =>
    ["/plataforma", "/concursos", "/desafio-diario"].includes(to),
  ).map(([to, label]) => (
    <Link key={to} to={to} aria-current={page === to ? "page" : undefined}>
      {label}
    </Link>
  ));
  const links = PUBLIC_PAGES.map(([to, label]) => (
    <Link key={to} to={to} aria-current={page === to ? "page" : undefined}>
      {label}
    </Link>
  ));
  return (
    <div className="nh np nh--polished">
      <a href="#conteudo" className="nh-skip">
        Pular para o conteúdo
      </a>
      <header className="np-top">
        <Link to="/" className="nh-top__brand" aria-label="Norte Concursos — início">
          <NorteBrand />
        </Link>
        <nav className="np-top__nav" aria-label="Áreas do site">
          {topLinks}
        </nav>
        <div className="np-top__actions">
          <ThemeToggle />
          {/* Tela cheia nativa: um único botão, funcional em todas as páginas e telas. */}
          <FullscreenToggle />
          <Link to="/" className="nh-btn" aria-label="Ir para a página inicial">
            <Home aria-hidden="true" /> <span>Início</span>
          </Link>
          <Link to="/auth" search={{ mode: undefined }} className="nh-btn nh-btn--gold">
            Entrar
          </Link>
          <details className="np-menu" key={page}>
            <summary aria-label="Abrir áreas do site">
              <Menu aria-hidden="true" />
            </summary>
            <nav aria-label="Áreas do site">{links}</nav>
          </details>
        </div>
      </header>
      {/* "north-page" desliga as faixas globais de assinatura (dev-strip.css). */}
      <main id="conteudo" className={`np-main north-page np-${name}`} tabIndex={-1}>
        {children}
      </main>
      <PublicTabBar current={page} />
    </div>
  );
}

/** Controla a parte visível nas telas estreitas. No computador todas as partes aparecem juntas. */
export function useViews(ids: readonly string[]) {
  const [view, setView] = useState(ids[0]!);
  const key = ids.join("|");
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (key.split("|").includes(id)) setView(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [key]);
  return [view, setView] as const;
}

export function ViewSwitch({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly (readonly [id: string, label: string])[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="np-switch" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>
          {text}
        </button>
      ))}
    </div>
  );
}

export type Clause = { id: string; label: string; title: string; body: ReactNode };

/** Documento inteiro em uma janela no computador; uma seção por vez, com avanço, no celular. */
export function Clauses({ clauses, label, lead }: { clauses: Clause[]; label: string; lead?: ReactNode }) {
  const [view, setView] = useViews(clauses.map((clause) => clause.id));
  const index = clauses.findIndex((clause) => clause.id === view);
  return (
    <>
      <div className="np-pager" role="group" aria-label={label}>
        <button
          type="button"
          aria-label="Seção anterior"
          disabled={index === 0}
          onClick={() => setView(clauses[index - 1]!.id)}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <select aria-label="Escolher seção" value={view} onChange={(e) => setView(e.currentTarget.value)}>
          {clauses.map((clause, i) => (
            <option key={clause.id} value={clause.id}>
              {i + 1}. {clause.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          aria-label="Próxima seção"
          disabled={index === clauses.length - 1}
          onClick={() => setView(clauses[index + 1]!.id)}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="np-clauses">
        {lead}
        {clauses.map((clause, i) => (
          <section key={clause.id} id={clause.id} data-active={clause.id === view || undefined}>
            <h2>
              {i + 1}. {clause.title}
            </h2>
            {clause.body}
            {clauses[i + 1] && (
              <button type="button" className="np-next" onClick={() => setView(clauses[i + 1]!.id)}>
                <span>
                  Próxima seção <strong>{clauses[i + 1]!.label}</strong>
                </span>
                <ArrowRight aria-hidden="true" />
              </button>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
