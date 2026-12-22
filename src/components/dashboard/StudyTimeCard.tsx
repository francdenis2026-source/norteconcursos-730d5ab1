import { fetchAllRows } from "@/lib/catalog";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarCheck, CalendarClock, Clock, Hourglass, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import "@/styles/dashboard-performance.css";
import { Hint } from "@/components/ui/hint";
import { acreDateKey } from "@/lib/acreTime";
import { cn } from "@/lib/utils";
import { fmtHuman, getStudyToday, subscribeStudyClock } from "@/lib/studyClock";

const DAYS = 14;

/** Tempo na plataforma: hoje, últimos dias, média e total, a partir das sessões registradas. */
export function StudyTimeCard({ userId }: { userId: string }) {
  const [rows, setRows] = useState<{ study_date: string; active_seconds: number }[] | null>(null);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  const live = useSyncExternalStore(subscribeStudyClock, getStudyToday, () => 0);

  useEffect(() => {
    let active = true;
    setRows(null);
    setError(false);
    const load = () =>
      void fetchAllRows<{ study_date: string; active_seconds: number }>((from, to) =>
        supabase
          .from("study_sessions")
          .select("study_date, active_seconds")
          .eq("user_id", userId)
          .order("id")
          .range(from, to),
      )
        .then((data) => {
          if (active) {
            setRows(data);
            setError(false);
          }
        })
        .catch(() => {
          if (active) setError(true);
        });
    load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [userId, revision]);

  const stats = useMemo(() => {
    const today = acreDateKey();
    const byDay = new Map<string, number>();
    for (const r of rows ?? [])
      byDay.set(r.study_date, (byDay.get(r.study_date) ?? 0) + r.active_seconds);
    byDay.set(today, Math.max(byDay.get(today) ?? 0, live)); // o relógio ao vivo já inclui o de hoje
    const days = Array.from({ length: DAYS }, (_, i) => {
      const d = new Date(`${today}T12:00:00Z`);
      d.setUTCDate(d.getUTCDate() - (DAYS - 1 - i));
      const k = d.toISOString().slice(0, 10);
      return { k, label: `${k.slice(8, 10)}/${k.slice(5, 7)}`, s: byDay.get(k) ?? 0 };
    });
    const total = [...byDay.values()].reduce((a, b) => a + b, 0);
    const active = [...byDay.values()].filter((v) => v >= 60).length;
    return {
      days,
      total,
      avg: active ? Math.round(total / active) : 0,
      active,
      max: Math.max(1, ...days.map((d) => d.s)),
      today: byDay.get(today) ?? 0,
      todayKey: today,
    };
  }, [rows, live]);

  if (error)
    return (
      <Card id="tempo">
        <CardHeader>
          <CardTitle>Tempo na plataforma</CardTitle>
        </CardHeader>
        <CardContent>
          <p role="alert">Não foi possível conferir o tempo registrado.</p>
          <button
            type="button"
            className="mt-3 min-h-11 rounded-lg border px-4"
            onClick={() => setRevision((n) => n + 1)}
          >
            Tentar novamente
          </button>
        </CardContent>
      </Card>
    );
  if (!rows)
    return (
      <Card id="tempo">
        <CardContent className="min-h-[205px] p-6" role="status">
          Carregando tempo ativo de estudo…
        </CardContent>
      </Card>
    );
  return (
    <section id="tempo" className="ptx" aria-labelledby="ptx-title">
      <header className="ptx-head">
        <h2 id="ptx-title"><span className="ajx-ico" data-tone="gold"><Clock aria-hidden /></span> Tempo na plataforma</h2>
        <small>Tempo ativo de todas as sessões, no horário do Acre. Pausas e abas ocultas não contam.</small>
      </header>
      <div className="ptx-body">
        <dl className="ptx-kpis">
          {(
            [
              { icon: CalendarClock, label: "Hoje", value: fmtHuman(stats.today), tone: "green" },
              { icon: TrendingUp, label: "Média por dia estudado", value: fmtHuman(stats.avg), tone: "gold" },
              { icon: CalendarCheck, label: "Dias com estudo", value: String(stats.active), tone: "blue" },
              { icon: Hourglass, label: "Total registrado", value: fmtHuman(stats.total), tone: "violet" },
            ] as const
          ).map(({ icon: Icon, label, value, tone }) => (
            <div key={label}>
              <span className="ajx-ico" data-tone={tone}><Icon aria-hidden /></span>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="ptx-chart">
          <div className="ptx-chart__top">
            <span>Últimos 14 dias · toque num dia para ver as atividades</span>
            {stats.avg > 0 && <span>Média: {fmtHuman(stats.avg)}</span>}
          </div>
          <div className="ptx-bars">
            {stats.avg > 0 && <i className="ptx-avg" style={{ bottom: `calc(22px + (100% - 22px) * ${(stats.avg / stats.max).toFixed(3)})` }} />}
            {stats.days.map((d) => {
              const isToday = d.k === stats.todayKey;
              return (
                <Hint key={d.k} content={`${d.label}: ${fmtHuman(d.s)}${isToday ? " · hoje" : ""}`}>
                  <Link
                    to="/dashboard/performance"
                    search={{ aba: "historico", day: d.k }}
                    aria-label={`Ver atividades de ${d.label}${isToday ? " (hoje)" : ""}: ${fmtHuman(d.s)}`}
                    className="ptx-day"
                    data-today={isToday || undefined}
                    data-empty={!d.s || undefined}
                  >
                    <span className="ptx-bar"><em style={{ height: `${Math.max(d.s ? 5 : 0, (d.s / stats.max) * 100)}%` }} /></span>
                    <span className="ptx-lab">{d.label.slice(0, 2)}</span>
                  </Link>
                </Hint>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
