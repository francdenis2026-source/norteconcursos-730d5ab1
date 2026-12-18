import { useOnlinePresence } from "@/hooks/useOnlinePresence";
import { studyPresenceLabel } from "@/lib/studyPresence";

/** Alunos com conta conectados agora (visitantes anônimos não contam). */
export function StudyPresence() {
  const presence = useOnlinePresence();
  const available = presence.state === "ready" && presence.count !== null;
  const count = presence.count ?? 0;
  const formatted = new Intl.NumberFormat("pt-BR", {
    notation: count >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(count);
  // Só aparece quando há, de fato, aluno com conta conectado agora.
  if (!available || count <= 0) return null;
  return (
    <span className="home-presence" data-available data-active data-state={presence.state} role="status" aria-label={studyPresenceLabel(count)}>
      <i className="home-presence__dot" aria-hidden="true" />
      <span aria-hidden="true">
        <strong>{formatted}</strong>
        <span className="home-presence__full"> {count === 1 ? "aluno online" : "alunos online"}</span>
        <span className="home-presence__short"> online</span>
      </span>
    </span>
  );
}
