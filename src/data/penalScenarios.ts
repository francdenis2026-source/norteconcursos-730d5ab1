/**
 * Situações do dia a dia, fictícias, para explicar cada crime do catálogo da calculadora penal.
 * Penas conferidas no texto compilado (normas.leg.br, Biblioteca de leis, baixado em 13/10/2026):
 * CP; Lei 11.343/2006; Lei 10.826/2003; LEP art. 112 (Leis 13.964/2019, 15.358/2026 e 15.402/2026).
 */
export type PenalScenario = {
  /** Personagem fictício usado no exemplo. */
  who: string;
  story: string;
  /** O que o examinador observa nesse crime. */
  key: string;
  /** Alteração legislativa recente, quando houver. */
  update?: string;
};

export const PENAL_SCENARIOS: Record<string, PenalScenario> = {
  cp121: {
    who: "Marcos",
    story:
      "Depois de uma discussão de trânsito, Marcos desce do carro armado e atira contra o outro motorista, que morre no local.",
    key: "Basta matar alguém. Motivo torpe, fútil ou meio cruel transformam o caso em homicídio qualificado (§ 2º).",
  },
  cp121q: {
    who: "Rui",
    story:
      "Rui aceita dinheiro de um vizinho para matar um desafeto dele e o surpreende pelas costas, sem chance de defesa.",
    key: "Paga ou promessa de recompensa e recurso que dificulta a defesa qualificam o homicídio. É crime hediondo (Lei 8.072/1990).",
  },
  cp129: {
    who: "Paulo",
    story: "Numa briga de bar, Paulo dá um soco em outro cliente, que fica com o olho roxo e um corte leve.",
    key: "Lesão leve fica no caput. Afastamento por mais de 30 dias, perigo de vida ou deformidade tornam a lesão grave ou gravíssima.",
  },
  cp147: {
    who: "Sandra",
    story:
      "Irritada com a vizinha, Sandra manda áudios dizendo que vai 'acabar com a vida dela' se o som alto continuar.",
    key: "A ameaça precisa ser de mal injusto e grave e capaz de intimidar. Em regra, depende de representação da vítima.",
  },
  cp155: {
    who: "Lucas",
    story:
      "No supermercado, Lucas coloca um perfume na mochila e sai sem pagar, sem que ninguém perceba na hora.",
    key: "Subtração sem violência nem grave ameaça. Arrombamento, chave falsa ou concurso de pessoas qualificam o furto.",
    update: "Pena do caput com redação da Lei 15.397/2026.",
  },
  cp157: {
    who: "Diego",
    story:
      "No ponto de ônibus, Diego aponta uma faca para uma estudante e exige o celular dela, fugindo em seguida.",
    key: "É a subtração com violência ou grave ameaça. Arma de fogo e concurso de pessoas são causas de aumento (§ 2º e § 2º-A).",
    update: "Pena do caput com redação da Lei 15.397/2026.",
  },
  cp158: {
    who: "Fábio",
    story:
      "Fábio liga para um comerciante dizendo que vai incendiar a loja se ele não depositar R$ 2.000 todo mês.",
    key: "A vítima é obrigada a agir (entregar, fazer ou deixar de fazer). No roubo, o próprio autor subtrai o bem.",
  },
  cp171: {
    who: "Carla",
    story:
      "Carla anuncia na internet um celular que não existe, recebe o Pix do comprador e bloqueia o contato dele.",
    key: "Vantagem ilícita por fraude que induz a vítima em erro. A vítima entrega o bem voluntariamente, enganada.",
    update: "Pena do caput com redação da Lei 15.397/2026.",
  },
  cp180: {
    who: "Jorge",
    story:
      "Jorge compra por R$ 300 um notebook novo sem nota, sabendo que foi roubado na semana anterior, e revende na feira.",
    key: "Quem adquire, recebe, transporta ou oculta coisa que sabe ser produto de crime. Sem esse saber, pode haver receptação culposa (§ 3º).",
    update: "Pena do caput com redação da Lei 15.397/2026.",
  },
  cp213: {
    who: "o agressor",
    story:
      "Mediante grave ameaça, o agressor constrange uma mulher a praticar ato sexual contra a vontade dela.",
    key: "Exige violência ou grave ameaça para o ato sexual. É crime hediondo; a ação penal é pública incondicionada.",
  },
  cp217a: {
    who: "o agressor",
    story: "Um adulto pratica ato libidinoso com uma criança de 12 anos que estava sob seus cuidados.",
    key: "Vítima menor de 14 anos: o consentimento e a experiência anterior são irrelevantes (Súmula 593/STJ). Crime hediondo.",
  },
  cp288: {
    who: "Três amigos",
    story:
      "Três amigos combinam, de forma estável, furtar motos todo fim de semana e dividir os lucros entre si.",
    key: "Três ou mais pessoas, vínculo estável e fim de cometer crimes. Não se confunde com o simples concurso de pessoas.",
  },
  cp312: {
    who: "Renato",
    story:
      "Renato, tesoureiro da prefeitura, transfere para a própria conta parte do dinheiro arrecadado com taxas.",
    key: "Funcionário público se apropria ou desvia bem de que tem a posse em razão do cargo.",
  },
  cp317: {
    who: "Edson",
    story:
      "O fiscal Edson pede R$ 5.000 a um empresário para não autuar a obra irregular que ele estava vistoriando.",
    key: "Basta solicitar, receber ou aceitar promessa da vantagem indevida. É crime formal: não precisa receber.",
  },
  cp329: {
    who: "Alan",
    story:
      "Durante o cumprimento de um mandado de prisão, Alan empurra e dá socos nos policiais para não ser algemado.",
    key: "Oposição a ato legal com violência ou ameaça ao funcionário. Simples desobediência passiva não é resistência.",
  },
  cp331: {
    who: "Bruna",
    story:
      "Bruna recebe uma multa e passa a xingar e humilhar o agente de trânsito na frente de todos.",
    key: "Ofensa ao funcionário público no exercício da função ou em razão dela, na presença dele.",
  },
  cp333: {
    who: "Otávio",
    story:
      "Parado numa blitz, Otávio oferece R$ 200 ao policial para não ter o carro guinchado.",
    key: "Basta oferecer ou prometer a vantagem para que o funcionário pratique, omita ou retarde ato de ofício.",
  },
  d33: {
    who: "Kauã",
    story:
      "Kauã é flagrado com 80 porções de cocaína embaladas para venda, uma balança de precisão e dinheiro trocado.",
    key: "Quantidade, embalagem e circunstâncias diferenciam tráfico de porte para uso. Equiparado a hediondo; o tráfico privilegiado (§ 4º) não é.",
  },
  a12: {
    who: "Seu Antônio",
    story:
      "Seu Antônio guarda em casa um revólver herdado do pai, sem registro, dentro do guarda-roupa.",
    key: "Posse é manter a arma dentro de casa ou no local de trabalho do qual é o responsável. Fora dali, é porte.",
  },
  a14: {
    who: "Thiago",
    story: "Thiago é abordado num bar com uma pistola calibre .380 na cintura, sem porte nem registro.",
    key: "Portar fora de casa arma de uso permitido sem autorização. Em regra, é crime de perigo abstrato.",
  },
  a16: {
    who: "Wesley",
    story: "Na revista do carro, a polícia encontra com Wesley um fuzil de uso restrito escondido no porta-malas.",
    key: "Arma, acessório ou munição de uso restrito. A posse ou o porte de arma de uso proibido está no § 2º.",
  },
};

export const GENERIC_SCENARIO: PenalScenario = {
  who: "O réu",
  story: "O réu foi condenado por um crime com a pena prevista que você digitou.",
  key: "Sem crime identificado, a calculadora não aplica vedações nem frações especiais. Confira a lei no tempo.",
};
