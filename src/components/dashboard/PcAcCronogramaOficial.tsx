import { CalendarClock, ExternalLink, Info } from "lucide-react";
import {
  PCAC_CRONOGRAMA_FONTE,
  PCAC_MARCOS,
  fmtMarco,
  type PcacMarco,
} from "@/data/pcacCronograma";

function endOf(m: PcacMarco) {
  return new Date(`${m.to ?? m.from}T23:59:59-05:00`).getTime();
}

/** Cronograma oficial retificado do concurso, retrátil: fechado mostra só o próximo marco. */
export function PcAcCronogramaOficial() {
  const now = Date.now();
  const ordered = [...PCAC_MARCOS].sort(
    (a, b) => new Date(a.from).getTime() - new Date(b.from).getTime(),
  );
  const nextMarco = ordered.find((m) => endOf(m) >= now);
  const next = nextMarco?.id;
  return (
    <details className="mb-4 rounded-xl border border-border bg-card text-card-foreground">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 p-3">
        <span className="flex min-w-0 items-center gap-2 text-sm font-semibold">
          <CalendarClock aria-hidden="true" className="h-4 w-4 shrink-0" />
          Cronograma oficial
          {nextMarco && (
            <span className="truncate font-normal text-muted-foreground">
              · próximo: {nextMarco.label} em {fmtMarco(nextMarco)}
            </span>
          )}
        </span>
        <span className="shrink-0 text-xs font-medium text-primary">Ver todos os marcos</span>
      </summary>
      <div className="border-t border-border p-4 pt-3">
        <header className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            Retificado em 11/12/2026 pela SEAD e pela PCAC · banca IDECAN
          </p>
          <a
            href={PCAC_CRONOGRAMA_FONTE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium underline underline-offset-2"
          >
            Área do Candidato (IDECAN) <ExternalLink aria-hidden="true" className="h-3 w-3" />
          </a>
        </header>
        <p className="mb-3 flex gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 text-sm">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <span>
            <strong>Inscrições prorrogadas até 14/01/2027</strong> e prova objetiva e discursiva
            em <strong>28/02/2027</strong>. Se você ia se inscrever até 14/12, ganhou um mês.
          </span>
        </p>
        <ol className="grid gap-1.5 sm:grid-cols-2">
          {ordered.map((m) => {
            const done = endOf(m) < now;
            const isNext = m.id === next;
            return (
              <li
                key={m.id}
                className={`rounded-lg border p-2.5 text-sm ${
                  isNext ? "border-primary bg-primary/10" : "border-border"
                } ${done ? "opacity-60" : ""}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium">{m.label}</span>
                  {isNext ? (
                    <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
                      Próximo
                    </span>
                  ) : done ? (
                    <span className="shrink-0 text-[11px] text-muted-foreground">Concluído</span>
                  ) : null}
                </div>
                <div className="tabular-nums">{fmtMarco(m)}</div>
                {m.was ? (
                  <div className="text-xs text-muted-foreground">Antes: {m.was}</div>
                ) : null}
                {m.note ? <div className="text-xs text-muted-foreground">{m.note}</div> : null}
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-xs text-muted-foreground">
          Datas conforme a retificação do cronograma. Os demais itens e subitens do edital de
          abertura permanecem como publicados. Confirme sempre no site da banca.
        </p>
      </div>
    </details>
  );
}
