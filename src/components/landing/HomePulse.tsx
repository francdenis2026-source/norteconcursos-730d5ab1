import { useOnlinePresence } from "@/hooks/useOnlinePresence";
import { usePlatformSignupPulse } from "@/hooks/usePlatformSignupPulse";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import "@/styles/home-pulse.css";

const fmt = (n: number | null | undefined) => (typeof n === "number" ? new Intl.NumberFormat("pt-BR").format(n) : "—");

/** Faixa de números da plataforma para celular e tablet: questões, online agora e cadastrados. */
export function HomePulse() {
  const { data } = usePlatformQuestionSummary();
  const presence = useOnlinePresence();
  const signups = usePlatformSignupPulse();
  const online = presence.state === "ready" ? presence.count : null;
  const live = online !== null && online > 0;
  return (
    <section className="nh-pulse" aria-label="A plataforma em números">
      <dl>
        <div data-kind="q"><dt>questões</dt><dd>{fmt(data?.registered)}</dd></div>
        <div data-kind="a"><dt>para treinar</dt><dd>{fmt(data?.available)}</dd></div>
        <div data-kind="on" data-live={live || undefined} role="status"><dt><i aria-hidden="true" />online</dt><dd>{fmt(online)}</dd></div>
        <div data-kind="u"><dt>cadastrados</dt><dd>{fmt(signups.isLoading ? null : signups.count)}</dd></div>
      </dl>
    </section>
  );
}
