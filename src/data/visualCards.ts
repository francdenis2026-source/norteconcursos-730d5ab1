import { ARQUIVOLOGIA_CARDS } from "./visualArquivologia";
import { FUNCOES_SE } from "./visualFuncoesSe";
/**
 * Acervo visual (flashcards em imagem, dicas, mnemônicos, esquemas…).
 * Cada peça aponta para uma área e, se houver, um assunto do Estudo PC-AC
 * (chaves de ESTUDO_PCAC_INDEX), para abrir o conteúdo e as questões ligadas.
 *
 * Para publicar uma peça: salve a imagem em public/media/visuais/<area>/ e
 * acrescente um item abaixo. Flashcards podem ter frente e verso.
 *
 * Padrão editorial Norte Concursos para materiais enviados: produzir caderno,
 * resumo visual ilustrado, mapa mental e ficha de memorização; sem retratos
 * ou fotos de pessoas. Revisar fórmulas, conceitos e português antes de publicar.
 * Todas as novas peças visuais devem exibir a marca oficial Norte Concursos e
 * a assinatura discreta “Desenvolvido por Franc D’nis · Feijó, Acre”.
 * Validar area/topic contra ESTUDO_PCAC_INDEX e preservar as peças existentes.
 */
export type VisualKind = "caderno" | "ficha" | "resumo" | "flashcard" | "dica" | "mnemonico" | "esquema" | "comparativo" | "linha" | "postit" | "interativo" | "fluxograma" | "tabela" | "checklist" | "exemplo" | "lei" | "historia";

/** Bloco de peça de texto (post-it, resumo interativo, tabela, checklist…). */
export interface VisualBlock {
  h?: string;
  p?: string;
  items?: string[];
  alert?: string;
  steps?: string[];
  qa?: { q: string; a: string }[];
  table?: { head: string[]; rows: string[][] };
  check?: string[];
  /** Rede didática: nós em sequência e vínculos documentados entre nós adjacentes. */
  network?: {
    nodes: { name: string; type: string }[];
    links: { relation: string; source: string }[];
    note: string;
  };
}

export interface VisualCard {
  id: string;
  kind: VisualKind;
  title: string;
  /** Chave da área (ex.: "port", "penal"). */
  area: string;
  /** Id do assunto em ESTUDO_PCAC_INDEX (ex.: "port_crase"). */
  topic?: string;
  /** Imagem principal (frente). Peças de texto usam `body` e não têm imagem. */
  image?: string;
  /** A arte já contém a marca da plataforma e o crédito de geração. */
  signedImage?: boolean;
  /** Conteúdo de texto interativo, quando a peça não é imagem. */
  body?: VisualBlock[];
  /** Ordem de estudo dentro do pacote do assunto (1 = começar por aqui). */
  order?: number;
  /** Verso do flashcard, se existir. */
  back?: string;
  /** Descrição da imagem para leitores de tela. */
  alt: string;
  /** Legenda curta mostrada no visualizador. */
  caption?: string;
  /** Subassunto dentro do assunto (ex.: "Art. 5º: temas que mais caem"); separa os pacotes de estudo. */
  sub?: string;
  /** Identifica a IA usada na produção da peça. */
  generatedWith?: "claude" | "gpt";
}

