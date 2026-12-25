/**
 * Conteúdo de estudo de Realidade do Acre por área, com a fonte de cada bloco.
 * Cada item foi conferido em fonte pública em CHECKED_ON. Dados que mudam (população, notícias,
 * operações) trazem o ano de referência e devem ser revistos a cada nova divulgação oficial.
 */
export const ACRE_CONTENT_CHECKED_ON = "2026-12-25";

export interface AcreSource {
  label: string;
  url: string;
}

export interface AcreStudyCard {
  title: string;
  /** Ano ou data a que o dado se refere. */
  reference: string;
  points: string[];
  source: AcreSource;
  /** Outras fontes públicas sobre o mesmo assunto, para quando a principal não abrir. */
  alternatives?: AcreSource[];
  /** Cuidado de leitura: divergência entre fontes, dado a conferir ou natureza da fonte. */
  caution?: string;
}

export const ACRE_STUDY_CONTENT: Record<string, AcreStudyCard[]> = {
  historia: [
    {
      title: "Tratado de Ayacucho",
      reference: "27 de março de 1867",
      points: [
        "O Tratado de Amizade, Limites, Navegação, Comércio e Extradição foi celebrado entre Brasil e Bolívia em La Paz de Ayacucho.",
        "O art. 2º adotou o princípio do uti possidetis como base para a determinação da fronteira entre os dois países.",
        "Na delimitação de 1867, o atual Acre ficou do lado boliviano; a incorporação ao Brasil somente ocorreu após a Revolução Acreana e o Tratado de Petrópolis, em 1903.",
      ],
      source: { label: "Câmara dos Deputados — Decreto nº 4.280/1868 e texto do Tratado", url: "https://www2.camara.leg.br/legin/fed/decret/1824-1899/decreto-4280-28-novembro-1868-553624-publicacaooriginal-71754-pe.html" },
      alternatives: [{ label: "SEPLAN Acre — Rota de Integração, Tratado de Ayacucho", url: "https://seplan.ac.gov.br/rota-de-integracao/1867-o-tratado-de-ayacucho/" }],
      caution: "Distinguir a data de assinatura do tratado (27/03/1867) da promulgação no Brasil pelo Decreto nº 4.280, de 28/11/1868.",
    },
    {
      title: "Revolução Acreana e a Questão do Acre",
      reference: "1902–1903",
      points: [
        "A resistência armada liderada por José Plácido de Castro começou em 6 de agosto de 1902, com a tomada de Xapuri.",
        "O conflito opôs seringueiros e brasileiros instalados no território à Bolívia e ao Bolivian Syndicate, que recebera a concessão da região.",
        "O desfecho foi diplomático: o Tratado de Petrópolis incorporou o território ao Brasil.",
      ],
      source: { label: "Museu Histórico Nacional — A Questão do Acre", url: "https://atom-mhn.museus.gov.br/downloads/questao-acreana.pdf" },
      alternatives: [{ label: "FGV CPDOC — Plácido de Castro", url: "https://cpdoc.fgv.br/sites/default/files/verbetes/primeira-republica/CASTRO,%20Pl%C3%A1cido%20de.pdf" }, { label: "Wikipédia — Revolução Acriana", url: "https://pt.wikipedia.org/wiki/Revolu%C3%A7%C3%A3o_Acriana" }],
      caution: "As fontes divergem quanto à data de término dos combates e às áreas envolvidas; para a prova, memorize o início (1902) e o tratado (1903).",
    },
    {
      title: "Tratado de Petrópolis",
      reference: "17 de novembro de 1903",
      points: [
        "Foi firmado entre Brasil e Bolívia.",
        "O Brasil se comprometeu a pagar 2 milhões de libras esterlinas e a construir a Estrada de Ferro Madeira-Mamoré.",
        "Um acordo preliminar havia sido assinado em 21 de março de 1903.",
      ],
      source: { label: "Museu Histórico Nacional — A Questão do Acre", url: "https://atom-mhn.museus.gov.br/downloads/questao-acreana.pdf" },
      alternatives: [{ label: "Wikipédia — Tratado de Petrópolis", url: "https://pt.wikipedia.org/wiki/Tratado_de_Petr%C3%B3polis" }],
      caution: "As fontes divergem quanto à data de assinatura (17 de novembro de 1903 é a mais citada); o Congresso o aprovou em 1904 (confira a norma antes de citar o número).",
    },
    {
      title: "De Território Federal a Estado",
      reference: "1904–1962",
      points: [
        "O Acre foi organizado como Território Federal em 1904.",
        "A Lei nº 4.070, de 15 de junho de 1962, erigiu o Território do Acre em Estado do Acre; foi publicada no DOU de 22/6/1962.",
        "Rio Branco é a capital do Estado.",
      ],
      source: { label: "Planalto — Lei nº 4.070/1962", url: "https://www.planalto.gov.br/ccivil_03/leis/1950-1969/l4070.htm" },
      alternatives: [{ label: "Senado — Lei nº 4.070/1962", url: "https://legis.senado.leg.br/norma/545906" }, { label: "Câmara — Lei nº 4.070/1962 (publicação original)", url: "https://www2.camara.leg.br/legin/fed/lei/1960-1969/lei-4070-15-junho-1962-353816-publicacaooriginal-1-pl.html" }],
    },
    {
      title: "Chico Mendes e as reservas extrativistas",
      reference: "Decreto de 12 de março de 1990",
      points: [
        "O Decreto nº 99.144/1990 criou a Reserva Extrativista Chico Mendes, nos municípios de Xapuri, Rio Branco, Brasiléia e Assis Brasil.",
        "A área aproximada fixada no decreto é de 970.570 hectares.",
        "A reserva é uma unidade de conservação federal, administrada pelo ICMBio.",
      ],
      source: { label: "Planalto — Decreto nº 99.144/1990", url: "https://planalto.gov.br/ccivil_03/decreto/1990-1994/D99144.htm" },
      alternatives: [{ label: "ICMBio — Guia da gestão participativa da Resex Chico Mendes", url: "https://d3nehc6yl9qzo4.cloudfront.net/downloads/guia_resex_chicomendes.pdf" }, { label: "ISA — Resex Chico Mendes", url: "https://uc.socioambiental.org/arp/626" }],
      caution: "A área atual pode diferir da do decreto; confira o valor vigente no cadastro do ICMBio/CNUC antes de citar números.",
    },
  ],
  economia: [
    {
      title: "População do Acre",
      reference: "Censo 2022 (IBGE)",
      points: [
        "O Acre tinha 830.018 habitantes: 414.686 mulheres (50,0%) e 415.332 homens (50,0%).",
        "A densidade demográfica foi de 5,06 habitantes por km².",
        "A estimativa do IBGE para 2025 foi de 884.372 pessoas; para 1º de julho de 2026, de 887.794. Rio Branco tem 390.058 e Cruzeiro do Sul, 99.404.",
        "Mais de 66% da população se declarou parda.",
      ],
      source: { label: "IBGE — Cidades e Estados: Acre", url: "https://www.ibge.gov.br/cidades-e-estados/ac" },
      alternatives: [{ label: "IBGE — Censo 2022: população por idade e sexo, Acre", url: "https://biblioteca.ibge.gov.br/visualizacao/periodicos/3102/cd_2022_populacao_idade_sexo_ac.pdf" }, { label: "A Gazeta do Acre — cor ou raça no Censo", url: "https://agazetadoacre.com/2023/12/noticias/geral/no-acre-levantamento-do-censo-revela-que-mais-de-66-da-populacao-se-autodeclara-parda" }],
      caution: "O percentual de pessoas pardas vem de reportagem sobre o Censo (A Gazeta do Acre); confirme na tabela de cor ou raça do Censo 2022 no SIDRA.",
    },
    {
      title: "Estrutura da economia",
      reference: "Contas Regionais 2024 (IBGE)",
      points: [
        "Os serviços, puxados pela administração pública, defesa, educação, saúde e seguridade social, são o principal setor da economia acreana.",
        "A agropecuária aparece em seguida entre as maiores contribuições ao PIB estadual.",
        "Em 2024, o PIB do Acre foi de R$ 28,3 bilhões e cresceu 4,9%, acima do Brasil (3,4%) e da Região Norte (4,5%). Foi a oitava maior alta do país.",
        "Em 2023, a alta tinha sido de 14,7%, a maior do país, puxada pela agropecuária (soja) e pela administração pública.",
      ],
      source: { label: "A Gazeta do Acre — PIB de 2024 (IBGE)", url: "https://agazetadoacre.com/2026/11/noticias/geral/pib-do-acre-cresce-quase-5-e-fica-entre-os-oito-maiores-avancos-do-brasil-em-2024-aponta-ibge/" },
      alternatives: [{ label: "IBGE — PIB cresce em todos os 27 estados em 2023", url: "https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/45142-pib-cresce-em-todos-os-27-estados-do-pais-em-2023.html?lang=pt-BR" }, { label: "Agência Gov — PIB cresce em todos os 27 estados em 2023", url: "https://agenciagov.ebc.com.br/noticias/202511/pib-cresce-em-todos-os-27-estados-do-pais-em-2023" }],
      caution: "As Contas Regionais de 2024 saíram em 13 de novembro de 2026; os valores vêm da imprensa, que cita o IBGE. Use os percentuais com o ano de referência.",
    },
    {
      title: "Agricultura: o que o Acre produz",
      reference: "IBGE, PAM 2025",
      points: [
        "Em 2025, a mandioca liderou o valor da lavoura (R$ 358,5 milhões), seguida de milho (R$ 171,9 milhões), banana (R$ 128,0 milhões), café (R$ 119,5 milhões) e soja (R$ 112,2 milhões).",
        "Somando lavoura e criação, a pecuária bovina é a principal atividade agropecuária do Estado.",
        "Em quantidade, a mandioca também lidera: 493.882 toneladas em 2025, à frente de milho (123.578) e banana (89.568).",
        "A castanha-do-brasil é produto extrativista e figura entre os principais itens de exportação.",
      ],
      source: { label: "IBGE — SIDRA, tabela 5457 (Produção Agrícola Municipal)", url: "https://sidra.ibge.gov.br/tabela/5457" },
      alternatives: [{ label: "Agrolink — mandioca no Acre", url: "https://www.agrolink.com.br/culturas/mandioca/estatistica/ac" }],
      caution: "A ordem muda de um ano para outro e conforme a medida (valor ou toneladas). Cite sempre o ano.",
    },
    {
      title: "Pecuária bovina",
      reference: "IBGE, PPM 2025",
      points: [
        "O rebanho bovino do Acre chegou a 5.191.559 cabeças em 2025, quase o mesmo de 2024 (5.186.919).",
        "Maiores rebanhos em 2025: Rio Branco (692.787), Sena Madureira (602.495) e Senador Guiomard (386.481).",
        "O Estado é reconhecido como área livre de febre aftosa, o que sustenta a venda de carne.",
      ],
      source: { label: "Portal Acre — rebanho bovino em 2025 (IBGE)", url: "https://portalacre.com.br/2026/09/rebanho-bovino-do-acre-superou-51-milhoes-de-cabecas-em-2025-mostra-ibge/" },
      alternatives: [{ label: "Notícias Agrícolas — Acre livre de aftosa", url: "https://www.noticiasagricolas.com.br/noticia/267512" }],
      caution: "Números conferidos na tabela 3939 do SIDRA (IBGE), com o rebanho de 31 de dezembro de cada ano.",
    },
    {
      title: "Exportações e comércio com Peru e Bolívia",
      reference: "2019–2026",
      points: [
        "De janeiro a novembro de 2026, o Acre exportou US$ 116,35 milhões, recorde e 28,2% a mais que no mesmo período de 2025. Lideraram a carne bovina (US$ 46,2 milhões, 39,6%), a castanha (US$ 25,85 milhões, 22,2%) e a soja (US$ 18,79 milhões, 16,1%).",
        "A carne bovina somou 8.580,4 toneladas e chegou a 16 mercados. Até outubro, o Peru era o principal destino das exportações; em novembro, a Turquia liderou.",
        "De 2019 a 2025, Peru e Bolívia responderam por 99,12% do comércio do Acre com países andinos: Peru 79,98% e Bolívia 19,15%; castanha e carne suína dominam.",
        "O Acre é o estado brasileiro mais próximo do Porto de Chancay (Peru), na rota bioceânica; o Mapa e a ApexBrasil trabalham a habilitação de frigoríficos do Acre e de Rondônia.",
      ],
      source: { label: "Portal Acre — carne, castanha e soja nas exportações (dez./2026)", url: "https://portalacre.com.br/2026/12/carne-bovina-castanha-e-soja-representam-785-das-exportacoes-do-acre-em-2026/" },
      alternatives: [{ label: "Portal Amazônia — mercado andino nas exportações", url: "https://portalamazonia.com/economia/exportacoes-acre-mercado-andino/" }, { label: "Datamar — rota do Pacífico", url: "https://datamarnews.com/noticias/acre-cements-pacific-route-as-new-export-corridor-linking-brazil-to-asia/" }],
      caution: "Valores de 2026 vêm de boletins e imprensa, não do ComexStat; a pauta é concentrada, e a diversificação é meta declarada do Estado.",
    },
    {
      title: "Acordos e instrumentos: SISA, REDD+ e ZEE",
      reference: "2007–2024",
      points: [
        "A Lei nº 1.904/2007 instituiu o Zoneamento Ecológico-Econômico (ZEE) do Acre, cujas indicações orientam políticas e investimentos públicos e privados no Estado; foi alterada por leis posteriores, como a Lei nº 4.401/2024.",
        "A Lei nº 2.308/2010 criou o SISA (Sistema de Incentivo a Serviços Ambientais), descrito como o primeiro programa jurisdicional de REDD+ do mundo; o ISA-Carbono foi o primeiro programa criado sob ele.",
        "O Acre firmou acordos de pagamento por resultados com o banco alemão KfW, no programa REDD Early Movers (2012 e 2013), ligados à redução do desmatamento.",
        "Em 2025, o governo estadual anunciou mais de R$ 200 milhões em investimentos na indústria de proteína animal.",
      ],
      source: { label: "CIFOR — SISA do Acre", url: "https://www2.cifor.org/redd-case-book/case-reports/brazil/acres-state-system-incentives-environmental-services-sisa-brazil/" },
      alternatives: [{ label: "KfW — REDD Early Movers Acre (ficha)", url: "https://www.kfw-entwicklungsbank.de/PDF/%20Entwicklungsfinanzierung/Themen-NEU/REDD-Early-Movers-Acre-Fact-Sheet.pdf" }, { label: "Legisweb — Lei nº 2.308/2010", url: "https://www.legisweb.com.br/legislacao/?id=116550" }, { label: "Legisweb — Lei nº 1.904/2007 (ZEE)", url: "https://www.legisweb.com.br/legislacao/?id=116435" }, { label: "A Gazeta do Acre — investimentos em proteína animal", url: "https://agazetadoacre.com/2025/04/noticias/geral/governo-do-acre-celebra-mais-de-r-200-milhoes-em-investimentos-na-industria-de-proteina-animal" }],
      caution: "Fontes de 2012–2015 sobre o SISA e o KfW; o estado atual dos programas e outros acordos (como a Interoceânica) não foram confirmados. A data da Lei nº 2.308 varia entre fontes (22/10 ou 11/11/2010).",
    },
    {
      title: "Infraestrutura de transportes e integração regional",
      reference: "Diagnóstico socioeconômico — SEPLAN/CEDEPLAR (2024); AGEAC (2026)",
      points: [
        "A BR-364 é o principal eixo terrestre de integração longitudinal do Acre, conectando Rio Branco ao Vale do Juruá e a Cruzeiro do Sul.",
        "A BR-317, conhecida como Estrada do Pacífico/Interoceânica, conecta a região de Rio Branco a Assis Brasil e à fronteira com o Peru, articulando rotas internacionais.",
        "O transporte fluvial continua essencial para localidades ribeirinhas e municípios com acesso rodoviário limitado; o modal aéreo complementa a ligação com áreas mais isoladas.",
        "A AGEAC regula e fiscaliza o transporte intermunicipal rodoviário e fluvial, incluindo linhas regulares, transporte alternativo e fretamento.",
      ],
      source: { label: "SEPLAN/AC — Diagnóstico socioeconômico, infraestrutura de transportes", url: "https://seplan.ac.gov.br/wp-content/uploads/2024/02/CEDEPLAR-Diagnostico-Socieconomico-Acre-Livro1-1.pdf" },
      alternatives: [{ label: "AGEAC — Transporte intermunicipal", url: "https://ageac.ac.gov.br/transporte-ditrans/" }, { label: "AGEAC — BR-364 e transporte intermunicipal", url: "https://ageac.ac.gov.br/ageac-reforca-articulacao-com-bancada-federal-para-impulsionar-melhorias-na-br-364-e-fortalecer-o-transporte-intermunicipal/" }],
      caution: "Extensão, pavimentação e tempo de viagem variam por trecho e ano; para prova, priorize a função dos corredores e os modais, não números sem referência temporal.",
    },
    {
      title: "Indicadores demográficos e sociais do Acre",
      reference: "IBGE e Radar IDHM — consulta em 25/12/2026",
      points: [
        "O Acre possui 22 municípios e área territorial de 164.064,761 km² (referência territorial de 2025).",
        "No Censo 2022, o estado registrou 830.018 habitantes e densidade demográfica de 5,06 hab./km².",
        "A estimativa populacional do IBGE para 2026 é de 887.794 habitantes.",
        "O IDH municipal do Acre foi de 0,754 em 2024 (Radar IDHM), faixa alta; o do Brasil foi de 0,805. A página estadual do IBGE ainda mostra 0,710, de 2021.",
        "Em 2025, o analfabetismo foi de 8,9% (4,9% no Brasil), o índice de Gini, de 0,509 (0,511 no Brasil), e a renda domiciliar por pessoa, de R$ 1.392 por mês (R$ 2.316 no Brasil).",
        "Indicadores devem ser memorizados com o respectivo ano de referência: censo, estimativa, área, renda e IDH não correspondem necessariamente ao mesmo período.",
      ],
      source: { label: "IBGE — Cidades e Estados: Acre", url: "https://www.ibge.gov.br/cidades-e-estados/ac.html" },
      alternatives: [{ label: "Governo federal — Radar IDHM 2024", url: "https://www.gov.br/secom/pt-br/assuntos/noticias-regionalizadas/radar-idhm" }, { label: "IBGE — Censo Demográfico 2022, indicadores selecionados", url: "https://biblioteca.ibge.gov.br/visualizacao/periodicos/3102/cd_2022_populacao_idade_sexo_ac.pdf" }],
      caution: "A população estimada e outros indicadores são atualizados periodicamente. Confira o ano indicado pelo IBGE antes de responder questões numéricas.",
    },
  ],
  cultura: [
    {
      title: "Povos indígenas do Acre",
      reference: "Censo 2022 (IBGE)",
      points: [
        "Os indígenas são 3,82% da população do Acre.",
        "O número de etnias registradas passou de 57 (2010) para 80 (2022), alta de 40,35%.",
        "A população indígena acreana tem a menor idade mediana do país, 17 anos.",
        "Em 15 dos 22 municípios houve queda da população indígena rural.",
      ],
      source: { label: "Portal Amazônia — dados do IBGE sobre etnias no Acre", url: "https://portalamazonia.com/cultura/acre-crescimento-etnias-ibge/" },
      alternatives: [{ label: "IBGE — Cidades e Estados: Acre", url: "https://www.ibge.gov.br/cidades-e-estados/ac" }],
      caution: "Fonte jornalística que reproduz dados do IBGE. A mudança de método do Censo 2022 (autodeclaração fora das terras indígenas) afeta a comparação com 2010.",
    },
    {
      title: "Povos indígenas isolados",
      reference: "2016–2026",
      points: [
        "A Comissão Pró-Indígenas do Acre confirma quatro grupos distintos de indígenas isolados no Estado; três deles são de etnias ainda não identificadas pela Funai.",
        "A Funai mantém ações de proteção na região da bacia do rio Chandless, com restrição de acesso, nos municípios de Manoel Urbano, Santa Rosa do Purus e Sena Madureira.",
        "Em outubro de 2026, a Funai enviou uma equipe a Jordão, após imagens de possíveis isolados em uma residência, em área de ocupação tradicional da Referência nº 115 (Isolados/Cabeludos do Humaitá).",
      ],
      source: { label: "Comissão Pró-Indígenas do Acre — Povos isolados", url: "https://cpiacre.org.br/povos-indigenas-isolados-2/" },
      alternatives: [{ label: "Instituto Socioambiental — portaria da Funai sobre os Mashco", url: "https://www.socioambiental.org/noticias-socioambientais/funai-assina-portaria-para-protecao-dos-indigenas-isolados-do-povo-mashco" }, { label: "AC24horas — aproximação de isolados em Jordão", url: "https://ac24horas.com/2026/10/21/aproximacao-de-indigenas-isolados-preocupa-funai-no-ac-comunidade-recebe-orientacoes/" }],
      caution: "Fontes de organização indigenista e de imprensa; para dados oficiais, consulte a Funai (gov.br/funai). A situação dos isolados muda com frequência.",
    },
    {
      title: "Reservas extrativistas (Resex) federais do Acre",
      reference: "Decretos de 1990 a 2005",
      points: [
        "Resex é uma unidade de conservação de uso sustentável: o território é público e o uso é concedido às populações extrativistas tradicionais (SNUC, Lei nº 9.985/2000).",
        "O Acre tem cinco Resex federais: Chico Mendes (Decreto nº 99.144, de 12/3/1990), Alto Juruá (Decreto nº 98.863, de 23/1/1990, com cerca de 506.186 ha no ato), Alto Tarauacá (2000), Cazumbá-Iracema (decreto de 19/9/2002, em Sena Madureira e Manoel Urbano) e Riozinho da Liberdade (decreto de 17/2/2005).",
        "A Chico Mendes, com 970.570 hectares no decreto (931.452 ha por geoprocessamento, segundo o CNUC), é a maior do Acre; o decreto cita Xapuri, Rio Branco, Brasiléia e Assis Brasil, e o CNUC hoje lista sete municípios.",
        "A Riozinho da Liberdade abrange, no Acre, Cruzeiro do Sul, Marechal Thaumaturgo, Porto Walter e Tarauacá.",
      ],
      source: { label: "Planalto — Decreto nº 99.144/1990 (Resex Chico Mendes)", url: "https://planalto.gov.br/ccivil_03/decreto/1990-1994/D99144.htm" },
      alternatives: [{ label: "Câmara — Decreto de 17/2/2005 (Riozinho da Liberdade)", url: "https://www2.camara.leg.br/legin/fed/decret_sn/2005/decreto-35342-17-fevereiro-2005-535739-publicacaooriginal-25100-pe.html" }, { label: "Planalto — decreto do Cazumbá-Iracema (2002)", url: "https://planalto.gov.br/ccivil_03/DNN/2002/Dnn9663.htm" }, { label: "Wikipédia — Resex do Alto Juruá", url: "https://en.wikipedia.org/wiki/Alto_Juru%C3%A1_Extractive_Reserve" }],
      caution: "As áreas variam entre fontes (a Chico Mendes aparece com 970.570 e 996.757 ha); datas de Alto Juruá e Alto Tarauacá vêm de fonte secundária. Confira cada unidade no ICMBio/CNUC.",
    },
    {
      title: "Como estudar povos e cultura",
      reference: "Edital PC-AC 2026",
      points: [
        "Separe quatro blocos do edital: povos indígenas, povos isolados, populações tradicionais e extrativismo.",
        "Para cada povo ou comunidade, estude localização, atividade e a política pública relacionada.",
        "Povos isolados e terras indígenas por povo: consulte a Funai; este módulo não os detalha.",
      ],
      source: { label: "IBGE — Censo 2022: povos e comunidades tradicionais", url: "https://www.ibge.gov.br/cidades-e-estados/ac" },
    },
    {
      title: "Povos indígenas e povos isolados no Acre",
      reference: "FUNAI — monitoramento publicado em 05/11/2026",
      points: [
        "O Acre abriga povos indígenas com diferentes histórias de contato, línguas, formas de organização e territórios tradicionais.",
        "A Frente de Proteção Etnoambiental Envira realiza ações de monitoramento de referências de povos indígenas isolados em áreas do Acre, com atividades terrestres, aéreas e por sensoriamento remoto.",
        "Em notícia de 05/11/2026, a FUNAI informou que a FPE Envira acompanhava oito registros: seis referências confirmadas e duas em estudo.",
        "A política de proteção respeita a decisão de permanecer em isolamento e evita promover contato forçado; povos de recente contato são categoria distinta.",
      ],
      source: { label: "FUNAI — monitoramento de povos isolados (05/11/2026)", url: "https://www.gov.br/funai/pt-br/assuntos/noticias/2026/funai-realiza-monitoramento-de-povos-isolados" },
      alternatives: [{ label: "FUNAI — povos isolados e de recente contato", url: "https://www.gov.br/funai/pt-br/atuacao/povos-indigenas/povos-indigenas-isolados-e-de-recente-contato-2/povos-de-recente-contato-1" }],
      caution: "A quantidade e a classificação dos registros mudam conforme o monitoramento. Os oito registros são o recorte divulgado pela FPE Envira em novembro de 2026, não o total nacional.",
    },
  ],
  politica: [
    {
      title: "Poderes, capital e símbolos do Estado do Acre",
      reference: "Promulgada em 3 de outubro de 1989",
      points: [
        "São Poderes do Estado, independentes e harmônicos entre si, o Legislativo, o Executivo e o Judiciário.",
        "Rio Branco é a capital; o governador pode transferir temporariamente a sede para outra cidade do Estado.",
        "Os símbolos estaduais são a bandeira, o hino e as armas adotados pelo Estado Independente do Acre, com modificações, além de outros que a lei estabelecer.",
        "As sessões da Assembleia Legislativa são públicas.",
      ],
      source: { label: "Portal LEGIS — Constituição do Estado do Acre", url: "https://legis.ac.gov.br/detalhar_constituicao" },
      alternatives: [{ label: "Assembleia Legislativa — texto em PDF", url: "https://www.al.ac.leg.br/wp-content/uploads/2014/10/constitui%C3%A7%C3%A3o_atualizada.pdf" }, { label: "TJAC — texto em PDF", url: "https://www.tjac.jus.br/wp-content/uploads/2014/07/Constituicao_Estadual_Acre.pdf" }, { label: "DHnet — texto em PDF", url: "https://www.dhnet.org.br/dados/lex/a_pdf/constituicao_ac.pdf" }],
      caution: "A data de 3/10/1989 é a da promulgação (a publicação no Diário Oficial foi em 5/10/1989). O texto consultado pode não incluir emendas posteriores; os números dos artigos não foram conferidos aqui. Número de deputados e duração dos mandatos: confirme no site da Assembleia Legislativa antes de estudar.",
    },
    {
      title: "Constituição do Estado do Acre: autonomia e organização dos Poderes",
      reference: "Constituição do Estado do Acre, arts. 1º a 7º e 45",
      points: [
        "O art. 1º define o Acre como parte integrante da República Federativa do Brasil: o Estado possui autonomia, não soberania.",
        "O art. 2º remete aos limites do Tratado de Petrópolis (1903), do Tratado do Rio de Janeiro (1909) e do art. 12, § 5º, do ADCT da Constituição Federal.",
        "O art. 6º estabelece Legislativo, Executivo e Judiciário como Poderes independentes e harmônicos; o art. 7º define Rio Branco como capital.",
        "Após a EC estadual nº 63/2022, o art. 131 lista Polícia Civil; Polícia Militar e Corpo de Bombeiros Militar; e Polícia Penal. O Instituto Socioeducativo também aparece no texto, mas o STF declarou essa inclusão inconstitucional (ADI 7.466, 2024).",
        "O art. 133 caracteriza a Polícia Civil como instituição permanente, dirigida por Delegado de carreira, com funções de polícia judiciária e apuração de infrações penais, exceto as militares, ressalvada a competência da União.",
        "O art. 134 prevê carreira com promoções alternadas por antiguidade e merecimento; o § 1º trata do concurso público de provas e títulos com participação da OAB.",
      ],
      source: { label: "LEGIS — Constituição do Estado do Acre, texto compilado", url: "https://legis.ac.gov.br/detalhar_constituicao" },
      alternatives: [{ label: "LEGIS — Emenda Constitucional estadual nº 63/2022", url: "https://legis.ac.gov.br/detalhar_emendas/64" }],
      caution: "A redação do art. 131 foi atualizada pela EC nº 63/2022. Não reproduza listas anteriores que incluíam agentes de trânsito ou apresentavam o ISE em inciso diferente. O inciso do ISE foi derrubado pelo STF; confira o texto consolidado.",
    },
  ],
  seguranca: [
    {
      title: "Fronteira e operações recentes",
      reference: "2024–2026",
      points: [
        "O Acre faz fronteira com Peru e Bolívia, países produtores de cocaína; as rotas do tráfico pela fronteira são alvo de operações.",
        "O Gefron (Grupo Especial de Operações de Fronteira) fez 335 operações entre janeiro e outubro de 2026 e apreendeu mais de 6,3 toneladas de drogas.",
        "Em agosto de 2026, a Polícia Federal, pelo CCPI-Amazônia, coordenou com a Sejusp a Operação Atalaia do Juruá, na fronteira com o Peru.",
        "Em 2024, uma operação do Ministério da Justiça com a Sejusp apreendeu 101 kg de drogas no interior do Estado.",
      ],
      source: { label: "A Gazeta do Acre — 335 operações nas fronteiras em 2026", url: "https://agazetadoacre.com/2026/11/noticias/policia/mais-de-63-toneladas-de-drogas-sao-apreendidas-em-335-operacoes-nas-fronteiras-do-acre-em-2026/" },
      alternatives: [{ label: "Acre Agora", url: "https://acreagora.com/2026/11/04/gefron-apreende-63-toneladas-de-drogas-e-realiza-335-operacoes-nas-fronteiras-do-acre-em-dez-meses/" }, { label: "Correio da Manhã", url: "https://www.correiodamanha.com.br/nacional/norte/2026/11/332526-acre-registra-335-operacoes-nas-areas-de-fronteira.html" }],
      caution: "Notícias servem de atualidade, não de conteúdo fixo. Para a estrutura da Polícia Civil e as competências, use a lei orgânica e o edital.",
    },
    {
      title: "Gefron: sete anos de atuação",
      reference: "Balanço de 29 de outubro de 2026",
      points: [
        "O Gefron completou sete anos em 6 de outubro de 2026, ligado à Secretaria de Justiça e Segurança Pública (Sejusp).",
        "No período, apreendeu mais de 11,6 toneladas de drogas e 221 armas, com 1.086 prisões e conduções.",
        "Das ocorrências registradas, 257 foram de tráfico de drogas e 224 de descaminho.",
        "As ações integram a Operação Protetor das Fronteiras, coordenada pelo Ministério da Justiça e Segurança Pública em parceria com a Sejusp.",
      ],
      source: { label: "Portal Acre — Segurança destaca resultados dos sete anos do Gefron", url: "https://portalacre.com.br/2026/10/seguranca-destaca-resultados-dos-sete-anos-do-gefron-no-acre/" },
      alternatives: [{ label: "AC24horas", url: "https://ac24horas.com/2026/10/29/gefron-apreendeu-mais-de-11-toneladas-de-drogas-e-221-armas-em-sete-anos-de-atuacao-no-acre/" }, { label: "O Alto Acre", url: "https://oaltoacre.com/gefron-completa-sete-anos-de-atuacao-no-acre-com-mais-de-116-toneladas-de-drogas-apreendidas/" }],
      caution: "Números divulgados pela Sejusp e reproduzidos pela imprensa; não foram verificados de forma independente.",
    },
    {
      title: "Operação integrada no Vale do Juruá",
      reference: "Agosto de 2026",
      points: [
        "Ação preventiva e repressiva na faixa de fronteira entre Brasil e Peru.",
        "Coordenada pela Polícia Federal, por meio do CCPI-Amazônia, em conjunto com a Sejusp.",
      ],
      source: { label: "Gov.br — Forças de segurança realizam operação integrada no Vale do Juruá", url: "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/forcas-de-seguranca-realizam-operacao-integrada-no-vale-do-jurua" },
      alternatives: [{ label: "Agência Gov", url: "https://agenciagov.ebc.com.br/noticias/202608/forcas-de-seguranca-realizam-operacao-integrada-no-vale-do-jurua" }],
    },
  ],
};

