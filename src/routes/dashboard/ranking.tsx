import "@/styles/ranking-compact.css";
import "@/styles/ranking-editorial.css";
import { StrengthBars, parseStrengths, mergeStrengthsBySubject, type Strength } from "@/components/ranking/StrengthBars";
import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flame,
  Loader2,
  Target,
  Medal,
  Star,
  Search,
  ChevronLeft,
  ChevronRight,
  LocateFixed,
  Users,
  RefreshCw,
  Trophy,
  CheckCircle2,
  Layers,
  PenLine,
  Scale,
  ArrowRight,
  Clock3,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/hooks/useDashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { TrophyEmblem } from "@/components/dashboard/RankEmblems";
import { LevelEmblem, MedalEmblem } from "@/components/dashboard/RankEmblems";
import { formatActivityDate, formatActivityExact } from "@/lib/activityDate";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  rankingSearch,
  rankingPositionPage,
  partialRankingPage,
  readRankingPage,
  type RankingEntry as Row,
  type RankingPageData,
  type RankingPeriod,
  hasScore,
  RANKING_MIN_POINTS,
  levelProgress,
  RANKING_LEVELS,
} from "@/lib/rankingPage";

function PrecisionRanking() {
  type Entry = { rank_position: number; display_name: string; questions: number; correct: number; accuracy: number };
  const [rows, setRows] = React.useState<Entry[] | null>(null);
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    let alive = true;
    void supabase.rpc("get_precision_ranking_v3" as never, { _limit: 20 } as never).then(({ data, error }) => {
      if (!alive) return;
      if (error) setFailed(true);
      else setRows((data ?? []) as Entry[]);
    }, () => { if (alive) setFailed(true); });
    return () => { alive = false; };
  }, []);
  return <section className="rka-card" aria-labelledby="precision-ranking-title">
    <h3 id="precision-ranking-title">Ranking de precisão</h3>
    <p className="rka-card__note">Percentual de acertos em pelo menos 50 questões válidas. Esta classificação não altera os pontos gerais.</p>
    {failed ? <p role="status">Classificação de precisão indisponível.</p> : rows === null ? <p role="status">Carregando precisão…</p> : !rows.length ? <p>Ainda não há candidatos com 50 questões válidas.</p> :
      <ol className="divide-y">{rows.map((r,i) => <li key={i} className="flex flex-wrap items-center gap-3 py-3">
        <span className="font-bold tabular-nums">{r.rank_position}º</span>
        <span className="min-w-0 flex-1"><strong>{r.display_name}</strong><small className="block text-muted-foreground">{r.correct.toLocaleString("pt-BR")} de {r.questions.toLocaleString("pt-BR")} acertos</small></span>
        <strong className="tabular-nums">{Number(r.accuracy).toLocaleString("pt-BR")}%</strong>
      </li>)}</ol>}
  </section>;
}

export const Route = createFileRoute("/dashboard/ranking")({
  validateSearch: rankingSearch,
  component: RankingPage,
});

const TABS = [
  [
    "general",
    "Geral",
    "Pontos por questões inéditas e simulados válidos. Precisão e constância geram recompensas.",
  ],
  ["questions", "Questões", "Pontos das questões do Treinador, conferidos com o gabarito oficial."],
  ["simulators", "Simulados", "Um ponto por acerto inédito válido em simulado concluído."],
] as const;

const PERIODS = [
  ["all", "Todo o período"],
  ["month", "Este mês"],
] as const;

interface Profile {
  display_name: string;
  stars: number;
  level_name: string;
  general_points: number;
  next_level_at: number | null;
  general_position: number;
  participants: number;
  question_points: number;
  simulator_points: number;
  study_points: number;
  flashcard_points: number;
  essay_points: number;
  consistency_points: number;
  study_hours: number;
  questions: number;
  accuracy: number;
  simulators: number;
  best_accuracy: number;
  streak: number;
  medals: string[];
}

