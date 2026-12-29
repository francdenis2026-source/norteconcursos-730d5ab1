import type { Subtema } from "@/data/arqSubtemas";

/** Pontos de cada assunto de Contabilidade, inclusive os complementares (chave com "+"). A aula e as questões usam esta mesma divisão.
 * `partes`: começo do título das partes da aula que ensinam o ponto. */
export const CONT_SUBTEMAS: Record<string, Subtema[]> = {
  cont_dem: [
    { id: "dem_bp", nome: "Balanço patrimonial", partes: ["Balanço Patrimonial"] },
    { id: "dem_dre", nome: "DRE: estrutura e classificação", partes: ["DRE:"] },
    { id: "dem_bruto", nome: "Receita líquida e lucro bruto", partes: ["\"Sai de onde"] },
    { id: "dem_cmv", nome: "Custo das mercadorias vendidas (CMV)", partes: ["Cada palavra"] },
    { id: "dem_liq", nome: "Resultado operacional e lucro líquido", partes: ["Quando a conta"] },
    { id: "dem_reg", nome: "Regime de caixa e de competência", partes: ["Regimes"] },
    { id: "dem_outras", nome: "DFC, DVA e outras demonstrações", partes: ["DFC"] },
    { id: "dem_ind", nome: "Índices e análise das demonstrações", partes: [] },
  ],
  cont_conc: [
    { id: "conc_obj", nome: "Contabilidade: objeto, princípios e informação", partes: ["Princípios e"] },
    { id: "conc_elem", nome: "Bens, direitos e obrigações", partes: ["Conceitos", "Bens, direitos"] },
    { id: "conc_pl", nome: "Equação patrimonial e situação líquida", partes: ["Situação líquida"] },
    { id: "conc_cap", nome: "Capital social, reservas e dividendos", partes: ["Capital social", "Composição do"] },
    { id: "conc_fatos", nome: "Fatos contábeis", partes: ["Aprofundando: classificação", "Fato contábil"] },
    { id: "conc_soc", nome: "Tipos de empresa e operações societárias", partes: ["Operações societárias"] },
  ],
  cont_contas: [
    { id: "contas_pat", nome: "Contas patrimoniais", partes: ["Contas patrimoniais"] },
    { id: "contas_res", nome: "Contas de resultado e apuração", partes: ["Contas de resultado", "Regime de", "Apuração"] },
    { id: "contas_custo", nome: "Despesa, custo e investimento", partes: ["Despesa ×"] },
    { id: "contas_plano", nome: "Plano de contas e natureza dos saldos", partes: ["Plano de contas", "Aprofundando: débito", "Lançamentos resolvidos", "Razonete"] },
    { id: "contas_red", nome: "Contas redutoras, depreciação e provisões", partes: ["Contas redutoras"] },
    { id: "contas_mens", nome: "Estoques, imobilizado e intangível", partes: [] },
  ],
  cont_escrit: [
    { id: "esc_dc", nome: "Débito, crédito e saldo das contas", partes: ["Débito e crédito"] },
    { id: "esc_lanc", nome: "Partidas dobradas e lançamentos", partes: ["Os 3 passos", "Exemplos resolvidos, do"] },
    { id: "esc_livros", nome: "Livros contábeis", partes: ["Os livros"] },
    { id: "esc_bal", nome: "Razonete e balancete", partes: ["Exemplo completo"] },
    { id: "esc_erros", nome: "Erros e correções", partes: ["Erros e"] },
  ],
  cont_mf: [
    { id: "mf_simples", nome: "Juros simples", partes: ["Juros simples", "Atalhos", "Achar a taxa"] },
    { id: "mf_comp", nome: "Juros compostos", partes: ["Juros compostos", "Como obter", "De onde vem", "Montante", "Sem fórmula", "Descobrir"] },
    { id: "mf_taxas", nome: "Taxas equivalentes", partes: ["Taxa", "Mesma unidade"] },
    { id: "mf_desc", nome: "Desconto de título", partes: ["Desconto"] },
    { id: "mf_pct", nome: "Porcentagem e atualização de valores", partes: ["Atualização", "Com a taxa", "Com o número"] },
    { id: "mf_vp", nome: "Valor presente", partes: ["Trazer"] },
  ],
  cont_mov: [
    { id: "mov_org", nome: "Organização dos dados e método de análise", partes: ["1 Organização", "Aprofundando: como"] },
    { id: "mov_conc", nome: "Conciliação bancária", partes: ["2 Conciliação"] },
    { id: "mov_fluxo", nome: "Entradas, saídas e saldo", partes: ["4 Entradas", "8 Interpretação"] },
    { id: "mov_transf", nome: "Transferências recorrentes e fracionadas", partes: ["3 Transferências"] },
    { id: "mov_atip", nome: "Movimentações atípicas", partes: ["5 Movimentações", "Sinais de"] },
    { id: "mov_cruz", nome: "Cruzamento de informações", partes: ["6 Cruzamento"] },
  ],
  cont_banco: [
    { id: "ban_ext", nome: "Extrato, créditos, débitos e saldo", partes: ["1 Extratos", "2 Créditos", "Aprofundando: lendo"] },
    { id: "ban_meios", nome: "PIX, TED, cheque, cartão e boleto", partes: ["3 Depósitos", "4 PIX"] },
    { id: "ban_orig", nome: "Origem e destino dos recursos", partes: ["5 Contas"] },
    { id: "ban_lav", nome: "Lavagem de dinheiro e comunicação ao COAF", partes: ["Lavagem"] },
    { id: "ban_juros", nome: "Cheque especial e crédito", partes: [] },
    { id: "ban_sfn", nome: "Sistema Financeiro Nacional", partes: [] },
    { id: "ban_sigilo", nome: "Sigilo bancário", partes: [] },
  ],
  cont_pericia: [
    { id: "per_laudo", nome: "Perícia contábil e laudo", partes: ["Aprofundando: Perícia", "Estrutura do laudo"] },
    { id: "per_etica", nome: "Ética profissional do contador", partes: ["Ética", "As 5"] },
    { id: "per_notas", nome: "Notas explicativas", partes: ["Notas"] },
  ],
  "+Contabilidade pública": [
    { id: "pub_orc", nome: "Orçamento e créditos adicionais", partes: [] },
    { id: "pub_rec", nome: "Receita pública", partes: [] },
    { id: "pub_desp", nome: "Despesa pública e restos a pagar", partes: [] },
    { id: "pub_lrf", nome: "Lei de Responsabilidade Fiscal", partes: [] },
    { id: "pub_pcasp", nome: "Plano de contas do setor público (PCASP)", partes: [] },
    { id: "pub_dem", nome: "Demonstrações do setor público", partes: [] },
    { id: "pub_norma", nome: "Normas e patrimônio público", partes: [] },
  ],
  "+Normas contábeis avançadas": [
    { id: "nor_est", nome: "Estoques e tributos a recuperar", partes: [] },
    { id: "nor_imo", nome: "Imobilizado, intangível e reavaliação", partes: [] },
    { id: "nor_imp", nome: "Valor recuperável (impairment)", partes: [] },
    { id: "nor_prov", nome: "Provisões e contingências", partes: [] },
    { id: "nor_pl", nome: "Patrimônio líquido, ações e reservas", partes: [] },
    { id: "nor_inv", nome: "Investimentos e consolidação", partes: [] },
    { id: "nor_pol", nome: "Políticas contábeis e notas explicativas", partes: [] },
    { id: "nor_mens", nome: "Valor justo, valor presente e reconhecimento", partes: [] },
  ],
  "+Custos": [
    { id: "cus_conc", nome: "Custos, despesas e perdas", partes: [] },
    { id: "cus_rat", nome: "Custos indiretos e rateio", partes: [] },
    { id: "cus_met", nome: "Custeio por absorção, variável e por processo", partes: [] },
    { id: "cus_pad", nome: "Custo-padrão e decisão", partes: [] },
    { id: "cus_pub", nome: "Custos no setor público", partes: [] },
    { id: "cus_mens", nome: "Mensuração de ativos e estoques", partes: [] },
  ],
};

