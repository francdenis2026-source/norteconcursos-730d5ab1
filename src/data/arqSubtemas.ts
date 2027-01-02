import { isArqTopic, type ArqTopic } from "./arquivologiaCobranca";

/** Pontos de cada assunto de Arquivologia. A aula e as questões usam esta mesma divisão.
 * `partes`: começo do título das partes da aula que ensinam o ponto. O que não entra em nenhum fica em "Para começar" ou "Revisão". */
export type Subtema = { id: string; nome: string; partes: string[] };

export const ARQ_SUBTEMAS: Record<ArqTopic, Subtema[]> = {
  arq_gest: [
    { id: "gest_fases", nome: "Gestão de documentos: conceito e fases", partes: ["1 Produção", "Níveis de aplicação", "Exemplo guiado"] },
    { id: "gest_prot", nome: "Protocolo e tramitação", partes: ["2 Protocolo", "Peças que não", "Questão PC-PE 2024", "Juntada", "Protocolo institucional", "Distribuição", "Carga de processo"] },
    { id: "gest_clas", nome: "Classificação e plano de classificação", partes: ["3 Classificação", "Plano de classificação", "Hierarquia do plano de classificação", "Atividade-meio", "Critérios de", "Série documental"] },
    { id: "gest_met", nome: "Métodos de arquivamento", partes: ["4 Métodos", "Método", "Unitermo", "Entenda a questão FGV", "Alfabetação de instituições", "Aprenda os métodos", "Variadex", "Soundex", "Mnemônico", "Rôneo", "Automático", "Sistemas de arquivamento", "Direto —", "Indireto —", "Semi-indireto —", "Compare o que você sabe"] },
    { id: "gest_aval", nome: "Avaliação e destinação", partes: ["5 Avaliação", "Plano de destinação: como"] },
    { id: "gest_ttd", nome: "Tabela de temporalidade", partes: ["6 Tabelas"] },
  ],
  arq_conc: [
    { id: "conc_arq", nome: "Arquivo: conceito, finalidade e funções", partes: ["Natureza, finalidade"] },
    { id: "conc_princ", nome: "Princípios e características do documento", partes: ["Características dos", "Características do documento arquivístico", "Princípios e atributos", "Proveniência", "Ordem original", "Reversibilidade", "Os princípios juntos"] },
    { id: "conc_fundo", nome: "Fundo e série", partes: ["Fundo"] },
    { id: "conc_esp", nome: "Espécie, tipo, gênero e suporte", partes: ["Classificação: natureza", "Espécie e tipo", "Caracteres externos", "Natureza do assunto"] },
    { id: "conc_lei", nome: "Lei de Arquivos e base normativa", partes: ["Funções arquivísticas"] },
  ],
  arq_ciclo: [
    { id: "ciclo_idades", nome: "Três idades: corrente, intermediária e permanente", partes: ["Três idades"] },
    { id: "ciclo_valor", nome: "Valor primário e secundário", partes: ["Valor primário"] },
    { id: "ciclo_aval", nome: "Avaliação e instrumentos", partes: ["Avaliação e"] },
    { id: "ciclo_pass", nome: "Transferência, recolhimento e eliminação", partes: ["Transferência"] },
  ],
  arq_pres: [
    { id: "pres_conc", nome: "Preservação, conservação e restauração", partes: ["Preservação, conservação", "Conservação por suporte"] },
    { id: "pres_acond", nome: "Acondicionamento e rotinas de cuidado", partes: ["Acondicionamento", "Técnicas de", "Rotinas"] },
    { id: "pres_agentes", nome: "Agentes de deterioração e ambiente", partes: ["Agentes", "Faixas ambientais"] },
    { id: "pres_micro", nome: "Microfilmagem e reprodução", partes: ["Reprodução"] },
  ],
  arq_dig: [
    { id: "dig_conc", nome: "Documento digital e digitalização", partes: ["1 Conceitos", "2 Digitalização"] },
    { id: "dig_sigad", nome: "SIGAD e e-ARQ Brasil", partes: ["3 Sistemas", "O que ele faz", "Por que uma pasta", "Papel e digital", "Quem é quem", "Requisitos do SIGAD", "Como cai"] },
    { id: "dig_meta", nome: "Metadados e indexação", partes: ["4 Metadados"] },
    { id: "dig_aut", nome: "Autenticidade, integridade e versões", partes: ["5 Autenticidade", "6 Controle"] },
    { id: "dig_pres", nome: "Preservação digital", partes: [] },
  ],
  arq_info: [
    { id: "info_org", nome: "Organização, recuperação e difusão", partes: ["1 Organização", "2 Recuperação"] },
    { id: "info_acesso", nome: "Acesso à informação e controle de acesso", partes: ["3 Controle"] },
    { id: "info_sigilo", nome: "Graus de sigilo e prazos", partes: ["4 Proteção"] },
    { id: "info_pess", nome: "Dados e informações pessoais", partes: ["5 Compartilhamento"] },
  ],
  arq_desc: [
    { id: "desc_arr", nome: "Arranjo e instrumentos de pesquisa", partes: ["Arranjo", "Instrumentos"] },
    { id: "desc_nob", nome: "NOBRADE e descrição em níveis", partes: ["NOBRADE", "Descrição em vários"] },
  ],
};

