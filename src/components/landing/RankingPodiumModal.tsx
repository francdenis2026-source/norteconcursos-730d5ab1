import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Star, X } from "lucide-react";
import { MedalEmblem } from "@/components/dashboard/RankEmblems";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import type { Strength } from "@/components/ranking/StrengthBars";
import { activityDuration } from "@/lib/adminStudentActivity";
import { formatActivityMoment } from "@/lib/activityDate";
import "@/styles/ranking-showcase.css";

export type PodiumCandidate = {
  rank_position: number;
  display_name: string;
  points: number;
  accuracy: number;
  questions: number;
  simulators: number;
  stars: number;
  study_seconds?: number;
};

const number = new Intl.NumberFormat("pt-BR");
// Faixas: alto ≥ 70% (verde), regular 50–69% (âmbar), baixo < 50% (vermelho).
const tone = (p: number) => (p >= 70 ? "hi" : p >= 50 ? "mid" : "lo");

/** Detalhes de um dos 3 primeiros do ranking, aberto pelo cartão do pódio (público, sem login). */
export function RankingPodiumModal({
  candidate,
  strengths,
  subjects = [],
  leaderPoints,
  lastActivity,
  lastAnswer,
  lastActivityAt,
  lastAnswerAt,
  onClose,
}: {
  candidate: PodiumCandidate | null;
  strengths: Strength[];
  /** Todas as matérias respondidas; as que já estão em "Pontos fortes" não se repetem. */
  subjects?: Strength[];
  leaderPoints: number;
  /** Dia da última resposta (AAAA-MM-DD), quando conhecido. */
  lastActivity?: string | null;
  lastAnswer?: string | null;
  lastActivityAt?: string | null;
  lastAnswerAt?: string | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { isAuthenticated } = useAuthStatus();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (candidate && !d.open) d.showModal();
    if (!candidate && d.open) d.close();
  }, [candidate]);

  useEffect(() => {
    if (!candidate) return;
    const { overflow, overscrollBehavior } = document.body.style;
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "contain";
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.overscrollBehavior = overscrollBehavior;
    };
  }, [candidate]);

  const c = candidate;
  const pos = c?.rank_position ?? 1;
  const tier = pos === 1 ? "gold" : pos === 2 ? "silver" : "bronze";
  const name = c?.display_name.trim() || "Candidato";
  const gap = c && pos > 1 && leaderPoints > c.points ? leaderPoints - c.points : 0;

  const shown = new Set(strengths.map((s) => s.s.toLowerCase()));
  const others = subjects.filter((s) => !shown.has(s.s.toLowerCase()));
  // Com poucas matérias, "Outras matérias" ficaria vazia: mostra onde as respostas se concentraram.
  const answered = subjects.reduce((sum, s) => sum + s.n, 0);
  const spread = others.length < 3 && answered > 0 ? [...subjects].sort((a, b) => b.n - a.n) : [];
  const activity = formatActivityMoment(lastActivityAt, lastActivity);
  const answerMoment = formatActivityMoment(lastAnswerAt, lastAnswer);

  return (
    <dialog
      ref={ref}
      className="rp"
      aria-labelledby="rp-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {c && (
        <div className="rp__box">
          <button type="button" className="rp__close" onClick={onClose} aria-label="Fechar">
            <X aria-hidden="true" />
          </button>
          <header className="rp__id">
            <img src="/media/hero/careers-team.webp" alt="" />
            <span className="rp__medal">
              {pos <= 3 ? <MedalEmblem tier={tier} label={pos} size={84} /> : <b>{pos}º</b>}
            </span>
            <div className="rp__who">
              <h2 id="rp-title">{name}</h2>
              <p>{pos}º lugar no ranking geral</p>
              <span className="nh-stars" role="img" aria-label={`Nível: ${c.stars} de 5 estrelas`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} aria-hidden="true" data-on={i <= c.stars} />
                ))}
              </span>
            </div>
            <p className="rp__points">
              <b>{number.format(c.points)}</b> pontos
              {gap > 0 && <small>{number.format(gap)} atrás do 1º lugar</small>}
            </p>
            <dl>
              <div>
                <dt>de acerto</dt>
                <dd>{c.accuracy}%</dd>
              </div>
              <div>
                <dt>questões</dt>
                <dd>{number.format(c.questions)}</dd>
              </div>
              <div>
                <dt>{c.simulators === 1 ? "simulado" : "simulados"}</dt>
                <dd>{number.format(c.simulators)}</dd>
              </div>
              {!!c.study_seconds && c.study_seconds >= 60 && (
                <div>
                  <dt>de estudo</dt>
                  <dd>{activityDuration(c.study_seconds)}</dd>
                </div>
              )}
            </dl>
            {activity && (
              <p className="rp__last">
                Último acesso <time dateTime={lastActivityAt ?? lastActivity ?? undefined}>{activity}</time>
                {answerMoment && (
                  <>
                    {" "}· última questão <time dateTime={lastAnswerAt ?? lastAnswer ?? undefined}>{answerMoment}</time>
                  </>
                )}
              </p>
            )}
          </header>

          <div className="rp__data">
            <section aria-labelledby="rp-strong">
              <h3 id="rp-strong">Pontos fortes</h3>
              {strengths.length ? (
                <ul className="rp__strong">
                  {strengths.slice(0, 3).map((s) => (
                    <li key={s.s} data-tone={tone(s.pct)}>
                      <b>{s.pct}%</b>
                      <strong>{s.s}</strong>
                      <small>{s.c !== undefined ? `${s.c} de ${s.n} questões` : `${s.n} questões`}</small>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{subjects.length ? "Ainda sem disciplinas com respostas suficientes." : "Desempenho por matéria em atualização."}</p>
              )}
            </section>
            {spread.length > 0 && (
              <section aria-labelledby="rp-spread" className="rp__spread">
                <h3 id="rp-spread">Onde concentrou as respostas</h3>
                <ul>
                  {spread.map((s) => (
                    <li key={s.s}>
                      <span>{s.s}</span>
                      <b>
                        {number.format(s.n)} {s.n === 1 ? "questão" : "questões"}
                      </b>
                      <i aria-hidden="true">
                        <i style={{ width: `${(100 * s.n) / answered}%` }} />
                      </i>
                    </li>
                  ))}
                </ul>
                <p>
                  Respondeu questões de {spread.length} {spread.length === 1 ? "matéria" : "matérias"} até agora.
                </p>
              </section>
            )}
            {!spread.length && others.length > 0 && (
              <section aria-labelledby="rp-others" className="rp__others">
                <h3 id="rp-others">Outras matérias</h3>
                <ul>
                  {others.map((s) => (
                    <li
                      key={s.s}
                      data-tone={tone(s.pct)}
                      title={s.c !== undefined ? `${s.s}: ${s.c} de ${s.n} questões` : `${s.s}: ${s.n} questões`}
                    >
                      <span>{s.s}</span>
                      <b>{s.pct}%</b>
                      <i aria-hidden="true">
                        <i style={{ width: `${s.pct}%` }} />
                      </i>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <footer>
              <p>Contam questões respondidas pela primeira vez, simulados e constância.</p>
              {isAuthenticated ? (
                <Link
                  to="/dashboard/ranking"
                  search={{ section: "general", period: "all", page: 1, size: 20, q: "" }}
                  className="nh-btn nh-btn--gold"
                >
                  Ver ranking completo <ArrowRight aria-hidden="true" />
                </Link>
              ) : (
                <Link to="/auth" search={{ mode: "register" }} className="nh-btn nh-btn--gold">
                  Entrar na disputa <ArrowRight aria-hidden="true" />
                </Link>
              )}
            </footer>
          </div>
        </div>
      )}
    </dialog>
  );
}
