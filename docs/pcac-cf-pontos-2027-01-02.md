# Norte Concursos · PC-AC · Oficial Investigador · 02/01/2027

## Correção da origem

A tabela board_exam_questions contém exercícios autorais e provas. Não se deve inferir origem oficial pelo nome da tabela. A leitura dos dois itens de Princípios Fundamentais revelou conflito entre o campo board (IDECAN) e a origem declarada nos próprios registros.

O lote corrigido exigiu simultaneamente: concurso “PC-AC 2026 — questão autoral”, tipo Autoral, cargo Oficial Investigador, ano 2026, nota de revisão com indicação de autoria e endereços de fonte e gabarito iguais, apontando para a área de estudo PC-AC ou para o treinador do Norte Concursos. A coluna board passou de IDECAN a AUTORAL para 2.849 registros (2.828 ativos e 21 em revisão). Outros quatro registros com esse concurso já tinham o rótulo correto. A mudança não atribuiu uma nova origem a provas históricas.

Antes de gravar, foram simuladas as 2.849 chaves de conteúdo novas: todas distintas e sem colisão com outros itens. O SQL foi testado com rollback e depois aplicado em transação. A comparação do conteúdo antes e depois exigiu que só mudassem a banca e as chaves técnicas recalculadas pelo gatilho. Não houve exclusão, transferência entre tabelas, alteração de gabaritos, liberação de pendências ou edição dos dados do estudante.

O painel do Investigador já reconhecia esses itens como autorais pelo nome do concurso. A inconsistência afetava os filtros que usam a banca diretamente. A correção não é uma nova medição de incidência histórica.

| Amostra da auditoria | Antes | Após corrigir a banca | Após incluir as autorais |
|---|---:|---:|---:|
| Registros elegíveis | 5.835 | 5.835 | 5.847 |
| Rótulo IDECAN em board_exam_questions | 3.326 | 498 | 498 |
| Rótulo AUTORAL em board_exam_questions | 166 | 2.994 | 2.994 |
| Catálogo curado | 1.147 | 1.147 | 1.159 |

A amostra mantém os critérios do relatório anterior: edição ou mapeamento de Investigador, ativos, filtros de revisão e de material visual, gabaritos A–E, representantes do mapeamento de provas e conferência jurídica aplicável. O número 498 é a contagem pelo campo de banca na amostra, não o total de questões de provas oficiais validadas nem a quantidade de cadernos.

## Revisão por ponto

| Ponto | Anterior | Novas | Treino |
|---|---:|---:|---:|
| Separação dos Poderes | 1 autoral | 3 | 4 |
| Relações internacionais | 1 autoral | 3 | 4 |
| Propriedade e função social | 1 autoral | 3 | 4 |
| Tratados de direitos humanos | 1 CEBRASPE / PC-MA | 3 | 4 |

Os dois itens de Princípios Fundamentais tinham o mesmo rótulo geral, mas cobram pontos distintos. O material de treino agora distingue os dois pelo vínculo individual, com confirmação de tabela, ID, disciplina, banca e ponto. O item de tratados da PC-MA mantém seus metadados originais de Direitos Humanos, com acesso pela aula de Direito Constitucional no edital do Acre. A regra não inclui indiscriminadamente outras questões de Direitos Humanos. Os quatro gabaritos anteriores foram mantidos (C, B, D, C, na ordem da tabela).

O lote novo foi cadastrado no catálogo curado, com cinco alternativas, comentário, base legal, marcação de autoria e vínculo com o edital. Os arquivos SQL deste diretório registram operações editoriais únicas já executadas. Não são migrations.

| Chave pcac26-cf-pontos- | Assunto | Base na CF | Resposta |
|---|---|---|---|
| 01 | Independência e harmonia | Art. 2º | E |
| 02 | Veto e apreciação pelo Congresso | Art. 2º; Art. 66, §§ 1º e 4º | B |
| 03 | Cláusula pétrea | Art. 2º; Art. 60, § 4º, III | C |
| 04 | Fundamento, objetivo e princípio | Art. 1º, I; Art. 3º, III; Art. 4º, X | D |
| 05 | Integração latino-americana | Art. 4º, parágrafo único | A |
| 06 | Solução pacífica de conflitos | Art. 4º, VI e VII | C |
| 07 | Requisição sem dano | Art. 5º, XXV | B |
| 08 | Desapropriação | Art. 5º, XXIV | E |
| 09 | Pequena propriedade rural | Art. 5º, XXVI | A |
| 10 | Quórum de aprovação | Art. 5º, § 3º | D |
| 11 | Hierarquia dos tratados | Art. 5º, § 3º | B |
| 12 | Conflito com lei posterior | Art. 5º, §§ 2º e 3º | A |

## Fontes e validação

- [Edital nº 001/2026 SEAD/PCAC](https://sead.ac.gov.br/wp-content/uploads/2026/11/Edital-no-001-PCAC-Edital-de-abertura-05-11-2026.pdf), Anexo III: princípios fundamentais e direitos e garantias fundamentais. Os dispositivos de controle recíproco exemplificam a separação dos Poderes, sem criar uma nova disciplina.
- [Constituição Federal compilada](https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm), arts. 1º a 5º, 60 e 66. [STF: hierarquia dos tratados de direitos humanos](https://portal.stf.jus.br/jurisprudencia/obterInteiroTeor.asp?idDocumento=753910283) e [Tema 961: pequena propriedade rural familiar](https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=ARE&incidente=5164056&numeroProcesso=1038507&numeroTema=961).
- Releitura das 12 inserções, conferência dos 16 enunciados com o parser e simulação do treino com os registros reais: quatro por ponto, sem cruzamento. 17 testes locais aprovados. Repetidas as verificações dos 205 itens, 156 fichas e 33 autorais das etapas anteriores.
- Direito Constitucional: 243 registros no recorte do painel, 242 exercícios após agrupamento. São 218 nas cinco aulas principais, 14 em aulas de apoio e 10 em grupos complementares. A distribuição é medida de cobertura, não validação de todos os gabaritos históricos. Não houve verificação da interface autenticada em produção.
- Próximos pontos para leitura: objetivos fundamentais (2), nacionalidade e extradição (3) e regras do art. 37. A estimativa antiga de 1.372 vínculos não confirmados não equivale a erros individuais e não foi recontada para todas as disciplinas.
