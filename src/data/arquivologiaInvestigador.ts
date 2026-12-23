import { addVisuals } from "./lessonVisuals.ts";
import { ARQ_FUNDAMENTOS_TEORIA } from "./arquivologiaFundamentos.ts";
import { ARQ_CICLO_TEORIA } from "./arquivologiaCiclo.ts";
import { ARQ_GESTAO_TEORIA } from "./arquivologiaGestao.ts";
import { ARQ_PRESERVACAO_TEORIA } from "./arquivologiaPreservacao.ts";
import { ARQ_DIGITAIS_TEORIA } from "./arquivologiaDigitais.ts";
import { ARQ_ACESSO_TEORIA } from "./arquivologiaAcesso.ts";
import { ARQ_DESCRICAO_TEORIA } from "./arquivologiaDescricao.ts";
import { comPratica } from "./arquivologiaPratica.ts";
import { ARQ_ORDEM, arqMotivo, isArqTopic } from "./arquivologiaCobranca.ts";

/** Fonte única das aulas de Arquivologia, vinculadas ao Anexo do edital PC-AC 001/2026, pp. 49–50.
 * O texto antigo em estudoPcAcConteudo.json não é mostrado: ficou só para reconhecer leituras já marcadas.
 */
const posicao = (id: string) => (isArqTopic(id) ? ARQ_ORDEM.indexOf(id) : ARQ_ORDEM.length);
export function alignArquivologia<T extends { subjects: { id: string; topics?: { id: string; teoria?: string; motivo?: string }[] }[] }>(data: T): T {
  return { ...data, subjects: data.subjects.map(subject => subject.id !== "arquivologia" ? {
    ...subject, topics: subject.topics?.map(topic => topic.teoria ? { ...topic, teoria: addVisuals(topic.id, topic.teoria) } : topic)
  } : {
    ...subject, topics: subject.topics?.map(topic => {
      if (topic.id === "arq_conc") return {
        ...topic, item: "1", edital: "1.1–1.3: natureza, finalidade e funções; princípios arquivísticos; classificação dos documentos.",
        teoria: comPratica(topic.id, ARQ_FUNDAMENTOS_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Origem = proveniência; arranjo = ordem original; relações = organicidade. CONARQ é o órgão central do SINAR.",
        exemplo: "Relatório de fiscalização: gênero textual, espécie relatório, tipo relatório de fiscalização; PDF é formato, não suporte.",
        receita: "Identifique o produtor e a atividade; preserve as relações e a origem; determine o critério de classificação antes de responder."
      };
      if (topic.id === "arq_ciclo") return {
        ...topic, item: "2", edital: "2.1–2.2: ciclo de vida dos documentos e teoria das três idades.",
        teoria: comPratica(topic.id, ARQ_CICLO_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Transferência: ao intermediário. Recolhimento: ao permanente. Nem todo documento percorre três idades.",
        exemplo: "Em uma tabela fictícia, 2 anos no corrente e 3 no intermediário a partir do encerramento resultam em 5 anos. Não são prazos legais.",
        receita: "Identifique uso e classe; confira prazo, evento de contagem e destinação na tabela; observe os requisitos legais."
      };
      if (topic.id === "arq_gest") return {
        ...topic, item: "3", edital: "3.1–3.6: produção, recebimento, registro, tramitação; protocolo; classificação, organização; métodos; avaliação, destinação e temporalidade.",
        teoria: comPratica(topic.id, ARQ_GESTAO_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Classificação contextualiza; ordenação sequencia; protocolo controla; tabela define prazos e destino.",
        exemplo: "Dígito-terminal: em 12-34-56, compare primeiro 56, depois 34 e depois 12.",
        receita: "Identifique o contexto, registre e acompanhe, organize conforme plano e método; confira tabela, prazos, destinação e requisitos."
      };
      if (topic.id === "arq_pres") return {
        ...topic, item: "4", edital: "4.1–4.2: acondicionamento, armazenamento e medidas preventivas de conservação.",
        teoria: comPratica(topic.id, ARQ_PRESERVACAO_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Invólucro protege; armazenamento guarda; preservação planeja e conserva; restauração intervém quando indicada.",
        exemplo: "Infiltração é risco físico, podendo favorecer fungos (biológicos). Comunique a equipe técnica e não improvise tratamento.",
        receita: "Identifique o risco, monitore condições adequadas ao suporte, acondicione e armazene corretamente; acione especialistas quando necessário."
      };
      if (topic.id === "arq_dig") return {
        ...topic, item: "5", edital: "5.1–5.6: documentos digitais; digitalização; SIGAD; metadados e indexação; autenticidade, integridade e confiabilidade; versões e rastreabilidade.",
        teoria: comPratica(topic.id, ARQ_DIGITAIS_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Confiável nasce na produção; autêntico se mantém na custódia. Digitalizado também é digital.",
        exemplo: "Boletim com informação falsa, guardado sem alteração: pode ser autêntico e íntegro, embora o fato não seja verdadeiro.",
        receita: "Pergunte se o documento nasceu digital ou foi convertido; confira requisitos da digitalização; separe produção, custódia e alteração antes de escolher a qualidade."
      };
      if (topic.id === "arq_info") return {
        ...topic, item: "6", edital: "6.1–6.5: acervos físicos e digitais; recuperação; controle de acesso; documentos sigilosos; compartilhamento seguro.",
        teoria: comPratica(topic.id, ARQ_ACESSO_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Reservada 5, secreta 15, ultrassecreta 25 anos, contados da produção. Informação pessoal: no máximo 100 anos.",
        exemplo: "Relatório com uma página sigilosa: entregam-se as demais, com ocultação da parte restrita.",
        receita: "Localize; confira se há sigilo ou dado pessoal; veja quem pode acessar; compartilhe só a parte permitida e registre."
      };
      if (topic.id === "arq_desc") return {
        ...topic, titulo: "Descrição e instrumentos de pesquisa", item: "6.2", edital: "Apoio ao item 6.2 (recuperação da informação arquivística). A NOBRADE não é citada pelo edital.",
        teoria: comPratica(topic.id, ARQ_DESCRICAO_TEORIA),
        motivo: arqMotivo(topic.id),
        macete: "Guia dá a visão geral; inventário, o fundo; catálogo, cada documento; repertório, a seleção; índice, o endereço.",
        exemplo: "Quem não conhece o acervo começa pelo guia; quem procura um nome específico vai ao índice.",
        receita: "Veja se o instrumento fala do acervo, de um fundo, de documentos individuais ou de uma seleção; depois escolha o nome."
      };
      return topic;
    }).sort((a, b) => posicao(a.id) - posicao(b.id))
  }) };
}
