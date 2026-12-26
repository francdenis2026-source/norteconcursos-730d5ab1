/**
 * Download assinado das peças em imagem do Estudo Visual.
 *
 * A assinatura precisa viajar com o arquivo compartilhado, não só aparecer
 * na interface (MaterialSignature):
 * - Peças SVG já trazem a faixa de assinatura gravada no próprio arquivo
 *   (rodapé vetorial abaixo da imagem, sem cobrir o conteúdo), então o
 *   download é o arquivo como está — e o link direto também vai assinado.
 * - Imagens já assinadas na origem também são baixadas sem outra faixa.
 * - Peças raster sem assinatura (WebP/PNG de public/media/resumos e visuais) são limpas no
 *   servidor; aqui o navegador desenha a imagem num canvas, acrescenta a
 *   mesma faixa abaixo dela e baixa um PNG assinado. O link direto do
 *   arquivo raster continua sem assinatura — por isso o botão é o caminho
 *   de compartilhamento dessas peças.
 */

export const VISUAL_SIGNATURE_TEXT =
  "Norte Concursos · Desenvolvido por Franc D'nis, Feijó, Acre";

/** Verdadeiro quando a peça já carrega a assinatura no próprio arquivo. */
export function isSignedInFile(src: string | undefined, signedImage = false): boolean {
  return !!src && (signedImage || /\.svg($|\?)/i.test(src));
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Não foi possível carregar ${src}`));
    img.src = src;
  });
}

function triggerDownload(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * Baixa a peça com a assinatura. `filenameBase` sem extensão
 * (ex.: id do cartão, com "-verso" quando o verso está virado).
 */
export async function downloadSignedVisual(
  src: string,
  filenameBase: string,
  signedImage = false,
): Promise<void> {
  if (isSignedInFile(src, signedImage)) {
    // Mantém o formato e os bytes da peça assinada, sem segunda faixa.
    const res = await fetch(src);
    if (!res.ok) throw new Error(`Falha ao baixar ${src} (${res.status})`);
    const url = URL.createObjectURL(await res.blob());
    try {
      const ext = src.match(/\.(svg|webp|png|jpe?g)(?:$|\?)/i)?.[1] ?? "svg";
      triggerDownload(url, `${filenameBase}-norte-concursos.${ext}`);
    } finally {
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
    return;
  }

  const [img, logo] = await Promise.all([
    loadImage(src),
    loadImage("/media/brand/norte-mark.svg").catch(() => null),
  ]);
  const W = img.naturalWidth;
  const H = img.naturalHeight;
  if (!W || !H) throw new Error("Imagem sem dimensões para baixar.");

  // Mesma proporção da faixa gravada nos SVG: 72px numa peça de 960 de
  // largura, com piso para peças estreitas continuarem legíveis.
  const band = Math.max(56, Math.round(W * 0.075));
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H + band;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponível neste navegador.");

  ctx.drawImage(img, 0, 0, W, H);
  ctx.fillStyle = "#0e1626";
  ctx.fillRect(0, H, W, band);
  ctx.fillStyle = "#c9a227";
  ctx.fillRect(0, H, W, Math.max(2, Math.round(band * 0.04)));

  const logoSize = Math.round(band * 0.61);
  const gap = Math.round(band * 0.22);
  const parts: { text: string; bold: boolean; color: string }[] = [
    { text: "Norte Concursos", bold: true, color: "#e2c27a" },
    { text: " · Desenvolvido por ", bold: false, color: "#f5f1e6" },
    { text: "Franc D'nis", bold: true, color: "#f5f1e6" },
    { text: ", Feijó, Acre", bold: false, color: "#f5f1e6" },
  ];
  const font = (size: number, bold: boolean) =>
    `${bold ? "700 " : ""}${size}px "Segoe UI", Arial, Helvetica, sans-serif`;
  // Encolhe a fonte até o conjunto (logo + texto) caber com margens.
  let size = Math.round(band * 0.375);
  const measure = (s: number) =>
    parts.reduce((sum, p) => {
      ctx.font = font(s, p.bold);
      return sum + ctx.measureText(p.text).width;
    }, 0);
  while (size > 12 && logoSize + gap + measure(size) > W - band * 0.8) {
    size -= 1;
  }
  const textWidth = measure(size);
  let x = Math.max(band * 0.4, (W - logoSize - gap - textWidth) / 2);
  if (logo) {
    ctx.drawImage(logo, x, H + (band - logoSize) / 2, logoSize, logoSize);
  }
  x += logoSize + gap;
  ctx.textBaseline = "middle";
  for (const p of parts) {
    ctx.font = font(size, p.bold);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, x, H + band / 2 + 1);
    x += ctx.measureText(p.text).width;
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png"),
  );
  if (!blob) throw new Error("Não foi possível gerar o PNG assinado.");
  const url = URL.createObjectURL(blob);
  try {
    triggerDownload(url, `${filenameBase}-norte-concursos.png`);
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
}
