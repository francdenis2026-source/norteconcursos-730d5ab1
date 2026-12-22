import type { LawRef } from "@/lib/penalCase";

const cp = (n: string): LawRef => ({ slug: "codigo-penal", art: `art-${n}`, label: `CP, art. ${n}` });
const cpp = (n: string): LawRef => ({ slug: "codigo-processo-penal", art: `art-${n}`, label: `CPP, art. ${n}` });
const lep = (n: string): LawRef => ({ slug: "lep", art: `art-${n.toLowerCase()}`, label: `LEP, art. ${n}` });

export type GuideTopic = {
  id: string;
  title: string;
  hint: string;
  stage: "Antes da condenação" | "Durante a pena";
  what: string;
  when: string[];
  how: string;
  example: string;
  trap: string;
  refs: LawRef[];
};

/** Guia de prisão, liberdade e cumprimento da pena. Situações fictícias; texto conferido com os artigos citados. */
export const PENAL_GUIDE: GuideTopic[] = [
  {
    id: "prisoes", title: "Tipos de prisão", hint: "flagrante, temporária e preventiva", stage: "Antes da condenação",
    what: "São prisões que acontecem antes da condenação definitiva. Não são castigo pelo crime: servem para interromper o crime, proteger a investigação ou evitar risco à sociedade.",
    when: ["Flagrante: a pessoa é pega cometendo o crime, logo depois dele ou em perseguição.", "Temporária: só na investigação, com prazo certo e apenas nos crimes que a lei lista.", "Preventiva: na investigação ou no processo, sem prazo fixo, quando há prova do crime, indícios de autoria e perigo na liberdade."],
    how: "Qualquer pessoa pode prender em flagrante, e a polícia deve prender. A temporária e a preventiva dependem de ordem do juiz. O juiz não decreta a preventiva por conta própria: precisa de pedido. A cada 90 dias, deve rever se ela ainda é necessária.",
    example: "Júlio é preso saindo da loja que acabou de roubar: flagrante. Como ameaçou as testemunhas, o juiz transforma o flagrante em preventiva, a pedido do Ministério Público.",
    trap: "A gravidade do crime, sozinha, não justifica a preventiva. O juiz precisa apontar um perigo concreto.",
    refs: [cpp("302"), cpp("312"), cpp("313"), cpp("316")],
  },
  {
    id: "provisoria", title: "Liberdade provisória", hint: "responder ao processo solto", stage: "Antes da condenação",
    what: "É o direito de responder ao processo em liberdade quando a prisão preventiva não é necessária. Pode vir com fiança, sem fiança ou com outras condições.",
    when: ["Depois do flagrante, na audiência de custódia, feita por vídeo em até 24 horas após a prisão.", "Quando faltam os motivos da prisão preventiva.", "Quando medidas mais leves já resolvem o risco."],
    how: "O juiz escolhe entre três caminhos: soltar porque a prisão foi ilegal (relaxamento), transformar em preventiva ou conceder a liberdade provisória. Junto dela pode impor medidas como comparecer ao fórum, não se aproximar da vítima ou usar tornozeleira.",
    example: "Preso em flagrante por furto, sem antecedentes e com endereço fixo, Caio é solto na audiência de custódia e passa a comparecer ao fórum todo mês.",
    trap: "Prisão ilegal se relaxa. Prisão legal, mas desnecessária, dá liberdade provisória. E crime inafiançável ainda pode ter liberdade provisória sem fiança.",
    refs: [cpp("310"), cpp("321"), cpp("319")],
  },
  {
    id: "fianca", title: "Fiança", hint: "garantia para responder solto", stage: "Antes da condenação",
    what: "É um valor entregue como garantia de que a pessoa vai cumprir os atos do processo. Não é multa nem compra a absolvição.",
    when: ["Pena máxima de até 4 anos: o delegado pode fixar.", "Pena máxima maior que 4 anos: só o juiz, que decide em 48 horas.", "Não cabe em racismo, tortura, tráfico, terrorismo, crimes hediondos e ação de grupos armados contra a ordem constitucional."],
    how: "O valor depende da pena do crime e da condição financeira de quem paga. Se a pessoa for absolvida, recebe de volta. Se for condenada, o dinheiro paga custas, indenização e multa.",
    example: "Presa em flagrante por um crime com pena máxima de 3 anos, Lia paga a fiança fixada pelo delegado e sai no mesmo dia.",
    trap: "Quem não pode pagar não fica preso só por isso: o juiz pode dispensar a fiança e impor outras obrigações.",
    refs: [cpp("322"), cpp("323"), cpp("350")],
  },
  {
    id: "tornozeleira", title: "Tornozeleira eletrônica", hint: "monitoração antes ou durante a pena", stage: "Antes da condenação",
    what: "É um aparelho preso ao corpo que informa onde a pessoa está. Permite fiscalizar alguém fora da prisão. A lei chama de monitoração eletrônica.",
    when: ["Antes da condenação, como medida no lugar da prisão preventiva.", "Na saída temporária e na prisão domiciliar.", "No regime aberto, no semiaberto e na progressão para eles.", "No livramento condicional.", "Em penas que proíbem frequentar certos lugares."],
    how: "O juiz decide se usa e define os limites de lugar e horário. Quem usa deve atender aos contatos, receber a fiscalização e não retirar nem danificar o aparelho. Se descumprir, pode receber advertência, voltar a regime mais severo ou perder o benefício.",
    example: "Com autorização para estudar à noite, Rui usa a tornozeleira. Ele corta a cinta e some por dois dias. O juiz ouve a defesa e pode mandá-lo de volta ao regime fechado.",
    trap: "Em regra, a tornozeleira é uma escolha do juiz. Ela é obrigatória quando o condenado por crime contra a mulher, em razão do sexo feminino, ou por crime sexual sai da prisão com algum benefício.",
    refs: [cpp("319"), lep("146-B"), lep("146-C"), lep("146-E")],
  },
  {
    id: "progressao", title: "Progressão de regime", hint: "do fechado para o mais leve", stage: "Durante a pena",
    what: "É a passagem para um regime menos severo depois de cumprir parte da pena: do fechado para o semiaberto e do semiaberto para o aberto. A pessoa continua cumprindo pena.",
    when: ["Cumpriu a parte da pena que a lei exige para o caso.", "Tem boa conduta, confirmada pelo diretor da prisão.", "Passou pelo exame criminológico, avaliação que a lei passou a exigir."],
    how: "O juiz da execução decide, depois de ouvir o Ministério Público e a defesa. A parte da pena muda conforme o crime, a violência e a reincidência, como mostra a tabela abaixo.",
    example: "Condenada a 6 anos por roubo, primária, Bia precisa cumprir 25% da pena: 1 ano e 6 meses. Com boa conduta, pode ir para o regime seguinte.",
    trap: "Não se pula etapa: ninguém vai direto do fechado para o aberto (Súmula 491 do STJ). E a falta grave faz a contagem recomeçar.",
    refs: [lep("112"), cp("33")],
  },
  {
    id: "livramento", title: "Livramento condicional", hint: "sair antes do fim, com condições", stage: "Durante a pena",
    what: "É a saída da prisão antes do fim da pena. O restante é cumprido em liberdade, com condições dadas pelo juiz.",
    when: ["Pena de 2 anos ou mais.", "Mais de 1/3 cumprido, com bons antecedentes e sem reincidência em crime doloso.", "Mais da metade cumprida, se reincidente em crime doloso.", "Mais de 2/3 cumpridos, nos crimes hediondos e equiparados sem vedação.", "Bom comportamento, nenhuma falta grave nos últimos 12 meses e dano reparado, se possível."],
    how: "O juiz ouve o Ministério Público e o Conselho Penitenciário e fixa as condições: trabalhar, informar a ocupação e não sair da comarca sem autorização. Uma nova condenação à prisão por crime cometido nesse período derruba o benefício.",
    example: "Condenado a 6 anos, primário e com bom comportamento, Davi cumpriu pouco mais de 2 anos. Ele sai, trabalha e presta contas ao juiz até a pena acabar.",
    trap: "Não é progressão: não depende de passar pelo semiaberto nem pelo aberto. Alguns crimes proíbem o livramento, como os hediondos com morte.",
    refs: [cp("83"), cp("86"), lep("132")],
  },
  {
    id: "saida", title: "Saída temporária", hint: "sair para estudar e voltar", stage: "Durante a pena",
    what: "É a autorização para sair da prisão sem escolta e voltar. Hoje a lei só permite para estudar.",
    when: ["Estar no regime semiaberto.", "Bom comportamento.", "Ter cumprido 1/6 da pena, se primário, ou 1/4, se reincidente.", "Curso profissionalizante, ensino médio ou superior na comarca."],
    how: "O juiz decide depois de ouvir o Ministério Público e a administração da prisão. A saída dura o tempo necessário para o estudo, e o juiz pode exigir tornozeleira.",
    example: "No semiaberto por furto, Nara sai todas as noites para o curso técnico e volta depois da aula.",
    trap: "A visita à família deixou de ser motivo em 2024. E não cabe para condenado por crime hediondo ou com violência ou grave ameaça.",
    refs: [lep("122"), lep("123")],
  },
  {
    id: "domiciliar", title: "Prisão domiciliar", hint: "cumprir em casa", stage: "Durante a pena",
    what: "É ficar preso em casa, em vez de na cadeia. Existe em dois momentos, com regras diferentes: antes da condenação e durante a pena.",
    when: ["Antes da condenação, no lugar da preventiva: maior de 80 anos, doença grave que debilita muito, gestante ou mãe de criança de até 12 anos, entre outros casos.", "Durante a pena, no regime aberto: maior de 70 anos, doença grave, gestante ou mãe de filho menor ou com deficiência."],
    how: "O juiz autoriza e define quando a pessoa pode sair. Pode exigir tornozeleira.",
    example: "Em prisão preventiva por crime sem violência, Íris está grávida. O juiz troca a cadeia pela prisão domiciliar.",
    trap: "Compare as idades: 80 anos antes da condenação, 70 anos no regime aberto.",
    refs: [cpp("318"), lep("117")],
  },
  {
    id: "remicao", title: "Remição e detração", hint: "o que desconta da pena", stage: "Durante a pena",
    what: "São dois descontos no tempo de pena. A remição vem do trabalho e do estudo. A detração desconta os dias em que a pessoa já ficou presa antes da condenação.",
    when: ["Trabalho: 1 dia a menos a cada 3 dias trabalhados.", "Estudo: 1 dia a menos a cada 12 horas, divididas em ao menos 3 dias.", "Concluir o ensino fundamental, médio ou superior aumenta em 1/3 os dias ganhos com estudo.", "Detração: cada dia preso antes conta como dia de pena."],
    how: "O juiz da execução reconhece os dias, que contam como pena cumprida. Se houver falta grave, ele pode retirar até 1/3 dos dias ganhos.",
    example: "Preso por 200 dias antes da sentença, Otto trabalhou outros 90 dias. Desconta 200 pela detração e 30 pela remição.",
    trap: "Remição se escreve com ç e vem de remir. No regime aberto, só o estudo dá desconto, não o trabalho.",
    refs: [lep("126"), lep("127"), cp("42")],
  },
  {
    id: "regressao", title: "Regressão de regime", hint: "voltar para o mais severo", stage: "Durante a pena",
    what: "É o contrário da progressão: a pessoa volta para um regime mais severo porque descumpriu as regras.",
    when: ["Cometeu crime doloso ou falta grave, como fugir.", "Recebeu nova condenação por crime anterior e a soma das penas não cabe mais no regime.", "No regime aberto, descumpriu as condições."],
    how: "O juiz decide. Quando o motivo é crime doloso, falta grave ou descumprimento do aberto, precisa ouvir o condenado antes.",
    example: "No regime aberto, Téo não volta para dormir no local indicado por uma semana. Depois de ouvi-lo, o juiz o manda para o semiaberto.",
    trap: "Na regressão se pode pular etapa: a pessoa vai do aberto direto para o fechado. Na progressão, não.",
    refs: [lep("118"), lep("50")],
  },
  {
    id: "sursis", title: "Suspensão da pena", hint: "sursis: condenado que não vai preso", stage: "Durante a pena",
    what: "O juiz condena, mas suspende a prisão por um tempo de teste. Se a pessoa cumprir as condições até o fim, a pena é extinta.",
    when: ["Pena de prisão de até 2 anos.", "Não ser reincidente em crime doloso.", "Situação pessoal e motivos favoráveis.", "Não caber a troca por pena restritiva de direitos."],
    how: "O teste dura de 2 a 4 anos. No primeiro ano, em regra, a pessoa presta serviços à comunidade ou cumpre limitação de fim de semana. Para maior de 70 anos ou por motivo de saúde, a pena pode ser de até 4 anos, com teste de 4 a 6 anos.",
    example: "Condenada a 1 ano e 6 meses por crime com violência, primária, Rosa não pode trocar a prisão por serviços. O juiz suspende a pena por 2 anos, com condições.",
    trap: "Não confunda com a suspensão do processo: no sursis já houve condenação. Na suspensão do processo, ainda não.",
    refs: [cp("77"), cp("78"), cp("81")],
  },
];
