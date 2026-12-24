import { useCallback, useState } from "react";

/** Alternativas riscadas, por questão. */
export type Strikes = Record<string, string[]>;

export function useStrikes() {
  const [strikes, setStrikes] = useState<Strikes>({});
  const toggle = useCallback((id: string, letter: string) => setStrikes((now) => {
    const list = now[id] ?? [];
    return { ...now, [id]: list.includes(letter) ? list.filter((x) => x !== letter) : [...list, letter] };
  }), []);
  return { strikes, setStrikes, toggle };
}
