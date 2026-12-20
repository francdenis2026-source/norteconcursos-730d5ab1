import { useEffect, useLayoutEffect, useState } from "react";
import type { CSSProperties, MouseEventHandler } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, Database, RefreshCw, ShieldCheck } from "lucide-react";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import {
  parsePlatformQuestionSummary,
  QUESTION_COUNT_LABELS,
  type PlatformQuestionSummary,
} from "@/lib/platformQuestionSummary";
import "@/styles/platform-question-counts.css";

/**
 * Último resumo global conhecido, guardado no aparelho para o contador nunca
 * abrir vazio ("—") numa visita seguinte. A MESMA chave é usada em
 * QuestionTotals.tsx: os dois componentes exibem o mesmo resumo global, então
 * quem carregar primeiro alimenta o outro. Só o valor real da query é
 * gravado; quando ela resolve, o dado real substitui o guardado.
 */
const SUMMARY_CACHE_KEY = "norte:platform-question-summary:v1";

// No servidor usa useEffect (sem aviso de SSR); no cliente, useLayoutEffect
// lê o cache antes da primeira pintura, sem divergência de hidratação —
// o estado inicial é sempre `null`, igual ao HTML do servidor.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function readCachedSummary(): PlatformQuestionSummary | null {
  try {
    const raw = window.localStorage.getItem(SUMMARY_CACHE_KEY);
    // parsePlatformQuestionSummary valida inteiros >= 0 e available <= registered;
    // cache corrompido/antigo é descartado em vez de exibir número inventado.
    return raw ? parsePlatformQuestionSummary(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function useLastKnownSummary(
  data: PlatformQuestionSummary | undefined,
  enabled: boolean,
): PlatformQuestionSummary | undefined {
  const [cached, setCached] = useState<PlatformQuestionSummary | null>(null);

  useIsomorphicLayoutEffect(() => {
    setCached(readCachedSummary());
  }, []);

  useEffect(() => {
    if (!data) return;
    setCached(data);
    try {
      window.localStorage.setItem(SUMMARY_CACHE_KEY, JSON.stringify(data));
    } catch {
      // Sem armazenamento (modo privado/cota), o contador segue só com a query.
    }
  }, [data]);

  // Dado real sempre vence. O guardado só aparece enquanto a query carrega
  // (e apenas se ela estiver habilitada, preservando o comportamento atual).
  return data ?? (enabled ? (cached ?? undefined) : undefined);
}

type Props = {
  enabled?: boolean;
  compact?: boolean;
  reviewed?: number;
  onExplore?: MouseEventHandler<HTMLButtonElement>;
};
export function PlatformQuestionCounts({
  enabled = true,
  compact = false,
  reviewed,
  onExplore,
}: Props) {
  const summary = usePlatformQuestionSummary(enabled);
  const displayed = useLastKnownSummary(summary.data, enabled);
  const metrics = [
    {
      kind: "registered",
      icon: Database,
      value: displayed?.registered,
      hint: "Oficiais e autorais · Concursos + ENEM",
    },
    {
      kind: "available",
      icon: ShieldCheck,
      value: displayed?.available,
      hint: "Publicadas e liberadas para estudo",
    },
    ...(reviewed === undefined
      ? []
      : [
          {
            kind: "reviewed" as const,
            icon: BadgeCheck,
            value: reviewed,
            hint: "Com explicação e exemplo · no catálogo de treino",
          },
        ]),
  ] as const;
  return (
    <section
      className={`platform-question-counts${compact ? " platform-question-counts--compact" : ""}`}
      aria-label="Resumo global de questões"
    >
      <header>
        <h2>Acervo da plataforma</h2>
        <span>Concursos públicos e ENEM</span>
        <button
          type="button"
          onClick={() => void summary.refetch()}
          disabled={summary.isFetching}
          aria-label="Atualizar totais de questões"
        >
          <RefreshCw aria-hidden="true" />
        </button>
      </header>
      <div className="platform-question-counts__grid" data-columns={metrics.length}>
        {metrics.map(({ kind, icon: Icon, value, hint }) => {
          const content = (
            <>
              <span>
                <Icon aria-hidden="true" />
                {QUESTION_COUNT_LABELS[kind]}
              </span>
              <strong aria-busy={value === undefined && summary.isPending}>
                {value !== undefined ? (
                  value.toLocaleString("pt-BR")
                ) : summary.isPending ? (
                  // Esqueleto de largura fixa (sem "—"): ocupa o espaço do
                  // número para o cartão não saltar quando o valor chegar.
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-block",
                      width: "5.5ch",
                      maxWidth: "100%",
                      height: "0.72em",
                      borderRadius: 6,
                      background: "currentColor",
                      opacity: 0.18,
                      verticalAlign: "middle",
                    }}
                  />
                ) : (
                  // Só resta "—" fora do carregamento (erro sem cache anterior).
                  "—"
                )}
              </strong>
              <small>
                {hint}
                <ArrowUpRight aria-hidden="true" />
              </small>
              {kind === "available" && displayed && displayed.registered > 0 ? (
                <i
                  className="pqc-share"
                  aria-hidden="true"
                  style={
                    {
                      "--share": `${Math.min(100, Math.round((displayed.available / displayed.registered) * 100))}%`,
                    } as CSSProperties
                  }
                />
              ) : null}
            </>
          );
          const label = `${QUESTION_COUNT_LABELS[kind]}: ${value === undefined ? "indisponível" : value.toLocaleString("pt-BR")}. Ver acervo`;
          return onExplore ? (
            <button
              key={kind}
              type="button"
              data-count-kind={kind}
              aria-label={label}
              aria-haspopup="dialog"
              onClick={onExplore}
            >
              {content}
            </button>
          ) : (
            <Link
              key={kind}
              to="/dashboard/question-bank"
              data-count-kind={kind}
              aria-label={label}
            >
              {content}
            </Link>
          );
        })}
      </div>
      {summary.isError && (
        <p role="status">
          Não foi possível atualizar os totais.
          {displayed
            ? " Exibindo a última contagem recebida."
            : " Use o botão atualizar para tentar novamente."}
        </p>
      )}
    </section>
  );
}
