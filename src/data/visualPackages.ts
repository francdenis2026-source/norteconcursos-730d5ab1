import type { VisualCard } from "./visualCards";
import { CONCORDANCIA_CARDS } from "./visualConcordancia";
import { DIREITO_CARDS } from "./visualDireito";

/**
 * Pacotes de estudo do Investigador PC-AC: peças de texto interativas
 * (post-it, resumo interativo, fluxograma, tabela, checklist, exemplo
 * resolvido e lei comentada) organizadas por disciplina e assunto do
 * edital, na ordem de estudo de cada pacote. Conteúdo conferido antes
 * de publicar: prazo, artigo e fórmula só entram com certeza.
 */

const JURIDICAS: VisualCard[] = [
  {
    id: "pkg-const-dir-interativo-remedios",
    kind: "interativo",
    title: "Remédios constitucionais: qual cabe?",
    area: "const",
    topic: "const_dir",
    alt: "Perguntas rápidas para escolher entre habeas corpus, habeas data, mandado de segurança, mandado de injunção e ação popular, com a resposta logo abaixo de cada pergunta.",
    caption: "Plantão na delegacia: cinco pedidos, cinco remédios. Escolha pelo bem protegido, não pelo nome.",
    order: 1,
    body: [
      {
        h: "A cena: cinco pessoas no balcão da delegacia",
        p: "É noite de plantão em Rio Branco. Em poucos minutos, cinco pessoas chegam ao balcão com problemas diferentes: uma teme ser presa ilegalmente, outra quer corrigir um dado sobre ela num banco de dados público, a terceira teve um direito líquido e certo negado por uma autoridade, a quarta não consegue exercer um direito constitucional porque falta a norma que o regulamenta e a quinta quer anular um ato que lesa o patrimônio público. O Investigador não decide o remédio — mas precisa reconhecer, na hora, qual bem cada pessoa quer proteger.",
        steps: [
          "1. Ouça o problema e pergunte: o que está em risco — a liberdade, um dado pessoal, um direito líquido e certo, um direito sem norma ou o patrimônio público?",
          "2. Se é liberdade de ir e vir ameaçada por ilegalidade ou abuso, pense em habeas corpus.",
          "3. Se é informação sobre a própria pessoa em banco de dados público, pense em habeas data.",
          "4. Se houver direito líquido e certo ameaçado ou violado por ilegalidade ou abuso de poder, sem caber HC nem HD, pense em mandado de segurança.",
          "5. Se o problema é a falta da norma regulamentadora, pense em mandado de injunção; se é ato lesivo ao patrimônio público, em ação popular."
        ],
        qa: [
          {
            q: "Alguém está preso ou ameaçado de prisão por ilegalidade ou abuso de poder. Qual remédio protege a liberdade de locomoção?",
            a: "Habeas corpus (art. 5º, LXVIII). Ele protege a liberdade de ir e vir contra violência ou coação ilegal ou abusiva."
          },
          {
            q: "A pessoa quer conhecer ou corrigir informações sobre ela em banco de dados de entidade governamental ou de caráter público. Qual é o remédio?",
            a: "Habeas data (art. 5º, LXXII). Serve para conhecer informações do próprio impetrante e para retificar dados."
          },
          {
            q: "Há direito líquido e certo violado por autoridade pública, sem caber habeas corpus nem habeas data. Qual é o remédio?",
            a: "Mandado de segurança (art. 5º, LXIX). Exige direito líquido e certo e ato ilegal ou abusivo de autoridade pública ou de agente no exercício de atribuição do Poder Público."
          },
          {
            q: "Falta norma regulamentadora e isso inviabiliza um direito constitucional. Qual é o remédio?",
            a: "Mandado de injunção (art. 5º, LXXI). O problema é a omissão normativa total ou parcial que inviabiliza o exercício do direito, liberdade ou prerrogativa constitucional protegida."
          },
          {
            q: "Um cidadão quer anular ato lesivo ao patrimônio público ou ao meio ambiente. Qual é o remédio?",
            a: "Ação popular (art. 5º, LXXIII). Qualquer cidadão é parte legítima; em regra, não paga custas nem sucumbência, salvo má-fé comprovada."
          }
        ]
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha clássica: mandado de segurança não protege liberdade de locomoção nem dado pessoal — ele é residual. Havendo prisão ou ameaça à liberdade, é habeas corpus; havendo dado do próprio impetrante, é habeas data."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca troca os nomes e mantém a situação: decore pelo bem protegido (liberdade, informação, direito líquido e certo, falta de norma, patrimônio público).",
          "Confira o inciso de cada remédio no art. 5º antes de marcar — a ordem dos incisos não é a ordem de estudo."
        ]
      }
    ]
  },
  {
    id: "pkg-const-dir-postit-hc-hd-ms",
    kind: "postit",
    title: "Pegadinha: HC × HD × MS",
    area: "const",
    topic: "const_dir",
    alt: "Post-it de alerta diferenciando habeas corpus para liberdade de locomoção, habeas data para informações pessoais e mandado de segurança para direito líquido e certo residual.",
    caption: "Não escolha pelo nome bonito: escolha pelo bem protegido.",
    order: 3,
    body: [
      {
        h: "Não confunda",
        items: [
          "HC: liberdade de locomoção ameaçada ou atingida.",
          "HD: informação sobre o próprio impetrante em registro ou banco de dados público ou de caráter público.",
          "MS: direito líquido e certo não protegido por HC nem por HD."
        ],
        alert: "Se a questão falar em prisão ou ameaça à liberdade de ir e vir, não é mandado de segurança: é habeas corpus. O MS é residual em relação ao HC e ao HD."
      }
    ]
  },
  {
    id: "pkg-const-dir-ficha-remedios",
    kind: "ficha",
    title: "Ficha: remédios constitucionais",
    area: "const",
    topic: "const_dir",
    alt: "Ficha de revisão com os cinco remédios constitucionais do artigo quinto, o inciso de cada um e a situação em que cada um é usado.",
    caption: "Cinco remédios, cinco situações. Decore pela situação, não só pelo nome.",
    order: 4,
    body: [
      {
        h: "Para revisar em 1 minuto",
        items: [
          "Habeas corpus — art. 5º, LXVIII: liberdade de locomoção.",
          "Mandado de segurança — art. 5º, LXIX: direito líquido e certo, quando não cabe HC nem HD.",
          "Mandado de injunção — art. 5º, LXXI: falta de norma regulamentadora que inviabiliza direito constitucional.",
          "Habeas data — art. 5º, LXXII: conhecer ou retificar informações do impetrante em banco de dados governamental ou de caráter público.",
          "Ação popular — art. 5º, LXXIII: cidadão contra ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente ou ao patrimônio histórico e cultural."
        ],
        alert: "A ordem dos incisos não segue a ordem em que os remédios costumam ser estudados. Confira sempre o inciso antes de marcar."
      }
    ]
  },
  {
    id: "pkg-const-dir-lei-art5",
    kind: "lei",
    title: "Lei comentada: art. 5º que cai na prova",
    area: "const",
    topic: "const_dir",
    alt: "Trechos comentados dos incisos LIV, LV, LVI e LXIII do artigo quinto da Constituição, sobre devido processo legal, contraditório e ampla defesa, provas ilícitas e direitos do preso.",
    caption: "Quatro incisos clássicos de prova para investigador: processo, defesa, prova ilícita e silêncio do preso.",
    order: 5,
    body: [
      {
        h: "Art. 5º, LIV — devido processo legal",
        p: "“Ninguém será privado da liberdade ou de seus bens sem o devido processo legal.” Sem processo válido, não há privação legítima de liberdade nem de bens."
      },
      {
        h: "Art. 5º, LV — contraditório e ampla defesa",
        p: "“Aos litigantes, em processo judicial ou administrativo, e aos acusados em geral são assegurados o contraditório e ampla defesa, com os meios e recursos a ela inerentes.” Vale também no processo administrativo, não só no judicial."
      },
      {
        h: "Art. 5º, LVI — provas ilícitas",
        p: "“São inadmissíveis, no processo, as provas obtidas por meios ilícitos.” Prova obtida ilicitamente não pode ser usada no processo."
      },
      {
        h: "Art. 5º, LXIII — direitos do preso",
        p: "“O preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado.” Permanecer calado é direito do preso, e ele deve ser informado disso."
      }
    ]
  },
  {
    id: "pkg-const-seg-esquema-art144",
    kind: "esquema",
    title: "Esquema: órgãos do art. 144",
    area: "const",
    topic: "const_seg",
    alt: "Esquema com os seis grupos de órgãos de segurança pública listados no artigo 144 da Constituição, da polícia federal às polícias penais.",
    caption: "Memorize os incisos I a VI do caput do art. 144, sem confundir essa lista com o reconhecimento das guardas municipais no sistema de segurança pública.",
    order: 2,
    body: [
      {
        h: "Art. 144, caput — a lista",
        items: [
          "I — polícia federal;",
          "II — polícia rodoviária federal;",
          "III — polícia ferroviária federal;",
          "IV — polícias civis;",
          "V — polícias militares e corpos de bombeiros militares;",
          "VI — polícias penais federal, estaduais e distrital."
        ],
        alert: "As guardas municipais estão previstas no § 8º, e não nos incisos I a VI do caput. Isso não exclui sua integração ao sistema de segurança pública, reconhecida pelo STF na ADPF 995."
      }
    ]
  },
  {
    id: "pkg-const-seg-postit-policia-civil-militar-federal",
    kind: "postit",
    title: "Pegadinha: polícia civil × militar × federal",
    area: "const",
    topic: "const_seg",
    alt: "Post-it diferenciando polícia civil como polícia judiciária estadual, polícia militar como polícia ostensiva e polícia federal nas atribuições da União.",
    caption: "Civil apura, militar faz policiamento ostensivo, federal atua nas atribuições da União.",
    order: 3,
    body: [
      {
        h: "Quem faz o quê",
        items: [
          "Polícia civil: polícia judiciária e apuração de infrações penais, exceto as militares, ressalvada a competência da União (art. 144, § 4º). Dirigida por delegado de polícia de carreira.",
          "Polícia militar: polícia ostensiva e preservação da ordem pública (art. 144, § 5º).",
          "Polícia federal: apura infrações contra a ordem política e social ou em detrimento de bens, serviços e interesses da União, entre outras atribuições do art. 144, § 1º."
        ],
        alert: "A banca troca os papéis: “polícia ostensiva” é PM, não PC. “Polícia judiciária” estadual é PC, dirigida por delegado de carreira."
      }
    ]
  },
  {
    id: "pkg-const-seg-fluxograma-quem-apura",
    kind: "fluxograma",
    title: "Fluxograma: quem apura o quê",
    area: "const",
    topic: "const_seg",
    alt: "Fluxograma de decisão para identificar qual polícia apura uma infração penal conforme seja atribuição da União, infração militar ou infração comum estadual.",
    caption: "Pergunte nesta ordem: é da União? É militar? Se não, em regra é da polícia civil.",
    order: 5,
    body: [
      {
        h: "Caminho da decisão",
        steps: [
          "A infração atinge bens, serviços ou interesses da União, ou é daquelas previstas para a polícia federal no art. 144, § 1º? Então apura a polícia federal.",
          "É infração penal militar? Então não é da polícia civil: a apuração das infrações militares fica fora da atribuição da PC (art. 144, § 4º).",
          "Não é caso da União nem infração militar? Em regra, a apuração é da polícia civil, como polícia judiciária do estado.",
          "Precisa de policiamento ostensivo e preservação da ordem pública na rua? Isso é função da polícia militar, não é apuração em inquérito."
        ],
        alert: "Não confunda prender em flagrante na rua com apurar em inquérito. A função de polícia judiciária e de apuração, no estado, é da polícia civil."
      }
    ]
  },
  {
    id: "pkg-dadm-princ-interativo-limpe",
    kind: "interativo",
    title: "Princípios LIMPE: teste rápido",
    area: "dadm",
    topic: "dadm_princ",
    alt: "Perguntas e respostas sobre os princípios da administração pública do artigo 37 da Constituição, legalidade, impessoalidade, moralidade, publicidade e eficiência.",
    caption: "Um plantão, cinco tentações: o LIMPE do art. 37 aparece na fila, no sigilo e no desperdício.",
    order: 1,
    body: [
      {
        h: "A cena: a manhã em que o LIMPE apareceu na delegacia",
        p: "O Investigador chega para o plantão e, antes do primeiro café, a rotina testa os cinco princípios: um conhecido pede para furar a fila do atendimento, alguém sugere um ato “porque seria conveniente” mesmo sem base na lei, um documento some da vista do público sem hipótese de sigilo e a viatura fica parada por desperdício de recurso. Cada situação aponta para um princípio do art. 37, caput — a pergunta é qual.",
        steps: [
          "1. Alguém quer privilégio pessoal? Pense em impessoalidade.",
          "2. Querem agir sem autorização da lei, só por conveniência? Pense em legalidade.",
          "3. Querem esconder o ato sem hipótese legal de sigilo? Pense em publicidade.",
          "4. O serviço é legal, mas lento, caro e desperdiçador? Pense em eficiência.",
          "5. E guarde a lista inteira: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência."
        ],
        qa: [
          {
            q: "Quais são os cinco princípios expressos no art. 37, caput, da Constituição?",
            a: "Legalidade, impessoalidade, moralidade, publicidade e eficiência — o LIMPE."
          },
          {
            q: "Agente público favorece um parente usando o cargo. Qual princípio é atingido de forma mais direta?",
            a: "Impessoalidade: a administração deve tratar todos sem privilégio pessoal. A moralidade também pode ser atingida, mas o favoritismo pessoal aponta primeiro para a impessoalidade."
          },
          {
            q: "A administração age só porque “achou conveniente”, sem base na lei. Qual princípio foi violado?",
            a: "Legalidade: a administração só pode agir conforme a lei autoriza ou determina."
          },
          {
            q: "Ato administrativo é mantido escondido sem nenhuma hipótese legal de sigilo. Qual princípio foi violado?",
            a: "Publicidade: a regra é dar publicidade aos atos administrativos; sigilo é exceção prevista em lei."
          },
          {
            q: "Serviço público lento, caro e com desperdício, mesmo sendo legal. Qual princípio cobra resultado e bom uso dos recursos?",
            a: "Eficiência: a administração deve buscar bons resultados com qualidade e sem desperdício."
          }
        ]
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: favoritismo pessoal atinge primeiro a impessoalidade — a moralidade também pode ser atingida, mas não apague a impessoalidade da resposta. E sigilo sem base legal não é “prudência”: fere a publicidade."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca apresenta a situação e pede o princípio: ligue cada cena ao princípio antes de ler as alternativas.",
          "Os cinco são expressos no art. 37, caput: LIMPE. Princípio que não está na sigla pode existir, mas não é um dos cinco expressos."
        ]
      }
    ]
  },
  {
    id: "pkg-dadm-princ-postit-publicidade-sigilo",
    kind: "postit",
    title: "Pegadinha: publicidade × sigilo",
    area: "dadm",
    topic: "dadm_princ",
    alt: "Post-it explicando que publicidade é a regra na administração pública e sigilo é exceção, como o sigilo imprescindível à segurança da sociedade e do Estado.",
    caption: "Regra: publicidade. Exceção: sigilo previsto em lei.",
    order: 3,
    body: [
      {
        h: "Não inverta a regra",
        items: [
          "Publicidade é princípio expresso do art. 37, caput: os atos administrativos devem ser públicos.",
          "Sigilo só aparece como exceção, nas hipóteses previstas em lei.",
          "Exemplo constitucional: informações cujo sigilo seja imprescindível à segurança da sociedade e do Estado podem ser ressalvadas (art. 5º, XXXIII)."
        ],
        alert: "Alternativa que diz “a administração pode manter sigilo sempre que julgar conveniente” está errada: sigilo precisa de base legal, não de conveniência do agente."
      }
    ]
  },
  {
    id: "pkg-dadm-princ-comparativo-legalidade",
    kind: "comparativo",
    title: "Comparativo: legalidade para a administração × particular",
    area: "dadm",
    topic: "dadm_princ",
    alt: "Comparativo entre a legalidade estrita da administração pública, que só faz o que a lei permite, e a liberdade do particular, que faz tudo o que a lei não proíbe.",
    caption: "Administração: só o que a lei permite. Particular: tudo o que a lei não proíbe.",
    order: 5,
    body: [
      {
        h: "A diferença que a banca cobra",
        table: {
          head: ["", "Administração pública", "Particular"],
          rows: [
            ["Regra", "Só pode fazer o que a lei autoriza ou determina", "Pode fazer tudo o que a lei não proíbe"],
            ["Base", "Princípio da legalidade (art. 37, caput)", "Liberdade: ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de lei (art. 5º, II)"],
            ["Se a lei silencia", "Em regra, não pode agir sem autorização legal", "Em regra, pode agir"],
            ["Exemplo", "Criar uma exigência nova ao cidadão sem lei: não pode", "Abrir um negócio lícito sem proibição legal: pode"]
          ]
        }
      },
      {
        h: "Veredito",
        p: "Na dúvida, pergunte quem está agindo: se é a administração, precisa de lei autorizando; se é o particular, só a proibição legal o impede. Silêncio da lei trava o Estado e libera o cidadão."
      }
    ]
  },
  {
    id: "pkg-dadm-atos-fluxograma-requisitos",
    kind: "fluxograma",
    title: "Fluxograma: requisitos do ato administrativo",
    area: "dadm",
    topic: "dadm_atos",
    alt: "Fluxograma de conferência dos cinco requisitos do ato administrativo, competência, finalidade, forma, motivo e objeto, resumidos no mnemônico COFIFOMOB.",
    caption: "Confira na ordem COFIFOMOB: Competência, Finalidade, Forma, Motivo e Objeto.",
    order: 5,
    body: [
      {
        h: "Confira um por um",
        steps: [
          "Competência: quem praticou o ato tinha poder legal para isso?",
          "Finalidade: o ato busca o fim de interesse público previsto na lei, e não um fim pessoal?",
          "Forma: o ato seguiu a forma e o procedimento exigidos?",
          "Motivo: o fato e o fundamento jurídico que justificam o ato existem de verdade?",
          "Objeto: o conteúdo do ato é lícito, possível e determinado ou determinável?"
        ],
        alert: "Mnemônico: CO-FI-FO-MO-OB. Se um requisito falha, o ato tem um vício — veja a tabela de elementos × vício."
      }
    ]
  },
  {
    id: "pkg-dadm-atos-tabela-elementos-vicio",
    kind: "tabela",
    title: "Tabela: elementos × vício do ato",
    area: "dadm",
    topic: "dadm_atos",
    alt: "Tabela relacionando cada requisito do ato administrativo ao vício correspondente, como incompetência, desvio de finalidade, vício de forma, motivo falso e objeto ilícito.",
    caption: "Cada requisito quebrado gera um vício com nome próprio. A banca troca os nomes.",
    order: 5,
    body: [
      {
        h: "Elemento quebrado, vício nomeado",
        table: {
          head: ["Requisito", "Vício típico", "Exemplo simples"],
          rows: [
            ["Competência", "Incompetência", "Servidor pratica ato que a lei atribui a outra autoridade"],
            ["Finalidade", "Desvio de finalidade", "Usar o poder do cargo para perseguir desafeto"],
            ["Forma", "Vício de forma", "Ato que exigia forma escrita é praticado sem ela"],
            ["Motivo", "Motivo inexistente ou falso", "Punir alegando falta que nunca aconteceu"],
            ["Objeto", "Objeto ilícito ou impossível", "Ordenar algo proibido por lei ou impossível de cumprir"]
          ]
        },
        alert: "Motivo declarado que não existe derruba o ato: é a teoria dos motivos determinantes — a administração fica vinculada ao motivo que apresentou."
      }
    ]
  },
  {
    id: "pkg-dadm-atos-postit-discricionario-arbitrario",
    kind: "postit",
    title: "Pegadinha: ato discricionário × arbitrário",
    area: "dadm",
    topic: "dadm_atos",
    alt: "Post-it diferenciando ato discricionário, com margem de escolha dentro da lei, de ato arbitrário, praticado fora da lei e inválido.",
    caption: "Discricionário é liberdade dentro da lei. Arbitrário é fora da lei.",
    order: 3,
    body: [
      {
        h: "Não confunda",
        items: [
          "Ato discricionário: a lei deixa margem de escolha ao agente, que decide por conveniência e oportunidade, dentro dos limites legais.",
          "Ato arbitrário: o agente age fora da lei ou contra a lei. É ato inválido, não é “discricionariedade”."
        ],
        alert: "Mesmo no ato discricionário, competência, finalidade e forma continuam vinculadas à lei. A margem de escolha não autoriza perseguição nem favorecimento."
      }
    ]
  },
  {
    id: "pkg-penal-ip-interativo-inquerito",
    kind: "interativo",
    title: "Inquérito policial: prazos e características",
    area: "penal",
    topic: "penal_ip",
    alt: "Perguntas e respostas sobre prazos do inquérito policial no Código de Processo Penal, sua natureza inquisitiva, sigilo, forma escrita e impossibilidade de arquivamento pela autoridade policial.",
    caption: "Flagrante na madrugada, relógio correndo: 10 dias com preso, 30 com solto (CPP, art. 10).",
    order: 1,
    body: [
      {
        h: "A cena: o flagrante que pôs o relógio para correr",
        p: "De madrugada, uma prisão em flagrante chega à delegacia e o Investigador ajuda a montar os autos: tudo por escrito, com o sigilo necessário para não atrapalhar a apuração. No quadro da sala, alguém anota o prazo do inquérito — e outro colega pergunta se, sem elementos, a polícia pode simplesmente arquivar o caso. É nessa rotina que moram as características que a prova cobra.",
        steps: [
          "1. Chegou o flagrante: o investigado está preso — o prazo geral do CPP é o mais curto.",
          "2. Se o investigado estivesse solto, com ou sem fiança, o prazo geral seria o mais longo.",
          "3. Registre tudo por escrito e preserve o sigilo necessário à elucidação do fato.",
          "4. Lembre que investigação não é processo: não há contraditório pleno como no juízo.",
          "5. Ao final, a autoridade policial não arquiva os autos por conta própria."
        ],
        qa: [
          {
            q: "Qual é o prazo do inquérito no CPP quando o investigado está preso em flagrante ou preventivamente?",
            a: "10 dias (CPP, art. 10). É o prazo clássico cobrado em prova."
          },
          {
            q: "E quando o investigado está solto, com ou sem fiança?",
            a: "30 dias (CPP, art. 10). Leis especiais podem prever prazos próprios, mas o prazo geral do CPP é 10 dias preso e 30 dias solto."
          },
          {
            q: "No inquérito valem contraditório e ampla defesa como no processo judicial?",
            a: "Não da mesma forma. O inquérito é procedimento inquisitivo, de investigação: serve para apurar a infração e sua autoria, sem o contraditório pleno do processo."
          },
          {
            q: "A autoridade policial pode mandar arquivar o inquérito?",
            a: "Não. O CPP, art. 17, diz que a autoridade policial não poderá mandar arquivar os autos do inquérito."
          },
          {
            q: "O inquérito é oral ou escrito? E é sigiloso?",
            a: "É escrito: todas as peças são reduzidas a escrito e rubricadas pela autoridade (CPP, art. 9º). A autoridade assegura o sigilo necessário à elucidação do fato ou exigido pelo interesse da sociedade (CPP, art. 20)."
          }
        ]
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: trocar os prazos (10 e 30) e dizer que o delegado pode arquivar o inquérito. O CPP, art. 17, veda o arquivamento pela autoridade policial."
      },
      {
        h: "O que a banca cobra",
        items: [
          "Prazo geral do CPP, art. 10: 10 dias com investigado preso, 30 dias com investigado solto — leis especiais podem ter prazos próprios.",
          "Características cobradas juntas: escrito (art. 9º), sigiloso (art. 20), inquisitivo e indisponível para a polícia (art. 17)."
        ]
      }
    ]
  },
  {
    id: "pkg-penal-ip-postit-dispensavel-indiciamento",
    kind: "postit",
    title: "Pegadinha: inquérito é dispensável? E o indiciamento?",
    area: "penal",
    topic: "penal_ip",
    alt: "Post-it explicando que o inquérito policial é dispensável quando já há elementos suficientes para a ação penal e que o indiciamento é ato privativo e fundamentado do delegado.",
    caption: "Inquérito ajuda a acusação, mas não é condição obrigatória para ela existir.",
    order: 3,
    body: [
      {
        h: "Duas ideias que caem juntas",
        items: [
          "O inquérito é dispensável: se já houver elementos suficientes de autoria e materialidade, o Ministério Público pode oferecer denúncia sem inquérito. Ele é peça de investigação, não requisito da ação penal.",
          "Indiciamento é ato privativo do delegado de polícia, fundamentado, a partir de análise técnico-jurídica dos fatos (Lei 12.830/2013, art. 2º, § 6º).",
          "Indiciar não é condenar: é apontar, na investigação, quem aparece como provável autor, com base nos indícios colhidos."
        ],
        alert: "Alternativa que diz “sem inquérito não há denúncia” está errada. E indiciamento não é ato do investigador nem do Ministério Público: é do delegado."
      }
    ]
  },
  {
    id: "pkg-penal-ip-fluxograma-caminho-mp",
    kind: "fluxograma",
    title: "Fluxograma: do fato ao Ministério Público",
    area: "penal",
    topic: "penal_ip",
    alt: "Fluxograma do caminho do inquérito policial, da notícia do crime à instauração, diligências, indiciamento, relatório e remessa ao Ministério Público.",
    caption: "Notícia do crime → instauração → diligências → relatório → Ministério Público decide.",
    order: 5,
    body: [
      {
        h: "Caminho do inquérito",
        steps: [
          "Chega a notícia do crime à delegacia, por comunicação da vítima, de testemunha, de outro órgão ou por prisão em flagrante.",
          "O delegado instaura o inquérito, em regra por portaria, ou a partir do auto de prisão em flagrante.",
          "São feitas as diligências: oitivas, perícias, buscas autorizadas, apreensões e demais apurações para esclarecer fato e autoria.",
          "Havendo indícios suficientes de autoria, o delegado pode indiciar o investigado, de forma fundamentada.",
          "Encerrada a apuração, o delegado faz o relatório do que foi apurado e remete os autos ao Ministério Público.",
          "O Ministério Público avalia: oferece denúncia, pede novas diligências ou promove o arquivamento, conforme os elementos reunidos."
        ],
        alert: "Quem decide o destino do caso ao final da investigação é o Ministério Público, titular da ação penal pública — não a autoridade policial."
      }
    ]
  },
  {
    id: "pkg-penal-ip-ficha-caracteristicas",
    kind: "ficha",
    title: "Ficha: características do inquérito",
    area: "penal",
    topic: "penal_ip",
    alt: "Ficha de revisão com as características do inquérito policial nos artigos quarto a vigésimo terceiro do Código de Processo Penal, como ser escrito, sigiloso, inquisitivo e indisponível para a autoridade policial.",
    caption: "Inquérito (CPP, arts. 4º a 23): escrito, sigiloso, inquisitivo e dispensável.",
    order: 4,
    body: [
      {
        h: "Para revisar em 1 minuto",
        items: [
          "Finalidade: apurar a infração penal e sua autoria (CPP, art. 4º).",
          "Escrito: peças reduzidas a escrito e rubricadas pela autoridade (CPP, art. 9º).",
          "Sigiloso: sigilo necessário à elucidação do fato ou ao interesse da sociedade (CPP, art. 20).",
          "Inquisitivo: investigação sem contraditório pleno; contraditório e ampla defesa plenos são do processo.",
          "Indisponível para a polícia: a autoridade policial não pode mandar arquivar os autos (CPP, art. 17).",
          "Dispensável: havendo elementos suficientes, a denúncia pode ser oferecida sem inquérito.",
          "Prazo geral: 10 dias com investigado preso e 30 dias com investigado solto (CPP, art. 10)."
        ]
      }
    ]
  },
  {
    id: "pkg-penal-crime-esquema-teoria",
    kind: "esquema",
    title: "Esquema: teoria do crime",
    area: "penal",
    topic: "penal_crime",
    alt: "Esquema da teoria do crime em três degraus, fato típico, ilicitude e culpabilidade, com os elementos de cada degrau e onde entram as excludentes.",
    caption: "Crime = fato típico + ilícito + culpável. Faltou um degrau, não há crime.",
    order: 2,
    body: [
      {
        h: "Os três degraus",
        items: [
          "1. Fato típico: conduta, resultado, nexo causal e tipicidade — o fato se encaixa na descrição da lei penal.",
          "2. Ilicitude (antijuridicidade): o fato típico é contrário ao direito, salvo se houver causa de justificação, como legítima defesa (CP, art. 23).",
          "3. Culpabilidade: o agente é imputável, tinha potencial consciência da ilicitude e era exigível conduta diversa dele."
        ],
        alert: "A análise é em escada: primeiro tipicidade, depois ilicitude, depois culpabilidade. Excludente de ilicitude não é a mesma coisa que excludente de culpabilidade."
      }
    ]
  },
  {
    id: "pkg-penal-crime-mnemonico-excludentes-ilicitude",
    kind: "mnemonico",
    title: "Mnemônico: excludentes de ilicitude",
    area: "penal",
    topic: "penal_crime",
    alt: "Mnemônico ELEE para as quatro excludentes de ilicitude do artigo 23 do Código Penal, estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito.",
    caption: "ELEE: Estado de necessidade, Legítima defesa, Estrito cumprimento do dever legal, Exercício regular de direito.",
    order: 3,
    body: [
      {
        h: "ELEE — CP, art. 23",
        items: [
          "E — Estado de necessidade;",
          "L — Legítima defesa;",
          "E — Estrito cumprimento do dever legal;",
          "E — Exercício regular de direito."
        ],
        alert: "Presente uma excludente do art. 23, não há crime, porque falta ilicitude. Mas quem age com excesso doloso ou culposo responde pelo excesso (CP, art. 23, parágrafo único)."
      }
    ]
  },
  {
    id: "pkg-penal-crime-comparativo-dolo-culpa",
    kind: "comparativo",
    title: "Comparativo: dolo × culpa",
    area: "penal",
    topic: "penal_crime",
    alt: "Comparativo entre crime doloso e culposo conforme o artigo 18 do Código Penal, com dolo direto e eventual, e culpa por imprudência, negligência ou imperícia.",
    caption: "Dolo: quis ou assumiu o risco. Culpa: imprudência, negligência ou imperícia (CP, art. 18).",
    order: 5,
    body: [
      {
        h: "CP, art. 18",
        table: {
          head: ["", "Dolo", "Culpa"],
          rows: [
            ["Ideia central", "O agente quis o resultado ou assumiu o risco de produzi-lo", "O agente deu causa ao resultado por imprudência, negligência ou imperícia"],
            ["Formas", "Dolo direto: quis o resultado. Dolo eventual: assumiu o risco", "Imprudência: agir sem cautela. Negligência: deixar de agir com cuidado. Imperícia: falta de habilidade técnica"],
            ["Regra de punição", "É a regra: crime, em princípio, é doloso", "Só é punido quando a lei prevê expressamente a forma culposa (CP, art. 18, parágrafo único)"]
          ]
        }
      },
      {
        h: "Veredito",
        p: "Quis ou assumiu o risco: dolo. Deu causa por imprudência, negligência ou imperícia: culpa — e culpa só é punida quando a lei prevê expressamente a forma culposa."
      }
    ]
  },
  {
    id: "pkg-penal-crime-postit-erro-tipo-proibicao",
    kind: "postit",
    title: "Pegadinha: erro de tipo × erro de proibição",
    area: "penal",
    topic: "penal_crime",
    alt: "Post-it diferenciando erro de tipo, que exclui o dolo, de erro de proibição, que trata da consciência da ilicitude e pode isentar ou diminuir a pena.",
    caption: "Erro de tipo: errou sobre o fato. Erro de proibição: errou sobre ser proibido.",
    order: 3,
    body: [
      {
        h: "Não confunda",
        items: [
          "Erro de tipo (CP, art. 20): o agente se engana sobre elemento do tipo penal, por exemplo, sobre o que está fazendo. Exclui o dolo; pode restar punição por culpa, se a lei previr a forma culposa.",
          "Erro de proibição (CP, art. 21): o agente sabe o que faz, mas se engana sobre a ilicitude, achando que a conduta é permitida. Se o erro é inevitável, isenta de pena; se evitável, diminui a pena de um sexto a um terço."
        ],
        alert: "Desconhecer a lei não é desculpa: o desconhecimento da lei é inescusável (CP, art. 21). Erro de proibição é engano sobre a ilicitude do fato concreto, não simples “não sabia que existia a lei”."
      }
    ]
  },
  {
    id: "pkg-penal-crime-tabela-causas-exclusao",
    kind: "tabela",
    title: "Tabela: causas de exclusão por degrau",
    area: "penal",
    topic: "penal_crime",
    alt: "Tabela das causas de exclusão separadas por degrau da teoria do crime, tipicidade, ilicitude e culpabilidade, com os artigos do Código Penal.",
    caption: "Cada excludente mora em um degrau: tipicidade, ilicitude ou culpabilidade.",
    order: 5,
    body: [
      {
        h: "Onde cada causa atua",
        table: {
          head: ["Degrau", "Causa de exclusão", "Base"],
          rows: [
            ["Tipicidade", "Erro de tipo: exclui o dolo", "CP, art. 20"],
            ["Ilicitude", "Estado de necessidade, legítima defesa, estrito cumprimento do dever legal, exercício regular de direito", "CP, art. 23"],
            ["Culpabilidade", "Inimputabilidade por doença mental ou desenvolvimento mental incompleto ou retardado, com incapacidade total de entender o caráter ilícito ou de se determinar", "CP, art. 26"],
            ["Culpabilidade", "Menor de 18 anos: penalmente inimputável", "CP, art. 27"],
            ["Culpabilidade", "Coação irresistível ou estrita obediência a ordem não manifestamente ilegal de superior", "CP, art. 22"],
            ["Culpabilidade", "Erro de proibição inevitável: isenta de pena", "CP, art. 21"]
          ]
        },
        alert: "Embriaguez voluntária ou culposa não exclui a imputabilidade (CP, art. 28, II). Só a embriaguez completa, de caso fortuito ou força maior, com incapacidade total, isenta de pena (CP, art. 28, § 1º)."
      }
    ]
  },
  {
    id: "pkg-leginst-lc-interativo-pc-acre",
    kind: "interativo",
    title: "Polícia Civil do Acre: teste rápido",
    area: "leginst",
    topic: "leginst_lc",
    alt: "Perguntas e respostas sobre a Polícia Civil do Acre, sua lei complementar estadual 129 de 2004, direção por delegado de carreira e função de polícia judiciária.",
    caption: "Primeiro dia na PC-AC: quem dirige, quem apura e quem faz o policiamento ostensivo.",
    order: 1,
    body: [
      {
        h: "A cena: o primeiro dia do Investigador na PC-AC",
        p: "No primeiro dia de lotação, o Investigador ouve três frases no corredor: “quem manda aqui é o delegado de carreira”, “nossa função é polícia judiciária, apurar infração penal” e “policiamento ostensivo na rua é com a PM”. Um colega ainda pergunta qual lei organiza a Polícia Civil do Acre. Quem separa essas quatro informações não cai na troca de papéis que a banca adora.",
        steps: [
          "1. Pergunte pela lei da casa: no Acre, é lei complementar estadual.",
          "2. Pergunte quem dirige: delegado de polícia de carreira, não nomeação livre.",
          "3. Pergunte qual é a função: polícia judiciária e apuração de infrações penais, exceto as militares.",
          "4. Pergunte quem faz o ostensivo: polícia militar — não confunda as funções."
        ],
        qa: [
          {
            q: "Qual é a lei complementar estadual que organiza a Polícia Civil do Acre?",
            a: "A Lei Complementar estadual nº 129/2004. Guarde o número e o ano: 129/2004."
          },
          {
            q: "Quem dirige a polícia civil?",
            a: "Delegado de polícia de carreira, conforme a Constituição (art. 144, § 4º). Não é cargo de livre nomeação de qualquer pessoa."
          },
          {
            q: "Qual é a função constitucional da polícia civil?",
            a: "Exercer as funções de polícia judiciária e apurar as infrações penais, exceto as militares, ressalvada a competência da União (art. 144, § 4º)."
          },
          {
            q: "Policiamento ostensivo e preservação da ordem pública são funções de qual polícia?",
            a: "Da polícia militar (art. 144, § 5º). A polícia civil apura infrações penais; não confunda as funções."
          }
        ]
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: atribuir policiamento ostensivo à Polícia Civil ou dizer que ela é dirigida por oficial da PM. Ostensivo é PM (art. 144, § 5º); PC é polícia judiciária dirigida por delegado de carreira (art. 144, § 4º)."
      },
      {
        h: "O que a banca cobra",
        items: [
          "Guarde o trio: LC 129/2004 organiza a PC do Acre, delegado de carreira dirige, polícia judiciária apura.",
          "A banca inverte PC e PM: confira sempre quem apura e quem faz o policiamento ostensivo."
        ]
      }
    ]
  },
  {
    id: "pkg-leginst-lc-postit-pc-acre",
    kind: "postit",
    title: "Post-it: Polícia Civil do Acre sem confusão",
    area: "leginst",
    topic: "leginst_lc",
    alt: "Post-it com os pontos seguros sobre a Polícia Civil do Acre, lei complementar 129 de 2004, direção por delegado de carreira e apuração de infrações penais exceto militares.",
    caption: "LC 129/2004 + delegado de carreira + polícia judiciária. Esse trio resolve a questão.",
    order: 3,
    body: [
      {
        h: "Fixe o trio",
        items: [
          "Lei: Lei Complementar estadual nº 129/2004 organiza a Polícia Civil do Acre.",
          "Direção: delegado de polícia de carreira.",
          "Função: polícia judiciária e apuração de infrações penais, exceto as militares, ressalvada a competência da União."
        ],
        alert: "Se a alternativa disser que a PC-AC faz policiamento ostensivo como função típica, ou que é dirigida por oficial da PM, está trocando a polícia civil pela militar."
      }
    ]
  },
  {
    id: "pkg-leginst-lc-ficha-funcao-constitucional",
    kind: "ficha",
    title: "Ficha: função constitucional da polícia civil",
    area: "leginst",
    topic: "leginst_lc",
    alt: "Ficha de revisão da função constitucional da polícia civil no artigo 144, parágrafo quarto, e de sua lei de organização no Acre, a lei complementar 129 de 2004.",
    caption: "Art. 144, § 4º, da Constituição + LC 129/2004 no Acre.",
    order: 4,
    body: [
      {
        h: "Para revisar em 1 minuto",
        items: [
          "Dirigida por delegados de polícia de carreira (art. 144, § 4º).",
          "Incumbe-lhe, ressalvada a competência da União, as funções de polícia judiciária.",
          "Apura as infrações penais, exceto as militares.",
          "No Acre, sua organização é tratada pela Lei Complementar estadual nº 129/2004.",
          "Polícia ostensiva e preservação da ordem pública são da polícia militar (art. 144, § 5º), não da civil."
        ]
      }
    ]
  },
  {
    id: "pkg-leginst-lon-resumo-lei-14735",
    kind: "resumo",
    title: "Resumo: Lei 14.735/2023, Lei Orgânica Nacional das Polícias Civis",
    area: "leginst",
    topic: "leginst_lon",
    alt: "Resumo geral da lei federal 14.735 de 2023, a Lei Orgânica Nacional das Polícias Civis, que estabelece normas gerais para as polícias civis dos estados e do Distrito Federal.",
    caption: "Lei federal de 2023 com normas gerais para as polícias civis de todo o país.",
    order: 1,
    body: [
      {
        h: "A ideia geral",
        p: "A Lei nº 14.735/2023 é a Lei Orgânica Nacional das Polícias Civis: uma lei federal que estabelece normas gerais sobre a organização e o funcionamento das polícias civis dos estados e do Distrito Federal.",
        items: [
          "É lei nacional: vale como diretriz geral para as polícias civis do país, e não só para o Acre.",
          "Trata de temas gerais da instituição, como sua organização, suas competências e a carreira policial civil, em nível de norma geral.",
          "Cada estado continua organizando sua polícia civil por lei própria, respeitadas as normas gerais nacionais.",
          "No Acre, a lei estadual de referência continua sendo a Lei Complementar nº 129/2004, lida em conjunto com a lei nacional."
        ],
        alert: "Estude a Lei 14.735/2023 pela ideia geral e pelos temas, sem decorar artigo isolado fora de contexto. Número de artigo só marque se tiver certeza."
      }
    ]
  },
  {
    id: "pkg-leginst-lon-postit-nacional-x-acre",
    kind: "postit",
    title: "Pegadinha: lei nacional × LC 129/2004 do Acre",
    area: "leginst",
    topic: "leginst_lon",
    alt: "Post-it diferenciando a lei federal 14.735 de 2023, de normas gerais nacionais, da lei complementar estadual 129 de 2004, que organiza a Polícia Civil do Acre.",
    caption: "14.735/2023 é nacional e geral. 129/2004 é estadual e organiza a PC do Acre.",
    order: 3,
    body: [
      {
        h: "Não troque as leis",
        items: [
          "Lei nº 14.735/2023: lei federal, Lei Orgânica Nacional das Polícias Civis, com normas gerais para todo o país.",
          "Lei Complementar nº 129/2004: lei estadual do Acre, que organiza a Polícia Civil acreana."
        ],
        alert: "A banca adora inverter: chamar a LC 129/2004 de “lei nacional” ou a Lei 14.735/2023 de “lei do Acre”. Confira quem editou a lei: União ou estado."
      }
    ]
  },
  {
    id: "pkg-leginst-lon-checklist-leitura",
    kind: "checklist",
    title: "Checklist: como ler a Lei 14.735/2023",
    area: "leginst",
    topic: "leginst_lon",
    alt: "Checklist de estudo para ler a Lei Orgânica Nacional das Polícias Civis separando normas gerais nacionais da organização estadual da Polícia Civil do Acre.",
    caption: "Leia separando o que é norma geral nacional do que é organização estadual.",
    order: 6,
    body: [
      {
        h: "Antes de decorar, organize",
        check: [
          "Li a ementa e confirmei: é a Lei Orgânica Nacional das Polícias Civis, lei federal de 2023.",
          "Separei o que é norma geral nacional do que cada estado organiza por lei própria.",
          "Anotei os temas gerais da lei: organização, competências e carreira policial civil.",
          "Comparei com a LC 129/2004 do Acre sem confundir uma lei com a outra.",
          "Marquei os pontos em que a lei nacional e a lei estadual tratam do mesmo tema.",
          "Evitei decorar número de artigo sem conferir o texto da lei."
        ]
      }
    ]
  }
];

