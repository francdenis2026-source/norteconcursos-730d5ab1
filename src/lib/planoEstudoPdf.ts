// PDF profissional do cronograma de estudos (Plano de estudo PC-AC).
// Layout: capa-resumo com marca, métricas e carga por matéria; depois semanas e dias com horários, tarefas e caixas de conclusão.
// Todo PDF exportado da plataforma leva a marca do Norte Concursos e o nome do desenvolvedor.
// @ts-expect-error -- jspdf não publica tipos para este subpath; o export tem a mesma forma de "jspdf".
import { jsPDF } from "jspdf/dist/jspdf.es.min.js";
import { loadPcAcPdfAssets } from "@/lib/pcAcPdfAssets";
import { PDF_BRAND } from "@/lib/pdfBrand";

export type PlanoPdfBloco = { hora: string; materia: string; tarefa: string; assunto: string; feito: boolean; cor: string };
export type PlanoPdfDia = { iso: string; dia: number; fase: string; blocos: PlanoPdfBloco[] };
export type PlanoPdfEntrada = { dias: PlanoPdfDia[]; titulo?: string; subtitulo?: string };

type RGB = [number, number, number];
const NAVY: RGB = [16, 27, 38];
const GOLD: RGB = [196, 153, 68];
const GOLD_DEEP: RGB = [140, 108, 44];
const INK: RGB = [28, 32, 40];
const MUTED: RGB = [98, 106, 118];
const LINE: RGB = [222, 224, 229];
const PAPER: RGB = [250, 249, 246];
const GREEN: RGB = [22, 140, 70];

const W = 595.28;
const H = 841.89;
const M = 40;
const CW = W - M * 2;
const TOP = 70; // início do conteúdo nas páginas seguintes
const BOTTOM = H - 58; // limite antes do rodapé

const WD = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

