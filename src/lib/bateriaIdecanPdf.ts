// PDF compacto da Bateria IDECAN: duas colunas, fonte pequena, questões agrupadas por nível de
// chance de cair, cada uma com seu código; gabarito condensado na última página.
// @ts-expect-error - build ES do jspdf sem tipos próprios (ver vite.config.ts)
import { jsPDF } from "jspdf/dist/jspdf.es.min.js";
import {
  BATERIA_NIVEIS,
  BATERIA_PLATAFORMA,
  bateriaLongCode,
  bateriaResumo,
  type BateriaDados,
  type BateriaNivel,
  type BateriaQuestao,
} from "./bateriaIdecan";

type Rgb = [number, number, number];
const NAVY: Rgb = [15, 27, 45];
const GOLD: Rgb = [176, 125, 16];
const INK: Rgb = [30, 38, 54];
const MUTED: Rgb = [100, 110, 126];
const HAIR: Rgb = [214, 219, 228];
const NIVEL_COR: Record<BateriaNivel, Rgb> = { alta: [176, 38, 38], media: [176, 125, 16], baixa: [71, 85, 105] };

const PAGE_W = 210;
const M = 10;
const GAP = 6;
const COL_W = (PAGE_W - M * 2 - GAP) / 2;
const TOP = 15;
const BOTTOM = 286;

const SIMBOLOS: Record<string, string> = {
  "−": "-",
  "→": "->",
  "↔": "<->",
  "ŷ": "y^",
  "≈": "~",
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  " ": " ",
  " ": " ",
  " ": " ",
};
// A fonte padrão do PDF cobre o Latin-1 e estes sinais do Windows-1252.
const PERMITIDOS = new Set("€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ");

/** Texto seguro para a fonte padrão do PDF (símbolos sem glifo viram equivalentes em ASCII). */
export function pdfText(s: string): string {
  let out = "";
  for (const ch of s) {
    if (SIMBOLOS[ch] !== undefined) out += SIMBOLOS[ch];
    else if (ch.charCodeAt(0) <= 255 || PERMITIDOS.has(ch)) out += ch;
    else out += "?";
  }
  return out;
}

const DISC_CURTA: Record<string, string> = {
  penal: "Penal/Proc. Penal",
  leginst: "Leg. Institucional",
  port: "Português",
  rl: "Rac. Lógico",
  contabilidade: "Contabilidade",
  ti: "TI/Segurança",
  analise: "Análise de Dados",
};

export type BateriaPdfOptions = { gabarito: boolean };

