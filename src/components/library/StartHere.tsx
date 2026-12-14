import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useLegalCourses, useLegalExplanationCoverage } from "@/lib/legalCourses";

/** Leis mais cobradas em concursos policiais, na ordem em que o candidato deve estudar. */
const TOP_LAWS = ["codigo-penal", "codigo-processo-penal", "organizacoes", "drogas", "maria-penha", "lep", "eca", "abuso", "armas", "transito"];
const LAST_KEY = "norte:legal-last";
const lastKey = (userId: string) => `${LAST_KEY}:${userId}`;

export type LastLegal = { slug: string; art: string; label: string; title: string };
export const rememberLegal = (userId: string, v: LastLegal) => {
  if (!userId) return;
  try { localStorage.setItem(lastKey(userId), JSON.stringify(v)); } catch { /* sem armazenamento */ }
};

/** "Comece por aqui": continuar de onde parou + as leis que mais caem, com o quanto já está explicado. */
export function StartHere({ userId }: { userId: string }) {
  const courses = useLegalCourses(userId).data;
  const coverage = useLegalExplanationCoverage(userId).data;
  const [last, setLast] = useState<LastLegal | null>(null);
  useEffect(() => {
    try { setLast(JSON.parse(localStorage.getItem(lastKey(userId)) ?? "null") as LastLegal | null); } catch { setLast(null); }
  }, [userId]);
  const top = TOP_LAWS.flatMap((slug) => {
    const c = courses?.find((x) => x.slug === slug);
    return c ? [{ c, cov: coverage?.find((x) => x.course_slug === slug) }] : [];
  });
  if (!last && !top.length) return null;
  return (
    <section aria-label="Comece por aqui" className="legal-start-compact min-w-0 rounded-xl border bg-card p-3 space-y-2">
      <div>
        
        <h2 className="text-base font-bold">O que estudar agora</h2>
      </div>
      {last && (
        <Link to="/dashboard/legal-course/$slug" params={{ slug: last.slug }} search={{ art: last.art } as never}
          className="flex min-w-0 items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-foreground">
          <span className="text-2xl" aria-hidden="true">▶️</span>
          <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-muted-foreground">Continue de onde parou</span><span className="block break-words text-sm font-semibold">{last.title} · {last.label}</span></span>
          <span className="shrink-0 text-xs font-bold">Abrir →</span>
        </Link>
      )}
      {top.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-bold">Leis prioritárias · roteiro sugerido</p>
          <ol className="legal-start-grid">
            {top.map(({ c, cov }, i) => (
              <li key={c.slug} className="min-w-0">
                <Link to="/dashboard/legal-course/$slug" params={{ slug: c.slug }}
                  className="legal-start-item">
                  <span className="legal-start-rank">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="legal-start-name">{c.title.replace(/ — leitura atualizada$/, "")}</span>
                    <span className="block text-xs text-muted-foreground">{cov && cov.explained > 0 ? `${cov.explained}/${cov.total_units} artigos explicados` : cov ? `${cov.total_units} dispositivos · leitura oficial` : "Abrir"}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
