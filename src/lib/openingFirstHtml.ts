/** Marca, no corpo da página, o ponto logo depois da abertura. */
export const STYLES_READY_ID = "norte-styles-ready";

const SHEET = /<link rel="stylesheet"[^>]*data-precedence="[^"]*"[^>]*>/g;

/**
 * Folhas de estilo no <head> impedem o navegador de pintar qualquer coisa: a tela ficava em
 * branco até tudo baixar e só então a abertura começava, como se fossem dois carregamentos.
 * Aqui elas passam para logo depois da abertura, que já leva o próprio estilo em linha.
 * A ordem entre as folhas não muda e o app continua coberto até elas chegarem.
 */
export function openingFirst(html: string): string {
  const headEnd = html.indexOf("</head>");
  const marker = html.indexOf(`<script id="${STYLES_READY_ID}"`);
  if (headEnd < 0 || marker < headEnd) return html;
  const head = html.slice(0, headEnd);
  const sheets = head.match(SHEET);
  if (!sheets) return html;
  return head.replace(SHEET, "").replace(/<html\b/, '<html data-norte-css="wait"')
    + html.slice(headEnd, marker) + sheets.join("") + html.slice(marker);
}

/** Aplica openingFirst só ao começo do documento da homepage; o restante segue em fluxo contínuo. */
export function openingFirstResponse(request: Request, response: Response): Response {
  if (request.method !== "GET" || new URL(request.url).pathname !== "/" || response.status !== 200 || !response.body) return response;
  if (!response.headers.get("content-type")?.includes("text/html")) return response;
  const encoder = new TextEncoder();
  let held: Uint8Array | null = new Uint8Array(0);
  const release = (controller: TransformStreamDefaultController<Uint8Array>, bytes: Uint8Array, text: string) => {
    controller.enqueue(encoder.encode(openingFirst(text)));
    // Um caractere cortado no fim do pedaço segue intacto, na frente do próximo.
    const rest = bytes.slice(encoder.encode(text).length);
    if (rest.length) controller.enqueue(rest);
    held = null;
  };
  const body = response.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      if (!held) return controller.enqueue(chunk);
      const bytes: Uint8Array = new Uint8Array(held.length + chunk.length);
      bytes.set(held);
      bytes.set(chunk, held.length);
      held = bytes;
      const text = new TextDecoder().decode(bytes, { stream: true });
      // Sem o marcador em 512 KB, entrega como está.
      if (text.includes(`<script id="${STYLES_READY_ID}"`) || bytes.length > 524_288) release(controller, bytes, text);
    },
    flush(controller) {
      if (held?.length) release(controller, held, new TextDecoder().decode(held, { stream: true }));
    },
  }));
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}
