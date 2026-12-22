import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { BookOpenText, Check, Info, Minus, X } from "lucide-react";
import { GlossaryText, TermTip } from "@/components/library/GlossaryText";
import { RefLink } from "@/components/penal/RefLink";
import { GENERIC_SCENARIO, PENAL_SCENARIOS } from "@/data/penalScenarios";
import { PENAL_STORIES } from "@/data/penalStories";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";
import { useLegalCourses, useLegalExplanation } from "@/lib/legalCourses";
import { crimeName, crimeRef, newCase, penalCase } from "@/lib/penalCase";
import { CRIMES, formatPena } from "@/lib/penalCalc";

/** Texto do artigo do crime e a explicação que a Biblioteca de leis já tem para ele. */
export function useCrimeReading(crimeId: string) {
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
      const { data, error } = await supabase.from("legal_course_units").select("id,label,body_text").eq("course_id", course!.id).eq("unit_key", target!.art!)
        .eq("content_status", "current").abortSignal(AbortSignal.timeout(15_000)).maybeSingle();
      if (error) throw error;
      return data as { id: string; label: string; body_text: string } | null;
    },
  });
  const explanation = useLegalExplanation(reading.data?.id, userId);
  const waiting = (!!userId && courses.isPending) || (!!course && reading.isPending);
  return { target, text: reading.data?.body_text, waiting, explanation: explanation.data ?? null, explaining: waiting || (!!reading.data && explanation.isPending && !!userId) };
}

/** Situação fictícia e o ponto que a prova cobra, para qualquer crime da lista. */
export function crimeScene(crimeId: string) {
  const own = PENAL_SCENARIOS[crimeId];
  if (own) return own;
  const note = CRIMES.find((c) => c.id === crimeId)?.note;
  return note ? { story: PENAL_STORIES[crimeId] ?? null, key: note, update: undefined } : GENERIC_SCENARIO;
}

/** O que esperar para réu primário, na pena mínima e sem nenhum agravamento. */
export function crimePenalties(crimeId: string, today: string) {
  const r = penalCase(newCase(crimeId, today));
  if (!r) return [];
  const get = (name: string) => r.institutes.find((i) => i.name === name);
  const deals = ["Transação penal", "Suspensão do processo", "Acordo de não persecução penal"].filter((n) => get(n)?.ok);
  const bail = get("Fiança");
  const swap = get("Penas restritivas de direitos");
  return [
    { name: "Pena na lei", term: r.tipo, value: `${r.tipo === "reclusão" ? "Reclusão" : "Detenção"} de ${formatPena(r.min)} a ${formatPena(r.max)}` },
    { name: "Regime no começo", term: "regime inicial", value: r.regime.regime, hint: "Com a pena mínima e réu primário." },
    { name: "Troca por pena alternativa", term: "penas restritivas de direitos", ok: !!swap?.ok, value: swap?.ok ? "Cabe em tese" : "Não cabe" },
    { name: "Acordo com o Ministério Público", term: "acordo de não persecução penal", ok: deals.length > 0, value: deals.length ? deals.join(", ") : "Não cabe" },
    { name: "Fiança", ok: !!bail?.ok, value: bail?.ok ? (bail.doubt ? "Só o juiz concede" : "Cabe em tese") : "Não cabe" },
    { name: "Livramento condicional", ok: r.paroleOk, value: r.paroleOk ? r.paroleRule?.label ?? "Cabe em tese" : r.paroleRule?.id === "vedado" ? "A lei proíbe" : "Não cabe com esta pena" },
    { name: "Prescrição", value: r.imprescriptible ? "Não prescreve" : "Conta pela pena: veja a aba Prescrição" },
  ];
}

/** Janela suspensa do botão (i): o que é o crime, um caso prático e as penalidades. */
export function CrimeGuide({ crimeId, today, onClose }: { crimeId: string; today: string; onClose: () => void }) {
  const box = React.useRef<HTMLElement>(null);
  const crime = CRIMES.find((c) => c.id === crimeId);
  const { target, explanation, explaining } = useCrimeReading(crimeId);
  const scene = crimeScene(crimeId);
  const penalties = React.useMemo(() => crimePenalties(crimeId, today), [crimeId, today]);
  React.useEffect(() => { box.current?.focus({ preventScroll: true }); }, []);
  React.useEffect(() => { box.current?.querySelector(".pn-guide__body")?.scrollTo(0, 0); }, [crimeId]);
  React.useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.defaultPrevented) onClose(); };
    // Trocar de crime na lista mantém a janela aberta, já com o novo crime.
    const away = (e: PointerEvent) => {
      const t = e.target as Element;
      if (!box.current?.contains(t) && !t.closest(".lx-rail, .pn-i, .glossary-tip")) onClose();
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("pointerdown", away); };
  }, [onClose]);
  if (!crime || !target) return null;
  return (
    <aside ref={box} id="pn-guide" className="pn-guide" role="dialog" aria-label={`Entender o crime: ${crimeName(crime.label)}`} tabIndex={-1}>
      <header>
        <div><h3>{crimeName(crime.label)}</h3><p>{target.label}</p></div>
        <button type="button" aria-label="Fechar a explicação" onClick={onClose}><X aria-hidden="true" /></button>
      </header>
      <div className="pn-guide__body">
        <section>
          <h4>O que é</h4>
          <p><GlossaryText discipline="Direito Penal" text={scene.key} /></p>
          {scene.update && <p>{scene.update}</p>}
        </section>
        {scene.story && <section className="pn-guide__case"><h4>Na prática</h4><p>{scene.story}</p><small>Situação fictícia, criada para estudo.</small></section>}
        <section>
          <h4>Penalidades</h4>
          <dl>{penalties.map((p) => (
            <div key={p.name}><dt><TermTip term={p.term}>{p.name}</TermTip>{p.hint && <small>{p.hint}</small>}</dt><dd data-ok={p.ok === undefined ? undefined : String(p.ok)}>{p.ok === undefined ? null : p.ok ? <Check aria-hidden="true" /> : <Minus aria-hidden="true" />}{p.value}</dd></div>
          ))}</dl>
        </section>
        {explaining ? <div className="lx-wait" role="status" aria-label="Buscando a explicação do artigo">{Array.from({ length: 3 }, (_, i) => <i key={i} />)}</div> : explanation && (
          <>
            <details><summary>O artigo em palavras simples</summary><p><GlossaryText discipline="Direito Penal" text={explanation.simples} /></p></details>
            {explanation.pontos.length > 0 && <details><summary>Pontos principais</summary><ul>{explanation.pontos.map((t) => <li key={t}><GlossaryText discipline="Direito Penal" text={t} /></li>)}</ul></details>}
            {explanation.atencao.length > 0 && <details><summary>Onde a banca confunde</summary><ul>{[...explanation.atencao, ...explanation.prova].map((t) => <li key={t}><GlossaryText discipline="Direito Penal" text={t} /></li>)}</ul></details>}
            {explanation.termos.length > 0 && <details><summary>Palavras difíceis</summary><ul>{explanation.termos.map((t) => <li key={t.termo}><b>{t.termo}:</b> {t.significado}</li>)}</ul></details>}
          </>
        )}
      </div>
      <footer><RefLink to={target}><BookOpenText aria-hidden="true" /> Estudar o artigo completo</RefLink></footer>
    </aside>
  );
}

export function GuideButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return <button type="button" className="pn-i" aria-expanded={open} aria-controls={open ? "pn-guide" : undefined} title="Entender o crime: explicação, exemplo e penalidades" onClick={onClick}><Info aria-hidden="true" /> Entender o crime</button>;
}
