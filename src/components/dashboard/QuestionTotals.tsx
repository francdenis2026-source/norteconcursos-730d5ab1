import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Database, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { usePlatformQuestionSummary } from "@/hooks/usePlatformQuestionSummary";
import {
  parsePlatformQuestionSummary,
  QUESTION_COUNT_LABELS,
  type PlatformQuestionSummary,
} from "@/lib/platformQuestionSummary";
import { useQuestionCatalog } from "@/hooks/useQuestionCatalog";
import { reviewedQuestionBank } from "@/lib/questionBank";

const fmt = (value: number) => value.toLocaleString("pt-BR");

/**
 * Últimos valores conhecidos, guardados no aparelho para os contadores nunca
 * abrirem vazios ("—") numa visita seguinte. A chave do resumo global é a
 * MESMA de PlatformQuestionCounts.tsx (mesmo dado, um alimenta o outro).
 * "Revisadas com exemplo" vem do catálogo do aluno, então a chave leva o
 * userId: num aparelho compartilhado, ninguém vê a contagem de outra conta.
 * Só valores reais são gravados; quando a query/catálogo resolve, o dado
 * real substitui o guardado.
 */
const SUMMARY_CACHE_KEY = "norte:platform-question-summary:v1";
const reviewedCacheKey = (userId: string) => `norte:question-totals:reviewed:v1:${userId}`;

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

function useLastKnownReviewed(
  reviewed: number,
  ready: boolean,
  enabled: boolean,
  userId: string | undefined,
): number | undefined {
  const [cached, setCached] = useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    setCached(null);
    if (!userId) return;
    try {
      const raw = window.localStorage.getItem(reviewedCacheKey(userId));
      const value: unknown = raw ? JSON.parse(raw) : null;
      if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) {
        setCached(value);
      }
    } catch {
      // Cache ilegível é ignorado; o esqueleto cobre a espera.
    }
  }, [userId]);

  useEffect(() => {
    if (!ready || !userId) return;
    setCached(reviewed);
    try {
      window.localStorage.setItem(reviewedCacheKey(userId), JSON.stringify(reviewed));
    } catch {
      // Sem armazenamento (modo privado/cota), o contador segue só com o catálogo.
    }
  }, [ready, reviewed, userId]);

  if (ready) return reviewed;
  return enabled ? (cached ?? undefined) : undefined;
}

type Props = {
  enabled: boolean;
  userId: string | undefined;
  className?: string;
};

export function QuestionTotals({ enabled, userId, className }: Props) {
  const { data, isPending, isError, refetch } = usePlatformQuestionSummary(enabled);
  const catalog = useQuestionCatalog(userId, enabled);
  const reviewed = useMemo(() => reviewedQuestionBank(catalog.catalog).length, [catalog.catalog]);
  // Valores exibidos: dado real quando disponível; antes disso, o último
  // valor conhecido guardado no aparelho (nunca um número inventado).
  const displayed = useLastKnownSummary(data, enabled);
  const reviewedReady = !catalog.loading && !catalog.error;
  const displayedReviewed = useLastKnownReviewed(reviewed, reviewedReady, enabled, userId);
  const loading = enabled && isPending && !displayed;
  const raw = displayed?.registered ?? 0;
  const eligiblePct = raw
    ? Math.min(100, Math.round(((displayed?.available ?? 0) / raw) * 100))
    : 0;
  const reviewedPct = raw ? Math.min(100, Math.round(((displayedReviewed ?? 0) / raw) * 100)) : 0;

  return (
    <section className={`acervo ${className ?? ""}`} aria-label="Total de questões da plataforma">
      <header className="acervo__head">
        <div>
          <span className="mono-label">Acervo da plataforma</span>
          <h2>Questões na plataforma</h2>
        </div>
        <Link to="/dashboard/question-bank" className="acervo__link no-print">
          Explorar o banco <ArrowRight />
        </Link>
      </header>

      <div className="acervo__grid">
        <Stat
          icon={Database}
          label={QUESTION_COUNT_LABELS.registered}
          value={displayed ? fmt(displayed.registered) : undefined}
          loading={loading}
          text="Todas as questões cadastradas, oficiais e autorais, antes de qualquer filtro."
        />
        <Stat
          icon={ShieldCheck}
          label={QUESTION_COUNT_LABELS.available}
          value={displayed ? fmt(displayed.available) : undefined}
          loading={loading}
          tone="signal"
          text="Mesmo resumo global da homepage, antes dos filtros de estudo."
        />
        <Stat
          icon={BadgeCheck}
          label={QUESTION_COUNT_LABELS.reviewed}
          value={displayedReviewed !== undefined ? fmt(displayedReviewed) : undefined}
          loading={enabled && catalog.loading && displayedReviewed === undefined}
          tone="brass"
          text="Explicação didática com exemplo do dia a dia e fonte oficial verificada."
        />
      </div>

      <div className="acervo__meter" aria-hidden="true">
        <i className="acervo__meter-raw" />
        <i className="acervo__meter-eligible" style={{ width: `${eligiblePct}%` }} />
        <i className="acervo__meter-reviewed" style={{ width: `${reviewedPct}%` }} />
      </div>
      <p className="acervo__legend">
        {!enabled && "Entre na sua conta para ver os totais do acervo."}
        {(isError || catalog.error) && (
          <>
            Não foi possível carregar os totais.{" "}
            <button
              type="button"
              onClick={() => {
                void refetch();
                void catalog.reload();
              }}
            >
              Tentar novamente
            </button>
          </>
        )}
        {data && !catalog.loading && !catalog.error && (
          <>
            Disponíveis e total cadastrado usam o mesmo resumo da homepage. {fmt(reviewed)} questões
            do catálogo têm revisão didática com exemplo ({reviewedPct}% do total cadastrado). Itens
            em conferência e registros compartilhados entre cargos podem ficar fora da seleção de
            treino.
          </>
        )}
      </p>
    </section>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  text,
  loading,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string | undefined;
  text: string;
  loading: boolean;
  tone?: "signal" | "brass";
}) {
  return (
    <div className="acervo__stat" data-tone={tone}>
      <span className="acervo__label">
        <Icon /> {label}
      </span>
      {loading ? (
        // Esqueleto de largura fixa (sem "—"): ocupa o espaço do número para
        // o cartão não saltar quando o valor chegar. O estilo inline garante
        // largura/visibilidade mesmo com o CSS atual de .acervo__skeleton.
        <strong
          className="acervo__skeleton"
          aria-busy="true"
          style={{ width: "auto", height: "auto", lineHeight: 1 }}
        >
          <span className="sr-only">Carregando…</span>
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: "5.5ch",
              maxWidth: "100%",
              height: "0.72em",
              borderRadius: 8,
              background: "currentColor",
              opacity: 0.14,
              verticalAlign: "middle",
            }}
          />
        </strong>
      ) : (
        // Só resta "—" fora do carregamento (erro/desabilitado sem cache).
        <strong className="tabular">{value ?? "—"}</strong>
      )}
      <small>{text}</small>
    </div>
  );
}
