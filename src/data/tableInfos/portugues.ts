import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  port_conc: {
    "Teste rápido": {
      "\"Deve haver soluções\" ou \"Devem haver soluções\"?": ["“Haver” no sentido de existir não tem sujeito, então fica no singular. O verbo que vem junto dele, chamado de auxiliar, também fica.", "“Deve haver vagas”, mas “devem existir vagas”: “existir” tem sujeito e concorda."],
      "\"Bastante alunos\" ou \"bastantes alunos\"?": ["Teste: troque por “muito”. Se der “muitos”, use “bastantes”. Se der “muito”, use “bastante”.", "“Bastantes provas” (muitas provas). “Eles correram bastante” (muito)."],
      "\"A maioria dos policiais votou\" está certo?": ["Com “a maioria de” seguido de plural, o verbo pode concordar com “maioria” ou com a palavra no plural. As duas formas são corretas.", "“A maioria dos candidatos faltou” ou “faltaram”."],
    },
    "Caso": {
      "Haver = existir": ["Com esse sentido, o verbo não tem sujeito. Por isso fica sempre no singular.", "“Houve problemas”. Com “existir”, o verbo varia: “Existiram problemas”."],
      "Fazer (tempo)": ["Ao indicar tempo passado, também não tem sujeito e fica no singular.", "“Faz cinco anos que trabalho aqui”, e não “fazem”."],
      "Se apassivador": ["O “se” forma a voz passiva. Teste: dá para trocar por “são vendidas”? Então o verbo concorda.", "“Vendem-se casas” = “casas são vendidas”."],
      "Se índice de indeterminação": ["Há preposição depois do verbo, e não se sabe quem age. O verbo fica no singular.", "“Precisa-se de agentes”: “de agentes” não é sujeito."],
      "Cerca de + numeral": ["Olhe o número: é ele que manda no verbo.", "“Cerca de dez pessoas saíram”."],
      "Mais de um": ["Mesmo com ideia de plural, o verbo fica no singular, porque concorda com “um”.", "“Mais de um agente faltou”. Já “mais de dois agentes faltaram”."],
      "Eu + outra pessoa": ["Se “eu” está no grupo, o verbo vai para “nós”.", "“Eu e Ana fomos ao plantão”."],
      "Anexo, obrigado, mesmo": ["Funcionam como adjetivos: combinam com a palavra a que se referem.", "“Segue anexa a certidão”. Ela diz “obrigada”; ele, “obrigado”."],
      "Meio (= um pouco)": ["Quando dá para trocar por “um pouco”, não varia. Quando é metade, varia.", "“Porta meio aberta” (um pouco) e “meia porta” (metade)."],
    },
    "Ponto": {
      "Haver (existir)": ["Sem sujeito, fica no singular. A regra passa para o verbo que o acompanha.", "“Deve haver provas”, e não “devem haver”."],
      "Fazer (tempo)": ["Indica tempo que passou e fica no singular, mesmo com verbo auxiliar.", "“Vai fazer dois meses”, e não “vão fazer”."],
      "Anexo": ["Concorda com o que está anexado. A expressão “em anexo” não muda.", "“Anexas as fotos” ou “As fotos seguem em anexo”."],
      "Mais de um": ["O verbo fica no singular. Vai ao plural se houver ideia de troca entre as pessoas.", "“Mais de um saiu”. “Mais de um se abraçaram” (um ao outro)."],
    },
  },
  port_reg: {
    "Teste rápido": {
      "\"Entreguei a ela\" leva crase?": ["A crase junta a preposição “a” com o artigo “a”. Antes de “ela” não se usa artigo, então não há o que juntar.", "“Entreguei a ela”, mas “entreguei à diretora”: aqui existe o artigo."],
      "\"Das 8h às 12h\" leva crase?": ["Em hora exata, há preposição mais artigo. Teste: troque por “meio-dia”. Se aparecer “ao”, use “às”.", "“Cheguei às 9h” (cheguei ao meio-dia). “De 8h a 12h”, sem artigo no início, fica sem crase."],
      "\"Aspirar\" ao cargo ou o cargo?": ["O verbo muda de sentido conforme a preposição. Com “a”, é desejar. Sem “a”, é respirar.", "“Ele aspira ao cargo de delegado.” “O bombeiro aspirou a fumaça.”"],
    },
    "Verbo": {
      "Aspirar (= desejar)": ["No sentido de querer muito, pede a preposição “a”.", "“Aspiro à vaga de investigador”."],
      "Aspirar (= respirar)": ["No sentido de puxar o ar, não tem preposição.", "“O perito aspirou o pó por engano”."],
      "Agradar (= satisfazer)": ["No sentido de deixar satisfeito, pede “a”.", "“O resultado agradou aos candidatos”."],
      "Agradecer": ["A coisa vem sem preposição; a pessoa, com “a”.", "“Agradeci a ajuda ao colega”."],
      "Atender": ["Aceita as duas formas na maior parte dos casos.", "“Atendi o telefone” e “atendi ao pedido”."],
      "Implicar (= resultar)": ["No sentido de ter como consequência, não leva “em”. É a pegadinha mais comum.", "“O atraso implica multa”, e não “implica em multa”."],
      "Implicar (= antipatizar)": ["No sentido de provocar ou ter birra, pede “com”.", "“O chefe implicava com o estagiário”."],
      "Namorar": ["Na norma-padrão, não leva “com”.", "“Pedro namora Ana”, e não “namora com Ana”."],
      "Informar": ["Uma parte vem sem preposição e a outra com. Não use preposição nas duas.", "“Informei a testemunha do horário” ou “informei o horário à testemunha”."],
      "Lembrar / esquecer": ["Com pronome, pede “de”. Sem pronome, vai direto.", "“Esqueci a senha” ou “esqueci-me da senha”."],
    },
    "Ponto": {
      "Crase": ["É a fusão de dois “a”. Troque a palavra feminina por uma masculina: se aparecer “ao”, há crase.", "“Fui à delegacia”, porque “fui ao cartório”."],
      "Assistir (ver)": ["No sentido de ver, pede “a”. No sentido de ajudar, pode vir sem.", "“Assisti ao vídeo”. “O médico assistiu o ferido”."],
      "Preferir": ["Usa “a”, nunca “do que”. Também não combina com “mais”.", "“Prefiro café a chá”."],
      "Obedecer": ["Pede “a”, e o mesmo vale para “desobedecer”.", "“Obedeça ao edital”, “obedeça às regras”."],
    },
  },
  port_pont: {
    "Teste rápido": {
      "Pode haver vírgula entre verbo e objeto direto?": ["O objeto direto completa o verbo, e a vírgula não pode separar os dois. O mesmo vale para sujeito e verbo.", "Errado: “O perito analisou, as provas.” Certo: “O perito analisou as provas.”"],
      "O que muda tirar as vírgulas de uma oração adjetiva?": ["Com vírgulas, a oração fala de todos (explicativa). Sem vírgulas, fala só de uma parte (restritiva).", "“Os alunos, que estudaram, passaram”: todos estudaram. “Os alunos que estudaram passaram”: só esses passaram."],
      "Vocativo exige vírgula?": ["Vocativo é o chamamento: a palavra com que se chama alguém. Ele fica sempre separado por vírgula.", "“Doutor, o laudo chegou.” “O laudo chegou, doutor.”"],
    },
    "Ponto": {
    "Proibido": ["A vírgula não pode separar partes que dependem uma da outra.", "Errado: “O investigador, chegou cedo”."],
    "Obrigatório": ["Usa-se para chamar alguém, explicar um nome ou intercalar uma informação.", "“Ana, venha aqui”. “Feijó, cidade do Acre, fica no interior”."],
    "Adjetiva": ["Com vírgula, a oração fala de todos. Sem vírgula, fala só de uma parte.", "“Os agentes, que estudaram, passaram” (todos). “Os agentes que estudaram passaram” (só esses)."],
  } },
  port_interp: {
    "Teste rápido": {
      "Manual de instruções é que tipo de texto?": ["Injuntivo é o texto que orienta o leitor a fazer algo. Costuma trazer verbos de ordem ou instrução.", "Receita, bula e manual: “ligue o aparelho”, “aperte o botão”."],
      "O que é extrapolar?": ["É ir além do texto: concluir algo que pode até ser verdade, mas que o autor não disse nem deixou entender.", "O texto diz que os furtos caíram em maio. Afirmar que “a cidade ficou segura” é extrapolar."],
      "Onde está, em geral, a ideia principal do parágrafo?": ["Tópico frasal é a frase que apresenta o assunto do parágrafo. As outras explicam ou dão exemplos. Em geral vem no começo, mas pode vir no fim.", "“A leitura melhora a escrita. Quem lê aprende palavras novas…” A primeira frase é o tópico."],
    },
    "Relação": {
      "Adição": ["Soma uma informação a outra.", "“Investigou e prendeu”."],
      "Oposição": ["A segunda ideia contraria a primeira e tem mais força.", "“Era tarde, mas ele continuou”."],
      "Alternância": ["Apresenta opções ou fatos que se revezam.", "“Ora chovia, ora fazia sol”."],
      "Conclusão": ["Apresenta o resultado lógico do que foi dito.", "“Estudou muito; portanto, está preparado”."],
      "Explicação": ["Justifica uma ordem, um pedido ou uma opinião.", "“Corra, pois a prova já começou”."],
      "Causa": ["Mostra o motivo de um fato. O motivo vem antes do resultado.", "“Faltou porque estava doente”."],
      "Consequência": ["Mostra o efeito de um fato. Procure “tão”, “tanto” ou “tal” antes.", "“Correu tanto que caiu”."],
      "Concessão": ["Aceita um obstáculo que não impede o fato.", "“Embora cansado, foi ao plantão”."],
      "Condição": ["Mostra do que o fato depende.", "“Se houver provas, haverá denúncia”."],
      "Finalidade": ["Mostra o objetivo.", "“Estudou para que fosse aprovado”."],
      "Proporção": ["Duas coisas mudam juntas.", "“À medida que lê, aprende mais”."],
      "Comparação": ["Coloca dois itens lado a lado.", "“Agiu como um profissional”."],
      "Tempo": ["Situa o fato no tempo.", "“Assim que chegou, abriu o processo”."],
    },
    "Ponto": {
      "Erros": ["Extrapolar: dizer mais que o texto. Reduzir: ver só uma parte. Contradizer: dizer o contrário.", "O texto diz “alguns”, e a alternativa diz “todos”: extrapolou."],
      "Tipologias": ["Narrativo conta, descritivo mostra como é, dissertativo discute e injuntivo orienta.", "Receita e manual são injuntivos."],
      "Método": ["Procure no texto a frase que sustenta a alternativa. Se não houver, ela está errada.", "Uma alternativa verdadeira na vida real pode estar errada, se o texto não disser aquilo."],
    },
  },
  port_sem: {
    "Teste rápido": {
      "\"Mandado\" ou \"mandato\" de prisão?": ["As palavras são parecidas, mas têm sentidos diferentes. Mandado vem de mandar: é a ordem. Mandato é o tempo no cargo.", "O juiz expede mandado de prisão. O senador cumpre mandato de oito anos."],
      "\"Infligir\" ou \"infringir\" uma lei?": ["Infringir é desrespeitar uma regra. Infligir é aplicar algo ruim a alguém, como pena ou castigo.", "“O motorista infringiu a lei, e o juiz lhe infligiu uma multa.”"],
    },
    "Ponto": {
    "Deferir x diferir": ["Deferir é aprovar. Diferir é adiar ou ser diferente.", "“O pedido foi deferido”. “A audiência foi diferida para maio”."],
    "Ratificar x retificar": ["Ratificar é confirmar. Retificar é corrigir.", "“Ratifico o depoimento”. “O edital foi retificado: a data mudou”."],
    "Mandado x mandato": ["Mandado é a ordem. Mandato é o período ou a representação.", "“Mandado de prisão”. “Mandato de quatro anos”."],
    "Eminente x iminente": ["Eminente é importante. Iminente está prestes a acontecer.", "“Eminente jurista”. “Perigo iminente”."],
  } },
  port_red: {
    "Teste rápido": {
      "Fechos usados?": ["O fecho depende de quem recebe. Autoridade acima de quem assina: Respeitosamente. Mesmo nível ou abaixo: Atenciosamente.", "Do delegado ao governador: Respeitosamente. De um delegado a outro: Atenciosamente."],
      "\"Vossa\" ou \"Sua\" Excelência?": ["Use “Vossa” quando a autoridade é quem lê ou ouve. Use “Sua” quando ela é o assunto. O verbo fica na 3ª pessoa nos dois casos.", "“Vossa Excelência decidirá?” (falando com ela). “Sua Excelência viajou” (falando dela)."],
    },
    "Tratamento": {
      "Vossa Excelência": ["Usa-se com altas autoridades. O verbo fica na terceira pessoa.", "“Vossa Excelência recebeu o ofício?”, e não “recebestes”."],
      "Vossa Senhoria": ["Usa-se com as demais autoridades e com particulares.", "“Solicito a Vossa Senhoria a cópia do documento”."],
    },
    "Ponto": {
      "Padrão ofício": ["Hoje o nome é um só: ofício. Aviso e memorando deixaram de ser usados como modelos separados.", "Para comunicar algo a outro setor, também se faz ofício."],
      "Tratamento": ["O pronome diz “vossa”, mas o verbo e o possessivo ficam na terceira pessoa.", "“Vossa Senhoria enviou o seu relatório”, e não “o vosso”."],
      "Fechos": ["Só há dois: um para autoridade superior e outro para mesmo nível ou inferior.", "Ao Secretário: Respeitosamente. A um colega: Atenciosamente."],
    },
  },
  port_sint: {
    "Teste rápido": {
      "\"Vendem-se apartamentos\": o verbo pode ficar no singular?": ["O “se” forma a voz passiva: apartamentos são vendidos. Como “apartamentos” é o sujeito e está no plural, o verbo vai para o plural.", "“Vendem-se casas”, mas “precisa-se de vendedores”: com “de”, o sujeito é indeterminado e o verbo fica no singular."],
      "Qual a função de \"calmo\" em \"o réu estava calmo\"?": ["O predicativo dá uma característica do sujeito por meio de um verbo. Aqui, “estava” liga “calmo” a “o réu”.", "“A sala parece vazia”: “vazia” é o predicativo de “a sala”."],
    },
    "Tipo": {
      "Aditiva": ["Soma ações.", "“Leu e assinou”."],
      "Adversativa": ["Traz uma ideia contrária.", "“Estudou, porém não passou”."],
      "Alternativa": ["Traz opções: acontece uma ou outra.", "“Fale agora ou espere”."],
      "Conclusiva": ["Traz a conclusão do que veio antes.", "“Está ferido, portanto precisa de socorro”."],
      "Explicativa": ["Justifica o que foi dito, em geral uma ordem ou suposição.", "“Choveu, porque o chão está molhado”."],
    },
    "Ponto": {
      "Agente da passiva": ["É quem faz a ação quando a frase está na voz passiva. Vem com “por” ou “pelo”.", "“O suspeito foi preso pelo investigador”."],
      "SE + VTD": ["Verbo sem preposição: o “se” forma a passiva, e o verbo concorda.", "“Alugam-se salas” = “salas são alugadas”."],
      "SE + VTI": ["Verbo com preposição: não se sabe quem age, e o verbo fica no singular.", "“Trata-se de crimes graves”."],
      "Predicativo": ["É a característica dada ao sujeito, ligada por verbos como ser, estar e ficar.", "“O réu está calmo”."],
    },
  },
  port_coesao: {
    "Teste rápido": {
      "\"Conquanto\" tem que valor?": ["Concessivo é o que traz um obstáculo que não impede o resultado. “Conquanto” significa “embora”.", "“Conquanto estivesse cansado, terminou a prova.” Não confunda com “porquanto”, que significa “porque”."],
      "\"Logo\" pode ser conclusivo?": ["“Logo” muda de sentido. Se der para trocar por “portanto”, é conclusão. Se der para trocar por “em breve”, é tempo.", "“Estudou, logo passou” (conclusão). “Volto logo” (tempo)."],
    },
    "Ponto": {
    "Adversativos": ["Marcam oposição, e o verbo fica no indicativo.", "“É caro, mas vale a pena”."],
    "Concessivos": ["Também opõem ideias, mas costumam pedir o verbo no subjuntivo.", "“Embora seja caro, vale a pena”."],
    "Conclusivos": ["Mostram o resultado do raciocínio.", "“Há provas; logo, haverá denúncia”."],
    "Causais": ["Mostram o motivo.", "“Já que choveu, a operação foi adiada”."],
  } },
  port_coloc: {
    "Teste rápido": {
      "\"Dir-te-ei\" é que colocação?": ["Na mesóclise, o pronome fica no meio do verbo. Só existe no futuro, quando nada puxa o pronome para antes.", "“Dir-te-ei a verdade”, mas “não te direi a verdade”: o “não” puxa o pronome."],
      "\"Que me disse\" ou \"que disse-me\"?": ["Palavras como “que”, “não” e “quando” puxam o pronome para antes do verbo. Isso se chama próclise.", "“O colega que me ajudou”, e não “que ajudou-me”."],
    },
    "Ponto": {
    "Próclise": ["O pronome vem antes, porque uma palavra o “puxa”.", "“Não me avisaram”: o “não” puxa o pronome."],
    "Ênclise": ["O pronome vem depois. Na norma-padrão, frase não começa com pronome átono.", "“Entregaram-me o documento”."],
    "Mesóclise": ["O pronome fica no meio, só no futuro e se não houver palavra que o puxe.", "“Entregar-lhe-ei o laudo”. Com “não”: “não lhe entregarei”."],
  } },
  port_figuras: {
    "Teste rápido": {
      "\"Já disse isso mil vezes\" é que figura?": ["Hipérbole é o exagero feito de propósito para dar força à frase.", "“Estou morrendo de fome.” Ninguém está morrendo: é exagero."],
      "\"Bebeu um copo de água\" é metonímia?": ["Metonímia é trocar uma palavra por outra ligada a ela. Aqui se diz o copo, mas o que se bebe é a água dentro dele.", "“Li Machado de Assis”: leu o livro, e não a pessoa. É o autor pela obra."],
    },
    "Ponto": {
    "Metáfora": ["Compara sem usar “como”.", "“Aquele depósito é um forno”."],
    "Metonímia": ["Troca uma palavra por outra que tem ligação real com ela.", "“Li Machado de Assis”: leu a obra, não o autor."],
    "Hipérbole x eufemismo": ["Hipérbole exagera. Eufemismo suaviza.", "“Morri de rir” exagera. “Ele nos deixou” suaviza a morte."],
    "Antítese": ["Coloca lado a lado ideias opostas.", "“O dia e a noite se encontram”."],
  } },
  port_tempos: {
    "Teste rápido": {
      "\"Ele interviu\" ou \"interveio\"?": ["“Intervir” segue o verbo “vir”. Se “ele veio”, então “ele interveio”.", "“O policial interveio na briga.” “Os policiais intervieram.”"],
      "\"Se ele manter\" ou \"se ele mantiver\"?": ["“Manter” segue o verbo “ter”. Se “se ele tiver”, então “se ele mantiver”.", "“Se a testemunha mantiver a versão…” O mesmo vale para “se ele obtiver”."],
    },
    "Ponto": {
    "Ver → vir": ["No futuro do subjuntivo, “ver” vira “vir”. Parece outro verbo, e por isso cai tanto.", "“Se eu vir o suspeito, aviso”, e não “se eu ver”."],
    "Vir → vier": ["No mesmo tempo, “vir” vira “vier”.", "“Quando ele vier, conversamos”."],
    "Derivados": ["Verbos formados de outro seguem a conjugação dele.", "“Manter” segue “ter”: “se ele mantiver”, e não “manter”."],
    "Futuro do pretérito": ["Indica hipótese, pedido educado ou fato não confirmado.", "“O suspeito teria fugido”: ainda não é certeza."],
  } },
};
