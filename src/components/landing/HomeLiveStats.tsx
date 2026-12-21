import { Users } from "lucide-react";
import { usePlatformSignupPulse } from "@/hooks/usePlatformSignupPulse";
import { formatPublicCount } from "@/lib/studyPresence";
import "@/styles/home-live-stats.css";

/** Contador público de cadastrados: permanece visível inclusive com zero alunos.
 * O contador de "online agora" foi removido do cabeçalho (2026-12-21): mostrar "0 online" no
 * primeiro número que o visitante vê passava a impressão de plataforma vazia. A presença de
 * estudo em tempo real continua existindo no corpo da home via `StudyPresence` (só aparece
 * quando há, de fato, alguém conectado). */
export function HomeLiveStats() {
  const signups = usePlatformSignupPulse();
  const registered = signups.count;
  const registeredLabel = registered === null
    ? (signups.isLoading ? "Carregando total de cadastrados" : "Total de cadastrados indisponível")
    : `${formatPublicCount(registered)} usuários cadastrados`;

  return (
    <div className="hls" aria-label="Plataforma ao vivo">
      <p className="hls__row" data-kind="users" role="status" title={registeredLabel}>
        <Users className="hls__icon" aria-hidden="true" />
        <span className="hls__label" aria-hidden="true">Cadastrados</span>
        <b className="hls__num" aria-hidden="true">{formatPublicCount(registered)}</b>
        <span className="sr-only">{registeredLabel}</span>
      </p>
    </div>
  );
}
