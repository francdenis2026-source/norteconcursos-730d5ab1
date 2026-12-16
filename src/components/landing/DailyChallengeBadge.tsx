import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GUEST_DAILY_LIMIT } from "@/lib/guestQuota";
import { useChallengeCountdown, type useChallengeProgress } from "@/hooks/useDailyChallenge";

export function DailyChallengeBadge({
  challenge,
  isAuthenticated,
}: {
  challenge: ReturnType<typeof useChallengeProgress>;
  isAuthenticated: boolean;
}) {
  const { left, used, done, started, setRemaining } = challenge;
  const countdown = useChallengeCountdown(setRemaining);
  const title = done
    ? "Desafio de hoje concluído"
    : started
      ? `Você já respondeu ${used} de ${GUEST_DAILY_LIMIT} questões`
      : `${GUEST_DAILY_LIMIT} questões gratuitas hoje`;
  const action = done
    ? isAuthenticated
      ? "Voltar ao painel"
      : "Criar conta grátis"
    : started
      ? "Continuar desafio"
      : "Começar desafio";

  const row = "nh-daily";
  const content = (
    <>
      <span className="nh-daily__text">
        <strong>{title}</strong>
        <small>
          {left} {left === 1 ? "restante" : "restantes"}, renova em <time>{countdown}</time>
        </small>
      </span>
      <ol aria-label={`${used} de ${GUEST_DAILY_LIMIT} questões respondidas`}>
        {Array.from({ length: GUEST_DAILY_LIMIT }, (_, i) => (
          <li aria-hidden="true" key={i} data-complete={i < used} />
        ))}
      </ol>
      <ArrowRight aria-hidden="true" />
    </>
  );

  if (!isAuthenticated && done) {
    return (
      <Link
        to="/auth"
        search={{ mode: "register" }}
        className={row}
        data-done
        aria-label="Desafio concluído. Criar conta grátis"
      >
        {content}
      </Link>
    );
  }

  return done ? (
    <Link to="/dashboard" className={row} data-done>
      {content}
    </Link>
  ) : (
    <Link to="/desafio-diario" className={row} aria-label={action}>
      {content}
    </Link>
  );
}
