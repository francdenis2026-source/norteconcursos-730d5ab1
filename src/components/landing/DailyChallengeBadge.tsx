import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Target, Trophy } from "lucide-react";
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
    ? "Você concluiu o desafio de hoje."
    : started
      ? `Você já respondeu ${used} de ${GUEST_DAILY_LIMIT} questões.`
      : `${GUEST_DAILY_LIMIT} questões gratuitas hoje.`;
  const description = done
    ? "Nova rodada à meia-noite, no horário do Acre."
    : "Certo ou errado, com comentários. Sem cadastro.";
  const action = done
    ? isAuthenticated
      ? "Voltar ao painel"
      : "Criar conta grátis"
    : started
      ? "Continuar desafio"
      : "Começar desafio";

  const row = isAuthenticated ? "north-daily" : "north-daily north-summary";
  const content = (
    <>
      <figure aria-hidden="true">{done ? <Trophy /> : <Target />}</figure>
      <section>
        <h2>Desafio diário</h2>
        <strong>{title}</strong>
        <small>{description}</small>
      </section>
      <section className="north-progress">
        <small>
          {left} {left === 1 ? "restante" : "restantes"}{" "}
          <time>
            <Clock3 size={14} /> Renova em {countdown}
          </time>
        </small>
        <ol aria-label={`${used} de ${GUEST_DAILY_LIMIT} questões respondidas`}>
          {Array.from({ length: GUEST_DAILY_LIMIT }, (_, i) => (
            <li aria-hidden="true" key={i} data-complete={i < used} />
          ))}
        </ol>
      </section>
      {isAuthenticated && (
        <b>
          {action} <ArrowRight size={16} aria-hidden="true" />
        </b>
      )}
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
