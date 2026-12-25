import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  ana_met: {
    "Teste rápido": {
      "Viés de confirmação é o quê?": ["Viés é uma tendência a errar sempre para o mesmo lado. Neste, a pessoa só enxerga o que combina com o que já acha.", "O analista suspeita de João e ignora a câmera que mostra João em outro lugar."],
      "Hipótese é fato?": ["Hipótese é uma explicação possível. Só depois de testada com provas ela pode ser aceita ou descartada.", "“O dono simulou o furto” é hipótese. “A porta não foi arrombada” é fato."],
    },
    "Ponto": {
    "Fato": ["É o que se pode comprovar.", "“O carro passou pela câmera às 14h.”"],
    "Inferência": ["É o que se conclui a partir dos fatos. Pode estar errada.", "“O carro passou às 14h e às 14h20; deve ter parado na região.”"],
    "Hipótese": ["É uma explicação possível, que ainda precisa ser testada.", "“O motorista foi encontrar alguém.”"],
    "ACH": ["Análise de hipóteses concorrentes: coloca várias explicações lado a lado e procura as provas que derrubam cada uma.", "A hipótese que resta com menos provas contra ela é a mais forte."],
  } },
  ana_vinc: {
    "Teste rápido": {
      "Vínculo prova autoria?": ["Vínculo só mostra que existe uma ligação. Não diz o motivo dela nem quem praticou o crime.", "Maria ligou para o suspeito dez vezes. Pode ser a mãe dele."],
      "O que são as arestas?": ["No diagrama, nós são os pontos: pessoas, telefones, empresas. Arestas são as linhas que ligam um ponto a outro.", "Ana e Beto são nós. A ligação telefônica entre os dois é a aresta."],
    },
    "Ponto": {
    "Nós": ["São os pontos do diagrama: pessoas, telefones, contas, veículos, endereços.", "João é um nó, e o telefone dele é outro."],
    "Arestas": ["São as linhas que ligam os pontos e dizem qual é a relação.", "“João — ligou 12 vezes para — Pedro.”"],
    "Centralidade": ["Mostra quem tem mais ligações. É uma pista de importância, não prova de chefia.", "Todos ligam para o mesmo número: vale investigar quem é."],
    "Fonte": ["Cada linha precisa dizer de onde veio a informação.", "“Sócios, conforme contrato social.”"],
  } },
  ana_tempo: {
    "Teste rápido": {
      "Acre está quantas horas atrás de Brasília?": ["Ao juntar dados de lugares diferentes, é preciso pôr tudo no mesmo horário. Senão, a ordem dos fatos sai errada.", "Um registro de Brasília às 15h e uma câmera do Acre às 13h mostram o mesmo momento."],
      "Coincidência temporal prova causa?": ["Duas coisas ao mesmo tempo podem não ter relação. Para falar em causa, é preciso outra prova.", "Houve queda de energia e, na mesma hora, um furto. Pode ser coincidência."],
    },
    "Ponto": {
    "Linha do tempo": ["Coloca os fatos em ordem, cada um com data, hora e origem.", "“14h05, saque; fonte: extrato bancário.”"],
    "Fuso": ["Coloque todos os horários no mesmo fuso antes de comparar.", "Registro em UTC às 20h são 15h no Acre."],
    "Lacunas": ["Período sem registro também merece pergunta.", "O celular ficou desligado só na hora do crime."],
  } },
  ana_com: {
    "Teste rápido": {
      "Bilhetagem traz o conteúdo da conversa?": ["Bilhetagem é o registro das ligações: quem, para quem, quando e por quanto tempo. O conteúdo vem da interceptação, com ordem do juiz.", "O extrato mostra ligação de 3 minutos às 20h. Não mostra o que foi dito."],
      "ERB dá a localização exata?": ["ERB é a antena da operadora. O registro mostra qual antena atendeu o celular, e cada antena cobre uma região.", "O celular usou a antena do Centro: a pessoa estava naquela região, e não em um endereço certo."],
    },
    "Ponto": {
    "Bilhetagem": ["São os dados da ligação, e não a conversa.", "“Ligação de 3 minutos às 22h, por tal antena.”"],
    "Interceptação": ["É ouvir ou ler o conteúdo durante a comunicação. Só com ordem do juiz, na forma da Lei 9.296/1996.", "Escutar a ligação do investigado com autorização judicial."],
    "ERB": ["É a antena do celular. Mostra a região, não o endereço exato.", "O celular usou a antena do bairro, mas isso não prova que estava na casa."],
  } },
  ana_cruz: {
    "Teste rápido": {
      "Melhor chave para cruzar pessoas?": ["O CPF é único para cada pessoa. O nome pode repetir ou estar escrito de outro jeito.", "Há duas “Maria da Silva” na lista. Pelo CPF, dá para saber quem é quem."],
      "O que é falso positivo?": ["O sistema diz que é a mesma pessoa, mas não é. Por isso o resultado precisa ser conferido.", "Pai e filho com o mesmo nome aparecem como uma pessoa só."],
    },
    "Ponto": {
    "Chave comum": ["É o dado que aparece nas duas bases e permite ligar uma à outra.", "O CPF está no cadastro de veículos e na lista de hóspedes."],
    "Padronizar": ["Deixe os dados no mesmo formato, ou o sistema não reconhece que são iguais.", "“123.456.789-00” e “12345678900” precisam ficar iguais."],
    "Homônimos": ["Nome igual não é pessoa igual. Confira outro dado.", "Dois “José da Silva”: compare a data de nascimento e a mãe."],
  } },
  ana_org: {
    "Teste rápido": {
      "Pode trabalhar direto no arquivo original?": ["O original precisa ficar igual para poder ser conferido depois. Todo o trabalho é feito na cópia.", "Você apaga uma coluna sem querer. Se foi na cópia, basta copiar o original de novo."],
      "Célula mesclada ajuda na análise?": ["Mesclar junta células e deixa buracos vazios. Filtros, ordenação e fórmulas passam a errar.", "Se “Rio Branco” está mesclado em 5 linhas, o filtro pode achar só a primeira."],
    },
    "Ponto": {
    "Estrutura": ["Cada linha é um registro e cada coluna, um tipo de dado.", "Uma ligação por linha, com colunas de data, hora e número."],
    "Padrão": ["Escreva sempre do mesmo jeito.", "Use só “Rio Branco”, e não também “RB” ou “R. Branco”."],
    "Original": ["Trabalhe em uma cópia e guarde o arquivo recebido sem mudar nada.", "Se a planilha der erro, volta-se ao original."],
  } },
  ana_prod: {
    "Teste rápido": {
      "Onde vai a conclusão principal?": ["Quem decide lê primeiro o começo. A conclusão vem logo, e as provas vêm depois.", "“As três contas são da mesma pessoa. Veja a seguir como chegamos a isso.”"],
      "Relatório deve indicar lacunas?": ["Lacuna é o que ainda não se sabe. Mostrar isso evita que o leitor confie demais no resultado.", "“Não tivemos acesso ao extrato de maio.” Assim, quem lê sabe o que falta."],
    },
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
  ana_geo: {
    "Teste rápido": {
      "Latitude negativa indica qual hemisfério?": ["Latitude mede a distância até a linha do Equador. Positiva é norte; negativa é sul. Longitude negativa é oeste.", "Rio Branco fica perto de −9,97 e −67,8: sul e oeste."],
      "O que é mapa de calor?": ["As cores mais fortes mostram onde há mais registros. Ele mostra onde, mas não explica por quê.", "A praça aparece em vermelho no mapa de furtos: há muitos registros ali."],
    },
    "Ponto": {
    "Lat., long.": ["Primeiro a latitude, depois a longitude. Trocar leva a outro lugar do mundo.", "Rio Branco: cerca de −9,97, −67,81."],
    "Negativos": ["Latitude negativa é Sul. Longitude negativa é Oeste.", "No Acre, os dois números são negativos."],
    "Mancha criminal": ["É a área do mapa onde os crimes se concentram.", "Três quarteirões juntos somam metade dos furtos do bairro."],
  } },
  ana_prot: {
    "Teste rápido": {
      "O que é necessidade de conhecer?": ["Ter o cargo não basta: é preciso que a informação seja necessária para a tarefa daquela pessoa.", "O policial tem senha do sistema, mas não pode consultar os dados do vizinho por curiosidade."],
      "Hash garante o quê?": ["Integridade é a certeza de que o arquivo não mudou. Para sigilo, usa-se criptografia.", "O hash do vídeo na coleta e no laudo é o mesmo: ninguém alterou o arquivo."],
    },
    "Ponto": {
    "Sigilo": ["Use só os meios do órgão para guardar e enviar dados.", "Não mande relatório por aplicativo pessoal."],
    "Integridade": ["O hash funciona como uma impressão digital do arquivo e mostra se ele mudou.", "Hash igual na coleta e na entrega: o arquivo é o mesmo."],
    "Acesso": ["Só acessa quem precisa daquilo para o trabalho, mesmo entre colegas.", "Consultar a ficha de um vizinho por curiosidade é proibido."],
    "Qualidade": ["O dado precisa estar certo, sem faltas e em dia.", "Endereço de dez anos atrás pode levar a equipe à casa errada."],
  } },
  ana_conc: {
    "Teste rápido": {
      "OSINT é o quê?": ["Fontes abertas são as que qualquer pessoa pode consultar de forma legal. Aberta não quer dizer sempre verdadeira.", "Diário Oficial, notícia de jornal e perfil público em rede social."],
      "Última fase do ciclo?": ["Difundir é entregar o resultado a quem precisa dele para decidir. Informação que não chega a ninguém não ajuda.", "O relatório pronto é enviado ao delegado do caso, e não a todo o órgão."],
    },
    "Ponto": {
    "Ciclo": ["São as etapas da produção de informação, da pergunta à entrega.", "Definir a dúvida, buscar dados, arrumar, interpretar e enviar a quem decide."],
    "OSINT": ["É a busca em fontes que qualquer pessoa pode acessar.", "Notícias, diário oficial e perfis públicos."],
    "Oportunidade": ["Informação boa que chega tarde não serve.", "O relatório precisa chegar antes da operação."],
  } },
  adm_funcoes: {
    "Teste rápido": {
      "Qual habilidade pesa mais no nível estratégico?": ["Conceitual é a capacidade de ver a organização como um todo. No nível operacional, pesa mais a técnica. A humana é importante em todos.", "O diretor pensa no futuro do órgão. O técnico precisa saber usar o equipamento."],
      "Atingir a meta gastando o dobro é eficiente?": ["Eficácia é chegar ao resultado. Eficiência é usar bem os recursos para isso.", "Entregou o serviço no prazo, mas gastou R$ 200 mil em vez de R$ 100 mil."],
    },
    "Ponto": {
    "PODC": ["São as quatro funções da administração, nessa ordem.", "Definir a meta, dividir tarefas, orientar a equipe e conferir o resultado."],
    "Eficiência": ["É fazer bem, com menos gasto. Olha para os meios.", "Atender o mesmo número de pessoas com metade do papel."],
    "Eficácia": ["É alcançar a meta. Olha para o resultado.", "A meta era 100 atendimentos, e foram feitos 100."],
    "Efetividade": ["É mudar a realidade. Olha para o impacto.", "Depois da campanha, os acidentes caíram de verdade."],
  } },
  adm_plan: {
    "Situação": {
      "Importante e urgente": ["Pesa no resultado e não pode esperar. Vem antes de tudo.", "O prazo do inquérito vence hoje: conclua antes de qualquer outra tarefa."],
      "Importante e não urgente": ["Pesa no resultado, mas ainda há tempo. É o melhor quadrante para trabalhar, porque evita correria.", "Reservar a sexta-feira para conferir os prazos do mês seguinte."],
      "Não importante e urgente": ["Tem pressa, mas pesa pouco no seu resultado. Se outra pessoa puder fazer, passe adiante.", "Um pedido de cópia para hoje, que o protocolo pode atender."],
      "Não importante e não urgente": ["Não tem pressa nem peso. Só toma tempo.", "Reler mensagens antigas sem motivo."],
    },
    "Teste rápido": {
      "Nova lei que afeta a instituição é força ou ameaça?": ["Força e fraqueza são de dentro da instituição. Oportunidade e ameaça vêm de fora. A lei vem de fora.", "Lei que dá mais verba: oportunidade. Lei que corta verba: ameaça."],
      "Visão é presente ou futuro?": ["Visão é aonde a instituição quer chegar. Missão é o motivo de ela existir hoje.", "Missão: “proteger o cidadão”. Visão: “ser referência em investigação até 2030”."],
    },
    "Ponto": {
    "Estratégico": ["Feito pela cúpula, olha a organização inteira e o futuro distante.", "“Ser referência em investigação em 5 anos.”"],
    "Tático": ["Feito pela gerência, traduz a estratégia para cada setor.", "O departamento planeja os cursos do ano."],
    "Operacional": ["Feito por quem executa, detalha a tarefa do dia a dia.", "A escala de plantão da semana."],
    "SWOT": ["Forças e fraquezas são internas. Oportunidades e ameaças são externas.", "Equipe treinada é força; corte de verba pelo governo é ameaça."],
  } },
  adm_org: {
    "Tipo de material": {
      "Consumo": ["Acaba, transforma-se ou perde a forma com o uso. Fica no almoxarifado até ser entregue.", "A folha impressa não volta a ser folha em branco."],
      "Permanente": ["Continua sendo o mesmo objeto depois de usado e dura mais de dois anos. Recebe número de patrimônio.", "A mesa usada todo dia continua sendo mesa."],
    },
    "Etapa do bem": {
      "Tombamento": ["É a entrada do bem no patrimônio, com descrição e número próprio.", "O computador novo recebe a plaqueta 01234."],
      "Termo de responsabilidade": ["Documento que liga o bem a um responsável pela guarda.", "A chefe do cartório assina o termo dos computadores da sala."],
      "Movimentação": ["Registro da mudança de local ou de responsável.", "A impressora passou do cartório para o plantão, e o sistema foi atualizado."],
      "Inventário": ["Conferência do registro com o que existe de verdade.", "O sistema mostra 10 cadeiras, mas a sala tem 9: é preciso apurar."],
      "Baixa": ["Retirada do bem do registro patrimonial, com motivo e autorização.", "Mesa quebrada e sem conserto sai do patrimônio depois do processo de baixa."],
    },
    "Teste rápido": {
      "Qual estrutura quebra a unidade de comando?": ["Unidade de comando é cada pessoa ter um só chefe. Nessas duas estruturas, ela pode receber ordens de mais de um.", "Na matricial, o servidor responde ao chefe do setor e ao chefe do projeto."],
      "Organograma mostra o quê?": ["É o desenho dos cargos e de quem manda em quem. Não mostra amizades nem a influência informal.", "Uma secretária muito influente não aparece assim no organograma."],
    },
    "Ponto": {
    "Linear": ["Cada pessoa tem um só chefe. É simples e clara.", "Soldado, sargento, tenente: ordem de cima para baixo."],
    "Funcional": ["Cada especialista manda na sua área, então a pessoa pode ter vários chefes.", "O mesmo empregado ouve o chefe de qualidade e o de manutenção."],
    "Matricial": ["Junta departamento e projeto: a pessoa responde aos dois.", "A analista responde ao setor de TI e ao gerente do projeto."],
    "Amplitude": ["É quantas pessoas cada chefe comanda. Muita gente por chefe deixa a estrutura mais achatada.", "Um chefe com 20 subordinados tem amplitude larga."],
  } },
  adm_dir: {
    "Estilo no conflito": {
      "Competir": ["Um lado vence e o outro perde.", "No incêndio, o chefe manda sair do prédio sem abrir debate."],
      "Acomodar": ["A pessoa abre mão do que queria para atender ao outro.", "Você troca o plantão porque o colega tem uma consulta médica."],
      "Evitar": ["Ninguém resolve nada por enquanto. Se virar hábito, o problema cresce.", "Deixar a conversa para amanhã, quando todos estiverem calmos."],
      "Compromisso": ["Meio-termo: cada um ganha uma parte e perde outra.", "Dois colegas querem a mesma folga, e cada um fica com meio dia."],
      "Colaborar": ["Os dois explicam o que precisam e acham uma saída que atende a ambos.", "Um precisava da manhã, e o outro da tarde. A escala nova atendeu aos dois."],
    },
    "Teste rápido": {
      "Topo da pirâmide de Maslow?": ["Maslow pôs as necessidades em degraus: fisiológicas, segurança, sociais, estima e autorrealização. O topo é usar todo o seu potencial.", "Quem tem comida, segurança, amigos e respeito busca realizar um sonho profissional."],
      "Boas condições de trabalho motivam, para Herzberg?": ["Fator higiênico evita a insatisfação, mas não motiva. O que motiva é o próprio trabalho: reconhecimento, desafio e crescimento.", "Ar-condicionado e salário em dia evitam reclamação. Um elogio por um bom trabalho motiva."],
    },
    "Ponto": {
    "Maslow": ["As necessidades formam uma pirâmide, da mais básica à realização pessoal.", "Quem não tem o que comer pensa menos em reconhecimento."],
    "Herzberg": ["Fatores higiênicos, como salário, evitam a insatisfação. Os motivadores, como reconhecimento, trazem satisfação.", "Ar-condicionado evita reclamação, mas não motiva sozinho."],
    "McGregor": ["Teoria X: o chefe acha que as pessoas evitam o trabalho e controla. Teoria Y: acha que elas buscam responsabilidade e dá autonomia.", "Vigiar cada pausa é X; combinar metas e confiar é Y."],
    "Situacional": ["Não há um estilo melhor: depende de quanto a equipe está preparada.", "Novato recebe instrução detalhada; veterano recebe a tarefa e decide como fazer."],
  } },
  adm_ctrl: {
    "Teste rápido": {
      "Em que letra do PDCA está a verificação?": ["PDCA: planejar, fazer, verificar e agir. No C, compara-se o resultado com a meta.", "A meta era 30 laudos e saíram 20. Perceber isso é o C. Corrigir a causa é o A."],
      "Controle prévio acontece quando?": ["Prévio é antes, para evitar o erro. Concomitante é durante. Posterior é depois, para corrigir ou aprender.", "Conferir o edital antes de publicar: prévio."],
    },
    "Ponto": {
    "Etapas": ["Definir o esperado, medir o que ocorreu, comparar e corrigir.", "Meta de 50 laudos, foram 40: descobrir o motivo e ajustar."],
    "Tipos": ["Antes, durante ou depois da ação.", "Conferir o edital antes de publicar é prévio; auditar as contas do ano passado é posterior."],
    "PDCA": ["É um ciclo de melhoria: quando acaba, começa de novo.", "Testar um formulário, ver os erros, corrigir e adotar a versão nova."],
  } },
  adm_qual: {
    "Direção do fluxo": {
      "Descendente": ["Desce na hierarquia: ordens, metas e orientações.", "A delegada distribui a ordem de serviço."],
      "Ascendente": ["Sobe na hierarquia: resultados, dúvidas e problemas.", "O investigador entrega o relatório à chefia."],
      "Horizontal": ["Fica no mesmo nível e ajuda a coordenar o trabalho.", "Dois chefes de setor combinam a data da mudança."],
      "Diagonal": ["Cruza nível e setor ao mesmo tempo. Agiliza, mas a chefia direta deve ficar informada.", "Um agente tira dúvida com a chefia da perícia."],
    },
    "Teste rápido": {
      "Espinha de peixe é qual ferramenta?": ["O desenho parece uma espinha: a cabeça é o problema, e os ossos são as causas possíveis.", "Problema: laudos atrasados. Ossos: pessoas, máquinas, método, material."],
      "O que é o \"H\" de 5W2H?": ["5W2H é uma lista de perguntas para montar um plano: o quê, por quê, onde, quando, quem, como e quanto custa.", "Curso para a equipe. How: aulas on-line. How much: R$ 3 mil."],
    },
    "Ponto": {
    "Ishikawa": ["Diagrama em forma de espinha de peixe, que organiza as causas de um problema.", "Atraso nos laudos: causas em pessoas, máquinas, método e material."],
    "Pareto": ["Poucas causas costumam gerar a maior parte dos problemas. Comece por elas.", "20% dos tipos de erro causam 80% das reclamações."],
    "5W2H": ["Plano de ação com sete perguntas: o quê, por quê, onde, quando, quem, como e quanto custa.", "“Trocar os computadores, na sede, em maio, pela equipe de TI, por R$ 50 mil…”"],
    "Lei 13.460/2017": ["Trata da participação, proteção e defesa dos direitos de quem usa serviço público.", "O cidadão pode reclamar na ouvidoria sobre a demora no atendimento."],
  } },
  acre_hist: {
    "Teste rápido": {
      "Em que ano o Acre virou Estado?": ["Antes disso, o Acre era Território Federal, administrado pela União. Em 1962, passou a ter governo próprio.", "Não confunda: 1903 é o Tratado de Petrópolis. 1962 é a elevação a Estado."],
      "Com que país foi o Tratado de Petrópolis?": ["O tratado de 1903 passou o Acre da Bolívia para o Brasil. Em troca, o Brasil pagou uma quantia e se comprometeu a construir uma ferrovia.", "Se a questão disser que o tratado foi com o Peru, está errada: com ele, o acordo de limites veio em 1909."],
      "Onde Chico Mendes foi morto?": ["Chico Mendes era líder dos seringueiros e defendia a floresta. Foi morto em dezembro de 1988, na casa dele.", "A prova pode trocar por Rio Branco ou Brasiléia. O certo é Xapuri."],
    },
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
  acre_geo: {
    "Regional": {
      "Alto Acre": ["Fica no sudeste do Estado, na fronteira com a Bolívia e o Peru.", "Xapuri, terra de Chico Mendes, está nesta regional."],
      "Baixo Acre": ["Reúne a capital e os municípios do seu entorno.", "Senador Guiomard, onde fica a ZPE, está nesta regional."],
      "Purus": ["Leva o nome do rio Purus.", "Sena Madureira está nesta regional."],
      "Tarauacá-Envira": ["Leva o nome de dois rios: Tarauacá e Envira.", "Feijó fica às margens do rio Envira."],
      "Juruá": ["Fica no extremo oeste e tem Cruzeiro do Sul como principal cidade.", "Mâncio Lima, perto da Serra do Divisor, está nesta regional."],
    },
    "Teste rápido": {
      "Qual a capital?": ["Rio Branco é a sede do governo do Estado e o município mais populoso.", "Cruzeiro do Sul é a segunda maior cidade, no Vale do Juruá. Não é a capital."],
      "Qual o fuso do Acre em relação a Brasília?": ["O Acre fica mais a oeste, onde o sol nasce mais tarde. Por isso o relógio marca menos.", "Prova às 13h no horário de Brasília: no Acre são 11h."],
    },
    "Ponto": {
    "Fronteiras": ["Fronteira é o limite com outro país.", "Assis Brasil fica na região em que Brasil, Peru e Bolívia se encontram."],
    "Divisas": ["Divisa é o limite com outro estado do Brasil.", "O Acre não faz divisa com Mato Grosso."],
    "Municípios": ["É o número total de cidades com prefeitura própria.", "Rio Branco, Cruzeiro do Sul e Tarauacá são as três mais populosas."],
    "Fuso": ["O Acre fica 2 horas atrás de Brasília.", "Meio-dia em Brasília são 10h em Rio Branco."],
  } },
  acre_soc: {
    "Indicador": {
      "IDH": ["Junta três partes da vida: saúde, educação e renda. Não mede só dinheiro.", "Um lugar com boa renda e pouca escola perde pontos no IDH."],
      "Taxa de analfabetismo": ["É uma porcentagem das pessoas de 15 anos ou mais.", "Taxa de 8,9% quer dizer cerca de 9 pessoas em cada 100."],
      "Índice de Gini": ["Compara a renda entre as pessoas. Zero é igualdade total, e 1 é concentração total.", "Se todos ganhassem o mesmo, o Gini seria zero."],
      "Renda domiciliar por pessoa": ["Mostra quanto cada morador teria se a renda da casa fosse dividida por igual.", "Casa com renda de R$ 4.000 e 4 moradores: R$ 1.000 por pessoa."],
    },
    "Manifestação": {
      "Novenário de Nossa Senhora da Glória": ["Novenário é o período de nove noites de oração antes da festa.", "Questão que cite a grande festa católica do Juruá aponta para Cruzeiro do Sul."],
      "Santo Daime": ["Nasceu no Acre, no século XX, e se espalhou para outros lugares.", "Se a questão citar Mestre Irineu, a resposta é Santo Daime."],
      "Festival Yawa": ["Celebra a cultura do próprio povo Yawanawá.", "O nome ajuda: Yawa lembra Yawanawá."],
      "Marujada": ["Os participantes representam marinheiros e cantam histórias do mar.", "O nome vem de marujo, que é marinheiro."],
      "Festival do Açaí": ["O açaí é um produto do extrativismo e da alimentação da região.", "Festa do açaí na questão: pense em Feijó."],
      "Kenê": ["São desenhos com significado para o povo, feitos principalmente em tecelagem e pintura.", "Uma bolsa de algodão com desenhos geométricos do povo Huni Kuin."],
    },
    "Teste rápido": {
      "O que eram os empates?": ["As famílias se colocavam na frente de quem ia derrubar a mata, para impedir o corte sem violência.", "Empate não tem relação com placar: vem de “empatar”, no sentido de barrar o desmatamento."],
      "Huni Kuin é o mesmo povo que Kaxinawá?": ["Huni Kuin é o nome que o próprio povo usa. Kaxinawá é o nome dado por outros e aparece em textos mais antigos.", "Se a prova tratar os dois nomes como povos diferentes, está errada."],
    },
    "Órgão": {
      "Polícia Civil (PCAC)": ["Trabalha depois do crime, para descobrir o autor e reunir provas.", "Abre o inquérito de um roubo em Rio Branco."],
      "Polícia Militar (PMAC)": ["Trabalha à vista de todos, para evitar o crime.", "Faz a ronda no centro da cidade."],
      "Corpo de Bombeiros Militar (CBMAC)": ["Atua em incêndio, resgate e desastre.", "Retira famílias de casa na cheia do Rio Acre."],
      "Polícia Penal e IAPEN": ["Cuidam dos presídios. O IAPEN administra; a Polícia Penal faz a segurança.", "Escolta de um preso até o hospital."],
      "Instituto Socioeducativo (ISE)": ["Atende adolescentes, que não vão para presídio. O STF decidiu que ele não faz parte da segurança pública.", "Um adolescente de 16 anos cumpre internação em unidade do ISE."],
      "SEJUSP (Secretaria de Justiça e Segurança Pública)": ["Planeja e junta o trabalho das forças. Não investiga.", "Organiza uma operação com Polícia Civil e Militar."],
    },
    "Ponto": {
      "Migração": ["Muitos nordestinos vieram trabalhar na extração da borracha, em grande parte fugindo da seca.", "Isso explica a influência nordestina na comida e nas festas."],
      "Indígenas": ["Pano e Aruak são as principais famílias de línguas indígenas do Acre.", "Huni Kuin é do tronco Pano; Ashaninka, do Aruak."],
      "Empates": ["Famílias inteiras se colocavam, em paz, na frente de quem ia derrubar a floresta.", "Chico Mendes e Wilson Pinheiro foram líderes desse movimento."],
      "Soldados da borracha": ["Trabalhadores levados à Amazônia para produzir borracha para os Aliados na guerra.", "Eles não lutaram na Europa: trabalharam nos seringais."],
    },
  },
  acre_eco: {
    "Teste rápido": {
      "Qual rodovia liga o Acre ao Peru?": ["A BR-317 sai do Acre em direção à fronteira, em Assis Brasil, e se liga à estrada peruana até o Pacífico.", "Não confunda: a BR-364 liga Rio Branco a Cruzeiro do Sul e a Rondônia."],
      "Qual o principal produto do extrativismo histórico?": ["O látex tirado da seringueira virava borracha para exportação. Foi o que atraiu os nordestinos para a região.", "A castanha também é produto do extrativismo, mas foi a borracha que marcou a ocupação do Acre."],
    },
    "Ponto": {
    "Borracha": ["A procura por látex trouxe os primeiros grandes grupos de migrantes.", "Sem os seringais, a ocupação brasileira teria sido outra."],
    "BR-364": ["Atravessa o Acre e é a ligação por terra com o resto do Brasil.", "Vai de Rio Branco a Cruzeiro do Sul e, para o outro lado, a Porto Velho."],
    "BR-317": ["Leva à fronteira e se liga à estrada que chega ao oceano Pacífico.", "Passa por Brasileia e chega a Assis Brasil."],
    "Resex": ["Reserva extrativista: a comunidade continua ali e usa a floresta sem destruí-la.", "A Reserva Chico Mendes, com coleta de castanha e látex."],
  } },
};