/** 1º ouro, 2º prata, 3º bronze; depois, só o número. Sem pontuação: sem posição. */
function PositionBadge({ pos, scored }: { pos: number; scored: boolean }) {
  if (!scored)
    return (
      <span role="img" className="rank-badge rank-badge--none" aria-label="Sem posição: ainda sem pontuação">
        —
      </span>
    );
  const tier = pos === 1 ? "gold" : pos === 2 ? "silver" : pos === 3 ? "bronze" : null;
  if (!tier) return <span className="rank-badge">{pos}</span>;
  return (
    <span role="img" className={cn("rank-badge", `rank-badge--${tier}`)} aria-label={`${pos}º lugar`}>
      <MedalEmblem tier={tier} label={pos} size={44} />
    </span>
  );
}

const Stars = ({ n }: { n: number }) => (
  <span role="img" className="inline-flex" aria-label={`${n} de 5 estrelas`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={cn(
          "h-3 w-3",
          i <= n ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40",
        )}
      />
    ))}
  </span>
);

function ProfileDialog({ userId, ownId, onClose }: { userId: string | null; ownId?: string | undefined; onClose: () => void }) {
  const [p, setP] = React.useState<Profile | null | undefined>(undefined);
  const [strengths, setStrengths] = React.useState<Strength[]>([]);
  const [subjects, setSubjects] = React.useState<Strength[]>([]);
  const [lastActivity, setLastActivity] = React.useState<string | null>(null);
  const [lastAccessAt, setLastAccessAt] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!userId) return;
    let alive = true;
    setP(undefined);
    setStrengths([]);
    setSubjects([]);
    setLastActivity(null);
    setLastAccessAt(null);
    // Hora exata do último acesso (opcional: se a função ainda não existir no banco, a linha não aparece).
    void supabase.rpc("get_ranking_last_access_at" as never, { _user: userId } as never).then(({ data, error }) => {
      if (alive && !error && typeof data === "string") setLastAccessAt(data);
    });
    // Data da última resposta (só o dia): opcional.
    void supabase.rpc("get_ranking_last_activity" as never, { _user: userId } as never).then(({ data, error }) => {
      if (alive && !error && typeof data === "string") setLastActivity(data);
    });
    // Lista completa: opcional; se a função ainda não existir no banco, só os pontos fortes aparecem.
    void supabase.rpc("get_ranking_subjects" as never, { _user: userId } as never).then(({ data, error }) => {
      if (alive && !error) setSubjects(mergeStrengthsBySubject(parseStrengths(data)));
    });
    void supabase.rpc("get_ranking_strengths" as never, { _user: userId } as never).then(({ data, error }) => {
      if (alive && !error) setStrengths(mergeStrengthsBySubject(parseStrengths(data)));
    });
    void supabase
      .rpc("get_ranking_profile", { _user: userId })
      .maybeSingle()
      .then(({ data }) => {
        if (alive) setP((data as Profile | null) ?? null);
      });
    return () => {
      alive = false;
    };
  }, [userId]);
  const profileName = (p?.display_name ?? "?").trim();
  const firstGrapheme =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? (Array.from(new Intl.Segmenter("pt", { granularity: "grapheme" }).segment(profileName))[0]?.segment ?? "?")
      : (Array.from(profileName)[0] ?? "?");
  const initial = firstGrapheme.toUpperCase() || "?";
  const missing = p?.next_level_at ? Math.max(0, p.next_level_at - p.general_points) : 0;
  return (
    <Dialog open={!!userId} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="ranking-profile rkp">
        {p === undefined ? (
          <div className="rkx-skel" role="status" aria-label="Carregando perfil">
            <DialogTitle className="sr-only">Carregando perfil</DialogTitle>
            <div className="rkx-skel__head"><i className="rkx-skel__av" /><span><i style={{ width: "40%" }} /><i style={{ width: "60%" }} /></span><i className="rkx-skel__pos" /></div>
            <div className="rkx-skel__tiles">{[0, 1, 2, 3].map((n) => <i key={n} />)}</div>
            <i className="rkx-skel__block" />
          </div>
        ) : p === null ? (
          <DialogHeader className="p-6">
            <DialogTitle>Perfil indisponível</DialogTitle>
            <DialogDescription>Não foi possível carregar este candidato.</DialogDescription>
          </DialogHeader>
        ) : (
          (() => {
            const pct = p.next_level_at ? Math.min(100, Math.round((100 * p.general_points) / p.next_level_at)) : 100;
            const parts = [
              ["Questões", p.question_points, "q", CheckCircle2],
              ["Simulados", p.simulator_points, "s", Layers],
            ] as const;
            const sum = Math.max(1, parts.reduce((t, [, v]) => t + Math.max(0, Number(v) || 0), 0));
            const podium = p.general_position >= 1 && p.general_position <= 3 && p.general_points > 0;
            return (
              <div className="rkp-grid">
                <header className="rkp-hero">
                  <img src="/media/hero/norte-atmosphere.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                  <div
                    className="rkp-avatar"
                    style={{ "--p": pct } as React.CSSProperties}
                    role="img"
                    aria-label={`Progresso de nível: ${pct}%`}
                  >
                    <span>{initial}</span>
                  </div>
                  <DialogTitle className="rkp-name">{p.display_name}</DialogTitle>
                  <DialogDescription asChild>
                    <div className="rkp-level">
                      {p.general_points > 0 ? (
                        <>
                          <LevelEmblem stars={p.stars} size={20} />
                          <span>Nível {p.level_name}</span>
                          <Stars n={p.stars} />
                        </>
                      ) : (
                        <span>Abaixo do mínimo de {RANKING_MIN_POINTS} pontos</span>
                      )}
                    </div>
                  </DialogDescription>
                  <div role="img" className="rkp-pos" data-podium={podium ? p.general_position : undefined} aria-label={`${p.general_position}º lugar entre ${p.participants.toLocaleString("pt-BR")}`}>
                    <Trophy aria-hidden="true" />
                    <strong>{p.general_position}º</strong>
                    <small>de {p.participants}</small>
                  </div>
                  <div className="rkp-points">
                    <p>
                      <b>{p.general_points.toLocaleString("pt-BR")}</b> pontos
                    </p>
                    <div className="rkp-bar" aria-hidden="true">
                      <i style={{ width: `${pct}%` }} />
                    </div>
                    {formatActivityExact(lastAccessAt) && (
                      <small className="rkp-last">
                        Última vez na plataforma: <time dateTime={lastAccessAt ?? undefined}>{formatActivityExact(lastAccessAt)}</time>
                      </small>
                    )}
                    {formatActivityDate(lastActivity) && (
                      <small className="rkp-last">
                        Última questão respondida: <time dateTime={lastActivity ?? undefined}>{formatActivityDate(lastActivity)}</time>
                      </small>
                    )}
                    <small>
                      {p.next_level_at
                        ? `Faltam ${missing.toLocaleString("pt-BR")} pts para ${p.next_level_at.toLocaleString("pt-BR")} pts`
                        : "Nível máximo alcançado"}
                    </small>
                  </div>
                </header>

                <div className="rkp-body">
                  <dl className="rkp-tiles">
                    <div data-tone="green">
                      <span><CheckCircle2 aria-hidden="true" /></span>
                      <dt>Questões resolvidas</dt>
                      <dd>{p.questions.toLocaleString("pt-BR")}</dd>
                      <small>{p.questions ? `${Math.round(Number(p.accuracy))}% de acertos` : "Ainda sem respostas"}</small>
                    </div>
                    <div data-tone="blue">
                      <span><Layers aria-hidden="true" /></span>
                      <dt>Simulados</dt>
                      <dd>{p.simulators.toLocaleString("pt-BR")}</dd>
                      <small>{p.simulators ? `melhor ${Math.round(Number(p.best_accuracy))}%` : "Nenhum concluído"}</small>
                    </div>
                    <div data-tone="violet">
                      <span><Clock3 aria-hidden="true" /></span>
                      <dt>Horas de estudo</dt>
                      <dd>{p.study_hours.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} h</dd>
                      <small>dedicação total</small>
                    </div>
                    <div data-tone="orange">
                      <span><Flame aria-hidden="true" /></span>
                      <dt>Maior sequência</dt>
                      <dd>{p.streak}</dd>
                      <small>{p.streak === 1 ? "dia seguido" : "dias seguidos"}</small>
                    </div>
                  </dl>

                  {ownId && userId === ownId && (
                    <p className="rkp-errors">
                      <Link to="/dashboard/performance" search={{ aba: "erros" }} onClick={onClose}>
                        Ver minha análise de erros <ArrowRight aria-hidden="true" />
                      </Link>
                    </p>
                  )}

                  {strengths.length > 0 && (
                    <section className="rkp-section" aria-label="Pontos fortes">
                      <StrengthBars items={strengths} title="Pontos fortes · disciplinas com mais acertos" />
                    </section>
                  )}

                  {(() => {
                    const shown = new Set(strengths.map((s) => s.s.toLowerCase()));
                    const others = subjects.filter((s) => !shown.has(s.s.toLowerCase()));
                    return others.length > 0 ? (
                      <details className="rkp-section rkp-others rkx-more">
                        <summary>Outras matérias <em>{others.length}</em></summary>
                        <StrengthBars items={others} title="" />
                      </details>
                    ) : null;
                  })()}

                  <section className="rkp-section" aria-labelledby="rkp-points-title">
                    <h3 id="rkp-points-title">De onde vêm os pontos</h3>
                    <div className="rkp-stack" aria-hidden="true">
                      {parts.map(([label, v, key]) =>
                        Number(v) > 0 ? <i key={label} data-k={key} style={{ width: `${(Number(v) / sum) * 100}%` }} /> : null,
                      )}
                    </div>
                    <dl className="rkp-parts">
                      {parts.map(([label, v, key, Icon]) => (
                        <div key={label} data-k={key}>
                          <dt>
                            <Icon aria-hidden="true" /> {label}
                          </dt>
                          <dd>{Number(v).toLocaleString("pt-BR")}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="rkp-note">
                      Um acerto inédito válido sem ajuda vale um ponto. Erros, ajuda e repetições não somam nem descontam pontos.
                      Constância ({p.consistency_points.toLocaleString("pt-BR")} pts) e horas de estudo medem dedicação e não entram no total.
                    </p>
                  </section>

                  <section className="rkp-section" aria-labelledby="rkp-medals-title">
                    <h3 id="rkp-medals-title">
                      <Medal aria-hidden="true" /> Medalhas <span>{p.medals.length}</span>
                    </h3>
                    {p.medals.length ? (
                      <ul className="rkp-medals">
                        {p.medals.map((m, i) => (
                          <li key={`${m}-${i}`} style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
                            <Medal aria-hidden="true" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="rkp-note">Ainda sem medalhas.</p>
                    )}
                  </section>
                </div>
              </div>
            );
          })()
        )}
      </DialogContent>
    </Dialog>
  );
}

function Tile({ label, value, note }: { label: string; value: React.ReactNode; note: string }) {
  return (
    <div className="rounded-xl border bg-muted/30 px-3 py-2">
      <dt className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="text-lg font-black leading-tight tabular-nums">{value}</dd>
      <p className="truncate text-[11px] text-muted-foreground">{note}</p>
    </div>
  );
}

function RankingPage() {
  const { user, isLoading } = useAuthStatus();
  const real = !!user && user.id !== "demo-user";
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const kind = search.section;
  const period = search.period;
  const [query, setQuery] = React.useState(search.q);
  const [pageData, setPageData] = React.useState<RankingPageData | null>(null);
  const [loadError, setLoadError] = React.useState(false);
  const [reload, setReload] = React.useState(0);
  // Atualização automática: recarrega sem piscar a lista (só troca os dados quando chegam).
  const silentReloadRef = React.useRef(false);
  const [viewing, setViewing] = React.useState<string | null>(null);
  const [locating, setLocating] = React.useState(false);

  React.useEffect(() => {
    setQuery(search.q);
  }, [search.q]);
  React.useEffect(() => {
    if (query.trim() === search.q) return;
    const timer = window.setTimeout(() => {
      void navigate({
        search: { ...search, q: query.trim().slice(0, 100), page: 1 },
        replace: true,
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [query, search, navigate]);

  React.useEffect(() => {
    if (isLoading || !real) {
      setPageData(null);
      return;
    }
    let alive = true;
    const silent = silentReloadRef.current;
    silentReloadRef.current = false;
    if (!silent) {
      setPageData(null);
      setLoadError(false);
    }
    const load = async () => {
      const { data, error } = await supabase.rpc("get_ranking_page", {
        _kind: kind,
        _page: search.page,
        _page_size: search.size,
        _search: search.q,
        _period: period,
      });
      if (!alive) return;
      if (error && ["PGRST202", "42883"].includes(error.code)) {
        // Old databases remain usable, with an explicit partial-list notice.
        const legacy = await supabase.rpc("get_ranking_section", { _kind: kind, _limit: 100 });
        if (!alive) return;
        if (legacy.error) throw legacy.error;
        setPageData(
          partialRankingPage((legacy.data ?? []) as Row[], search.page, search.size, search.q),
        );
      } else {
        if (error || !data) throw error ?? new Error("Ranking unavailable");
        setPageData(readRankingPage(data));
      }
    };
    void load().catch(() => {
      if (alive && !silent) setLoadError(true);
    });
    return () => {
      alive = false;
    };
  }, [kind, period, real, isLoading, user?.id, search.page, search.size, search.q, reload]);

  React.useEffect(() => {
    if (isLoading || !real) return;
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      silentReloadRef.current = true;
      setReload((n) => n + 1);
    };
    const id = window.setInterval(refresh, 20_000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pcac-study-saved", refresh);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("pcac-study-saved", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [isLoading, real]);

  React.useEffect(() => {
    if (!locating || !pageData || !user) return;
    const row = document.getElementById(`ranking-${user.id}`);
    if (row) {
      row.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      row.focus({ preventScroll: true });
      setLocating(false);
    }
  }, [pageData, locating, user]);

  const rows = pageData?.entries;
  const me = pageData?.my_entry;
  const tab = TABS.find((t) => t[0] === kind)!;

  const lv = me && hasScore(me) ? levelProgress(me.points) : null;
  const leaderPoints = Math.max(1, ...(rows ?? []).filter(hasScore).map((r) => r.points));

  return (
    <div className="ranking-workspace rka rkx">
      <header className="rka-hero" aria-labelledby="ranking-page-title">
        <img className="rkx-bg" src="/media/hero/careers-team.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className="rka-hero__copy">
          <span className="rka-hero__trophy" aria-hidden="true">
            <TrophyEmblem size={40} />
          </span>
          <h1 id="ranking-page-title">
            Ranking <span>{tab[1].toLowerCase()}</span>
          </h1>
          <p className="rka-hero__desc">{tab[2]}</p>
          {pageData && !pageData.partial && (
            <p className="rka-chip">
              <Users aria-hidden="true" /> {pageData.participants.toLocaleString("pt-BR")} candidatos na disputa
            </p>
          )}
        </div>

        {real && pageData && !loadError && (
          <section className="rka-me" aria-label="Sua posição">
            <p className="rka-me__label">Sua posição</p>
            {me && hasScore(me) && lv ? (
              <>
                <div className="rka-me__main">
                  <div
                    className="rka-ring"
                    style={{ "--p": lv.percent } as React.CSSProperties}
                    role="img"
                    aria-label={`Progresso no nível ${lv.name}: ${lv.percent}%`}
                  >
                    <LevelEmblem stars={lv.stars} size={28} />
                  </div>
                  <div>
                    <p className="rka-me__pos">
                      {me.rank_position ? `${me.rank_position}º` : "—"}
                      <small>{me.points.toLocaleString("pt-BR")} pts</small>
                    </p>
                    <p className="rka-me__meta">
                      <Stars n={lv.stars} /> {lv.name} · {me.questions} questões · {me.accuracy}%
                    </p>
                  </div>
                </div>
                <p className="rka-me__next">
                  {lv.next
                    ? `Faltam ${lv.missing.toLocaleString("pt-BR")} pts para ${lv.next.name}`
                    : "Nível máximo alcançado"}
                </p>
                <div className="rka-me__actions">
                  {me.rank_position && !pageData.partial && (
                    <Button
                      size="sm"
                      onClick={() => {
                        setQuery("");
                        setLocating(true);
                        void navigate({
                          search: { ...search, q: "", page: rankingPositionPage(me.rank_position!, search.size) },
                        });
                      }}
                      className="rka-btn rka-btn--gold"
                    >
                      <LocateFixed aria-hidden="true" /> Minha posição
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => setViewing(user.id)} className="rka-btn">
                    Meu desempenho
                  </Button>
                  <Link to="/dashboard/performance" search={{ aba: "erros" }} className="rka-btn rka-btn--link">
                    Meus erros
                  </Link>
                </div>
              </>
            ) : me ? (
              <>
                <p className="rka-me__pos rka-me__pos--none">{me.points > 0 ? `${me.points} de ${RANKING_MIN_POINTS} pts` : "Sem pontuação"}</p>
                <p className="rka-me__meta">
                  {me.points > 0
                    ? `Faltam ${RANKING_MIN_POINTS - me.points} ${RANKING_MIN_POINTS - me.points === 1 ? "ponto" : "pontos"} para entrar na classificação.`
                    : `A classificação começa em ${RANKING_MIN_POINTS} pontos. Responda questões no Treinador para chegar lá.`}
                </p>
                <Link to="/dashboard/question-trainer" className="rka-btn rka-btn--gold rka-btn--link">
                  <Target aria-hidden="true" /> Começar a pontuar
                </Link>
              </>
            ) : (
              <p className="rka-me__meta">
                {pageData.partial ? "Indisponível agora" : user.role === "admin" ? "Admins não participam" : "Ainda sem posição"}
              </p>
            )}
          </section>
        )}
      </header>

      <div className="rka-toolbar">
        <div className="rka-seg" role="group" aria-label="Classificação">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={kind === id}
              onClick={() => {
                setQuery("");
                void navigate({ search: { ...search, section: id, page: 1, q: "" } });
              }}
            >
              {id === "general" ? <Trophy aria-hidden="true" /> : id === "questions" ? <CheckCircle2 aria-hidden="true" /> : <Layers aria-hidden="true" />}
              {label}
            </button>
          ))}
        </div>
        <div className="rka-seg" role="group" aria-label="Período">
          {PERIODS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={period === id}
              onClick={() => {
                setQuery("");
                void navigate({ search: { ...search, period: id as RankingPeriod, page: 1, q: "" } });
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {real && (
          <div className="rka-tools">
            <label className="rka-search" htmlFor="ranking-search">
              <Search aria-hidden="true" />
              <span className="sr-only">Buscar pelo nome exibido</span>
              <Input
                id="ranking-search"
                type="search"
                maxLength={100}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar candidato"
              />
            </label>
            <label className="rka-size">
              <span className="sr-only">Por página</span>
              <select
                id="ranking-size"
                value={search.size}
                onChange={(event) => {
                  void navigate({ search: { ...search, size: Number(event.target.value), page: 1 } });
                }}
              >
                {[20, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size} por página
                  </option>
                ))}
              </select>
            </label>
            <Button variant="outline" onClick={() => setReload((n) => n + 1)} aria-label="Atualizar ranking" className="rka-icon-btn">
              <RefreshCw aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>

      <div className="rka-body">
        <section className="rka-board" aria-labelledby="rka-board-title">
          <header className="rka-board__head">
            <h2 id="rka-board-title">{tab[1]}</h2>
            {period === "month" && <p>Mostrando só os pontos deste mês.</p>}
          </header>
          {real && pageData?.partial && (
            <p role="status" className="rka-notice">
              A lista completa está temporariamente indisponível. Exibindo uma lista parcial; nem todos os candidatos aparecem aqui.
            </p>
          )}
          {!real ? (
            <p className="rka-empty">Entre na sua conta para ver o ranking.</p>
          ) : loadError ? (
            <div role="alert" className="rka-empty">
              <p>Não foi possível carregar o ranking. Tente novamente.</p>
              <button type="button" className="rka-link" onClick={() => setReload((n) => n + 1)}>
                Recarregar ranking
              </button>
            </div>
          ) : !rows ? (
            <div className="rka-skeleton" aria-label="Carregando">
              {[0, 1, 2, 3, 4].map((n) => (
                <span key={n} />
              ))}
              <Loader2 className="sr-only" aria-hidden="true" />
            </div>
          ) : rows.length ? (
            (() => {
              // Pódio só na primeira página, sem busca e com os três primeiros pontuados.
              const podium =
                pageData!.page === 1 && !search.q
                  ? rows.filter((r) => hasScore(r) && Number(r.rank_position) <= 3).slice(0, 3)
                  : [];
              const showPodium = podium.length === 3;
              const listRows = showPodium ? rows.filter((r) => !podium.includes(r)) : rows;
              const firstUnranked = listRows.findIndex((r) => !hasScore(r));
              return (
                <>
                  {showPodium && (
                    <ol className="rka-podium" aria-label="Pódio">
                      {podium.map((r) => {
                        const pos = Number(r.rank_position);
                        return (
                          <li key={r.user_id} data-place={pos}>
                            <button
                              type="button"
                              onClick={() => setViewing(r.user_id)}
                              aria-label={`${pos}º lugar: ${r.display_name}, ${r.points} pontos. Ver perfil`}
                              className="rka-podium__card"
                            >
                              <span className="rka-podium__glow" aria-hidden="true" />
                              <span className="rka-podium__medal">
                                <MedalEmblem
                                  tier={pos === 1 ? "gold" : pos === 2 ? "silver" : "bronze"}
                                  label={pos}
                                  size={pos === 1 ? 72 : 52}
                                />
                              </span>
                              <span className="rka-podium__name">
                                {r.display_name}
                                {r.is_me && " (você)"}
                              </span>
                              <span className="rka-podium__points">
                                {r.points.toLocaleString("pt-BR")} <small>pts</small>
                              </span>
                              <span className="rka-podium__stats">
                                {r.questions} questões · {r.accuracy}%
                              </span>
                              <span className="rka-podium__step" aria-hidden="true">
                                {pos}º
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                  <ol className="rka-list" aria-label="Classificação dos candidatos">
                    {listRows.map((r, index) => {
                      const pos = Number(r.rank_position);
                      const scored = hasScore(r);
                      const rowName = (r.display_name ?? "?").trim();
                      const rowGrapheme =
                        typeof Intl !== "undefined" && "Segmenter" in Intl
                          ? (Array.from(new Intl.Segmenter("pt", { granularity: "grapheme" }).segment(rowName))[0]?.segment ?? "?")
                          : (Array.from(rowName)[0] ?? "?");
                      const initial = rowGrapheme.toUpperCase() || "?";
                      return (
                        <React.Fragment key={r.user_id}>
                          {index === firstUnranked && (
                            <li className="rka-divider" aria-label="Candidatos ainda sem pontuação">
                              Abaixo de {RANKING_MIN_POINTS} pontos · entram na classificação ao chegar a {RANKING_MIN_POINTS} pontos
                            </li>
                          )}
                          <li style={{ "--i": Math.min(index, 12) } as React.CSSProperties}>
                            <button
                              id={`ranking-${r.user_id}`}
                              type="button"
                              onClick={() => setViewing(r.user_id)}
                              aria-label={`Ver perfil de ${r.display_name}`}
                              data-podium={scored && pos <= 3 ? pos : undefined}
                              data-unranked={scored ? undefined : "true"}
                              className={cn("rka-row", r.is_me && "rka-row--me")}
                            >
                              <PositionBadge pos={pos} scored={scored} />
                              <span className="rka-avatar" aria-hidden="true" data-hue={initial.charCodeAt(0) % 6}>
                                {initial}
                              </span>
                              <span className="rka-row__who">
                                <span className="rka-row__name">
                                  {r.display_name}
                                  {r.is_me && <em>você</em>}
                                </span>
                                <span className="rka-row__meta">
                                  {scored ? (
                                    <>
                                      <LevelEmblem stars={r.stars} size={18} />
                                      <span>{r.level_name}</span>
                                      <span className="rka-row__stats">
                                        {r.questions} questões · {r.accuracy}% · {r.simulators} simulados
                                      </span>
                                    </>
                                  ) : (
                                    <span>Sem pontuação</span>
                                  )}
                                </span>
                              </span>
                              <span className="rka-row__score">
                                <b>
                                  {scored ? r.points.toLocaleString("pt-BR") : "—"}
                                  <small> pts</small>
                                </b>
                                {scored && (
                                  <span className="rka-bar" aria-hidden="true">
                                    <i style={{ width: `${Math.max(4, (r.points / leaderPoints) * 100)}%` }} />
                                  </span>
                                )}
                              </span>
                            </button>
                          </li>
                        </React.Fragment>
                      );
                    })}
                  </ol>
                </>
              );
            })()
          ) : (
            <p className="rka-empty">
              {search.q ? "Nenhum candidato encontrado com esse nome. " : "Ainda não há participantes nesta seção."}
              {search.q && (
                <button
                  type="button"
                  className="rka-link"
                  onClick={() => { setQuery(""); void navigate({ search: { ...search, q: "", page: 1 }, replace: true }); }}
                >
                  Limpar a busca
                </button>
              )}
            </p>
          )}
          {real && pageData && !loadError && (
            <nav className="rka-pager" aria-label="Páginas do ranking">
              <p aria-live="polite">
                {pageData.total
                  ? `${(pageData.page - 1) * pageData.page_size + 1}–${Math.min(pageData.page * pageData.page_size, pageData.total).toLocaleString("pt-BR")} de ${pageData.total.toLocaleString("pt-BR")}`
                  : "0 resultados"}
                {search.q && " encontrados"}
              </p>
              <div>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pageData.page <= 1}
                  onClick={() => void navigate({ search: { ...search, page: pageData.page - 1 } })}
                  aria-label="Página anterior"
                  className="rka-icon-btn"
                >
                  <ChevronLeft aria-hidden="true" />
                </Button>
                <span>
                  Página {pageData.page} de {pageData.page_count}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pageData.page >= pageData.page_count}
                  onClick={() => void navigate({ search: { ...search, page: pageData.page + 1 } })}
                  aria-label="Próxima página"
                  className="rka-icon-btn"
                >
                  <ChevronRight aria-hidden="true" />
                </Button>
              </div>
            </nav>
          )}
        </section>

        <aside className="rka-side">
          <PrecisionRanking />

          <details className="rka-card rkx-fold" aria-labelledby="rka-points-title">
            <summary><h3 id="rka-points-title">Como pontuar</h3></summary>
            <ul className="rka-points">
              <li>
                <span data-tone="gold"><Trophy aria-hidden="true" /></span>
                <div>
                  <b>Quem aparece na classificação</b>
                  <small>Só entra na lista quem tem {RANKING_MIN_POINTS} pontos ou mais. Antes disso, a conta e os pontos ficam guardados normalmente.</small>
                </div>
              </li>
              <li>
                <span data-tone="green"><CheckCircle2 aria-hidden="true" /></span>
                <div>
                  <b>Questões</b>
                  <small>Um acerto inédito sem ajuda = 1 ponto. Erros, ajuda e repetições = 0. Limite preventivo de 200 questões válidas por dia.</small>
                </div>
              </li>
              <li>
                <span data-tone="blue"><Layers aria-hidden="true" /></span>
                <div>
                  <b>Simulados</b>
                  <small>Um ponto por acerto inédito válido. Sem bônus. Mantida a validação de duração do simulado.</small>
                </div>
              </li>
              <li>
                <span data-tone="violet"><PenLine aria-hidden="true" /></span>
                <div>
                  <b>Flashcards e redação</b>
                  <small>Atividades de aprendizagem e conquistas, sem pontos competitivos automáticos.</small>
                </div>
              </li>
              <li>
                <span data-tone="gold"><Scale aria-hidden="true" /></span>
                <div>
                  <b>Desempate</b>
                  <small>Pontos, percentual de acertos e dias com respostas válidas. Se persistir a igualdade, a posição é compartilhada. Administradores ficam fora.</small>
                </div>
              </li>
            </ul>
            <p className="rka-card__note">Horas de estudo medem dedicação, sem pontos. Sem pontuação, o candidato ainda não ocupa posição. Os níveis refletem o total histórico.</p>
          </details>

          <details className="rka-card rkx-fold" aria-labelledby="rka-levels-title">
            <summary><h3 id="rka-levels-title">Níveis{lv ? ` · você é ${lv.name}` : ""}</h3></summary>
            <ol className="rka-levels" aria-label="Níveis e estrelas">
              {RANKING_LEVELS.map((level) => (
                <li key={level.name} data-current={lv?.name === level.name || undefined}>
                  <LevelEmblem stars={level.stars} size={26} />
                  <span>
                    <b>{level.name}</b>
                    <Stars n={level.stars} />
                  </span>
                  <small>{level.min.toLocaleString("pt-BR")}+ pts</small>
                </li>
              ))}
            </ol>
          </details>
        </aside>
      </div>
      <ProfileDialog userId={viewing} ownId={user?.id} onClose={() => setViewing(null)} />
    </div>
  );
}