const BASICAS: VisualCard[] = [
  // ---------- PORTUGUÊS / port_reg (crase) ----------
  {
    id: "pkg-port-crase-interativo",
    kind: "interativo",
    title: "Crase: tem ou não tem?",
    area: "port",
    topic: "port_reg",
    alt: "Exercício interativo de crase com respostas comentadas",
    caption: "Redigindo o relatório: às 8h, a estudar, a ela, a pessoas, à noite e a pé — só alguns levam crase.",
    order: 1,
    body: [
      {
        h: "A cena: o relatório que o Investigador precisou revisar",
        p: "Fim de plantão: o Investigador revisa o relatório antes de entregar. Chegou às 8 horas, começou a ouvir as testemunhas, entregou o documento a ela, referiu-se a pessoas da sala e saiu à noite, a pé. Em cada “a” ele precisa decidir: tem crase ou não? A regra é uma só — crase é a fusão da preposição “a” com o artigo “a(s)” — e o teste é trocar a palavra feminina por uma masculina: se virar “ao”, há crase, como em “vou à feira” → “vou ao mercado”.",
        steps: [
          "1. Hora determinada no relatório (“chegamos ___ 8 horas”): desconfie de crase.",
          "2. Antes de verbo (“começou ___ estudar”): nunca há crase.",
          "3. Antes de pronome pessoal (“entreguei ___ ela”): nunca há crase.",
          "4. “A” no singular antes de palavra no plural (“refiro-me ___ pessoas”): sem crase.",
          "5. Locução feminina (“saiu ___ noite”) leva crase; palavra masculina (“voltou ___ pé”), não."
        ],
        qa: [
          { q: "“Chegamos ___ 8 horas.” Tem crase?", a: "Sim: “às 8 horas”. Hora determinada leva crase." },
          { q: "“Ele começou ___ estudar cedo.” Tem crase?", a: "Não: “a estudar”. Nunca há crase antes de verbo." },
          { q: "“Entreguei o documento ___ ela.” Tem crase?", a: "Não: “a ela”. Nunca há crase antes de pronome pessoal." },
          { q: "“Refiro-me ___ pessoas da sala.” Tem crase?", a: "Não: “a pessoas”. “A” no singular antes de palavra no plural não tem crase." },
          { q: "“Saímos ___ noite e voltamos ___ pé.”", a: "“À noite” (locução feminina, com crase) e “a pé” (palavra masculina, sem crase)." },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: colocar crase antes de verbo ou de pronome pessoal só porque a frase “parece formal”. Crase não é enfeite: é preposição + artigo."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca cobra o caso concreto, não a definição: aplique o teste do “ao” em cada alternativa.",
          "Hora determinada e locuções femininas levam crase; verbo, pronome pessoal e palavra masculina, nunca."
        ]
      }
    ],
  },
  {
    id: "pkg-port-crase-pegadinhas",
    kind: "postit",
    title: "Pegadinhas da crase",
    area: "port",
    topic: "port_reg",
    alt: "Post-it com as pegadinhas mais cobradas de crase",
    caption: "Sem crase: a partir de, dia a dia, cara a cara. Com crase: à frente de, à noite, às 14h — e o bife à milanesa.",
    order: 3,
    body: [
      {
        h: "Sem crase (a banca adora)",
        items: [
          "“A partir de hoje” — sem crase.",
          "“Dia a dia”, “cara a cara”, “frente a frente” — palavras repetidas, sem crase.",
          "“A distância” indeterminada: “Ele observava a distância.”",
          "Antes de verbo: “Começou a chover.”",
        ],
        alert: "Exceção famosa: “à moda de” implícito leva crase mesmo antes de masculino — “bife à milanesa” (= à moda milanesa).",
      },
      {
        h: "Com crase (não esqueça)",
        items: [
          "“À frente de” (diferente de “frente a frente”).",
          "Locuções femininas: à noite, à esquerda, às vezes, à medida que.",
          "Hora determinada: às 14h, à meia-noite.",
        ],
      },
    ],
  },
  {
    id: "pkg-port-crase-checklist",
    kind: "checklist",
    title: "Revisão da crase em 1 minuto",
    area: "port",
    topic: "port_reg",
    alt: "Checklist de revisão rápida das regras de crase",
    caption: "Passe por cada item antes da prova.",
    order: 6,
    body: [
      {
        h: "Confira se você domina",
        check: [
          "Crase = preposição “a” + artigo “a(s)” (ou “a” + “aquele/aquela/aquilo”).",
          "Teste do “ao”: trocou por masculino e virou “ao”, tem crase.",
          "Nunca antes de verbo, palavra masculina ou pronome pessoal.",
          "Hora determinada e locuções femininas levam crase.",
          "Facultativo: antes de nome próprio feminino e de possessivo feminino singular (“à minha casa” / “a minha casa”).",
          "“A partir de”, “dia a dia” e “cara a cara” nunca levam crase.",
        ],
      },
    ],
  },

  // ---------- RACIOCÍNIO LÓGICO / rl_prop ----------
  {
    id: "pkg-rl-negacao-todo",
    kind: "postit",
    title: "Negação do “todo” não é “nenhum”",
    area: "rl",
    topic: "rl_prop",
    alt: "Post-it sobre a negação correta de proposições com todo",
    caption: "“Todos passaram” se nega com “algum não passou” — nunca com “nenhum passou”.",
    order: 3,
    body: [
      {
        h: "Um contraexemplo derruba o “todo”",
        p: "Negar “Todo A é B” é dizer que existe pelo menos um A que não é B: “Algum A não é B”.",
        items: [
          "“Todos os alunos passaram.” → “Algum aluno não passou.”",
          "Nunca negue “todo” com “nenhum”: “nenhum” é o contrário extremo, não a negação.",
          "Negação de “nenhum A é B” → “Algum A é B”.",
          "Negação de “algum A é B” → “Nenhum A é B”.",
        ],
        alert: "Para derrubar um “todo”, basta um contraexemplo. É isso que a negação expressa.",
      },
    ],
  },
  {
    id: "pkg-rl-negar-fluxo",
    kind: "fluxograma",
    title: "Como negar qualquer proposição",
    area: "rl",
    topic: "rl_prop",
    alt: "Fluxograma de passos para negar proposições compostas",
    caption: "Identifique o conectivo e aplique a regra dele.",
    order: 5,
    body: [
      {
        h: "Passo a passo",
        steps: [
          "Ache o conectivo principal da proposição.",
          "Se for “e”: vire “ou” e negue as duas partes. ¬(p ∧ q) = ¬p ∨ ¬q.",
          "Se for “ou”: vire “e” e negue as duas partes. ¬(p ∨ q) = ¬p ∧ ¬q.",
          "Se for “se p, então q”: mantenha p, troque por “e” e negue q. ¬(p → q) = p ∧ ¬q (regra do MANÉ).",
          "Se tiver “todo/algum/nenhum”: troque o quantificador e negue o predicado conforme o caso.",
          "Confira: a negação deve ser verdadeira exatamente quando a original é falsa.",
        ],
        alert: "Negar “se… então” nunca gera outro “se… então”. Se a alternativa tiver “se”, está errada.",
      },
    ],
  },
  {
    id: "pkg-rl-negacoes-checklist",
    kind: "checklist",
    title: "Negações e equivalências: revisão",
    area: "rl",
    topic: "rl_prop",
    alt: "Checklist de negações e equivalências lógicas",
    caption: "O kit mínimo de proposições para a prova.",
    order: 6,
    body: [
      {
        h: "Confira se você domina",
        check: [
          "De Morgan: negar “e” vira “ou”; negar “ou” vira “e” — negando as duas partes.",
          "MANÉ: ¬(p → q) = p ∧ ¬q.",
          "Contrapositiva: “se p, então q” equivale a “se não q, então não p”.",
          "“Se p, então q” também equivale a “não p ou q”.",
          "Negação de “todo” é “algum… não”; de “nenhum” é “algum”; de “algum” é “nenhum”.",
          "Dupla negação volta ao original: ¬(¬p) = p.",
        ],
      },
    ],
  },

  // ---------- INFORMÁTICA / info_win ----------
  {
    id: "pkg-info-atalhos-interativo",
    kind: "interativo",
    title: "Atalhos do Windows: você sabe?",
    area: "info",
    topic: "info_win",
    alt: "Exercício interativo de atalhos de teclado do Windows",
    caption: "Saindo para a diligência: bloquear, achar o arquivo, limpar a tela e capturar a prova — sem mouse.",
    order: 1,
    body: [
      {
        h: "A cena: cinco minutos para sair em diligência",
        p: "O telefone toca: é para sair em diligência agora. O Investigador precisa bloquear o computador sem fechar o relatório, achar uma pasta, esconder as janelas abertas, destravar um programa que congelou, capturar parte da tela e alternar entre o relatório e a planilha. Quem sabe o atalho pelo efeito resolve em segundos — e é pelo efeito que a banca pergunta.",
        steps: [
          "1. Vai sair da sala? Bloqueie a sessão sem fechar nada.",
          "2. Precisa de um arquivo? Abra o Explorador de Arquivos direto.",
          "3. Quer ver a área de trabalho? Minimize as janelas de uma vez.",
          "4. Programa travou? Abra o Gerenciador de Tarefas direto.",
          "5. Precisa recortar parte da tela ou alternar de janela? Há atalho para os dois."
        ],
        qa: [
          { q: "Qual atalho bloqueia o computador sem fechar os programas?", a: "Win + L. Bloqueia a sessão e exige senha para voltar; nada é fechado." },
          { q: "Qual atalho abre o Explorador de Arquivos?", a: "Win + E." },
          { q: "Qual atalho mostra a área de trabalho, minimizando as janelas?", a: "Win + D." },
          { q: "Qual atalho abre o Gerenciador de Tarefas direto?", a: "Ctrl + Shift + Esc." },
          { q: "Qual atalho recorta parte da tela (ferramenta de captura)?", a: "Win + Shift + S." },
          { q: "Qual atalho alterna entre janelas abertas?", a: "Alt + Tab." },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: Win + L bloqueia a sessão e pede senha para voltar — não desliga o computador nem fecha os programas."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca descreve o efeito (“bloqueia sem fechar”, “mostra a área de trabalho”) e pede a tecla: estude o par efeito → atalho.",
          "Os seis desta cena são os mais cobrados: Win+L, Win+E, Win+D, Ctrl+Shift+Esc, Win+Shift+S e Alt+Tab."
        ]
      }
    ],
  },
  {
    id: "pkg-info-winl-postit",
    kind: "postit",
    title: "Win + L não desliga o PC",
    area: "info",
    topic: "info_win",
    alt: "Post-it explicando que Win mais L apenas bloqueia a sessão",
    caption: "Win + L: tela de login na hora, programas abertos esperando a senha. Não desliga, não fecha nada.",
    order: 3,
    body: [
      {
        h: "O que o Win + L faz",
        items: [
          "Bloqueia a sessão: volta à tela de login.",
          "Programas e arquivos abertos continuam rodando.",
          "Ao digitar a senha, você volta exatamente de onde parou.",
        ],
        alert: "Pegadinha: a alternativa “encerra os programas e desliga” descreve desligar/logoff, não o Win + L.",
      },
    ],
  },
  {
    id: "pkg-info-atalhos-ficha",
    kind: "ficha",
    title: "Ficha: atalhos essenciais do Windows",
    area: "info",
    topic: "info_win",
    alt: "Ficha resumida dos atalhos essenciais do Windows",
    caption: "Os atalhos que mais caem, agrupados por função.",
    order: 4,
    body: [
      {
        h: "Sistema e janelas",
        items: [
          "Win + L — bloquear a sessão.",
          "Win + D — mostrar/ocultar a área de trabalho.",
          "Win + E — Explorador de Arquivos.",
          "Win + I — Configurações.",
          "Win + R — Executar.",
          "Alt + Tab — alternar janelas; Win + Tab — Visão de Tarefas.",
          "Win + setas — encaixar a janela nas laterais/cantos.",
        ],
      },
      {
        h: "Edição e arquivos",
        items: [
          "Ctrl + C / X / V — copiar, recortar, colar.",
          "Ctrl + Z — desfazer; Ctrl + Y — refazer.",
          "Ctrl + A — selecionar tudo; Ctrl + F — buscar.",
          "F2 — renomear o item selecionado.",
          "Shift + Delete — excluir sem passar pela Lixeira.",
        ],
      },
    ],
  },
  {
    id: "pkg-info-windows-checklist",
    kind: "checklist",
    title: "Windows para a prova: revisão",
    area: "info",
    topic: "info_win",
    alt: "Checklist de revisão de Windows para concurso",
    caption: "Confira os pontos que a banca mais explora.",
    order: 6,
    body: [
      {
        h: "Confira se você domina",
        check: [
          "Win + L bloqueia; não desliga nem fecha programas.",
          "Delete manda para a Lixeira; Shift + Delete exclui direto.",
          "Ctrl + Shift + Esc abre o Gerenciador de Tarefas.",
          "Win + Shift + S captura parte da tela.",
          "Extensão indica o tipo do arquivo (.docx, .xlsx, .pdf, .zip).",
          "A Lixeira guarda itens excluídos do disco local até ser esvaziada.",
        ],
      },
    ],
  },

  // ---------- REALIDADE DO ACRE / acre_soc ----------
  {
    id: "pkg-acre-resex-esquema",
    kind: "esquema",
    title: "RESEX e os povos da floresta",
    area: "acre",
    topic: "acre_soc",
    alt: "Esquema sobre reservas extrativistas e povos da floresta no Acre",
    caption: "A ideia central: conservar a floresta mantendo quem vive dela.",
    order: 2,
    body: [
      {
        h: "O que é uma RESEX",
        p: "Reserva Extrativista é uma unidade de conservação de uso sustentável: protege a floresta e garante o modo de vida das populações tradicionais extrativistas.",
        items: [
          "Quem vive nela: seringueiros, castanheiros, ribeirinhos e outras populações tradicionais.",
          "Atividades típicas: coleta de borracha e castanha-do-pará, agricultura de subsistência e criação de pequenos animais.",
          "A terra é pública; as comunidades têm o direito de uso dos recursos de forma sustentável.",
          "Objetivo duplo: conservar a natureza e proteger meios de vida e cultura dessas populações.",
        ],
      },
      {
        h: "Ligação com o Acre",
        p: "O modelo nasceu da luta dos seringueiros acreanos, liderada por Chico Mendes, contra o desmatamento para abertura de pastagens. Os “empates” eram protestos pacíficos em que seringueiros se colocavam diante das motosserras para impedir a derrubada.",
      },
    ],
  },
  {
    id: "pkg-acre-chico-mnemonico",
    kind: "mnemonico",
    title: "Chico Mendes: 88 caiu, 90 nasceu",
    area: "acre",
    topic: "acre_soc",
    alt: "Mnemônico com as datas de Chico Mendes e da RESEX",
    caption: "Duas datas que a banca cobra juntas.",
    order: 3,
    body: [
      {
        h: "“88 caiu, 90 nasceu”",
        items: [
          "88 — caiu: em 1988, Chico Mendes é assassinado em 22 de dezembro, em Xapuri (AC).",
          "90 — nasceu: em 1990, é criada a Reserva Extrativista Chico Mendes, entre as primeiras RESEX do país.",
          "88 antes de 90: ele não viu a reserva pronta — morreu antes da criação.",
        ],
        alert: "O ICMBio (Instituto Chico Mendes de Conservação da Biodiversidade) leva o nome dele em homenagem e cuida das unidades de conservação federais.",
      },
    ],
  },
  {
    id: "pkg-acre-pegadinha-postit",
    kind: "postit",
    title: "Pegadinha: RESEX não é proteção integral",
    area: "acre",
    topic: "acre_soc",
    alt: "Post-it sobre a diferença entre RESEX e unidades de proteção integral",
    caption: "RESEX: gente morando e extraindo com controle. Parque nacional: proteção integral, sem moradores.",
    order: 3,
    body: [
      {
        h: "Não confunda",
        items: [
          "RESEX = uso sustentável: população tradicional mora e extrai de forma controlada.",
          "Parque nacional = proteção integral: em regra, não admite moradores nem exploração direta.",
          "Alternativa que diz “na RESEX é proibida qualquer atividade humana” está errada.",
        ],
        alert: "Pegadinha: chamar a RESEX de proteção integral. Na RESEX a população tradicional mora e extrai de forma controlada; proibição geral de moradores e de exploração direta é a marca do parque nacional.",
      },
    ],
  },
  {
    id: "pkg-acre-ficha",
    kind: "ficha",
    title: "Ficha: Realidade do Acre",
    area: "acre",
    topic: "acre_soc",
    alt: "Ficha resumida de fatos seguros sobre o Acre e os povos da floresta",
    caption: "O essencial, sem número duvidoso.",
    order: 4,
    body: [
      {
        h: "Fatos para guardar",
        items: [
          "Capital: Rio Branco. Xapuri é a cidade ligada à história de Chico Mendes.",
          "Economia florestal histórica: borracha (seringais) e castanha-do-pará.",
          "Povos da floresta: seringueiros, indígenas, ribeirinhos e castanheiros.",
          "Chico Mendes: seringueiro e sindicalista; assassinado em 22/12/1988, em Xapuri.",
          "RESEX Chico Mendes: criada em 1990, unidade de conservação de uso sustentável.",
          "“Empates”: forma pacífica de resistência dos seringueiros ao desmatamento.",
        ],
      },
    ],
  },

  // ---------- CONTABILIDADE / cont_dem ----------
  {
    id: "pkg-cont-bp-dre-interativo",
    kind: "interativo",
    title: "BP × DRE: foto ou filme?",
    area: "contabilidade",
    topic: "cont_dem",
    alt: "Exercício interativo comparando Balanço Patrimonial e DRE",
    caption: "Documentos da empresa na mesa: o BP é a foto da data; a DRE, o filme do período.",
    order: 1,
    body: [
      {
        h: "A cena: os documentos contábeis sobre a mesa do Investigador",
        p: "Numa apuração envolvendo uma empresa, dois documentos chegam à mesa do Investigador: um mostra o que a empresa tinha e devia numa data; o outro mostra receitas, custos, despesas e o resultado de um período. Confundir os dois é confundir posição com desempenho — foto com filme.",
        steps: [
          "1. Pergunte: isto mostra um momento ou um período?",
          "2. Momento (foto): ativo, passivo e patrimônio líquido — é o Balanço Patrimonial.",
          "3. Período (filme): receitas, custos, despesas e lucro ou prejuízo — é a DRE.",
          "4. O lucro líquido nasce na DRE e depois entra no patrimônio líquido do BP.",
          "5. Caixa, estoques e fornecedores são posição: moram no BP."
        ],
        qa: [
          { q: "Qual demonstração é uma “foto” em uma data?", a: "O Balanço Patrimonial (BP): mostra ativo, passivo e patrimônio líquido em um determinado momento." },
          { q: "Qual demonstração é um “filme” de um período?", a: "A DRE: mostra receitas, custos, despesas e o lucro ou prejuízo apurado no período." },
          { q: "Onde aparece o lucro líquido do exercício?", a: "Ele é apurado na DRE e depois incorporado ao patrimônio líquido no BP." },
          { q: "Caixa, estoques e dívidas com fornecedores aparecem onde?", a: "No BP: caixa e estoques no ativo; fornecedores no passivo." },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: dizer que o lucro “está no BP” como se nascesse lá. Ele é apurado na DRE e incorporado ao patrimônio líquido no BP."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca troca foto e filme: BP = posição em uma data; DRE = desempenho em um período.",
          "Item de posição (caixa, estoque, dívida) vai ao BP; receita e despesa do período vão à DRE."
        ]
      }
    ],
  },
  {
    id: "pkg-cont-caixa-competencia",
    kind: "postit",
    title: "Caixa × competência",
    area: "contabilidade",
    topic: "cont_dem",
    alt: "Post-it diferenciando regime de caixa e regime de competência",
    caption: "Vendeu a prazo em dezembro e recebeu em janeiro: competência diz dezembro; caixa diz janeiro.",
    order: 3,
    body: [
      {
        h: "Fato gerador × dinheiro na mão",
        items: [
          "Competência: reconhece pelo fato gerador, mesmo sem pagar/receber. Vendeu a prazo em dezembro → receita de dezembro.",
          "Caixa: reconhece só quando o dinheiro entra ou sai.",
          "A contabilidade societária usa, em regra, o regime de competência.",
        ],
        alert: "Pegadinha: “recebeu em janeiro, logo é receita de janeiro” só vale no regime de caixa.",
      },
    ],
  },
  {
    id: "pkg-cont-liquidez-tabela",
    kind: "tabela",
    title: "Índices de liquidez: as 4 fórmulas",
    area: "contabilidade",
    topic: "cont_dem",
    alt: "Tabela com as fórmulas dos índices de liquidez",
    caption: "Todas medem capacidade de pagar dívidas; muda o que entra na conta.",
    order: 5,
    body: [
      {
        h: "Fórmulas",
        table: {
          head: ["Índice", "Fórmula", "Ideia"],
          rows: [
            ["Liquidez corrente", "AC / PC", "Curto prazo completo"],
            ["Liquidez seca", "(AC − estoques) / PC", "Sem depender de vender estoque"],
            ["Liquidez imediata", "Disponibilidades / PC", "Só o que já é dinheiro/aplicação imediata"],
            ["Liquidez geral", "(AC + RLP) / (PC + PNC)", "Curto + longo prazo"],
          ],
        },
        p: "AC = ativo circulante; PC = passivo circulante; RLP = realizável a longo prazo; PNC = passivo não circulante. Índice maior que 1 indica folga naquela comparação, mas sozinho não prova saúde financeira.",
      },
    ],
  },
  {
    id: "pkg-cont-demonstracoes-checklist",
    kind: "checklist",
    title: "Demonstrações contábeis: revisão",
    area: "contabilidade",
    topic: "cont_dem",
    alt: "Checklist de revisão das demonstrações contábeis",
    caption: "BP, DRE e companhia, sem confundir os papéis.",
    order: 6,
    body: [
      {
        h: "Confira se você domina",
        check: [
          "BP: posição patrimonial em uma data (ativo, passivo, PL).",
          "DRE: resultado do período (receitas − custos − despesas).",
          "DFC: entradas e saídas de caixa e equivalentes.",
          "Regime de competência reconhece pelo fato gerador, não pelo pagamento.",
          "Liquidez seca exclui estoques; imediata usa só disponibilidades.",
          "Lucro apurado na DRE alimenta o patrimônio líquido no BP.",
        ],
      },
    ],
  },

  // ---------- CONTABILIDADE / cont_conc ----------
  {
    id: "pkg-cont-ativo-passivo-pl",
    kind: "comparativo",
    title: "Ativo × Passivo × Patrimônio Líquido",
    area: "contabilidade",
    topic: "cont_conc",
    alt: "Comparativo entre ativo, passivo e patrimônio líquido",
    caption: "Três blocos, três perguntas diferentes.",
    order: 5,
    body: [
      {
        h: "Compare",
        table: {
          head: ["Bloco", "Pergunta", "Exemplos"],
          rows: [
            ["Ativo", "O que a empresa tem e controla?", "Caixa, estoques, máquinas, direitos a receber"],
            ["Passivo", "O que ela deve a terceiros?", "Fornecedores, empréstimos, salários a pagar"],
            ["Patrimônio líquido", "O que sobra para os sócios?", "Capital social, reservas, lucros acumulados"],
          ],
        },
        p: "Ativo fica do lado esquerdo do balanço; passivo e PL, do lado direito.",
      },
      {
        h: "Veredito",
        p: "Ativo é o que a empresa tem, passivo é o que ela deve a terceiros e patrimônio líquido é o que sobra para os sócios: PL = Ativo − Passivo."
      }
    ],
  },
  {
    id: "pkg-cont-equacao-mnemonico",
    kind: "mnemonico",
    title: "Equação patrimonial: tenho = devo + é meu",
    area: "contabilidade",
    topic: "cont_conc",
    alt: "Mnemônico da equação patrimonial",
    caption: "A fórmula que organiza todo o balanço.",
    order: 3,
    body: [
      {
        h: "“O que tenho = o que devo + o que é meu”",
        items: [
          "T — Tenho (Ativo): tudo o que a empresa tem e controla.",
          "D — Devo (Passivo): o que a empresa deve a terceiros.",
          "M — É meu (Patrimônio Líquido): Ativo = Passivo + PL, logo PL = Ativo − Passivo. Exemplo: ativo de R$ 100 e passivo de R$ 60 → PL de R$ 40.",
        ],
        alert: "O balanço sempre fecha: se os dois lados não batem, há erro de lançamento ou de classificação.",
      },
    ],
  },
  {
    id: "pkg-cont-pl-negativo-postit",
    kind: "postit",
    title: "Patrimônio líquido negativo existe",
    area: "contabilidade",
    topic: "cont_conc",
    alt: "Post-it sobre patrimônio líquido negativo, o passivo a descoberto",
    caption: "Quando as dívidas superam os bens e direitos.",
    order: 3,
    body: [
      {
        h: "Dívida maior que o bem: PL abaixo de zero",
        p: "Se o passivo for maior que o ativo, o PL fica negativo: é o chamado passivo a descoberto.",
        items: [
          "Exemplo: ativo R$ 80, passivo R$ 100 → PL = −R$ 20.",
          "Sinal de alerta grave: prejuízos acumulados consumiram o capital dos sócios.",
          "PL negativo não significa, por si só, falência decretada — é um sinal contábil de insolvência patrimonial.",
        ],
        alert: "Pegadinha: dizer que PL negativo é impossível ou que já significa falência decretada. Ele existe — é o passivo a descoberto — e sinaliza insolvência patrimonial, sem decretar falência por si só.",
      },
    ],
  },
  {
    id: "pkg-cont-conceitos-ficha",
    kind: "ficha",
    title: "Ficha: conceitos fundamentais",
    area: "contabilidade",
    topic: "cont_conc",
    alt: "Ficha resumida dos conceitos fundamentais de contabilidade",
    caption: "A base para não errar o resto da matéria.",
    order: 4,
    body: [
      {
        h: "Conceitos",
        items: [
          "Patrimônio: conjunto de bens, direitos e obrigações de uma entidade.",
          "Ativo: bens e direitos controlados, com expectativa de benefício futuro.",
          "Passivo: obrigações com terceiros.",
          "Patrimônio líquido: diferença entre ativo e passivo; pertence aos sócios.",
          "Receita aumenta o PL; despesa diminui o PL.",
          "Contas patrimoniais (ativo, passivo, PL) vão ao BP; contas de resultado (receitas e despesas) vão à DRE.",
        ],
      },
    ],
  },

  // ---------- ESTATÍSTICA (sem topic) ----------
  {
    id: "pkg-est-media-interativo",
    kind: "interativo",
    title: "Média, mediana ou moda?",
    area: "estatistica",
    alt: "Exercício interativo de média, mediana e moda com exemplos calculados",
    caption: "Tempos de atendimento da equipe: média, mediana e moda contam histórias diferentes do mesmo conjunto.",
    order: 1,
    body: [
      {
        h: "A cena: os números da equipe que não batiam",
        p: "O chefe pede um resumo dos atendimentos da equipe e entrega o conjunto {2, 4, 4, 6, 9}. Um colega fala a média, outro a mediana, outro a moda — e os três números não coincidem. Depois vem a folha de salários {2, 2, 2, 2, 32} mil reais, em que um valor extremo distorce o retrato. O Investigador precisa saber qual medida responde a qual pergunta.",
        steps: [
          "1. Média: some todos os valores e divida pela quantidade.",
          "2. Mediana: ordene e pegue o valor central.",
          "3. Moda: ache o valor que mais se repete.",
          "4. Apareceu valor extremo? Desconfie da média e compare com a mediana."
        ],
        qa: [
          { q: "Conjunto {2, 4, 4, 6, 9}: qual é a média?", a: "Soma = 2+4+4+6+9 = 25; 25 ÷ 5 = 5. Média = 5." },
          { q: "No mesmo conjunto {2, 4, 4, 6, 9}, qual é a mediana?", a: "Já está ordenado; o valor central (3º de 5) é 4. Mediana = 4." },
          { q: "E a moda de {2, 4, 4, 6, 9}?", a: "O valor que mais se repete é o 4 (duas vezes). Moda = 4." },
          { q: "Salários {2, 2, 2, 2, 32} mil reais: média ou mediana representa melhor o grupo?", a: "A mediana (2 mil). A média é 40 ÷ 5 = 8 mil, puxada pelo valor extremo de 32 mil." },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: usar a média para representar um grupo com valor extremo. No exemplo dos salários, a média é puxada para cima e a mediana representa melhor o grupo."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca dá o conjunto e pede a medida: ordene antes da mediana e confira a soma da média.",
          "Valor extremo puxa a média, mas quase não mexe na mediana — essa comparação cai direto."
        ]
      }
    ],
  },
  {
    id: "pkg-est-mediana-par-postit",
    kind: "postit",
    title: "Pegadinha: mediana com n par",
    area: "estatistica",
    alt: "Post-it sobre o cálculo da mediana com número par de elementos",
    caption: "Não existe um único valor central — tire a média dos dois do meio.",
    order: 3,
    body: [
      {
        h: "Ordene, ache os dois do meio, tire a média",
        items: [
          "Primeiro ordene os valores (crescente). Sem ordenar, a mediana sai errada.",
          "n ímpar: mediana é o valor central.",
          "n par: mediana é a média dos dois valores centrais.",
          "Exemplo: {3, 5, 7, 9} → centrais 5 e 7 → mediana = (5+7) ÷ 2 = 6.",
        ],
        alert: "A mediana pode ser um valor que nem existe no conjunto, como o 6 do exemplo.",
      },
    ],
  },
  {
    id: "pkg-est-exemplo-resolvido",
    kind: "exemplo",
    title: "Exemplo resolvido: média, mediana e moda",
    area: "estatistica",
    alt: "Exemplo resolvido passo a passo de média, mediana e moda",
    caption: "Um conjunto pequeno, todas as contas conferidas.",
    order: 5,
    body: [
      {
        h: "Notas de 5 alunos: 4, 8, 6, 10, 2",
        steps: [
          "Ordene: 2, 4, 6, 8, 10.",
          "Média: some tudo (2+4+6+8+10 = 30) e divida por 5 → 30 ÷ 5 = 6.",
          "Mediana: n = 5 (ímpar), valor central é o 3º → 6.",
          "Moda: nenhum valor se repete → conjunto amodal (sem moda).",
          "Resultado: média 6, mediana 6, sem moda.",
        ],
      },
    ],
  },
  {
    id: "pkg-est-tendencia-tabela",
    kind: "tabela",
    title: "Medidas de tendência central",
    area: "estatistica",
    alt: "Tabela comparando média, mediana e moda",
    caption: "Quando usar cada uma — e onde cada uma tropeça.",
    order: 5,
    body: [
      {
        h: "Compare",
        table: {
          head: ["Medida", "Como calcula", "Ponto forte / fraco"],
          rows: [
            ["Média", "Soma ÷ quantidade", "Usa todos os valores; sofre com valores extremos"],
            ["Mediana", "Valor central (ordenado)", "Resiste a valores extremos; ignora os demais"],
            ["Moda", "Valor mais frequente", "Serve até para dados qualitativos; pode não existir"],
          ],
        },
        p: "Se nenhum valor se repete, o conjunto é amodal. Se dois valores empatam na maior frequência, é bimodal.",
      },
    ],
  },
  {
    id: "pkg-est-checklist",
    kind: "checklist",
    title: "Estatística básica: revisão",
    area: "estatistica",
    alt: "Checklist de revisão de estatística básica",
    caption: "O ritual antes de entregar a questão.",
    order: 6,
    body: [
      {
        h: "Confira se você domina",
        check: [
          "Ordenar os dados antes de achar a mediana.",
          "n par → mediana é a média dos dois centrais.",
          "Média = soma ÷ n; confira a soma duas vezes.",
          "Valor extremo puxa a média, mas quase não mexe na mediana.",
          "Sem repetição = amodal; dois valores no topo = bimodal.",
          "Moda é a única das três que serve para dados qualitativos (ex.: cor mais vendida).",
        ],
      },
    ],
  },
];

