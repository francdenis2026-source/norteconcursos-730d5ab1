import { Users } from "lucide-react";
import { useOnlinePresence } from "@/hooks/useOnlinePresence";
import { usePlatformSignupPulse } from "@/hooks/usePlatformSignupPulse";
import { formatPublicCount } from "@/lib/studyPresence";
import "@/styles/home-live-stats.css";

/** Contadores públicos: permanecem visíveis inclusive com zero alunos e durante a conexão. */
export function HomeLiveStats() {
  const presence = useOnlinePresence();
  const signups = usePlatformSignupPulse();
  const online = presence.state === "ready" ? presence.count : null;
  const registered = signups.count;
  const onlineLabel = online === null
    ? (presence.state === "connecting" ? "Verificando alunos online" : "Presença online indisponível")
    : `${formatPublicCount(online)} alunos online agora`;
  const registeredLabel = registered === null
    ? (signups.isLoading ? "Carregando total de cadastrados" : "Total de cadastrados indisponível")
    : `${formatPublicCount(registered)} usuários cadastrados`;

  return (
    <div className="hls" aria-label="Plataforma ao vivo">
      <p className="hls__row" data-live={online !== null && online > 0} data-state={presence.state} role="status" title={onlineLabel}>
        <span className="hls__dot" aria-hidden="true" />
        <span className="hls__label" aria-hidden="true">Online</span>
        <b className="hls__num" aria-hidden="true">{formatPublicCount(online)}</b>
        <span className="sr-only">{onlineLabel}</span>
      </p>
      <p className="hls__row" data-kind="users" role="status" title={registeredLabel}>
        <Users className="hls__icon" aria-hidden="true" />
        <span className="hls__label" aria-hidden="true">Cadastrados</span>
        <b className="hls__num" aria-hidden="true">{formatPublicCount(registered)}</b>
        <span className="sr-only">{registeredLabel}</span>
      </p>
    </div>
  );
}
