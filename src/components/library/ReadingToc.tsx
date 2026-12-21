import { useEffect, useState, type RefObject } from "react";
import { List } from "lucide-react";

type Item = { target: HTMLElement; text: string; level: number };

/**
 * Índice compacto na barra do leitor. O seletor nativo abre sobre o conteúdo
 * (incluindo tela cheia e celular), sem roubar uma coluna ou linha do texto.
 */
export function ReadingToc({ rootRef, watch }: {
  rootRef: RefObject<HTMLElement | null>;
  watch: string;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const sections = root.querySelectorAll<HTMLElement>(".portuguese-reader__topic > summary h2");
    const headings = sections.length ? sections : root.querySelectorAll<HTMLElement>(".study-prose h2, .study-prose h3, .legal-reading-prose h2, .legal-reading-prose h3");
    const found = Array.from(headings).flatMap((heading) => {
      const text = (heading.textContent ?? "").replace(/\s+/g, " ").trim();
      const target = heading.closest<HTMLElement>(".portuguese-reader__topic") ?? heading;
      return text ? [{ target, text, level: heading.tagName === "H3" ? 3 : 2 }] : [];
    });
    setItems(found);
    setActive(0);
    let frame = 0;
    const measure = () => {
      const top = root.closest(".lr-doc")?.getBoundingClientRect().top ?? 0;
      let current = 0;
      found.forEach(({ target }, index) => {
        if (target.getClientRects().length && target.getBoundingClientRect().top <= top + 110) current = index;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; measure(); });
    };
    measure();
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [rootRef, watch]);

  if (!items.length) return null;

  return (
    <label className="lr-index-control no-print" title={items[active]?.text ?? "Índice do material"}>
      <List size={15} aria-hidden="true" />
      <select aria-label="Índice do material" value="" onChange={(event) => {
        const index = Number(event.target.value);
        const item = items[index];
        if (!item) return;
        for (let node: HTMLElement | null = item.target; node; node = node.parentElement) {
          if (node instanceof HTMLDetailsElement) node.open = true;
        }
        item.target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
        setActive(index);
      }}>
        <option value="" disabled>Índice · {active + 1}/{items.length}</option>
        {items.map((item, index) => (
          <option key={index} value={index}>{item.level === 3 ? "  — " : ""}{index + 1}. {item.text}</option>
        ))}
      </select>
    </label>
  );
}
