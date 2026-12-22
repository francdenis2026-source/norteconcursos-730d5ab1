import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { lawNameParts } from "@/lib/libraryShelves";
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
    <section aria-label="Comece por aqui" className="lx-panel">
      <header className="lx-panel__head">
        <div>
          <h2>O que estudar agora</h2>
          <p>As leis mais cobradas em concursos policiais, na ordem sugerida de estudo.</p>
        </div>
        {last && (
          <Link to="/dashboard/legal-course/$slug" params={{ slug: last.slug }} search={{ art: last.art } as never} className="lx-resume">
            <Play aria-hidden="true" />
            <span><small>Continue de onde parou</small><b>{lawNameParts(last.title).name}, {last.label}</b></span>
          </Link>
        )}
      </header>
      {top.length > 0 && (
        <ol className="lx-route">
          {top.map(({ c, cov }, i) => {
            const { name, act } = lawNameParts(c.title);
            const share = cov?.total_units ? Math.round((100 * cov.explained) / cov.total_units) : 0;
            return (
              <li key={c.slug}>
                <Link to="/dashboard/legal-course/$slug" params={{ slug: c.slug }}>
                  <i aria-hidden="true">{i + 1}</i>
                  <span className="lx-route__name"><b>{name}</b>{act && <small>{act}</small>}</span>
                  <span className="lx-route__meta">
                    <small>{!cov ? "Leitura oficial" : cov.explained > 0 ? `${cov.explained} de ${cov.total_units} artigos explicados` : `${cov.total_units} dispositivos, leitura oficial`}</small>
                    {share > 0 && <em aria-hidden="true"><u style={{ width: `${share}%` }} /></em>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
