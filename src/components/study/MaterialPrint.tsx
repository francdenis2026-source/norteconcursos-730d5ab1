import type { RefObject } from "react";
import { Printer } from "lucide-react";
import "@/styles/material-print.css";

/**
 * Imprimir / salvar em PDF só o material alvo, sem biblioteca pesada:
 * clona o texto já renderizado para uma folha isolada (cabeçalho com
 * disciplina/assunto, texto justificado e assinatura no rodapé de cada
 * página) e chama a impressão do navegador, onde "Salvar como PDF"
 * gera a apostila. Menu, botões, estrela e controles ficam fora.
 */
export function printMaterial({
  title,
  kicker,
  target,
}: {
  title: string;
  kicker?: string | undefined;
  target: HTMLElement | null;
}) {
  if (!target || typeof document === "undefined") return;

  const clone = target.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");
  // Fora da apostila: controles, navegação interna e a assinatura da tela
  // (a folha tem a sua, no rodapé de cada página).
  clone
    .querySelectorAll(
      "button, input, select, textarea, [role='tablist'], .no-print, .nc-audio, .nc-material-signature, .portuguese-reader__index, .vcx-check__progress",
    )
    .forEach((node) => node.remove());
  // Tópicos recolhidos abrem na folha; link vira só o texto.
  clone.querySelectorAll("details").forEach((details) => details.setAttribute("open", ""));
  clone.querySelectorAll("a").forEach((link) => link.removeAttribute("href"));

  const sheet = document.createElement("div");
  sheet.className = "nc-print-sheet";
  sheet.lang = "pt-BR";
  sheet.setAttribute("aria-hidden", "true");

  const header = document.createElement("header");
  header.className = "nc-print-sheet__header";
  if (kicker) {
    const kickerEl = document.createElement("p");
    kickerEl.className = "nc-print-sheet__kicker";
    kickerEl.textContent = kicker;
    header.append(kickerEl);
  }
  const titleEl = document.createElement("h1");
  titleEl.textContent = title;
  header.append(titleEl);
  const brand = document.createElement("p");
  brand.className = "nc-print-sheet__brand";
  brand.textContent = "Norte Concursos";
  header.append(brand);

  const body = document.createElement("div");
  body.className = "nc-print-sheet__body";
  body.append(clone);

  const footer = document.createElement("footer");
  footer.className = "nc-print-sheet__footer";
  footer.innerHTML =
    "Norte Concursos · Desenvolvido por <strong>Franc D'nis</strong>, Feijó, Acre";

  sheet.append(header, body, footer);
  document.body.append(sheet);
  document.body.classList.add("nc-printing");

  const previousTitle = document.title;
  document.title = title;

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.body.classList.remove("nc-printing");
    sheet.remove();
    document.title = previousTitle;
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  // Alguns navegadores móveis não disparam afterprint: restaura mesmo assim.
  window.setTimeout(cleanup, 60_000);

  window.print();
}

export function MaterialPrintButton({
  title,
  kicker,
  targetRef,
  compact = false,
}: {
  title: string;
  kicker?: string | undefined;
  targetRef: RefObject<HTMLElement | null>;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className="nc-print-btn no-print"
      title="Imprimir ou salvar como PDF (só este material)"
      aria-label="Imprimir ou salvar como PDF"
      onClick={() => printMaterial({ title, kicker, target: targetRef.current })}
    >
      <Printer size={compact ? 16 : 14} aria-hidden="true" /> {!compact && <span>Imprimir / PDF</span>}
    </button>
  );
}
