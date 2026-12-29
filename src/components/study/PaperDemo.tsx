import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Rotate3d } from "lucide-react";
import { CAMADA, TECNICAS_PAPEL } from "@/data/tecnicasPapel";
import type { PaperScene, Tag } from "@/lib/paperScene";
import "@/styles/paper-demo.css";

/** Pausa para ler a explicação antes do próximo passo, em milissegundos. */
const READ_MS = 2600;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Demonstração 3D: o aluno escolhe a técnica e acompanha o que é feito com a folha. */
export default function PaperDemo() {
  const [chosen, setChosen] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const technique = TECNICAS_PAPEL[chosen]!, last = technique.passos.length - 1, now = technique.passos[step]!;
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), tags = useRef<HTMLDivElement>(null), meter = useRef<HTMLDivElement>(null);
  const scene = useRef<PaperScene | null>(null);
  const live = useRef({ playing, step, last }); live.current = { playing, step, last };
  const timer = useRef(0), drag = useRef<[number, number] | null>(null), first = useRef(true);

  useEffect(() => {
    let off = false, sizes: ResizeObserver | undefined;
    const paint = (list: Tag[], at: number) => {
      const box = tags.current; if (!box) return;
      const width = box.clientWidth;
      while (box.children.length < list.length) box.append(document.createElement("span"));
      [...box.children].forEach((node, i) => {
        const el = node as HTMLElement, tag = list[i];
        el.dataset["on"] = String(!!tag?.on); if (!tag) return;
        if (el.textContent !== tag.text) el.textContent = tag.text;
        const half = el.offsetWidth / 2 + 6;
        el.style.transform = `translate(${Math.round(Math.min(width - half, Math.max(half, tag.x)))}px, ${Math.round(Math.max(40, tag.y))}px) translate(-50%, calc(-100% - 12px))`;
      });
      // pH ilustrativo: ácido no começo, neutralizado quando o produto age.
      const ph = 4.5 + 3.3 * Math.min(1, Math.max(0, (at - 0.4) / 1.5));
      if (meter.current) { meter.current.style.setProperty("--ph", String(ph / 14)); meter.current.querySelector("b")!.textContent = `pH ${ph.toFixed(1).replace(".", ",")}`; }
    };
    const arrived = () => {
      window.clearTimeout(timer.current);
      if (live.current.playing) timer.current = window.setTimeout(() => { const l = live.current; if (l.playing) { if (l.step < l.last) setStep(l.step + 1); else setPlaying(false); } }, READ_MS);
    };
    // O 3D só é baixado quando a demonstração está perto da tela.
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      near.disconnect();
      void import("@/lib/paperScene").then((m) => {
        const box = stage.current; if (off || !box || !canvas.current) return;
        const made = m.createPaperScene(canvas.current, paint, arrived);
        scene.current = made;
        sizes = new ResizeObserver(() => made.resize(box.clientWidth, box.clientHeight)); sizes.observe(box);
        made.resize(box.clientWidth, box.clientHeight);
        setState("ready");
      }).catch(() => { if (!off) setState("failed"); });
    }, { rootMargin: "300px" });
    if (stage.current) near.observe(stage.current);
    return () => { off = true; window.clearTimeout(timer.current); near.disconnect(); sizes?.disconnect(); scene.current?.dispose(); scene.current = null; };
  }, []);

  useEffect(() => { if (state === "ready") scene.current?.set(technique.id); }, [state, technique.id]);
  useEffect(() => {
    window.clearTimeout(timer.current);
    if (state === "ready") scene.current?.to(step, still());
    // Sem movimento (ou sem 3D) não há chegada: a pausa de leitura conta daqui.
    if (playing && (state !== "ready" || still() || first.current)) {
      first.current = false;
      timer.current = window.setTimeout(() => { if (step < last) setStep(step + 1); else setPlaying(false); }, state === "ready" && !still() ? 500 : READ_MS);
    }
  }, [state, step, playing, last, technique.id]);

  const pick = (i: number) => { setPlaying(false); setChosen(i); setStep(0); };
  const go = (i: number) => { setPlaying(false); setStep(i); };
  const play = () => { if (playing) return setPlaying(false); first.current = true; if (step === last) setStep(0); setPlaying(true); };
  const arrows = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0; if (!move) return;
    event.preventDefault(); event.stopPropagation();
    const next = (chosen + move + TECNICAS_PAPEL.length) % TECNICAS_PAPEL.length;
    pick(next); (event.currentTarget.children[next] as HTMLElement).focus();
  };
  const move = (event: PointerEvent) => {
    if (!drag.current) return;
    scene.current?.orbit(-(event.clientX - drag.current[0]) * 0.008, (event.clientY - drag.current[1]) * 0.006);
    drag.current = [event.clientX, event.clientY];
  };

  return (
    <section className="pd no-print" aria-label="Demonstração das técnicas do papel">
      <div className="pd-tabs" role="tablist" aria-label="Escolha a técnica" onKeyDown={arrows}>
        {TECNICAS_PAPEL.map((t, i) => <button key={t.id} type="button" role="tab" id={`pd-${t.id}`} aria-controls="pd-painel" aria-selected={i === chosen} tabIndex={i === chosen ? 0 : -1} onClick={() => pick(i)}>{t.nome}</button>)}
      </div>
      <div className="pd-body" id="pd-painel" role="tabpanel" aria-labelledby={`pd-${technique.id}`}>
        <div className="pd-view">
          <div className="pd-problem"><b>Situação</b> {technique.problema}</div>
          <div className="pd-stage" ref={stage} data-state={state} onPointerDown={(e) => { drag.current = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
            <canvas ref={canvas} role="img" aria-label={`${technique.nome}, passo ${step + 1}: ${now.titulo}. ${now.texto}`} />
            <div className="pd-tags" ref={tags} aria-hidden="true" />
            {technique.id === "desacidificacao" && state === "ready" && <div className="pd-ph" ref={meter}><b>pH 4,5</b><i aria-hidden="true" /><small>Valores ilustrativos</small></div>}
            {state === "loading" && <span className="pd-note">Preparando a bancada…</span>}
            {state === "failed" && <span className="pd-note">Este aparelho não abriu o 3D. Acompanhe pelos passos e pelo corte lateral.</span>}
            {state === "ready" && <span className="pd-hint"><Rotate3d aria-hidden="true" /> Arraste para girar</span>}
          </div>
          <div className="pd-controls">
            <button type="button" onClick={() => go(step - 1)} disabled={!step} aria-label="Passo anterior"><ChevronLeft aria-hidden="true" /></button>
            <button type="button" className="pd-play" onClick={play}>{playing ? <Pause aria-hidden="true" /> : step === last ? <RotateCcw aria-hidden="true" /> : <Play aria-hidden="true" />}{playing ? "Pausar" : step === last ? "Ver de novo" : "Assistir"}</button>
            <button type="button" onClick={() => go(step + 1)} disabled={step === last} aria-label="Próximo passo"><ChevronRight aria-hidden="true" /></button>
          </div>
        </div>
        <div className="pd-side">
          <ol className="pd-steps">
            {technique.passos.map((p, i) => <li key={p.titulo} data-on={i === step} data-done={i < step}>
              <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined}><i aria-hidden="true">{i + 1}</i><span>{p.titulo}</span></button>
              {i === step && <div className="pd-text">{p.texto}</div>}
            </li>)}
          </ol>
          <div className="pd-cut">
            <b>Corte lateral, de cima para baixo</b>
            <ul>{now.corte.map((layer, i) => <li key={`${layer}-${i}`} data-layer={layer}><i aria-hidden="true" /><span>{CAMADA[layer]}</span></li>)}</ul>
          </div>
        </div>
      </div>
      <div className="pd-exam"><b>Na prova</b> {technique.prova}</div>
    </section>
  );
}