const ESPECIFICAS: VisualCard[] = [
  {
    id: "pkg-arq-tres-idades",
    kind: "interativo",
    title: "As três idades do documento",
    area: "arquivologia",
    topic: "arq_ciclo",
    alt: "Cartão interativo com perguntas e respostas sobre as fases corrente, intermediária e permanente dos documentos.",
    caption: "Três caixas no arquivo da delegacia: a do uso diário, a que aguarda prazo e a que guarda a memória.",
    order: 1,
    body: [
      {
        h: "A cena: as três caixas do arquivo da delegacia",
        p: "Na sala de arquivo, o Investigador encontra três caixas: uma com documentos consultados toda semana, outra com papéis pouco procurados que só aguardam o fim do prazo de guarda e uma terceira com registros de valor histórico que devem ficar para sempre. A idade do documento depende do uso e do valor que ele ainda tem — e nem toda caixa chega à terceira.",
        steps: [
          "1. Uso frequente, necessário ao trabalho diário? Primeira idade.",
          "2. Uso raro, aguardando o fim do prazo de guarda? Segunda idade.",
          "3. Valor histórico, informativo ou probatório duradouro? Terceira idade, guarda definitiva.",
          "4. Antes de guardar para sempre, lembre: depois da avaliação, muitos documentos são eliminados."
        ],
        qa: [
          {
            q: "Documento consultado com frequência, ainda necessário ao trabalho diário: qual idade?",
            a: "Corrente (1ª idade). Fica perto de quem usa, porque tem valor primário: administrativo, jurídico ou fiscal.",
          },
          {
            q: "Documento pouco consultado, que só aguarda o fim do prazo de guarda: qual idade?",
            a: "Intermediária (2ª idade). O uso caiu, mas ele ainda não pode ser eliminado nem virou guarda definitiva.",
          },
          {
            q: "Documento com valor histórico, informativo ou probatório duradouro: qual idade?",
            a: "Permanente (3ª idade). Tem valor secundário e é guardado definitivamente, para pesquisa e memória.",
          },
          {
            q: "Todo documento passa obrigatoriamente pelas três idades?",
            a: "Não. Depois da avaliação, muitos são eliminados ao fim do prazo. Só uma parte chega à guarda permanente.",
          },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: afirmar que todo documento passa pelas três idades ou que tudo vira guarda permanente. Permanente é exceção, definida na avaliação."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca descreve uso e valor e pede a idade: corrente usa, intermediária aguarda, permanente guarda.",
          "Valor primário (administrativo, jurídico, fiscal) é das duas primeiras idades; valor secundário, da permanente."
        ]
      }
    ],
  },
  {
    id: "pkg-arq-nem-tudo-permanente",
    kind: "postit",
    title: "Nem tudo vira permanente",
    area: "arquivologia",
    topic: "arq_ciclo",
    alt: "Post-it alertando que nem todo documento é guardado para sempre; a avaliação define eliminação ou guarda permanente.",
    caption: "Pegadinha clássica: permanente é exceção, não destino de tudo.",
    order: 3,
    body: [
      {
        h: "Permanente é exceção, não destino",
        p: "A maioria dos documentos cumpre sua função e é eliminada depois do prazo. Só vira permanente o que tem valor duradouro para a história, a pesquisa ou a prova de direitos.",
        alert: "Se a alternativa disser que todo documento arquivado deve ser guardado para sempre, desconfie: sem avaliação, não há destinação correta.",
      },
    ],
  },
  {
    id: "pkg-arq-destinacao",
    kind: "fluxograma",
    title: "Destinação do documento",
    area: "arquivologia",
    topic: "arq_ciclo",
    alt: "Fluxograma da destinação: fase corrente, fase intermediária, avaliação e, ao final, eliminação ou guarda permanente.",
    caption: "O caminho termina em duas saídas: eliminar ou guardar para sempre.",
    order: 5,
    body: [
      {
        h: "Do uso diário à decisão final",
        steps: [
          "Corrente: documento em uso frequente, junto ao setor que o produz ou recebe.",
          "Intermediária: uso raro; o documento aguarda o cumprimento do prazo de guarda.",
          "Avaliação: analisa-se o valor do documento, em regra com apoio da tabela de temporalidade.",
          "Eliminação: se não houver valor duradouro, o documento é eliminado ao fim do prazo.",
          "Guarda permanente: se houver valor histórico, informativo ou probatório, ele é recolhido e guardado definitivamente.",
        ],
      },
    ],
  },
  {
    id: "pkg-arq-ficha-ciclo",
    kind: "ficha",
    title: "Ficha: ciclo de vida documental",
    area: "arquivologia",
    topic: "arq_ciclo",
    alt: "Ficha-resumo do ciclo de vida do documento, com as três idades, o tipo de valor e o destino de cada fase.",
    caption: "Uma ficha para revisar idade, valor e destino de uma vez.",
    order: 4,
    body: [
      {
        h: "Resumo em três linhas",
        items: [
          "Corrente — uso frequente, valor primário (administrativo, jurídico, fiscal).",
          "Intermediária — uso pouco frequente, ainda com valor primário, aguardando prazo.",
          "Permanente — valor secundário (histórico, informativo, probatório), guarda definitiva.",
        ],
        p: "Entre a intermediária e o destino final está a avaliação: é ela que separa eliminação de guarda permanente.",
      },
    ],
  },
  {
    id: "pkg-ti-cid",
    kind: "interativo",
    title: "Pilares da segurança: CID",
    area: "ti",
    topic: "ti_seg",
    alt: "Cartão interativo com perguntas e respostas sobre confidencialidade, integridade e disponibilidade da informação.",
    caption: "Sistema da delegacia: quem pode ver, se foi alterado e se está no ar — os três pilares CID.",
    order: 1,
    body: [
      {
        h: "A cena: a manhã em que o sistema da delegacia falhou três vezes",
        p: "Numa mesma manhã, o Investigador enfrenta três problemas: uma pessoa sem autorização tenta acessar um registro, um dado aparece alterado sem explicação e, para completar, o sistema fica fora do ar bem na hora de consultar. Cada falha fere um pilar da segurança da informação — e os três formam a sigla CID.",
        steps: [
          "1. Acesso só de quem é autorizado? É o pilar da confidencialidade.",
          "2. Dado exato, sem alteração indevida? É o pilar da integridade.",
          "3. Sistema e dados acessíveis quando necessários? É o pilar da disponibilidade.",
          "4. Ataque que derruba o serviço e impede o acesso fere, principalmente, a disponibilidade."
        ],
        qa: [
          {
            q: "Garantir que só pessoas autorizadas acessem a informação protege qual pilar?",
            a: "Confidencialidade. Senha, controle de acesso e criptografia são exemplos de proteção.",
          },
          {
            q: "Garantir que a informação não foi alterada indevidamente protege qual pilar?",
            a: "Integridade. O dado precisa permanecer exato, completo e confiável.",
          },
          {
            q: "Garantir que o sistema e os dados estejam acessíveis quando necessários protege qual pilar?",
            a: "Disponibilidade. Backup e redundância ajudam a manter o acesso mesmo após falhas.",
          },
          {
            q: "Um ataque que derruba um site e impede o acesso dos usuários fere principalmente qual pilar?",
            a: "Disponibilidade, porque o serviço deixa de estar acessível a quem tem direito de usá-lo.",
          },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: trocar integridade por confidencialidade. Senha e controle de acesso protegem quem vê (confidencialidade); integridade é o dado não ter sido alterado indevidamente."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca descreve a falha e pede o pilar: vazamento = confidencialidade, alteração = integridade, fora do ar = disponibilidade.",
          "Backup e redundância são exemplos ligados à disponibilidade; criptografia e controle de acesso, à confidencialidade."
        ]
      }
    ],
  },
  {
    id: "pkg-ti-virus-worm-trojan",
    kind: "comparativo",
    title: "Vírus × worm × trojan",
    area: "ti",
    topic: "ti_seg",
    alt: "Tabela comparativa entre vírus, worm e trojan, destacando hospedeiro, propagação e disfarce.",
    caption: "A diferença está em como cada um se espalha e se esconde.",
    order: 5,
    body: [
      {
        h: "Compare pelo comportamento",
        table: {
          head: ["Ameaça", "Precisa de hospedeiro?", "Como se propaga", "Marca registrada"],
          rows: [
            ["Vírus", "Sim: anexa-se a arquivo ou programa", "Quando o arquivo infectado é executado ou compartilhado", "Infecta outros arquivos"],
            ["Worm", "Não", "Sozinho, pela rede, explorando falhas", "Autorreplicação sem ajuda do usuário"],
            ["Trojan (cavalo de Troia)", "Não necessariamente", "Não se autorreplica; entra disfarçado", "Parece programa legítimo ou inofensivo"],
          ],
        },
        alert: "Pegadinha: trojan não se espalha sozinho como o worm; ele depende de enganar o usuário para ser instalado ou executado.",
      },
      {
        h: "Veredito",
        p: "Vírus precisa de hospedeiro, worm se espalha sozinho pela rede e trojan entra disfarçado, sem se autorreplicar. A banca cobra o comportamento, não o nome."
      }
    ],
  },
  {
    id: "pkg-ti-phishing",
    kind: "postit",
    title: "Pegadinha: phishing não é vírus",
    area: "ti",
    topic: "ti_seg",
    alt: "Post-it alertando que phishing é golpe de engenharia social com mensagens falsas para roubar dados e senhas.",
    caption: "E-mail urgente pedindo senha ou código, com link estranho: phishing pesca a pessoa, não o computador.",
    order: 3,
    body: [
      {
        h: "Não confunda",
        p: "Phishing é golpe de engenharia social: mensagem, e-mail ou site falso imita banco, órgão ou empresa para roubar senhas e dados. O alvo é a confiança da vítima.",
        alert: "Sinais de alerta: urgência exagerada, pedido de senha ou código, remetente estranho e link que não confere com o endereço oficial.",
      },
    ],
  },
  {
    id: "pkg-ti-checklist-seguranca",
    kind: "checklist",
    title: "Checklist: segurança para a prova",
    area: "ti",
    topic: "ti_seg",
    alt: "Lista de verificação com os pontos de segurança da informação mais cobrados: CID, malwares, phishing, senhas e backup.",
    caption: "Marque o que você já sabe explicar sem olhar.",
    order: 6,
    body: [
      {
        h: "Antes de fechar o tema",
        check: [
          "Explico confidencialidade, integridade e disponibilidade com um exemplo de cada.",
          "Diferencio vírus (hospedeiro), worm (rede, sozinho) e trojan (disfarce).",
          "Reconheço phishing como engenharia social, não como tipo de vírus.",
          "Sei que senha forte e autenticação em duas etapas protegem o acesso.",
          "Sei que backup protege contra perda e ajuda na disponibilidade.",
          "Lembro de desconfiar de anexos e links inesperados, mesmo de remetente conhecido.",
        ],
      },
    ],
  },
  {
    id: "pkg-ana-vinculos-qa",
    kind: "interativo",
    title: "Análise de vínculos: o básico",
    area: "analise",
    topic: "ana_vinc",
    alt: "Cartão interativo com perguntas e respostas sobre análise de vínculos entre pessoas, lugares, objetos e eventos.",
    caption: "Mapa na parede da sala de análise: cada linha entre duas pessoas precisa de uma fonte.",
    order: 1,
    body: [
      {
        h: "A cena: o mapa de vínculos na parede da sala de análise",
        p: "Na parede, fotos de pessoas, um veículo e uma loja, ligados por linhas. O Investigador desenha cada vínculo só quando há um dado verificável por trás — um contato, uma presença, uma transação — e anota a fonte ao lado. Um colega aponta a linha mais grossa do mapa e diz: “esse aqui participou”. É aí que a análise pode errar feio.",
        steps: [
          "1. Defina as entidades: pessoas, lugares, objetos e eventos.",
          "2. Ligue duas entidades só com relação sustentada por dado verificável.",
          "3. Use o diagrama para enxergar conexões, figuras centrais e lacunas.",
          "4. Registre a fonte de cada vínculo para avaliar a confiabilidade.",
          "5. Antes de concluir, corrobore: vínculo mostra relação, não conduta."
        ],
        qa: [
          {
            q: "O que é um vínculo na análise?",
            a: "Uma relação entre duas entidades sustentada por um dado verificável, como contato, presença no mesmo local ou transação registrada.",
          },
          {
            q: "Para que serve montar o diagrama de vínculos?",
            a: "Para enxergar conexões, identificar figuras centrais, lacunas de informação e novas hipóteses de investigação.",
          },
          {
            q: "Um vínculo forte entre duas pessoas prova participação em crime?",
            a: "Não. Vínculo mostra relação, não conduta. É preciso corroborar com outros elementos antes de qualquer conclusão.",
          },
          {
            q: "Por que registrar a fonte de cada vínculo?",
            a: "Para saber de onde veio o dado, avaliar sua confiabilidade e permitir a conferência posterior do trabalho.",
          },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha — e erro grave na prática: tratar vínculo forte como prova de participação em crime. Relação é ponto de partida da análise, nunca conclusão."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca cobra a definição (relação comprovável entre entidades) e o limite (vínculo não prova culpa).",
          "Fonte registrada e corroboração são as palavras que a alternativa correta costuma trazer."
        ]
      }
    ],
  },
  {
    id: "pkg-ana-vinculo-nao-e-culpa",
    kind: "postit",
    title: "Vínculo não é culpa",
    area: "analise",
    topic: "ana_vinc",
    alt: "Post-it alertando que conhecer ou se relacionar com alguém não prova participação em fato criminoso.",
    caption: "Parentesco, amizade ou contato telefônico mostram relação — autoria e participação pedem corroboração.",
    order: 3,
    body: [
      {
        h: "Cuidado analítico",
        p: "Parentesco, amizade, contato telefônico ou presença no mesmo local indicam relação — não provam autoria nem participação. Conclusão exige corroboração.",
        alert: "Na prova e na prática: quem confunde vínculo com culpa comete o erro mais grave da análise.",
      },
    ],
  },
  {
    id: "pkg-ana-dado-ao-relatorio",
    kind: "fluxograma",
    title: "Do dado ao relatório analítico",
    area: "analise",
    topic: "ana_vinc",
    alt: "Fluxograma com os passos gerais da análise: definir a pergunta, reunir dados, validar, mapear vínculos e relatar com limites.",
    caption: "Análise boa tem método: pergunta, dado validado, vínculo, relatório honesto.",
    order: 5,
    body: [
      {
        h: "Passos gerais do trabalho analítico",
        steps: [
          "Definir a pergunta: o que exatamente a análise precisa responder.",
          "Reunir os dados disponíveis nas fontes acessíveis ao trabalho.",
          "Validar: conferir origem, data e consistência de cada dado; descartar o que não se sustenta.",
          "Organizar entidades e mapear os vínculos entre elas.",
          "Interpretar com cautela: separar fato, inferência e hipótese.",
          "Relatar: apresentar achados, fontes, lacunas e limites da análise.",
        ],
      },
    ],
  },
  {
    id: "pkg-ana-ficha-vinculos-fontes",
    kind: "ficha",
    title: "Ficha: vínculos e fontes",
    area: "analise",
    topic: "ana_vinc",
    alt: "Ficha-resumo sobre tipos de vínculo e a importância de registrar e avaliar as fontes dos dados.",
    caption: "Todo vínculo carrega uma fonte; toda fonte tem um grau de confiança.",
    order: 4,
    body: [
      {
        h: "O que registrar em cada vínculo",
        items: [
          "Entidades ligadas: quem ou o que se relaciona com quem ou com o quê.",
          "Natureza da relação: contato, parentesco, sociedade, presença, transação, entre outras.",
          "Fonte do dado: de onde a informação veio e quando foi obtida.",
          "Confiabilidade: dado confirmado, provável ou apenas relatado.",
          "Corroboração: existe outra fonte independente confirmando o mesmo vínculo?",
        ],
      },
    ],
  },
  {
    id: "pkg-ana-exemplo-vinculos",
    kind: "exemplo",
    title: "Exemplo resolvido: mapa de vínculos",
    area: "analise",
    topic: "ana_vinc",
    alt: "Exemplo fictício resolvido de análise de vínculos, com entidades, relações confirmadas e conclusão cautelosa.",
    caption: "Caso fictício curto para treinar o raciocínio sem tirar conclusão apressada.",
    order: 5,
    body: [
      {
        h: "Caso fictício",
        p: "Num furto a uma loja, as câmeras mostram um carro saindo do local. O veículo está em nome de A, mas quem costuma dirigi-lo é B, irmão de A. Registros mostram B em contato frequente com C, funcionário da loja.",
        steps: [
          "Entidades: A (proprietário), B (condutor habitual), C (funcionário) e o veículo.",
          "Vínculos confirmados: A–veículo (propriedade), B–veículo (uso habitual), B–C (contato frequente), B–A (parentesco).",
          "Hipótese de trabalho: B e C podem ter relação com o fato; A pode ser apenas o dono do carro.",
          "O que falta: confirmar quem dirigia no dia, o conteúdo dos contatos e a rotina de C na loja.",
          "Conclusão correta: há vínculos que justificam aprofundar a apuração — nenhum deles, sozinho, prova participação de A, B ou C.",
        ],
      },
    ],
  },
  {
    id: "pkg-adm-podc",
    kind: "interativo",
    title: "Funções administrativas: PODC",
    area: "adm",
    topic: "adm_funcoes",
    alt: "Cartão interativo com perguntas e respostas sobre planejar, organizar, dirigir e controlar.",
    caption: "Operação da semana: planejar a diligência, organizar a equipe, dirigir as pessoas e controlar o resultado.",
    order: 1,
    body: [
      {
        h: "A cena: a semana de operação da equipe de investigação",
        p: "Segunda-feira, o Investigador ajuda a montar a operação da semana: primeiro definem o objetivo e os meios, depois distribuem tarefas e recursos, durante a execução lideram e motivam a equipe e, no fim, comparam o resultado com o que foi planejado. Quatro funções, nessa ordem lógica: o PODC.",
        steps: [
          "1. Definir objetivos e meios: planejar.",
          "2. Distribuir tarefas, cargos e recursos numa estrutura: organizar.",
          "3. Liderar, motivar e comunicar-se com as pessoas: dirigir.",
          "4. Comparar resultado com o planejado e corrigir desvios: controlar."
        ],
        qa: [
          {
            q: "Definir objetivos e os meios para alcançá-los é qual função?",
            a: "Planejar. É a primeira função: decide o que fazer, como, quando e com quais recursos.",
          },
          {
            q: "Distribuir tarefas, cargos e recursos em uma estrutura é qual função?",
            a: "Organizar. Monta a estrutura que vai executar o plano.",
          },
          {
            q: "Liderar, motivar e comunicar-se com as pessoas para executar o plano é qual função?",
            a: "Dirigir. É a função voltada às pessoas: liderança, motivação e comunicação.",
          },
          {
            q: "Comparar resultados com o planejado e corrigir desvios é qual função?",
            a: "Controlar. Mede o desempenho, compara com o padrão e corrige o rumo.",
          },
        ],
      },
      {
        h: "Pegadinha",
        alert: "Pegadinha: “dirigir” no PODC é liderar pessoas — não é dirigir veículo nem montar organograma (isso é organizar)."
      },
      {
        h: "O que a banca cobra",
        items: [
          "A banca dá o verbo da situação e pede a função: objetivo = planejar, estrutura = organizar, pessoas = dirigir, comparação = controlar.",
          "Guarde a ordem lógica P-O-D-C e que o controle alimenta um novo planejamento."
        ]
      }
    ],
  },
  {
    id: "pkg-adm-planejar-controlar",
    kind: "comparativo",
    title: "Planejar × controlar",
    area: "adm",
    topic: "adm_funcoes",
    alt: "Tabela comparativa entre planejar e controlar, destacando momento, pergunta central e produto de cada função.",
    caption: "Planejar olha para frente; controlar confere o que aconteceu.",
    order: 5,
    body: [
      {
        h: "Não confunda o começo com o fim do ciclo",
        table: {
          head: ["Critério", "Planejar", "Controlar"],
          rows: [
            ["Momento", "Antes da ação", "Durante e depois da ação"],
            ["Pergunta central", "O que queremos e como chegar lá?", "O resultado bateu com o plano?"],
            ["Produto típico", "Objetivos, metas e planos", "Medições, comparações e correções"],
            ["Sem ela", "Trabalho sem rumo", "Desvio descoberto tarde demais"],
          ],
        },
        p: "As duas se alimentam: o controle revela desvios que geram um novo planejamento.",
      },
      {
        h: "Veredito",
        p: "Planejar decide o rumo antes da ação; controlar confere durante e depois e corrige o desvio. Sem plano não há padrão para controlar; sem controle, o desvio só aparece tarde demais."
      }
    ],
  },
  {
    id: "pkg-adm-dirigir-liderar",
    kind: "postit",
    title: "Pegadinha: dirigir é liderar pessoas",
    area: "adm",
    topic: "adm_funcoes",
    alt: "Post-it alertando que dirigir, no PODC, significa liderar e motivar pessoas, não dirigir veículos nem apenas dar ordens.",
    caption: "Organograma é organizar; dirigir é liderar, motivar e comunicar com a equipe.",
    order: 3,
    body: [
      {
        h: "Não confunda",
        p: "Na administração, dirigir não é conduzir veículo nem só mandar: é liderar pessoas, motivar a equipe e comunicar o que precisa ser feito.",
        alert: "Se a alternativa trocar dirigir por montar organograma, ela descreveu organizar — outra função do PODC.",
      },
    ],
  },
  {
    id: "pkg-adm-checklist-funcoes",
    kind: "checklist",
    title: "Checklist: funções administrativas",
    area: "adm",
    topic: "adm_funcoes",
    alt: "Lista de verificação das funções PODC, com o verbo-chave e um exemplo de cada função.",
    caption: "Um verbo e um exemplo para cada função: é assim que a banca cobra.",
    order: 6,
    body: [
      {
        h: "Antes de fechar o tema",
        check: [
          "Planejar: defino objetivos e meios — exemplo: meta e plano de ação do setor.",
          "Organizar: estruturo cargos, tarefas e recursos — exemplo: organograma e divisão do trabalho.",
          "Dirigir: lidero e motivo pessoas — exemplo: reunião de alinhamento e feedback.",
          "Controlar: comparo resultado e padrão e corrijo — exemplo: indicador conferido e ajuste feito.",
          "Sei a ordem lógica PODC e que o ciclo recomeça após o controle.",
        ],
      },
    ],
  },
  {
    id: "pkg-ti-ficha-metadados",
    kind: "ficha",
    title: "Ficha: o que são metadados",
    area: "ti",
    topic: "ti_meta",
    alt: "Ficha-resumo explicando metadados como dados sobre dados, com exemplos de arquivo, foto e documento.",
    caption: "Metadado é o dado que descreve outro dado.",
    order: 4,
    body: [
      {
        h: "Dados sobre dados",
        p: "Metadados são informações que descrevem um arquivo ou registro, sem ser o conteúdo principal dele.",
        items: [
          "Arquivo: nome, formato, tamanho e datas de criação e modificação.",
          "Foto: data e hora do registro e, quando presente, modelo do aparelho e localização.",
          "Documento: autor, título e histórico de alterações, quando registrado.",
          "Mensagem: remetente, destinatário e horário de envio são dados sobre a comunicação.",
        ],
        alert: "Metadado pode estar ausente ou ter sido alterado: ele ajuda, mas pede corroboração.",
      },
    ],
  },
  {
    id: "pkg-ti-postit-metadados",
    kind: "postit",
    title: "Metadado também é vestígio",
    area: "ti",
    topic: "ti_meta",
    alt: "Post-it alertando que metadados são vestígios digitais que ajudam a montar linha do tempo e contexto de um arquivo.",
    caption: "Data, autor e aparelho do arquivo são vestígio: preserve o original antes de copiar ou reenviar.",
    order: 3,
    body: [
      {
        h: "Olhe além do conteúdo",
        p: "Data, autor, aparelho e histórico de um arquivo são vestígios digitais: ajudam a montar linha do tempo, origem e contexto — e podem confirmar ou derrubar uma versão dos fatos.",
        alert: "Preserve o arquivo original: copiar, editar ou reenviar pode alterar ou apagar metadados importantes.",
      },
    ],
  },
];

