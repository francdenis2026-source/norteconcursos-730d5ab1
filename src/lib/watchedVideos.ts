import { useEffect, useState } from "react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { markStudied, readDoneStudyIds, subscribeStudyProgress, unmarkStudied } from "@/lib/studyProgress";

/**
 * Aulas marcadas como assistidas. A Videoteca, a janela de vídeo e as Dicas Rápidas usam a mesma
 * lista. Aluno logado: entra no progresso único da conta (`studyProgress`, id `video:<id>`),
 * então acompanha o aluno entre aparelhos — é a mesma infra já usada para material lido/concluído.
 * Sem conta (visitante/demo): fica só neste navegador, como antes.
 */
const VIDEO_PREFIX = "video:";
const KEY = "norte-video-watched:v1";
const EVENT = "norte:video-watched";
const MIGRATED_KEY = (uid: string) => `norte:video-watched:migrated:${uid}`;

export function readWatched(): Set<string> {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return new Set(Array.isArray(list) ? list.filter((id): id is string => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

const stripPrefix = (ids: Set<string>) => new Set([...ids].map((id) => id.slice(VIDEO_PREFIX.length)));

export function useWatchedVideos() {
  const { user } = useAuthStatus();
  const uid = user?.id && user.id !== "demo-user" ? user.id : null;
  const [watched, setWatched] = useState<Set<string>>(() => (uid ? stripPrefix(readDoneStudyIds(uid, VIDEO_PREFIX)) : readWatched()));
  useEffect(() => {
    if (!uid) {
      const sync = () => setWatched(readWatched());
      sync();
      window.addEventListener(EVENT, sync);
      window.addEventListener("storage", sync);
      return () => {
        window.removeEventListener(EVENT, sync);
        window.removeEventListener("storage", sync);
      };
    }
    // Vídeos já marcados neste navegador antes de existir conta sincronizada: entram uma única vez.
    try {
      if (!localStorage.getItem(MIGRATED_KEY(uid))) {
        const done = readDoneStudyIds(uid, VIDEO_PREFIX);
        for (const id of readWatched()) if (!done.has(VIDEO_PREFIX + id)) markStudied(uid, VIDEO_PREFIX + id, "video-legacy");
        localStorage.setItem(MIGRATED_KEY(uid), "1");
      }
    } catch { /* sem armazenamento: segue só com o que a conta já tiver */ }
    const sync = () => setWatched(stripPrefix(readDoneStudyIds(uid, VIDEO_PREFIX)));
    sync();
    return subscribeStudyProgress(sync);
  }, [uid]);
  const toggleWatched = (id: string) => {
    if (uid) { if (watched.has(id)) unmarkStudied(uid, VIDEO_PREFIX + id, "video"); else markStudied(uid, VIDEO_PREFIX + id, "video"); return; }
    const next = new Set(watched);
    if (!next.delete(id)) next.add(id);
    setWatched(next);
    try {
      localStorage.setItem(KEY, JSON.stringify([...next]));
      window.dispatchEvent(new Event(EVENT));
    } catch { /* sem armazenamento: vale só nesta visita */ }
  };
  const markWatched = (id: string) => { if (!watched.has(id)) toggleWatched(id); };
  return { watched, toggleWatched, markWatched };
}
