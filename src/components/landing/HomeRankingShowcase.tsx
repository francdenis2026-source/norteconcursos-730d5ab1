import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { ArrowRight, Crown, RefreshCw, Star } from "lucide-react";
import { MedalEmblem } from "@/components/dashboard/RankEmblems";
import { formatActivityDate, formatActivityMoment } from "@/lib/activityDate";
import { supabase } from "@/integrations/supabase/client";

type Candidate = {
  rank_position: number;
  display_name: string;
  points: number;
  accuracy: number;
  questions: number;
  simulators: number;
  stars: number;
  study_seconds?: number;
  strengths?: unknown;
  subjects?: unknown;
  last_access?: string | null;
  last_answer?: string | null;
  last_access_at?: string | null;
  last_answer_at?: string | null;
};
type Row = Candidate;
const CACHE_KEY = "norte:ranking-home:v1";
const isCount = (v: unknown) => Number.isInteger(v) && (v as number) >= 0;
const isRow = (r: Row) =>
  !!r &&
  Number.isInteger(r.rank_position) &&
  r.rank_position > 0 &&
  typeof r.display_name === "string" &&
  r.display_name.trim().length > 0 &&
  [r.points, r.accuracy, r.questions, r.simulators, r.stars].every(isCount) &&
  r.accuracy <= 100 &&
  r.stars <= 5;
const number = new Intl.NumberFormat("pt-BR");
const REFRESH_MS = 30 * 60 * 1000;
const MIN_SHOWCASE_POINTS = 50;

const Stars = ({ n }: { n: number }) => (
  <span className="nh-stars" aria-label={`${n} de 5 estrelas`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} aria-hidden="true" data-on={i <= n} />
    ))}
  </span>
);

import { parseStrengths } from "@/components/ranking/StrengthBars";
import { RankingPodiumModal } from "@/components/landing/RankingPodiumModal";
import "@/styles/ranking-sophistication.css";

