import { useEffect, useState } from "react";
import { formatCountdown, secondsUntilAcreMidnight } from "@/lib/acreTime";
import {
  GUEST_DAILY_LIMIT,
  getAcreDateKey,
  getGuestRemainingToday,
  onAcreDayChange,
} from "@/lib/guestQuota";

/** Uma única cota para a chamada principal e o progresso da rodada. */
export function useChallengeProgress() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () => void getGuestRemainingToday().then((n) => alive && setRemaining(n));
    load();
    const stop = onAcreDayChange(load);
    window.addEventListener("storage", load);
    window.addEventListener("pageshow", load);
    return () => {
      alive = false;
      stop();
      window.removeEventListener("storage", load);
      window.removeEventListener("pageshow", load);
    };
  }, []);

  const left = remaining ?? GUEST_DAILY_LIMIT;
  const used = GUEST_DAILY_LIMIT - left;
  const done = left === 0;
  return { left, used, done, started: used > 0 && !done, setRemaining };
}

export function useChallengeCountdown(setRemaining: (n: number) => void) {
  const [seconds, setSeconds] = useState<number | null>(null);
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
  }, [setRemaining]);

  return seconds === null ? "--:--:--" : formatCountdown(seconds);
}

export function useDailyChallenge() {
  const { used, done, started, setRemaining } = useChallengeProgress();
  const countdown = useChallengeCountdown(setRemaining);
  return {
    limit: GUEST_DAILY_LIMIT,
    used,
    done,
    started,
    countdown,
    title: done
      ? "Você concluiu o desafio de hoje."
      : started
        ? `Você já respondeu ${used} de ${GUEST_DAILY_LIMIT} questões.`
        : `${GUEST_DAILY_LIMIT} questões gratuitas hoje.`,
    description: done
      ? "Nova rodada à meia-noite, no horário do Acre."
      : "Certo ou errado, com comentários. Sem cadastro.",
    action: done ? "Conhecer a plataforma" : started ? "Continuar desafio" : "Começar desafio",
  };
}
