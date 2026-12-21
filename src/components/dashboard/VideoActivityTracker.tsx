import { useEffect } from "react";
import { flushVideoWatch, setVideoWatchUser } from "@/lib/videoClock";

/** Identifica o aluno para o relógio de tempo de tela assistido (videoClock). */
export function VideoActivityTracker({ userId }: { userId: string }) {
  useEffect(() => {
    setVideoWatchUser(userId);
    return () => void flushVideoWatch();
  }, [userId]);
  return null;
}
