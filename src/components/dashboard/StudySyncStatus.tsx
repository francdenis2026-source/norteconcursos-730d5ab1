import { useSyncExternalStore } from "react";
import { Cloud, CloudOff, Loader2, RefreshCw, TriangleAlert } from "lucide-react";
import { getSyncStatus, subscribeSyncStatus, type SyncStatus } from "@/lib/studyStateSync";
import "@/styles/study-sync-status.css";

const LABEL: Record<Exclude<SyncStatus, "idle">, string> = {
  saving: "Salvando…",
  saved: "Progresso salvo",
  offline: "Modo offline · salvo no aparelho",
  pending: "Sincronização pendente",
  error: "Falha temporária · tentando de novo",
  limit: "Progresso grande demais para sincronizar · salvo no aparelho",
};

/** Selo fixo e discreto no canto: não ocupa espaço no layout nem desloca nenhum elemento. */
export function StudySyncStatus() {
  const status = useSyncExternalStore(subscribeSyncStatus, getSyncStatus, () => "idle" as SyncStatus);
  if (status === "idle") return null;
  const Icon = status === "saving" ? Loader2 : status === "saved" ? Cloud : status === "offline" ? CloudOff : status === "pending" ? RefreshCw : TriangleAlert;
  return (
    <div className="study-sync" data-state={status} role="status" aria-live="polite">
      <Icon aria-hidden="true" />
      <span>{LABEL[status]}</span>
    </div>
  );
}
