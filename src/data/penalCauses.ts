import type { Fracao } from "@/lib/penalCalc";

/**
 * Causas de aumento e de diminuição previstas para cada crime do catálogo da calculadora penal.
 * Conferidas no texto compilado da Biblioteca de leis (normas.leg.br, baixado em 13/10/2026):
 * CP; Lei 11.343/2006, arts. 33, § 4º, e 40; Lei 10.826/2003, art. 20.
 * Só aparecem na calculadora as causas que existem para o crime escolhido.
 */
export type PenalCause = {
  id: string;
  kind: "up" | "down";
  label: string;
  ref: string;
  /** Frações que a lei permite escolher (mínimo e máximo do intervalo, e os passos usuais entre eles). */
  options: Fracao[];
};

const F = (num: number, den: number): Fracao => ({ num, den });
const TERCO_METADE = [F(1, 3), F(1, 2)];
const SEXTO_DOISTERCOS = [F(1, 6), F(1, 3), F(1, 2), F(2, 3)];
const TERCO_DOISTERCOS = [F(1, 3), F(1, 2), F(2, 3)];
const SEXTO_TERCO = [F(1, 6), F(1, 4), F(1, 3)];
const TERCO_DOBRO = [F(1, 3), F(1, 2), F(2, 3), F(1, 1)];

/** Tentativa (CP, art. 14, II): vale para os crimes dolosos do catálogo. */
export const TENTATIVA: PenalCause = {
  id: "tentativa",
  kind: "down",
  label: "Tentativa",
  ref: "CP, art. 14, II",
  options: TERCO_DOISTERCOS,
};

export const PENAL_CAUSES: Record<string, PenalCause[]> = {
  cp121: [
    { id: "121-6", kind: "up", label: "Milícia privada ou grupo de extermínio", ref: "§ 6º", options: TERCO_METADE },
    { id: "121-4", kind: "up", label: "Vítima menor de 14 ou maior de 60 anos", ref: "§ 4º, parte final", options: [F(1, 3)] },
    { id: "121-1", kind: "down", label: "Homicídio privilegiado (relevante valor ou violenta emoção)", ref: "§ 1º", options: SEXTO_TERCO },
  ],
  cp121q: [
    { id: "121q-6", kind: "up", label: "Milícia privada ou grupo de extermínio", ref: "§ 6º", options: TERCO_METADE },
    { id: "121q-4", kind: "up", label: "Vítima menor de 14 ou maior de 60 anos", ref: "§ 4º, parte final", options: [F(1, 3)] },
  ],
  cp129: [
    { id: "129-4", kind: "down", label: "Relevante valor ou violenta emoção", ref: "§ 4º", options: SEXTO_TERCO },
  ],
  cp147: [
    { id: "147-1", kind: "up", label: "Contra a mulher por razões da condição do sexo feminino (pena em dobro)", ref: "§ 1º", options: [F(1, 1)] },
  ],
  cp155: [
    { id: "155-1", kind: "up", label: "Repouso noturno", ref: "§ 1º", options: [F(1, 2)] },
    { id: "155-2", kind: "down", label: "Furto privilegiado (primário e coisa de pequeno valor)", ref: "§ 2º", options: TERCO_DOISTERCOS },
  ],
  cp157: [
    { id: "157-2", kind: "up", label: "Concurso de pessoas, arma branca, vítima em transporte de valores e demais incisos", ref: "§ 2º, II a VIII (exceto V)", options: TERCO_METADE },
    { id: "157-2v", kind: "up", label: "Vítima mantida em poder do autor, com liberdade restringida (hediondo)", ref: "§ 2º, V", options: TERCO_METADE },
    { id: "157-2a", kind: "up", label: "Arma de fogo ou explosivo", ref: "§ 2º-A", options: [F(2, 3)] },
    { id: "157-2b", kind: "up", label: "Arma de fogo de uso restrito ou proibido (pena em dobro)", ref: "§ 2º-B", options: [F(1, 1)] },
  ],
  cp158: [
    { id: "158-1", kind: "up", label: "Duas ou mais pessoas ou emprego de arma", ref: "§ 1º", options: TERCO_METADE },
  ],
  cp171: [
    { id: "171-3", kind: "up", label: "Contra entidade de direito público ou de assistência social", ref: "§ 3º", options: [F(1, 3)] },
    { id: "171-4", kind: "up", label: "Contra idoso ou vulnerável", ref: "§ 4º", options: TERCO_DOBRO },
    { id: "171-1", kind: "down", label: "Primário e prejuízo de pequeno valor", ref: "§ 1º c/c art. 155, § 2º", options: TERCO_DOISTERCOS },
  ],
  cp180: [
    { id: "180-6", kind: "up", label: "Bens públicos ou de concessionária de serviço público (pena em dobro)", ref: "§ 6º", options: [F(1, 1)] },
    { id: "180-7", kind: "up", label: "Fios, cabos ou equipamentos de energia, telefonia ou dados (pena em dobro)", ref: "§ 7º", options: [F(1, 1)] },
  ],
  cp213: [
    { id: "213-2", kind: "up", label: "Vítima menor de 18 anos", ref: "§ 2º (até 1/3)", options: [F(1, 6), F(1, 4), F(1, 3)] },
  ],
  cp217a: [
    { id: "217a-1", kind: "up", label: "Relação íntima de afeto com a vítima ou fim de vingança ou humilhação", ref: "§ 1º", options: TERCO_DOISTERCOS },
  ],
  cp288: [
    { id: "288-u", kind: "up", label: "Associação armada ou com criança ou adolescente", ref: "parágrafo único (até a metade)", options: [F(1, 6), F(1, 3), F(1, 2)] },
  ],
  cp312: [
    { id: "327-2", kind: "up", label: "Ocupante de cargo em comissão ou função de direção", ref: "art. 327, § 2º", options: [F(1, 3)] },
  ],
  cp317: [
    { id: "317-1", kind: "up", label: "O funcionário retarda, deixa de praticar ou infringe dever funcional", ref: "§ 1º", options: [F(1, 3)] },
    { id: "327-2", kind: "up", label: "Ocupante de cargo em comissão ou função de direção", ref: "art. 327, § 2º", options: [F(1, 3)] },
  ],
  cp333: [
    { id: "333-u", kind: "up", label: "O funcionário retarda, omite ou infringe dever funcional", ref: "parágrafo único", options: [F(1, 3)] },
  ],
  d33: [
    { id: "d40", kind: "up", label: "Transnacionalidade, função pública, arma, escola, criança ou interestadual", ref: "Lei 11.343/2006, art. 40", options: SEXTO_DOISTERCOS },
    { id: "d33-4", kind: "down", label: "Tráfico privilegiado (primário, bons antecedentes, sem organização)", ref: "Lei 11.343/2006, art. 33, § 4º", options: SEXTO_DOISTERCOS },
  ],
  a14: [
    { id: "a20", kind: "up", label: "Integrante de órgão de segurança ou reincidente específico", ref: "Lei 10.826/2003, art. 20", options: [F(1, 2)] },
  ],
  a16: [
    { id: "a20", kind: "up", label: "Integrante de órgão de segurança ou reincidente específico", ref: "Lei 10.826/2003, art. 20", options: [F(1, 2)] },
  ],
};