export function HomeRankingShowcase({ anchorId }: { anchorId?: string }) {
  const [candidates, setCandidates] = useState<Candidate[] | null>(null);
  const [attempt, retry] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  const [updated, setUpdated] = useState<Date | null>(null);
  const [open, setOpen] = useState<Candidate | null>(null);
  useEffect(() => {
    let alive = true;
    let lastLoadedAt = 0;
    const rpc = (name: string) => supabase.rpc(name as never) as unknown as PromiseLike<{ data: unknown; error: unknown }>;

    function show(rows: Row[], when: Date) {
      const valid = rows
        .filter(isRow)
        .filter((r) => r.points >= MIN_SHOWCASE_POINTS)
        .sort((x, y) => x.rank_position - y.rank_position)
        .slice(0, 4);
      setCandidates(valid);
      setUpdated(when);
      setUnavailable(false);
    }

    async function load() {
      // Resumo pronto: pontos, matérias e último acesso vêm na mesma linha do aluno.
      const home = await rpc("get_public_ranking_home");
      if (!alive) return false;
      let rows: unknown = home.data;
      let when = new Date();
      if (home.error || !Array.isArray(rows) || rows.length === 0) {
        // Banco ainda sem o resumo: só a classificação. As matérias antigas são unidas pela posição
        // e podem pertencer a outro aluno, então não são exibidas.
        const old = await rpc("get_public_ranking_showcase");
        if (!alive) return false;
        if (old.error || !Array.isArray(old.data)) {
          setUnavailable(true);
          return false;
        }
        rows = old.data;
      } else {
        const stamp = Date.parse((rows as { updated_at?: string }[])[0]?.updated_at ?? "");
        if (Number.isFinite(stamp)) when = new Date(stamp);
        // Hora exata do último acesso e da última questão (função nova; sem ela, fica só a data).
        const times = await rpc("get_public_ranking_home_times");
        if (!alive) return false;
        if (!times.error && Array.isArray(times.data)) {
          const byPos = new Map((times.data as { rank_position: number; last_access_at: string | null; last_answer_at: string | null }[]).map((t) => [Number(t.rank_position), t]));
          rows = (rows as Row[]).map((r) => {
            const t = byPos.get(Number(r.rank_position));
            return t ? { ...r, last_access_at: t.last_access_at, last_answer_at: t.last_answer_at } : r;
          });
        }
      }
      show(rows as Row[], when);
      lastLoadedAt = Date.now();
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ at: when.getTime(), rows }));
      } catch {
        /* armazenamento indisponível: segue sem cópia local */
      }
      return !home.error;
    }

    async function reload() {
      const snapshot = await load();
      if (!alive || !snapshot) return;
      // Renova em segundo plano; a tela já está pronta.
      const { data: changed, error } = await rpc("refresh_public_ranking_home");
      if (alive && !error && changed === true) void load();
    }

    // Última classificação conhecida aparece na hora, enquanto a atual chega.
    try {
      const saved = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null") as { at: number; rows: Row[] } | null;
      if (saved && Array.isArray(saved.rows) && Date.now() - saved.at < 7 * 86_400_000) show(saved.rows, new Date(saved.at));
    } catch {
      /* cópia inválida: ignora */
    }
    void reload();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") void reload();
    }, REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() - lastLoadedAt >= REFRESH_MS) void reload();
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
  const first = list[0];
  const chasers = list.slice(1);
  const best = (c: Candidate) => parseStrengths(c.strengths)[0];
  const rankingSearch = { section: "general", period: "all", page: 1, size: 20, q: "" } as const;
  return (
    <section id={anchorId} className="nh-rank" aria-labelledby={titleId}>
      {first && (
        <button
          type="button"
          className="nh-leader"
          aria-haspopup="dialog"
          onClick={() => setOpen(first)}
          aria-label={`${first.display_name.trim()}, 1º lugar com ${number.format(first.points)} pontos e ${first.accuracy}% de acerto. Ver perfil`}
        >
          <img src="/media/hero/careers-team.webp" alt="" loading="lazy" decoding="async" />
          <Crown className="rk-crown" aria-hidden="true" strokeWidth={2.25} />
          <MedalEmblem tier="gold" label={1} size={104} />
          <span className="nh-leader__who">
            <small>Na liderança</small>
            <strong>{first.display_name.trim()}</strong>
            <Stars n={first.stars} />
          </span>
          <span className="nh-leader__points">
            <b>{number.format(first.points)}</b> pontos
          </span>
          <span className="nh-leader__facts">
            <span>
              <b>{first.accuracy}%</b> de acerto
            </span>
            <span>
              <b>{number.format(first.questions)}</b> questões
            </span>
            {formatActivityDate(first.last_access) && <span>Último acesso {formatActivityMoment(first.last_access_at, first.last_access)}</span>}
            {best(first) && (
              <span>
                <b>{best(first)!.pct}%</b> em {best(first)!.s}
              </span>
            )}
          </span>
        </button>
      )}
      <div className="nh-chase">
        <header>
          <h2 id={titleId}>Ranking geral</h2>
          <p>
            Quem mais avançou na plataforma, contando só questões válidas e sem repetir questão.
            {updated && (
              <>
                {" "}
                <span className="nh-live" aria-hidden="true" />
                Atualizado às {updated.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Rio_Branco" })}, horário do Acre.
              </>
            )}
          </p>
        </header>
        {chasers.length > 0 && (
          <ol>
            {chasers.map((c, i) => {
              const pos = c.rank_position;
              const name = c.display_name.trim();
              const top = best(c);
              return (
                <li key={`${pos}-${name}-${i}`}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setOpen(c)}
                    aria-label={`${pos}º lugar, ${name}, ${number.format(c.points)} pontos, ${c.accuracy}% de acerto. Ver perfil`}
                  >
                    <span className="nh-chase__pos" aria-hidden="true">
                      {pos <= 3 ? (
                        <MedalEmblem
                          tier={pos === 2 ? "silver" : pos === 3 ? "bronze" : "gold"}
                          label={pos}
                          size={52}
                        />
                      ) : (
                        `${pos}º`
                      )}
                    </span>
                    <span className="nh-chase__who">
                      <strong>{name}</strong>
                      <small>
                        {c.accuracy}% em {number.format(c.questions)} questões
                        {top && <span>, destaque em {top.s}</span>}
                        {formatActivityDate(c.last_access) && <em>Último acesso {formatActivityMoment(c.last_access_at, c.last_access)}</em>}
                      </small>
                      <i aria-hidden="true">
                        <i
                          style={{
                            width: `${leader ? Math.max(4, (c.points / leader) * 100) : 0}%`,
                          }}
                        />
                      </i>
                    </span>
                    <span className="nh-chase__points">
                      <b>{number.format(c.points)}</b> pts
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        )}
        {(!list.length || unavailable) && (
          <div className="nh-rank__status" role="status">
            <p>{list.length ? "Exibindo a última classificação disponível." : emptyMessage}</p>
            {unavailable && (
              <button
                type="button"
                className="nh-btn"
                onClick={() => {
                  setUnavailable(false);
                  retry((n) => n + 1);
                }}
              >
                <RefreshCw aria-hidden="true" /> Tentar novamente
              </button>
            )}
          </div>
        )}
        <footer>
          <Link to="/dashboard/ranking" search={rankingSearch} className="nh-btn nh-btn--gold">
            Ver ranking completo <ArrowRight aria-hidden="true" />
          </Link>
          <details>
            <summary>Como funciona a classificação?</summary>
            <p>
              Nesta vitrine aparecem até quatro candidatos com pelo menos {MIN_SHOWCASE_POINTS}{" "}
              pontos válidos. Questão repetida não soma ponto: vale o acerto inédito. Em caso de
              empate, a ordem considera a taxa de acertos, o número de acertos, as questões
              válidas e os pontos de simulados; persistindo a igualdade, os candidatos dividem a
              mesma posição.
            </p>
          </details>
        </footer>
      </div>
      <RankingPodiumModal
        candidate={open}
        strengths={open ? parseStrengths(open.strengths) : []}
        subjects={open ? parseStrengths(open.subjects) : []}
        leaderPoints={leader}
        lastActivity={open?.last_access ?? null}
        lastAnswer={open?.last_answer ?? null}
        lastActivityAt={open?.last_access_at ?? null}
        lastAnswerAt={open?.last_answer_at ?? null}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
