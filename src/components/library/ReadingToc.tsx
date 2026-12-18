import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { List, PanelLeftClose, PanelLeftOpen } from "lucide-react";

type Item = { id: string; text: string; level: number };

const STORE_KEY = "nc.readingToc.hidden";
/** Distância do topo da janela a partir da qual um título já conta como "lido". */
const READ_LINE = 120;

function readHidden(): boolean {
  try {
    return window.localStorage.getItem(STORE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeHidden(value: boolean) {
  try {
    window.localStorage.setItem(STORE_KEY, value ? "1" : "0");
  } catch {
    /* sem armazenamento: a preferência vale só para esta visita */
  }
}

/**
 * Índice lateral "Neste material".
 * - Lê os títulos (h2/h3) do texto já renderizado e leva ao trecho escolhido.
 * - Acompanha a leitura: marca onde o aluno está, o que já passou e quanto do material já rolou.
 * - Pode ficar oculto: sobra uma tira fina com o progresso, e o índice abre sobre o texto ao clicar.
 */
export function ReadingToc({
  rootRef,
  watch,
}: {
  rootRef: RefObject<HTMLElement | null>;
  watch: string;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHidden(readHidden());
  }, []);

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
    setActiveIndex(0);
  }, [rootRef, watch]);

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root || items.length === 0) return;
    // O texto é impresso em colunas: a posição vertical não segue a ordem de leitura,
    // então vale o último título (na ordem do documento) que já passou da linha de leitura.
    let current = 0;
    items.forEach((item, index) => {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= READ_LINE) current = index;
    });
    setActiveIndex((prev) => (prev === current ? prev : current));
    const rect = root.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight * 0.6;
    const done = scrollable > 0 ? (READ_LINE - rect.top) / scrollable : 0;
    setPercent(Math.round(Math.min(1, Math.max(0, done)) * 100));
  }, [items, rootRef]);

  useEffect(() => {
    if (items.length === 0) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    measure();
    // capture: funciona também quando a rolagem acontece dentro de um contêiner, e não na janela.
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items, measure]);

  // Mantém o item atual visível dentro do próprio índice (sem mexer na rolagem da página).
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || panel.offsetParent === null) return;
    const li = panel.querySelector<HTMLElement>("li[data-active]");
    if (!li) return;
    const top = li.offsetTop;
    const bottom = top + li.offsetHeight;
    if (top < panel.scrollTop + 40 || bottom > panel.scrollTop + panel.clientHeight - 24) {
      panel.scrollTop = Math.max(0, top - panel.clientHeight / 3);
    }
  }, [activeIndex, hidden, open]);

  // Índice aberto sobre o texto: fecha com Esc ou ao clicar fora.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  if (items.length < 3) return null;
  const current = items[activeIndex] ?? items[0];

  const setVisibility = (nextHidden: boolean) => {
    setHidden(nextHidden);
    setOpen(false);
    writeHidden(nextHidden);
  };

  return (
    <nav
      ref={navRef}
      className="lr-toc no-print"
      aria-label="Neste material"
      data-hidden={hidden || undefined}
      data-open={open || undefined}
    >
      <button
        type="button"
        className="lr-toc__handle"
        aria-expanded={open}
        aria-label={`Mostrar o índice. Você está em: ${current?.text ?? ""}`}
        title={`${percent}% lido · ${current?.text ?? ""}`}
        onClick={() => setOpen((value) => !value)}
      >
        <List aria-hidden="true" />
        <span className="lr-toc__rail" aria-hidden="true">
          <i style={{ height: `${percent}%` }} />
        </span>
        <b aria-hidden="true">{percent}%</b>
      </button>
      <div className="lr-toc__panel" ref={panelRef}>
        <header>
          <p>
            Neste material <span>{percent}% lido</span>
          </p>
          <button
            type="button"
            className="lr-toc__hide"
            onClick={() => setVisibility(!hidden)}
            aria-label={hidden ? "Fixar o índice ao lado do texto" : "Ocultar o índice e usar a largura toda"}
            title={hidden ? "Fixar o índice" : "Ocultar o índice"}
          >
            {hidden ? <PanelLeftOpen aria-hidden="true" /> : <PanelLeftClose aria-hidden="true" />}
          </button>
        </header>
        <div className="lr-toc__bar" aria-hidden="true">
          <i style={{ width: `${percent}%` }} />
        </div>
        <ol>
          {items.map((item, index) => (
            <li
              key={item.id}
              data-level={item.level}
              data-active={index === activeIndex || undefined}
              data-read={index < activeIndex || undefined}
            >
              <a
                href={`#${item.id}`}
                aria-current={index === activeIndex ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  setActiveIndex(index);
                  if (hidden) setOpen(false);
                }}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ol>
        {hidden ? null : <p className="lr-toc__tip">Oculte o índice para ler na largura total.</p>}
      </div>
    </nav>
  );
}
