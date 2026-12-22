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

/** CP, art. 327, § 2º: vale para todos os crimes funcionais. */
export const CARGO_DIRECAO: PenalCause = { id: "327-2", kind: "up", label: "Ocupante de cargo em comissão ou função de direção", ref: "art. 327, § 2º", options: [F(1, 3)] };
const ART_40: PenalCause = { id: "d40", kind: "up", label: "Transnacionalidade, função pública, arma, escola, criança ou interestadual", ref: "Lei 11.343/2006, art. 40", options: SEXTO_DOISTERCOS };
const ART_20: PenalCause = { id: "a20", kind: "up", label: "Integrante de órgão de segurança ou reincidente específico", ref: "Lei 10.826/2003, art. 20", options: [F(1, 2)] };
const ART_19: PenalCause = { id: "a19", kind: "up", label: "Arma, acessório ou munição de uso restrito ou proibido", ref: "Lei 10.826/2003, art. 19", options: [F(1, 2)] };
const COM_DROGA: PenalCause = { id: "a21a", kind: "up", label: "Arma ligada ao tráfico de drogas", ref: "Lei 10.826/2003, art. 21-A (Lei 15.358/2026)", options: [F(2, 3)] };
const IP_OCULTO: PenalCause = { id: "eca226a", kind: "up", label: "Uso de proxy ou técnica para esconder o endereço IP", ref: "ECA, art. 226-A (Lei 15.487/2026)", options: TERCO_DOISTERCOS };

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
  cp317: [
    { id: "317-1", kind: "up", label: "O funcionário retarda, deixa de praticar ou infringe dever funcional", ref: "§ 1º", options: [F(1, 3)] },
  ],
  cp333: [
    { id: "333-u", kind: "up", label: "O funcionário retarda, omite ou infringe dever funcional", ref: "parágrafo único", options: [F(1, 3)] },
  ],
  d33: [
    ART_40,
    { id: "d33-4", kind: "down", label: "Tráfico privilegiado (primário, bons antecedentes, sem organização)", ref: "Lei 11.343/2006, art. 33, § 4º", options: SEXTO_DOISTERCOS },
  ],
  a14: [
    ART_20, COM_DROGA,
  ],
  a16: [
    ART_20, COM_DROGA,
  ],
  a12: [COM_DROGA],
  a15: [ART_20],
  a16p: [ART_20, COM_DROGA],
  a17: [ART_19, ART_20],
  a18: [ART_19, ART_20],
  d34: [ART_40],
  d35: [ART_40],
  d36: [ART_40],
  d37: [ART_40],
  cp121a: [{ id: "121a-2", kind: "up", label: "Gestante, vítima vulnerável, na frente de parente ou descumprindo medida protetiva", ref: "§ 2º", options: TERCO_METADE }],
  cp121b: [{ id: "121b-1", kind: "up", label: "Na presença da mulher, vítima vulnerável ou descumprindo medida protetiva", ref: "parágrafo único", options: TERCO_METADE }],
  cp121c: [{ id: "121c-4", kind: "up", label: "Não observou regra da profissão, não socorreu ou fugiu", ref: "§ 4º, 1ª parte", options: [F(1, 3)] }],
  cp129g: [{ id: "129-4", kind: "down", label: "Relevante valor ou violenta emoção", ref: "§ 4º", options: SEXTO_TERCO }, { id: "129-10", kind: "up", label: "Praticada em violência doméstica", ref: "§ 10", options: [F(1, 3)] }],
  cp129gg: [{ id: "129-4", kind: "down", label: "Relevante valor ou violenta emoção", ref: "§ 4º", options: SEXTO_TERCO }, { id: "129-10", kind: "up", label: "Praticada em violência doméstica", ref: "§ 10", options: [F(1, 3)] }],
  cp129m: [{ id: "129-4", kind: "down", label: "Relevante valor ou violenta emoção", ref: "§ 4º", options: SEXTO_TERCO }, { id: "129-10", kind: "up", label: "Praticada em violência doméstica", ref: "§ 10", options: [F(1, 3)] }],
  cp133: [{ id: "133-3", kind: "up", label: "Lugar ermo, parente ou vítima maior de 60 anos", ref: "§ 3º", options: [F(1, 3)] }],
  cp136: [{ id: "136-3", kind: "up", label: "Vítima menor de 14 anos", ref: "§ 3º", options: [F(1, 3)] }],
  cp147a: [{ id: "147a-1", kind: "up", label: "Vítima criança, idosa ou mulher por essa condição, ou com arma ou mais de uma pessoa", ref: "§ 1º", options: [F(1, 2)] }],
  cp149: [{ id: "149-2", kind: "up", label: "Contra criança ou adolescente, ou por preconceito", ref: "§ 2º", options: [F(1, 2)] }],
  cp149a: [
    { id: "149a-1", kind: "up", label: "Funcionário público, vítima vulnerável, parente ou retirada do país", ref: "§ 1º", options: TERCO_METADE },
    { id: "149a-2", kind: "down", label: "Primário e fora de organização criminosa", ref: "§ 2º", options: TERCO_DOISTERCOS },
  ],
  cp154a: [{ id: "154a-2", kind: "up", label: "Invasão com prejuízo econômico", ref: "§ 2º", options: TERCO_DOISTERCOS }],
  cp155c: [
    { id: "155-11", kind: "up", label: "Rompimento, duas ou mais pessoas, abuso de confiança ou ocupante de cargo público", ref: "§ 11", options: [F(1, 3)] },
    { id: "155-12", kind: "up", label: "Causou parada da atividade, desabastecimento, incêndio, poluição, lesão grave ou morte", ref: "§ 12", options: [F(2, 3)] },
  ],
  cp159: [
    { id: "159-5", kind: "up", label: "Integrante de facção, grupo paramilitar ou milícia", ref: "§ 5º (Lei 15.358/2026)", options: [F(2, 3)] },
    { id: "159-4", kind: "down", label: "Delação que facilita libertar a vítima", ref: "§ 4º", options: TERCO_DOISTERCOS },
  ],
  cp171e: [
    { id: "171-2b", kind: "up", label: "Uso de servidor fora do país", ref: "§ 2º-B", options: TERCO_DOISTERCOS },
    { id: "171-4", kind: "up", label: "Contra idoso ou vulnerável", ref: "§ 4º", options: TERCO_DOBRO },
  ],
  cp218c: [{ id: "218c-1", kind: "up", label: "Relação íntima de afeto com a vítima ou fim de vingança ou humilhação", ref: "§ 1º", options: TERCO_DOISTERCOS }],
  cp250: [{ id: "250-1", kind: "up", label: "Por vantagem em dinheiro ou em casa, prédio público, transporte, lavoura ou mata", ref: "§ 1º", options: [F(1, 3)] }],
  cp251: [{ id: "251-2", kind: "up", label: "Hipóteses de aumento do incêndio (art. 250, § 1º)", ref: "§ 2º", options: [F(1, 3)] }],
  cp297: [{ id: "297-1", kind: "up", label: "Funcionário público que usa o cargo", ref: "§ 1º", options: [F(1, 6)] }],
  cp299: [{ id: "299-u", kind: "up", label: "Funcionário público que usa o cargo, ou registro civil", ref: "parágrafo único", options: [F(1, 6)] }],
  cp311: [{ id: "311-1", kind: "up", label: "No exercício da função pública ou em razão dela", ref: "§ 1º", options: [F(1, 3)] }],
  cp311a: [{ id: "311a-3", kind: "up", label: "Praticado por funcionário público", ref: "§ 3º", options: [F(1, 3)] }],
  cp339: [
    { id: "339-1", kind: "up", label: "Usou anonimato ou nome falso", ref: "§ 1º", options: [F(1, 6)] },
    { id: "339-2", kind: "down", label: "Acusou de contravenção, e não de crime", ref: "§ 2º", options: [F(1, 2)] },
  ],
  cp342: [{ id: "342-1", kind: "up", label: "Mediante suborno ou para valer em processo penal", ref: "§ 1º", options: SEXTO_TERCO }],
  cp344: [{ id: "344-u", kind: "up", label: "Processo de crime contra a dignidade sexual", ref: "parágrafo único", options: TERCO_METADE }],
  cp347: [{ id: "347-u", kind: "up", label: "Para produzir efeito em processo penal (pena em dobro)", ref: "parágrafo único", options: [F(1, 1)] }],
  af2: [{ id: "af2-1", kind: "up", label: "Comando, financiamento, arma restrita, explosivo, drone, recrutar menor e demais incisos", ref: "Lei 15.358/2026, art. 2º, § 1º", options: [F(2, 3), F(1, 1)] }],
  oc2: [
    { id: "oc2-2", kind: "up", label: "Emprego de arma de fogo", ref: "§ 2º (até a metade)", options: [F(1, 6), F(1, 3), F(1, 2)] },
    { id: "oc2-4", kind: "up", label: "Criança ou adolescente, funcionário público, conexão com outro grupo ou ligação com o exterior", ref: "§ 4º", options: SEXTO_DOISTERCOS },
  ],
  lv1: [
    { id: "lv1-4", kind: "up", label: "De forma repetida, por organização criminosa ou com ativo virtual", ref: "§ 4º", options: TERCO_DOISTERCOS },
    { id: "lv1-5", kind: "down", label: "Colaboração que esclarece o crime", ref: "§ 5º", options: TERCO_DOISTERCOS },
  ],
  to1: [{ id: "to1-4", kind: "up", label: "Agente público, vítima vulnerável ou mediante sequestro", ref: "§ 4º", options: SEXTO_TERCO }],
  to1m: [{ id: "to1-4", kind: "up", label: "Agente público, vítima vulnerável ou mediante sequestro", ref: "§ 4º", options: SEXTO_TERCO }],
  ra2a: [{ id: "ra2a-u", kind: "up", label: "Praticada por duas ou mais pessoas", ref: "parágrafo único", options: [F(1, 2)] }],
  mp24a: [{ id: "mp24a-4", kind: "up", label: "Violou área monitorada ou a tornozeleira", ref: "§ 4º (Lei 15.383/2026)", options: TERCO_METADE }],
  hb26: [{ id: "hb26-1", kind: "up", label: "A omissão resultou em lesão grave", ref: "§ 1º", options: [F(1, 2)] }, { id: "hb26-2", kind: "up", label: "O autor é parente ou responsável (pena em dobro)", ref: "§ 2º", options: [F(1, 1)] }],
  id96: [{ id: "id96-2", kind: "up", label: "A vítima estava sob os cuidados do autor", ref: "§ 2º", options: [F(1, 3)] }],
  eca240: [{ id: "eca240-2", kind: "up", label: "Função pública, relação doméstica, parentesco ou autoridade sobre a vítima", ref: "§ 2º", options: TERCO_DOISTERCOS }, IP_OCULTO],
  eca241: [{ id: "eca241-u", kind: "up", label: "Venda pela internet ou por rede social", ref: "parágrafo único", options: [F(1, 3)] }, IP_OCULTO],
  eca241a: [{ id: "eca241a-3", kind: "up", label: "Publicado em mais de uma plataforma", ref: "§ 3º", options: [F(1, 3)] }, IP_OCULTO],
  eca241b: [{ id: "eca241b-1", kind: "down", label: "Pequena quantidade de material", ref: "§ 1º", options: SEXTO_TERCO }, IP_OCULTO],
  eca241c: [IP_OCULTO],
  eca241d: [{ id: "eca241d-2", kind: "up", label: "Com inteligência artificial, perfil falso, rede social, promessa de vantagem ou confiança", ref: "§ 2º", options: TERCO_DOISTERCOS }, IP_OCULTO],
  eca243: [{ id: "eca243-u", kind: "up", label: "A vítima consumiu o produto", ref: "parágrafo único", options: TERCO_METADE }],
  eca244a: [IP_OCULTO],
  eca244b: [{ id: "eca244b-2", kind: "up", label: "A infração praticada com o menor é crime hediondo", ref: "§ 2º", options: [F(1, 3)] }],
  ct302: [{ id: "ct302-1", kind: "up", label: "Sem habilitação, na faixa ou calçada, sem socorrer ou no transporte de passageiros", ref: "§ 1º", options: TERCO_METADE }],
  ct303: [{ id: "ct302-1", kind: "up", label: "Sem habilitação, na faixa ou calçada, sem socorrer ou no transporte de passageiros", ref: "§ 1º", options: TERCO_METADE }],
  am32c: [{ id: "am32-2", kind: "up", label: "O animal morreu", ref: "§ 2º", options: SEXTO_TERCO }],
  am32: [{ id: "am32-2", kind: "up", label: "O animal morreu", ref: "§ 2º", options: SEXTO_TERCO }],
};