/** Atualidades do Acre: acontecimentos recentes ligados aos temas do edital, em ordem decrescente de data. */
export const ACRE_CURRENT_AFFAIRS: { date: string; axis: string; title: string; summary: string; source: AcreSource }[] = [
  {
    date: "2026-12",
    axis: "economia",
    title: "Exportações do Acre batem recorde",
    summary: "US$ 116,35 milhões de janeiro a novembro de 2026. Carne bovina, castanha e soja somam cerca de 78% das vendas.",
    source: { label: "Portal Acre", url: "https://portalacre.com.br/2026/12/carne-bovina-castanha-e-soja-representam-785-das-exportacoes-do-acre-em-2026/" },
  },
  {
    date: "2026-12",
    axis: "economia",
    title: "ZPE do Acre segue sem indústria funcionando",
    summary: "O governo federal revogou três autorizações de projetos em dezembro de 2026. A ZPE, em Senador Guiomard, continua existindo, em fase de instalação.",
    source: { label: "Acre Agora", url: "https://acreagora.com/2026/12/23/zpe-acre-tem-projetos-cancelados-nao/" },
  },
  {
    date: "2026-11",
    axis: "economia",
    title: "PIB do Acre cresce 4,9% em 2024",
    summary: "Chegou a R$ 28,3 bilhões. A alta superou a do Brasil (3,4%) e foi a oitava maior do país, segundo o IBGE.",
    source: { label: "A Gazeta do Acre", url: "https://agazetadoacre.com/2026/11/noticias/geral/pib-do-acre-cresce-quase-5-e-fica-entre-os-oito-maiores-avancos-do-brasil-em-2024-aponta-ibge/" },
  },
  {
    date: "2026-11",
    axis: "seguranca",
    title: "Gefron: 335 operações de fronteira em 2026",
    summary: "Balanço de janeiro a outubro de 2026 contra crimes transfronteiriços.",
    source: { label: "Correio da Manhã", url: "https://www.correiodamanha.com.br/nacional/norte/2026/11/332526-acre-registra-335-operacoes-nas-areas-de-fronteira.html" },
  },
  {
    date: "2026-10",
    axis: "politica",
    title: "Marcio Bittar e Mara Rocha eleitos senadores",
    summary: "Eleitos em 4 de outubro de 2026 para mandato de oito anos; a posse está prevista para 1º de fevereiro de 2027.",
    source: { label: "Congresso em Foco", url: "https://www.congressoemfoco.com.br/noticia/122717/marcio-bittar-e-mara-rocha-sao-eleitos-senadores-pelo-acre" },
  },
  {
    date: "2026-10",
    axis: "politica",
    title: "Mailza Assis reeleita governadora",
    summary: "Governadora desde abril de 2026 (após a renúncia de Gladson Cameli), reeleita no 2º turno com 66,21% dos votos válidos; vice eleita: Jéssica Alves.",
    source: { label: "Correio da Manhã", url: "https://www.correiodamanha.com.br/nacional/norte/2026/10/amp/329820-mailza-assis-e-reeleita-governadora-do-acre-no-2-turno.html" },
  },
  {
    date: "2026-08",
    axis: "economia",
    title: "Carne bovina acreana em alta no exterior",
    summary: "No 1º semestre de 2026, 3.155,66 t exportadas, alta de 34,9% em volume sobre o mesmo período de 2025.",
    source: { label: "Correio da Manhã", url: "https://www.correiodamanha.com.br/nacional/norte/2026/08/amp/312513-acre-registra-alta-na-venda-de-carne-bovina-ao-exterior.html" },
  },
  {
    date: "2026-08",
    axis: "seguranca",
    title: "Operação Atalaia do Juruá",
    summary: "Polícia Federal e Sejusp atuam na fronteira com o Peru, no Vale do Juruá.",
    source: { label: "Gov.br — Polícia Federal", url: "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/08/forcas-de-seguranca-realizam-operacao-integrada-no-vale-do-jurua" },
  },
  {
    date: "2026-08",
    axis: "economia",
    title: "Estimativa de 887.794 habitantes em 2026",
    summary: "O IBGE divulgou em agosto de 2026 as estimativas de população; o valor do Acre supera os 884.372 de 2025 e os 830.018 do Censo 2022. O Acre segue entre os três estados menos populosos.",
    source: { label: "IBGE — Estimativas da população 2026", url: "https://ftp.ibge.gov.br/Estimativas_de_Populacao/Estimativas_2026/POP2026_20261029.pdf" },
  },
  {
    date: "2023",
    axis: "economia",
    title: "Contas Regionais 2023: PIB do Acre cresce 14,7%",
    summary: "A maior alta do país em 2023, puxada pela agropecuária (soja) e pela administração pública; divulgada pelo IBGE em novembro de 2025.",
    source: { label: "IBGE — Agência de Notícias", url: "https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/45142-pib-cresce-em-todos-os-27-estados-do-pais-em-2023.html?lang=pt-BR" },
  },
];
