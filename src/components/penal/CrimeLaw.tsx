import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpenText, ChevronRight, ExternalLink } from "lucide-react";
import { RefLink } from "@/components/penal/RefLink";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";
import { useLegalCourses } from "@/lib/legalCourses";
import { crimeRef, linkedLaws, type CaseResult } from "@/lib/penalCase";

const OFFICIAL: Record<string, string> = {
  "codigo-penal": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
  drogas: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm",
  armas: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.826.htm",
};

/** Texto do artigo do crime, o que ele permite ou veda e as leis que caem junto. */
export function CrimeLaw({ crimeId, r }: { crimeId: string; r: CaseResult }) {
  const { user } = useAuthStatus();
  const target = crimeRef(crimeId);
  const userId = user?.id !== "demo-user" ? user?.id : undefined;
  const courses = useLegalCourses(userId);
  const course = courses.data?.find((c) => c.slug === target?.slug);
  const reading = useQuery({
    queryKey: ["penal-crime-reading", userId, course?.id, target?.art],
    enabled: !!course && !!target,
    staleTime: 300_000,
    queryFn: async () => {
      const { data, error } = await supabase.from("legal_course_units").select("label,body_text").eq("course_id", course!.id).eq("unit_key", target!.art!)
        .eq("content_status", "current").abortSignal(AbortSignal.timeout(15_000)).maybeSingle();
      if (error) throw error;
      return data as { label: string; body_text: string } | null;
    },
  });
  const laws = linkedLaws(crimeId, r.special);
  const waiting = (!!userId && courses.isPending) || (!!course && reading.isPending);
  return (
    <div className="pn-law">
      <article>
        <h3>Texto da lei</h3>
        {!target ? <p>Pena digitada à mão: escolha um crime da lista para ler o artigo.</p>
          : waiting ? <div className="lx-wait" role="status" aria-label="Buscando o texto do artigo">{Array.from({ length: 5 }, (_, i) => <i key={i} />)}</div>
            : reading.data ? <blockquote>{reading.data.body_text}</blockquote>
              : <p>O texto deste artigo está no percurso da lei.</p>}
        {target && <p className="lx-acts"><RefLink to={target}><BookOpenText aria-hidden="true" /> Estudar {target.label.split(",").slice(0, 2).join(",")}</RefLink><a href={OFFICIAL[target.slug]} target="_blank" rel="noopener noreferrer"><ExternalLink aria-hidden="true" /> Texto oficial</a></p>}
      </article>
      <aside>
        <h3>Regras deste crime</h3>
        <p>{r.policy.classificationNote}</p>
        <ul className="pn-rules">{r.policy.rules.map((x) => <li key={x.title} data-s={x.state} title={x.explanation}><b>{x.title}</b><span>{x.label}</span><small>{x.reference}</small></li>)}</ul>
        {laws.length > 0 && <><h3>Cai junto na prova</h3><ul className="pn-links">{laws.map((l) => <li key={l.label}><RefLink to={l}><span><b>{l.label}</b><small>{l.why}</small></span><ChevronRight aria-hidden="true" /></RefLink></li>)}</ul></>}
        <ul className="pn-links">
          <li><Link to="/dashboard/leis"><span><b>Leis especiais</b><small>todas as leis penais da plataforma</small></span><ChevronRight aria-hidden="true" /></Link></li>
        </ul>
      </aside>
    </div>
  );
}
