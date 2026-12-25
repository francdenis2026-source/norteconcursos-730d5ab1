import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Check, PlayCircle } from "lucide-react";
import { QuickTipDialog } from "@/components/dashboard/QuickTips";
import { DICAS_RAPIDAS, tipLength, type QuickTip } from "@/data/dicasRapidas";
import { supportArea } from "@/lib/lessonSupport";
import { D_OF } from "@/lib/panelAreas";
import { topicLabel } from "@/lib/studyTopicNames";
import { useWatchedVideos } from "@/lib/watchedVideos";

/** Começo do código da aula → disciplina. As aulas de Estatística não têm prefixo. */
const AREAS: Record<string, string> = { cont: "contabilidade", ti: "ti", ana: "analise", adm: "adm", arq: "arquivologia", port: "port", rl: "rl", info: "info", acre: "acre", const: "const", dadm: "dadm", penal: "penal", leginst: "leginst" };
const tipArea = (topicId: string) => (topicId.includes("_") && AREAS[topicId.split("_")[0]!]) || "estatistica";

type Tip = QuickTip & { topicId: string; area: string };
const TIPS: Tip[] = Object.entries(DICAS_RAPIDAS).flatMap(([topicId, tips]) => tips.map((tip) => ({ ...tip, topicId, area: tipArea(topicId) })));
const GROUPS = [...new Set(TIPS.map((tip) => tip.area))]
  .map((area) => ({ area, name: supportArea(area)?.nome ?? area, tips: TIPS.filter((tip) => tip.area === area) }))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

/** As dicas rápidas de todas as aulas, separadas por disciplina. O "assistida" é o mesmo da aula. */
export function QuickTipsLibrary() {
  const [area, setArea] = useState("");
  const [open, setOpen] = useState<Tip | null>(null);
  const { watched } = useWatchedVideos();
  const shown = useMemo(() => (area ? GROUPS.filter((group) => group.area === area) : GROUPS), [area]);
  const seen = (tips: Tip[]) => tips.filter((tip) => watched.has(tip.id)).length;
  return (
    <section className="qtl" aria-label="Dicas rápidas">
      <header>
        <p>Vídeos curtos do TikTok, ligados às aulas do seu edital.</p>
        <p><b>{seen(TIPS)}</b> de {TIPS.length} assistidas</p>
      </header>
      <div className="qtl-filter" role="group" aria-label="Filtrar por disciplina">
        <button type="button" aria-pressed={!area} onClick={() => setArea("")}>Todas <span>{TIPS.length}</span></button>
        {GROUPS.map((group) => <button key={group.area} type="button" aria-pressed={area === group.area} onClick={() => setArea(group.area)}>{group.name} <span>{group.tips.length}</span></button>)}
      </div>
      <label className="qtl-pick">Disciplina
        <select value={area} onChange={(event) => setArea(event.target.value)}>
          <option value="">Todas ({TIPS.length})</option>
          {GROUPS.map((group) => <option key={group.area} value={group.area}>{group.name} ({group.tips.length})</option>)}
        </select>
      </label>
      {shown.map((group) => (
        <section key={group.area}>
          <h2>{group.name} <small>{seen(group.tips)} de {group.tips.length} assistidas</small></h2>
          <ul>{group.tips.map((tip) => (
            <li key={tip.id}><button type="button" data-seen={watched.has(tip.id) || undefined} onClick={() => setOpen(tip)}>
              <i aria-hidden="true">{watched.has(tip.id) ? <Check /> : <PlayCircle />}</i>
              <span><small>{topicLabel(tip.topicId)}</small><b>{tip.title}</b><small>{watched.has(tip.id) && "Assistida, "}{tip.author}, {tipLength(tip.seconds)}</small></span>
            </button></li>
          ))}</ul>
        </section>
      ))}
      <QuickTipDialog tip={open} onClose={() => setOpen(null)}>
        {open && <Link to="/dashboard/painel-investigador" search={{ d: D_OF[open.area], a: open.topicId, s: 0 } as never}><BookOpen aria-hidden="true" /> Estudar esta aula</Link>}
      </QuickTipDialog>
    </section>
  );
}
