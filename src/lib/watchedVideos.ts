import { useEffect, useState } from "react";

/** Aulas marcadas como assistidas neste aparelho. A Videoteca e a janela de vídeo usam a mesma lista. */
const KEY = "norte-video-watched:v1";
const EVENT = "norte:video-watched";

export function readWatched(): Set<string> {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return new Set(Array.isArray(list) ? list.filter((id): id is string => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

export function useWatchedVideos() {
  const [watched, setWatched] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    const sync = () => setWatched(readWatched());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const save = (next: Set<string>) => {
    setWatched(next);
    try {
      localStorage.setItem(KEY, JSON.stringify([...next]));
      window.dispatchEvent(new Event(EVENT));
    } catch { /* sem armazenamento: vale só nesta visita */ }
  };
  const toggleWatched = (id: string) => {
    const next = new Set(watched);
    if (!next.delete(id)) next.add(id);
    save(next);
  };
  const markWatched = (id: string) => { if (!watched.has(id)) save(new Set(watched).add(id)); };
  return { watched, toggleWatched, markWatched };
}