export function bateriaIdecanPdf(
  dados: BateriaDados,
  codes: Map<string, string>,
  options: BateriaPdfOptions,
): Blob {
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const codeOf = (q: BateriaQuestao) => codes.get(q.u) ?? bateriaLongCode(q.u);
  const setColor = (c: Rgb) => doc.setTextColor(c[0], c[1], c[2]);
  const fit = (text: string, width: number) => {
    let t = pdfText(text);
    if (doc.getTextWidth(t) <= width) return t;
    while (t.length > 1 && doc.getTextWidth(t + "...") > width) t = t.slice(0, -1);
    return t.trimEnd() + "...";
  };

  doc.setProperties({
    title: `${dados.titulo} - ${BATERIA_PLATAFORMA.nome}`,
    subject: dados.concurso,
    author: `${BATERIA_PLATAFORMA.nome} · ${BATERIA_PLATAFORMA.desenvolvedor}`,
    creator: BATERIA_PLATAFORMA.nome,
  });

  // ---------- Cabeçalho da primeira página ----------
  doc.setFillColor(NAVY[0], NAVY[1], NAVY[2]);
  doc.rect(0, 0, PAGE_W, 27, "F");
  doc.setFillColor(GOLD[0], GOLD[1], GOLD[2]);
  doc.rect(0, 27, PAGE_W, 0.9, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text(BATERIA_PLATAFORMA.nome.toUpperCase(), M, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(226, 190, 100);
  doc.text(BATERIA_PLATAFORMA.descricao, M, 17.5);
  doc.setTextColor(255, 255, 255);
  doc.text(`Desenvolvedor: ${BATERIA_PLATAFORMA.desenvolvedor}`, M, 22.5);
  doc.setFontSize(8.2);
  doc.text(BATERIA_PLATAFORMA.site, PAGE_W - M, 12, { align: "right" });
  doc.text(`Edição de ${dados.gerado.split("-").reverse().join("/")}`, PAGE_W - M, 17.5, { align: "right" });

  let y = 35;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  setColor(NAVY);
  doc.text(pdfText(dados.titulo), M, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  setColor(MUTED);
  doc.text(pdfText(dados.concurso), M, y);

  // Resumo por disciplina e nível (tabela baixa, à direita do título).
  const resumo = bateriaResumo(dados);
  y += 4.5;
  const tabX = M;
  const colsX = [tabX, tabX + 62, tabX + 80, tabX + 98, tabX + 116, tabX + 134];
  const rowH = 4;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  setColor(MUTED);
  ["Disciplina (peso 2)", "Alta", "Média", "Baixa", "Total"].forEach((t, i) =>
    doc.text(t, i === 0 ? colsX[0]! : colsX[i]! + 12, y, i === 0 ? undefined : { align: "right" }),
  );
  doc.setDrawColor(HAIR[0], HAIR[1], HAIR[2]);
  doc.setLineWidth(0.2);
  doc.line(M, y + 1.2, tabX + 134, y + 1.2);
  y += rowH + 0.3;
  doc.setFont("helvetica", "normal");
  setColor(INK);
  for (const l of resumo.linhas) {
    doc.text(pdfText(l.disciplina.nome), colsX[0]!, y);
    [l.alta, l.media, l.baixa, l.total].forEach((v, i) => doc.text(String(v), colsX[i + 1]! + 12, y, { align: "right" }));
    y += rowH;
  }
  doc.setFont("helvetica", "bold");
  doc.line(M, y - rowH + 1.4, tabX + 134, y - rowH + 1.4);
  doc.text("Total", colsX[0]!, y);
  [resumo.totais.alta, resumo.totais.media, resumo.totais.baixa, resumo.totais.total].forEach((v, i) =>
    doc.text(String(v), colsX[i + 1]! + 12, y, { align: "right" }),
  );

  // Como usar (caixa à direita da tabela).
  const boxX = tabX + 140;
  const boxW = PAGE_W - M - boxX;
  const boxTop = y - rowH * (resumo.linhas.length + 1) - 1.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  setColor(GOLD);
  doc.text("COMO USAR", boxX, boxTop + 2.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.9);
  setColor(INK);
  const dicas = doc.splitTextToSize(
    pdfText(
      "Responda a lápis e só depois confira o gabarito" +
        (options.gabarito ? " (última página)" : "") +
        ". Cada questão tem um código NC-: digite-o em Questões > Códigos, na Área do aluno, para responder com cronômetro e ver a explicação passo a passo. A chance é uma estimativa pelas provas cadastradas, não estatística oficial da banca.",
    ),
    boxW,
  ) as string[];
  doc.text(dicas, boxX, boxTop + 6.2);
  y += 5;
  const flowStart = y;

  // ---------- Fluxo em duas colunas ----------
  let col = 0;
  let colY = flowStart;
  let firstPage = true;
  const colX = () => M + col * (COL_W + GAP);
  const nextColumn = () => {
    if (col === 0) {
      col = 1;
      colY = firstPage ? flowStart : TOP;
    } else {
      doc.addPage();
      firstPage = false;
      col = 0;
      colY = TOP;
    }
  };
  const need = (h: number) => {
    if (colY + h > BOTTOM) nextColumn();
  };

  type Bloco = { h: number; draw: (x: number, y: number) => void };
  const montarQuestao = (q: BateriaQuestao, numero: number): Bloco => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const stem = doc.splitTextToSize(pdfText(q.q), COL_W) as string[];
    doc.setFontSize(7.8);
    const OP_IND = 4.6;
    const opts = q.o.map((o) => doc.splitTextToSize(pdfText(o), COL_W - OP_IND) as string[]);
    const LH_STEM = 3.45;
    const LH_OPT = 3.3;
    const metaH = 4;
    const h =
      metaH + stem.length * LH_STEM + 0.8 + opts.reduce((s, l) => s + l.length * LH_OPT, 0) + 2.6;
    return {
      h,
      draw: (x, y0) => {
        let yy = y0 + 2.6;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.4);
        setColor(NAVY);
        const num = String(numero).padStart(3, "0");
        doc.text(num, x, yy);
        const codeStr = codeOf(q);
        const longCode = codeStr.length > 14;
        doc.setFont("courier", "bold");
        doc.setFontSize(longCode ? 5.4 : 7.6);
        setColor(NIVEL_COR[q.n]);
        const codeX = x + 7;
        doc.text(codeStr, codeX, yy);
        const codeW = doc.getTextWidth(codeStr);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.4);
        setColor(MUTED);
        const free = COL_W - 7 - codeW - 2;
        const right = `${DISC_CURTA[q.d] ?? q.d} · ${q.a} · ${q.c}%`;
        doc.text(fit(right, free), x + COL_W, yy, { align: "right" });
        yy += 1.7;
        doc.setDrawColor(HAIR[0], HAIR[1], HAIR[2]);
        doc.setLineWidth(0.15);
        doc.line(x, yy, x + COL_W, yy);
        yy += 2.8;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        setColor(INK);
        for (const l of stem) {
          doc.text(l, x, yy);
          yy += LH_STEM;
        }
        yy += 0.8;
        doc.setFontSize(7.8);
        opts.forEach((lines, i) => {
          doc.setFont("helvetica", "bold");
          doc.text(`${"ABCDE"[i]})`, x + 0.4, yy);
          doc.setFont("helvetica", "normal");
          for (const l of lines) {
            doc.text(l, x + OP_IND, yy);
            yy += LH_OPT;
          }
        });
      },
    };
  };

  const faixa = (nivel: BateriaNivel, qtd: number): Bloco => {
    const info = BATERIA_NIVEIS.find((n) => n.id === nivel)!;
    return {
      h: 8.5,
      draw: (x, y0) => {
        const cor = NIVEL_COR[nivel];
        doc.setFillColor(cor[0], cor[1], cor[2]);
        doc.rect(x, y0, COL_W, 6, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(255, 255, 255);
        doc.text(pdfText(`${info.nome.toUpperCase()} · ${info.faixa}`), x + 2, y0 + 4);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.text(`${qtd} questões`, x + COL_W - 2, y0 + 4, { align: "right" });
      },
    };
  };

  let numero = 0;
  for (const nivel of BATERIA_NIVEIS) {
    const doNivel = dados.questoes.filter((q) => q.n === nivel.id);
    if (!doNivel.length) continue;
    const primeira = montarQuestao(doNivel[0]!, numero + 1);
    const f = faixa(nivel.id, doNivel.length);
    need(f.h + primeira.h); // a faixa nunca fica sozinha no fim da coluna
    f.draw(colX(), colY);
    colY += f.h;
    for (const q of doNivel) {
      numero += 1;
      const b = montarQuestao(q, numero);
      need(b.h);
      b.draw(colX(), colY);
      colY += b.h;
    }
  }

  // ---------- Gabarito ----------
  if (options.gabarito) {
    doc.addPage();
    let gy = TOP + 2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    setColor(NAVY);
    doc.text("Gabarito", M, gy);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    setColor(MUTED);
    doc.text(
      pdfText("Confira só depois de responder. A explicação passo a passo está na plataforma: digite o código da questão."),
      M + 24,
      gy,
    );
    gy += 6;
    let n = 0;
    const cols = 4;
    const cw = (PAGE_W - M * 2) / cols;
    for (const nivel of BATERIA_NIVEIS) {
      const doNivel = dados.questoes.filter((q) => q.n === nivel.id);
      if (!doNivel.length) continue;
      const cor = NIVEL_COR[nivel.id];
      doc.setFillColor(cor[0], cor[1], cor[2]);
      doc.rect(M, gy, PAGE_W - M * 2, 5.4, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.8);
      doc.setTextColor(255, 255, 255);
      doc.text(pdfText(`${nivel.nome.toUpperCase()} · ${nivel.faixa}`), M + 2, gy + 3.7);
      gy += 8.2;
      doc.setFontSize(7.6);
      doc.setLineWidth(0.1);
      doc.setDrawColor(HAIR[0], HAIR[1], HAIR[2]);
      doNivel.forEach((q, i) => {
        n += 1;
        const cx = M + (i % cols) * cw;
        const cy = gy + Math.floor(i / cols) * 3.9;
        doc.setFont("helvetica", "bold");
        setColor(NAVY);
        doc.text(String(n).padStart(3, "0"), cx, cy);
        doc.setFont("courier", "normal");
        doc.setFontSize(codeOf(q).length > 14 ? 4.6 : 7.4);
        setColor(INK);
        doc.text(codeOf(q), cx + 7.5, cy);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.4);
        setColor(cor);
        doc.text(q.g, cx + cw - 5, cy, { align: "right" });
        doc.setFontSize(7.6);
      });
      gy += Math.ceil(doNivel.length / cols) * 3.9 + 3;
    }
  }

  // ---------- Cabeçalho corrente e rodapé em todas as páginas ----------
  const total = doc.getNumberOfPages();
  const paginaGabarito = options.gabarito ? total : 0;
  for (let p = 1; p <= total; p++) {
    doc.setPage(p);
    if (p > 1) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.4);
      setColor(NAVY);
      doc.text(`${BATERIA_PLATAFORMA.nome.toUpperCase()} · Desenvolvedor: ${pdfText(BATERIA_PLATAFORMA.desenvolvedor)}`, M, 8);
      doc.setFont("helvetica", "normal");
      setColor(MUTED);
      doc.text(pdfText(dados.titulo), PAGE_W - M, 8, { align: "right" });
      doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
      doc.setLineWidth(0.4);
      doc.line(M, 10, PAGE_W - M, 10);
    }
    doc.setDrawColor(HAIR[0], HAIR[1], HAIR[2]);
    doc.setLineWidth(0.2);
    if (p !== paginaGabarito)
      doc.line(COL_W + M + GAP / 2, p === 1 ? flowStart : TOP - 1, COL_W + M + GAP / 2, BOTTOM + 1);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.6);
    setColor(MUTED);
    doc.text(
      pdfText(
        `${BATERIA_PLATAFORMA.nome} · ${BATERIA_PLATAFORMA.site} · Questões autorais da plataforma, não são transcrição de provas`,
      ),
      M,
      292,
    );
    doc.text(`Página ${p} de ${total}`, PAGE_W - M, 292, { align: "right" });
  }
  return doc.output("blob");
}
