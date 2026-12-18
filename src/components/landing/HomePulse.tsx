import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import "@/styles/home-pulse.css";

const fmt = (n: number | null | undefined) => (typeof n === "number" ? new Intl.NumberFormat("pt-BR").format(n) : "—");

/** Faixa de números da plataforma para celular e tablet: questões. Online e cadastrados ficam no topo (HomeLiveStats). */
export function HomePulse() {
  const { data } = usePlatformQuestionSummary();
  return (
    <section className="nh-pulse" aria-label="A plataforma em números">
      <dl>
        <div data-kind="q"><dt>questões cadastradas</dt><dd>{fmt(data?.registered)}</dd></div>
        <div data-kind="a"><dt>disponíveis para treinar</dt><dd>{fmt(data?.available)}</dd></div>
      </dl>
    </section>
  );
}
