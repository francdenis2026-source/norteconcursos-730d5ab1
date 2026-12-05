#!/usr/bin/env python3
"""Realidade do Acre (lote 3): só fatos consolidados (história, geografia, sociedade e economia). python3 scripts/content-acre-3.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar
def Qs(t, q, right, wrongs, steps, dica, pede):
    Q(t, q, right, [(x, "Não corresponde ao fato; veja o gabarito.") for x in wrongs], steps, dica, pede)
H, G, S, E = "acre_hist", "acre_geo", "acre_soc", "acre_eco"
Qs(H, "Em 1904, após o Tratado de Petrópolis, o território acreano foi dividido em três departamentos:",
   "Alto Acre, Alto Purus e Alto Juruá", ["Baixo Acre, Médio Purus e Baixo Juruá", "Rio Branco, Cruzeiro do Sul e Xapuri", "Norte, Centro e Sul", "Madeira, Mamoré e Acre"],
   ["O território foi organizado em 1904 nos departamentos do Alto Acre, do Alto Purus e do Alto Juruá, ligados às bacias dos rios correspondentes."], "1904: Alto Acre, Alto Purus e Alto Juruá.", "A divisão administrativa de 1904.")
Qs(H, "A cidade de Rio Branco originou-se do seringal:",
   "Empresa, fundado por Neutel Maia, às margens do rio Acre", ["Capatará, de Plácido de Castro", "Bagaço, de Marina Silva", "Cachoeira, de Chico Mendes", "Floresta, de Luis Gálvez"],
   ["Rio Branco nasceu do Seringal Empresa, às margens do rio Acre, fundado por Neutel Maia em 1882.", "Mais tarde recebeu o nome Rio Branco em homenagem ao Barão do Rio Branco."], "Rio Branco: Seringal Empresa (Neutel Maia).", "A origem de Rio Branco.")
Qs(H, "O nome da cidade de Rio Branco homenageia:",
   "o Barão do Rio Branco, diplomata que conduziu as negociações sobre o Acre", ["Plácido de Castro, líder da revolução", "Chico Mendes, líder dos seringueiros", "Luis Gálvez, proclamador do Estado Independente", "o general Rondon"],
   ["O nome homenageia o Barão do Rio Branco (José Maria da Silva Paranhos Júnior), que conduziu a diplomacia brasileira na questão do Acre."], "Rio Branco: homenagem ao Barão do Rio Branco.", "A origem do nome da capital.")
Qs(H, "Plácido de Castro foi assassinado em:",
   "1908, em emboscada no Seringal Capatará", ["1903, em combate na Revolução Acreana", "1962, em Rio Branco", "1899, em Puerto Alonso", "1988, em Xapuri"],
   ["Plácido de Castro foi morto em 1908, em emboscada, no Seringal Capatará (hoje município de Sena Madureira), poucos anos após comandar a Revolução Acreana."], "Plácido de Castro: morto em 1908 (Seringal Capatará).", "A morte do líder da revolução.")
Qs(H, "Os 'empates', estratégia dos seringueiros liderados por Chico Mendes, consistiam em:",
   "formar barreiras humanas pacíficas para impedir o desmatamento da floresta", ["ataques armados a fazendas", "invasões a prédios públicos", "greves de professores", "bloqueios de rodovias por veículos"],
   ["Nos empates, seringueiros, com famílias, formavam cordões humanos para impedir derrubadas na floresta, defendendo o modo de vida extrativista."], "Empate: barreira humana pacífica contra o desmatamento.", "O significado de empate.")
Qs(H, "Chico Mendes nasceu em 1944 em:",
   "Xapuri, no Acre", ["Cruzeiro do Sul, no Acre", "Rio Branco, no Acre", "Manaus, no Amazonas", "Fortaleza, no Ceará"],
   ["Chico Mendes (Francisco Alves Mendes Filho) nasceu em Xapuri, onde também foi assassinado em 22 de dezembro de 1988."], "Chico Mendes: nasceu e morreu em Xapuri.", "A naturalidade de Chico Mendes.")
Qs(H, "O Acre foi incorporado ao Brasil por meio de tratado, após conflito com a Bolívia. A região era então ocupada principalmente por:",
   "seringueiros brasileiros, em sua maioria migrantes nordestinos", ["agricultores japoneses", "colonos alemães", "pecuaristas gaúchos", "mineradores europeus"],
   ["No fim do século XIX e início do XX, a atração da borracha levou milhares de nordestinos ao Acre, que superavam em número os bolivianos."], "Acre: ocupado por seringueiros nordestinos.", "A população da época.")
Qs(H, "O Estado Independente do Acre (1899) teve como contexto:",
   "a reação à presença boliviana e ao arrendamento do território ao Bolivian Syndicate", ["a descoberta de petróleo", "uma guerra contra o Peru por fronteiras", "a proclamação da República do Brasil", "o fim da escravidão"],
   ["Luis Gálvez proclamou o Estado Independente do Acre em 1899 em reação à autoridade boliviana na região."], "1899: reação à presença boliviana.", "O contexto de 1899.")
Qs(G, "O Acre está dividido em duas mesorregiões:",
   "Vale do Acre e Vale do Juruá", ["Vale do Purus e Vale do Madeira", "Norte Acreano e Sul Acreano", "Alto Acre e Baixo Acre", "Leste e Oeste do Amazonas"],
   ["As mesorregiões do Acre são Vale do Acre (com Rio Branco) e Vale do Juruá (com Cruzeiro do Sul)."], "Mesorregiões: Vale do Acre e Vale do Juruá.", "As mesorregiões do estado.")
Qs(G, "O rio Acre, que banha Rio Branco, Xapuri, Brasiléia e Assis Brasil, nasce:",
   "no Peru, e é afluente do rio Purus", ["na Bolívia, e é afluente do Madeira", "no Amazonas, e é afluente do Negro", "no Acre, e é afluente do Juruá", "em Rondônia, e é afluente do Guaporé"],
   ["O rio Acre nasce no Peru, forma parte da fronteira com a Bolívia e deságua no rio Purus."], "Rio Acre: nasce no Peru; afluente do Purus.", "A nascente do rio Acre.")
Qs(G, "Os municípios de Xapuri, Brasiléia e Assis Brasil estão situados às margens do rio:",
   "Acre", ["Juruá", "Envira", "Tarauacá", "Iaco"],
   ["Xapuri, Brasiléia e Assis Brasil ficam no Vale do Acre, às margens do rio Acre."], "Xapuri, Brasiléia e Assis Brasil: rio Acre.", "O rio dos municípios.")
Qs(G, "A cidade de Sena Madureira localiza-se às margens do rio:",
   "Iaco", ["Acre", "Juruá", "Envira", "Madeira"],
   ["Sena Madureira está às margens do rio Iaco, afluente do Purus."], "Sena Madureira: rio Iaco.", "O rio de Sena Madureira.")
Qs(G, "A cidade de Feijó localiza-se às margens do rio:",
   "Envira", ["Iaco", "Acre", "Madeira", "Purus, em sua foz"],
   ["Feijó fica às margens do rio Envira, afluente do Tarauacá, na região do Vale do Juruá."], "Feijó: rio Envira.", "O rio de Feijó.")
Qs(G, "O Parque Nacional da Serra do Divisor foi criado em 1989 e é importante por:",
   "abrigar grande biodiversidade amazônica, na fronteira com o Peru", ["ser a maior área urbana do Acre", "abrigar a sede do governo", "ser uma área de mineração industrial", "ser área de plantio de soja"],
   ["O parque, no oeste do Acre, protege grande diversidade de espécies e relevo diferente do restante da Amazônia acreana."], "Serra do Divisor: biodiversidade; fronteira com o Peru.", "A importância do parque.")
Qs(G, "A fronteira do Acre com o Peru envolve, entre outros, o departamento peruano de:",
   "Ucayali e Madre de Dios", ["Lima e Cusco", "Arequipa e Puno", "Cajamarca e Piura", "Tacna e Ica"],
   ["O Acre faz fronteira com Ucayali (região de Pucallpa) e Madre de Dios (Iñapari, vizinha a Assis Brasil)."], "Acre × Peru: Ucayali e Madre de Dios.", "Os departamentos peruanos vizinhos.")
Qs(G, "A fronteira do Acre com a Bolívia envolve o departamento boliviano de:",
   "Pando", ["La Paz", "Santa Cruz", "Cochabamba", "Oruro"],
   ["O Acre faz fronteira com o departamento de Pando; Cobija, sua capital, fica em frente a Brasiléia/Epitaciolândia."], "Acre × Bolívia: departamento de Pando.", "O departamento boliviano vizinho.")
Qs(S, "O Santo Daime, religião que usa a ayahuasca em seus rituais, teve origem em Rio Branco, onde foi fundado por:",
   "Raimundo Irineu Serra (Mestre Irineu), na década de 1930", ["Chico Mendes", "Plácido de Castro", "Neutel Maia", "Luis Gálvez"],
   ["O Santo Daime foi fundado por Mestre Irineu (Raimundo Irineu Serra) em Rio Branco, na década de 1930, no Alto Santo."], "Santo Daime: Mestre Irineu, Rio Branco, anos 1930.", "A origem do Santo Daime.")
Qs(S, "Uma colocação, no mundo dos seringais, é:",
   "a unidade de moradia e trabalho do seringueiro, na qual ficam sua casa e as estradas de seringa", ["uma cooperativa de seringueiros", "o armazém do seringalista", "um posto de saúde", "uma escola rural"],
   ["A colocação reúne a casa do seringueiro e as 'estradas de seringa' (trilhas entre as seringueiras) que ele percorre."], "Colocação: casa e estradas de seringa.", "O conceito de colocação.")
Qs(S, "A Universidade Federal do Acre (UFAC), sediada em Rio Branco, foi criada em:",
   "1964", ["1903", "1962", "1988", "2010"],
   ["A UFAC foi criada em 1964, dois anos após a elevação do Acre a estado."], "UFAC: 1964.", "O ano de criação da UFAC.")
Qs(S, "O Conselho Nacional dos Seringueiros, criado em 1985, teve entre seus principais líderes:",
   "Chico Mendes", ["Plácido de Castro", "Luis Gálvez", "Neutel Maia", "Barão do Rio Branco"],
   ["O Conselho Nacional dos Seringueiros foi criado em 1985 e teve Chico Mendes como grande liderança, defendendo as reservas extrativistas."], "Conselho Nacional dos Seringueiros (1985): Chico Mendes.", "A liderança do Conselho.")
Qs(S, "A Resex Chico Mendes foi criada em:",
   "1990, após o assassinato de Chico Mendes", ["1903, após o Tratado de Petrópolis", "1962, com a criação do estado", "2010, com o novo Código Florestal", "1980, com a morte de Wilson Pinheiro"],
   ["A Reserva Extrativista Chico Mendes foi criada em 1990, atendendo à luta dos seringueiros pelo uso sustentável da floresta."], "Resex Chico Mendes: 1990.", "O ano da Resex.")
Qs(S, "Os povos indígenas do Acre vivem, em grande parte:",
   "em terras indígenas demarcadas, em áreas de floresta", ["em grandes centros urbanos, sem terras", "somente em Rio Branco", "somente em Cruzeiro do Sul", "fora do Brasil"],
   ["O Acre possui diversas terras indígenas demarcadas, onde vivem povos como Huni Kuin, Ashaninka, Jaminawa, Yawanawá e outros."], "Povos indígenas: vivem em terras demarcadas.", "A localização dos povos indígenas.")
Qs(E, "A Zona de Processamento de Exportação (ZPE) do Acre localiza-se no município de:",
   "Senador Guiomard", ["Cruzeiro do Sul", "Brasiléia", "Feijó", "Tarauacá"],
   ["A ZPE do Acre, voltada a empreendimentos exportadores, fica em Senador Guiomard, próximo a Rio Branco, na BR-364."], "ZPE do Acre: Senador Guiomard.", "O município da ZPE.")
Qs(E, "A pecuária, no Acre, tem relação com o desmatamento porque:",
   "a expansão de pastagens costuma ocorrer sobre áreas de floresta", ["a pecuária é feita em áreas urbanas", "o rebanho acreano é irrelevante", "as pastagens são plantadas em áreas de mangue", "a pecuária substitui a mineração"],
   ["A conversão de floresta em pasto é uma das principais pressões sobre a floresta amazônica, inclusive no Acre."], "Pastagens: expansão sobre áreas de floresta.", "A relação entre pecuária e desmatamento.")
Qs(E, "O setor público tem peso elevado na economia acreana principalmente porque:",
   "o estado tem pequena base industrial e grande parte do emprego e da renda vem do serviço público", ["não há serviço público no Acre", "o setor público é pequeno", "a indústria pesada predomina", "a agricultura de exportação domina"],
   ["No Acre, a administração pública responde por grande parcela do PIB e do emprego formal, dada a pequena base industrial."], "Economia acreana: forte peso do setor público.", "O peso do setor público.")
Qs(E, "Entre os produtos extrativistas e agroflorestais típicos do Acre estão:",
   "castanha-do-brasil, açaí, borracha e produtos da floresta manejada", ["trigo, uva e maçã", "café e cana-de-açúcar em larga escala", "sal e petróleo", "algodão e soja irrigados"],
   ["Castanha, açaí, látex, madeira de manejo e frutos da floresta fazem parte da economia extrativista e agroflorestal acreana."], "Acre: castanha, açaí, borracha e manejo florestal.", "Os produtos típicos.")
Qs(E, "A BR-364 é fundamental para o Acre porque:",
   "liga o estado a Rondônia e ao restante do País, passando por Rio Branco e chegando a Cruzeiro do Sul", ["liga o Acre ao litoral do Nordeste por ferrovia", "é uma hidrovia", "liga apenas Rio Branco a Xapuri", "passa pelo Chile"],
   ["A BR-364 é a principal rodovia de ligação do Acre com o Sudeste/Centro-Oeste, via Rondônia, e liga Rio Branco a Cruzeiro do Sul."], "BR-364: Acre ↔ Rondônia e restante do País.", "A importância da BR-364.")
Qs(E, "O Acre integra a Amazônia Legal, o que implica, entre outras coisas:",
   "regras ambientais e de desenvolvimento específicas para a região, como o regime de reserva legal", ["isenção total de leis ambientais", "proibição de qualquer atividade econômica", "inclusão automática na Zona Franca de Manaus", "regras idênticas às do Sul do País"],
   ["Os Estados da Amazônia Legal têm regras próprias, como percentuais maiores de reserva legal em propriedades rurais."], "Amazônia Legal: regras ambientais específicas.", "O significado da Amazônia Legal.")
salvar()
