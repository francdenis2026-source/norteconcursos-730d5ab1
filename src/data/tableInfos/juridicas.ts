import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  const_dir: {
    "Teste rápido": {
      "Mandado judicial permite entrar na casa à noite?": ["A casa é protegida. À noite, só se entra com o consentimento do morador, em flagrante, em desastre ou para prestar socorro. A ordem do juiz vale só durante o dia.", "Com mandado às 22h e sem consentimento, a polícia espera amanhecer. Se alguém grita por socorro, pode entrar."],
      "Quem pode propor ação popular?": ["Cidadão, aqui, é quem está em dia com os direitos políticos, o que se prova com o título de eleitor. Empresa e Ministério Público não podem propor.", "Um eleitor pede a anulação de um contrato que causa prejuízo ao município."],
      "Quais crimes são imprescritíveis?": ["Imprescritível é o crime que pode ser punido a qualquer tempo. Tortura, tráfico, terrorismo e crimes hediondos não têm fiança, mas prescrevem.", "Se a questão disser que a tortura é imprescritível, está errada segundo o texto da Constituição."],
    },
    "Ponto": {
    "HC": ["Habeas corpus: protege quem está preso, ou ameaçado de prisão, por ilegalidade ou abuso. Não precisa de advogado.", "A família pede HC para quem continua preso sem ordem do juiz e fora de flagrante."],
    "HD": ["Habeas data: serve para conhecer ou corrigir dados sobre a própria pessoa em banco de dados público.", "Um cadastro público traz uma dívida que não é sua, e o órgão se nega a corrigir."],
    "MS": ["Mandado de segurança: protege um direito que já se prova com documentos, quando não cabe HC nem HD. O prazo é de 120 dias.", "O candidato aprovado dentro das vagas prova com o edital que o prazo acabou e não foi nomeado."],
    "Ação popular": ["Qualquer cidadão pode pedir a anulação de um ato que prejudica o patrimônio público. Cidadão, aqui, é quem está em dia com a Justiça Eleitoral.", "Um eleitor questiona a venda de um prédio público por preço muito baixo."],
    "Casa": ["Ninguém entra sem consentimento. As exceções são flagrante, desastre e socorro, a qualquer hora, e ordem do juiz, só de dia.", "Com mandado de busca, a polícia entra de dia. Se ouvir um pedido de socorro à noite, pode entrar."],
  } },
  const_seg: {
    "Teste rápido": {
      "Polícia civil é dirigida por quem?": ["O chefe precisa ser delegado que entrou por concurso na carreira. Não pode ser alguém de fora.", "O governador não pode pôr um coronel da PM ou um advogado para dirigir a Polícia Civil."],
      "Polícia penal foi incluída por qual emenda?": ["A emenda criou a polícia penal, que cuida da segurança dos presídios. Antes, ela não estava na lista do art. 144.", "EC 104/2019: polícia penal. EC 142/2026: incluiu as polícias municipais e tirou a ferroviária federal. Não troque uma pela outra."],
      "A quem se subordina a polícia civil estadual?": ["Polícia civil, polícia militar, bombeiros e polícia penal do Estado respondem ao governador.", "A Polícia Federal é diferente: é órgão da União."],
    },
    "Polícia": {
      "Militar (PM)": ["Aparece fardada para evitar que o crime aconteça e manter a ordem.", "A viatura que faz ronda no bairro."],
      "Civil (PC)": ["Investiga o crime que já aconteceu, exceto o militar e o de competência da União.", "O investigador ouve testemunhas depois de um roubo."],
      "Federal (PF)": ["Investiga crimes de interesse da União e faz a polícia de fronteiras, portos e aeroportos.", "Apura uma fraude contra um órgão federal."],
      "Penal": ["Cuida da segurança dos presídios. Não investiga crimes comuns nas ruas.", "O policial penal faz a revista e a escolta dentro da unidade."],
    },
    "Ponto": {
      "Polícia civil": ["É dirigida por delegado de carreira. Faz a polícia judiciária e apura infrações penais, menos as militares.", "Instaurar e conduzir o inquérito de um furto."],
      "Polícia militar": ["Faz o policiamento que todos veem e preserva a ordem pública.", "Policiamento em um show na praça."],
      "Polícia penal": ["Foi criada na Constituição para a segurança dos estabelecimentos penais.", "Vigiar a muralha e os pavilhões de um presídio."],
      "Subordinação": ["Polícias civil, militar e penal dos estados e o corpo de bombeiros respondem ao Governador.", "Quem comanda a política de segurança do Acre é o Governador, e não o Presidente."],
    },
  },
  const_adm: {
    "Teste rápido": {
      "Validade máxima total de um concurso?": ["O concurso vale até 2 anos e pode ser prorrogado uma vez, pelo mesmo tempo.", "Concurso com validade de 1 ano só pode ser prorrogado por mais 1. O total será de 2."],
      "Policial civil pode fazer greve?": ["O STF entendeu que a segurança pública não pode parar. A proibição vale para policiais civis e para todos que atuam diretamente na segurança pública.", "A categoria pode negociar com o governo, com mediação, mas não pode fazer greve."],
      "Estabilidade após quanto tempo?": ["Estabilidade é a garantia de não perder o cargo sem motivo previsto na Constituição. Além dos 3 anos de exercício, é preciso passar em uma avaliação especial.", "Quem tem 2 anos no cargo ainda não é estável, mesmo aprovado em concurso."],
    },
    "Ponto": {
    "Concurso": ["Vale por até 2 anos e pode ser prorrogado uma vez, pelo mesmo tempo.", "Se o edital fixou 1 ano, a prorrogação também é de até 1 ano."],
    "Estabilidade": ["O servidor de cargo efetivo fica estável depois de 3 anos de exercício e de uma avaliação de desempenho.", "Quem entrou em exercício em março de 2026 pode ficar estável em março de 2029."],
    "Comissão": ["Cargo de livre nomeação, só para direção, chefia e assessoramento.", "Diretor de departamento pode ser em comissão; serviço de rotina, não."],
    "Greve": ["Servidor civil tem direito de greve, mas o STF proíbe a greve dos policiais.", "Policiais civis podem negociar por meio do sindicato, mas não parar o serviço."],
  } },
  const_pf: {
    "Teste rápido": {
      "Dignidade da pessoa humana é fundamento ou objetivo?": ["Fundamento é a base do Estado, o que já existe nele. Objetivo é a meta a alcançar.", "Objetivo começa com verbo: construir, garantir, erradicar, promover. “Dignidade” não é verbo: é fundamento."],
      "\"Erradicar a pobreza\" está em qual artigo?": ["O art. 3º traz as metas do país. O art. 1º traz os fundamentos, e o art. 4º, os princípios das relações internacionais.", "“Erradicar a pobreza” começa com verbo, então é objetivo."],
      "Quantos são os Poderes da União?": ["São independentes e harmônicos: cada um tem sua função, e um controla o outro.", "Ministério Público e Tribunal de Contas são importantes, mas não são um quarto Poder."],
    },
    "Ponto": {
    "Art. 1º": ["Traz os fundamentos, isto é, a base da República: soberania, cidadania, dignidade, valores do trabalho e da livre iniciativa e pluralismo político.", "Se a questão citar “dignidade da pessoa humana”, é fundamento."],
    "Art. 2º": ["Legislativo, Executivo e Judiciário são independentes e harmônicos entre si.", "O Congresso faz a lei, o Presidente pode vetar e o Judiciário julga se ela respeita a Constituição."],
    "Art. 3º": ["Traz os objetivos: o que o país quer alcançar. Começam com verbo.", "“Erradicar a pobreza” começa com verbo: é objetivo, não fundamento."],
    "Art. 4º": ["Traz os princípios que guiam o Brasil na relação com outros países.", "“Defesa da paz” e “asilo político” estão aqui."],
  } },
  const_ac: {
    "Teste rápido": {
      "Quais órgãos de segurança pública a Constituição do Acre lista?": ["São três itens: Polícia Civil; Polícia Militar com o Corpo de Bombeiros; e Polícia Penal. O Instituto Socioeducativo, que cuida de adolescentes, foi incluído em 2022, mas o STF derrubou a inclusão.", "Se a questão disser que o Instituto Socioeducativo é órgão de segurança pública, está errada segundo o STF (ADI 7.466)."],
      "Quem dirige a Polícia Civil do Acre?": ["A regra do Acre repete a da Constituição Federal: quem dirige é delegado da própria carreira.", "Um promotor ou um oficial da PM não pode ocupar essa direção."],
    },
    "Ponto": {
    "Art. 131": ["Lista os órgãos da segurança pública do Acre.", "Se a questão incluir a Guarda Municipal nesta lista, desconfie: ela não está entre os órgãos citados na aula."],
    "Art. 132": ["Diz que são órgãos executivos ligados à segurança pública. A subordinação ao Governador vem da Constituição Federal.", "A Polícia Civil do Acre responde ao Governador do Acre."],
    "Art. 133": ["Trata da Polícia Civil: dirigida por delegado, com função de polícia judiciária e base na hierarquia e na disciplina.", "Se a questão der à Polícia Civil o policiamento ostensivo, está errada: ele é da PM."],
    "Art. 56, parágrafo único, XI": ["Exige lei complementar para a Lei Orgânica da Polícia Civil.", "Por isso a norma é a LC 129/2004, e não uma lei ordinária."],
  } },
  const_dp: {
    "Teste rápido": {
      "Voto é obrigatório para quem?": ["Para outros grupos, o voto é facultativo: quem tem 16 ou 17 anos, quem passou dos 70 e os analfabetos.", "Um jovem de 17 anos com título pode votar, mas não é obrigado."],
      "A CF permite cassar direitos políticos?": ["Cassar é tirar por ato de força, e isso é proibido. A Constituição só permite perda ou suspensão, nos casos que ela lista.", "Condenação criminal definitiva suspende os direitos políticos enquanto durarem seus efeitos."],
      "Idade mínima para deputado?": ["Vale para deputado federal, estadual e distrital. A idade muda conforme o cargo.", "Vereador: 18 anos. Deputado e prefeito: 21. Governador: 30. Senador e presidente: 35."],
    },
    "Ponto": {
    "Voto facultativo": ["Nestes casos a pessoa vota se quiser: 16 e 17 anos, analfabetos e maiores de 70.", "Um jovem de 17 anos com título pode votar, mas não é multado se faltar."],
    "Idades": ["São as idades mínimas para ser eleito em cada cargo.", "Aos 30 anos, alguém pode ser Governador, mas ainda não Senador, que exige 35."],
    "Perda/suspensão": ["A Constituição permite perder ou suspender direitos políticos, mas proíbe a cassação.", "Condenação criminal definitiva suspende os direitos enquanto durarem os efeitos."],
    "Plebiscito x referendo": ["No plebiscito o povo decide antes da lei. No referendo, confirma ou rejeita depois.", "Pergunta sobre dividir um estado: plebiscito. Pergunta sobre lei já aprovada: referendo."],
  } },
  const_os: {
    "Teste rápido": {
      "O que forma o tripé da seguridade?": ["Seguridade é a proteção social em três partes. Saúde é para todos. Previdência é para quem contribui. Assistência é para quem precisa.", "Vacina no posto é saúde. Aposentadoria é previdência. BPC é assistência."],
      "Assistência social exige contribuição?": ["É para quem precisa, mesmo sem nunca ter pago ao INSS. Só a previdência exige contribuição.", "Um idoso pobre que nunca contribuiu pode receber o BPC, mas não aposentadoria."],
      "Qual o valor do BPC?": ["O BPC é pago ao idoso de 65 anos ou mais e à pessoa com deficiência, se a família tiver baixa renda. Não é aposentadoria.", "Por não ser aposentadoria, o BPC não paga 13º."],
    },
    "Ponto": {
    "Seguridade": ["É o conjunto de três áreas: saúde, previdência e assistência social.", "Educação não entra: é a troca mais comum na prova."],
    "Saúde": ["É direito de todos e não depende de contribuição.", "Quem nunca pagou o INSS pode ser atendido pelo SUS."],
    "Educação básica": ["É obrigatória e gratuita dos 4 aos 17 anos.", "Uma criança de 4 anos já deve estar matriculada na pré-escola."],
    "Criança": ["Família, sociedade e Estado devem garantir os direitos da criança, do adolescente e do jovem com prioridade absoluta.", "Entre dois gastos possíveis, a proteção da criança vem primeiro."],
  } },
  dadm_pod: {
    "Teste rápido": {
      "Ciclo do poder de polícia?": ["São as quatro etapas: a regra, a autorização, a vistoria e a punição. Ordem e fiscalização estão sempre presentes. As outras podem não ocorrer.", "Lei de trânsito (ordem), carteira de motorista (consentimento), radar (fiscalização) e multa (sanção)."],
      "Multa de trânsito tem autoexecutoriedade?": ["Autoexecutoriedade é agir sem pedir ao juiz. A Administração multa sozinha, mas não pode tirar o dinheiro à força: precisa cobrar na Justiça.", "O guincho leva o carro irregular sem ordem do juiz. Já a multa não paga vai para cobrança judicial."],
      "Desvio de finalidade é vício de qual elemento do ato?": ["O agente tem competência para o ato, mas o usa para um fim diferente do que a lei quer.", "O chefe remove o servidor para outra cidade por vingança, e não por necessidade do serviço."],
    },
    "Fase": {
      "Ordem": ["É a regra que limita ou condiciona uma atividade. Sempre existe.", "A lei diz que bar só funciona com alvará."],
      "Consentimento": ["É a autorização prévia, quando a lei exige.", "A prefeitura emite o alvará do bar."],
      "Fiscalização": ["É conferir se a pessoa cumpre a regra.", "O fiscal visita o bar e olha as saídas de emergência."],
      "Sanção": ["É a punição para quem descumpriu.", "O bar é multado por funcionar sem segurança."],
    },
    "Ponto": {
      "Hierárquico": ["É o poder do chefe sobre a própria equipe: dar ordens, rever atos, delegar e avocar.", "O diretor revê o despacho de um subordinado."],
      "Disciplinar": ["Pune quem tem ligação especial com a Administração: servidor ou contratado. Não vale para o cidadão comum.", "Advertir um servidor é disciplinar. Multar um motorista é poder de polícia."],
      "Polícia": ["Limita a liberdade e a propriedade em favor de todos. Seus atributos são discricionariedade, autoexecutoriedade e coercibilidade (DAC).", "Interditar um prédio que ameaça cair."],
      "Abuso": ["Tem duas formas. Excesso: vai além da competência. Desvio: tem competência, mas usa para outro fim.", "Remover um servidor por vingança é desvio de finalidade."],
    },
  },
  dadm_atos: {
    "Teste rápido": {
      "Quem pode revogar um ato?": ["Revogar é desfazer um ato legal que deixou de ser conveniente. O juiz não avalia conveniência: ele só anula ato ilegal.", "O prefeito desiste de uma feira autorizada: revoga. Se a feira fosse ilegal, o juiz poderia anular."],
      "Licença é ato vinculado ou discricionário?": ["Vinculado é quando a lei já diz tudo: cumpriu os requisitos, tem direito. Discricionário é quando a Administração pode escolher.", "Licença para construir: projeto certo, tem que dar. Autorização para fechar a rua para uma festa: pode negar."],
      "Quais vícios admitem convalidação?": ["Convalidar é corrigir o defeito e aproveitar o ato. Só dá para corrigir quem fez e como fez, e desde que não haja prejuízo a terceiros.", "Um servidor assinou no lugar do chefe, em tarefa que podia ser delegada. O chefe confirma, e o ato vale."],
    },
    "Ponto": {
    "Elementos": ["São as partes que todo ato precisa ter. Defeito em uma delas pode anular o ato.", "Portaria de férias: quem assina (competência), por quê (motivo), como (forma), para quê (finalidade) e o que decide (objeto)."],
    "Atributos": ["São as forças especiais do ato, que um contrato comum não tem.", "A multa vale desde já, mesmo que o motorista discorde: é a presunção de legitimidade."],
    "Anulação": ["Desfaz ato ilegal. O efeito volta ao passado (ex tunc). A Administração e o Judiciário podem anular.", "Nomeação sem o concurso exigido é anulada."],
    "Revogação": ["Desfaz ato legal que deixou de ser conveniente. Só vale dali para a frente (ex nunc).", "A prefeitura encerra a autorização de uma feira porque a praça entrará em obras."],
  } },
  dadm_imp: {
    "Teste rápido": {
      "Existe improbidade culposa hoje?": ["Desde a Lei 14.230/2021, só há improbidade com dolo, isto é, com vontade de praticar o ato ilícito. Erro ou descuido não basta.", "O servidor errou uma conta por distração: pode responder de outra forma, mas não por improbidade."],
      "Quais são as três espécies?": ["A diferença é o resultado: no art. 9º, o agente ganha; no art. 10, o poder público perde; no art. 11, a regra ética é violada.", "Receber propina: art. 9º. Comprar mais caro de propósito: art. 10. Fraudar concurso: art. 11."],
      "Prazo de prescrição?": ["O prazo conta do fato. Se a conduta continua no tempo, conta do dia em que ela terminou.", "Ato praticado em março de 2024: em regra, a ação precisa ser proposta até março de 2032."],
    },
    "Artigo": {
      "Art. 9º": ["Olhe para o bolso do agente: ele ganhou vantagem indevida por causa do cargo.", "Receber dinheiro para acelerar um processo."],
      "Art. 10": ["Olhe para o cofre público: ele perdeu dinheiro ou bens.", "Comprar de propósito por preço muito acima do mercado."],
      "Art. 11": ["Ninguém precisa ter ganhado dinheiro: o problema é violar princípios. Só vale o que está na lista da lei.", "Revelar fato sigiloso conhecido por causa do cargo."],
    },
    "Ponto": {
      "Lei": ["É a Lei de Improbidade Administrativa. A mudança de 2021 foi grande, e questões antigas podem estar desatualizadas.", "Gabarito anterior a 2021 que aceita improbidade por culpa não vale mais."],
      "Elemento subjetivo": ["Só há improbidade com dolo, isto é, vontade de alcançar o resultado ilícito.", "Erro de conta sem má-fé pode gerar outra responsabilidade, mas não é improbidade."],
      "Espécies": ["Art. 9º: alguém enriquece. Art. 10: o erário perde. Art. 11: um princípio é violado.", "Desviar verba para a própria conta se encaixa, em primeiro lugar, no art. 9º."],
      "Prescrição": ["O prazo para propor a ação é de 8 anos, contados do fato.", "Fato de maio de 2026: a ação deve ser proposta até maio de 2034, sem contar as interrupções."],
    },
  },
  dadm_resp: {
    "Teste rápido": {
      "Responsabilidade do Estado por ação é objetiva ou subjetiva?": ["Objetiva quer dizer sem precisar provar culpa. Basta mostrar a ação, o dano e a ligação entre os dois.", "A viatura bate em um carro parado. O dono prova a batida e o prejuízo, e isso basta."],
      "Culpa concorrente da vítima exclui a responsabilidade?": ["Se os dois erraram, o Estado paga menos. Só a culpa exclusiva da vítima tira a responsabilidade.", "A viatura avançou o sinal e a vítima dirigia sem farol: a indenização diminui, mas existe."],
      "Contra quem é a ação regressiva?": ["Primeiro o Estado paga a vítima. Depois, cobra do agente, mas só se provar que ele agiu com dolo ou culpa.", "O Estado paga R$ 10 mil à vítima e cobra o valor do motorista, que dirigia em alta velocidade."],
    },
    "Ponto": {
    "Regra": ["O Estado responde pelo dano que seu agente causa, sem a vítima ter de provar culpa.", "A viatura bate em um carro parado: a vítima prova o dano e a ligação com a viatura."],
    "Excludentes": ["São situações que cortam a ligação entre o Estado e o dano.", "Uma pessoa se joga de propósito na frente da viatura: culpa exclusiva da vítima."],
    "Omissão": ["Quando o Estado deixa de agir, em regra é preciso provar falha do serviço. Se havia dever específico de proteger, a responsabilidade é objetiva.", "Assalto comum na rua: exige provar a falha. Morte evitável de preso sob custódia: objetiva."],
    "Regresso": ["Depois de pagar a vítima, o Estado cobra do agente, mas só se ele agiu com dolo ou culpa.", "O Estado indeniza o dono do carro e cobra do motorista que dirigia bêbado."],
  } },
  dadm_princ: {
    "Teste rápido": {
      "Qual princípio foi incluído pela EC 19/1998?": ["Eficiência é fazer bem, com bom resultado e sem desperdício. Os outros quatro já estavam no texto original: legalidade, impessoalidade, moralidade e publicidade.", "As iniciais formam LIMPE. O “E” foi o último a chegar."],
      "Nepotismo exige lei para ser proibido?": ["A Súmula Vinculante 13 proíbe nomear parentes até o terceiro grau para cargo de confiança. A proibição sai dos próprios princípios, como moralidade e impessoalidade.", "O secretário nomeia o irmão como assessor dele. É nepotismo, mesmo sem lei municipal sobre o tema."],
      "Razoabilidade é princípio expresso na CF?": ["Expresso é o que está escrito. Implícito é o que se conclui do conjunto. No art. 37, só estão escritos os cinco do LIMPE.", "Se a questão disser que a razoabilidade está escrita no art. 37, está errada."],
    },
    "Ponto": {
    "LIMPE": ["São os cinco princípios escritos no art. 37 da Constituição.", "Letra por letra: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência."],
    "Implícitos": ["Não estão no art. 37, caput, mas também valem. Vêm de outras normas e do próprio sistema.", "“Razoabilidade” não é letra do LIMPE, mas pode derrubar uma punição exagerada."],
    "Autotutela": ["A Administração corrige os próprios atos sem ir ao Judiciário.", "O órgão percebe que concedeu um benefício ilegal e o anula, depois de ouvir o interessado."],
    "Nepotismo": ["A Súmula Vinculante 13 proíbe nomear cônjuge ou parente até o terceiro grau para cargo em comissão ou função de confiança.", "O diretor não pode nomear o sobrinho como assessor."],
  } },
  dadm_org: {
    "Teste rápido": {
      "Ministério tem personalidade jurídica?": ["Personalidade jurídica é poder ter direitos e deveres em nome próprio. Órgão é só uma parte da pessoa maior.", "Quem responde na Justiça pelo ato do Ministério é a União."],
      "Sociedade de economia mista pode falir?": ["A Lei de Falências deixa de fora a empresa pública e a sociedade de economia mista.", "O Banco do Brasil é sociedade de economia mista: não se aplica a ele a falência comum."],
      "Agência reguladora é que tipo de entidade?": ["É uma autarquia com mais autonomia: os dirigentes têm mandato fixo e não podem ser trocados livremente.", "ANATEL e ANVISA são agências reguladoras. O INSS é autarquia comum."],
    },
    "Ponto": {
    "Direta": ["São os próprios entes políticos e seus órgãos. Órgão não tem personalidade própria.", "A Secretaria de Segurança é parte do Estado do Acre."],
    "Indireta": ["São pessoas jurídicas separadas, criadas para uma finalidade.", "O INSS é uma autarquia; a Caixa, uma empresa pública."],
    "Descentralização": ["A tarefa passa para outra pessoa jurídica. Não há hierarquia entre elas, só controle.", "O Estado cria uma autarquia para cuidar do trânsito."],
    "Desconcentração": ["A tarefa é dividida dentro da mesma pessoa, entre órgãos, com hierarquia.", "A Polícia Civil abre uma nova delegacia."],
  } },
  dadm_ag: {
    "Teste rápido": {
      "Prazo para estabilidade?": ["São 3 anos de efetivo exercício mais a aprovação na avaliação especial de desempenho. Vale para cargo efetivo, com concurso.", "Quem ocupa só cargo em comissão não fica estável, mesmo depois de 10 anos."],
      "Exoneração é punição?": ["Exonerar é desligar sem castigo, a pedido ou não. Demitir é punir por falta grave.", "Passou em outro concurso e pediu para sair: exoneração. Recebeu propina: demissão."],
      "Pode acumular dois cargos de professor?": ["A regra é não acumular. As exceções são: dois de professor, um de professor com outro de qualquer natureza (EC 138/2025) e dois da saúde com profissão regulamentada.", "Professora de manhã em uma escola e à noite em outra: pode, porque um horário não atrapalha o outro."],
    },
    "Ponto": {
    "Estabilidade": ["Vem depois de 3 anos em cargo efetivo e de avaliação aprovada. Dificulta a perda do cargo.", "O estável só perde o cargo nos casos previstos na Constituição, como a sentença definitiva."],
    "Reintegração": ["É a volta do servidor cuja demissão foi anulada.", "A Justiça anula a demissão, e o servidor volta ao cargo com o que deixou de receber."],
    "Exoneração x demissão": ["As duas encerram o vínculo, mas só a demissão é castigo.", "Pediu para sair: exoneração. Saiu por falta grave: demissão."],
    "Acumulação": ["Em regra não se pode ter dois cargos públicos. A Constituição abre exceções, se os horários permitirem.", "Dois cargos de professor podem; dois cargos administrativos, não."],
  } },
  penal_esp: {
    "Teste rápido": {
      "Qual a diferença entre roubo e extorsão?": ["Nos dois há violência ou grave ameaça. A pergunta é: o ladrão conseguiria sozinho? Se conseguiria, é roubo. Se precisa da vítima, é extorsão.", "Arrancar o celular da mão com arma: roubo. Obrigar a vítima a fazer um Pix: extorsão."],
      "Homicídio culposo admite perdão judicial?": ["O juiz reconhece o crime, mas deixa de aplicar a pena, porque o autor já sofreu demais com o que aconteceu.", "Um pai, por descuido ao dar ré, atropela e mata o próprio filho."],
      "Infanticídio exige quais elementos?": ["Puerpério é o período do parto e logo depois, com fortes mudanças no corpo e na mente. Se faltar um dos elementos, em regra é homicídio.", "A mãe mata o bebê logo após o parto, sob essa influência: infanticídio. Meses depois, sem ela: homicídio."],
      "Apropriação indébita x furto: o que muda?": ["Olhe o começo: a pessoa já estava com a coisa de forma correta? Se estava e depois resolveu ficar com ela, é apropriação.", "Pegou um livro emprestado e vendeu: apropriação. Tirou o livro da mochila do colega: furto."],
    },
    "Ponto": {
    "Furto (155)": ["Pegar coisa alheia sem violência nem ameaça.", "Levar um celular esquecido na mesa sem o dono perceber."],
    "Roubo (157)": ["Pegar com violência ou grave ameaça. Próprio: a violência serve para tomar. Impróprio: vem logo depois, para garantir a fuga ou a coisa.", "“Passa o celular” com arma: próprio. Pegou escondido e bateu no dono para fugir: impróprio."],
    "Extorsão (158/159)": ["A vítima é obrigada a colaborar para o agente conseguir a vantagem.", "Ameaçar alguém até que faça uma transferência: sem a senha da vítima, não haveria vantagem."],
    "Feminicídio": ["Matar mulher por razões da condição do sexo feminino. Desde 2024 é crime próprio, separado do homicídio.", "O homem mata a companheira porque ela quis terminar a relação."],
    "Estupro de vulnerável (217-A)": ["Ato sexual com menor de 14 anos ou com quem não pode compreender ou resistir. O consentimento não muda nada.", "A vítima de 13 anos “concordou”: continua sendo crime."],
  } },
  penal_func: {
    "Teste rápido": {
      "Qual o verbo da concussão?": ["Exigir é impor, cobrar com pressão. Se o servidor apenas pede, é corrupção passiva.", "“Ou paga, ou fecho sua loja”: concussão. “Dá um dinheiro para o café?”: corrupção passiva."],
      "Corrupção passiva tem quais verbos?": ["Basta pedir ou aceitar a promessa. O crime já existe, mesmo que o dinheiro nunca chegue.", "O fiscal pede R$ 500 e a pessoa não paga. A corrupção passiva já aconteceu."],
      "Usar documento falso é crime autônomo?": ["Autônomo é o que existe por si só, sem depender de outro. Exaurimento é o que vem depois de o crime já estar completo.", "Comprou diploma falso e apresentou no emprego: uso de documento falso. Ele mesmo fez e usou: só a falsificação."],
      "Peculato-furto: o que é?": ["No peculato comum, o bem já está com o servidor. No peculato-furto, não está: ele aproveita o acesso que o cargo dá.", "O servidor usa a entrada livre no prédio para levar um computador de outro setor."],
    },
    "Ponto": {
    "Peculato (312)": ["O funcionário fica com bem que está sob sua posse por causa do cargo, ou o desvia.", "O servidor leva para casa o notebook da repartição e não devolve."],
    "Concussão (316)": ["O funcionário exige vantagem indevida. O verbo é a chave.", "“Se não pagar, a sua obra será embargada.”"],
    "Corrupção passiva (317)": ["O funcionário pede, recebe ou aceita promessa de vantagem indevida.", "“Se quiser me ajudar com um dinheiro, eu resolvo.”"],
    "Prevaricação (319)": ["O funcionário atrasa ou deixa de fazer o dever por interesse ou sentimento pessoal. Não há dinheiro envolvido.", "Não registra a ocorrência porque o acusado é seu amigo."],
    "Corrupção ativa (333)": ["Aqui quem age é o particular: oferece ou promete vantagem ao funcionário.", "O motorista oferece dinheiro para não ser multado."],
  } },
  penal_leis: {
    "Teste rápido": {
      "Tortura exige que o autor seja agente público?": ["Crime comum é o que qualquer pessoa pode praticar. Se o autor é agente público, a pena aumenta.", "Um traficante tortura um rival para descobrir uma senha: responde por tortura, mesmo sem ser servidor."],
      "Qual a ação penal no abuso de autoridade?": ["Incondicionada quer dizer que o Ministério Público age sem precisar de autorização da vítima. Se ele perder o prazo, a vítima pode entrar com a ação.", "A vítima não quer processar o agente. O Ministério Público pode denunciar mesmo assim."],
      "Tortura-castigo: o que é?": ["Aqui o objetivo é castigar, e o autor tem a vítima sob sua guarda, poder ou autoridade. Na tortura-prova, o objetivo é conseguir informação ou confissão.", "O responsável por um abrigo causa sofrimento intenso a um menino para “corrigi-lo”."],
    },
    "Ponto": {
    "Tortura": ["Causar sofrimento físico ou mental, com violência ou grave ameaça, para um dos fins da lei. A condenação do agente público traz a perda do cargo.", "Agredir o preso para que confesse."],
    "Abuso de autoridade": ["Crime de agente público que age para prejudicar alguém, se beneficiar ou por capricho. Interpretar a lei de outro jeito não é crime.", "Manter alguém preso só por vingança."],
    "Omissão diante de tortura": ["Quem tinha o dever de evitar ou apurar e não fez nada também responde, com pena menor.", "O chefe do plantão sabe da agressão e não toma providência."],
  } },
  penal_ip: {
    "Teste rápido": {
      "Quem pode requisitar a instauração de inquérito?": ["Requisitar é determinar: o delegado, em regra, tem que abrir. Requerer é pedir: ele pode negar, e a vítima recorre ao chefe de polícia.", "O promotor manda abrir o inquérito: requisição. A vítima pede: requerimento."],
      "O que é notitia criminis de cognição imediata?": ["Notitia criminis é a notícia do crime. Imediata é quando a própria polícia descobre no seu trabalho. Mediata é quando alguém comunica por escrito.", "O investigador lê no jornal sobre um golpe: imediata. Chega um ofício do Ministério Público: mediata."],
      "O indiciamento é ato de quem?": ["Indiciar é apontar formalmente quem parece ser o autor. O delegado precisa explicar os motivos, com autoria, materialidade e circunstâncias.", "Se a questão disser que o juiz ou o promotor pode mandar indiciar, está errada."],
    },
    "Ponto": {
    "Prazos (CPP)": ["É a regra geral. Leis especiais, como a de drogas, têm prazos próprios.", "Preso em flagrante por furto: o inquérito deve terminar em 10 dias."],
    "Arquivamento": ["O delegado não pode arquivar inquérito. O arquivamento cabe ao Ministério Público, na forma do CPP.", "Sem provas, o delegado faz o relatório e envia; não engaveta."],
    "Características": ["São as marcas do inquérito, que o separam do processo.", "Dispensável: se o MP já tem provas suficientes, pode denunciar sem inquérito."],
    "Acesso do advogado": ["O defensor pode ver o que já está documentado, mas não a diligência em andamento.", "Vê o depoimento já juntado; não é avisado da escuta que ainda ocorre."],
  } },
  penal_prova: {
    "Teste rápido": {
      "Confissão supre o exame de corpo de delito?": ["Se o crime deixou marcas, é preciso o exame. A palavra do acusado sozinha não substitui a perícia.", "O réu confessa a lesão, mas o exame ainda é necessário. Se as marcas sumiram, testemunhas podem suprir."],
      "Qual a primeira etapa da cadeia de custódia?": ["Reconhecer é perceber que aquilo pode ser importante para a prova. Sem isso, ninguém isola nem coleta.", "O policial vê uma cápsula no chão e percebe que interessa. Só depois isola a área."],
      "Identificação criminal inclui o quê?": ["Datiloscópico é o das impressões digitais. Quem já tem identificação civil só passa por isso nos casos da lei. Em crimes graves previstos na lei, também pode haver coleta de DNA.", "A pessoa apresenta um RG rasurado: pode ser feita a identificação criminal, com digitais e foto."],
    },
    "Ponto": {
    "Corpo de delito": ["É o exame obrigatório quando o crime deixa vestígios. A confissão não o substitui.", "Lesão corporal com marcas: é preciso exame, mesmo que o autor confesse."],
    "Cadeia de custódia": ["É o registro de tudo o que acontece com o vestígio, do reconhecimento ao descarte.", "A arma apreendida é lacrada, e cada entrega fica anotada."],
    "Prova ilícita": ["Prova obtida com violação da lei sai do processo. A que nasceu dela, em regra, também.", "Confissão sob tortura leva à arma escondida: a descoberta também pode cair."],
    "Identificação criminal": ["Quem apresenta documento civil válido, em regra, não passa por ela. A lei traz as exceções.", "Documento rasurado ou com sinal de falsificação permite colher digitais e foto."],
  } },
  penal_pris: {
    "Teste rápido": {
      "Temporária cabe na fase do processo?": ["A prisão temporária serve para ajudar a investigação. Quando o processo começa, a que pode caber é a preventiva.", "Durante o inquérito de um homicídio, cabe temporária. Depois de recebida a denúncia, não cabe mais."],
      "O delegado pode conceder fiança?": ["Olhe a pena máxima do crime. Até 4 anos, o delegado decide. Acima disso, só o juiz, que tem 48 horas para decidir.", "Crime com pena máxima de 3 anos: delegado. Com pena máxima de 6 anos: juiz."],
      "A nota de culpa é entregue em quanto tempo?": ["É o documento que diz ao preso por que ele foi preso, quem o prendeu e quem são as testemunhas.", "Preso às 10h de segunda: a nota de culpa deve ser entregue até as 10h de terça."],
    },
    "Ponto": {
    "Flagrante (302)": ["Próprio: está cometendo ou acabou de cometer. Impróprio: é perseguido logo após. Presumido: é encontrado logo depois com objetos do crime.", "Achado logo depois com o celular da vítima, sem perseguição: presumido."],
    "Temporária": ["Tem prazo, só cabe na investigação e depende de ordem do juiz.", "Prisão de 5 dias, prorrogável por mais 5, para apurar crime da lista legal."],
    "Preventiva": ["Não tem prazo fixo e cabe na investigação ou no processo. O juiz não decreta sem pedido.", "O investigado ameaça testemunhas, e o delegado representa pela prisão."],
    "Custódia": ["É a audiência em que o juiz ouve o preso e verifica se a prisão foi legal.", "Preso às 10h de segunda, deve ser apresentado até as 10h de terça."],
  } },
  leginst_est: {
    "Teste rápido": {
      "Licença-prêmio: quanto e a cada quanto tempo?": ["É um descanso pago que o servidor ganha por tempo de serviço. A cada 5 anos de trabalho, são 3 meses.", "Quem completa 10 anos de serviço, cumprindo as condições, soma dois períodos de 3 meses."],
      "Adicional de hora extra?": ["A hora que passa da jornada vale metade a mais que a hora comum. O limite é de 2 horas extras por jornada.", "Se a hora comum vale R$ 20, a hora extra vale R$ 30."],
      "Licença para interesses particulares é remunerada?": ["O servidor se afasta por um motivo pessoal, sem receber salário. Só vale para quem já é estável e dura até 2 anos.", "Um servidor estável quer passar um ano fora do país para acompanhar um projeto próprio: fica sem salário nesse tempo."],
    },
    "Ponto": {
    "Posse": ["É o ato em que o nomeado aceita o cargo. O prazo conta da publicação da nomeação.", "Nomeação publicada em 1º de junho: a posse pode ocorrer nos 30 dias seguintes."],
    "Exercício": ["É começar a trabalhar de fato, depois da posse.", "Tomou posse na segunda: tem até quinta, se não houver feriado."],
    "Suspensão": ["É o afastamento como punição. Os 90 dias são a duração; os 2 anos, o prazo para punir.", "Não troque: a pena não dura 2 anos."],
    "Advertência": ["É a punição mais leve, por escrito. A Administração tem 180 dias para aplicá-la.", "Falta leve conhecida em janeiro e esquecida até dezembro: já prescreveu."],
    "Demissão": ["É a perda do cargo como punição. O prazo para punir é de 5 anos.", "Falta grave conhecida em 2026 pode ser punida até 2031, sem contar as interrupções."],
  } },
  leginst_lon: {
    "Teste rápido": {
      "A polícia civil exerce a polícia judiciária privativamente?": ["“Privativamente” quer dizer que essa tarefa é dela: investigar crimes e ajudar a Justiça. Há duas exceções: crimes militares e crimes de competência da União.", "Um roubo comum é investigado pela Polícia Civil. Um crime contra um órgão federal, pela Polícia Federal."],
      "Idade mínima para ingresso?": ["É a menor idade para entrar na carreira. É só um dos requisitos: também se exige concurso e curso superior.", "Quem tem 18 anos, mas ainda não terminou a faculdade, cumpre a idade e não cumpre a escolaridade."],
      "Uso da força deve ser como?": ["“Diferenciado” quer dizer ajustado a cada situação. O policial usa o meio mais leve que resolva: conversa, contenção física, instrumento menos letal e, por último, arma de fogo. Se o risco cai, a força também cai. Não é tratar pessoas de forma desigual.", "Um suspeito desarmado não quer sair do carro: o policial conversa e, se preciso, imobiliza. Atirar seria excesso. Se ele aponta uma arma para alguém, a resposta pode ser mais forte."],
    },
    "Ponto": {
    "Natureza": ["A Lei 14.735/2023 traz regras gerais para todas as polícias civis. Cada estado faz a própria lei, respeitando essas regras.", "No Acre, a lei própria é a LC 129/2004."],
    "Cargos": ["São os três cargos da lei nacional. O perito só entra se a perícia fizer parte da polícia civil.", "“Escrivão” e “agente” não aparecem na lista: o nome agora é oficial investigador."],
    "Ingresso": ["É por concurso, com curso superior. Para investigador, serve qualquer área.", "Quem é formado em Administração pode concorrer."],
    "Investigador": ["Trabalha sob determinação ou coordenação do delegado.", "O delegado determina a diligência, e o investigador a executa e relata."],
  } },
  leginst_lc: {
    "Teste rápido": {
      "Quais são as três penas principais?": ["Da mais leve para a mais grave: advertência é o aviso por escrito; suspensão afasta por um tempo; demissão tira o cargo. Cassar o porte de arma e o tratamento psicológico são penas acessórias, que acompanham a principal.", "Uma falta do 2º grupo, como descumprir ordem superior legítima, leva à suspensão de até 60 dias."],
      "Quando o PAD é obrigatório?": ["PAD é o processo administrativo disciplinar. Como a demissão é a pena mais grave, ninguém pode ser demitido sem esse processo, com direito de defesa. Nas outras faltas, a sindicância pode bastar.", "Um policial é acusado de exigir dinheiro para não agir. A falta pode dar demissão, então é preciso abrir o PAD."],
      "Prazo da sindicância e do PAD?": ["A sindicância é a apuração mais simples, por isso tem prazo menor. O PAD trata do caso mais grave e tem o dobro do tempo. A prorrogação da sindicância precisa de pedido fundamentado.", "Se a questão disser que o PAD dura 30 dias, ela trocou o prazo dele pelo da sindicância."],
      "O policial afastado preventivamente perde o salário?": ["O afastamento preventivo é uma cautela para não atrapalhar a apuração. Ainda não há culpa decidida, então não é punição. Dura até 30 dias e pode ser prorrogado por igual período.", "João é afastado por 30 dias enquanto a falta é apurada e continua recebendo. Se depois for suspenso, esses dias são descontados da pena."],
    },
    "Ponto": {
    "LC 129/2004": ["É a lei própria da Polícia Civil do Acre: organização, carreiras, direitos, deveres e disciplina.", "Dúvida sobre punição do policial civil: comece por ela."],
    "LC 496/2025": ["Juntou os cargos de escrivão e agente em um só: oficial investigador de polícia.", "Quem era escrivão ou agente passou a ter o novo nome de cargo."],
    "LC 39/1993": ["É o estatuto geral dos servidores do Acre. Só vale para o policial no que a LC 129 não tratar.", "Se a LC 129 já traz a regra, a LC 39 não se aplica."],
    "Lotação inicial": ["É o primeiro local de trabalho depois da formação. A lei dá preferência a municípios do interior.", "O novo investigador pode começar em Feijó, e não em Rio Branco."],
  } },
  leginst_pccr: {
    "Teste rápido": {
      "Qual é o núcleo comum de toda promoção?": ["São os quatro requisitos exigidos em qualquer mudança de classe, todos ao mesmo tempo. A média é a das avaliações do triênio, e a capacitação é a dos três últimos anos.", "Carla tem 36 meses na classe, conduta aprovada e média 85, mas só 100 horas de capacitação. Ainda não pode ser promovida."],
      "Quem homologa a promoção?": ["Homologar é confirmar oficialmente. A comissão analisa os pedidos, e quem confirma o resultado muda com a lei citada: diretor-geral na 2.250, Secretário na 3.228.", "Se a questão disser que a comissão homologa, está errada: ela só analisa."],
      "Qual promoção do investigador exige pós-graduação?": ["Só essa passagem pede a pós, em área de interesse da Polícia Civil. Ela se soma aos requisitos comuns e à proposta de melhoria da unidade.", "Da Classe I para a II, a pós não é exigida. Da II para a III, sem ela não há promoção."],
      "Qual é o teto do adicional de titulação?": ["O adicional é um valor a mais por estudo: 7,5% por especialização, 15% por mestrado e 20% por doutorado. Os títulos podem somar, mas o total para em 20%.", "Mestrado e especialização somariam 22,5%, mas o servidor recebe 20%."],
    },
    "Termo": {
      "Progressão": ["É o passo curto: muda a referência salarial dentro da mesma classe.", "Da referência 1 para a referência 2 da Classe I."],
      "Promoção": ["É o passo longo: muda a classe, mas o cargo continua o mesmo.", "Da Classe I para a Classe II."],
    },
    "Ponto": {
      "Progressão": ["O servidor sobe um nível de salário e continua na mesma classe.", "Investigador da Classe II passa à referência seguinte e continua na Classe II."],
      "Promoção": ["É a passagem para a classe seguinte. Falta um requisito, não há promoção.", "Investigador da Classe II passa para a Classe III."],
      "Subsídio": ["A Constituição permite pagar os policiais dessa forma, em parcela única.", "Se a questão somar gratificação ao subsídio, desconfie."],
      "Cargo": ["É o conjunto de atribuições criado por lei, no regime do estatuto. Emprego é o vínculo pela CLT.", "Oficial investigador é cargo; bancário da Caixa tem emprego público."],
    },
  },
  penal_crime: {
    "Teste rápido": {
      "Menor de 18 anos é inimputável por qual critério?": ["Inimputável é quem não responde pelo Código Penal. Para o menor, a idade basta: não importa se ele entendia o que fez.", "Um jovem de 17 anos furta um celular: não recebe pena e responde pelo ECA, por ato infracional."],
      "Tentativa: qual a redução de pena?": ["Tentativa é começar o crime e não terminar por motivo alheio à vontade. Quem chegou mais perto do resultado ganha desconto menor.", "Tiro que não acertou: redução maior. Tiro que quase matou: redução menor."],
      "Legítima defesa exige agressão de que tipo?": ["Atual é a que está acontecendo. Iminente é a que está para acontecer. Se já acabou, reagir é vingança.", "Alguém parte para cima com uma faca: pode se defender. No dia seguinte, não pode mais."],
      "Abolitio criminis apaga quais efeitos?": ["Abolitio criminis é quando uma lei nova deixa de considerar o fato como crime. Quem foi condenado sai livre e deixa de contar como reincidente.", "O adultério deixou de ser crime em 2005. O dever de indenizar, quando existe, não some com a lei nova."],
    },
  },
};