/** Questões com rótulo genérico ("Escrituração contábil") ou que cobram outra coisa que o rótulo diz: classificadas pela
 * leitura do enunciado em 29/12/2026. Cada código é o começo do id da questão. */
const LIDAS: Record<string, string> = {
  dem_bp: "1df49da2 25ac6162 3ce47f6e 74bf5c75 a67cc804 aee2a8f4 b762f154 824e1125 d60ec812 669d739e a06d4323 b19302ae",
  dem_dre: "3ea209f2 3f61cbd4 4a4fbb0d 5fd072cb 746429ea 835f5907 9b6ef361 9eb540a7 b1cdd0ac b4db1c04 b7d41794 bb5550eb d474f923 f2cb3e82 f4f5fb7a fae348c9 71fd9bce 0b01fcc3 840f42bb a6e73648 9071dfd7 25e00a1d 418f870d",
  dem_bruto: "1119abcf 122502a7 30f63d52 50df1849 69430d0e 79ea3823 826440c4 83b6aa10 8feeafc6 a80d32a9 bd168ed4 c5cfa965 c6f2d4ce c7a92ec3 ca398426 d0bbfd83 de2c9bfe e96970c6 f303f030 f582dac1 f5c9c660",
  dem_cmv: "0756abe3 197c3f5b 40dea37a 4138e5d2 43736004 6d6d9c2a 6e9192f7 766a1d4f 7ca9c446 8046b967 a7b652f4 a8c21d98 d0d64f26 da065183 eae2ed95 4e40030e 9efb1d56",
  dem_liq: "08e06728 09344db2 22f48dac 2d02a559 31c34924 3fb6401a 43167092 4335e7cc 4fe0d120 5aa6f5e3 6199f328 61d6447a 6b7070f4 6d8e8206 89bc97bf 9e0ab63d a25b0cff b0ddc247 c23c348d c5ac8cb9 c72a13e3 cbb6e611 d1205733 d32d4d85 db903ab5 ea848aa5 ef544710 f05c830f f458fa07 f5f5f096",
  dem_reg: "1c05ec94 229417f7 57445162 6b1595eb 6b361031 70dd2f24 84925643 a109d333 d936bbe5 dcddcc6b cca98e63",
  dem_outras: "31af2d29 31d11ab4 699bc19d 81b382ff 8d510ca4 9f5bfc32 beb0888d eea2a54a 2f2dec45 6f872320",
  dem_ind: "e4661301",
  conc_obj: "47276295 8ca9db4b cd3fa86e e44de48c",
  conc_elem: "02b666c3 3e164ae2 4412608d 8ac1d5f7 c1244663 e38d500b e77c3699 e880220f bad6d431",
  conc_pl: "b8e4fbe9 0c2ebc4c 171eef7b 179fb1a8 1c5e00d1 23a0f7f0 465acdc4 4f5e94f9 5f4c89ca 6e86ac6e 6ea5a817 7cb752f1 7e0c545b 84a3a8fd 9bc636e0 b6562def ba271495 dc3f5c28 ee18fc0f fb3a7975 db911c02 ec53d6b4 f317e51b",
  conc_cap: "3c0337ca 36fd1bae 6c074a6f d60f20c5 f0969838 e4fbc21c",
  conc_fatos: "59a1e2da 62d77ebc 6607b448 6a7f1152 a78ece15 d3573ca7 eb4b2e46 1bae6e1b 61729eea a24aefd5 f4d608ec",
  conc_soc: "3bb70078 9b7f2c2a f1f7d25a",
  contas_pat: "0576e539 0dfa2faf 16dfd7c6 199f058e 1b2f7864 27ecb0a3 285d1d7c 3927463e 3e11ffa2 522defb0 7c1bf688 b29da3a5 e6650867",
  contas_res: "da255463 2352b433 2b378c1c 3e844182 41884ca4 63c4df3b 666a737b 68a81671 6b29ab48 753f9ff4 8933d664 8f228f06 afe90f01 b0a084ef d270d893 d9cfd826 dc30bce8 06493593 0845aa2d c9b94a13 fd9c7a01",
  contas_custo: "30b03d01 b19c497c ce8785d4 f0c7c8df d7d09f04 aa7e1f79",
  contas_plano: "8f1a7b45 8813b053 f70fc2c3",
  contas_red: "768558f4 856838c8 92fe48d0 bb4d0aad cf3309b6 d90645c5 20fedfd7 83168514 a8c8e074 aa9d7bf9 f3167a44",
  contas_mens: "f3fa9a49 13115c06 a4a0ab24 45b6d2d8 9d68b11f 46de34cb f1514ee6",
  esc_dc: "0c1487d2 343324dd 75888d42 c61287a7 f7d60f50",
  esc_lanc: "d43c833e 003c55c4 059c844c 0fd1b9cc 12602e0d 211d0919 455ba270 599529fd 74192606 8b94c782 a12b45c3 a63a7f88 b9b10e53 ca4893ba d86449d3 d9edf570 dd93dcaa f3fe3b59 7897311c",
  esc_livros: "9967ed16 d656c65b deac0934 e5b9329b f15a0f0d fd8a9def 901ce9c3",
  esc_bal: "00b6f13f 5457142c 8f22be9a b0734cb5 b0a9886f b49d253e c3e1cb48 fc6ce408 0fbd7463 134d7207 70141ce9 d6e6b1d1 702e241b 2110da7b d4e61f7d 523f635c",
  esc_erros: "0879bab5 cf149cdd d5ccc930",
  mf_simples: "042db156 3544a0a3 4c16a2d1 83611eda 84a31909 942684bd ab8a9d37 c6901310 d42104f1 de39077c e009a950 e3459bf3 e41e2545 f16dbb8b f5a4d1a9 fab4e874 7eda95b3",
  mf_comp: "050d4113 0a01d722 1996bf5e 1c6b289e 24c9bacb 4965299d 83709258 ba0061af c8c03b74 f85f593c 6fc388ab a8d338f7",
  mf_taxas: "964bd563",
  mf_desc: "023c8367 1cc7e6a1 23cafc76 d1c9c6cb e336eacc f0db6e20",
  mf_pct: "08e9e720 18db9d52 68c36b93 6b83df88 75a62827 7bf77de9 deba4dbf",
  mov_org: "03a653e5 2b9e974f c403dbb1 f3e64475 12d16c0e",
  mov_conc: "02f45587 0a9d12f1 108fed5c 3086cfd4 32110d89 326ec2e4 35697e25 3bc56450 5f6db7e6 74c92a51 b3636c99 b4b8f37c cb942749 daf5f042 edd7bc04 8cc1da87",
  mov_fluxo: "1f984566 2b5e33b9 7dd326d5 b5da65f8 bf674227 c403e212 c51e297e f01f0e9f",
  mov_transf: "07856200 09b457e9 11d52cb3 1e3bdbff 27713a83 2d673d45 2d9dc28d 3181c25d 4a86df7b af7e3f1f b0ec4275 c7d2908d cd19856e f2f8fdd5 f4de88f8",
  mov_atip: "06f2618c 38d6a5ed 8a84f18a 915e65f8 a1dc1d65 a3d8a9d6 b94e49d7 beded512 bf2f9801 c0a451ad ed1ebb13 1d6192e5 974b2824 d8fa8c5e",
  mov_cruz: "16a45747 5553a168 5db4a41c b3ff03df dbbb104b",
  ban_ext: "17049992 2bac5ce6 4d8300f4 a2f3fad7 af5ecb18 c4d53b38 cb389b59 cbd08e2f d6780125 ece0ec84 ed002298 ee3ee922 ee4baf0b fe753345 9656928c",
  ban_meios: "0b8b59e1 0c6e417c 0d7e76f9 12c4c8d6 2d0a4514 435b8d8e 569d5cfc 6a253626 73c427f9 8387eea7 8f889126 90f50a96 97ce6cfb a65961b5 e8db6f27 56212bbf",
  ban_orig: "00045cf6 5e7b3dbf 64529a56 661ca8ab bc6e597a",
  ban_lav: "0217bdcc 066c92e7 076b5773 08690bda 1a608468 4422c87f 52724c43 53e9a6d0 5886950f 6bdc9012 731a6686 78daa8ea 78dacf2b 7cd5f23e 8cd70039 965376db 9742593a 9770cadc 9e00c484 9f20c9c2 c033fdf3 c3b386d3 c9121a7f cba69c02 d8cab4a9 e4a1e1e3 e6242aef ea61f4ff f081a526 f6da40fa a6aaa936",
  ban_juros: "1fc3e0f5 3a8af06d 49217e28 61e72867 64ae56d6 8961aebe 998c670e b550cafa d1df9ae3",
  ban_sfn: "19044001 2e162f12 5bd6d476 eb972aca fe264177 2111fcc1",
  ban_sigilo: "20107381 3bb13b6c ae96a804 47a4f7c9",
  per_laudo: "213c8dae 54e5a520",
  per_notas: "d91b69ad eeb7f027 69b89b7f",
};
const POR_ID = new Map(Object.entries(LIDAS).flatMap(([ponto, ids]) => ids.split(" ").map((id) => [id, ponto] as const)));
const ASSUNTO = new Map(Object.entries(CONT_SUBTEMAS).flatMap(([assunto, pontos]) => pontos.map((p) => [p.id, assunto] as const)));

