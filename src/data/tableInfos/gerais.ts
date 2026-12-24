import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  ana_met: { "Ponto": {
    "Fato": ["É o que se pode comprovar.", "“O carro passou pela câmera às 14h.”"],
    "Inferência": ["É o que se conclui a partir dos fatos. Pode estar errada.", "“O carro passou às 14h e às 14h20; deve ter parado na região.”"],
    "Hipótese": ["É uma explicação possível, que ainda precisa ser testada.", "“O motorista foi encontrar alguém.”"],
    "ACH": ["Análise de hipóteses concorrentes: coloca várias explicações lado a lado e procura as provas que derrubam cada uma.", "A hipótese que resta com menos provas contra ela é a mais forte."],
  } },
  ana_vinc: { "Ponto": {
    "Nós": ["São os pontos do diagrama: pessoas, telefones, contas, veículos, endereços.", "João é um nó, e o telefone dele é outro."],
    "Arestas": ["São as linhas que ligam os pontos e dizem qual é a relação.", "“João — ligou 12 vezes para — Pedro.”"],
    "Centralidade": ["Mostra quem tem mais ligações. É uma pista de importância, não prova de chefia.", "Todos ligam para o mesmo número: vale investigar quem é."],
    "Fonte": ["Cada linha precisa dizer de onde veio a informação.", "“Sócios, conforme contrato social.”"],
  } },
  ana_tempo: { "Ponto": {
    "Linha do tempo": ["Coloca os fatos em ordem, cada um com data, hora e origem.", "“14h05, saque; fonte: extrato bancário.”"],
    "Fuso": ["Coloque todos os horários no mesmo fuso antes de comparar.", "Registro em UTC às 20h são 15h no Acre."],
    "Lacunas": ["Período sem registro também merece pergunta.", "O celular ficou desligado só na hora do crime."],
  } },
  ana_com: { "Ponto": {
    "Bilhetagem": ["São os dados da ligação, e não a conversa.", "“Ligação de 3 minutos às 22h, por tal antena.”"],
    "Interceptação": ["É ouvir ou ler o conteúdo durante a comunicação. Só com ordem do juiz, na forma da Lei 9.296/1996.", "Escutar a ligação do investigado com autorização judicial."],
    "ERB": ["É a antena do celular. Mostra a região, não o endereço exato.", "O celular usou a antena do bairro, mas isso não prova que estava na casa."],
  } },
  ana_cruz: { "Ponto": {
    "Chave comum": ["É o dado que aparece nas duas bases e permite ligar uma à outra.", "O CPF está no cadastro de veículos e na lista de hóspedes."],
    "Padronizar": ["Deixe os dados no mesmo formato, ou o sistema não reconhece que são iguais.", "“123.456.789-00” e “12345678900” precisam ficar iguais."],
    "Homônimos": ["Nome igual não é pessoa igual. Confira outro dado.", "Dois “José da Silva”: compare a data de nascimento e a mãe."],
  } },
  ana_org: { "Ponto": {
    "Estrutura": ["Cada linha é um registro e cada coluna, um tipo de dado.", "Uma ligação por linha, com colunas de data, hora e número."],
    "Padrão": ["Escreva sempre do mesmo jeito.", "Use só “Rio Branco”, e não também “RB” ou “R. Branco”."],
    "Original": ["Trabalhe em uma cópia e guarde o arquivo recebido sem mudar nada.", "Se a planilha der erro, volta-se ao original."],
  } },
  ana_prod: {
    "Parte": {
      "Título e identificação": ["Diz do que trata, quem fez e quando.", "“Relatório 12/2026: ligações da linha X, de março a maio.”"],
      "Finalidade": ["Explica para que o relatório foi feito.", "“Verificar se João e Pedro tinham contato.”"],
      "Fontes e método": ["Conta de onde vieram os dados e o que foi feito com eles.", "“Extrato da operadora, com horários convertidos para o fuso do Acre.”"],
      "Fatos": ["Só o que está comprovado, sem opinião.", "“Houve 42 ligações entre as duas linhas.”"],
      "Análise": ["Explica o que os fatos podem significar, e deixa claro que é interpretação.", "“A frequência indica contato habitual.”"],
      "Conclusão": ["Responde à pergunta da finalidade.", "“Os dados mostram contato frequente entre as linhas.”"],
      "Recomendações": ["Sugere os próximos passos.", "“Identificar quem usava a segunda linha.”"],
      "Limitações": ["Diz o que os dados não provam.", "“O extrato não mostra quem falava ao telefone.”"],
    },
    "Ponto": {
      "Estrutura": ["Diga a resposta, mostre em que se baseia e aponte o que falta saber.", "“Havia contato (conclusão), por 42 ligações (fundamento); não se sabe quem falava (lacuna).”"],
      "Linguagem": ["Frases diretas, sem adjetivo nem opinião pessoal.", "Em vez de “muitíssimas ligações”, escreva “42 ligações”."],
      "Confiança": ["Diga o quanto a conclusão é segura e de onde ela vem.", "“Confiança alta: duas fontes independentes.”"],
    },
  },
  ana_geo: { "Ponto": {
    "Lat., long.": ["Primeiro a latitude, depois a longitude. Trocar leva a outro lugar do mundo.", "Rio Branco: cerca de −9,97, −67,81."],
    "Negativos": ["Latitude negativa é Sul. Longitude negativa é Oeste.", "No Acre, os dois números são negativos."],
    "Mancha criminal": ["É a área do mapa onde os crimes se concentram.", "Três quarteirões juntos somam metade dos furtos do bairro."],
  } },
  ana_prot: { "Ponto": {
    "Sigilo": ["Use só os meios do órgão para guardar e enviar dados.", "Não mande relatório por aplicativo pessoal."],
    "Integridade": ["O hash funciona como uma impressão digital do arquivo e mostra se ele mudou.", "Hash igual na coleta e na entrega: o arquivo é o mesmo."],
    "Acesso": ["Só acessa quem precisa daquilo para o trabalho, mesmo entre colegas.", "Consultar a ficha de um vizinho por curiosidade é proibido."],
    "Qualidade": ["O dado precisa estar certo, sem faltas e em dia.", "Endereço de dez anos atrás pode levar a equipe à casa errada."],
  } },
  ana_conc: { "Ponto": {
    "Ciclo": ["São as etapas da produção de informação, da pergunta à entrega.", "Definir a dúvida, buscar dados, arrumar, interpretar e enviar a quem decide."],
    "OSINT": ["É a busca em fontes que qualquer pessoa pode acessar.", "Notícias, diário oficial e perfis públicos."],
    "Oportunidade": ["Informação boa que chega tarde não serve.", "O relatório precisa chegar antes da operação."],
  } },
  adm_funcoes: { "Ponto": {
    "PODC": ["São as quatro funções da administração, nessa ordem.", "Definir a meta, dividir tarefas, orientar a equipe e conferir o resultado."],
    "Eficiência": ["É fazer bem, com menos gasto. Olha para os meios.", "Atender o mesmo número de pessoas com metade do papel."],
    "Eficácia": ["É alcançar a meta. Olha para o resultado.", "A meta era 100 atendimentos, e foram feitos 100."],
    "Efetividade": ["É mudar a realidade. Olha para o impacto.", "Depois da campanha, os acidentes caíram de verdade."],
  } },
  adm_plan: { "Ponto": {
    "Estratégico": ["Feito pela cúpula, olha a organização inteira e o futuro distante.", "“Ser referência em investigação em 5 anos.”"],
    "Tático": ["Feito pela gerência, traduz a estratégia para cada setor.", "O departamento planeja os cursos do ano."],
    "Operacional": ["Feito por quem executa, detalha a tarefa do dia a dia.", "A escala de plantão da semana."],
    "SWOT": ["Forças e fraquezas são internas. Oportunidades e ameaças são externas.", "Equipe treinada é força; corte de verba pelo governo é ameaça."],
  } },
  adm_org: { "Ponto": {
    "Linear": ["Cada pessoa tem um só chefe. É simples e clara.", "Soldado, sargento, tenente: ordem de cima para baixo."],
    "Funcional": ["Cada especialista manda na sua área, então a pessoa pode ter vários chefes.", "O mesmo empregado ouve o chefe de qualidade e o de manutenção."],
    "Matricial": ["Junta departamento e projeto: a pessoa responde aos dois.", "A analista responde ao setor de TI e ao gerente do projeto."],
    "Amplitude": ["É quantas pessoas cada chefe comanda. Muita gente por chefe deixa a estrutura mais achatada.", "Um chefe com 20 subordinados tem amplitude larga."],
  } },
  adm_dir: { "Ponto": {
    "Maslow": ["As necessidades formam uma pirâmide, da mais básica à realização pessoal.", "Quem não tem o que comer pensa menos em reconhecimento."],
    "Herzberg": ["Fatores higiênicos, como salário, evitam a insatisfação. Os motivadores, como reconhecimento, trazem satisfação.", "Ar-condicionado evita reclamação, mas não motiva sozinho."],
    "McGregor": ["Teoria X: o chefe acha que as pessoas evitam o trabalho e controla. Teoria Y: acha que elas buscam responsabilidade e dá autonomia.", "Vigiar cada pausa é X; combinar metas e confiar é Y."],
    "Situacional": ["Não há um estilo melhor: depende de quanto a equipe está preparada.", "Novato recebe instrução detalhada; veterano recebe a tarefa e decide como fazer."],
  } },
  adm_ctrl: { "Ponto": {
    "Etapas": ["Definir o esperado, medir o que ocorreu, comparar e corrigir.", "Meta de 50 laudos, foram 40: descobrir o motivo e ajustar."],
    "Tipos": ["Antes, durante ou depois da ação.", "Conferir o edital antes de publicar é prévio; auditar as contas do ano passado é posterior."],
    "PDCA": ["É um ciclo de melhoria: quando acaba, começa de novo.", "Testar um formulário, ver os erros, corrigir e adotar a versão nova."],
  } },
  adm_qual: { "Ponto": {
    "Ishikawa": ["Diagrama em forma de espinha de peixe, que organiza as causas de um problema.", "Atraso nos laudos: causas em pessoas, máquinas, método e material."],
    "Pareto": ["Poucas causas costumam gerar a maior parte dos problemas. Comece por elas.", "20% dos tipos de erro causam 80% das reclamações."],
    "5W2H": ["Plano de ação com sete perguntas: o quê, por quê, onde, quando, quem, como e quanto custa.", "“Trocar os computadores, na sede, em maio, pela equipe de TI, por R$ 50 mil…”"],
    "Lei 13.460/2017": ["Trata da participação, proteção e defesa dos direitos de quem usa serviço público.", "O cidadão pode reclamar na ouvidoria sobre a demora no atendimento."],
  } },
  acre_hist: {
    "Personagem": {
      "Luis Gálvez": ["Espanhol que proclamou uma república no Acre antes da Revolução Acreana.", "Se a questão fala em 1899, pense nele, e não em Plácido de Castro."],
      "Plácido de Castro": ["Gaúcho que comandou os seringueiros na luta armada contra a Bolívia.", "Se a questão fala em combate, de 1902 a 1903, é ele."],
      "Barão do Rio Branco": ["Ministro que resolveu a disputa pela negociação, e não pela guerra.", "A capital, Rio Branco, tem o nome dele."],
      "José Guiomard dos Santos": ["Foi nomeado pela União para governar o Território. Depois, como deputado federal, apresentou o projeto que virou a Lei 4.070/1962.", "Se a questão falar no autor do projeto que criou o Estado, é ele. Primeiro governador eleito, não."],
      "José Augusto de Araújo": ["Venceu a primeira eleição para governador do Estado, em 1962. Foi obrigado a renunciar em maio de 1964, depois do golpe militar.", "Se a questão falar no primeiro governador eleito do Estado, é ele."],
      "Chico Mendes": ["Defendeu a floresta e o trabalho dos seringueiros. Foi assassinado em Xapuri, em 1988.", "Se a questão fala em empates e reservas extrativistas, é ele."],
    },
    "Ponto": {
      "Revolução Acreana": ["Luta armada dos seringueiros brasileiros contra o domínio da Bolívia.", "Começou em Xapuri, em agosto de 1902."],
      "Tratado de Petrópolis": ["Acordo em que a Bolívia passou o Acre ao Brasil, em troca de dinheiro, terras e da estrada de ferro Madeira-Mamoré.", "É com a Bolívia; o acordo de limites com o Peru veio depois, em 1909."],
      "Território": ["Depois do tratado, o Acre passou a ser administrado pela União.", "Foi o primeiro território federal do Brasil."],
      "Estado": ["O Acre deixou de ser território e ganhou governo próprio.", "Foram 58 anos como território: de 1904 a 1962."],
    },
  },
  acre_geo: { "Ponto": {
    "Fronteiras": ["Fronteira é o limite com outro país.", "Assis Brasil fica na região em que Brasil, Peru e Bolívia se encontram."],
    "Divisas": ["Divisa é o limite com outro estado do Brasil.", "O Acre não faz divisa com Mato Grosso."],
    "Municípios": ["É o número total de cidades com prefeitura própria.", "Rio Branco, Cruzeiro do Sul e Sena Madureira são três delas."],
    "Fuso": ["O Acre fica 2 horas atrás de Brasília.", "Meio-dia em Brasília são 10h em Rio Branco."],
  } },
  acre_soc: {
    "Órgão": {
      "Polícia Civil (PCAC)": ["Trabalha depois do crime, para descobrir o autor e reunir provas.", "Abre o inquérito de um roubo em Rio Branco."],
      "Polícia Militar (PMAC)": ["Trabalha à vista de todos, para evitar o crime.", "Faz a ronda no centro da cidade."],
      "Corpo de Bombeiros Militar (CBMAC)": ["Atua em incêndio, resgate e desastre.", "Retira famílias de casa na cheia do Rio Acre."],
      "Polícia Penal e IAPEN": ["Cuidam dos presídios. O IAPEN administra; a Polícia Penal faz a segurança.", "Escolta de um preso até o hospital."],
      "Instituto Socioeducativo (ISE)": ["Atende adolescentes, que não vão para presídio.", "Um adolescente de 16 anos cumpre internação em unidade do ISE."],
      "SEJUSP (Secretaria de Justiça e Segurança Pública)": ["Planeja e junta o trabalho das forças. Não investiga.", "Organiza uma operação com Polícia Civil e Militar."],
    },
    "Ponto": {
      "Migração": ["Muitos nordestinos vieram trabalhar na extração da borracha, em grande parte fugindo da seca.", "Isso explica a influência nordestina na comida e nas festas."],
      "Indígenas": ["Pano e Aruak são as principais famílias de línguas indígenas do Acre.", "Huni Kuin é do tronco Pano; Ashaninka, do Aruak."],
      "Empates": ["Famílias inteiras se colocavam, em paz, na frente de quem ia derrubar a floresta.", "Chico Mendes e Wilson Pinheiro foram líderes desse movimento."],
      "Soldados da borracha": ["Trabalhadores levados à Amazônia para produzir borracha para os Aliados na guerra.", "Eles não lutaram na Europa: trabalharam nos seringais."],
    },
  },
  acre_eco: { "Ponto": {
    "Borracha": ["A procura por látex trouxe os primeiros grandes grupos de migrantes.", "Sem os seringais, a ocupação brasileira teria sido outra."],
    "BR-364": ["Atravessa o Acre e é a ligação por terra com o resto do Brasil.", "Vai de Rio Branco a Cruzeiro do Sul e, para o outro lado, a Porto Velho."],
    "BR-317": ["Leva à fronteira e se liga à estrada que chega ao oceano Pacífico.", "Passa por Brasileia e chega a Assis Brasil."],
    "Resex": ["Reserva extrativista: a comunidade continua ali e usa a floresta sem destruí-la.", "A Reserva Chico Mendes, com coleta de castanha e látex."],
  } },
};
