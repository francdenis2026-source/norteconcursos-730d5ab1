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
  /** Peça criada com apoio de IA: mostra a marca "Gerado com Claude". */
  generatedWith?: "claude";
}

export const VISUAL_CARDS: VisualCard[] = [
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
  { id: "escada-escura", kind: "resumo", title: "Escada do lucro (fundo escuro)", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/escada-escura.svg", alt: "Escada do lucro em fundo escuro", caption: "Mesma escada com fundo escuro, para estudar à noite." },
  { id: "escada-imprimir", kind: "resumo", title: "Escada do lucro (para imprimir)", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/escada-imprimir.svg", alt: "Escada do lucro em preto e branco", caption: "Preto e branco, gasta pouca tinta para imprimir." },
  { id: "escada-exercicio", kind: "flashcard", title: "Monte a escada sozinho", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/escada-exercicio.svg", back: "/media/visuais/editorial/escada-exercicio-verso.svg", alt: "Escada do lucro com os resultados em branco", caption: "Preencha os resultados e vire o cartão para conferir." },
  { id: "formulas-resultado", kind: "dica", title: "Fórmulas rápidas do resultado", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/formulas-resultado.svg", alt: "As cinco fórmulas do resultado", caption: "Cinco fórmulas básicas de apuração do resultado; observe os dados e ajustes exigidos pela questão." },
  { id: "crase-3-casos", kind: "resumo", title: "Crase em 3 casos", area: "port", topic: "port_reg", image: "/media/visuais/editorial/crase-3-casos.svg", alt: "Crase obrigatória, proibida e facultativa, com exemplos", caption: "Obrigatória, proibida e facultativa, com exemplos do dia a dia policial." },
  { id: "crase-macetes", kind: "dica", title: "Dois testes que resolvem a crase", area: "port", topic: "port_reg", image: "/media/visuais/editorial/crase-macetes.svg", alt: "Testes da troca pelo masculino e do volto da ou volto de", caption: "Use a troca pelo masculino e o teste “volto da / volto de” como auxiliares; confira a regência e a presença do artigo." },
  { id: "crase-treino", kind: "flashcard", title: "Treine a crase", area: "port", topic: "port_reg", image: "/media/visuais/editorial/crase-treino.svg", back: "/media/visuais/editorial/crase-treino-verso.svg", alt: "Seis frases para completar com a, à ou a/à", caption: "Complete as frases e vire o cartão para ver o motivo de cada resposta." },
  { id: "logica-negacoes", kind: "comparativo", title: "Negações e equivalências", area: "rl", topic: "rl_prop", image: "/media/visuais/editorial/logica-negacoes.svg", alt: "Tabela de negações e equivalências dos conectivos e quantificadores", caption: "e, ou, se… então, ou… ou, se e somente se, todo, nenhum e algum numa só tabela." },
  { id: "logica-tabela-verdade", kind: "mnemonico", title: "Tabela-verdade em uma frase", area: "rl", topic: "rl_cond", image: "/media/visuais/editorial/logica-tabela-verdade.svg", alt: "Quando cada conectivo é verdadeiro ou falso e como negar", caption: "Diferentes = verdadeiro no ou… ou; V → F = F na condicional." },
  { id: "logica-treino", kind: "flashcard", title: "Negue a proposição", area: "rl", topic: "rl_prop", image: "/media/visuais/editorial/logica-treino.svg", back: "/media/visuais/editorial/logica-treino-verso.svg", alt: "Seis proposições para negar", caption: "Escreva a negação e vire o cartão para conferir a regra usada." },
  {"id":"nc-caderno-logica-essencial","kind":"caderno","title":"Raciocínio lógico: macetes essenciais","area":"rl","topic":"rl_prop","image": "/media/visuais/editorial/nc-caderno-logica-essencial.svg","alt":"Anotações de disjunção exclusiva, leis de De Morgan, quantificadores e condicional.","caption":"Regras, exemplos e pegadinhas de proposições e negações."},
  {"id":"nc-resumo-tabela-verdade","kind":"resumo","title":"Tabela-verdade dos cinco conectivos","area":"rl","topic":"rl_prop","image": "/media/visuais/editorial/nc-resumo-tabela-verdade.svg","alt":"Tabela-verdade de E, OU inclusivo, OU exclusivo, condicional e bicondicional.","caption":"Compare os valores lógicos de cada conectivo nas quatro combinações."},
  {"id":"nc-mapa-conectivos","kind":"esquema","title":"Mapa mental dos conectivos","area":"rl","topic":"rl_prop","image": "/media/visuais/editorial/nc-mapa-conectivos.svg","alt":"Mapa mental dos cinco conectivos e suas principais negações.","caption":"Identifique as regras de verdade e as negações em um mapa."},
  {"id":"nc-ficha-condicional","kind":"ficha","title":"Condicional: memorize as regras","area":"rl","topic":"rl_cond","image": "/media/visuais/editorial/nc-ficha-condicional.svg","alt":"Regra de falsidade, negação e equivalências da condicional, com exemplos.","caption":"Revise a condicional, a contrapositiva e a equivalência com OU."},
  {"id":"nc-caderno-crase","kind":"caderno","title":"Crase: regras, exemplos e pegadinhas","area":"port","topic":"port_reg","image": "/media/visuais/editorial/nc-caderno-crase.svg","alt":"Caderno manuscrito sobre formação, crase obrigatória, proibida e facultativa.","caption":"Revise a regência, o artigo feminino e os demonstrativos."},
  {"id":"nc-resumo-crase","kind":"resumo","title":"Crase: quando usar?","area":"port","topic":"port_reg","image": "/media/visuais/editorial/nc-resumo-crase.svg","alt":"Resumo ilustrado dos usos obrigatórios, proibidos e facultativos da crase.","caption":"Compare os três casos e aplique o teste do masculino."},
  {"id":"nc-mapa-crase","kind":"esquema","title":"Mapa mental da crase","area":"port","topic":"port_reg","image": "/media/visuais/editorial/nc-mapa-crase.svg","alt":"Mapa mental da formação, usos e testes da crase.","caption":"Organize as regras e memorize os testes de regência."},
  {"id":"nc-ficha-crase","kind":"ficha","title":"Crase: cinco regras para memorizar","area":"port","topic":"port_reg","image": "/media/visuais/editorial/nc-ficha-crase.svg","alt":"Ficha rápida dos testes e regras da crase.","caption":"Revisão rápida para questões de concurso."},
  { id: "nc-caderno-balanco", kind: "caderno", title: "Balanço patrimonial: a foto da empresa", area: "contabilidade", topic: "cont_dem", image: "/media/visuais/editorial/nc-caderno-balanco.svg", alt: "Caderno sobre a equação patrimonial e a classificação de contas; considere também o ciclo operacional", caption: "Ativo = passivo + PL. A classificação do circulante considera o ciclo operacional e os critérios de prazo aplicáveis." },
  { id: "nc-mnemonico-remedios", kind: "mnemonico", title: "Remédios constitucionais: HC, HD, MS, MI e AP", area: "const", topic: "const_dir", image: "/media/visuais/editorial/nc-mnemonico-remedios.svg", alt: "Habeas corpus, habeas data, mandado de segurança, mandado de injunção e ação popular", caption: "HC anda, HD informa, MS garante, MI supre, AP fiscaliza." },
  { id: "nc-mnemonico-limpe", kind: "mnemonico", title: "Princípios da Administração: LIMPE", area: "dadm", topic: "dadm_princ", image: "/media/visuais/editorial/nc-mnemonico-limpe.svg", alt: "Legalidade, impessoalidade, moralidade, publicidade e eficiência, art. 37 da Constituição", caption: "Os cinco princípios expressos do art. 37, com a pegadinha do sigilo." },
  { id: "nc-linha-prazos-inquerito", kind: "linha", title: "Prazos do inquérito policial", area: "penal", topic: "penal_ip", image: "/media/visuais/editorial/nc-linha-prazos-inquerito.svg", alt: "Linha do tempo: indiciado preso em 10 dias, solto em 30 dias, CPP art. 10", caption: "Regra geral do CPP, art. 10: 10 dias se preso e 30 se solto; atenção aos regimes especiais e às hipóteses de prorrogação." },
  { id: "nc-mapa-policia-civil", kind: "esquema", title: "Mapa mental da Polícia Civil", area: "leginst", topic: "leginst_lc", image: "/media/visuais/editorial/nc-mapa-policia-civil.svg", alt: "Polícia Civil dirigida por delegados de carreira, polícia judiciária, apura infrações penais exceto militares", caption: "Função constitucional da Polícia Civil, art. 144, § 4º." },
  { id: "nc-linha-chico-mendes", kind: "linha", title: "Chico Mendes e as RESEX", area: "acre", topic: "acre_soc", image: "/media/visuais/editorial/nc-linha-chico-mendes.svg", alt: "Linha do tempo: assassinato de Chico Mendes em 1988 e criação da Reserva Extrativista em 1990", caption: "RESEX: gente morando e floresta de pé." },
  { id: "nc-caderno-atalhos-windows", kind: "caderno", title: "Atalhos do Windows que caem na prova", area: "info", topic: "info_win", image: "/media/visuais/editorial/nc-caderno-atalhos-windows.svg", alt: "Caderno manuscrito com atalhos Win+E, Win+L, Win+D, Alt+Tab, Ctrl+Shift+Esc e Win+Shift+S", caption: "Win + L bloqueia; não desliga." },
  { id: "nc-ficha-media-mediana-moda", kind: "ficha", title: "Média, mediana e moda", area: "estatistica", image: "/media/visuais/editorial/nc-ficha-media-mediana-moda.svg", alt: "Exemplo 2, 3, 3, 7, 10: média 5, mediana 3 e moda 3", caption: "Média divide, mediana é o meio, moda é a que mais se repete." },
  { id: "nc-mapa-tres-idades", kind: "esquema", title: "Mapa das três idades dos documentos", area: "arquivologia", topic: "arq_ciclo", image: "/media/visuais/editorial/nc-mapa-tres-idades.svg", alt: "Idades corrente, intermediária e permanente dos documentos", caption: "Nem todo documento vira permanente; muitos são eliminados." },
  { id: "nc-mnemonico-malware", kind: "mnemonico", title: "Tipos de malware", area: "ti", topic: "ti_seg", image: "/media/visuais/editorial/nc-mnemonico-malware.svg", alt: "Vírus, worm, trojan, ransomware e spyware", caption: "Worm anda sozinho; vírus pega carona." },
  { id: "nc-mapa-analise-vinculos", kind: "esquema", title: "Mapa da análise de vínculos", area: "analise", topic: "ana_vinc", image: "/media/visuais/editorial/nc-mapa-analise-vinculos.svg", alt: "Vínculos entre pessoas, telefones, endereços, veículos e contas", caption: "Vínculo mostra relação, não culpa: confirme com a fonte." },
  { id: "nc-mnemonico-podc", kind: "mnemonico", title: "Funções da Administração: PODC", area: "adm", topic: "adm_funcoes", image: "/media/visuais/editorial/nc-mnemonico-podc.svg", alt: "Planejar, organizar, dirigir e controlar", caption: "PODC gira sem parar: planeja, organiza, dirige, controla." },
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
  { id: "analise", label: "Análise de Dados", color: "#e8b93c" },
  { id: "adm", label: "Noções de Administração", color: "#8c9ab0" },
];
