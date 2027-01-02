# Cobertura do treino para Oficial Investigador da PC-AC

## Escopo e limites

Retrato de 2 de janeiro de 2027. A auditoria consultou questões ativas vinculadas à edição PC-AC 2026 ou mapeadas para ela, com resposta A–E. Foram excluídas questões da tabela de provas marcadas para revisão jurídica ou dependentes de imagem e equivalentes não representantes. Para o catálogo curado foi exigida data de conferência para disciplinas jurídicas.

O vínculo à disciplina e a aproximação por título foram usados para estimar a cobertura das aulas. Essa classificação auxilia a navegação e não equivale a uma revisão individual de todos os enunciados. A quantidade por disciplina não estima a probabilidade de cobrança na prova. O acervo contém questões de outras origens e pode mudar.

| Disciplina | Provas mapeadas | Catálogo curado | Autorais adicionadas |
|---|---:|---:|---:|
| Língua Portuguesa | 466 | 67 | 1 |
| Raciocínio Lógico | 362 | 62 | 1 |
| Noções de Informática | 264 | 31 | 2 |
| Realidade do Estado do Acre | 106 | 40 | 2 |
| Direito Constitucional | 167 | 31 | 11 |
| Direito Administrativo | 192 | 45 | 1 |
| Direito Penal e Processual Penal | 325 | 57 | 1 |
| Legislação Institucional | 130 | 199 | 1 |
| Contabilidade Geral e Análise Financeira | 550 | 91 | 1 |
| Estatística | 490 | 115 | 6 |
| Arquivologia | 375 | 89 | 2 |
| Tecnologia da Informação e Segurança da Informação | 525 | 51 | 1 |
| Análise de Dados e Informações | 170 | 45 | 2 |
| Noções de Administração | 170 | 74 | 1 |

## Resultado

Antes da inclusão, 5.289 das 5.791 linhas consultadas foram associadas a aulas pela aproximação utilizada. Houve 271 linhas sem aula identificada e 231 sem disciplina identificada nessa aproximação. Parte pode corresponder a conteúdos complementares ou de outros cargos. Esses grupos exigem revisão individual antes de serem considerados cobertura confirmada.

Uma aula de análise combinatória e progressões não tinha questão associada. Foram identificados também 20 pontos sem questão associada pela classificação por rótulo. As 33 questões autorais adicionadas incluem esses pontos e reforços nas demais disciplinas. Os itens são identificados como autorais e possuem cinco alternativas e comentário. Os jurídicos incluem referência à fonte consultada.

## Manutenção

Os enunciados ficam em `scripts/fixtures/pcac-coverage-originals.json`. A migração é gerada por `node --import ./scripts/alias.mjs scripts/build-pcac-coverage.mjs`. Execute o comando com `--check` para conferir o arquivo sem regravá-lo. A migração verifica a edição e impede reinserção pelas chaves editoriais. A resposta do aluno continua sendo registrada pelo fluxo compartilhado da plataforma.

A seleção priorizou lacunas de classificação identificadas neste retrato. Ainda é necessária revisão humana de pertinência e redação para ampliar a confiança nos pontos sem rótulo e medir incidência por banca a partir de provas deduplicadas.