/** Nome do tema da questão → ponto. Dentro de um assunto, vale a primeira regra que levar a um ponto dele. */
const REGRAS: [RegExp, string][] = [
  [/notas explicativas/, "per_notas"],
  [/ciencia/, "conc_obj"],
  [/pericia contabil|laudo/, "per_laudo"],
  [/etica/, "per_etica"],
  [/concilia/, "mov_conc"],
  [/fracionamento|smurf|recorrente/, "mov_transf"],
  [/atipica|indicios|contextual|sonega/, "mov_atip"],
  [/compatibilidade|cruzamento|simba/, "mov_cruz"],
  [/fluxos financeiros/, "mov_org"],
  [/lavagem/, "ban_lav"],
  [/desconto comercial/, "mf_desc"],
  [/juros compostos/, "mf_comp"],
  [/juros simples/, "mf_simples"],
  [/^taxas?/, "mf_taxas"],
  [/financeira — valor presente/, "mf_vp"],
  [/livro|\becd\b|documentacao/, "esc_livros"],
  [/balancete|razonete/, "esc_bal"],
  [/retificacao de lanc|estorno/, "esc_erros"],
  [/liquidez|indicador|analise (?:vertical|horizontal)|rentabilidade/, "dem_ind"],
  [/\bdfc\b|\bdva\b|fluxos? de caixa|dlpa|abrangente|valor adicionado/, "dem_outras"],
  [/calculo do patrimonio liquido/, "conc_pl"],
  [/redutora|retificadora|deprecia|amortiza|exaust|duvidosa|provis|contingen|perdas? (?:de credito|estimada|esperada)|contabil de perdas|desconto de duplicata|valor realizavel/, "contas_red"],
  [/\bfatos?\b|modificativ|variacoes patrimoniais|pagamento antecipado/, "conc_fatos"],
  [/regime|antecipadas?$|pago antecipadamente|seguros antecipados/, "dem_reg"],
  [/cmv|custo das mercadorias|custos? de vendas/, "dem_cmv"],
  [/receita liquida|lucro bruto|deducoes/, "dem_bruto"],
  [/calculo do resultado|apuracao do resultado|lucro, prejuizo/, "dem_liq"],
  [/\bdre\b|demonstracao do resultado/, "dem_dre"],
  [/circulante|longo prazo|classificacao de passivos|classificacao de conta|balanco patrimonial/, "dem_bp"],
  [/lancamento|partidas? dobrada|registro contabil|juros e multa|compra de|aquisicao (?:a vista|a prazo|de mercadoria)|venda/, "esc_lanc"],
  [/debito|conceito de conta|apuracao de saldo/, "esc_dc"],
  [/definicao de ativo|conceitos? de ativo|controle versus|ativos e passivos/, "conc_elem"],
  [/caracteristica|comparabilidade|relevancia|estrutura conceitual|usuarios|objeto|ciencia|segundo a corrente|relatorio financeiro|informacao|principios/, "conc_obj"],
  [/cisao|fusao|sociedades por acoes|6\.404/, "conc_soc"],
  [/tesouraria|dividendo|reservas|capital/, "conc_cap"],
  [/estoque|imobilizad|intangivel|mensuracao|custo corrente/, "contas_mens"],
  [/custei|\bcustos?\b|gasto|equilibrio/, "contas_custo"],
  [/patrimonio liquido|equacao|situacao liquida/, "conc_pl"],
  [/caixa e equivalentes/, "contas_pat"],
  [/despesa de juros|receitas?\b|folha|desempenho/, "contas_res"],
  [/natureza|plano de contas|grupos de contas/, "contas_plano"],
  [/demonstrac/, "dem_dre"],
  [/competencia/, "conc_obj"],
  [/patrimonio/, "conc_elem"],
  [/competencia|obrigacao/, "contas_res"],
  [/escritura/, "esc_lanc"],
];
/** Assuntos complementares: só dividem o que o banco já marcou como complementar. */
const REGRAS_COMPLEMENTARES: [RegExp, string][] = [
  [/\blrf\b|rgf|responsabilidade fiscal|gestao fiscal|riscos fiscais|fundeb|\bmde\b|\bmdf\b/, "pub_lrf"],
  [/pcasp/, "pub_pcasp"],
  [/restos a pagar|despesa|natureza da despesa/, "pub_desp"],
  [/fontes?\b|receita|divida ativa/, "pub_rec"],
  [/ppa|creditos adicionais|classificacao orcamentaria|resultado orcamentario|regime orcamentario/, "pub_orc"],
  [/balanco|demonstrac|\bdfc\b|consolidacao|conta unica|gestao do caixa/, "pub_dem"],
  [/./, "pub_norma"],
  [/icms|lucro real/, "nor_est"],
  [/recuperavel|impairment|geradores/, "nor_imp"],
  [/provis|contingente|contingencia/, "nor_prov"],
  [/controle|consolid|coligada|controlada|investida|equivalencia|combinacao|segmentos|participacao|controladora/, "nor_inv"],
  [/politica|notas explicativas|estimativas|convergencia|divulgacao|consistencia/, "nor_pol"],
  [/reservas? de lucros|tesouraria|capital|patrimonio liquido|debentures|incorporacao|dividendo/, "nor_pl"],
  [/estoque/, "nor_est"],
  [/imobilizado|intangive|reavalia|exaust|amortiza|goodwill|materialidade|valor residual/, "nor_imo"],
  [/./, "nor_mens"],
  [/setor publico/, "cus_pub"],
  [/mensuracao|reavaliacao|custo historico|icms/, "cus_mens"],
  [/custo-padrao|equilibrio|relevantes/, "cus_pad"],
  [/indireto|departamental|taxa de/, "cus_rat"],
  [/custei/, "cus_met"],
  [/./, "cus_conc"],
];
/** Fora do edital: vai para o complementar, e não para uma aula que não o ensina. */
const FORA: [RegExp, string][] = [
  [/^contabilidade publica|iptu|despesa publica/, "+Contabilidade pública"],
  [/lucro real|consolidad|moeda funcional|^cambio$|propriedade para investimento|impairment|participacao societaria|atuaria/, "+Normas contábeis avançadas"],
];
const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/^contabilidade:\s*/, "");

