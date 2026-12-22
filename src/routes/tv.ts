import { createFileRoute } from "@tanstack/react-router";
import { tvPageHtml } from "@/lib/tvPage";

/** Endereço que a pessoa digita no navegador da televisão. */
export const Route = createFileRoute("/tv")({
  server: {
    handlers: {
      GET: ({ request }) => new Response(tvPageHtml(request.url), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "strict-origin-when-cross-origin" },
      }),
    },
  },
});
