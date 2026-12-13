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

  const row =
    "mt-3 flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm transition hover:border-(--nc-primitive-gold) sm:px-6";
  const content = (
    <>
      <figure
        className="hidden size-12 place-items-center rounded-full bg-(--nc-primitive-gold)/20 text-(--home-accent) sm:grid"
        aria-hidden="true"
      >
        {done ? <Trophy /> : <Target />}
      </figure>
      <section className="grow">
        <h2 className="text-xs font-bold uppercase tracking-widest text-(--home-accent)">
          Desafio diário
        </h2>
        <strong className="block text-lg">{title}</strong>
        <small className="text-sm text-muted-foreground">{description}</small>
      </section>
      <section className="flex grow flex-col gap-2 sm:mr-4">
        <small className="flex items-center justify-between gap-3 text-xs font-semibold tabular-nums">
          {left} de {GUEST_DAILY_LIMIT} restantes
          <time className="flex items-center gap-1">
            <Clock3 size={14} /> Renova em {countdown}
          </time>
        </small>
        <meter
          className="h-3 w-full"
          aria-label="Questões respondidas"
          value={used}
          max={GUEST_DAILY_LIMIT}
        />
      </section>
      <strong className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-5 text-sm text-background sm:w-auto">
        {action} <ArrowRight size={16} aria-hidden="true" />
      </strong>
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
