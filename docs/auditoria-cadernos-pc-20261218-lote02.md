# Auditoria dos cadernos de Polícia Civil — lote 02 (18/12/2026)

Escopo: 820 itens importados de 11 cadernos, fonte urn:sha256. Correções pontuais de compatibilidade jurídica, preservando chave da banca (preliminar ou definitiva), texto, alternativas, cargo, classificação e demais pendências. Não representa uma validação editorial integral, conferência de direitos autorais ou certificação de gabarito definitivo.

## Itens registrados

| Prova | Questão | Letra preservada | Base oficial | Justificativa |
|---|---:|---|---|---|
| Polícia Civil da Bahia | 34 | D | [Bahia — Lei estadual 6.677/1994](https://www.ba.gov.br/trabalho/103/procedimentos-adminsitrativos-lei-667794) — art. 16 e parágrafo único | A investidura formalizada pelo termo é posse. |
| Polícia Civil da Bahia | 56 | C | [Constituição Federal de 1988 — texto compilado](https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm) — art. 37, XIX | A criação de autarquia e a autorização de instituição das demais entidades seguem a reserva legal indicada. |
| Polícia Civil da Bahia | 91 | C | [Lei 8.429/1992 – texto compilado](https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm) — art. 11, III e §§ 1º–2º | A revelação dolosa de segredo funcional para beneficiar terceiro por informação privilegiada é hipótese do art. 11, desde que presentes os demais requisitos. |
| Polícia Civil do Amapá | 70 | C | [STF — Tema 1237](https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=ARE&incidente=6411925&numeroTema=1237) — tese, itens i–iii | Aplica-se o risco administrativo; perícia inconclusiva não basta para afastar a responsabilidade civil. |
| Polícia Civil do Estado do Espírito Santo | 83 | B | [STF — Tema 541](https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=ARE&incidente=4128634&numeroProcesso=654432&numeroTema=541) — tese, item 1 | O STF veda greve de policiais civis e agentes que atuem diretamente na segurança pública. |
| Polícia Civil do Maranhão | 67 | C | [STF — Tema 592](https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=4645403&numeroProcesso=841526&numeroTema=592) — RE 841526, tese | A inobservância do dever específico de proteção fundamenta responsabilidade objetiva; o enunciado descreve risco previsível e evitável. |
| Polícia Civil do Maranhão | 71 | C | [Lei 8.429/1992 – texto compilado](https://www.planalto.gov.br/ccivil_03/leis/l8429compilada.htm) — art. 12, caput e I | As sanções são individualizadas e podem cumular-se conforme a gravidade. |
| Polícia Civil do Amapá | 54 | A | [STJ — Súmula 21](https://scon.stj.jus.br/SCON/sumstj/toc.jsp?O=JT&livre=%2721%27.num.) — Súmula 21 | O item reproduz o entendimento sumulado sobre excesso de prazo na instrução após pronúncia. |
| Polícia Civil do Amapá | 60 | B | [Código de Processo Penal – Decreto-Lei nº 3.689/1941](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm) — arts. 158, 159 e 167 | Na falta de vestígios atuais, o exame indireto por perito com prontuários disponíveis é compatível com o CPP; confissão não supre exame. |
| Polícia Civil do Maranhão | 59 | A | [STJ — Tema repetitivo 1258](https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?cod_tema_final=1258.CNJ&cod_tema_inicial=1258&novaConsulta=true&tipo_pesquisa=T) — teses 1, 3 e 4 | Formalidades obrigatórias, reconhecimento viciado não se convalida pela repetição e prova independente pode estabelecer autoria. |
| Polícia Civil do Maranhão | 61 | D | [Código de Processo Penal – Decreto-Lei nº 3.689/1941](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm) — art. 282, §§ 1º, 4º–6º | A revogação e nova decretação conforme fundamentos supervenientes são previstas no § 5º. |

## Resultado

- 11 atualizações confirmadas no Supabase e conferidas na leitura subsequente.
- Contagem: 415 ativas sem sinalização jurídica; 385 ativas sinalizadas; 20 revogadas; total 820.
- A fonte específica da SETRE-BA foi adicionada ao filtro de fontes permitidas, sem abrir o domínio para outros documentos.
- Teste isolado da regra de elegibilidade (TypeScript executado com Node 24, sem dependências de UI): 11 linhas reais, 5 rejeições de URL e 2 condições de bloqueio, todos aprovados. Teste de regressão acrescentado à suíte existente; não foi rodado o build completo nem navegador autenticado.
- Mantida pendente a questão PC-MA nº 77 (ID 86a9876f-604c-416b-8369-35171a58f33f), que já tem alerta temporal, pois a [EC 142/2026](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc142.htm) revogou a previsão histórica da Polícia Ferroviária Federal. O marco temporal do edital PC-AC deve ser respeitado separadamente.
- Script de dados: scripts/review/pc-cadernos-20261218-lote02.sql; aplicado por SQL direto, sem alteração de schema. Reexecução condicionada a chave, tema, status, fonte e flag originais.
