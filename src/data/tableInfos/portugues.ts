import type { TableInfos } from "./index";

export const INFOS: TableInfos = {
  port_conc: {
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
  port_pont: { "Ponto": {
    "Proibido": ["A vírgula não pode separar partes que dependem uma da outra.", "Errado: “O investigador, chegou cedo”."],
    "Obrigatório": ["Usa-se para chamar alguém, explicar um nome ou intercalar uma informação.", "“Ana, venha aqui”. “Feijó, cidade do Acre, fica no interior”."],
    "Adjetiva": ["Com vírgula, a oração fala de todos. Sem vírgula, fala só de uma parte.", "“Os agentes, que estudaram, passaram” (todos). “Os agentes que estudaram passaram” (só esses)."],
  } },
  port_interp: {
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
  port_sem: { "Ponto": {
    "Deferir x diferir": ["Deferir é aprovar. Diferir é adiar ou ser diferente.", "“O pedido foi deferido”. “A audiência foi diferida para maio”."],
    "Ratificar x retificar": ["Ratificar é confirmar. Retificar é corrigir.", "“Ratifico o depoimento”. “O edital foi retificado: a data mudou”."],
    "Mandado x mandato": ["Mandado é a ordem. Mandato é o período ou a representação.", "“Mandado de prisão”. “Mandato de quatro anos”."],
    "Eminente x iminente": ["Eminente é importante. Iminente está prestes a acontecer.", "“Eminente jurista”. “Perigo iminente”."],
  } },
  port_red: {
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
  port_coesao: { "Ponto": {
    "Adversativos": ["Marcam oposição, e o verbo fica no indicativo.", "“É caro, mas vale a pena”."],
    "Concessivos": ["Também opõem ideias, mas costumam pedir o verbo no subjuntivo.", "“Embora seja caro, vale a pena”."],
    "Conclusivos": ["Mostram o resultado do raciocínio.", "“Há provas; logo, haverá denúncia”."],
    "Causais": ["Mostram o motivo.", "“Já que choveu, a operação foi adiada”."],
  } },
  port_coloc: { "Ponto": {
    "Próclise": ["O pronome vem antes, porque uma palavra o “puxa”.", "“Não me avisaram”: o “não” puxa o pronome."],
    "Ênclise": ["O pronome vem depois. Na norma-padrão, frase não começa com pronome átono.", "“Entregaram-me o documento”."],
    "Mesóclise": ["O pronome fica no meio, só no futuro e se não houver palavra que o puxe.", "“Entregar-lhe-ei o laudo”. Com “não”: “não lhe entregarei”."],
  } },
  port_figuras: { "Ponto": {
    "Metáfora": ["Compara sem usar “como”.", "“Aquele depósito é um forno”."],
    "Metonímia": ["Troca uma palavra por outra que tem ligação real com ela.", "“Li Machado de Assis”: leu a obra, não o autor."],
    "Hipérbole x eufemismo": ["Hipérbole exagera. Eufemismo suaviza.", "“Morri de rir” exagera. “Ele nos deixou” suaviza a morte."],
    "Antítese": ["Coloca lado a lado ideias opostas.", "“O dia e a noite se encontram”."],
  } },
  port_tempos: { "Ponto": {
    "Ver → vir": ["No futuro do subjuntivo, “ver” vira “vir”. Parece outro verbo, e por isso cai tanto.", "“Se eu vir o suspeito, aviso”, e não “se eu ver”."],
    "Vir → vier": ["No mesmo tempo, “vir” vira “vier”.", "“Quando ele vier, conversamos”."],
    "Derivados": ["Verbos formados de outro seguem a conjugação dele.", "“Manter” segue “ter”: “se ele mantiver”, e não “manter”."],
    "Futuro do pretérito": ["Indica hipótese, pedido educado ou fato não confirmado.", "“O suspeito teria fugido”: ainda não é certeza."],
  } },
};
