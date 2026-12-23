// Desenha as peças em imagem (SVG) das skills claude-*: 720 px de largura para o texto continuar
// legível no celular, com a logo oficial, a assinatura e "Gerado com Claude" gravadas no arquivo.
// Texto que não cabe vira erro, nunca é cortado.
import { readFileSync } from "node:fs";

const L = JSON.parse(readFileSync(new URL("./larguras.json", import.meta.url), "utf8"));
const MARCA = readFileSync(new URL("../../public/media/brand/norte-mark.svg", import.meta.url), "utf8")
  .replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>[\s\S]*$/, "");
const W = 720, M = 32, IN = W - 2 * M;
const COR = { papel: "#faf8f3", tinta: "#14212a", suave: "#52616a", verde: "#12645c", ouro: "#805b25", linha: "#d9cfbd", nota: "#f1e8d6", branco: "#ffffff" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const larg = (s, t, b) => [...s].reduce((n, c) => n + (L[b ? "negrito" : "normal"][c] ?? 700), 0) * t / 1000;

function linhas(s, w, t, b = false) {
  const out = [];
  let atual = "";
  for (const palavra of String(s).trim().split(/\s+/)) {
    if (larg(palavra, t, b) > w) throw new Error(`Palavra longa demais para o espaço: "${palavra}"`);
    const teste = atual ? `${atual} ${palavra}` : palavra;
    if (larg(teste, t, b) > w) { out.push(atual); atual = palavra; } else atual = teste;
  }
  if (atual) out.push(atual);
  return out;
}

class Folha {
  constructor(rotulo, titulo, apoio) {
    this.p = [];
    this.titulo = titulo;
    this.ret(0, 0, W, 10, COR.tinta, 0);
    this.y = this.par(rotulo.toUpperCase(), M, 50, IN, 19, COR.ouro, true) + 12;
    this.y = this.par(titulo, M, this.y + 10, IN, 36, COR.tinta, true);
    if (apoio) this.y = this.par(apoio, M, this.y - 6, IN, 23, COR.suave);
  }
  ret(x, y, w, h, cor, r = 12, borda = "none", esp = 1.5) {
    this.p.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${cor}" stroke="${borda}" stroke-width="${esp}"/>`);
  }
  tra(d, cor = COR.ouro, esp = 3, extra = "") {
    this.p.push(`<path d="${d}" fill="none" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`);
  }
  txt(s, x, y, t = 23, cor = COR.tinta, b = false, meio = false) {
    this.p.push(`<text x="${x}" y="${y}" font-family="DejaVu Sans,Arial,sans-serif" font-size="${t}" font-weight="${b ? 700 : 400}" fill="${cor}"${meio ? ' text-anchor="middle"' : ""}>${esc(s)}</text>`);
  }
  par(s, x, y, w, t = 23, cor = COR.tinta, b = false, meio = false) {
    for (const l of linhas(s, w, t, b)) { this.txt(l, meio ? x + w / 2 : x, y, t, cor, b, meio); y += Math.round(t * 1.36); }
    return y;
  }
  seta(x1, y1, x2, y2, cor = COR.ouro) {
    const a = Math.atan2(y2 - y1, x2 - x1), q = (d) => `${(x2 - 13 * Math.cos(a + d)).toFixed(1)} ${(y2 - 13 * Math.sin(a + d)).toFixed(1)}`;
    this.tra(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}M${q(0.5)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${q(-0.5)}`, cor);
  }
  nota(n) {
    if (!n) return;
    const h = alt(n.texto, IN - 40, 22) + 58;
    this.ret(M, this.y, IN, h, COR.nota, 10);
    this.txt(n.titulo ?? "Pegadinha", M + 20, this.y + 32, 21, COR.ouro, true);
    this.par(n.texto, M + 20, this.y + 64, IN - 40, 22);
    this.y += h + 16;
  }
  fim(altura) {
    const y = Math.max(this.y, altura ?? 0) + 6, h = y + 84;
    this.tra(`M${M} ${y}H${W - M}`, COR.linha, 1.5);
    this.p.push(`<g transform="translate(${M} ${y + 18}) scale(.66)">${MARCA}</g>`);
    this.txt("Norte Concursos", 86, y + 38, 20, COR.tinta, true);
    this.txt("Desenvolvido por Franc D’nis · Feijó, Acre", 86, y + 61, 15, COR.suave);
    this.ret(490, y + 24, 198, 32, COR.tinta, 16);
    this.txt("Gerado com Claude", 589, y + 46, 17, COR.branco, true, true);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img"><title>${esc(this.titulo)}</title><rect width="${W}" height="${h}" fill="${COR.papel}"/>${this.p.join("")}</svg>\n`;
  }
}
const alt = (s, w, t, b) => linhas(s, w, t, b).length * Math.round(t * 1.36);
const faixa = (lista, min, max, nome) => {
  if (!Array.isArray(lista) || lista.length < min || lista.length > max) throw new Error(`${nome}: use de ${min} a ${max} itens`);
};

const TIPOS = {
  /** Centro > ramos > folhas. */
  mapa(f, d) {
    faixa(d.ramos, 3, 7, "ramos");
    const hc = alt(d.centro, IN - 48, 27, true) + 26;
    f.ret(M, f.y, IN, hc, COR.tinta, 14);
    f.par(d.centro, M + 24, f.y + 38, IN - 48, 27, COR.branco, true, true);
    const topo = f.y + hc;
    f.y = topo + 24;
    let ultimo = topo;
    const tronco = f.p.length;
    d.ramos.forEach((r, i) => {
      faixa(r.folhas, 1, 4, `folhas de "${r.titulo}"`);
      const cor = i % 2 ? COR.ouro : COR.verde, bx = 74, bw = 212, lx = 334, lw = W - M - lx - 14;
      const hs = r.folhas.map((x) => alt(x, lw - 14, 22) + 20), hf = hs.reduce((a, b) => a + b + 8, -8);
      const hb = alt(r.titulo, bw - 28, 23, true) + 26, h = Math.max(hb, hf), cy = f.y + h / 2;
      f.tra(`M46 ${cy - 16}Q46 ${cy} ${bx} ${cy}`, cor, 4);
      f.ret(bx, cy - hb / 2, bw, hb, cor, 14);
      f.par(r.titulo, bx + 14, cy - hb / 2 + 34, bw - 28, 23, COR.branco, true, true);
      let y = f.y + (h - hf) / 2;
      r.folhas.forEach((x, j) => {
        const m = y + hs[j] / 2;
        f.tra(`M${bx + bw} ${cy}C${bx + bw + 28} ${cy} ${lx - 28} ${m} ${lx} ${m}`, cor, 2.5);
        f.ret(lx, y, W - M - lx, hs[j], COR.branco, 8, COR.linha);
        f.par(x, lx + 14, y + 29, lw - 14 + 8, 22);
        y += hs[j] + 8;
      });
      ultimo = cy - 16;
      f.y += h + 24;
    });
    f.p.splice(tronco, 0, `<path d="M46 ${topo}V${ultimo}" stroke="${COR.tinta}" stroke-width="4"/>`);
  },

  /** Conceitos em grade (col 0, 0.5 ou 1; lin 0..n) ligados por setas com verbo. */
  conceitual(f, d) {
    faixa(d.conceitos, 3, 9, "conceitos");
    faixa(d.relacoes, 3, 12, "relacoes");
    const nw = 236, nos = new Map(), nl = Math.max(...d.conceitos.map((c) => c.lin)) + 1;
    let y = f.y + 6;
    for (let l = 0; l < nl; l++) {
      const linha = d.conceitos.filter((c) => c.lin === l);
      if (!linha.length) throw new Error(`linha ${l} sem conceito`);
      const h = Math.max(...linha.map((c) => alt(c.texto, nw - 28, 23, true) + 30));
      for (const c of linha) {
        if (![0, 0.5, 1].includes(c.col)) throw new Error(`col de "${c.id}": use 0, 0.5 ou 1`);
        nos.set(c.id, { ...c, x: M + c.col * (IN - nw), y, w: nw, h });
      }
      y += h + 112;
    }
    const bate = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    const caixas = [...nos.values()], rotulos = [];
    caixas.forEach((a, i) => caixas.slice(i + 1).forEach((b) => { if (bate(a, b)) throw new Error(`"${a.id}" e "${b.id}" ocupam o mesmo lugar`); }));
    const borda = (a, b) => {
      const cx = a.x + a.w / 2, cy = a.y + a.h / 2, dx = b.x + b.w / 2 - cx, dy = b.y + b.h / 2 - cy;
      const k = Math.min(dx ? (a.w / 2 + 5) / Math.abs(dx) : 9, dy ? (a.h / 2 + 5) / Math.abs(dy) : 9);
      return [cx + dx * k, cy + dy * k];
    };
    for (const r of d.relacoes) {
      const a = nos.get(r.de), b = nos.get(r.para);
      if (!a || !b) throw new Error(`relação "${r.de} → ${r.para}" cita conceito inexistente`);
      const [x1, y1] = borda(a, b), [x2, y2] = borda(b, a);
      for (let t = 0.02; t < 1; t += 0.02) {
        const pt = { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t, w: 1, h: 1 };
        const c = caixas.find((n) => n !== a && n !== b && bate(pt, n));
        if (c) throw new Error(`a seta "${r.de} → ${r.para}" passa por cima de "${c.id}": mude col/lin`);
      }
      f.seta(x1, y1, x2, y2);
      const ls = linhas(r.verbo, 168, 20, true), w = Math.max(...ls.map((l) => larg(l, 20, true))) + 14, h = ls.length * 27 + 4;
      const pos = [0.5, 0.42, 0.58, 0.35, 0.65, 0.28, 0.72].map((t) => ({ x: x1 + (x2 - x1) * t - w / 2, y: y1 + (y2 - y1) * t - h / 2, w, h, ls }))
        .find((q) => ![...caixas, ...rotulos].some((n) => bate(q, n)));
      if (!pos) throw new Error(`o verbo "${r.verbo}" não cabe entre "${r.de}" e "${r.para}": encurte ou mude col/lin`);
      rotulos.push(pos);
    }
    for (const q of rotulos) {
      f.ret(q.x, q.y, q.w, q.h, COR.papel, 5);
      q.ls.forEach((l, i) => f.txt(l, q.x + q.w / 2, q.y + 21 + i * 27, 20, COR.ouro, true, true));
    }
    for (const n of caixas) {
      const foco = n.id === d.foco;
      f.ret(n.x, n.y, n.w, n.h, foco ? COR.tinta : COR.branco, 14, foco ? COR.tinta : COR.verde, 2.5);
      const ht = alt(n.texto, n.w - 28, 23, true);
      f.par(n.texto, n.x + 14, n.y + (n.h - ht) / 2 + 24, n.w - 28, 23, foco ? COR.branco : COR.verde, true, true);
    }
    f.y = y - 112 + 24;
  },

  /** Etapas que se repetem em círculo, com legenda numerada. */
  ciclo(f, d) {
    faixa(d.etapas, 3, 6, "etapas");
    const R = 118, cx = W / 2, cy = f.y + R + 46, n = d.etapas.length;
    const pt = (i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a), a]; };
    for (let i = 0; i < n; i++) {
      const g = 0.38, a1 = pt(i)[2] + g, a2 = pt(i + 1)[2] - g, e = (a, r = R) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      f.tra(`M${e(a1)}A${R} ${R} 0 0 1 ${e(a2)}M${e(a2 - 0.1, R - 10)}L${e(a2)}L${e(a2 - 0.1, R + 10)}`, COR.ouro, 4);
    }
    d.etapas.forEach((_, i) => {
      const [x, y] = pt(i);
      f.p.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="34" fill="${COR.verde}"/>`);
      f.txt(i + 1, x.toFixed(1), (y + 11).toFixed(1), 31, COR.branco, true, true);
    });
    if (d.centro) f.par(d.centro, cx - 66, cy - alt(d.centro, 132, 20, true) / 2 + 20, 132, 20, COR.tinta, true, true);
    f.y = cy + R + 58;
    blocos(f, d.etapas);
  },

  /** Camadas da base (última) ao topo (primeira), cada uma apoiada na de baixo. */
  camadas(f, d) {
    faixa(d.camadas, 3, 6, "camadas");
    const n = d.camadas.length;
    d.camadas.forEach((c, i) => {
      const rec = (n - 1 - i) * 22, x = M + rec, w = IN - 2 * rec, cor = [COR.tinta, COR.verde, COR.ouro][i % 3];
      const h = alt(c.titulo, w - 40, 25, true) + alt(c.texto, w - 40, 22) + 28;
      f.ret(x, f.y, w, h, cor, 10);
      const y = f.par(c.titulo, x + 20, f.y + 34, w - 40, 25, COR.branco, true, true);
      f.par(c.texto, x + 20, y - 2, w - 40, 22, COR.branco, false, true);
      f.y += h + 8;
    });
    f.y += 10;
  },

  /** Fluxo de cima para baixo; a decisão tem uma saída que segue e outra ao lado. */
  fluxo(f, d) {
    faixa(d.passos, 3, 9, "passos");
    const x = M, w = 372, cx = x + w / 2, sx = 486, sw = W - M - sx;
    d.passos.forEach((p, i) => {
      const dec = p.tipo === "decisao", ultimo = i === d.passos.length - 1;
      if (!["inicio", "acao", "decisao", "fim"].includes(p.tipo)) throw new Error(`passo ${i + 1}: tipo inválido`);
      if (dec && (!p.segue || !p.lado?.rotulo || !p.lado?.texto)) throw new Error(`decisão "${p.texto}": informe segue e lado {rotulo, texto}`);
      if (dec && ultimo) throw new Error("o fluxo não pode terminar em decisão");
      const pad = dec ? 38 : 22, hp = alt(p.texto, w - 2 * pad, 22, dec) + 34, hl = dec ? alt(p.lado.texto, sw - 28, 20) + 28 : 0;
      const h = Math.max(hp, hl), y = f.y + (h - hp) / 2, m = f.y + h / 2;
      if (dec) f.p.push(`<path d="M${x + 24} ${y}H${x + w - 24}L${x + w} ${m}L${x + w - 24} ${y + hp}H${x + 24}L${x} ${m}Z" fill="${COR.nota}" stroke="${COR.ouro}" stroke-width="2.5"/>`);
      else if (p.tipo === "acao") f.ret(x, y, w, hp, COR.branco, 8, COR.verde, 2.5);
      else f.ret(x, y, w, hp, p.tipo === "fim" ? COR.verde : COR.tinta, 26);
      f.par(p.texto, x + pad, y + 40, w - 2 * pad, 22, dec || p.tipo === "acao" ? COR.tinta : COR.branco, dec, true);
      if (dec) {
        f.seta(x + w + 3, m, sx - 5, m);
        f.txt(p.lado.rotulo, (x + w + sx) / 2, m - 12, 19, COR.ouro, true, true);
        f.ret(sx, m - hl / 2, sw, hl, COR.branco, 8, COR.linha, 2);
        f.par(p.lado.texto, sx + 14, m - hl / 2 + 32, sw - 28, 20);
      }
      f.y += h;
      if (!ultimo) {
        f.seta(cx, y + hp + 3, cx, f.y + 44);
        if (dec) f.txt(p.segue, cx + 16, y + hp + 32, 19, COR.ouro, true);
        f.y += 50;
      }
    });
    f.y += 24;
  },

  /** Percurso de cômodos numerados: local, cena e item a lembrar. */
  palacio(f, d) {
    faixa(d.locais, 3, 8, "locais");
    const w = 312, vao = IN - 2 * w;
    for (let i = 0; i < d.locais.length; i += 2) {
      const par = d.locais.slice(i, i + 2), volta = (i / 2) % 2 === 1;
      const h = Math.max(...par.map((l) => 74 + alt(l.cena, w - 36, 21) + alt(l.item, w - 36, 23, true) + 34));
      par.forEach((l, j) => {
        const col = volta ? 1 - j : j, x = M + col * (w + vao), ultimo = i + j === d.locais.length - 1;
        f.ret(x, f.y, w, h, COR.branco, 12, COR.verde, 2.5);
        f.ret(x, f.y, w, 54, COR.verde, 12);
        f.txt(i + j + 1, x + 28, f.y + 37, 27, COR.branco, true, true);
        if (larg(l.local, 22, true) > w - 126) throw new Error(`nome do local longo: "${l.local}"`);
        f.txt(l.local, x + 54, f.y + 35, 22, COR.branco, true);
        icone(f, l.icone ?? "porta", x + w - 50, f.y + 9);
        f.par(l.cena, x + 18, f.y + 84, w - 36, 21);
        const hi = alt(l.item, w - 36, 23, true) + 18;
        f.ret(x + 8, f.y + h - hi - 8, w - 16, hi, COR.nota, 8);
        f.par(l.item, x + 18, f.y + h - hi + 19, w - 36, 23, COR.ouro, true, true);
        if (!ultimo && j === 0) volta ? f.seta(x - 4, f.y + h / 2, x - vao + 4, f.y + h / 2) : f.seta(x + w + 4, f.y + h / 2, x + w + vao - 4, f.y + h / 2);
        if (!ultimo && j === 1) f.seta(x + w / 2, f.y + h + 4, x + w / 2, f.y + h + 32);
      });
      f.y += h + 36;
    }
    f.y -= 14;
  },

  /** Cartões de evocação: a frente pergunta, o verso responde na mesma posição. */
  cartao(f, d, verso) {
    faixa(d.cartoes, 1, 4, "cartoes");
    d.cartoes.forEach((c, i) => {
      const h = Math.max(alt(c.frente, IN - 108, 25, true) + (c.dica ? 34 : 0) + 78, alt(c.frente, IN - 108, 19) + alt(c.verso, IN - 108, 24, true) + 52);
      f.ret(M, f.y, IN, h, verso ? "#e6f1ee" : COR.branco, 14, verso ? COR.verde : COR.linha, 2);
      f.p.push(`<circle cx="${M + 40}" cy="${f.y + 40}" r="22" fill="${verso ? COR.verde : COR.tinta}"/>`);
      f.txt(i + 1, M + 40, f.y + 49, 24, COR.branco, true, true);
      if (verso) {
        const y = f.par(c.frente, M + 80, f.y + 36, IN - 108, 19, COR.suave);
        f.par(c.verso, M + 80, y + 10, IN - 108, 24, COR.verde, true);
      } else {
        const y = f.par(c.frente, M + 80, f.y + 44, IN - 108, 25, COR.tinta, true);
        if (c.dica) f.txt(`Pista: ${c.dica}`, M + 80, y + 4, 19, COR.suave);
        f.tra(`M${M + 80} ${f.y + h - 22}H${W - M - 28}`, COR.linha, 2, 'stroke-dasharray="2 9"');
      }
      f.y += h + 14;
    });
  },

  /** Página de blocos: numeros, barras, fatos e passos. */
  infografico(f, d) {
    faixa(d.blocos, 2, 5, "blocos");
    for (const b of d.blocos) {
      if (b.titulo) f.y = f.par(b.titulo, M, f.y + 22, IN, 26, COR.verde, true) - 8;
      if (b.tipo === "numeros") {
        faixa(b.itens, 2, 3, "numeros");
        const w = (IN - 14 * (b.itens.length - 1)) / b.itens.length, h = Math.max(...b.itens.map((n) => alt(n.texto, w - 28, 20))) + 84;
        b.itens.forEach((n, i) => {
          const x = M + i * (w + 14);
          let t = 38;
          while (larg(n.valor, t, true) > w - 24 && t > 24) t--;
          if (larg(n.valor, t, true) > w - 24) throw new Error(`número longo: "${n.valor}"`);
          f.ret(x, f.y, w, h, COR.tinta, 12);
          f.txt(n.valor, x + w / 2, f.y + 52, t, "#e4c480", true, true);
          f.par(n.texto, x + 14, f.y + 86, w - 28, 20, COR.branco, false, true);
        });
        f.y += h + 20;
      } else if (b.tipo === "barras") {
        faixa(b.dados, 2, 6, "barras");
        const max = Math.max(...b.dados.map((x) => x.valor));
        if (!(max > 0) || b.dados.some((x) => !(x.valor >= 0))) throw new Error("barras: valores devem ser números positivos");
        for (const x of b.dados) {
          const r = x.rotuloValor ?? `${x.valor.toLocaleString("pt-BR")}${b.unidade ? ` ${b.unidade}` : ""}`;
          f.par(x.rotulo, M, f.y + 22, IN - larg(r, 22, true) - 20, 22);
          f.txt(r, W - M - larg(r, 22, true), f.y + 22, 22, COR.ouro, true);
          f.y += alt(x.rotulo, IN - larg(r, 22, true) - 20, 22);
          f.ret(M, f.y, IN, 20, "#ebe5d9", 10);
          if (x.valor) f.ret(M, f.y, Math.max(20, (IN * x.valor) / max), 20, COR.verde, 10);
          f.y += 34;
        }
        f.y += 6;
      } else if (b.tipo === "fatos" || b.tipo === "passos") {
        faixa(b.itens, 2, 5, b.tipo);
        blocos(f, b.itens, b.tipo === "passos");
      } else throw new Error(`bloco desconhecido: ${b.tipo}`);
    }
  },
};

function blocos(f, itens, numerar = true) {
  itens.forEach((e, i) => {
    const x = M + (numerar ? 66 : 20), w = W - M - x - 16, h = alt(e.titulo, w, 24, true) + alt(e.texto, w, 22) + 24;
    f.ret(M, f.y, IN, h, COR.branco, 10, COR.linha);
    if (numerar) {
      f.p.push(`<circle cx="${M + 34}" cy="${f.y + 34}" r="19" fill="${COR.verde}"/>`);
      f.txt(i + 1, M + 34, f.y + 42, 21, COR.branco, true, true);
    } else f.ret(M, f.y, 6, h, COR.verde, 3);
    const y = f.par(e.titulo, x, f.y + 33, w, 24, COR.verde, true);
    f.par(e.texto, x, y - 1, w, 22);
    f.y += h + 12;
  });
  f.y += 6;
}

const ICONES = {
  porta: "M8 34V4H28V34M4 34H32M23 19V21", janela: "M5 5H31V31H5ZM18 5V31M5 18H31", sofa: "M6 18V10H30V18M3 18H33V29H3ZM7 29V33M29 29V33",
  mesa: "M3 12H33M8 12V32M28 12V32", fogao: "M6 4H30V33H6ZM6 13H30M12 8.500H12.100M24 8.500H24.100M11 18H25V28H11Z", cama: "M4 8V32M4 24H33V32M33 24V18H13V24M8 18H9",
  escada: "M4 32H12V24H19V16H26V8H33", chuveiro: "M8 33V7H22V12M16 12H28M18 17V21M22 17V25M26 17V21", jardim: "M18 33V18M18 18C6 18 7 6 18 4C29 6 30 18 18 18M18 28L25 23",
  garagem: "M4 33V13L18 4L32 13V33M9 33V19H27V33M9 24H27M9 28.500H27", livros: "M5 5H12V32H5ZM12 5H19V32H12ZM21 7L27 5L33 30L27 32Z", relogio: "M18 4A14 14 0 1 1 17.900 4M18 10V18L24 22",
};
export const NOMES_ICONES = Object.keys(ICONES);
function icone(f, nome, x, y) {
  if (!ICONES[nome]) throw new Error(`ícone "${nome}" não existe; use: ${NOMES_ICONES.join(", ")}`);
  f.p.push(`<path transform="translate(${x} ${y})" d="${ICONES[nome]}" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`);
}

export const TIPOS_DESENHO = Object.keys(TIPOS);

/** Devolve { frente, verso? } em SVG. `rotulo` é a linha pequena do topo (formato / disciplina). */
export function desenhar(desenho, titulo, rotulo) {
  if (!TIPOS[desenho?.tipo]) throw new Error(`desenho.tipo deve ser um de: ${TIPOS_DESENHO.join(", ")}`);
  const uma = (verso) => {
    const f = new Folha(rotulo + (verso ? "  /  respostas" : ""), titulo, verso ? "Confira só depois de responder." : desenho.apoio);
    f.y += 4;
    TIPOS[desenho.tipo](f, desenho, verso);
    if (verso || desenho.tipo !== "cartao") f.nota(desenho.nota);
    return f;
  };
  if (desenho.tipo !== "cartao") return { frente: uma(false).fim() };
  const a = uma(false), b = uma(true), h = Math.max(a.y, b.y);
  return { frente: a.fim(h), verso: b.fim(h) };
}