/** Questões com rótulo genérico ("Gestão documental") ou que junta dois pontos: classificadas pela leitura do enunciado
 * em 29/12/2026 e 02/01/2027. Cada código é o começo do id da questão. */
const LIDAS: Record<string, string> = {
  desc_nob: "01681d74 321dd589 468ded55 4ed9064e 6bd61b17 de427184",
  gest_fases: "08329241 4b7f54f5 61676d2e 7dfb9ab8 e880a0bf f00a611f cf5d35c6 cc3e1e1f 1e93afd1 40a5f765 4ecede0b 01269336 60188ac8",
  gest_prot: "19b28737 1a60c5f0 455fbd6f 625c7c62 81ba83ca 8c54d56d b81110c9 c83bd473 e17f8eb1 ecb139d1 f8726c5f 7e63d88a 99e147f5 1277f016 2501db93 28ada832 2b0ee4e0 43670e37 44e49b8b 4564192b 46627d14 46bcf028 4d2205c6 5981322b 5ee6ce7d 6b63270b 6f8c449e 752f136a a128a3cf b52122ea b90d7a8e c737b006 d2583ee9 e20919b7 e8d8065a f6059427 f6d6cd4e",
  gest_clas: "0106dec2 0e30fdf3 1c5c94a6 1fae03d7 49b115ae 594228e7 7516cf14 7dee5415 9287e31c 9e89d387 a0b0d6e4 a76b2b52 a9bb8484 cfa34e18 f190756b 32acda21 af2724bb 7a0200a0 15312c76 1b38b093 80b413ba ee09a241 e164fe60",
  gest_met: "26b1ff0e 54679ddd 64cd9717 913b6b0f b539e156 c3c07788 cfa8849b f8c4f1d1 0722d399 09108917 0a886ab1 0be86bb5 0fe81c81 1d336022 261bd8b2 2a66bc34 306b6e49 3c699de8 4a728597 5fe5e880 6a6f993a 7fdd1eae 90916a9c 9a4a428f beaf8d8e c4b51009 dfa0d664 e93eb9ab 1e910e62 75f08b2e",
  gest_aval: "0117e245 0acf4a3b 21692952 53be180c 6b856f69 afdeb160 cec7f691 beefc247 0f4b64d0 d0dbf163 b4f3183e 6bbd08f1 c7903685 2696fc54 626a1af6 7622d58e 7c4b1c20 829ac7ad 9b2d2afb b0cdeda8 ba39bcb4 f222d4c3 1c22c0a7 f1a4b32b",
  gest_ttd: "3b93bb24 459fff82 623d2871 68a3dffb 9fd7dad9 a2a0621a b45ca7a6 b72d5812 596609c6 0993a461 5575975b 0c44d739 135a02de 1c82e8cc 21449c1f 342f0262 35fbb46f 3a9665d2 3bd51214 3c60df2c 7cf3d50b c33ea587 daa2c5bc df41c3d8 e0489021 e6c1cc0f ed2b47a0",
  conc_arq: "8331dc99",
  conc_princ: "049998f9 05b7a32b 0c3a745d 0fac3e50 15042f58 400875f1 422f4a14 4b313e87 4b4f5ed6 4b52831a 54b9d124 6502ae0b 6d1bbe38 70b3f1f7 8a3ea525 8bd6bf68 9b52feb8 9d82ae22 9eba54d2 bc30d827 d9b6ff0a d9c90bee",
  conc_fundo: "04b4e86f 19b70a47 3ec6a464 92980309 be39a082",
  conc_esp: "13b46478 168e7cdd 34c1e495 504c8f23 5bec86cf 5e59c229 65df0425 752f8eb1 aa35f452 acbb5145 b69e1487 c41b752f d6898bba fa9d788b",
  conc_lei: "0d692ab1 3705c0ad 68747da9 94e9b6eb 953d092b aea4f35b b5bb9628 ba9f09a1 d367d517 e98ba112 f37fa760 fa081bcd",
  ciclo_idades: "05f6de85 11fc1132 3f43bad8 49bcc439 67f9e665 70ed18d1 8bacb191 95ceb550 a950fc99 b37ba44e bb09cbc7 c076c23c e9e86fed f745b428 bafa1de2",
  ciclo_valor: "03864be4 165fc1cb 5bc1522f ae7997f4 51a3bf6c cb10145e d6159e7a e8453114",
  ciclo_aval: "450e7c36 69970ddf 8532fb9f e70fde34",
  ciclo_pass: "189c985d 19e3390b 4b6513b0 506e2da9 519b6742 5e8df525 7e73a1ba 88b30194 d3f9de4e db254c39 61c39ed6",
  pres_conc: "4bca31ea 5b4785da 656248d1 6dcaca77 a1e22bb1 bea7d22c dddad363 839608cc b9be5466",
  pres_acond: "05c30dec 2c76f702 d4ab8fd2 e283e343 f64a9014 8a137257 e44cb528",
  pres_agentes: "007ef9d0 1feebbd7 46a290f6 5cf6055f 5e439468 5f4cdbd1 7ec61dd2 ba4e21bd bbd8f191 e4193299 b15aa7d8 fb763022",
  pres_micro: "16491217 1d06bbcc 271f99a1 c9b8fd9c e0b77f07",
  dig_conc: "1929988a 44e26b14 a80d34be a8e4076f 3d17467c 0be7f9f4 247684f3 2a5611b5 9e3126e0 e750a1a7 6bb1fd3e",
  dig_sigad: "19b77b47 1d37b368 1fcf6740 56fd4eaa b3d22759 ea6f6f8d fbc0a92e 0c326f29 17c67242 64ac7010 d8d0da23 05ff4892 52ce0245 b501ea87 eebdaa2f 413e2605 aaf69c40 afcc9679",
  dig_meta: "61d4cfa4 64d4ddc4 8a6ea292 d5bf9b16 d0de3fae",
  dig_aut: "2cc11e84 53209b56 64b42f26 7d4c16e8 93263cc7 cd06e7ca cec4773c d8c99e30 14c084c2 31183ba0 377a2298 7940c01f bf0ac6a4 ca90195b 0b839e5a 2e6a1084 45de3ca9",
  dig_pres: "0b177b45 7ed78a85 adf2ff3e bf8e0ea5 dc26271d f60469c6 13db33ba 6c30049e 6f8785a0 70ad3cd0 7ab140a0 890fc64e 9c91f57d 99136514 c5e646d2 d54171da e63d7b66",
  info_org: "8db23546 fe6908c4 550dd9df",
  info_acesso: "54ff0ab7 5fcd6d91 677b0869 7ace092f 81c2db6e 8d0b013e a4eecbe8 a653f73f bba13a05 ccb71d8f d99d2e56 2c567d1f ccaff453 1dc44c88 c6e6ad03",
  info_sigilo: "02d73d72 0dd062a8 27e43b8b 4d891a31 5512e388 599dd539 7887a483 8c4a30e2 a661ac2f c0e8ea33 d3ce3768 f7c716a6 8a69c22a 5f271873 e3b20371",
  info_pess: "088d6ed7 57c9bc0b 606d1cdb e9c5034e f108e98e f95164cc 0a71bfd2 8456950d",
};
const POR_ID = new Map(Object.entries(LIDAS).flatMap(([sub, ids]) => ids.split(" ").map((id) => [id, sub] as const)));

