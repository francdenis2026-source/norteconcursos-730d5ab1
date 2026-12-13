import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, Target, Trophy } from "lucide-react";
import { formatCountdown, secondsUntilAcreMidnight } from "@/lib/acreTime";
import {
  GUEST_DAILY_LIMIT,
  getAcreDateKey,
  getGuestRemainingToday,
  onAcreDayChange,
} from "@/lib/guestQuota";

/** Destaque editorial do desafio diário na homepage, com dados reais da cota gratuita. */
export function DailyChallengeBadge() {
  const [remaining, setRemaining] = useState<number | null>(null);
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () => void getGuestRemainingToday().then((n) => alive && setRemaining(n));
    load();
    const stop = onAcreDayChange(load);
    return () => {
      alive = false;
      stop();
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      const left = secondsUntilAcreMidnight();
      setSeconds(left);
      if (left >= 86_399) {
        void getAcreDateKey(true)
          .then(() => getGuestRemainingToday())
          .then(setRemaining);
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const left = remaining ?? GUEST_DAILY_LIMIT;
  const used = GUEST_DAILY_LIMIT - left;
  const done = remaining !== null && remaining <= 0;
  const started = used > 0 && !done;
  const countdown = seconds === null ? "--:--:--" : formatCountdown(seconds);
  const title = done
    ? "Você concluiu o desafio de hoje."
    : started
      ? `Você já respondeu ${used} de ${GUEST_DAILY_LIMIT} questões.`
      : `${GUEST_DAILY_LIMIT} questões gratuitas hoje.`;
  const description = done
    ? "Nova rodada à meia-noite, no horário do Acre."
    : "Certo ou errado, com comentários. Sem cadastro.";
  const action = done ? "Criar conta grátis" : started ? "Continuar desafio" : "Começar desafio";

  const row = "north-daily";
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
          {left} restantes{" "}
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
      <b>
        {action} <ArrowRight size={16} aria-hidden="true" />
      </b>
    </>
  );

  return done ? (
    <Link to="/auth" search={{ mode: "register" }} className={row} data-done>
      {content}
    </Link>
  ) : (
    <Link to="/desafio-diario" className={row}>
      {content}
    </Link>
  );
}
