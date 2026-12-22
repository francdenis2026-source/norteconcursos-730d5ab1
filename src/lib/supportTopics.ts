/** Assuntos da central de suporte. `request` precisa ser um dos textos aceitos por submit_support_request. */
export type SupportAnswer = { q: string; a: string; link?: { to: string; label: string; hash?: string } };
export type SupportTopic = {
  id: string;
  label: string;
  request: string;
  answers: SupportAnswer[];
  /** O que a equipe precisa saber para resolver: cada item vira uma linha do relato. */
  inform: string[];
};

export const SUPPORT_TOPICS: SupportTopic[] = [
  {
    id: "acesso",
    label: "Acesso à conta",
    request: "Acesso à conta",
    answers: [
      {
        q: "Não consigo entrar na minha conta",
        a: "Entre com o e-mail cadastrado e a senha. Contas antigas também aceitam CPF. Se a senha estiver certa e ainda assim não entrar, tente em uma janela privada para descartar uma sessão antiga.",
        link: { to: "/auth", label: "Ir para o login" },
      },
      {
        q: "Esqueci minha senha",
        a: "Na tela de login, toque em “Esqueci minha senha” e siga as instruções para criar uma nova.",
        link: { to: "/auth", label: "Recuperar minha senha" },
      },
      {
        q: "Não recebi o e-mail de confirmação",
        a: "Confira a caixa de spam e se o e-mail do cadastro está escrito corretamente. A tela de login permite reenviar a confirmação.",
        link: { to: "/auth", label: "Ir para o login" },
      },
    ],
    inform: ["Mensagem que apareceu", "Aparelho e navegador"],
  },
  {
    id: "conteudo",
    label: "Conteúdo ou gabarito",
    request: "Conteúdo ou gabarito",
    answers: [
      {
        q: "Encontrei uma questão com erro",
        a: "Com a questão aberta no treino, use “Reportar questão”: o relato já segue com o código dela. Se preferir, envie por aqui informando o código, o trecho e uma fonte oficial.",
      },
      {
        q: "A lei citada mudou",
        a: "Informe o artigo, a norma que alterou o texto e a data da consulta. Depois da revisão, o conteúdo pode ser corrigido.",
      },
      {
        q: "Discordo do gabarito",
        a: "Diga qual alternativa considera correta e por quê, com a fonte. Em prova oficial, vale o gabarito definitivo da banca.",
      },
    ],
    inform: ["Código da questão", "Trecho ou alternativa", "Fonte consultada"],
  },
  {
    id: "plano",
    label: "Plano e assinatura",
    request: "Plano e assinatura",
    answers: [
      {
        q: "Meu acesso está diferente do que contratei",
        a: "Confira se entrou com a mesma conta usada na contratação e veja os recursos do seu plano em Assinatura. Se continuar diferente, envie um pedido com o recurso esperado e o que aparece na tela.",
        link: { to: "/dashboard/subscriptions", label: "Ver minha assinatura" },
      },
      {
        q: "O que confiro antes de contratar?",
        a: "Os recursos incluídos, o valor, a duração e as condições mostradas no pagamento. Se a cobrança não estiver clara, não conclua e fale com a equipe.",
        link: { to: "/terms", label: "Ler os termos de uso", hash: "planos" },
      },
    ],
    inform: ["Recurso esperado", "O que aparece na tela"],
  },
  {
    id: "privacidade",
    label: "Privacidade e dados",
    request: "Privacidade e dados",
    answers: [
      {
        q: "Como vejo ou corrijo meus dados?",
        a: "Os dados da conta ficam em Meu perfil, onde você pode revisá-los.",
        link: { to: "/dashboard/profile", label: "Abrir meu perfil" },
      },
      {
        q: "Como peço acesso ou eliminação dos meus dados?",
        a: "Envie um pedido por aqui dizendo o que deseja. Use só as informações necessárias, sem documentos nem dados de outras pessoas.",
        link: { to: "/privacy", label: "Ver seus direitos", hash: "direitos" },
      },
    ],
    inform: ["O que deseja solicitar"],
  },
  {
    id: "sugestao",
    label: "Dúvida ou sugestão",
    request: "Sugestão de melhoria",
    answers: [
      {
        q: "Por onde começo a estudar?",
        a: "Escolha a carreira e o edital, resolva um diagnóstico e priorize os assuntos em que precisa evoluir. Alterne questões, revisão e simulados para acompanhar seu progresso.",
        link: { to: "/plataforma", label: "Conhecer a plataforma" },
      },
      {
        q: "Posso experimentar antes de criar uma conta?",
        a: "Sim. O desafio diário pode ser resolvido como visitante, com limites. Com uma conta você acessa sua área de estudos, conforme os recursos disponíveis.",
        link: { to: "/desafio-diario", label: "Fazer o desafio diário" },
      },
      {
        q: "Como sugiro uma melhoria?",
        a: "Conte em qual tela está, o que sente falta e como isso ajudaria no seu estudo.",
      },
    ],
    inform: ["Tela ou recurso", "O que mudaria"],
  },
];

const plain = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Busca em todos os assuntos. Todas as palavras precisam aparecer, em qualquer ordem. */
export function searchSupport(query: string) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return SUPPORT_TOPICS.flatMap((topic) =>
    topic.answers
      .filter((item) => {
        const text = plain(`${topic.label} ${item.q} ${item.a}`);
        return words.every((word) => text.includes(word));
      })
      .map((item) => ({ topic, item })),
  );
}

/** Acrescenta "Item: " em uma linha própria, sem repetir o que já está no relato. */
export function addReportLine(text: string, item: string) {
  if (text.includes(`${item}:`)) return text;
  const body = text.trimEnd();
  return `${body}${body ? "\n" : ""}${item}: `;
}
