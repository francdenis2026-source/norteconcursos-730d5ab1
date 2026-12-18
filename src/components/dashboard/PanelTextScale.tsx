import { useEffect, useRef, useState } from "react";
import { ALargeSmall, Maximize, Minimize, RotateCcw } from "lucide-react";
import { Hint } from "@/components/ui/hint";
import "./PanelTextScale.css";

/** Só amplia a partir do padrão (100%), em passos discretos e moderados: 100, 110, 120, 130, 140 e 150%. */
const LEVELS = [1, 1.1, 1.2, 1.3, 1.4, 1.5] as const;
const LABELS = ["Padrão", "Médio", "Grande", "Maior", "Extra", "Máximo"] as const;
const KEY = "norte:panel-text-scale";
/** Aceita valores salvos por versões antigas (1.08, 1.16, 1.25, 1.35) e leva ao passo mais próximo. */
function valid(value: number) {
  if (!Number.isFinite(value) || value <= 1) return 1;
  return LEVELS.reduce((best, v) => (Math.abs(v - value) < Math.abs(best - value) - 0.0001 ? v : best), 1 as number);
}
function apply(value: number) {
  document.documentElement.style.setProperty("--panel-text-scale", String(value));
  document.documentElement.style.removeProperty("-webkit-text-size-adjust");
  document.documentElement.style.removeProperty("text-size-adjust");
  // Áreas dentro de quadros (estudo, plano, guias) recebem o mesmo tamanho de texto.
  document.querySelectorAll("iframe").forEach((frame) => {
    try {
      frame.contentWindow?.postMessage({ ncScale: value }, "*");
    } catch {
      /* quadro inacessível */
    }
  });
}

export function PanelTextScale({ fullscreen }: { fullscreen?: { active: boolean; toggle: () => void } } = {}) {
  const [scale, setScale] = useState<number>(1);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stored = 1;
    try {
      stored = valid(Number(window.localStorage.getItem(KEY)));
    } catch {
      /* Storage optional */
    }
    setScale(stored);
    apply(stored);
    return () => {
      document.documentElement.style.removeProperty("--panel-text-scale");
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const esc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const change = (value: number) => {
    const next = valid(value);
    setScale(next);
    apply(next);
    try {
      window.localStorage.setItem(KEY, String(next));
    } catch {
      /* Storage optional */
    }
  };
  const index = LEVELS.findIndex((v) => v === scale);

  return (
    <div className="panel-text-control" ref={ref}>
      <Hint content={fullscreen ? "Visualização: texto e tela cheia" : "Tamanho dos textos"}>
        <button
          type="button"
          className="panel-text-control__trigger"
          data-active={scale > 1 || undefined}
          aria-label={fullscreen ? "Visualização: tamanho do texto e tela cheia" : "Ajustar tamanho dos textos do painel"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <ALargeSmall aria-hidden="true" />
        </button>
      </Hint>
      {open && (
        <div className="panel-text-control__popover" role="group" aria-label="Tamanho do texto">
          <header>
            <strong>Tamanho do texto</strong>
            <output aria-live="polite">{LABELS[index] ?? LABELS[0]} · {Math.round(scale * 100)}%</output>
          </header>
          <div className="panel-text-control__slider">
            <button
              type="button"
              className="panel-text-control__step"
              aria-label="Diminuir texto"
              disabled={index === 0}
              onClick={() => change(LEVELS[Math.max(0, index - 1)] ?? 1)}
            >
              <span aria-hidden="true">A</span>
            </button>
            <input
              type="range"
              min={0}
              max={LEVELS.length - 1}
              step={1}
              value={index}
              aria-label="Tamanho do texto"
              aria-valuetext={`${LABELS[index] ?? LABELS[0]}, ${Math.round(scale * 100)}%`}
              style={{ ["--fill" as string]: `${(index / (LEVELS.length - 1)) * 100}%` }}
              onChange={(event) => change(LEVELS[Number(event.target.value)] ?? 1)}
            />
            <button
              type="button"
              className="panel-text-control__step panel-text-control__step--big"
              aria-label="Aumentar texto"
              disabled={index === LEVELS.length - 1}
              onClick={() => change(LEVELS[Math.min(LEVELS.length - 1, index + 1)] ?? 1)}
            >
              <span aria-hidden="true">A</span>
            </button>
          </div>
          <p className="panel-text-control__preview" style={{ fontSize: `${scale}em` }} aria-hidden="true">
            Leitura confortável em qualquer tela.
          </p>
          <footer>
            <span>Aumenta só as letras; botões e menus mantêm o tamanho.</span>
            <button type="button" className="panel-text-control__reset" disabled={scale === 1} onClick={() => change(1)}>
              <RotateCcw aria-hidden="true" /> Restaurar
            </button>
          </footer>
          {fullscreen && (
            <button
              type="button"
              className="panel-text-control__full"
              aria-pressed={fullscreen.active}
              onClick={() => { setOpen(false); fullscreen.toggle(); }}
            >
              {fullscreen.active ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
              {fullscreen.active ? "Sair da tela cheia (Esc)" : "Estudar em tela cheia"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