/** Aula que ensina o que a questão cobra; null quando nem a leitura nem o nome dizem. */
export function contQuestionTopic(questionId: string, label: string): string | null {
  const nome = fold(label);
  const ponto = POR_ID.get(questionId.slice(0, 8)) ?? null;
  if (ponto) return ASSUNTO.get(ponto) ?? null;
  return FORA.find(([regra]) => regra.test(nome))?.[1] ?? ASSUNTO.get(REGRAS.find(([regra]) => regra.test(nome))?.[1] ?? "") ?? null;
}
/** Questão classificada pela leitura: vale mais que o vínculo gravado, que veio do rótulo. */
export const contLida = (questionId: string) => POR_ID.has(questionId.slice(0, 8));

/** Ponto do assunto que a questão cobra. */
export function contSubtema(topicId: string, questionId: string, label: string): Subtema | undefined {
  const pontos = CONT_SUBTEMAS[topicId] ?? [];
  const achar = (id?: string) => pontos.find((p) => p.id === id);
  const nome = fold(label);
  const regras = topicId.startsWith("+") ? REGRAS_COMPLEMENTARES : REGRAS;
  return achar(POR_ID.get(questionId.slice(0, 8))) ?? achar(regras.find(([regra, id]) => achar(id) && regra.test(nome))?.[1]);
}
