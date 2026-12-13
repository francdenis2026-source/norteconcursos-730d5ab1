import { useEffect } from "react";
import type { RefObject } from "react";
import { useRouter } from "@tanstack/react-router";

/** Só caminhos internos do painel; nunca endereços de fora. */
const INTERNAL = /^\/dashboard(?:\/[A-Za-z0-9_.$-]+)*\/?(?:\?[A-Za-z0-9_=&%.,-]*)?(?:#[A-Za-z0-9_-]*)?$/;
const FLAG = "__ncNavInstalled";

/**
 * Links dentro das áreas de estudo (que rodam num iframe) abriam a página inteira de novo
 * (target="_parent"), mostrando a tela de carregamento. Aqui o clique vira navegação interna
 * do app: sem recarregar, sem tela de carregamento. Vale para qualquer iframe do mesmo site.
 */
export function useIframeNav(frame: RefObject<HTMLIFrameElement | null>) {
  const router = useRouter();
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const install = () => {
      let doc: Document | null = null;
      try {
        doc = el.contentDocument;
      } catch {
        return;
      }
      if (!doc || (doc as unknown as Record<string, unknown>)[FLAG]) return;
      (doc as unknown as Record<string, unknown>)[FLAG] = true;
      doc.addEventListener(
        "click",
        (event) => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const a = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
          if (!a || a.hasAttribute("download") || a.target === "_blank") return;
          const raw = a.getAttribute("href") ?? "";
          if (!raw.startsWith("/dashboard")) return;
          if (!INTERNAL.test(raw)) return;
          event.preventDefault();
          router.history.push(raw);
        },
        true,
      );
    };
    install();
    el.addEventListener("load", install);
    return () => el.removeEventListener("load", install);
  });
}
