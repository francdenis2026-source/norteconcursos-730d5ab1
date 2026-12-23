import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/** Setas nas bordas de uma lista que rola. Navegador de TV não tem roda nem gesto: sem elas, o fim da lista fica fora de alcance. */
export function ScrollSteps({ box, what, children }: { box: RefObject<HTMLElement | null>; what: string; children: ReactNode }) {
  const [more, setMore] = useState({ up: false, down: false });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const check = () => {
      const rolls = /auto|scroll/.test(getComputedStyle(el).overflowY) && el.scrollHeight - el.clientHeight > 8;
      const up = rolls && el.scrollTop > 4;
      const down = rolls && el.scrollTop < el.scrollHeight - el.clientHeight - 4;
      setMore((old) => (old.up === up && old.down === down ? old : { up, down }));
    };
    const sizes = new ResizeObserver(check);
    const watch = () => { sizes.disconnect(); sizes.observe(el); Array.from(el.children).forEach((child) => sizes.observe(child)); check(); };
    const nodes = new MutationObserver(watch);
    nodes.observe(el, { childList: true });
    el.addEventListener("scroll", check, { passive: true });
    watch();
    return () => { sizes.disconnect(); nodes.disconnect(); el.removeEventListener("scroll", check); };
  }, [box]);
  const step = (side: 1 | -1) => {
    const el = box.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ top: side * Math.max(120, el.clientHeight * 0.7), behavior: calm ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="vl-step" data-side="up" hidden={!more.up}><button type="button" aria-label={`Subir a lista de ${what}`} title="Subir" onClick={() => step(-1)}><ChevronUp aria-hidden="true" /></button></div>
      {children}
      <div className="vl-step" data-side="down" hidden={!more.down}><button type="button" aria-label={`Ver mais ${what}`} title={`Ver mais ${what}`} onClick={() => step(1)}><ChevronDown aria-hidden="true" /><span>Mais {what}</span></button></div>
    </>
  );
}
