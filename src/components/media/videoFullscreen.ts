/** Keep the YouTube iframe in its original DOM node when switching display modes. */
export type VideoDisplay = "normal" | "native" | "expanded";
export const VIDEO_MOBILE_QUERY = "(max-width: 1100px), (max-width: 1366px) and (pointer: coarse)";

type FullscreenDocument = Pick<Document, "fullscreenElement" | "fullscreenEnabled" | "exitFullscreen">;
type PlayerElement = Pick<HTMLElement, "requestFullscreen" | "setAttribute" | "removeAttribute" | "showPopover" | "hidePopover">;

export async function enterVideoDisplay(
  element: PlayerElement,
  doc: FullscreenDocument,
  allowExpanded: boolean,
): Promise<VideoDisplay> {
  if (doc.fullscreenEnabled && typeof element.requestFullscreen === "function") {
    try {
      await element.requestFullscreen();
      return "native";
    } catch { /* iOS or browser policy: retain the same player in the expanded layout. */ }
  }
  if (!allowExpanded) return "normal";
  if (typeof element.showPopover === "function") {
    try {
      element.setAttribute("popover", "manual");
      element.showPopover();
    } catch {
      element.removeAttribute("popover");
    }
  }
  return "expanded";
}

export async function exitVideoDisplay(element: PlayerElement, doc: FullscreenDocument, mode: VideoDisplay) {
  if (mode === "native" && Object.is(doc.fullscreenElement, element)) {
    await doc.exitFullscreen();
  }
  if (mode === "expanded") {
    try { element.hidePopover?.(); } catch { /* CSS fallback or already closed. */ }
    element.removeAttribute("popover");
  }
}