const EXTRA: VisualCard[] = [
  {
    id: "pkg-checklist-edital",
    kind: "checklist",
    title: "Checklist do edital: Investigador PC-AC",
    area: "adm",
    topic: "adm_plan",
    alt: "Checklist de revisão por blocos de disciplinas do edital de Investigador",
    caption: "Marque cada bloco revisado e volte ao que ficou sem marca.",
    order: 6,
    body: [
      { h: "Básicas", check: ["Língua Portuguesa: regência e crase revisadas", "Raciocínio Lógico: negações e condicional revisadas", "Informática: Windows, atalhos e segurança revisados", "Realidade do Acre: história, geografia e sociedade revisadas"] },
      { h: "Jurídicas", check: ["Constitucional: direitos fundamentais, remédios e art. 144 revisados", "Administrativo: princípios e atos revisados", "Penal e Processual: teoria do crime e inquérito revisados", "Legislação Institucional: Polícia Civil do Acre revisada"] },
      { h: "Específicas", check: ["Contabilidade: demonstrações e conceitos revisados", "Estatística: média, mediana e moda revisadas", "Arquivologia: três idades revisadas", "TI e Segurança: malware e pilares CID revisados", "Análise de Dados: vínculos revisados", "Administração: funções PODC revisadas"] },
      { alert: "Checklist marcado não é conteúdo dominado: feche cada bloco treinando questões do assunto." },
    ],
  },
  {
    id: "pkg-caderno-erros-modelo",
    kind: "checklist",
    title: "Caderno de erros: modelo de revisão",
    area: "adm",
    topic: "adm_ctrl",
    alt: "Modelo para registrar erro, regra correta e revisão espaçada",
    caption: "Erro registrado com a regra certa vale mais que dez acertos fáceis.",
    order: 6,
    body: [
      { h: "Para cada erro, registre", items: ["Assunto e banca da questão", "O que você marcou e por quê", "A regra correta em uma frase", "A pegadinha que te derrubou"] },
      { h: "Revise em ciclo", check: ["Revisar os erros do dia antes de dormir", "Refazer as questões erradas depois de 3 dias", "Refazer de novo depois de 7 dias", "Só tirar do caderno o que acertar duas vezes seguidas"] },
      { alert: "Se o mesmo assunto errar três vezes, volte ao resumo interativo e à nota do pacote antes de treinar mais." },
    ],
  },
  {
    id: "pkg-resumo-uma-pagina-investigador",
    kind: "resumo",
    title: "Investigador em uma página",
    area: "leginst",
    topic: "leginst_lc",
    alt: "Resumo de uma página da função da Polícia Civil e do Investigador",
    caption: "A função em uma página: polícia judiciária, apuração e prova.",
    order: 1,
    body: [
      { h: "A função", p: "A Polícia Civil, dirigida por delegados de polícia de carreira, exerce as funções de polícia judiciária e a apuração de infrações penais, exceto as militares (Constituição, art. 144, § 4º)." },
      { h: "O trabalho de investigação", items: ["Levantar fatos, vínculos e vestígios com fonte identificada", "Registrar tudo no inquérito: o que não está nos autos não prova", "Separar fato, inferência e hipótese no relatório", "Preservar a cadeia de custódia do vestígio"] },
      { alert: "Vínculo mostra relação, não culpa. Conclusão sem prova é chute — a banca cobra essa diferença." },
    ],
  },
];

export const PACKAGE_CARDS: VisualCard[] = [...JURIDICAS, ...BASICAS, ...ESPECIFICAS, ...EXTRA, ...CONCORDANCIA_CARDS, ...DIREITO_CARDS];
