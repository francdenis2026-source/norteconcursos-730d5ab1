import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { ArrowRight, ChevronRight, RefreshCw, Star } from "lucide-react";
import { MedalEmblem, TrophyEmblem } from "@/components/dashboard/RankEmblems";
import { supabase } from "@/integrations/supabase/client";

import "./HomeRankingArena.css";

type Candidate = {
  rank_position: number;
  display_name: string;
  points: number;
  accuracy: number;
  questions: number;
  simulators: number;
  stars: number;
};
const number = new Intl.NumberFormat("pt-BR");
const REFRESH_MS = 30 * 60 * 1000;
const MIN_SHOWCASE_POINTS = 50;

const Stars = ({ n }: { n: number }) => (
  <span className="league-stars" aria-label={`${n} de 5 estrelas`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} aria-hidden="true" data-on={i <= n} />
    ))}
  </span>
);

import { parseStrengths, type Strength } from "@/components/ranking/StrengthBars";
import { RankingPodiumModal } from "@/components/landing/RankingPodiumModal";

export function HomeRankingShowcase({ anchorId }: { anchorId?: string }) {
  const [candidates, setCandidates] = useState<Candidate[] | null>(null);
  const [attempt, retry] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const [updated, setUpdated] = useState<Date | null>(null);
  const [strengths, setStrengths] = useState<Record<number, Strength[]>>({});
  const [subjects, setSubjects] = useState<Record<number, Strength[]>>({});
  const [activity, setActivity] = useState<Record<number, string>>({});
  const [open, setOpen] = useState<Candidate | null>(null);
  useEffect(() => {
    let alive = true;
    let lastLoadedAt = 0;
    async function reload() {
      const { data, error } = await supabase.rpc("get_public_ranking_showcase");
      if (!alive) return;
      if (error || !Array.isArray(data)) {
        setUnavailable(true);
        return;
      }
      const valid = (data as Candidate[])
        .filter(
          (r) =>
            Number.isInteger(r.rank_position) &&
            r.rank_position > 0 &&
            typeof r.display_name === "string" &&
            r.display_name.trim().length > 0 &&
            Number.isInteger(r.points) &&
            r.points >= MIN_SHOWCASE_POINTS &&
            Number.isInteger(r.accuracy) &&
            r.accuracy >= 0 &&
            r.accuracy <= 100 &&
            Number.isInteger(r.questions) &&
            r.questions >= 0 &&
            Number.isInteger(r.simulators) &&
            r.simulators >= 0 &&
            Number.isInteger(r.stars) &&
            r.stars >= 0 &&
            r.stars <= 5,
        )
        .sort((a, b) => a.rank_position - b.rank_position)
        .slice(0, 4);
      setCandidates(valid);
      // Pontos fortes: opcional; se a função ainda não existir no banco, os cartões ficam como antes.
      void supabase
        .rpc("get_public_ranking_strengths" as never)
        .then(({ data: st, error: stErr }) => {
          if (!alive || stErr || !Array.isArray(st)) return;
          const map: Record<number, Strength[]> = {};
          const all: Record<number, Strength[]> = {};
          const act: Record<number, string> = {};
          for (const row of st as {
            rank_position: number;
            strengths: unknown;
            subjects?: unknown;
            last_activity?: string | null;
          }[]) {
            if (!Number.isInteger(row.rank_position) || map[row.rank_position]) continue;
            map[row.rank_position] = parseStrengths(row.strengths);
            all[row.rank_position] = parseStrengths(row.subjects);
            if (typeof row.last_activity === "string") act[row.rank_position] = row.last_activity;
          }
          setStrengths(map);
          setSubjects(all);
          setActivity(act);
        });
      setUnavailable(false);
      const now = new Date();
      lastLoadedAt = now.getTime();
      setUpdated(now);
    }
    void reload();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") void reload();
    }, REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - lastLoadedAt >= REFRESH_MS)
        void reload();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [attempt]);

  const emptyMessage = unavailable
    ? "O ranking está temporariamente indisponível."
    : candidates
      ? `Os candidatos aparecerão aqui quando alcançarem pelo menos ${MIN_SHOWCASE_POINTS} pontos.`
      : "Consultando a classificação da plataforma…";
  const titleId = `${anchorId ?? "home-ranking"}-title`;
  const list = candidates ?? [];
  const leader = list[0]?.points ?? 0;
  const rankingSearch = { section: "general", period: "all", page: 1, size: 20, q: "" } as const;
  return (
    <section id={anchorId} className="north-league" aria-labelledby={titleId}>
      <header>
        <img src="/media/hero/careers-team.webp" alt="" loading="lazy" decoding="async" />
        <TrophyEmblem size={56} />
        <small>Arena Norte</small>
        <h2 id={titleId}>Ranking geral</h2>
        <p>Conheça os destaques da comunidade e veja em quais disciplinas eles se saem melhor.</p>
        <Link to="/dashboard/ranking" search={rankingSearch}>
          Ver ranking completo <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </header>
      <section className="league-board" aria-label="Classificação por pontos">
        <header>
          <h3>Destaques da plataforma</h3>
          {updated && (
            <small>
              Atualizado às{" "}
              {updated.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "America/Rio_Branco",
              })}{" "}
              · Acre
            </small>
          )}
        </header>
        {list.length > 0 && (
          <ol>
            {list.map((c, i) => {
              const pos = c.rank_position;
              const name = c.display_name.trim();
              return (
                <li key={`${pos}-${name}-${i}`} data-place={pos}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setOpen(c)}
                    aria-label={`${pos}º lugar, ${name}, ${number.format(c.points)} pontos, ${c.accuracy}% de acerto. Ver detalhes`}
                  >
                    <figure aria-hidden="true">
                      {pos <= 3 ? (
                        <MedalEmblem
                          tier={pos === 1 ? "gold" : pos === 2 ? "silver" : "bronze"}
                          label={pos}
                          size={44}
                        />
                      ) : (
                        <b>{pos}º</b>
                      )}
                    </figure>
                    <strong>{name}</strong>
                    <Stars n={c.stars} />
                    <small>
                      {number.format(c.questions)} questões · {c.accuracy}% de acerto ·{" "}
                      {number.format(c.simulators)} simulados
                    </small>
                    <b>
                      {number.format(c.points)} <small>pts</small>
                    </b>
                    <ChevronRight size={17} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ol>
        )}
        {(!list.length || unavailable) && (
          <section className="league-status" role="status">
            <p>{list.length ? "Exibindo a última classificação disponível." : emptyMessage}</p>
            {unavailable && (
              <button
                type="button"
                onClick={() => {
                  setUnavailable(false);
                  retry((n) => n + 1);
                }}
              >
                <RefreshCw size={15} /> Tentar novamente
              </button>
            )}
          </section>
        )}
        <details>
          <summary>Como funciona a classificação?</summary>
          <p>
            Esta página mostra até quatro candidatos com pelo menos {MIN_SHOWCASE_POINTS} pontos
            válidos. Repetir uma questão não soma pontos. Em caso de empate, contam a taxa de
            acertos, o número de acertos, as questões válidas e os pontos de simulados. Se o empate
            persistir, os candidatos dividem a posição.
          </p>
        </details>
      </section>
      <RankingPodiumModal
        candidate={open}
        strengths={open ? (strengths[open.rank_position] ?? []) : []}
        subjects={open ? (subjects[open.rank_position] ?? []) : []}
        leaderPoints={leader}
        lastActivity={open ? (activity[open.rank_position] ?? null) : null}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
