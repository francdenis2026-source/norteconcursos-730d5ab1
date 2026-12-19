// PDF da lista de códigos: disciplina > assunto > código + começo do enunciado.
// @ts-expect-error - build ES do jspdf sem tipos próprios (ver vite.config.ts)
import { jsPDF } from "jspdf/dist/jspdf.es.min.js";
import { PDF_BRAND } from "@/lib/pdfBrand";

type Row = { subject: string; topic: string | null; code: string; preview: string };

export function questionCodesPdf(rows: Row[], scope: string): Blob {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 14, CODE_W = 30, TEXT_W = W - M * 2 - CODE_W;
  const bottom = 282;
  let y = 0;
  let page = 0;

  const footer = () => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(110, 120, 135);
    doc.setDrawColor(196, 153, 68);
    doc.setLineWidth(0.4);
    doc.line(M, 286, W - M, 286);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 27, 45);
    doc.text(`${PDF_BRAND.nome.toUpperCase()} · ${PDF_BRAND.site}`, M, 291);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(110, 120, 135);
    doc.text(`${PDF_BRAND.desenvolvedor} · digite o código na Área do aluno para responder`, M, 295);
    doc.text(`Página ${page}`, W - M, 291, { align: "right" });
  };
  const newPage = () => {
    if (page) {
      footer();
      doc.addPage();
    }
    page += 1;
    y = 16;
  };
  const ensure = (h: number) => {
    if (y + h > bottom) newPage();
  };

  newPage();
  doc.setFillColor(15, 27, 45);
  doc.rect(0, 0, W, 9, "F");
  doc.setFillColor(196, 153, 68);
  doc.rect(0, 9, W, 0.8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(PDF_BRAND.nome.toUpperCase(), M, 6);
  doc.setFont("helvetica", "normal");
  doc.text(PDF_BRAND.desenvolvedor, W - M, 6, { align: "right" });
  y += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(15, 27, 45);
  doc.text("Códigos das questões", M, y + 4);
  y += 11;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(90, 100, 118);
  const subjects = new Set(rows.map((r) => r.subject)).size;
  doc.text(`${scope} · ${rows.length.toLocaleString("pt-BR")} questões · ${subjects} disciplina(s)`, M, y);
  y += 8;

  const sorted = [...rows].sort(
    (a, b) =>
      a.subject.localeCompare(b.subject, "pt-BR") ||
      (a.topic ?? "~").localeCompare(b.topic ?? "~", "pt-BR") ||
      a.preview.localeCompare(b.preview, "pt-BR"),
  );
  let lastSubject = "";
  let lastTopic: string | null | undefined;
  for (const r of sorted) {
    if (r.subject !== lastSubject) {
      ensure(22);
      y += 3;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(15, 27, 45);
      doc.text(r.subject, M, y);
      doc.setDrawColor(176, 125, 16);
      doc.setLineWidth(0.5);
      doc.line(M, y + 1.6, W - M, y + 1.6);
      y += 7;
      lastSubject = r.subject;
      lastTopic = undefined;
    }
    if (r.topic !== lastTopic) {
      ensure(12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.8);
      doc.setTextColor(176, 125, 16);
      const t = doc.splitTextToSize(r.topic ?? "Sem assunto definido", W - M * 2) as string[];
      doc.text(t, M, y);
      y += t.length * 3.8 + 1;
      lastTopic = r.topic;
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    const lines = (doc.splitTextToSize(`${r.preview}…`, TEXT_W) as string[]).slice(0, 2);
    const h = lines.length * 3.6 + 2;
    ensure(h);
    doc.setFont("courier", "bold");
    doc.setFontSize(8.4);
    doc.setTextColor(15, 27, 45);
    doc.text(r.code, M, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(43, 52, 69);
    doc.text(lines, M + CODE_W, y);
    y += h;
    doc.setDrawColor(223, 227, 234);
    doc.setLineWidth(0.2);
    doc.line(M, y - 1.4, W - M, y - 1.4);
  }
  footer();
  return doc.output("blob");
}
