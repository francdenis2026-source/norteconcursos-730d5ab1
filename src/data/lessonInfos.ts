/** Botão (i): explicação em linguagem do dia a dia e um exemplo, aberto só quando o aluno quiser. */
type Info = { simple: string; example: string };

/** Chave: id do assunto → começo do termo em negrito na lista da teoria. */
export const lessonInfos: Record<string, Record<string, Info>> = {
  arq_conc: {
    "Documento": { simple: "Pense em qualquer coisa que guarda uma informação para ser consultada depois. O que importa é a informação estar registrada, não o material.", example: "Um bilhete, um áudio gravado e a foto de uma ocorrência são documentos. Quando nascem de um trabalho da delegacia, são documentos de arquivo." },
    "Arquivo": { simple: "A palavra tem mais de um sentido: pode ser o conjunto de documentos acumulados ou o lugar ou instituição que cuida deles.", example: "“O arquivo da delegacia” é o conjunto; o “Arquivo Público” é a instituição." },
    "Gênero": { simple: "São três perguntas diferentes. Gênero: como foi registrado? Espécie: que formato de documento é? Tipo: que formato e para qual atividade?", example: "Relatório de fiscalização: gênero textual, espécie relatório, tipo relatório de fiscalização." },
    "Proveniência": { simple: "Cada órgão, empresa ou pessoa tem o seu próprio conjunto de documentos, chamado fundo. Mesmo que o assunto seja igual, não se junta o que veio de produtores diferentes, porque se perde a história de quem fez o quê.", example: "A Polícia Civil e a Secretaria de Saúde têm documentos sobre o mesmo acidente. Eles não vão para a mesma pasta: cada um fica no fundo de quem o produziu ou recebeu." },
    "Organicidade": { simple: "Os documentos têm ligação entre si, como capítulos de uma história. Juntos, mostram como o órgão trabalha.", example: "Portaria que abre uma sindicância, depoimentos e relatório final: um explica o outro." },
    "Unicidade": { simple: "Cada documento tem um papel próprio no lugar onde está, mesmo que exista cópia igual em outro lugar.", example: "A via de um ofício guardada por quem enviou e a recebida pelo destinatário cumprem funções diferentes em cada arquivo." },
    "Indivisibilidade": { simple: "O fundo deve ser mantido inteiro, sem espalhar, desmontar ou retirar documentos sem autorização.", example: "Não se separa parte do fundo de um órgão para montar uma coleção por tema em outro lugar." },
    "Cumulatividade": { simple: "O arquivo cresce naturalmente, à medida que o trabalho acontece. Ninguém sai escolhendo peças como num museu ou coleção.", example: "Cada ocorrência registrada no dia vai se somando ao conjunto da delegacia." },
  },
  arq_ciclo: {
    "Corrente": { simple: "É o documento que ainda está em uso no dia a dia e precisa ficar à mão.", example: "Um processo em andamento na mesa do setor." },
    "Intermediária": { simple: "O assunto esfriou, quase ninguém consulta, mas o prazo de guarda ainda não acabou.", example: "Um processo encerrado que aguarda o prazo no depósito." },
    "Permanente": { simple: "Depois da avaliação, o documento tem valor para a memória ou como prova e não será eliminado.", example: "Um ato de criação de um órgão público." },
  },
};

export function addInfos(topicId: string, html: string): string {
  let result = html;
  for (const [term, info] of Object.entries(lessonInfos[topicId] ?? {})) {
    result = result.replace(new RegExp(`(<li>\\s*<(?:b|strong)>${term}[^<]*</(?:b|strong)>[\\s\\S]*?)(</li>)`), (_, start: string, end: string) =>
      `${start}<details class="info"><summary aria-label="Entenda melhor: ${term}" title="Entenda melhor">i</summary><div><p>${info.simple}</p><p><strong>Na prática:</strong> ${info.example}</p></div></details>${end}`);
  }
  return result;
}