const limpar = (v: string) => v.replace(/[^\u0020-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026]/g, "").replace(/\s+/g, " ").trim();
const rgb = (hex: string): RGB => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return [100, 116, 139];
  const n = parseInt(m[1]!, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const dt = (iso: string) => new Date(`${iso}T00:00:00Z`);
const br = (iso: string) => iso.split("-").reverse().join("/");
const curto = (iso: string) => `${iso.slice(8, 10)} ${MESES[Number(iso.slice(5, 7)) - 1]}`;
const minutos = (hora: string) => {
  const m = /(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/.exec(hora);
  if (!m) return 0;
  return Math.max(0, Number(m[3]) * 60 + Number(m[4]) - (Number(m[1]) * 60 + Number(m[2])));
};
const horas = (min: number) => {
  const h = Math.floor(min / 60);
  const r = min % 60;
  return r ? `${h}h${String(r).padStart(2, "0")}` : `${h}h`;
};
/** Segunda-feira da semana de uma data ISO. */
const segunda = (iso: string) => {
  const d = dt(iso);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};

export async function gerarPlanoEstudoPdf(entrada: PlanoPdfEntrada) {
  const dias = entrada.dias.filter((d) => d.blocos.length);
  const { logo, qr } = await loadPcAcPdfAssets();
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const titulo = entrada.titulo ?? "Cronograma de estudos";
  const primeiro = dias[0]?.iso ?? "";
  const ultimo = dias[dias.length - 1]?.iso ?? "";
  const periodo = primeiro ? `${br(primeiro)} a ${br(ultimo)}` : "";

  const todos = dias.flatMap((d) => d.blocos);
  const feitos = todos.filter((b) => b.feito).length;
  const minTotal = todos.reduce((s, b) => s + minutos(b.hora), 0);
  const pct = todos.length ? Math.round((feitos / todos.length) * 100) : 0;

  const setTxt = (size: number, bold: boolean, cor: RGB) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...cor);
  };

  // ---------- Capa-resumo ----------
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 138, "F");
  doc.setFillColor(...GOLD);
  doc.rect(0, 138, W, 3, "F");
  if (logo) doc.addImage(logo, "PNG", M, 30, 68, 68);
  const tx = logo ? M + 86 : M;
  setTxt(8.5, true, GOLD);
  doc.text(PDF_BRAND.nome.toUpperCase(), tx, 44);
  setTxt(25, true, [255, 255, 255]);
  doc.text(titulo, tx, 72);
  setTxt(10.5, false, [214, 220, 228]);
  doc.text(limpar(entrada.subtitulo ?? "Polícia Civil do Acre · Oficial Investigador de Polícia"), tx, 91);
  setTxt(9, false, [170, 180, 192]);
  doc.text(`Período: ${periodo}`, tx, 108);
  setTxt(8, false, [140, 152, 166]);
  doc.text(`Emitido em ${new Date().toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" })} · ${PDF_BRAND.site}`, tx, 123);

  // Métricas
  const kpis: [string, string, string][] = [
    [String(dias.length), "dias de estudo", `${curto(primeiro)} a ${curto(ultimo)}`],
    [String(todos.length), "blocos de estudo", `${feitos} concluídos`],
    [horas(minTotal), "carga planejada", `média ${horas(Math.round(minTotal / Math.max(1, dias.length)))} por dia`],
    [`${pct}%`, "concluído", "na data de emissão"],
  ];
  const kw = (CW - 3 * 10) / 4;
  kpis.forEach(([valor, rot, sub], i) => {
    const x = M + i * (kw + 10);
    doc.setFillColor(...PAPER);
    doc.setDrawColor(...LINE);
    doc.roundedRect(x, 162, kw, 62, 6, 6, "FD");
    doc.setFillColor(...GOLD);
    doc.rect(x, 170, 2.5, 46, "F");
    setTxt(21, true, NAVY);
    doc.text(valor, x + 14, 193);
    setTxt(8.5, true, INK);
    doc.text(rot, x + 14, 207);
    setTxt(7.5, false, MUTED);
    doc.text(sub, x + 14, 218);
  });

  // Carga por matéria (barras)
  const porMateria = new Map<string, { min: number; cor: string }>();
  for (const b of todos) {
    const k = b.materia || "Outros";
    const cur = porMateria.get(k) ?? { min: 0, cor: b.cor };
    cur.min += minutos(b.hora);
    porMateria.set(k, cur);
  }
  const ranking = [...porMateria.entries()].sort((a, b) => b[1].min - a[1].min).slice(0, 10);
  let y = 252;
  setTxt(12, true, NAVY);
  doc.text("Carga por matéria", M, y);
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(1);
  doc.line(M, y + 5, M + 38, y + 5);
  y += 22;
  const maxMin = Math.max(1, ...ranking.map(([, v]) => v.min));
  for (const [nome, v] of ranking) {
    setTxt(8.5, false, INK);
    doc.text(limpar(nome), M, y + 7);
    doc.setFillColor(238, 239, 243);
    doc.roundedRect(M + 120, y, CW - 190, 9, 4.5, 4.5, "F");
    doc.setFillColor(...rgb(v.cor));
    doc.roundedRect(M + 120, y, Math.max(8, ((CW - 190) * v.min) / maxMin), 9, 4.5, 4.5, "F");
    setTxt(8.5, true, INK);
    doc.text(horas(v.min), W - M, y + 7, { align: "right" });
    y += 17;
  }

  // Legenda de leitura
  y += 6;
  doc.setFillColor(...PAPER);
  doc.setDrawColor(...LINE);
  doc.roundedRect(M, y, CW, 38, 6, 6, "FD");
  setTxt(8, true, GOLD_DEEP);
  doc.text("COMO LER", M + 12, y + 14);
  setTxt(8.5, false, INK);
  doc.text("Cada dia traz os horários, a matéria (faixa colorida), a tarefa e uma caixa para marcar quando concluir.", M + 12, y + 26);
  doc.setDrawColor(...GREEN);
  doc.setLineWidth(1.4);
  y += 52;

  // ---------- Semanas e dias ----------
  const blocoAltura = (b: PlanoPdfBloco) => {
    const linhas = doc.splitTextToSize(limpar(b.tarefa), CW - 160 - 36) as string[];
    return Math.max(24, 11 + linhas.length * 10.5 + 6);
  };
  const novaPagina = () => {
    doc.addPage();
    y = TOP;
  };
  const ensure = (h: number) => {
    if (y + h > BOTTOM) novaPagina();
  };
  const desenharBloco = (b: PlanoPdfBloco, alt: boolean) => {
    const linhas = doc.splitTextToSize(limpar(b.tarefa), CW - 160 - 36) as string[];
    const h = blocoAltura(b);
    if (alt) {
      doc.setFillColor(247, 247, 245);
      doc.rect(M, y, CW, h, "F");
    }
    doc.setFillColor(...rgb(b.cor));
    doc.rect(M, y, 3, h, "F");
    setTxt(8.5, true, INK);
    doc.text(limpar(b.hora).replace("-", "–"), M + 12, y + 14);
    setTxt(7.5, true, rgb(b.cor));
    doc.text(limpar(b.materia).toUpperCase(), M + 62 + 8, y + 14, { maxWidth: 86 });
    setTxt(8.8, false, b.feito ? MUTED : INK);
    doc.text(linhas, M + 62 + 98, y + 14, { lineHeightFactor: 1.2 });
    // caixa de conclusão
    const cx = W - M - 20;
    doc.setDrawColor(...(b.feito ? GREEN : [150, 156, 166] as RGB));
    doc.setLineWidth(1);
    doc.roundedRect(cx, y + 6, 11, 11, 2, 2, "S");
    if (b.feito) {
      doc.setDrawColor(...GREEN);
      doc.setLineWidth(1.6);
      doc.line(cx + 2.4, y + 11.5, cx + 4.8, y + 14.2);
      doc.line(cx + 4.8, y + 14.2, cx + 9, y + 8.4);
    }
    y += h;
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.4);
    doc.line(M, y, W - M, y);
  };

  y = Math.max(y, 0);
  let semanaAtual = "";
  for (const d of dias) {
    const sem = segunda(d.iso);
    const alturaDia = 26 + d.blocos.reduce((s, b) => s + blocoAltura(b), 0) + 12;
    if (sem !== semanaAtual) {
      ensure(30 + Math.min(alturaDia, 220));
      semanaAtual = sem;
      const fim = dt(sem);
      fim.setUTCDate(fim.getUTCDate() + 6);
      const diasDaSemana = dias.filter((x) => segunda(x.iso) === sem);
      const blocosSemana = diasDaSemana.flatMap((x) => x.blocos);
      const minSemana = blocosSemana.reduce((s, b) => s + minutos(b.hora), 0);
      doc.setFillColor(...NAVY);
      doc.roundedRect(M, y, CW, 24, 5, 5, "F");
      setTxt(10, true, [255, 255, 255]);
      doc.text(`Semana de ${curto(sem)} a ${curto(fim.toISOString().slice(0, 10))}`, M + 12, y + 16);
      setTxt(8.5, false, [214, 220, 228]);
      doc.text(`${blocosSemana.length} blocos · ${horas(minSemana)} · ${blocosSemana.filter((b) => b.feito).length} concluídos`, W - M - 12, y + 16, { align: "right" });
      y += 32;
    } else {
      ensure(Math.min(alturaDia, 240));
    }
    // Faixa do dia
    const wd = WD[dt(d.iso).getUTCDay()] ?? "";
    const fimSemana = dt(d.iso).getUTCDay() === 0 || dt(d.iso).getUTCDay() === 6;
    doc.setFillColor(...(fimSemana ? ([245, 236, 214] as RGB) : ([240, 241, 244] as RGB)));
    doc.rect(M, y, CW, 20, "F");
    doc.setFillColor(...GOLD);
    doc.rect(M, y, 3, 20, "F");
    setTxt(9.5, true, NAVY);
    doc.text(`${wd.charAt(0).toUpperCase()}${wd.slice(1)}, ${br(d.iso).slice(0, 5)}`, M + 12, y + 13.5);
    setTxt(8, false, MUTED);
    doc.text(`Dia ${d.dia}${d.fase ? ` · ${limpar(d.fase)}` : ""}`, M + 150, y + 13.5);
    const minDia = d.blocos.reduce((s, b) => s + minutos(b.hora), 0);
    setTxt(8, true, INK);
    doc.text(`${d.blocos.filter((b) => b.feito).length}/${d.blocos.length} blocos · ${horas(minDia)}`, W - M - 8, y + 13.5, { align: "right" });
    y += 20;
    d.blocos.forEach((b, i) => {
      if (y + blocoAltura(b) > BOTTOM) {
        novaPagina();
      }
      desenharBloco(b, i % 2 === 1);
    });
    y += 12;
  }

  // ---------- Cabeçalho corrente, marca d'água e rodapé em todas as páginas ----------
  const total = doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    if (p > 1) {
      if (logo) doc.addImage(logo, "PNG", M, 22, 26, 26);
      setTxt(10, true, NAVY);
      doc.text(titulo, M + (logo ? 34 : 0), 33);
      setTxt(8, false, MUTED);
      doc.text(`${PDF_BRAND.nome} · ${periodo}`, M + (logo ? 34 : 0), 44);
      doc.setDrawColor(...GOLD);
      doc.setLineWidth(1.2);
      doc.line(M, 54, W - M, 54);
    }
    if (logo) {
      doc.saveGraphicsState();
      doc.setGState(new doc.GState({ opacity: 0.04 }));
      doc.addImage(logo, "PNG", W / 2 - 130, H / 2 - 130, 260, 260);
      doc.restoreGraphicsState();
    }
    doc.setDrawColor(...GOLD);
    doc.setLineWidth(0.8);
    doc.line(M, H - 46, W - M, H - 46);
    if (logo) doc.addImage(logo, "PNG", M, H - 40, 22, 22);
    const fx = M + (logo ? 30 : 0);
    setTxt(8.5, true, NAVY);
    doc.text(`${PDF_BRAND.nome} · ${PDF_BRAND.site}`, fx, H - 29);
    setTxt(7.8, false, MUTED);
    doc.text(PDF_BRAND.desenvolvedor, fx, H - 18);
    setTxt(8, false, MUTED);
    doc.text(`Página ${p} de ${total}`, W - M - (qr ? 34 : 0), H - 24, { align: "right" });
    if (qr) doc.addImage(qr, "PNG", W - M - 26, H - 42, 26, 26);
  }

  doc.setProperties({ title: `${titulo} · ${PDF_BRAND.nome}`, author: PDF_BRAND.desenvolvedorNome, creator: PDF_BRAND.nome });
  doc.save("cronograma-de-estudos-norte-concursos.pdf");
}
