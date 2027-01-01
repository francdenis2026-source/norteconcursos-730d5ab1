// Aviso discreto no painel do aluno: questões que ficaram no meio (treino, simulado ou painel de questões).
// Uma linha com a mais recente; as outras abrem sob pedido. Sem nada parado, não ocupa espaço.
import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, CirclePause, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { platformNow } from "@/lib/platformClock";
import { useSessionHydration } from "@/hooks/useSessionHydration";
import {
  discardLocalSession,
  hidePanelResume,
  panelResumes,
  readInProgressSessions,
  sessionSnapshotScope,
  type ResumeSession,
} from "@/lib/sessionResume";
import { snapshotUploader } from "@/lib/sessionSnapshotsAccount";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "@/styles/paused-questions.css";

const keyOf = (s: ResumeSession) => s.storageKey ?? `${s.kind}:${s.search["mode"] ?? ""}`;

function ago(savedAt: number, now: number) {
  const min = Math.floor((now - savedAt) / 60_000);
  if (!savedAt || min < 1) return "agora há pouco";
  if (min < 60) return `há ${min} min`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "há 1 dia" : `há ${days} dias`;
}

/** No simulado o relógio não para: o que importa é o prazo, não há quanto tempo o aluno saiu. */
function when(s: ResumeSession, now: number) {
  if (s.kind !== "simulator") return ago(s.savedAt, now);
  const left = s.unsavedResult ? 0 : (s.secondsLeft ?? 0);
  if (left <= 0) return "prazo encerrado, falta registrar o resultado";
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  return `o relógio continua: ${h ? `${h} h ${m} min` : m ? `${m} min` : "menos de 1 min"} restantes`;
}

export function ResumeSessions({ userId }: { userId: string }) {
  const [sessions, setSessions] = React.useState<ResumeSession[]>([]);
  const [now, setNow] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [closing, setClosing] = React.useState<ResumeSession | null>(null);
  // Treino e simulado iniciados em outro aparelho chegam da conta; os painéis ficam neste navegador.
  const synced = useSessionHydration(userId);
  React.useEffect(() => {
    if (!synced) return;
    const load = () => {
      const at = platformNow();
      setNow(at);
      try {
        setSessions(
          [...readInProgressSessions(localStorage, userId, at), ...panelResumes(localStorage, userId)].sort(
            (a, b) => b.savedAt - a.savedAt,
          ),
        );
      } catch {
        setSessions([]);
      }
    };
    load();
    const tick = window.setInterval(load, 60_000);
    window.addEventListener("storage", load);
    window.addEventListener("focus", load);
    return () => {
      window.clearInterval(tick);
      window.removeEventListener("storage", load);
      window.removeEventListener("focus", load);
    };
  }, [userId, synced]);

  const drop = (session: ResumeSession) => setSessions((list) => list.filter((s) => s !== session));
  const dismiss = (session: ResumeSession) => {
    // No painel de questões só o aviso sai; treino e simulado são encerrados, por isso confirmam antes.
    if (!session.storageKey) return setClosing(session);
    try {
      hidePanelResume(localStorage, session.storageKey);
    } catch {
      /* Armazenamento bloqueado: o aviso some nesta tela mesmo assim. */
    }
    drop(session);
  };
  const discard = (session: ResumeSession) => {
    // Sai da conta também, para outro aparelho não oferecer a retomada de novo.
    void snapshotUploader(userId).close(
      session.kind === "simulator" ? "simulator" : "trainer",
      sessionSnapshotScope(session),
      Date.now(),
    );
    try {
      discardLocalSession(localStorage, userId, session, sessionStorage);
    } catch {
      /* Armazenamento bloqueado: o aviso some nesta tela mesmo assim. */
    }
    drop(session);
    setClosing(null);
  };
  const reopen = (session: ResumeSession) => {
    if (!session.origin) return;
    try {
      sessionStorage.setItem("pcac-origin", session.origin);
    } catch {
      /* Sem armazenamento, o painel abre com todas as origens. */
    }
  };

  if (!sessions.length) return null;
  const exam = closing?.kind === "simulator";
  const more = sessions.length - 1;
  return (
    <section className="pq" aria-label="Questões que você deixou no meio">
      <ul>
        {(open ? sessions : sessions.slice(0, 1)).map((s, i) => (
          <li key={keyOf(s)}>
            <CirclePause aria-hidden="true" className="pq-icon" />
            <p>
              <b className="pq-badge">Em andamento</b>
              <span>
                Você parou na questão {s.position} de {s.total}
              </span>
              <b title={s.title}>{s.title}</b>
              <small>{when(s, now)}</small>
            </p>
            {i === 0 && more > 0 && (
              <button type="button" className="pq-more" aria-expanded={open} onClick={() => setOpen(!open)}>
                {open ? "Ver menos" : `Mais ${more}`} <ChevronDown aria-hidden="true" />
              </button>
            )}
            <Link to={s.to} search={s.search as never} onClick={() => reopen(s)} className="pq-go">
              {s.unsavedResult ? "Salvar resultado" : "Continuar"} <ArrowRight aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="pq-x"
              onClick={() => dismiss(s)}
              title={s.storageKey ? "Dispensar aviso" : s.kind === "simulator" ? "Fechar esta prova" : "Fechar este treino"}
              aria-label={`${s.storageKey ? "Dispensar aviso" : s.kind === "simulator" ? "Fechar esta prova" : "Fechar este treino"}: ${s.title}`}
            >
              <X aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={closing !== null} onOpenChange={(isOpen) => !isOpen && setClosing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{exam ? "Fechar esta prova?" : "Fechar este treino?"}</DialogTitle>
            <DialogDescription>
              {exam
                ? "A prova em andamento será descartada e o tempo deixa de contar. O que você já respondeu antes continua no seu histórico."
                : "Você deixa de ver a opção de continuar. As questões que já respondeu continuam no seu histórico e nas suas métricas."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setClosing(null)}>
              Manter aberto
            </Button>
            <Button type="button" onClick={() => closing && discard(closing)}>
              Fechar {exam ? "prova" : "treino"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