export const VISUAL_CARDS: VisualCard[] = [
  ...FUNCOES_SE,
  {
    id: "nc-mnemonico-const-fundamentos-republica",
    kind: "mnemonico",
    title: "Fundamentos da República (art. 1º)",
    area: "const",
    topic: "const_pf",
    sub: "Art. 1º — Quem somos",
    image: "/media/visuais/const/fundamentos-republica.webp",
    alt: "Frase para memorizar: “SOu CIdadão e DIgo: VAle ser PLUral!”. Fundamentos do art. 1º da CF/88: I, soberania; II, cidadania; III, dignidade da pessoa humana; IV, valores sociais do trabalho e da livre iniciativa; V, pluralismo político. Na prova: cidadania é fundamento (art. 1º); garantir o desenvolvimento nacional é objetivo (art. 3º).",
    caption: "Fundamento diz o que sustenta a República. Se a alternativa começa com verbo, como “garantir” ou “erradicar”, ela traz um objetivo do art. 3º.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-const-objetivos-fundamentais",
    kind: "mnemonico",
    title: "Objetivos fundamentais (art. 3º)",
    area: "const",
    topic: "const_pf",
    sub: "Art. 3º — O que queremos alcançar (objetivos)",
    image: "/media/visuais/const/objetivos-fundamentais.webp",
    alt: "Frase para memorizar: “CONstrua, GAranta, ERradique e PROmova!”. Objetivos do art. 3º da CF/88: I, construir uma sociedade livre, justa e solidária; II, garantir o desenvolvimento nacional; III, erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; IV, promover o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.",
    caption: "São 4 incisos e 5 verbos: o inciso III reúne erradicar e reduzir. A pobreza é erradicada; as desigualdades são reduzidas.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-const-relacoes-internacionais",
    kind: "mnemonico",
    title: "Princípios das relações internacionais (art. 4º)",
    area: "const",
    topic: "const_pf",
    sub: "Art. 4º — O Brasil no mundo",
    image: "/media/visuais/const/relacoes-internacionais.webp",
    alt: "Frase para memorizar: “Ivo Pediu Água. Ninguém Ignorou. Dona Sara Repartiu Café Comigo.”. Princípios do art. 4º da CF/88: I, independência nacional; II, prevalência dos direitos humanos; III, autodeterminação dos povos; IV, não intervenção; V, igualdade entre os Estados; VI, defesa da paz; VII, solução pacífica dos conflitos; VIII, repúdio ao terrorismo e ao racismo; IX, cooperação entre os povos para o progresso da humanidade; X, concessão de asilo político. Parágrafo único: integração econômica, política, social e cultural dos povos da América Latina.",
    caption: "As iniciais seguem a ordem dos dez incisos. Na prova, separe “independência nacional” (art. 4º) de “soberania” (art. 1º).",
    generatedWith: "gpt",
  },
  {
    id: "nc-mapa-const-remedios-qual-cabe",
    kind: "esquema",
    title: "Mapa dos remédios constitucionais: qual cabe?",
    area: "const",
    topic: "const_dir",
    sub: "Remédios constitucionais: o que cada um faz",
    image: "/media/visuais/const/remedios-qual-cabe.webp",
    alt: "Plantão em uma delegacia de Rio Branco, com cinco pessoas e cinco pedidos. Habeas corpus: “Querem me prender sem motivo!”; liberdade de locomoção sob ameaça ou coação ilegal. Habeas data: “Meu nome está errado no cadastro público.”; consultar ou corrigir dados próprios. Mandado de segurança: “Negaram meu direito, mas tenho os documentos.”; direito líquido e certo, sem caber habeas corpus ou habeas data. Mandado de injunção: “Sem a norma, não consigo exercer meu direito.”; falta de norma que inviabiliza direito constitucional. Ação popular: “Quero anular o ato que prejudica a praça.”; cidadão contra ato lesivo ao patrimônio público.",
    caption: "Pergunte primeiro o que está em risco. A ação popular também protege a moralidade administrativa, o meio ambiente e o patrimônio histórico e cultural (art. 5º, LXXIII).",
    generatedWith: "gpt",
  },
  {
    id: "nc-resumo-const-remedios-pista-exemplo",
    kind: "resumo",
    title: "Remédios constitucionais: pista, exemplo e resposta",
    area: "const",
    topic: "const_dir",
    sub: "Remédios constitucionais: o que cada um faz",
    image: "/media/visuais/const/remedios-pista-exemplo.webp",
    alt: "Plantão em Rio Branco: pista, exemplo e resposta para cada remédio do art. 5º. Liberdade de locomoção: João sofre ameaça de prisão ilegal; cabe habeas corpus. Dados pessoais: Ana quer corrigir seu nome em cadastro público; cabe habeas data. Direito líquido e certo: Bia tem prova documental de direito violado por autoridade; cabe mandado de segurança, se não couber habeas corpus ou habeas data. Falta de norma: sem norma regulamentadora, Rui não consegue exercer direito constitucional; cabe mandado de injunção. Patrimônio público: cidadã quer anular ato que danifica uma praça pública; cabe ação popular. Pergunte primeiro: o que está em risco?",
    caption: "Cubra a linha da resposta e tente descobrir o remédio só pela pista e pelo exemplo.",
    generatedWith: "gpt",
  },
  {
    // Sem assunto: o Poder Judiciário não está no programa de Constitucional do Investigador (Anexo III).
    id: "nc-mnemonico-const-quantos-ministros",
    kind: "mnemonico",
    title: "Quantos ministros? STF, STJ, TST, TSE e STM",
    area: "const",
    image: "/media/visuais/const/quantos-ministros.webp",
    alt: "Número de ministros dos tribunais na Constituição Federal. STF, “Somos um Time de Futebol”: 11 (art. 101). STJ, “São Três times de Jogadores”: 3 vezes 11, 33 no mínimo (art. 104). TST, “Trinta Sem Três”: 27 (art. 111-A). TSE, “Temos Sete Estrelas”: 7 no mínimo (art. 119). STM, “Somos Trinta pela Metade”: 15 (art. 123). Na prova: só STJ e TSE têm número mínimo; nos outros três, a Constituição fixa o número.",
    caption: "Conhecimento extra: a composição dos tribunais não está no programa de Direito Constitucional do edital de Investigador da PC-AC. Estude depois dos assuntos cobrados.",
  },
  {
    id: "nc-mnemonico-const-clausulas-petreas",
    kind: "mnemonico",
    title: "FVSD — Cláusulas pétreas",
    area: "const",
    topic: "const_pf",
    sub: "Cláusulas pétreas",
    image: "/media/visuais/const/clausulas-petreas-fvsd.webp",
    alt: "Quatro pedras com as letras F, V, S e D. O art. 60, § 4º, da CF/88 impede a deliberação de proposta de emenda tendente a abolir a forma federativa de Estado, o voto direto, secreto, universal e periódico, a separação dos Poderes e os direitos e garantias individuais.",
    caption: "Leia as quatro pedras na ordem dos incisos do art. 60, § 4º. No voto, lembre-se de direto, secreto, universal e periódico. A obrigatoriedade não aparece nessa lista.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-const-limpe-socidivaplu",
    kind: "mnemonico",
    title: "LIMPE, SO-CI-DI-VA-PLU e SO-DI-VA",
    area: "const",
    topic: "const_adm",
    sub: "Princípios do art. 37 e fundamentos do art. 1º",
    image: "/media/visuais/const/tres-mnemonicos-prova.webp",
    alt: "Três mnemônicos para a prova. SO-DI-VA, associação de memória: soberania, fundamento da República; disciplinar, apura infrações funcionais; vinculado, requisitos cumpridos, concessão devida. Soberania não é poder administrativo e vinculado é classificação do ato. LIMPE, princípios da Administração Pública, art. 37: legalidade, impessoalidade, moralidade, publicidade e eficiência. SO-CI-DI-VA-PLU, fundamentos da República, art. 1º: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político.",
    caption: "Priorize LIMPE (art. 37) e SO-CI-DI-VA-PLU (art. 1º). Cuidado: no art. 1º, DI é dignidade e VA é valores sociais; no SO-DI-VA, são disciplinar e vinculado.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-const-ricci-p",
    kind: "mnemonico",
    title: "RICCI + P — Perda ou suspensão de direitos políticos",
    area: "const",
    topic: "const_dp",
    sub: "Perda ou suspensão de direitos políticos",
    image: "/media/visuais/const/direitos-politicos-ricci-p.webp",
    alt: "Urna eletrônica ao lado de RICCI + P. O art. 15 da CF/88 veda a cassação. R: recusa de cumprir obrigação a todos imposta ou prestação alternativa, nos termos do art. 5º, VIII. I: improbidade administrativa, nos termos do art. 37, § 4º. C: cancelamento da naturalização por sentença transitada em julgado. C: condenação criminal transitada em julgado, enquanto durarem seus efeitos. I: incapacidade civil absoluta. P: prisão provisória durante o recolhimento.",
    caption: "O P dourado lembra a prisão provisória durante o recolhimento, hipótese do art. 15, III-A, incluída pela EC 142/2026. Ela é posterior ao edital da PC-AC e não cai nesta prova. O macete reúne os casos de perda ou suspensão, sem confundi-los com cassação.",
    generatedWith: "gpt",
  },
  {
    // Aferição da idade: Lei 9.504/1997, art. 11, § 2º, com a redação da Lei 15.230/2025 (Planalto, conferido em 26/12/2026).
    id: "nc-mnemonico-const-idade-minima",
    kind: "mnemonico",
    title: "Telefone da elegibilidade: 35-30-21-18",
    area: "const",
    topic: "const_dp",
    sub: "Condições de elegibilidade (art. 14, §3º)",
    image: "/media/visuais/const/idade-minima-cargos.webp",
    alt: "Idade mínima para cargos eletivos, art. 14, § 3º, VI, da CF/88, no “telefone da elegibilidade” 35-30-21-18. 35 anos: Presidente e Vice-Presidente da República e Senador. 30 anos: Governador e Vice-Governador de Estado ou do Distrito Federal. 21 anos: Deputado Federal, Estadual ou Distrital, Prefeito, Vice-Prefeito e juiz de paz. 18 anos: Vereador. Na prova: idade na posse; para vereador, 18 anos até 15 de agosto do ano da eleição.",
    caption: "Quando a idade é conferida (Lei 9.504/1997, art. 11, § 2º): no Executivo, na data da posse; para deputado e senador, na posse presumida, até 90 dias após a eleição da Mesa Diretora; para vereador, no prazo final do registro.",
    generatedWith: "gpt",
  },
  {
    id: "nc-historia-const-ricci-p-casos",
    kind: "historia",
    title: "Direitos políticos em seis casos: RICCI + P",
    area: "const",
    topic: "const_dp",
    sub: "Perda ou suspensão de direitos políticos",
    image: "/media/visuais/const/direitos-politicos-casos.webp",
    alt: "Seis casos do art. 15 da CF/88, que veda a cassação de direitos políticos. R, recusa: João invoca crença religiosa para recusar obrigação legal e também rejeita a prestação alternativa prevista em lei; suspensão, conforme art. 5º, VIII. I, improbidade: um prefeito desvia recursos públicos e a sentença definitiva aplica suspensão dos direitos políticos; exige trânsito em julgado. C, cancelamento: a Justiça cancela, por sentença definitiva, a naturalização obtida com documentos falsos. C, condenação criminal: os direitos políticos ficam suspensos enquanto durarem os efeitos da condenação definitiva. I, incapacidade civil absoluta: uma criança de 10 anos é absolutamente incapaz e ainda não tem idade para votar; deficiência não retira direitos políticos. P, prisão provisória: um eleitor está preso provisoriamente, durante o recolhimento; EC 142/2026.",
    caption: "Para a prova da PC-AC, use RICCI. O P (prisão provisória) veio com a EC 142/2026, posterior ao edital, e não será cobrado.",
    generatedWith: "gpt",
  },
  {
    id: "nc-resumo-const-pedra-exemplos",
    kind: "resumo",
    title: "PEDRA com exemplos: a Constituição de 1988",
    area: "const",
    topic: "const_pf",
    sub: "Classificação da Constituição de 1988",
    image: "/media/visuais/const/pedra-exemplos.webp",
    alt: "Constituição de 1988, formal e macete PEDRA, com exemplos. Formal: normas inseridas no texto constitucional. Promulgada: elaborada por representantes eleitos; exemplo, Assembleia Constituinte. Escrita: organizada em texto escrito; exemplo, direitos no art. 5º. Dogmática: ideias fundamentais sistematizadas pelo constituinte; exemplo, separação dos Poderes. Rígida: alteração por procedimento mais difícil que o da lei comum; exemplo, emenda exige três quintos em dois turnos em cada Casa. Analítica: trata de muitos temas com detalhes; exemplo, saúde, educação e tributos.",
    caption: "Cubra os nomes e descubra a classificação pelo exemplo. A Assembleia Nacional Constituinte trabalhou em 1987 e 1988; a Constituição foi promulgada em 5 de outubro de 1988.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-const-formal-de-pedra",
    kind: "mnemonico",
    title: "FORMAL de PEDRA — Constituição Federal de 1988",
    area: "const",
    topic: "const_pf",
    sub: "Classificação da Constituição de 1988",
    image: "/media/visuais/const/formal-de-pedra.webp",
    alt: "Uma pedra com as letras PEDRA gravadas em dourado. A CF/88 é formal pelo critério de inclusão no texto constitucional. P: promulgada; E: escrita; D: dogmática; R: rígida; A: analítica.",
    caption: "A pedra lembra a rigidez. Na prova, associe cada letra ao critério pedido: origem, forma, elaboração, estabilidade e extensão.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-dadm-comfifomob",
    kind: "mnemonico",
    title: "COMFIFOMOB: os cinco elementos em uma licença para feira",
    area: "dadm",
    topic: "dadm_atos",
    sub: "Elementos do ato administrativo",
    image: "/media/visuais/dadm/atos-comfifomob-feira.webp",
    alt: "Elementos do ato administrativo, COMFIFOMOB, no caso de uma licença para feira. Competência, quem pode agir: servidor com atribuição legal. Finalidade, para quê: atender ao interesse público. Forma, como: licença formalizada por escrito, conforme a norma. Motivo, por quê: requisitos legais e fatos que justificam a licença. Objeto, o quê: autorizar a realização da feira. Na prova, Lei 4.717/1965, art. 2º: incompetência, vício de forma, ilegalidade do objeto, inexistência dos motivos e desvio de finalidade.",
    caption: "Na arte, “autorizar” quer dizer permitir a feira. Na prova, não confunda: licença é ato vinculado; autorização é ato discricionário.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-dadm-pati",
    kind: "mnemonico",
    title: "PATI: os atributos do ato administrativo",
    area: "dadm",
    topic: "dadm_atos",
    sub: "Atributos do ato administrativo",
    image: "/media/visuais/dadm/atos-atributos-pati.webp",
    alt: "Atributos dos atos administrativos, PATI. Presunção de legitimidade e veracidade: o ato presume-se legítimo e os fatos declarados, verdadeiros, até prova em contrário; exemplo, multa de trânsito lavrada pelo agente. Autoexecutoriedade: execução direta pela Administração, quando autorizada por lei ou em situação urgente; exemplo, remoção de veículo que obstrui a via, nos termos legais. Tipicidade: o ato deve corresponder a um tipo previsto em lei; exemplo, licença para construir prevista na legislação. Imperatividade: pode impor obrigações independentemente da concordância do particular; exemplo, ordem sanitária de interdição de estabelecimento. Na prova: nem todo ato possui todos os atributos; a presunção é relativa; multa não é cobrança forçada direta.",
    caption: "A Administração aplica a multa sozinha, mas, se a pessoa não pagar, a cobrança forçada depende da Justiça: falta autoexecutoriedade.",
    generatedWith: "gpt",
  },
  {
    id: "nc-historia-dadm-pati-fiscaliza",
    kind: "historia",
    title: "Pati fiscaliza a cidade: os atributos em uma história",
    area: "dadm",
    topic: "dadm_atos",
    sub: "Atributos do ato administrativo",
    image: "/media/visuais/dadm/pati-fiscaliza-cidade.webp",
    alt: "História visual em quatro cenas com a fiscal Pati. Presunção: ela preenche um auto ao lado de um carro; o ato presume-se legítimo até prova em contrário. Autoexecutoriedade: ela acompanha o guincho; execução direta nas hipóteses legais ou urgentes. Tipicidade: ela confere a planta e o documento de uma obra; tipo de ato previsto em lei. Imperatividade: ela fixa um aviso em um estabelecimento; obriga o particular independentemente de concordância. Macete: Pati presume, executa, identifica o tipo e impõe. Nem todo ato tem todos os atributos.",
    caption: "Feche os olhos e refaça o dia da Pati, na ordem: o carro, o guincho, a obra e o aviso na porta. Cada cena lembra um atributo.",
    generatedWith: "gpt",
  },
  {
    id: "nc-comparativo-dadm-pati-tres-atos",
    kind: "comparativo",
    title: "Licença, multa e interdição: quais atributos cada ato tem?",
    area: "dadm",
    topic: "dadm_atos",
    sub: "Atributos do ato administrativo",
    image: "/media/visuais/dadm/pati-tres-atos.webp",
    alt: "Por que nem todo ato tem todos os atributos? Licença para construir: tem presunção de legitimidade e tipicidade; não tem autoexecutoriedade, por não haver execução material, nem imperatividade, porque não obriga a construir. Multa de trânsito: tem presunção, tipicidade e imperatividade, porque impõe pagamento; não tem autoexecutoriedade, pois não há cobrança forçada direta. Interdição sanitária: tem presunção, tipicidade, imperatividade, porque impõe fechamento, e autoexecutoriedade, se houver base legal ou urgência. Cada atributo depende da natureza do ato e das condições legais.",
    caption: "Compare as linhas: a presunção aparece nos três, porque existe em todo ato administrativo. O que mais muda é a autoexecutoriedade e a imperatividade.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-dadm-limpe-exemplos",
    kind: "mnemonico",
    title: "LIMPE com exemplos: um caso para cada princípio",
    area: "dadm",
    topic: "dadm_princ",
    sub: "Princípios expressos do art. 37",
    image: "/media/visuais/dadm/limpe-exemplos.webp",
    alt: "LIMPE, princípios da Administração Pública, art. 37 da Constituição Federal. Legalidade: agir conforme a lei; exemplo, prefeitura só cobra taxa prevista em lei. Impessoalidade: sem favoritismo; exemplo, atender a fila sem privilegiar amigos. Moralidade: honestidade e boa-fé; exemplo, servidor recusa presente de fornecedor. Publicidade: dar transparência aos atos; exemplo, publicar edital de concurso no diário oficial. Eficiência: buscar bons resultados; exemplo, organizar o atendimento para reduzir a espera. Macete: LIMPE a gestão pública. Publicidade respeita o sigilo legal.",
    caption: "Cubra os nomes e descubra o princípio pelo exemplo: a taxa, a fila, o presente recusado, o edital publicado e o atendimento organizado.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-dadm-improbidade-paris",
    kind: "mnemonico",
    title: "PARIS: consequências da improbidade administrativa",
    area: "dadm",
    topic: "dadm_imp",
    sub: "Sanções e medidas (arts. 12 e 16)",
    image: "/media/visuais/dadm/improbidade-torre-paris.webp",
    alt: "Improbidade administrativa, macete PARIS: Torre Eiffel com uma letra em cada andar. P: perda da função pública; exemplo, perda do cargo, quando aplicada. A: ação penal cabível; pode haver processo penal independente. R: ressarcimento; reparar dano efetivo ao erário. I: indisponibilidade de bens; medida cautelar com requisitos legais. S: suspensão dos direitos políticos; temporária, nas hipóteses legais. PARIS é um lembrete, não uma lista de sanções. Lei 8.429/1992, arts. 12 e 16.",
    caption: "Desça a torre: Perda, Ação penal, Ressarcimento, Indisponibilidade e Suspensão. O art. 12 prevê também multa civil, proibição de contratar e perda dos bens. No art. 11 (princípios), não há perda da função nem suspensão dos direitos políticos.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-port-poco-sapo",
    kind: "mnemonico",
    title: "POCO SAPO: orações subordinadas substantivas",
    area: "port",
    topic: "port_sint",
    sub: "Orações subordinadas substantivas",
    image: "/media/visuais/port/poco-sapo-isso.webp",
    alt: "Orações subordinadas substantivas, macete POCO SAPO, com o teste do ISSO em destaque. Espero que você passe: espero isso. Tenho certeza de que você passará: tenho certeza disso. Duvido de que ele passe: duvido disso. Mantenha a preposição quando necessária. Predicativa: Meu desejo é que você passe. Objetiva direta: Espero que você passe. Completiva nominal: Tenho certeza de que você passará. Subjetiva: É necessário que você estude. Apositiva: Só peço uma coisa: que você estude. Objetiva indireta: Duvido de que ele passe.",
    caption: "Função de cada uma: predicativo, objeto direto, complemento nominal, sujeito, aposto e objeto indireto. Com “disso”, veja quem pede a preposição: o verbo (duvido, objetiva indireta) ou o nome (certeza, completiva nominal).",
    generatedWith: "gpt",
  },
  {
    // Sem assunto: nacionalidade não está nomeada no programa de Investigador.
    id: "nc-mnemonico-const-brasileiro-nato",
    kind: "mnemonico",
    title: "MP3.COM: cargos privativos de brasileiro nato",
    area: "const",
    sub: "Nacionalidade (art. 12, § 3º)",
    image: "/media/visuais/const/cargos-brasileiro-nato.webp",
    alt: "Cargos privativos de brasileiro nato, art. 12, § 3º, da Constituição Federal, macete MP3.COM. M: Ministro do STF. P3: Presidente e Vice-Presidente da República, Presidente da Câmara dos Deputados e Presidente do Senado Federal. C: carreira diplomática. O: oficial das Forças Armadas. M: Ministro de Estado da Defesa. P3 lembra as três presidências; inclua o vice.",
    caption: "Conhecimento extra: o edital de Investigador da PC-AC não cita nacionalidade pelo nome. Pegadinha: deputado e senador podem ser naturalizados; só a presidência de cada Casa exige nato.",
    generatedWith: "gpt",
  },
  {
    // Sem assunto: a repartição de competências não está nomeada no programa de Investigador.
    id: "nc-mnemonico-const-capacete-pm",
    kind: "mnemonico",
    title: "CAPACETE DE PM: competência legislativa privativa da União",
    area: "const",
    sub: "Competências da União (art. 22)",
    image: "/media/visuais/const/capacete-de-pm.webp",
    alt: "Competências legislativas da União, art. 22 da Constituição Federal, macete CAPACETE DE PM. C: civil, contratos. A: agrário, arrendamento rural. P: penal, crimes. A: aeronáutico, aviação. C: comercial, sociedades empresárias. E: eleitoral, eleições. T: trabalho, jornada. E: espacial, atividades espaciais. D: desapropriação, utilidade pública. E: energia, geração e distribuição. P: processual, recursos judiciais. M: marítimo, navegação marítima. Competência privativa: lei complementar pode autorizar os estados a legislar sobre questões específicas (art. 22, parágrafo único). O macete reúne matérias, não toda a lista do art. 22.",
    caption: "Conhecimento extra: o edital de Investigador da PC-AC não cita este assunto pelo nome. Pegadinha: direito econômico e desporto não entram aqui; são competência concorrente (art. 24, I e IX).",
    generatedWith: "gpt",
  },
  {
    id: "nc-mnemonico-adm-ppa-ldo-loa",
    kind: "mnemonico",
    title: "PPA, LDO e LOA: planeja, prioriza, orça",
    area: "adm",
    topic: "adm_plan",
    sub: "Leis orçamentárias (CF, art. 165)",
    image: "/media/visuais/adm/ppa-ldo-loa.webp",
    alt: "Leis orçamentárias, art. 165 da Constituição Federal. PPA, Plano Plurianual: planeja diretrizes, objetivos e metas para quatro anos na esfera federal; exemplo, planejar a expansão de escolas. LDO, Lei de Diretrizes Orçamentárias: define metas e prioridades e orienta a LOA; exemplo, priorizar a construção de uma escola no próximo ano. LOA, Lei Orçamentária Anual: estima receitas e fixa despesas do ano; exemplo, prever recursos para a obra na despesa anual. Macete: PPA planeja, LDO prioriza, LOA orça.",
    caption: "Conhecimento extra: Administração não está no programa de Investigador da PC-AC. Pegadinha: as três leis são de iniciativa do Poder Executivo; metas e prioridades são da LDO, não da LOA.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mapa-dadm-orgaos-posicao",
    kind: "esquema",
    title: "Órgãos públicos: posição na estrutura",
    area: "dadm",
    topic: "dadm_org",
    sub: "Classificação dos órgãos públicos",
    image: "/media/visuais/dadm/orgaos-posicao.webp",
    alt: "Mapa mental dos órgãos públicos quanto à posição na estrutura. Independentes: cúpula constitucional, sem subordinação hierárquica; exemplo, Presidência da República. Autônomos: direção superior com autonomia administrativa, nos limites legais; exemplo, Ministério da Saúde. Superiores: coordenam uma área e se subordinam a órgão mais elevado; exemplo, departamento. Subalternos: predominam tarefas de execução e rotina; exemplo, seção de protocolo. Classificação doutrinária de Hely Lopes Meirelles; a posição depende da estrutura concreta.",
    caption: "Cuidado com o nome: órgão superior tem poder de decisão, mas não tem autonomia. Acima dele estão os autônomos e os independentes.",
    generatedWith: "gpt",
  },
  {
    id: "nc-mapa-dadm-orgaos-estrutura-atuacao",
    kind: "esquema",
    title: "Órgãos públicos: estrutura e atuação",
    area: "dadm",
    topic: "dadm_org",
    sub: "Classificação dos órgãos públicos",
    image: "/media/visuais/dadm/orgaos-estrutura-atuacao.webp",
    alt: "Mapa mental dos órgãos públicos. Estrutura: simples, um centro de competência, como seção sem subdivisões; composto, contém subórgãos, como secretaria com departamentos. Atuação: singular, uma autoridade; colegiado, decisão coletiva. Complexo: a terminologia varia; Hely distingue fusão de elementos e composição. Órgão não tem personalidade jurídica própria.",
    caption: "Órgão simples pode ter vários agentes: o que conta é não se dividir em outros órgãos. Para a prova, priorize simples × composto e singular × colegiado.",
    generatedWith: "gpt",
  },
  {
    id: "nc-comparativo-dadm-desconcentracao-descentralizacao",
    kind: "comparativo",
    title: "Desconcentração × descentralização: CON e CEN",
    area: "dadm",
    topic: "dadm_org",
    sub: "Desconcentração e descentralização",
    image: "/media/visuais/dadm/desconcentracao-descentralizacao.webp",
    alt: "Desconcentração e descentralização. Desconcentração, uma pessoa jurídica: a prefeitura se divide em secretaria, departamento e setor. Distribui competências entre órgãos da mesma pessoa jurídica; órgãos não têm personalidade jurídica própria; pode haver hierarquia entre órgãos. Exemplo: Município organiza a Secretaria de Saúde e seus setores. Macete: CON, continua na mesma pessoa jurídica. Descentralização: do Município para a autarquia há vinculação. A atividade é atribuída a outra pessoa jurídica; a entidade tem personalidade jurídica própria; na administração indireta há vinculação e controle finalístico, sem hierarquia entre as pessoas. Exemplo: Município cria autarquia por lei para gerir serviço público. Macete: CEN, centro separado de personalidade jurídica. Na prova: descentralização envolve pelo menos duas pessoas jurídicas e também pode ocorrer por delegação a particulares.",
    caption: "Pergunte: surgiu ou entrou outra pessoa? Se não, é desconcentração (órgão). Se sim, é descentralização. A permissão de serviço também pode ser dada a pessoa física (Lei 8.987/1995, art. 2º, IV).",
    generatedWith: "gpt",
  },
  {
    // Sem assunto: licitações não estão no programa de Investigador (só no de Delegado).
    id: "nc-mnemonico-dadm-modalidades-licitacao",
    kind: "mnemonico",
    title: "P-C-C-L-D: as cinco modalidades de licitação",
    area: "dadm",
    sub: "Licitações (Lei 14.133/2021)",
    image: "/media/visuais/dadm/modalidades-licitacao.webp",
    alt: "Modalidades de licitação, Lei 14.133/2021, art. 28. Mnemônico P-C-C-L-D: Paulo Comprou Cadeiras, Livros e Discos. Pregão: bens e serviços comuns; exemplo, papel para impressora. Concorrência: bens e serviços especiais e obras e serviços de engenharia, comuns ou especiais; exemplo, construção de ponte. Concurso: trabalho técnico, científico ou artístico; exemplo, projeto artístico premiado. Leilão: alienação de bens imóveis ou móveis inservíveis ou legalmente apreendidos; exemplo, venda de veículos inservíveis. Diálogo competitivo: diálogo com licitantes pré-selecionados para desenvolver soluções; exemplo, solução tecnológica complexa, nas hipóteses legais. Na prova: convite e tomada de preços não integram o art. 28.",
    caption: "Fora do programa de Investigador da PC-AC: licitações estão no de Delegado. Use como estudo extra, depois dos assuntos do seu edital.",
    generatedWith: "gpt",
  },
  {
    id: "nc-comparativo-dadm-vinculado-discricionario",
    kind: "comparativo",
    title: "Ato vinculado × discricionário, elemento por elemento",
    area: "dadm",
    topic: "dadm_atos",
    sub: "Vinculado e discricionário",
    image: "/media/visuais/dadm/atos-vinculado-discricionario.webp",
    alt: "COMFIFOMOB, vinculado e discricionário. Vinculado: a lei determina. Discricionário: escolha dentro da lei. Competência: vinculada; agente legalmente competente. Finalidade: vinculada; interesse público e finalidade legal. Forma: em regra vinculada; licença escrita, se a norma exigir. Motivo: pode ser discricionário; fatos e fundamentos legais do ato. Objeto: pode ser discricionário; efeito jurídico do ato. Exemplo vinculado: licença para feira; cumpridos os requisitos legais, deve ser concedida. Exemplo discricionário: autorização de uso de praça; se a lei permitir, a administração avalia conveniência e oportunidade. Motivo e objeto também podem ser vinculados.",
    caption: "O mérito administrativo está no motivo e no objeto. Na forma, muitas questões dizem apenas “vinculada”; a arte lembra que essa é a regra.",
    generatedWith: "gpt",
  },
  ...ARQUIVOLOGIA_CARDS,
  {"id":"nc-caderno-port-objeto-indireto","kind":"caderno","title":"Objeto indireto — Conceitos e exemplos","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-caderno-port-objeto-indireto.svg","alt":"Objeto indireto: conceitos e exemplos. Identifique o verbo; Distinga os complementos; Observe a oração inteira; Pronome e ênfase.","caption":"Nem sempre um termo com preposição é objeto indireto: pode ser adjunto, complemento nominal ou objeto direto preposicionado. Olhe a dependência sintática.","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-objeto-indireto","kind":"resumo","title":"Objeto indireto — Quadro de classificação","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-resumo-port-objeto-indireto.svg","alt":"Objeto indireto: quadro de classificação. OI: preposição exigida; OD: ligação direta; Adjunto adverbial; Complemento nominal; OI oracional; OI pleonástico.","caption":"Nem sempre um termo com preposição é objeto indireto: pode ser adjunto, complemento nominal ou objeto direto preposicionado. Olhe a dependência sintática.","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-objeto-indireto","kind":"esquema","title":"Objeto indireto — Mapa de relações","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-mapa-port-objeto-indireto.svg","alt":"Objeto indireto: mapa de relações. Regência; Contraste; Forma; Retomada.","caption":"Nem sempre um termo com preposição é objeto indireto: pode ser adjunto, complemento nominal ou objeto direto preposicionado. Olhe a dependência sintática.","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-objeto-indireto","kind":"ficha","title":"Objeto indireto — Perguntas e respostas","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-ficha-port-objeto-indireto.svg","alt":"Objeto indireto: perguntas e respostas. Preciso de ajuda. Qual é o OI?; Estudei de manhã. OI?; Obedeci às regras. Qual a função?; Tenho necessidade de apoio. OI?.","caption":"Nem sempre um termo com preposição é objeto indireto: pode ser adjunto, complemento nominal ou objeto direto preposicionado. Olhe a dependência sintática.","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-port-predicados","kind":"caderno","title":"Tipos de predicado — Conceitos e exemplos","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-caderno-port-predicados.svg","alt":"Tipos de predicado: conceitos e exemplos. Verbal; Nominal; Verbo-nominal; Predicativo do objeto.","caption":"Um adjetivo dentro do objeto pode ser adjunto adnominal, não predicativo. Compare: comprei um livro antigo × achei o livro antigo (em julgamento).","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-predicados","kind":"resumo","title":"Tipos de predicado — Quadro de classificação","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-resumo-port-predicados.svg","alt":"Tipos de predicado: quadro de classificação. Verbal · 1 núcleo; Nominal · 1 núcleo; Verbo-nominal · 2 núcleos; Verbo de ligação depende do contexto.","caption":"Um adjetivo dentro do objeto pode ser adjunto adnominal, não predicativo. Compare: comprei um livro antigo × achei o livro antigo (em julgamento).","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-predicados","kind":"esquema","title":"Tipos de predicado — Mapa de relações","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-mapa-port-predicados.svg","alt":"Tipos de predicado: mapa de relações. Verbo significativo; Verbo de ligação; Dois núcleos.","caption":"Um adjetivo dentro do objeto pode ser adjunto adnominal, não predicativo. Compare: comprei um livro antigo × achei o livro antigo (em julgamento).","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-predicados","kind":"ficha","title":"Tipos de predicado — Perguntas e respostas","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-ficha-port-predicados.svg","alt":"Tipos de predicado: perguntas e respostas. A reunião terminou cedo.; A sala parecia vazia.; A turma chegou cansada.; Julguei a proposta viável..","caption":"Um adjetivo dentro do objeto pode ser adjunto adnominal, não predicativo. Compare: comprei um livro antigo × achei o livro antigo (em julgamento).","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-port-mau-mal","kind":"caderno","title":"Mau ou mal? — Conceitos e exemplos","area":"port","topic":"port_sem","image":"/media/visuais/editorial/nc-caderno-port-mau-mal.svg","alt":"Mau ou mal?: conceitos e exemplos. Mau: adjetivo; Mal: advérbio; Mal: substantivo; Mal: conjunção.","caption":"O teste dos antônimos resolve os usos adjetival e adverbial, mas não substitui a análise dos usos substantivo e conjuntivo.","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-mau-mal","kind":"resumo","title":"Mau ou mal? — Quadro de classificação","area":"port","topic":"port_sem","image":"/media/visuais/editorial/nc-resumo-port-mau-mal.svg","alt":"Mau ou mal?: quadro de classificação. Adjetivo; Advérbio; Substantivo; Conjunção temporal.","caption":"O teste dos antônimos resolve os usos adjetival e adverbial, mas não substitui a análise dos usos substantivo e conjuntivo.","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-mau-mal","kind":"esquema","title":"Mau ou mal? — Mapa de relações","area":"port","topic":"port_sem","image":"/media/visuais/editorial/nc-mapa-port-mau-mal.svg","alt":"Mau ou mal?: mapa de relações. Bom ↔ mau; Bem ↔ mal; Outros valores de mal.","caption":"O teste dos antônimos resolve os usos adjetival e adverbial, mas não substitui a análise dos usos substantivo e conjuntivo.","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-mau-mal","kind":"ficha","title":"Mau ou mal? — Perguntas e respostas","area":"port","topic":"port_sem","image":"/media/visuais/editorial/nc-ficha-port-mau-mal.svg","alt":"Mau ou mal?: perguntas e respostas. Ele fez um ___ negócio.; Ela respondeu ___.; Foi uma ___ escolha.; ___ abriu a porta, o telefone tocou..","caption":"O teste dos antônimos resolve os usos adjetival e adverbial, mas não substitui a análise dos usos substantivo e conjuntivo.","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-port-oracoes-subordinadas","kind":"caderno","title":"Orações subordinadas — Conceitos e exemplos","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-caderno-port-oracoes-subordinadas.svg","alt":"Orações subordinadas: conceitos e exemplos. Substantivas; Adjetivas; Adverbiais; Método.","caption":"O pronome relativo retoma antecedente; a conjunção integrante não retoma. A substituição por isso é um auxílio para reconhecer substantivas.","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-oracoes-subordinadas","kind":"resumo","title":"Orações subordinadas — Quadro de classificação","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-resumo-port-oracoes-subordinadas.svg","alt":"Orações subordinadas: quadro de classificação. SUBSTANTIVAS · subjetiva; Objetiva direta; Objetiva indireta; Completiva nominal; Predicativa; Apositiva; ADJETIVAS · restritiva; Explicativa; ADVERBIAIS · causal; Consecutiva; Concessiva; Condicional; Comparativa; Conformativa; Final; Temporal; Proporcional.","caption":"O pronome relativo retoma antecedente; a conjunção integrante não retoma. A substituição por isso é um auxílio para reconhecer substantivas.","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-oracoes-subordinadas","kind":"esquema","title":"Orações subordinadas — Mapa de relações","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-mapa-port-oracoes-subordinadas.svg","alt":"Orações subordinadas: mapa de relações. Substantivas · 6; Adjetivas · 2; Adverbiais · 9.","caption":"O pronome relativo retoma antecedente; a conjunção integrante não retoma. A substituição por isso é um auxílio para reconhecer substantivas.","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-oracoes-subordinadas","kind":"ficha","title":"Orações subordinadas — Perguntas e respostas","area":"port","topic":"port_sint","image":"/media/visuais/editorial/nc-ficha-port-oracoes-subordinadas.svg","alt":"Orações subordinadas: perguntas e respostas. Convém que você leia.; Tenho receio de que chova.; Os alunos que revisaram acertaram.; Embora a prova fosse difícil, foi justa.; Estudou tanto que acertou..","caption":"O pronome relativo retoma antecedente; a conjunção integrante não retoma. A substituição por isso é um auxílio para reconhecer substantivas.","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-port-conjuncoes","kind":"caderno","title":"Conjunções e sentidos — Conceitos e exemplos","area":"port","topic":"port_coesao","image":"/media/visuais/editorial/nc-caderno-port-conjuncoes.svg","alt":"Conjunções e sentidos: conceitos e exemplos. Coordenativas; Subordinativas adverbiais; Integrantes; Palavra polissêmica.","caption":"Porque, como, se, pois e enquanto podem assumir valores distintos. Observe a estrutura e o sentido do período.","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-conjuncoes","kind":"resumo","title":"Conjunções e sentidos — Quadro de classificação","area":"port","topic":"port_coesao","image":"/media/visuais/editorial/nc-resumo-port-conjuncoes.svg","alt":"Conjunções e sentidos: quadro de classificação. Aditiva; Adversativa; Alternativa; Conclusiva; Explicativa; Causal; Consecutiva; Concessiva; Condicional; Conformativa; Comparativa; Final; Temporal; Proporcional; Integrante.","caption":"Porque, como, se, pois e enquanto podem assumir valores distintos. Observe a estrutura e o sentido do período.","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-conjuncoes","kind":"esquema","title":"Conjunções e sentidos — Mapa de relações","area":"port","topic":"port_coesao","image":"/media/visuais/editorial/nc-mapa-port-conjuncoes.svg","alt":"Conjunções e sentidos: mapa de relações. COORDENAÇÃO; SUBORDINAÇÃO ADVERBIAL; SUBORDINAÇÃO SUBSTANTIVA.","caption":"Porque, como, se, pois e enquanto podem assumir valores distintos. Observe a estrutura e o sentido do período.","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-conjuncoes","kind":"ficha","title":"Conjunções e sentidos — Perguntas e respostas","area":"port","topic":"port_coesao","image":"/media/visuais/editorial/nc-ficha-port-conjuncoes.svg","alt":"Conjunções e sentidos: perguntas e respostas. Não sei se passou.; Se passar, comemorará.; Estude, pois a prova se aproxima.; Estudou; foi, pois, aprovado.; Embora tenha errado, continuou..","caption":"Porque, como, se, pois e enquanto podem assumir valores distintos. Observe a estrutura e o sentido do período.","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-port-virgula","kind":"caderno","title":"Vírgula sem armadilhas — Conceitos e exemplos","area":"port","topic":"port_pont","image":"/media/visuais/editorial/nc-caderno-port-virgula.svg","alt":"Vírgula sem armadilhas: conceitos e exemplos. Não separe termos ligados; Isole intercalações; Vocativo e aposto; Restritiva × explicativa.","caption":"A vírgula não separa diretamente termos essenciais ou complementos; inserções legitimamente intercaladas podem ficar entre eles.","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-virgula","kind":"resumo","title":"Vírgula sem armadilhas — Quadro de classificação","area":"port","topic":"port_pont","image":"/media/visuais/editorial/nc-resumo-port-virgula.svg","alt":"Vírgula sem armadilhas: quadro de classificação. Sujeito e verbo; Verbo e objeto; Nome e complemento; Vocativo; Aposto explicativo; Adjetiva explicativa; Adjetiva restritiva; Enumeração; Expressão explicativa; Adverbial anteposta; Adjunto curto deslocado; Mas adversativo; Zeugma; Antes de e.","caption":"A vírgula não separa diretamente termos essenciais ou complementos; inserções legitimamente intercaladas podem ficar entre eles.","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-virgula","kind":"esquema","title":"Vírgula sem armadilhas — Mapa de relações","area":"port","topic":"port_pont","image":"/media/visuais/editorial/nc-mapa-port-virgula.svg","alt":"Vírgula sem armadilhas: mapa de relações. Sem vírgula; Com vírgula; Depende.","caption":"A vírgula não separa diretamente termos essenciais ou complementos; inserções legitimamente intercaladas podem ficar entre eles.","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-virgula","kind":"ficha","title":"Vírgula sem armadilhas — Perguntas e respostas","area":"port","topic":"port_pont","image":"/media/visuais/editorial/nc-ficha-port-virgula.svg","alt":"Vírgula sem armadilhas: perguntas e respostas. O candidato, respondeu.; Candidato, responda.; Ao terminar, entregue a prova.; A equipe, após revisar, enviou o arquivo.; Ele revisou, mas errou..","caption":"A vírgula não separa diretamente termos essenciais ou complementos; inserções legitimamente intercaladas podem ficar entre eles.","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-port-regencia-verbal","kind":"caderno","title":"Regência verbal em provas — Conceitos e exemplos","area":"port","topic":"port_reg","image":"/media/visuais/editorial/nc-caderno-port-regencia-verbal.svg","alt":"Regência verbal em provas: conceitos e exemplos. Mudança de sentido; Preposição + artigo; Comparação; Com e sem pronome.","caption":"No uso culto atual, algumas variantes de regência são aceitas. Confira o sentido, a gramática de referência e o que a banca pede; não marque uma variante aceita como erro.","order":1,"generatedWith":"gpt"},
  {"id":"nc-resumo-port-regencia-verbal","kind":"resumo","title":"Regência verbal em provas — Quadro de classificação","area":"port","topic":"port_reg","image":"/media/visuais/editorial/nc-resumo-port-regencia-verbal.svg","alt":"Regência verbal em provas: quadro de classificação. Assistir · ver; Assistir · ajudar; Aspirar · desejar; Aspirar · inalar; Visar · almejar; Visar · dar visto; Obedecer; Desobedecer; Preferir; Simpatizar; Implicar · acarretar; Implicar · hostilizar; Chegar · destino; Namorar; Lembrar; Lembrar-se; Esquecer; Esquecer-se.","caption":"No uso culto atual, algumas variantes de regência são aceitas. Confira o sentido, a gramática de referência e o que a banca pede; não marque uma variante aceita como erro.","order":2,"generatedWith":"gpt"},
  {"id":"nc-mapa-port-regencia-verbal","kind":"esquema","title":"Regência verbal em provas — Mapa de relações","area":"port","topic":"port_reg","image":"/media/visuais/editorial/nc-mapa-port-regencia-verbal.svg","alt":"Regência verbal em provas: mapa de relações. Verbos + a; Verbos diretos; Outras estruturas.","caption":"No uso culto atual, algumas variantes de regência são aceitas. Confira o sentido, a gramática de referência e o que a banca pede; não marque uma variante aceita como erro.","order":3,"generatedWith":"gpt"},
  {"id":"nc-ficha-port-regencia-verbal","kind":"ficha","title":"Regência verbal em provas — Perguntas e respostas","area":"port","topic":"port_reg","image":"/media/visuais/editorial/nc-ficha-port-regencia-verbal.svg","alt":"Regência verbal em provas: perguntas e respostas. Assisti ___ palestra.; Aspiro ___ vaga.; Prefiro estudar ___ descansar.; Lembrei-me ___ compromisso.; A decisão implica ___ mudança..","caption":"No uso culto atual, algumas variantes de regência são aceitas. Confira o sentido, a gramática de referência e o que a banca pede; não marque uma variante aceita como erro.","order":4,"generatedWith":"gpt"},
  {"id":"nc-caderno-concordancia-nominal","kind":"caderno","title":"Concordância nominal: regras e casos especiais","area":"port","topic":"port_conc","image":"/media/visuais/editorial/nc-caderno-concordancia-nominal.svg","alt":"Caderno de concordância nominal: gênero, número, posição dos adjetivos, nomes coordenados e expressões com ser.","caption":"Estude as regras gerais e os casos especiais com exemplos inéditos.","order":1},
  {"id":"nc-resumo-concordancia-nominal","kind":"resumo","title":"Concordância nominal: palavras variáveis e invariáveis","area":"port","topic":"port_conc","image":"/media/visuais/editorial/nc-resumo-concordancia-nominal.svg","alt":"Comparação de meio e meia, bastante e bastantes, caro e caras, só e sós; anexo, quite, obrigado e menos.","caption":"Aprenda a identificar a função de cada palavra e evitar confusões.","order":2},
  {"id":"nc-mapa-concordancia-nominal","kind":"esquema","title":"Mapa mental da concordância nominal","area":"port","topic":"port_conc","image":"/media/visuais/editorial/nc-mapa-concordancia-nominal.svg","alt":"Mapa mental com ramos para substantivo, posição do adjetivo, dois tipos, expressões com ser e palavras especiais.","caption":"Siga os ramos para decidir a concordância pelo contexto.","order":3},
  {"id":"nc-ficha-concordancia-nominal","kind":"ficha","title":"Concordância nominal: revisão e teste","area":"port","topic":"port_conc","image":"/media/visuais/editorial/nc-ficha-concordancia-nominal.svg","alt":"Ficha de memorização de meio, bastante, anexo, quite, obrigado, só, proibido e menos, com exercício comentado.","caption":"Revisão rápida com questão original e gabarito comentado.","order":4},
  {"id":"nc-mnemonico-concordancia-nominal","kind":"mnemonico","title":"Concordância nominal: quem concorda e quem não muda","area":"port","topic":"port_conc","image":"/media/visuais/editorial/nc-mnemonico-concordancia-nominal.svg","alt":"Frase-chave com sós, quites, obrigadas e anexas, teste do muito e do pouco, e menos que nunca muda.","caption":"Três truques de memória para decidir a concordância em segundos.","order":14,"generatedWith":"claude"},
  {"id":"nc-flashcard-concordancia-nominal","kind":"flashcard","title":"Flashcard: complete a concordância","area":"port","topic":"port_conc","image":"/media/visuais/editorial/nc-flashcard-concordancia-nominal.svg","back":"/media/visuais/editorial/nc-flashcard-concordancia-nominal-verso.svg","alt":"Seis frases para completar com meio ou meia, bastante ou bastantes, anexo ou anexas e proibido ou proibida.","caption":"Complete as frases e vire o cartão para ver o motivo de cada resposta.","order":15,"generatedWith":"claude"},
  {"id":"nc-historia-art5-domicilio","kind":"historia","title":"História visual: a casa, o relógio e o mandado","area":"const","topic":"const_dir","sub":"Art. 5º: temas que mais caem","image":"/media/visuais/editorial/nc-historia-art5-domicilio.svg","alt":"Quatro cenas: flagrante à noite, mandado à noite, mandado de dia e consentimento do morador, mostrando quando se pode entrar na casa.","caption":"Quatro cenas para lembrar quando se pode entrar na casa (art. 5º, XI).","order":1,"generatedWith":"claude"},
  {"id":"nc-resumo-art5-cinco-temas","kind":"resumo","title":"Art. 5º: os 5 temas que mais caem","area":"const","topic":"const_dir","sub":"Art. 5º: temas que mais caem","image":"/media/visuais/editorial/nc-resumo-art5-cinco-temas.svg","alt":"Resumo ilustrado de domicílio, reunião, sigilo das comunicações, associação, manifestação do pensamento e direito de resposta.","caption":"Cinco direitos, cinco regras e a exceção de cada um.","order":2,"generatedWith":"claude"},
  {"id":"nc-mnemonico-art5-cinco-temas","kind":"mnemonico","title":"Art. 5º em uma frase","area":"const","topic":"const_dir","sub":"Art. 5º: temas que mais caem","image":"/media/visuais/editorial/nc-mnemonico-art5-cinco-temas.svg","alt":"Frase para memorizar casa de dia com o juiz, grampo com o juiz, reunião e associação sem licença e anônimo não vale.","caption":"Uma frase para lembrar quem decide em cada tema.","order":3,"generatedWith":"claude"},
  {"id":"nc-flashcard-art5-cinco-temas","kind":"flashcard","title":"Flashcard: Art. 5º, certo ou errado?","area":"const","topic":"const_dir","sub":"Art. 5º: temas que mais caem","image":"/media/visuais/editorial/nc-flashcard-art5-cinco-temas.svg","back":"/media/visuais/editorial/nc-flashcard-art5-cinco-temas-verso.svg","alt":"Seis afirmações sobre domicílio, CPI, reunião, associação e anonimato para julgar como certas ou erradas.","caption":"Julgue e vire o cartão para ver o fundamento.","order":4,"generatedWith":"claude"},
  {"id":"nc-mapa-administracao-publica","kind":"esquema","title":"Mapa mental: administração direta e indireta","area":"dadm","topic":"dadm_org","sub":"Administração direta e indireta","image":"/media/visuais/editorial/nc-mapa-administracao-publica.svg","alt":"Mapa com MEDU para a administração direta e FASE para a indireta, com a regra de criação por lei específica.","caption":"MEDU e FASE com a regra de criação por lei.","order":1,"generatedWith":"claude"},
  {"id":"nc-flashcard-administracao-publica","kind":"flashcard","title":"Flashcard: direta e indireta, certo ou errado?","area":"dadm","topic":"dadm_org","sub":"Administração direta e indireta","image":"/media/visuais/editorial/nc-flashcard-administracao-publica.svg","back":"/media/visuais/editorial/nc-flashcard-administracao-publica-verso.svg","alt":"Seis afirmações sobre autarquia, empresa pública, sociedade de economia mista e descentralização.","caption":"Julgue e vire o cartão para ver o fundamento.","order":2,"generatedWith":"claude"},
  { id: "escada-colorida", kind: "resumo", title: "Escada do lucro", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/escada-colorida.svg", alt: "Escada do lucro: da receita bruta ao lucro líquido", caption: "Da receita bruta ao lucro líquido, com o exemplo da padaria." },
  { id: "escada-exercicio", kind: "flashcard", title: "Monte a escada sozinho", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/escada-exercicio.svg", back: "/media/visuais/editorial/escada-exercicio-verso.svg", alt: "Escada do lucro com os resultados em branco", caption: "Preencha os resultados e vire o cartão para conferir." },
  { id: "formulas-resultado", kind: "dica", title: "Fórmulas rápidas do resultado", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/formulas-resultado.svg", alt: "As cinco fórmulas do resultado", caption: "Cinco fórmulas básicas de apuração do resultado; observe os dados e ajustes exigidos pela questão." },
  { id: "crase-3-casos", kind: "resumo", title: "Crase em 3 casos", area: "port", topic: "port_reg", image: "/media/visuais/editorial/crase-3-casos.svg", alt: "Crase obrigatória, proibida e facultativa, com exemplos", caption: "Obrigatória, proibida e facultativa, com exemplos do dia a dia policial." },
  { id: "crase-macetes", kind: "dica", title: "Dois testes que resolvem a crase", area: "port", topic: "port_reg", image: "/media/visuais/editorial/crase-macetes.svg", alt: "Testes da troca pelo masculino e do volto da ou volto de", caption: "Use a troca pelo masculino e o teste “volto da / volto de” como auxiliares; confira a regência e a presença do artigo." },
  { id: "crase-treino", kind: "flashcard", title: "Treine a crase", area: "port", topic: "port_reg", image: "/media/visuais/editorial/crase-treino.svg", back: "/media/visuais/editorial/crase-treino-verso.svg", alt: "Seis frases para completar com a, à ou a/à", caption: "Complete as frases e vire o cartão para ver o motivo de cada resposta." },
  { id: "logica-negacoes", kind: "comparativo", title: "Negações e equivalências", area: "rl", topic: "rl_prop", image: "/media/visuais/editorial/logica-negacoes.svg", alt: "Tabela de negações e equivalências dos conectivos e quantificadores", caption: "e, ou, se… então, ou… ou, se e somente se, todo, nenhum e algum numa só tabela." },
  { id: "logica-tabela-verdade", kind: "mnemonico", title: "Tabela-verdade em uma frase", area: "rl", topic: "rl_cond", image: "/media/visuais/editorial/logica-tabela-verdade.svg", alt: "Quando cada conectivo é verdadeiro ou falso e como negar", caption: "Diferentes = verdadeiro no ou… ou; V → F = F na condicional." },
  { id: "logica-treino", kind: "flashcard", title: "Negue a proposição", area: "rl", topic: "rl_prop", image: "/media/visuais/editorial/logica-treino.svg", back: "/media/visuais/editorial/logica-treino-verso.svg", alt: "Seis proposições para negar", caption: "Escreva a negação e vire o cartão para conferir a regra usada." },
  {"id":"nc-caderno-logica-essencial","kind":"caderno","title":"Raciocínio lógico: macetes essenciais","area":"rl","topic":"rl_prop","image":"/media/visuais/rl/caderno-logica-essencial.webp","alt":"Anotações de disjunção exclusiva, leis de De Morgan, quantificadores e condicional.","caption":"Regras, exemplos e pegadinhas de proposições e negações."},
  {"id":"nc-resumo-tabela-verdade","kind":"resumo","title":"Tabela-verdade dos cinco conectivos","area":"rl","topic":"rl_prop","image":"/media/visuais/rl/resumo-tabela-verdade.webp","alt":"Tabela-verdade de E, OU inclusivo, OU exclusivo, condicional e bicondicional.","caption":"Compare os valores lógicos de cada conectivo nas quatro combinações."},
  {"id":"nc-mapa-conectivos","kind":"esquema","title":"Mapa mental dos conectivos","area":"rl","topic":"rl_prop","image":"/media/visuais/rl/mapa-conectivos.webp","alt":"Mapa mental dos cinco conectivos e suas principais negações.","caption":"Identifique as regras de verdade e as negações em um mapa."},
  {"id":"nc-ficha-condicional","kind":"ficha","title":"Condicional: memorize as regras","area":"rl","topic":"rl_cond","image":"/media/visuais/rl/ficha-condicional.webp","alt":"Regra de falsidade, negação e equivalências da condicional, com exemplos.","caption":"Revise a condicional, a contrapositiva e a equivalência com OU."},
  {"id":"nc-caderno-crase","kind":"caderno","title":"Crase: regras, exemplos e pegadinhas","area":"port","topic":"port_reg","image":"/media/visuais/port/caderno-crase.webp","alt":"Caderno manuscrito sobre formação, crase obrigatória, proibida e facultativa.","caption":"Revise a regência, o artigo feminino e os demonstrativos."},
  {"id":"nc-resumo-crase","kind":"resumo","title":"Crase: quando usar?","area":"port","topic":"port_reg","image":"/media/visuais/port/resumo-crase.webp","alt":"Resumo ilustrado dos usos obrigatórios, proibidos e facultativos da crase.","caption":"Compare os três casos e aplique o teste do masculino."},
  {"id":"nc-mapa-crase","kind":"esquema","title":"Mapa mental da crase","area":"port","topic":"port_reg","image":"/media/visuais/port/mapa-crase.webp","alt":"Mapa mental da formação, usos e testes da crase.","caption":"Organize as regras e memorize os testes de regência."},
  {"id":"nc-ficha-crase","kind":"ficha","title":"Crase: cinco regras para memorizar","area":"port","topic":"port_reg","image":"/media/visuais/port/ficha-crase.webp","alt":"Ficha rápida dos testes e regras da crase.","caption":"Revisão rápida para questões de concurso."},
  { id: "nc-caderno-balanco", kind: "caderno", title: "Balanço patrimonial: a foto da empresa", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/nc-caderno-balanco.svg", alt: "Caderno sobre a equação patrimonial e a classificação de contas; considere também o ciclo operacional", caption: "Ativo = passivo + PL. A classificação do circulante considera o ciclo operacional e os critérios de prazo aplicáveis." },
  { id: "nc-mnemonico-remedios", kind: "mnemonico", title: "Remédios constitucionais: HC, HD, MS, MI e AP", area: "const", topic: "const_dir", image: "/media/visuais/editorial/nc-mnemonico-remedios.svg", alt: "Habeas corpus, habeas data, mandado de segurança, mandado de injunção e ação popular", caption: "HC anda, HD informa, MS garante, MI supre, AP fiscaliza." },
  { id: "nc-mnemonico-limpe", kind: "mnemonico", title: "Princípios da Administração: LIMPE", area: "dadm", topic: "dadm_princ", image: "/media/visuais/editorial/nc-mnemonico-limpe.svg", alt: "Legalidade, impessoalidade, moralidade, publicidade e eficiência, art. 37 da Constituição", caption: "Os cinco princípios expressos do art. 37, com a pegadinha do sigilo." },
  { id: "nc-linha-prazos-inquerito", kind: "linha", title: "Prazos do inquérito policial", area: "penal", topic: "penal_ip", image: "/media/visuais/editorial/nc-linha-prazos-inquerito.svg", alt: "Linha do tempo: indiciado preso em 10 dias, solto em 30 dias, CPP art. 10", caption: "Regra geral do CPP, art. 10: 10 dias se preso e 30 se solto; atenção aos regimes especiais e às hipóteses de prorrogação." },
  { id: "nc-mapa-policia-civil", kind: "esquema", title: "Mapa mental da Polícia Civil", area: "leginst", topic: "leginst_lc", image: "/media/visuais/editorial/nc-mapa-policia-civil.svg", alt: "Polícia Civil dirigida por delegados de carreira, polícia judiciária, apura infrações penais exceto militares", caption: "Função constitucional da Polícia Civil, art. 144, § 4º." },
  { id: "nc-linha-chico-mendes", kind: "linha", title: "Chico Mendes e as RESEX", area: "acre", topic: "acre_soc", image: "/media/visuais/editorial/nc-linha-chico-mendes.svg", alt: "Linha do tempo: assassinato de Chico Mendes em 1988 e criação da Reserva Extrativista em 1990", caption: "RESEX: gente morando e floresta de pé." },
  { id: "nc-caderno-atalhos-windows", kind: "caderno", title: "Atalhos do Windows que caem na prova", area: "info", topic: "info_win", image: "/media/visuais/editorial/nc-caderno-atalhos-windows.svg", alt: "Caderno manuscrito com atalhos Win+E, Win+L, Win+D, Alt+Tab, Ctrl+Shift+Esc e Win+Shift+S", caption: "Win + L bloqueia; não desliga." },
  { id: "nc-ficha-media-mediana-moda", kind: "ficha", title: "Média, mediana e moda", area: "estatistica", image: "/media/visuais/editorial/nc-ficha-media-mediana-moda.svg", alt: "Exemplo 2, 3, 3, 7, 10: média 5, mediana 3 e moda 3", caption: "Média divide, mediana é o meio, moda é a que mais se repete." },
  { id: "nc-mnemonico-malware", kind: "mnemonico", title: "Tipos de malware", area: "ti", topic: "ti_seg", image: "/media/visuais/editorial/nc-mnemonico-malware.svg", alt: "Vírus, worm, trojan, ransomware e spyware", caption: "Worm anda sozinho; vírus pega carona." },
  { id: "nc-mapa-analise-vinculos", kind: "esquema", title: "Mapa da análise de vínculos", area: "analise", topic: "ana_vinc", image: "/media/visuais/editorial/nc-mapa-analise-vinculos.svg", alt: "Vínculos entre pessoas, telefones, endereços, veículos e contas", caption: "Vínculo mostra relação, não culpa: confirme com a fonte." },
  { id: "nc-mnemonico-podc", kind: "mnemonico", title: "Funções da Administração: PODC", area: "adm", topic: "adm_funcoes", image: "/media/visuais/editorial/nc-mnemonico-podc.svg", alt: "Planejar, organizar, dirigir e controlar", caption: "PODC gira sem parar: planeja, organiza, dirige, controla." },
  {"id":"nc-mapa-dadm-extincao-atos","kind":"esquema","title":"Extinção dos atos administrativos — Mapa de relações","area":"dadm","topic":"dadm_atos","image":"/media/visuais/editorial/nc-mapa-dadm-extincao-atos.svg","alt":"Extinção dos atos administrativos: Mapa de relações","caption":"Convalidação não extingue: sana vício corrigível, sem lesão ao interesse público ou prejuízo a terceiros.","generatedWith":"gpt"},
  {"id":"nc-ficha-dadm-extincao-atos","kind":"ficha","title":"Extinção dos atos administrativos — Perguntas e respostas","area":"dadm","topic":"dadm_atos","image":"/media/visuais/editorial/nc-ficha-dadm-extincao-atos.svg","alt":"Extinção dos atos administrativos: perguntas e respostas","caption":"Convalidação não extingue: sana vício corrigível, sem lesão ao interesse público ou prejuízo a terceiros.","generatedWith":"gpt"},
  {"id":"nc-mapa-port-crase-casos-prova","kind":"esquema","title":"Crase: decisões de prova — Mapa de relações","area":"port","topic":"port_reg","image":"/media/visuais/editorial/nc-mapa-port-crase-casos-prova.svg","alt":"Crase: decisões de prova: Mapa de relações","caption":"Não presuma o artigo de um topônimo desconhecido. A questão da imagem contém “à pé”, certamente inadequado; o topônimo exige análise própria.","generatedWith":"gpt"},
  {"id":"nc-ficha-port-crase-casos-prova","kind":"ficha","title":"Crase: decisões de prova — Perguntas e respostas","area":"port","topic":"port_reg","image":"/media/visuais/editorial/nc-ficha-port-crase-casos-prova.svg","alt":"Crase: decisões de prova: perguntas e respostas","caption":"Não presuma o artigo de um topônimo desconhecido. A questão da imagem contém “à pé”, certamente inadequado; o topônimo exige análise própria.","generatedWith":"gpt"},
  {"id":"nc-mapa-port-substantivacao","kind":"esquema","title":"Substantivação no contexto — Mapa de relações","area":"port","topic":"port_sem","image":"/media/visuais/editorial/nc-mapa-port-substantivacao.svg","alt":"Substantivação no contexto: Mapa de relações","caption":"Na classificação morfológica, observe o uso na frase, não apenas a classe de origem. Substantivação é também chamada derivação imprópria.","generatedWith":"gpt"},
  {"id":"nc-ficha-port-substantivacao","kind":"ficha","title":"Substantivação no contexto — Perguntas e respostas","area":"port","topic":"port_sem","image":"/media/visuais/editorial/nc-ficha-port-substantivacao.svg","alt":"Substantivação no contexto: perguntas e respostas","caption":"Na classificação morfológica, observe o uso na frase, não apenas a classe de origem. Substantivação é também chamada derivação imprópria.","generatedWith":"gpt"},
  {"id":"nc-mapa-port-mesoclise","kind":"esquema","title":"Colocação pronominal — Mapa de relações","area":"port","topic":"port_coloc","image":"/media/visuais/editorial/nc-mapa-port-mesoclise.svg","alt":"Colocação pronominal: Mapa de relações","caption":"Na norma-padrão tradicional, evite iniciar período com pronome átono. Em outros contextos, a próclise pode ser admitida; não trate toda mesóclise como obrigatória.","generatedWith":"gpt"},
  {"id":"nc-ficha-port-mesoclise","kind":"ficha","title":"Colocação pronominal — Perguntas e respostas","area":"port","topic":"port_coloc","image":"/media/visuais/editorial/nc-ficha-port-mesoclise.svg","alt":"Colocação pronominal: perguntas e respostas","caption":"Na norma-padrão tradicional, evite iniciar período com pronome átono. Em outros contextos, a próclise pode ser admitida; não trate toda mesóclise como obrigatória.","generatedWith":"gpt"},
  {"id":"nc-mapa-penal-imputabilidade","kind":"esquema","title":"Imputabilidade penal — Mapa de relações","area":"penal","topic":"penal_crime","image":"/media/visuais/editorial/nc-mapa-penal-imputabilidade.svg","alt":"Imputabilidade penal: Mapa de relações","caption":"Não confunda incapacidade total com parcial. Crianças e adolescentes têm respostas distintas no ECA; completar 18 anos após o fato não altera a idade considerada.","generatedWith":"gpt"},
  {"id":"nc-ficha-penal-imputabilidade","kind":"ficha","title":"Imputabilidade penal — Perguntas e respostas","area":"penal","topic":"penal_crime","image":"/media/visuais/editorial/nc-ficha-penal-imputabilidade.svg","alt":"Imputabilidade penal: perguntas e respostas","caption":"Não confunda incapacidade total com parcial. Crianças e adolescentes têm respostas distintas no ECA; completar 18 anos após o fato não altera a idade considerada.","generatedWith":"gpt"},
  {"id":"nc-mapa-dadm-desconcentracao-descentralizacao","kind":"esquema","title":"Desconcentração e descentralização — Mapa de relações","area":"dadm","topic":"dadm_org","image":"/media/visuais/editorial/nc-mapa-dadm-desconcentracao-descentralizacao.svg","alt":"Desconcentração e descentralização: Mapa de relações","caption":"Órgão não tem personalidade jurídica própria. Entidade tem. Descentralizar não significa necessariamente criar entidade.","generatedWith":"gpt"},
  {"id":"nc-ficha-dadm-desconcentracao-descentralizacao","kind":"ficha","title":"Desconcentração e descentralização — Perguntas e respostas","area":"dadm","topic":"dadm_org","image":"/media/visuais/editorial/nc-ficha-dadm-desconcentracao-descentralizacao.svg","alt":"Desconcentração e descentralização: perguntas e respostas","caption":"Órgão não tem personalidade jurídica própria. Entidade tem. Descentralizar não significa necessariamente criar entidade.","generatedWith":"gpt"},
];

export const VISUAL_KINDS: { id: VisualKind; label: string; hint: string }[] = [
  { id: "caderno", label: "Caderno manuscrito", hint: "Anotações com regras, exemplos e alertas." },
  { id: "resumo", label: "Resumos visuais", hint: "Conceitos organizados com ilustrações." },
  { id: "esquema", label: "Mapas mentais", hint: "Conceitos ligados num mapa." },
  { id: "ficha", label: "Fichas de memorização", hint: "Regras essenciais para revisar rapidamente." },
  { id: "flashcard", label: "Flashcards", hint: "Pergunta na frente, resposta no verso." },
  { id: "dica", label: "Dicas", hint: "O detalhe que a banca costuma cobrar." },
  { id: "mnemonico", label: "Mnemônicos", hint: "Frases e siglas para memorizar listas." },
  { id: "comparativo", label: "Comparativos", hint: "Institutos parecidos lado a lado." },
  { id: "linha", label: "Linhas do tempo", hint: "Prazos, etapas e sequências." },
  { id: "postit", label: "Post-its", hint: "A pegadinha em um bilhete curto." },
  { id: "interativo", label: "Resumos interativos", hint: "Leia, responda e revele a resposta." },
  { id: "fluxograma", label: "Fluxogramas", hint: "O caminho passo a passo." },
  { id: "tabela", label: "Tabelas", hint: "Prazos, fórmulas e comparações em grade." },
  { id: "exemplo", label: "Exemplos resolvidos", hint: "Passo a passo comentado." },
  { id: "lei", label: "Lei comentada", hint: "Os artigos que caem, explicados." },
  { id: "checklist", label: "Checklists", hint: "Marque o que já revisou." },
  { id: "historia", label: "Histórias visuais", hint: "Cena ilustrada para lembrar a regra." },
];

export const VISUAL_AREAS: { id: string; label: string; color: string }[] = [
  { id: "port", label: "Língua Portuguesa", color: "#4c8dff" },
  { id: "rl", label: "Raciocínio Lógico", color: "#9a7bff" },
  { id: "info", label: "Noções de Informática", color: "#2aa7c4" },
  { id: "acre", label: "Realidade do Acre", color: "#3fb27f" },
  { id: "const", label: "Direito Constitucional", color: "#e5654f" },
  { id: "dadm", label: "Direito Administrativo", color: "#f08a3c" },
  { id: "penal", label: "Direito Penal e Processual Penal", color: "#d94f8a" },
  { id: "leginst", label: "Legislação Institucional", color: "#c9a227" },
  { id: "contabilidade", label: "Contabilidade e Análise Financeira", color: "#2fae78" },
  { id: "estatistica", label: "Estatística", color: "#5c7cfa" },
  { id: "arquivologia", label: "Arquivologia", color: "#b07a4f" },
  { id: "ti", label: "TI e Segurança da Informação", color: "#22b8cf" },
  { id: "analise", label: "Análise de Dados", color: "#dcb566" },
  { id: "adm", label: "Noções de Administração", color: "#8c9ab0" },
];
