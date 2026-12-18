import { useCallback, useEffect, useState } from "react";

const AUTO_KEY = "norte:trainer-auto-advance";
const EVENT = "norte:trainer-prefs";

/** Avançar sozinho depois de um acerto. Ligado por padrão; a escolha fica salva no aparelho. */
export function readAutoAdvance(): boolean {
  try {
    return localStorage.getItem(AUTO_KEY) !== "0";
  } catch {
    return true;
  }
}

export function useAutoAdvance(): readonly [boolean, (value: boolean) => void] {
  const [value, setValue] = useState(true);
  useEffect(() => {
    const sync = () => setValue(readAutoAdvance());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const update = useCallback((next: boolean) => {
    try {
      localStorage.setItem(AUTO_KEY, next ? "1" : "0");
    } catch {
      /* só nesta sessão */
    }
    setValue(next);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [value, update] as const;
}
