import { useEffect, useState, type RefObject } from "react";

type Item = { id: string; text: string; level: number };

/** Índice lateral "Neste material": lê os títulos (h2/h3) do texto já renderizado e leva ao trecho escolhido. */
export function ReadingToc({ rootRef, watch }: { rootRef: RefObject<HTMLElement | null>; watch: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const found: Item[] = [];
    root.querySelectorAll<HTMLElement>(".study-prose h2, .study-prose h3").forEach((el, index) => {
      const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
      if (!text) return;
      if (!el.id) el.id = `lr-sec-${index}`;
      found.push({ id: el.id, text, level: el.tagName === "H2" ? 2 : 3 });
    });
    setItems(found);
  }, [rootRef, watch]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || items.length === 0 || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-72px 0px -70% 0px" },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items, rootRef]);

  if (items.length < 3) return null;
  return (
    <nav className="lr-toc no-print" aria-label="Neste material">
      <p>Neste material</p>
      <ol>
        {items.map((item) => (
          <li key={item.id} data-level={item.level} data-active={active === item.id || undefined}>
            <a
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
