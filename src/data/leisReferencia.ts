/**
 * Leis citadas nos materiais de estudo e o que o aluno vê ao apontar a citação (ex.: "LC 105/2001").
 * Conteúdo conferido no texto oficial do Planalto (data em `conferido`) e redigido em palavras próprias:
 * serve para revisão, não substitui a leitura da lei. Só entra aqui lei cujo texto foi conferido na fonte.
 * Chave = tipo:número sem pontos (LC = lei complementar, L = lei ordinária, DL = decreto-lei).
 */
export interface LeiReferenciaSecao {
  titulo: string;
  itens: Array<[string, string]>;
}
export interface LeiReferencia {
  nome: string;
  ementa: string;
  url: string;
  conferido: string;
  secoes: LeiReferenciaSecao[];
}

const CONFERIDO = "07/12/2026";

export const LEIS_REFERENCIA: Record<string, LeiReferencia> = {
  "LC:105": {
    nome: "Lei Complementar 105/2001 — Sigilo das operações financeiras",
    ementa: "Dispõe sobre o sigilo das operações de instituições financeiras.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp105.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Não viola o sigilo (art. 1º, § 3º)",
        itens: [
          ["I", "Troca de dados cadastrais entre instituições financeiras, inclusive por centrais de risco, conforme normas do CMN e do Banco Central."],
          ["II", "Informação a órgãos de proteção ao crédito sobre emitentes de cheques sem fundos e devedores inadimplentes."],
          ["III", "Fornecimento de informações previstas no art. 11, § 2º, da Lei 9.311/1996."],
          ["IV", "Comunicação às autoridades de ilícitos penais ou administrativos, inclusive de operações com recursos de qualquer prática criminosa."],
          ["V", "Revelação com consentimento expresso do interessado."],
          ["VI", "Prestação de informações nas formas dos arts. 2º, 3º, 4º, 5º, 6º, 7º e 9º desta lei."],
          ["VII", "Dados financeiros e de pagamentos a gestores de bancos de dados, para formar histórico de crédito, nos termos de lei específica."],
          ["VIII", "Divulgação de beneficiários pessoas jurídicas e valores de incentivos tributários, financeiros ou creditícios."],
        ],
      },
      {
        titulo: "Crimes que permitem quebra do sigilo (art. 1º, § 4º)",
        itens: [
          ["Quando", "Em qualquer fase do inquérito ou do processo judicial, se for necessário para apurar:"],
          ["I a III", "Terrorismo; tráfico ilícito de drogas; contrabando ou tráfico de armas e munições."],
          ["IV a V", "Extorsão mediante sequestro; crimes contra o sistema financeiro nacional."],
          ["VI a VII", "Crimes contra a Administração Pública; crimes contra a ordem tributária e a previdência social."],
          ["VIII a IX", "Lavagem de dinheiro ou ocultação de bens, direitos e valores; crimes de organização criminosa."],
        ],
      },
      {
        titulo: "Outras regras que a banca cobra",
        itens: [
          ["Art. 3º", "Informações ordenadas pelo Judiciário ficam sob sigilo, com acesso restrito às partes, que não podem usá-las fora do processo. Comissão de inquérito administrativo precisa de autorização judicial prévia."],
          ["Art. 4º", "O Legislativo federal pode obter informações sigilosas quando necessárias, com aprovação prévia do plenário."],
          ["Art. 5º", "Informação à administração tributária limita-se à identificação dos titulares e aos montantes globais mensais."],
          ["Art. 6º", "Fiscos só examinam registros bancários com processo ou procedimento fiscal em curso e exame indispensável."],
          ["Art. 10", "Quebrar o sigilo fora dos casos autorizados é crime: reclusão de 1 a 4 anos e multa."],
        ],
      },
    ],
  },
  "L:9613": {
    nome: "Lei 9.613/1998 — Lavagem de dinheiro e COAF",
    ementa: "Crimes de lavagem ou ocultação de bens, direitos e valores; prevenção e criação do COAF.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9613.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "O crime (art. 1º)",
        itens: [
          ["Caput", "Ocultar ou dissimular origem, natureza, localização, movimentação ou propriedade de bens vindos de infração penal. Pena: reclusão de 3 a 10 anos e multa."],
          ["§ 1º e § 2º", "Também comete quem converte em ativos lícitos, adquire, guarda, movimenta ou transfere esses bens; usa-os na atividade econômica; ou integra grupo que sabe se dedicar a esses crimes."],
          ["§ 4º", "Pena aumenta de 1/3 a 2/3 se o crime é reiterado, por organização criminosa ou com ativo virtual."],
          ["§ 5º", "Delação espontânea: pena reduzida de 1 a 2/3, com possibilidade de perdão judicial ou pena restritiva de direitos."],
        ],
      },
      {
        titulo: "Processo e bens (arts. 2º a 8º)",
        itens: [
          ["Art. 2º", "Processo independe do da infração antecedente, mesmo cometida no exterior; bastam indícios dela. Rito dos crimes punidos com reclusão, juiz singular."],
          ["Art. 4º", "Juiz decreta apreensão ou sequestro de bens, direitos e valores que sejam instrumento, produto ou proveito do crime, ouvido o MP em 24 horas."],
          ["Art. 7º", "Efeitos da condenação: perda dos bens em favor da União (ou do Estado/DF) e interdição para função pública e direção de empresas obrigadas, pelo dobro da pena."],
        ],
      },
      {
        titulo: "Prevenção e comunicação ao COAF (arts. 9º a 16)",
        itens: [
          ["Art. 10", "Os obrigados identificam clientes, mantêm cadastro e registros por no mínimo 5 anos e registram transações acima do limite fixado pelo regulador, inclusive as que somadas no mês ultrapassem o limite (§ 3º)."],
          ["Art. 11", "Comunicação ao COAF em 24 horas, sem dar ciência ao cliente ou a terceiros. Comunicação de boa-fé não gera responsabilidade civil ou administrativa."],
          ["Art. 12", "Sanções administrativas: advertência; multa de até o dobro da operação, até o dobro do lucro ou até R$ 20 milhões; inabilitação de até 10 anos; cassação da autorização."],
          ["Art. 15", "O COAF comunica às autoridades competentes quando concluir pela existência de crime ou fundados indícios."],
        ],
      },
    ],
  },
  "L:13869": {
    nome: "Lei 13.869/2019 — Abuso de autoridade",
    ementa: "Define os crimes de abuso de autoridade.",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Base da lei (arts. 1º a 5º)",
        itens: [
          ["Art. 1º", "Exige dolo específico: prejudicar alguém, beneficiar a si ou a terceiro, ou agir por capricho ou satisfação pessoal. Divergência de interpretação da lei ou de avaliação de fatos e provas não é abuso."],
          ["Art. 2º", "Sujeito ativo: qualquer agente público, servidor ou não, de qualquer Poder e esfera, inclusive militares."],
          ["Art. 3º", "Ação penal pública incondicionada; cabe ação privada subsidiária se o MP não agir no prazo, com 6 meses para propô-la."],
          ["Art. 4º", "Efeitos: indenização do dano; inabilitação de 1 a 5 anos e perda do cargo (estes dependem de reincidência e de declaração motivada)."],
          ["Art. 5º", "Penas restritivas: prestação de serviços e suspensão do cargo de 1 a 6 meses, com perda de vencimentos."],
        ],
      },
      {
        titulo: "Crimes que mais interessam à polícia (arts. 9º a 25)",
        itens: [
          ["Art. 9º", "Decretar prisão manifestamente ilegal: 1 a 4 anos."],
          ["Art. 10", "Condução coercitiva manifestamente descabida ou sem intimação prévia: 1 a 4 anos."],
          ["Art. 12", "Deixar de comunicar prisão em flagrante no prazo legal: 6 meses a 2 anos (inclui não entregar a nota de culpa em 24h)."],
          ["Art. 13", "Constranger o preso a exibição pública, situação vexatória ou a produzir prova contra si ou terceiro: 1 a 4 anos."],
          ["Art. 15", "Constranger a depor, sob ameaça de prisão, quem deve guardar sigilo; e prosseguir interrogatório de quem optou pelo silêncio ou pediu advogado: 1 a 4 anos."],
          ["Art. 16", "Não se identificar, ou identificar-se falsamente, ao preso: 6 meses a 2 anos."],
          ["Art. 18", "Interrogatório policial durante o repouso noturno, salvo flagrante ou consentimento assistido: 6 meses a 2 anos."],
          ["Art. 20", "Impedir entrevista reservada do preso com o advogado: 6 meses a 2 anos."],
          ["Art. 22", "Invadir imóvel sem ordem judicial ou fora da lei: 1 a 4 anos. Busca domiciliar entre 21h e 5h também é abrangida, salvo socorro, flagrante ou desastre."],
          ["Art. 23", "Alterar artificiosamente o estado de lugar, coisa ou pessoa durante a investigação: 1 a 4 anos."],
          ["Art. 25", "Obter prova por meio manifestamente ilícito: 1 a 4 anos."],
        ],
      },
    ],
  },
  "L:9455": {
    nome: "Lei 9.455/1997 — Crimes de tortura",
    ementa: "Define os crimes de tortura.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Condutas (art. 1º) — reclusão de 2 a 8 anos",
        itens: [
          ["I", "Constranger com violência ou grave ameaça, causando sofrimento físico ou mental, para obter informação, declaração ou confissão; provocar ação ou omissão criminosa; ou por discriminação racial ou religiosa."],
          ["II", "Submeter quem está sob guarda, poder ou autoridade a intenso sofrimento, com violência ou grave ameaça, como castigo pessoal ou medida preventiva."],
          ["§ 1º", "Mesma pena para quem submete preso ou pessoa em medida de segurança a sofrimento por ato não previsto em lei ou não resultante de medida legal."],
          ["§ 2º", "Omissão de quem tinha o dever de evitar ou apurar: detenção de 1 a 4 anos."],
        ],
      },
      {
        titulo: "Resultado, aumentos e regras gerais",
        itens: [
          ["§ 3º", "Lesão grave ou gravíssima: reclusão de 4 a 10 anos. Morte: reclusão de 8 a 16 anos."],
          ["§ 4º", "Aumento de 1/6 a 1/3 se o agente é público; se a vítima é criança, gestante, pessoa com deficiência, adolescente ou idoso com mais de 60 anos; ou se há sequestro."],
          ["§ 5º", "Condenação causa perda do cargo e proibição de exercê-lo pelo dobro do prazo da pena."],
          ["§ 6º", "Inafiançável e insuscetível de graça ou anistia."],
          ["§ 7º", "Regime inicial fechado, salvo na omissão do § 2º."],
          ["Art. 2º", "Vale também para crime cometido fora do país, se a vítima é brasileira ou o agente está sob jurisdição brasileira."],
        ],
      },
    ],
  },
  "L:12037": {
    nome: "Lei 12.037/2009 — Identificação criminal",
    ementa: "Identificação criminal do civilmente identificado (art. 5º, LVIII, da CF).",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12037.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Regra e documentos (arts. 1º e 2º)",
        itens: [
          ["Regra", "Quem já foi civilmente identificado não é submetido à identificação criminal, salvo nos casos da lei."],
          ["Art. 2º", "Prova a identificação civil: carteira de identidade, carteira de trabalho, carteira profissional, passaporte, identificação funcional ou outro documento público que identifique o indiciado. Os documentos militares equivalem."],
        ],
      },
      {
        titulo: "Quando haverá identificação criminal (art. 3º)",
        itens: [
          ["I", "Documento com rasura ou indício de falsificação."],
          ["II", "Documento insuficiente para identificar plenamente o indiciado."],
          ["III", "Indiciado portando documentos de identidade distintos, com informações conflitantes."],
          ["IV", "Essencial às investigações, por despacho do juiz, de ofício ou a pedido da autoridade policial, do MP ou da defesa."],
          ["V", "Constarem de registros policiais nomes ou qualificações diferentes."],
          ["VI", "Estado de conservação, tempo de expedição ou local de expedição do documento impedir a identificação dos dados essenciais."],
          ["VII", "Após o recebimento da denúncia, em certos crimes graves (inciso incluído pela Lei 15.295/2025)."],
        ],
      },
      {
        titulo: "Como é feita e perfil genético (arts. 4º a 7º-C)",
        itens: [
          ["Art. 4º", "A autoridade evita constrangimento ao identificado."],
          ["Art. 5º", "Inclui datiloscopia (impressões digitais) e fotografia, juntadas aos autos. Nos casos dos incisos IV e VII do art. 3º, coleta-se também material biológico para perfil genético."],
          ["Art. 6º", "Antes do trânsito em julgado, não se pode mencionar a identificação criminal em atestados de antecedentes, exceto para o juízo criminal."],
          ["Art. 7º", "Sem denúncia, com rejeição ou absolvição, o acusado pode pedir retirada da foto, após arquivamento definitivo ou trânsito em julgado, provando a identificação civil."],
          ["Art. 7º-A", "O perfil genético é excluído do banco em caso de absolvição, ou, em condenação, a pedido, após 20 anos do cumprimento da pena."],
        ],
      },
    ],
  },
  "L:12830": {
    nome: "Lei 12.830/2013 — Investigação criminal pelo delegado de polícia",
    ementa: "Dispõe sobre a investigação criminal conduzida pelo delegado de polícia.",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12830.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "O que a lei estabelece",
        itens: [
          ["Art. 2º", "As funções de polícia judiciária e a apuração de infrações penais pelo delegado são de natureza jurídica, essenciais e exclusivas de Estado."],
          ["Art. 2º, § 1º", "O delegado conduz a investigação por inquérito policial ou outro procedimento previsto em lei, para apurar circunstâncias, materialidade e autoria."],
          ["Art. 2º, § 2º", "Durante a investigação, pode requisitar perícia, informações, documentos e dados que interessem à apuração."],
          ["Art. 2º, § 4º", "O inquérito só pode ser avocado ou redistribuído por superior hierárquico, por decisão fundamentada, por interesse público ou descumprimento de normas da corporação que prejudique a eficácia da investigação."],
          ["Art. 2º, § 5º", "A remoção do delegado só ocorre por ato fundamentado."],
          ["Art. 2º, § 6º", "O indiciamento é privativo do delegado, por ato fundamentado, com análise técnico-jurídica que indique autoria, materialidade e circunstâncias."],
          ["Art. 3º", "O cargo de delegado é privativo de bacharel em Direito, com tratamento protocolar igual ao de magistrados, defensores, membros do MP e advogados."],
        ],
      },
    ],
  },
  "L:7960": {
    nome: "Lei 7.960/1989 — Prisão temporária",
    ementa: "Dispõe sobre prisão temporária.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l7960.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Quando cabe (art. 1º)",
        itens: [
          ["I", "Quando imprescindível para as investigações do inquérito policial."],
          ["II", "Quando o indicado não tem residência fixa ou não fornece elementos para esclarecer sua identidade."],
          ["III", "Quando há fundadas razões de autoria ou participação em crimes como: homicídio doloso, sequestro ou cárcere privado, roubo, extorsão, extorsão mediante sequestro, estupro, epidemia com morte, envenenamento qualificado pela morte, associação criminosa, genocídio, tráfico de drogas, crimes contra o sistema financeiro e terrorismo."],
        ],
      },
      {
        titulo: "Prazo e procedimento (art. 2º)",
        itens: [
          ["Prazo", "5 dias, prorrogáveis por igual período em caso de extrema e comprovada necessidade. Para crimes hediondos e equiparados, 30 dias, prorrogáveis por 30 (Lei 8.072/1990, art. 2º, § 4º)."],
          ["Quem decreta", "O juiz, por representação da autoridade policial ou requerimento do MP. Na representação policial, o juiz ouve antes o MP."],
          ["Decisão", "Fundamentada, em 24 horas do recebimento da representação ou requerimento."],
          ["Soltura", "Findo o prazo, o preso é solto sem necessidade de nova ordem, salvo se já houver prorrogação ou prisão preventiva decretada."],
          ["Art. 3º", "Presos temporários ficam separados dos demais detentos."],
        ],
      },
    ],
  },
  "L:12527": {
    nome: "Lei 12.527/2011 — Lei de Acesso à Informação (LAI)",
    ementa: "Regula o acesso a informações previsto no art. 5º, XXXIII, da Constituição.",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Princípios e prazos",
        itens: [
          ["Art. 3º", "Publicidade é a regra e o sigilo, a exceção. Divulga-se informação de interesse público independentemente de solicitação."],
          ["Art. 11", "Se o acesso não for imediato, o órgão responde em até 20 dias, prorrogáveis por mais 10 com justificativa expressa."],
          ["Art. 15", "Recurso em 10 dias da ciência da negativa; a autoridade superior decide em 5 dias."],
        ],
      },
      {
        titulo: "Classificação do sigilo (art. 24)",
        itens: [
          ["Ultrassecreta", "Até 25 anos."],
          ["Secreta", "Até 15 anos."],
          ["Reservada", "Até 5 anos."],
          ["Regras", "Prazos contados da produção da informação; vencido o prazo, ela se torna pública. A decisão de classificar precisa conter assunto, fundamento, prazo e autoridade (art. 28)."],
        ],
      },
      {
        titulo: "Informação pessoal e responsabilidade",
        itens: [
          ["Art. 31", "Informações pessoais têm acesso restrito por até 100 anos da produção, a agentes autorizados e à própria pessoa. Divulgação a terceiros exige previsão legal ou consentimento expresso."],
          ["Art. 32", "É ilícito recusar ou retardar informação deliberadamente, fornecê-la incorreta, destruí-la ou impor sigilo para obter vantagem. As infrações da Lei 8.112/1990 são punidas, no mínimo, com suspensão."],
        ],
      },
    ],
  },
  "L:8159": {
    nome: "Lei 8.159/1991 — Política nacional de arquivos",
    ementa: "Dispõe sobre a política nacional de arquivos públicos e privados.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l8159.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Conceitos centrais",
        itens: [
          ["Art. 2º", "Arquivos são conjuntos de documentos produzidos ou recebidos por órgãos públicos, instituições e pessoas, em qualquer suporte."],
          ["Art. 3º", "Gestão documental: procedimentos técnicos da produção até o arquivamento nas fases corrente e intermediária, para eliminar ou recolher à guarda permanente."],
          ["Art. 8º", "Três idades: corrente (em andamento ou muito consultado), intermediária (pouco usado, aguardando eliminação ou recolhimento) e permanente (valor histórico, probatório e informativo, preservado definitivamente)."],
          ["Art. 9º", "A eliminação de documentos públicos depende de autorização da instituição arquivística pública da respectiva esfera."],
          ["Art. 10", "Documentos de valor permanente não podem ser alienados e não prescrevem."],
        ],
      },
      {
        titulo: "Estrutura",
        itens: [
          ["Art. 18", "O Arquivo Nacional gere e recolhe os documentos do Executivo federal e implementa a política nacional de arquivos."],
          ["Art. 26", "Cria o Conarq, órgão central do Sinar, vinculado ao Arquivo Nacional e presidido pelo seu Diretor-Geral."],
          ["Arts. 22 a 24", "Revogados pela Lei 12.527/2011 (LAI)."],
        ],
      },
    ],
  },
  "L:8072": {
    nome: "Lei 8.072/1990 — Crimes hediondos",
    ementa: "Dispõe sobre os crimes hediondos, nos termos do art. 5º, XLIII, da Constituição.",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l8072.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Crimes hediondos (art. 1º, consumados ou tentados)",
        itens: [
          ["I, I-B, I-C", "Homicídio em grupo de extermínio e homicídio qualificado; feminicídio; vicaricídio."],
          ["I-A", "Lesão corporal dolosa gravíssima ou seguida de morte contra agentes de segurança e outras autoridades listadas, ou nas dependências de escola."],
          ["II a IV", "Roubo com restrição de liberdade, com arma de fogo ou qualificado por lesão grave ou morte; extorsão qualificada; extorsão mediante sequestro."],
          ["V a VI", "Estupro e estupro de vulnerável."],
          ["VII a XII", "Epidemia com morte; falsificação de produto terapêutico ou medicinal; favorecimento da exploração sexual de criança, adolescente ou vulnerável; furto com explosivo; induzimento ao suicídio ou automutilação pela internet; sequestro de menor de 18 anos; tráfico de pessoas contra criança ou adolescente."],
          ["Par. único", "Genocídio; certos crimes do Estatuto do Desarmamento; organização criminosa voltada a crime hediondo, entre outros."],
        ],
      },
      {
        titulo: "Consequências (arts. 2º a 8º)",
        itens: [
          ["Art. 2º", "Hediondos, tortura, tráfico de drogas e terrorismo não admitem anistia, graça, indulto nem fiança. Regime inicial fechado."],
          ["Art. 2º, § 4º", "Prisão temporária de 30 dias, prorrogáveis por mais 30 em caso de extrema e comprovada necessidade."],
          ["Art. 8º", "Associação criminosa para praticar esses crimes tem pena de 3 a 6 anos."],
        ],
      },
    ],
  },
  "L:12850": {
    nome: "Lei 12.850/2013 — Organização criminosa",
    ementa: "Define organização criminosa e dispõe sobre a investigação criminal e os meios de obtenção da prova.",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12850.htm",
    conferido: CONFERIDO,
    secoes: [
      {
        titulo: "Conceito e crime (arts. 1º e 2º)",
        itens: [
          ["Art. 1º", "Associação de 4 ou mais pessoas, estruturalmente ordenada e com divisão de tarefas, ainda que informal, para obter vantagem por infrações com pena máxima superior a 4 anos ou de caráter transnacional."],
          ["Art. 2º", "Promover, constituir, financiar ou integrar: reclusão de 3 a 8 anos e multa. Aumento até metade se houver arma de fogo; aumento de 1/6 a 2/3 em hipóteses como criança ou adolescente, funcionário público e transnacionalidade."],
        ],
      },
      {
        titulo: "Meios de obtenção de prova (art. 3º)",
        itens: [
          ["Lista", "Colaboração premiada; captação ambiental; ação controlada; acesso a registros de ligações e dados cadastrais; interceptação telefônica e telemática; afastamento de sigilos financeiro, bancário e fiscal; infiltração de policiais; cooperação entre órgãos."],
        ],
      },
      {
        titulo: "Colaboração premiada e infiltração",
        itens: [
          ["Art. 4º", "Pode gerar perdão judicial, redução da pena em até 2/3 ou pena restritiva de direitos, se a colaboração for efetiva e voluntária e atingir algum dos resultados da lei. O juiz não participa da negociação do acordo."],
          ["Arts. 10 a 14", "Infiltração de policiais depende de autorização judicial, por até 6 meses, renováveis; na infiltração virtual o limite total é de 720 dias."],
          ["Art. 15", "Delegado e MP têm acesso, sem ordem judicial, apenas a dados cadastrais básicos: qualificação, filiação e endereço."],
        ],
      },
    ],
  },
};
