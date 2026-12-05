#!/usr/bin/env python3
"""Português, Informática e Realidade do Acre (lote 3): questões autorais, só regras e fatos consolidados.
python3 scripts/content-basicas-3.py"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import qlib
from qlib import Q, salvar
def Qs(t, q, right, wrongs, steps, dica, pede):
    w = [x if isinstance(x, tuple) else (x, "Não corresponde ao fato ou à regra; veja o gabarito.") for x in wrongs]
    Q(t, q, right, w, steps, dica, pede)

# ======================= LÍNGUA PORTUGUESA
PC, PR, PP, PS, PI, PX = "port_conc", "port_reg", "port_pont", "port_sem", "port_interp", "port_sint"
Qs(PR, "Assinale a alternativa em que há crase obrigatória:",
   "Referiu-se àquela testemunha com respeito.", ["Entregou o laudo à Vossa Excelência.", "Começou à falar sobre o crime.", "Foi à pé até o fórum.", "Dirigiu-se à ele com cuidado."],
   ["'Referiu-se a + aquela' = àquela: há crase.", "Não há crase antes de pronome de tratamento (Vossa Excelência), de verbo (falar), da palavra 'pé' (masculina) ou de pronome pessoal (ele)."], "Crase: a + a(s), a + aquele(a)(s), a + aquilo.", "A alternativa com crase correta.")
Qs(PR, "Em \"Chegaremos ____ oito horas\", a lacuna é preenchida corretamente com:",
   "às", ["as", "a", "à", "há"],
   ["Hora determinada (às oito horas) exige preposição 'a' + artigo 'as': às."], "Horas determinadas: às oito horas.", "A forma correta.")
Qs(PR, "Assinale a alternativa em que o uso da crase está INCORRETO:",
   "O delegado começou à falar sobre o caso.", ["O agente foi à delegacia.", "Saiu à noite para a diligência.", "Agiu à medida que as provas surgiam.", "Entregou o ofício à chefe."],
   ["Antes de verbo (falar) não há crase: o correto é começou a falar. 'À noite' é locução adverbial feminina e 'à medida que' é locução conjuntiva, ambas com crase; 'à delegacia' e 'à chefe' têm preposição + artigo feminino."], "Antes de verbo: sem crase; locuções femininas: com crase.", "O emprego incorreto.")
Qs(PR, "Qual frase está correta quanto à regência do verbo 'preferir'?",
   "Prefiro estudar a jogar.", ["Prefiro estudar do que jogar.", "Prefiro mais estudar que jogar.", "Prefiro estudar mais do que jogar.", "Prefiro estudar ao invés de jogar mais."],
   ["'Preferir' rege 'a' e dispensa 'mais' e 'do que': Prefiro uma coisa a outra."], "Preferir A a B (sem 'mais' nem 'do que').", "A regência de preferir.")
Qs(PR, "No sentido de 'acarretar', o verbo 'implicar' é transitivo direto. Assinale a frase correta:",
   "A decisão implica custos elevados.", ["A decisão implica em custos elevados.", "A decisão implica de custos elevados.", "A decisão implica a custos elevados.", "A decisão implica por custos elevados."],
   ["'Implicar' no sentido de acarretar não pede preposição: implica custos."], "Implicar (acarretar): direto, sem 'em'.", "A regência de implicar.")
Qs(PR, "O verbo 'proceder' no sentido de 'dar início' rege a preposição 'a'. A frase correta é:",
   "Procedeu-se à análise dos documentos.", ["Procedeu-se a análise dos documentos.", "Procedeu-se na análise dos documentos.", "Procedeu-se de análise dos documentos.", "Procedeu-se com análise dos documentos."],
   ["'Proceder a algo' (iniciar): a + a análise = à análise."], "Proceder a (dar início): procedeu-se à análise.", "A regência de proceder.")
Qs(PR, "Assinale a frase correta quanto ao verbo 'esquecer':",
   "Esqueci-me do prazo do recurso.", ["Esqueci-me o prazo do recurso.", "Esqueci do prazo do recurso, em que o verbo é pronominal sem preposição.", "Esqueci-me ao prazo do recurso.", "Esqueci-me que prazo do recurso."],
   ["'Esquecer' (não pronominal) é transitivo direto: esqueci o prazo. Pronominal, exige 'de': esqueci-me do prazo."], "Esquecer o prazo / esquecer-se do prazo.", "A regência de esquecer.")
Qs(PC, "Assinale a alternativa em que a concordância verbal está correta:",
   "Mais de um agente participou da diligência.", ["Mais de um agente participaram da diligência.", "Cerca de cem policiais participou da operação.", "Fomos eu e o delegado que chegou primeiro.", "Existe muitas provas nos autos."],
   ["'Mais de um' concorda no singular. 'Cerca de cem policiais' pede plural (participaram). 'Existem muitas provas'."], "Mais de um: singular; cerca de + número: plural.", "A concordância correta.")
Qs(PC, "Em \"Eu e o delegado ____ à reunião\", o verbo concorda corretamente na forma:",
   "fomos", ["foi", "foram", "fui", "foste"],
   ["Sujeito composto com 1ª pessoa (eu) → verbo na 1ª pessoa do plural: fomos."], "Sujeito composto com eu: 1ª pessoa do plural (nós).", "A concordância do verbo.")
Qs(PC, "Assinale a frase correta quanto à concordância nominal:",
   "É necessária a paciência na investigação.", ["É necessário a paciência na investigação.", "São necessária a paciência na investigação.", "São necessário paciência na investigação.", "É necessárias a paciência na investigação."],
   ["Com artigo definido (a paciência), o adjetivo concorda em gênero e número: necessária. Sem artigo, fica no masculino singular: É necessário paciência."], "É necessário paciência / É necessária a paciência.", "A concordância nominal.")
Qs(PC, "Em \"Ela estava meio cansada\", a palavra 'meio' é:",
   "advérbio, por isso invariável", ["adjetivo, por isso concorda: meia cansada", "numeral fracionário", "substantivo", "pronome indefinido"],
   ["'Meio' = um pouco, modifica 'cansada': é advérbio e fica invariável. Já 'meia' é adjetivo em 'meia hora'."], "Meio (= um pouco): invariável; meia hora: concorda.", "A classe de 'meio'.")
Qs(PP, "Em \"O delegado, Dr. Silva, assinou o termo\", as vírgulas isolam:",
   "um aposto explicativo", ["um vocativo", "um adjunto adverbial de tempo", "uma oração subordinada adverbial", "o sujeito do verbo"],
   ["'Dr. Silva' explica/identifica 'o delegado': é aposto, separado por vírgulas."], "Aposto explicativo: entre vírgulas.", "A função do termo isolado.")
Qs(PP, "Em \"Agentes, avancem com cautela\", a vírgula é empregada para:",
   "isolar o vocativo", ["separar sujeito e verbo", "separar o verbo do complemento", "indicar enumeração", "marcar oração adjetiva restritiva"],
   ["'Agentes' é o termo de chamamento (vocativo), isolado por vírgula."], "Vocativo: sempre isolado por vírgula.", "A função da vírgula.")
Qs(PP, "A vírgula está empregada corretamente em:",
   "O suspeito fugiu, mas foi capturado horas depois.", ["O suspeito, fugiu mas foi capturado horas depois.", "O suspeito fugiu mas, foi capturado horas depois.", "O suspeito fugiu mas foi, capturado horas depois.", "O suspeito fugiu mas foi capturado, horas depois."],
   ["A conjunção adversativa 'mas' liga orações com sujeitos diferentes ou ideia contrastante e costuma vir precedida de vírgula; não se separa o sujeito do verbo."], "Vírgula antes de 'mas'.", "O emprego correto da vírgula.")
Qs(PP, "O ponto e vírgula é adequado, em textos formais, para:",
   "separar itens longos de uma enumeração ou orações coordenadas mais extensas que já contêm vírgulas", ["encerrar qualquer frase", "indicar pergunta direta", "introduzir uma citação", "isolar o vocativo"],
   ["O ponto e vírgula marca pausa maior que a vírgula e menor que o ponto, útil para separar itens longos ou orações com vírgulas internas."], "Ponto e vírgula: itens longos e orações com vírgulas.", "A função do ponto e vírgula.")
Qs(PS, "Em \"O delegado cumpriu o ____ de prisão\", a palavra que completa corretamente a lacuna é:",
   "mandado", ["mandato", "mandatário", "mandante", "mandamento"],
   ["'Mandado' = ordem judicial (mandado de prisão). 'Mandato' = período de exercício de cargo eletivo."], "Mandado = ordem; mandato = exercício de cargo eletivo.", "A paronímia mandado/mandato.")
Qs(PS, "Assinale a alternativa em que 'flagrante' está empregado corretamente:",
   "O suspeito foi preso em flagrante.", ["O suspeito foi preso em fragrante.", "O suspeito foi preso em flagrância.", "O suspeito foi preso em fragrância.", "O suspeito foi preso em flagrança."],
   ["'Flagrante' = evidente, no ato (em flagrante delito). 'Fragrante' = perfumado."], "Flagrante (no ato) × fragrante (perfumado).", "A grafia de flagrante.")
Qs(PS, "Em \"O ____ de drogas é crime\", o termo correto é:",
   "tráfico", ["tráfego", "trafico", "tráfeco", "tráfigo"],
   ["'Tráfico' = comércio ilegal. 'Tráfego' = movimento de veículos ou de dados."], "Tráfico = comércio ilegal; tráfego = movimento.", "A paronímia tráfico/tráfego.")
Qs(PS, "Complete: \"O juiz ____ a sentença do tribunal inferior\" (confirmou, validou). O verbo adequado é:",
   "ratificou", ["retificou", "reticificou", "ratificar", "retificar"],
   ["'Ratificar' = confirmar, validar. 'Retificar' = corrigir."], "Ratificar = confirmar; retificar = corrigir.", "A paronímia ratificar/retificar.")
Qs(PS, "Assinale a alternativa que completa corretamente: \"O policial ____ a lei ao agir com abuso de poder.\"",
   "infringiu", ["infligiu", "infrigiu", "inflingiu", "infringe"],
   ["'Infringir' = descumprir, violar. 'Infligir' = aplicar (pena, castigo)."], "Infringir = violar; infligir = aplicar pena.", "A paronímia infringir/infligir.")
Qs(PS, "Os termos 'cessão', 'sessão' e 'seção' são empregados corretamente em:",
   "A cessão do imóvel foi feita na sessão da câmara, perante a seção competente.", ["A sessão do imóvel foi feita na cessão da câmara, perante a seção competente.", "A seção do imóvel foi feita na cessão da câmara, perante a sessão competente.", "A cessão do imóvel foi feita na seção da câmara, perante a sessão competente.", "A sessão do imóvel foi feita na seção da câmara, perante a cessão competente."],
   ["Cessão = ato de ceder; sessão = reunião; seção = divisão, departamento."], "Cessão (ceder); sessão (reunião); seção (divisão).", "A homofonia cessão/sessão/seção.")
Qs(PX, "Em \"Choveu muito durante a operação\", a oração é:",
   "sem sujeito (verbo impessoal)", ["com sujeito simples", "com sujeito oculto", "com sujeito indeterminado", "com sujeito composto"],
   ["Verbos que indicam fenômenos da natureza (chover, nevar) são impessoais: oração sem sujeito."], "Fenômeno natural: oração sem sujeito.", "A classificação do sujeito.")
Qs(PX, "Em \"Precisa-se de agentes na delegacia\", o sujeito é:",
   "indeterminado", ["simples", "oculto", "composto", "inexistente porque 'agentes' é sujeito"],
   ["Verbo transitivo indireto + 'se' (índice de indeterminação) → sujeito indeterminado, com o verbo na 3ª pessoa do singular."], "VTI + se = sujeito indeterminado.", "A classificação do sujeito.")
Qs(PX, "Em \"Vendem-se casas nesta região\", a expressão 'casas' exerce a função de:",
   "sujeito (voz passiva sintética)", ["objeto direto", "complemento nominal", "predicativo do sujeito", "adjunto adverbial"],
   ["Voz passiva sintética: verbo transitivo direto + 'se' apassivador; o termo que seria objeto direto na ativa vira sujeito: casas são vendidas."], "VTD + se: voz passiva sintética; o sujeito concorda com o verbo.", "A função de 'casas'.")
Qs(PX, "Em \"O suspeito permaneceu calado durante o interrogatório\", o termo 'calado' é:",
   "predicativo do sujeito", ["objeto direto", "adjunto adnominal", "complemento nominal", "aposto"],
   ["'Permanecer' é verbo de ligação aqui; 'calado' atribui uma característica ao sujeito (o suspeito): predicativo do sujeito."], "Verbo de ligação + característica do sujeito = predicativo.", "A função de 'calado'.")
Qs(PX, "Em \"A necessidade de provas é evidente\", o termo 'de provas' é:",
   "complemento nominal, pois completa o sentido de um substantivo abstrato (necessidade) e é paciente", ["adjunto adnominal agente", "objeto direto", "predicativo do sujeito", "aposto"],
   ["Complemento nominal completa nome (substantivo, adjetivo, advérbio) de sentido incompleto e tem valor passivo: a necessidade de provas = alguém precisa de provas."], "Complemento nominal: completa nome abstrato; valor passivo.", "A função do termo.")
Qs(PX, "Em \"A casa de Pedro é antiga\", o termo 'de Pedro' é:",
   "adjunto adnominal, pois indica posse e se liga a um substantivo concreto", ["complemento nominal", "objeto indireto", "agente da passiva", "predicativo"],
   ["Adjunto adnominal especifica/caracteriza o substantivo: a casa de Pedro (posse)."], "Adjunto adnominal: caracteriza o substantivo (posse, qualidade).", "A função do termo.")
Qs(PI, "Leia: \"Todos os agentes foram treinados, mas apenas dois dominaram a técnica.\" É correto inferir que:",
   "nem todos os agentes treinados dominaram a técnica", ["nenhum agente foi treinado", "todos dominaram a técnica", "apenas dois foram treinados", "a técnica é inútil"],
   ["O texto afirma que todos foram treinados e que apenas dois dominaram a técnica; logo, os demais treinados não a dominaram."], "'Mas apenas dois': só dois dominaram.", "A inferência correta.")
Qs(PI, "Em \"O delegado negou o pedido, embora o advogado tivesse insistido\", a conjunção 'embora' introduz uma ideia de:",
   "concessão", ["causa", "conclusão", "tempo", "finalidade"],
   ["'Embora' = ainda que: concessão (a insistência não impediu a negativa)."], "Embora/ainda que/apesar de: concessão.", "A relação lógica.")
Qs(PI, "No período \"O inquérito foi arquivado porque faltaram provas\", a oração 'porque faltaram provas' expressa:",
   "causa", ["consequência", "condição", "finalidade", "comparação"],
   ["'Porque' introduz a causa/razão do arquivamento."], "Porque, pois, já que: causa.", "O sentido da oração.")
Qs(PI, "Em \"Se houver mandado, a busca será legal\", a oração subordinada expressa:",
   "condição", ["causa", "concessão", "tempo", "finalidade"],
   ["'Se' introduz a condição para que a busca seja legal."], "Se, caso, desde que: condição.", "O sentido da oração.")

# ======================= INFORMÁTICA
IW, ID, IE, IN, IS = "info_win", "info_word", "info_excel", "info_net", "info_seg"
Qs(IW, "No Windows, o atalho Ctrl + Shift + Esc abre diretamente:",
   "o Gerenciador de Tarefas", ["o Explorador de Arquivos", "o Painel de Controle", "a caixa Executar", "a Lixeira"],
   ["Ctrl + Shift + Esc abre o Gerenciador de Tarefas; Windows + E abre o Explorador; Windows + R abre o Executar."], "Ctrl+Shift+Esc = Gerenciador de Tarefas.", "O atalho do Gerenciador.")
Qs(IW, "No Windows 10/11, o atalho Windows + Shift + S:",
   "abre a ferramenta de captura de tela (recorte)", ["bloqueia o computador", "abre o Explorador de Arquivos", "minimiza todas as janelas", "abre as Configurações"],
   ["Windows + Shift + S aciona a captura/recorte de tela; PrtScn também captura a tela."], "Win+Shift+S = recorte de tela.", "A função do atalho.")
Qs(IW, "No Explorador de Arquivos do Windows, o atalho Ctrl + Shift + N:",
   "cria uma nova pasta", ["abre uma nova janela do Explorador", "renomeia o arquivo", "exclui permanentemente", "abre as propriedades"],
   ["Ctrl + Shift + N cria uma nova pasta no Explorador de Arquivos."], "Ctrl+Shift+N = nova pasta.", "O atalho de nova pasta.")
Qs(IW, "Ao arrastar um arquivo de uma pasta para outra no MESMO disco (HD), sem teclas auxiliares, o Windows:",
   "move o arquivo", ["copia o arquivo", "cria um atalho", "exclui o arquivo", "compacta o arquivo"],
   ["No mesmo volume, arrastar move; entre volumes diferentes, copia. Com Ctrl, copia; com Alt, cria atalho."], "Arrastar no mesmo disco move; para outro disco copia.", "O efeito de arrastar.")
Qs(IW, "A extensão de arquivo '.xlsx' é normalmente associada a:",
   "planilhas do Excel", ["documentos de texto do Word", "apresentações de slides", "arquivos compactados", "imagens"],
   [".docx = Word; .xlsx = Excel; .pptx = PowerPoint; .zip/.rar = compactados."], ".xlsx = Excel; .docx = Word; .pptx = PowerPoint.", "A extensão do Excel.")
Qs(ID, "No Word, o atalho Ctrl + P:",
   "abre a tela de impressão", ["abre um novo documento", "salva o documento", "cola o conteúdo copiado", "pesquisa palavras"],
   ["Ctrl + P imprime; Ctrl + S salva; Ctrl + V cola; Ctrl + L localiza."], "Ctrl+P imprime.", "O atalho de impressão.")
Qs(ID, "No Word, a tecla F7 inicia:",
   "a verificação ortográfica e gramatical", ["a impressão", "a numeração de páginas", "o sumário", "a mala direta"],
   ["F7 aciona o verificador de ortografia e gramática."], "F7 = ortografia e gramática.", "A função de F7.")
Qs(ID, "No Word, a ferramenta 'Mala Direta' é utilizada para:",
   "criar cartas e mensagens personalizadas a partir de uma lista de destinatários", ["criar gráficos", "inserir fórmulas matemáticas", "proteger o documento com senha", "converter o arquivo em planilha"],
   ["Mala direta mescla um documento-modelo com uma lista de dados (nomes, endereços)."], "Mala direta: cartas em série com dados da lista.", "A função da mala direta.")
Qs(ID, "No Word, o atalho Ctrl + Home leva o cursor:",
   "ao início do documento", ["ao fim do documento", "ao início da linha", "ao fim da linha", "à próxima página"],
   ["Ctrl + Home vai ao início do documento; Ctrl + End, ao final."], "Ctrl+Home: início; Ctrl+End: fim do documento.", "O atalho de navegação.")
Qs(IE, "No Excel, o resultado da fórmula =CONT.SE(A1:A5;\">5\"), com A1=3, A2=7, A3=9, A4=5 e A5=10, é:",
   "3", ["2", "4", "5", "24"],
   ["CONT.SE conta as células que atendem ao critério.", "Valores maiores que 5: 7, 9 e 10 = 3."], "CONT.SE conta células que atendem ao critério.", "O resultado.")
Qs(IE, "No Excel, a mensagem de erro #DIV/0! indica:",
   "tentativa de divisão por zero (ou por célula vazia)", ["nome de função inválido", "referência de célula inexistente", "valor numérico grande demais", "tipo de dado incorreto"],
   ["#DIV/0! ocorre quando uma fórmula divide por zero ou por célula vazia; #NOME? indica nome de função inexistente; #REF! indica referência inválida."], "#DIV/0! = divisão por zero.", "O significado do erro.")
Qs(IE, "No Excel, a fórmula =2+3*4 retorna:",
   "14", ["20", "24", "9", "11"],
   ["Multiplicação tem precedência sobre soma: 3 × 4 = 12; 2 + 12 = 14."], "Precedência: parênteses, multiplicação/divisão, soma/subtração.", "O resultado da fórmula.")
Qs(IE, "No Excel, a alça de preenchimento (pequeno quadrado no canto da célula selecionada) é usada para:",
   "copiar o conteúdo ou fórmula da célula para células adjacentes, arrastando", ["excluir a planilha", "alterar a fonte", "inserir um gráfico", "proteger a célula"],
   ["Arrastar a alça de preenchimento copia a fórmula ou estende uma sequência (datas, números)."], "Alça de preenchimento: copia/estende para células vizinhas.", "A função da alça.")
Qs(IE, "No Excel, a função =HOJE() retorna:",
   "a data atual do sistema", ["a hora atual", "o dia da semana em texto", "o último dia do mês", "o número de dias do ano"],
   ["HOJE() retorna a data do dia (atualiza automaticamente); AGORA() retorna data e hora."], "HOJE() = data; AGORA() = data e hora.", "A função HOJE.")
Qs(IN, "No Google Chrome, o atalho Ctrl + Shift + T:",
   "reabre a última guia fechada", ["abre uma janela anônima", "abre o histórico", "fecha todas as guias", "abre uma nova guia"],
   ["Ctrl + Shift + T reabre guia fechada; Ctrl + T abre nova guia; Ctrl + Shift + N abre janela anônima."], "Ctrl+Shift+T reabre guia fechada.", "O atalho de reabrir guia.")
Qs(IN, "O IPv4 utiliza endereços de quantos bits, e o IPv6?",
   "IPv4: 32 bits; IPv6: 128 bits", ["IPv4: 16 bits; IPv6: 64 bits", "IPv4: 64 bits; IPv6: 256 bits", "IPv4: 128 bits; IPv6: 32 bits", "IPv4: 8 bits; IPv6: 32 bits"],
   ["IPv4 usa 32 bits (ex.: 192.168.0.1); IPv6 usa 128 bits, ampliando enormemente o espaço de endereços."], "IPv4 = 32 bits; IPv6 = 128 bits.", "O tamanho dos endereços.")
Qs(IN, "Cookies, no contexto da navegação na web, são:",
   "pequenos arquivos que os sites gravam no navegador para guardar preferências e informações da sessão", ["programas que aceleram o computador", "vírus que apagam o histórico", "mensagens de e-mail", "extensões de arquivos de imagem"],
   ["Cookies armazenam dados de navegação (login, preferências); podem ser usados para rastreamento."], "Cookies: dados guardados pelo site no navegador.", "O que são cookies.")
Qs(IN, "No e-mail, o protocolo IMAP se diferencia do POP3 porque:",
   "mantém as mensagens no servidor e sincroniza o acesso entre vários dispositivos", ["envia mensagens para outros servidores", "criptografa todos os e-mails automaticamente", "só funciona sem internet", "baixa e apaga as mensagens do servidor sempre"],
   ["IMAP gerencia mensagens no servidor (sincronização); POP3 normalmente baixa para o dispositivo; SMTP envia."], "IMAP sincroniza no servidor; POP3 baixa; SMTP envia.", "A diferença entre IMAP e POP3.")
Qs(IS, "A tríade da segurança da informação (CIA, ou CID) é formada por:",
   "confidencialidade, integridade e disponibilidade", ["criptografia, integridade e autenticação", "confiabilidade, imunidade e anonimato", "controle, identidade e acesso", "confidencialidade, impessoalidade e autoria"],
   ["Confidencialidade (só autorizados acessam), integridade (dados não alterados indevidamente) e disponibilidade (acesso quando necessário)."], "CID: confidencialidade, integridade, disponibilidade.", "Os pilares da segurança.")
Qs(IS, "Um ataque de negação de serviço distribuído (DDoS) tem como objetivo:",
   "tornar um serviço indisponível, sobrecarregando-o com requisições de muitas fontes", ["roubar senhas por e-mail falso", "criptografar arquivos e pedir resgate", "instalar um keylogger silenciosamente", "copiar dados por engenharia social"],
   ["DDoS afeta a disponibilidade, inundando o alvo com tráfego de muitos dispositivos (botnet)."], "DDoS: derruba a disponibilidade com tráfego massivo.", "O objetivo do DDoS.")
Qs(IS, "Um cavalo de Troia (trojan) é um malware que:",
   "se apresenta como programa legítimo, mas executa ações maliciosas ocultas", ["se replica sozinho pela rede sem hospedeiro", "só exibe propagandas", "bloqueia o sistema e pede resgate, sempre", "é um antivírus"],
   ["O trojan engana o usuário parecendo útil; costuma abrir portas para invasores."], "Trojan: disfarçado de programa legítimo.", "A característica do trojan.")
Qs(IS, "A assinatura digital de um documento eletrônico garante, principalmente:",
   "a autenticidade da autoria e a integridade do conteúdo (e o não repúdio)", ["apenas a confidencialidade do texto", "apenas a disponibilidade", "o anonimato do autor", "a compactação do arquivo"],
   ["A assinatura digital usa criptografia assimétrica: o autor assina com a chave privada e qualquer um verifica com a pública, garantindo autoria, integridade e não repúdio."], "Assinatura digital: autoria, integridade, não repúdio.", "O que a assinatura garante.")
Qs(IS, "Na criptografia simétrica:",
   "a mesma chave é usada para cifrar e decifrar", ["são usadas duas chaves diferentes (pública e privada)", "não se usa chave", "a chave pública cifra e a pública decifra", "a chave é sempre descartada após o uso"],
   ["Simétrica: uma única chave secreta. Assimétrica: par de chaves (pública e privada)."], "Simétrica = 1 chave; assimétrica = par de chaves.", "O conceito de criptografia simétrica.")
Qs(IS, "Um backup incremental copia:",
   "apenas os dados alterados desde o último backup (completo ou incremental)", ["todos os dados, sempre", "somente os dados alterados desde o último backup completo", "somente os arquivos de sistema", "nenhum dado"],
   ["Incremental: alterações desde o último backup de qualquer tipo. Diferencial: alterações desde o último completo."], "Incremental: desde o último backup; diferencial: desde o último completo.", "O conceito de backup incremental.")

# ======================= REALIDADE DO ACRE
H, G, S, E = "acre_hist", "acre_geo", "acre_soc", "acre_eco"
Qs(H, "A Revolução Acreana teve início em 6 de agosto de 1902, com a tomada de:",
   "Xapuri", ["Rio Branco", "Cruzeiro do Sul", "Feijó", "Tarauacá"],
   ["A Revolução Acreana, liderada por Plácido de Castro, começou em 6 de agosto de 1902 com a tomada de Xapuri, em oposição à presença boliviana."], "6/8/1902: início da Revolução Acreana, em Xapuri.", "O marco inicial da revolução.")
Qs(H, "José Plácido de Castro, líder da Revolução Acreana, nasceu em:",
   "São Gabriel, no Rio Grande do Sul", ["Rio Branco, no Acre", "Fortaleza, no Ceará", "Belém, no Pará", "Manaus, no Amazonas"],
   ["Plácido de Castro nasceu em São Gabriel (RS), em 1873, e foi morto em emboscada em 1908."], "Plácido de Castro: gaúcho de São Gabriel.", "A naturalidade do líder.")
Qs(H, "O declínio do ciclo da borracha amazônica, a partir de 1912, esteve ligado à:",
   "concorrência da borracha cultivada nas plantações asiáticas, mais barata", ["descoberta de petróleo no Acre", "proibição legal da extração de látex", "extinção das seringueiras por praga", "fechamento do Rio Acre à navegação"],
   ["Sementes de seringueira levadas à Ásia (Henry Wickham, 1876) originaram plantações que passaram a produzir borracha em escala e a preço menor, derrubando o preço da borracha amazônica."], "Borracha asiática de plantação derrubou a amazônica.", "A causa do declínio.")
Qs(H, "A Constituição do Estado do Acre foi promulgada em:",
   "1989", ["1962", "1903", "1988", "2000"],
   ["A Constituição do Estado do Acre foi promulgada em 3 de outubro de 1989, após a Constituição Federal de 1988."], "Constituição do Acre: 1989.", "O ano da Constituição estadual.")
Qs(G, "O fuso horário oficial do Acre é:",
   "UTC−5, duas horas a menos que o horário de Brasília", ["UTC−3, igual ao de Brasília", "UTC−4, uma hora a menos que Brasília", "UTC−2", "UTC−6"],
   ["O Acre está no fuso UTC−5, duas horas atrás de Brasília (UTC−3). Essa é a referência de horário usada, por exemplo, na renovação diária do Desafio diário da plataforma."], "Acre: UTC−5 (2 h a menos que Brasília).", "O fuso horário do Acre.")
Qs(G, "Assis Brasil, no extremo sul do Acre, tem fronteira com:",
   "o Peru e a Bolívia", ["a Colômbia e o Equador", "somente o Amazonas", "o Paraguai", "a Venezuela"],
   ["Assis Brasil faz fronteira tríplice com o Peru (Iñapari) e a Bolívia (Bolpebra)."], "Assis Brasil: fronteira com Peru e Bolívia.", "A fronteira de Assis Brasil.")
Qs(G, "Brasiléia, no Acre, faz fronteira com a cidade boliviana de:",
   "Cobija", ["Iñapari", "Pucallpa", "La Paz", "Puerto Maldonado"],
   ["Brasiléia e Epitaciolândia fazem fronteira com Cobija, capital do departamento boliviano de Pando."], "Brasiléia/Epitaciolândia × Cobija (Bolívia).", "A cidade vizinha.")
Qs(G, "A maior parte do território acreano é coberta por:",
   "floresta amazônica (floresta tropical úmida)", ["caatinga", "cerrado", "pampas", "manguezais"],
   ["O Acre está inteiramente na Amazônia; a floresta tropical úmida cobre a maior parte do estado."], "Acre: Amazônia (floresta tropical úmida).", "O bioma predominante.")
Qs(G, "Os rios Juruá e Purus, que cortam o Acre, pertencem à bacia hidrográfica:",
   "Amazônica", ["do Prata", "do São Francisco", "do Tocantins-Araguaia", "do Atlântico Sul"],
   ["Juruá e Purus são afluentes da margem direita do Amazonas/Solimões; o Acre integra a bacia Amazônica."], "Rios acreanos: bacia Amazônica.", "A bacia dos rios.")
Qs(S, "O povo indígena Huni Kuin (Kaxinawá) pertence ao tronco linguístico:",
   "Pano", ["Tupi", "Macro-Jê", "Karib", "Yanomami"],
   ["A língua huni kuin pertence à família Pano; os Ashaninka falam língua Arawak."], "Huni Kuin: língua Pano; Ashaninka: Arawak.", "A família linguística.")
Qs(S, "A população indígena do Acre é composta, entre outros, pelos povos:",
   "Huni Kuin, Ashaninka, Jaminawa, Katukina, Yawanawá e Poyanawa", ["Xavante, Bororo e Karajá", "Guarani, Kaingang e Terena", "Pataxó, Tupinambá e Tupiniquim", "Munduruku, Parakanã e Xikrin"],
   ["No Acre vivem diversos povos de famílias linguísticas Pano, Arawak e outras, entre eles os citados."], "Povos do Acre: Pano e Arawak (Huni Kuin, Ashaninka, Jaminawa...).", "Os povos indígenas acreanos.")
Qs(S, "O sistema de organização dos seringais sob o domínio do seringalista, em que o seringueiro ficava endividado no barracão, tinha como consequência:",
   "a dependência econômica do seringueiro, que raramente quitava a dívida", ["a liberdade de venda da borracha a qualquer comprador", "o enriquecimento do seringueiro", "a extinção do trabalho extrativista", "a compra de terras pelo seringueiro"],
   ["O aviamento mantinha o seringueiro dependente: os preços das mercadorias do barracão eram altos e o preço da borracha era baixo."], "Aviamento: dívida e dependência do seringueiro.", "A consequência do aviamento.")
Qs(E, "No Acre, a castanha-do-brasil é um produto típico do:",
   "extrativismo vegetal, coletado de árvores nativas da floresta", ["cultivo em grandes plantações de monocultura", "plantio mecanizado em terras irrigadas", "extrativismo mineral", "pesca marítima"],
   ["A castanheira é espécie nativa da Amazônia; a castanha é coletada na floresta (extrativismo), importante fonte de renda para comunidades."], "Castanha: extrativismo vegetal.", "O tipo de atividade.")
Qs(E, "O abastecimento de mercadorias no Acre depende fortemente das rodovias porque:",
   "o estado é isolado das grandes malhas ferroviária e portuária do País e tem poucas rodovias ligando-o a outras regiões", ["existem ferrovias ligando o Acre ao litoral", "o estado está à beira-mar", "o transporte aéreo é gratuito", "as rodovias são todas pavimentadas e duplicadas"],
   ["O Acre não possui ferrovias nem litoral; a BR-364 e a BR-317 são as principais ligações terrestres, o que torna o transporte caro e sujeito a interrupções por chuvas."], "Acre: sem ferrovia; dependência de BR-364 e BR-317.", "A dependência do transporte.")
salvar()
