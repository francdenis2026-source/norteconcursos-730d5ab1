import { addVisuals } from "./lessonVisuals.ts";
import { ARQ_FUNDAMENTOS_TEORIA } from "./arquivologiaFundamentos.ts";
/** Suplementos editoriais vinculados ao Anexo do edital PC-AC 001/2026, pp. 49–50.
 * Contagens de questões autorais PC-AC por rótulo exato do banco em 21/12/2026, não frequência estimada de prova.
 */
const supplements: Record<string, { teoria: string; motivo: string }> = {
  "arq_ciclo": {
    "teoria": "<h3>Foco no edital de Investigador</h3><p>Itens 2.1–2.2: use frequência e necessidades administrativas, não idade cronológica. Valor primário é administrativo, fiscal ou jurídico para o produtor; secundário é informativo ou probatório para além do uso primário. Documentos podem ser eliminados após avaliação e procedimentos aplicáveis; não existe obrigação de todos chegarem ao permanente.</p><div class=\"exemplo\"><b>Aplicação prática:</b> Um procedimento encerrado já não é consultado diariamente, mas ainda precisa ser guardado. Consulte a tabela de temporalidade. Se previsto, transfira ao intermediário; não descarte por conta própria.</div><p><b>Distinção-chave:</b> Idade não é data de criação. O uso, a avaliação e a destinação definem o ciclo.</p><details><summary>Teste de recuperação: Todo documento antigo é permanente?</summary><p>Não. A guarda permanente depende da avaliação; a antiguidade isolada não define a idade.</p></details>",
    "motivo": "18 questões autorais PC-AC ativas deste grupo (levantamento de 21/12/2026). Treino, não histórico de prova IDECAN; priorize o edital oficial."
  },
  "arq_gest": {
    "teoria": "<h3>Foco no edital de Investigador</h3><p>Itens 3.1–3.6: não confunda registrar (identificar entrada/produção), tramitar (movimentar), classificar (contextualizar) e ordenar (sequenciar). Métodos diretos permitem localização sem índice auxiliar; métodos indiretos exigem referência auxiliar quando adotados assim. Temporalidade é instrumento de avaliação: prazos por fase e destino final, não prazo universal. A eliminação exige procedimento autorizado.</p><div class=\"exemplo\"><b>Aplicação prática:</b> Chega um documento e é necessário saber onde está, quem o recebeu e quando vence a guarda. Registre a entrada e o trânsito, classifique pela atividade e aplique a temporalidade pertinente.</div><p><b>Distinção-chave:</b> Plano de classificação organiza; tabela de temporalidade define guarda e destinação.</p><details><summary>Teste de recuperação: Ordenação alfabética substitui a classificação?</summary><p>Não. Ordenação define sequência; classificação vincula os documentos ao contexto.</p></details>",
    "motivo": "20 questões autorais PC-AC ativas deste grupo (levantamento de 21/12/2026). Treino, não histórico de prova IDECAN; priorize o edital oficial."
  },
  "arq_pres": {
    "teoria": "<h3>Foco no edital de Investigador</h3><p>Itens 4.1–4.2: diferencie acondicionamento (proteção direta) de armazenamento (local e condições de guarda). Controle temperatura e umidade adequadas ao suporte, reduza luz, mantenha limpeza, monitore pragas, planeje emergências e manuseio seguro. Evite decorar números universais: condições variam por suporte. Conservação inclui ações preventivas e interventivas adequadas.</p><div class=\"exemplo\"><b>Aplicação prática:</b> Uma caixa próxima à janela apresenta sinais de umidade. Isole o risco, monitore o ambiente e encaminhe danos a pessoal capacitado; não improvise restauração.</div><p><b>Distinção-chave:</b> Prevenir dano é diferente de restaurar. Não aplique produtos domésticos ao acervo.</p><details><summary>Teste de recuperação: Digitalização elimina a necessidade de conservar o original?</summary><p>Não. A reprodução não substitui automaticamente a guarda do original.</p></details>",
    "motivo": "14 questões autorais PC-AC ativas deste grupo (levantamento de 21/12/2026). Treino, não histórico de prova IDECAN; priorize o edital oficial."
  },
  "arq_dig": {
    "teoria": "<h3>Foco no edital de Investigador</h3><p>Itens 5.1–5.6: documento nato-digital e digitalizado não são sinônimos. Autenticidade pressupõe identidade e integridade; confiabilidade diz respeito à capacidade de representar os fatos que documenta, considerando a produção. Metadados registram contexto, conteúdo, estrutura e eventos; indexação aplica termos de recuperação. Controle de versões registra mudanças e relações; rastreabilidade permite reconstruir eventos. O e-ARQ Brasil v2 é modelo de requisitos do SIGAD, não um software. Backup não substitui preservação.</p><div class=\"exemplo\"><b>Aplicação prática:</b> Um relatório eletrônico recebe correções e precisa permanecer recuperável. Registre versões autorizadas, contexto, autoria, eventos, acessos e vínculo com a classificação.</div><p><b>Distinção-chave:</b> Backup não equivale a preservação digital. Hash ajuda a verificar integridade, não prova tudo sozinho.</p><details><summary>Teste de recuperação: Um arquivo íntegro é necessariamente confiável?</summary><p>Não. Integridade é ausência de alteração indevida; confiabilidade relaciona-se à representação e produção.</p></details>",
    "motivo": "13 questões autorais PC-AC ativas deste grupo (levantamento de 21/12/2026). Treino, não histórico de prova IDECAN; priorize o edital oficial."
  },
  "arq_info": {
    "teoria": "<h3>Foco no edital de Investigador</h3><p>Itens 6.1–6.5: a organização de acervo físico vincula código e localização; no digital, identificadores, metadados, índices e permissões. Busca textual não substitui classificação contextual. Controle de acesso distingue autenticação de autorização, aplica permissões e trilhas de auditoria. Compartilhe somente o conteúdo passível de acesso, pela via adequada e com registro quando aplicável. Sigilo, dados pessoais e acesso são conceitos distintos; priorize o procedimento de recuperação e disponibilização, não apenas decorar prazos legais.</p><div class=\"exemplo\"><b>Aplicação prática:</b> Uma solicitação exige localizar processo com informação pessoal e encaminhar parte autorizada. Localize pelo índice, confira permissões e restrições, disponibilize a parte permitida por meio seguro.</div><p><b>Distinção-chave:</b> Acesso não significa divulgação irrestrita; controle de acesso não é sinônimo de sigilo automático.</p><details><summary>Teste de recuperação: Encontrar um documento autoriza divulgar todo seu conteúdo?</summary><p>Não. Recuperação localiza; disponibilização depende das regras e permissões aplicáveis.</p></details>",
    "motivo": "22 questões autorais PC-AC ativas deste grupo (levantamento de 21/12/2026). Treino, não histórico de prova IDECAN; priorize o edital oficial."
  },
  "arq_desc": {
    "teoria": "<h3>Foco no edital de Investigador</h3><p>Complemento dos itens 3.3, 3.5, 3.6, 5.3–5.4 e 6.1–6.2: classificação, avaliação, descrição e SIGAD são operações distintas. NOBRADE e microfilmagem são aprofundamentos correlatos, não blocos explicitamente nomeados no edital de Investigador. Priorize o plano de classificação, tabela de temporalidade, gestão informatizada e recuperação. Descrição apoia recuperação e não é exclusiva do arquivo permanente.</p><div class=\"exemplo\"><b>Aplicação prática:</b> Um processo precisa ser localizado rapidamente anos depois. Classifique-o pela atividade (plano de classificação), avalie o prazo e a destinação (tabela de temporalidade) e descreva-o com um instrumento de pesquisa adequado (guia, inventário ou catálogo) para facilitar a busca futura.</div><p><b>Distinção-chave:</b> Classificar organiza pela função; avaliar decide prazo e destino; descrever cria o instrumento que permite achar. As três são etapas da gestão documental, não sinônimos.</p><details><summary>Teste de recuperação: SIGAD e GED são a mesma coisa?</summary><p>Não. O SIGAD exige classificação, controle de temporalidade e gestão arquivística do documento; o GED apenas gerencia imagens e documentos, sem essa lógica.</p></details>",
    "motivo": "Complemento de gestão documental, documentos digitais e recuperação. 12 questões autorais PC-AC ativas neste grupo; não são histórico de prova IDECAN."
  }
};
export function alignArquivologia<T extends { subjects: { id: string; topics?: { id: string; teoria?: string; motivo?: string }[] }[] }>(data: T): T {
  return { ...data, subjects: data.subjects.map(subject => subject.id !== "arquivologia" ? {
    ...subject, topics: subject.topics?.map(topic => topic.teoria ? { ...topic, teoria: addVisuals(topic.id, topic.teoria) } : topic)
  } : {
    ...subject, topics: subject.topics?.map(topic => {
      if (topic.id === "arq_conc") return {
        ...topic, item: "1", edital: "1.1–1.3: natureza, finalidade e funções; princípios arquivísticos; classificação dos documentos.",
        teoria: ARQ_FUNDAMENTOS_TEORIA,
        motivo: "25 questões autorais PC-AC ativas deste grupo (levantamento de 21/12/2026). Treino, não histórico de prova IDECAN.",
        macete: "Origem = proveniência; arranjo = ordem original; relações = organicidade. CONARQ é o órgão central do SINAR.",
        exemplo: "Relatório de fiscalização: gênero textual, espécie relatório, tipo relatório de fiscalização; PDF é formato, não suporte.",
        receita: "Identifique o produtor e a atividade; preserve as relações e a origem; determine o critério de classificação antes de responder."
      };
      const item = supplements[topic.id];
      if (!item) return topic;
      const original = (topic.teoria ?? "")
        .replace("NOBRADE, fase permanente", "NOBRADE, descrição em diferentes fases")
        .replace("medidas diretas no acervo (higienização, acondicionamento, monitoramento)", "medidas que reduzem riscos, como acondicionamento, monitoramento ambiental e manuseio adequado")
        .replace("<b>Integridade:</b> não foi alterado.", "<b>Integridade:</b> não sofreu alteração indevida.");
      const intro = original.indexOf("</p>");
      const split = intro < 0 ? 0 : intro + 4;
      const teoria = addVisuals(topic.id, original.slice(0, split) + item.teoria + original.slice(split));
      return { ...topic, teoria, motivo: item.motivo };
    })
  }) };
}