/** A leitura individual prevalece sobre um rótulo que abrange vários pontos. */
export function arqReadTopic(questionId: string): ArqTopic | undefined {
  const point = POR_ID.get(questionId.slice(0, 8));
  if (!point) return undefined;
  return (Object.keys(ARQ_SUBTEMAS) as ArqTopic[]).find(key => ARQ_SUBTEMAS[key].some(p => p.id === point));
}

/** Nome do tema da questão → ponto do assunto. Vale a primeira regra que combinar. */
const REGRAS: Record<ArqTopic, [RegExp, string][]> = {
  arq_gest: [[/^classifica|plano de classifica/, "gest_clas"], [/protocolo|tramita|juntada/, "gest_prot"], [/metodo|arquivamento/, "gest_met"], [/temporalidade/, "gest_ttd"], [/avalia|destina/, "gest_aval"], [/classifica/, "gest_clas"], [/gestao|\bsiga\b/, "gest_fases"]],
  arq_conc: [[/8\.159|\blei\b/, "conc_lei"], [/fundo|serie/, "conc_fundo"], [/especie|genero|suporte|tipo/, "conc_esp"], [/principio|proveniencia|organicidade|caracteristica|pertinencia/, "conc_princ"], [/funcoes|acervo|tradicoes|conceito|arquiv/, "conc_arq"]],
  arq_ciclo: [[/valor/, "ciclo_valor"], [/transferencia|recolhimento|guarda permanente/, "ciclo_pass"], [/avalia/, "ciclo_aval"], [/idade|ciclo|corrente|fase/, "ciclo_idades"]],
  arq_pres: [[/microfilm/, "pres_micro"], [/acondiciona|higieniza/, "pres_acond"], [/deteriora|degrada|temperatura|umidade/, "pres_agentes"], [/preserva|conserva|restaura/, "pres_conc"]],
  arq_dig: [[/preservacao digital|oais|emulacao/, "dig_pres"], [/digitaliza/, "dig_conc"], [/metadado|indexa/, "dig_meta"], [/sigad|informatiz|e-arq/, "dig_sigad"], [/autentic|integridade|versoes/, "dig_aut"], [/digita/, "dig_conc"]],
  arq_info: [[/dados pessoais|privacidade/, "info_pess"], [/sigilo/, "info_sigilo"], [/acesso/, "info_acesso"], [/gestao|recupera|difusao/, "info_org"]],
  arq_desc: [[/instrumento|arranjo/, "desc_arr"], [/nobrade|descri/, "desc_nob"]],
};
const fold = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^\s*(?:\d+\s*·\s*)?(?:arquivologia:\s*)?/, "");

/** Ponto do assunto que a questão cobra; undefined quando nem a leitura nem o nome dizem. */
export function arqSubtema(topicId: string, questionId: string, label: string): Subtema | undefined {
  if (!isArqTopic(topicId)) return undefined;
  const pontos = ARQ_SUBTEMAS[topicId];
  const lida = POR_ID.get(questionId.slice(0, 8));
  const nome = fold(label);
  return pontos.find((p) => p.id === lida) ?? pontos.find((p) => p.id === REGRAS[topicId].find(([regra]) => regra.test(nome))?.[1]);
}
