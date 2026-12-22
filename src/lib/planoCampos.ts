/** Leitura e máscara dos campos digitáveis das Configurações do plano (data e hora). */

/** Põe as barras enquanto a pessoa digita só números no fim do campo; correções no meio ficam como estão. */
export function mascararData(bruto: string): string {
  const v = bruto.replace(/[.\-\s]/g, "/").replace(/[^\d/]/g, "").slice(0, 10);
  if (/^\d{8}$/.test(v)) return `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4)}`;
  return v.replace(/^(\d{2})(\d{1,2})$/, "$1/$2").replace(/^(\d{1,2}\/\d{2})(\d{1,4})$/, "$1/$2");
}

/** "25/12/2026" (ou "2026/12/25" colado) → "2026-12-25"; null quando incompleta ou inexistente. */
export function lerData(texto: string, aceitarAnoCurto = false): string | null {
  const br = /^(\d{1,2})\/(\d{1,2})\/(\d{4}|\d{2})$/.exec(texto);
  const isoColado = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(texto);
  const [ano, mes, dia] = br ? [br[3]!, br[2]!, br[1]!] : isoColado ? [isoColado[1]!, isoColado[2]!, isoColado[3]!] : ["", "", ""];
  if (!ano || (ano.length === 2 && !aceitarAnoCurto)) return null;
  const y = ano.length === 2 ? 2000 + Number(ano) : Number(ano);
  const d = new Date(Date.UTC(y, Number(mes) - 1, Number(dia)));
  if (d.getUTCFullYear() !== y || d.getUTCMonth() !== Number(mes) - 1 || d.getUTCDate() !== Number(dia)) return null;
  return d.toISOString().slice(0, 10);
}

export const dataBR = (iso: string) => iso.split("-").reverse().join("/");

export function mascararHora(bruto: string): string {
  const v = bruto.replace(/[h.,\s]/gi, ":").replace(/[^\d:]/g, "").slice(0, 5);
  return v.replace(/^([3-9])(\d{1,2})$/, "$1:$2").replace(/^([0-2]\d)(\d{1,2})$/, "$1:$2");
}

/** "7", "7:30" ou "07:30" → minutos desde a meia-noite; null se não for uma hora válida. */
export function lerHora(texto: string): number | null {
  const m = /^(\d{1,2})(?::(\d{0,2}))?$/.exec(texto);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2] || 0);
  return h < 24 && min < 60 ? h * 60 + min : null;
}

export const horaTexto = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/** Próximo múltiplo do passo na direção pedida, dentro dos limites. */
export function proximoPasso(valor: number, direcao: 1 | -1, passo: number, min: number, max: number): number {
  const alvo = direcao > 0 ? Math.floor(valor / passo) * passo + passo : Math.ceil(valor / passo) * passo - passo;
  return Math.min(max, Math.max(min, alvo));
}
