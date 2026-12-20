import type { VisualCard } from "./visualCards";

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
    caption: "Pense na resposta e confira em seguida: liberdade, informação, direito líquido e certo, falta de norma ou patrimônio público.",
    order: 1,
    body: [
      {
        h: "Responda e confira",
        p: "O truque da prova é identificar o bem protegido. Leia a situação, escolha o remédio e veja a resposta.",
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
            a: "Mandado de injunção (art. 5º, LXXI). O problema não é um ato contra a pessoa, é a ausência da norma que regulamenta o direito."
          },
          {
            q: "Um cidadão quer anular ato lesivo ao patrimônio público ou ao meio ambiente. Qual é o remédio?",
            a: "Ação popular (art. 5º, LXXIII). Qualquer cidadão é parte legítima; em regra, não paga custas nem sucumbência, salvo má-fé comprovada."
          }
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
    caption: "A lista do art. 144 é fechada na prova: são estes órgãos, nesta ordem.",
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
        alert: "Guarda municipal não está na lista dos incisos I a VI do caput do art. 144; a Constituição trata dela separadamente, no § 8º do mesmo artigo."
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
    caption: "LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (art. 37, caput).",
    order: 1,
    body: [
      {
        h: "Responda e confira",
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
    caption: "Prazo clássico do CPP: 10 dias com preso, 30 dias com investigado solto (art. 10).",
    order: 1,
    body: [
      {
        h: "Responda e confira",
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
    caption: "Base segura: LC 129/2004 do Acre, delegado de carreira na direção e função de polícia judiciária.",
    order: 1,
    body: [
      {
        h: "Responda e confira",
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

export const PACKAGE_CARDS: VisualCard[] = [...JURIDICAS, ...EXTRA];
