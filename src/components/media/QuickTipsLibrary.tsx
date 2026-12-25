import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Check, CheckCircle2, Play, PlayCircle } from "lucide-react";
import { QuickTipDialog } from "@/components/dashboard/QuickTips";
import { AULA_VIDEOS } from "@/data/aulaVideos";
import { DICAS_RAPIDAS, tipLength, type QuickTip } from "@/data/dicasRapidas";
import { supportArea } from "@/lib/lessonSupport";
import { D_OF } from "@/lib/panelAreas";
import { topicLabel } from "@/lib/studyTopicNames";
import { subjectStyle } from "@/lib/subjectStyle";
import { useWatchedVideos } from "@/lib/watchedVideos";

/** Começo do código da aula → disciplina. As aulas de Estatística não têm prefixo. */
const AREAS: Record<string, string> = { cont: "contabilidade", ti: "ti", ana: "analise", adm: "adm", arq: "arquivologia", port: "port", rl: "rl", info: "info", acre: "acre", const: "const", dadm: "dadm", penal: "penal", leginst: "leginst" };
const tipArea = (topicId: string) => (topicId.includes("_") && AREAS[topicId.split("_")[0]!]) || "estatistica";

type Tip = QuickTip & { topicId: string; area: string };
// Mesma ordem do edital: das básicas às específicas; dentro da disciplina, a ordem das aulas.
const ORDER = ["port", "rl", "info", "acre", "const", "dadm", "penal", "leginst", "contabilidade", "estatistica", "arquivologia", "ti", "analise", "adm"];
const LESSONS = Object.values(AULA_VIDEOS).flatMap(Object.keys);
const TIPS: Tip[] = Object.entries(DICAS_RAPIDAS)
  .sort(([a], [b]) => LESSONS.indexOf(a) - LESSONS.indexOf(b))
  .flatMap(([topicId, tips]) => tips.map((tip) => ({ ...tip, topicId, area: tipArea(topicId) })));
const GROUPS = ORDER
  .map((area) => ({ area, name: supportArea(area)?.nome ?? area, tips: TIPS.filter((tip) => tip.area === area) }))
  .filter((group) => group.tips.length);

/** As dicas rápidas por disciplina, na sequência das aulas. O "assistida" é o mesmo da aula. */
export function QuickTipsLibrary() {
  const [area, setArea] = useState(GROUPS[0]!.area);
  const [open, setOpen] = useState<Tip | null>(null);
  const { watched } = useWatchedVideos();
  const seen = (tips: Tip[]) => tips.filter((tip) => watched.has(tip.id)).length;
  const group = GROUPS.find((item) => item.area === area) ?? GROUPS[0]!;
  const done = seen(group.tips), total = group.tips.length;
  const next = group.tips.find((tip) => !watched.has(tip.id));
  const minutes = Math.max(1, Math.round(group.tips.reduce((sum, tip) => sum + tip.seconds, 0) / 60));
  const { Icon, hue } = subjectStyle(group.name);
  return (
    <section className="qtl" aria-label="Dicas rápidas">
      <nav className="qtl-rail" aria-label="Disciplinas">
        <p><b>Disciplinas</b><span>{seen(TIPS)} de {TIPS.length} assistidas</span></p>
        <ul>{GROUPS.map((item) => {
          const style = subjectStyle(item.name), count = seen(item.tips);
          return (
            <li key={item.area}><button type="button" aria-pressed={item.area === group.area} data-hue={style.hue} onClick={() => setArea(item.area)}>
              <style.Icon aria-hidden="true" /><span>{item.name}</span>
              <small aria-label={`${count} de ${item.tips.length} assistidas`}>{count === item.tips.length ? <Check aria-hidden="true" /> : `${count}/${item.tips.length}`}</small>
            </button></li>
          );
        })}</ul>
      </nav>
      <label className="qtl-pick">Disciplina
        <select value={group.area} onChange={(event) => setArea(event.target.value)}>
          {GROUPS.map((item) => <option key={item.area} value={item.area}>{item.name} ({seen(item.tips)}/{item.tips.length})</option>)}
        </select>
      </label>
      <div className="qtl-main" data-hue={hue}>
        <header>
          <i aria-hidden="true"><Icon /></i>
          <div>
            <h2>{group.name}</h2>
            <p>{total} {total === 1 ? "vídeo curto" : "vídeos curtos"}, cerca de {minutes} min, na ordem das aulas</p>
          </div>
          {next
            ? <button type="button" onClick={() => setOpen(next)}><Play aria-hidden="true" /> {done ? "Continuar" : "Começar"}</button>
            : <strong><CheckCircle2 aria-hidden="true" /> Tudo assistido</strong>}
          <div className="qtl-progress" role="progressbar" aria-label="Dicas assistidas na disciplina" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}><span style={{ width: `${(100 * done) / total}%` }} /></div>
        </header>
        <ol>{group.tips.map((tip, index) => (
          <li key={tip.id}><button type="button" data-seen={watched.has(tip.id) || undefined} aria-current={open?.id === tip.id || undefined} onClick={() => setOpen(tip)}>
            <i aria-hidden="true">{watched.has(tip.id) ? <Check /> : index + 1}</i>
            <span className="qtl-text"><b>{tip.title}</b><small>Aula: {topicLabel(tip.topicId)}</small></span>
            <span className="qtl-by">{tip.author}</span>
            <span className="qtl-time">{watched.has(tip.id) && <span className="sr-only">Assistida, </span>}{tipLength(tip.seconds)}</span>
            <PlayCircle aria-hidden="true" />
          </button></li>
        ))}</ol>
      </div>
      <QuickTipDialog tip={open} list={open ? TIPS.filter((tip) => tip.area === open.area) : []} onSelect={setOpen}>
        {open && <Link to="/dashboard/painel-investigador" search={{ d: D_OF[open.area], a: open.topicId, s: 0 } as never} aria-label="Estudar esta aula" title="Estudar esta aula"><BookOpen aria-hidden="true" /></Link>}
      </QuickTipDialog>
    </section>
  );
}
