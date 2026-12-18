# Validação técnica do acervo PC — 18/12/2026

## CI da versão dd7f5244087b336cb67a59f4c9aec522582b2921

Execução 50290206230, job 155118281506, concluído com sucesso: **1.101 testes aprovados, zero falhas**, snapshot PC-AC 2026, migrações SQL restauradas, typecheck, lint e build de produção. Inclui escopo exato do caderno e verificação SHA-256 dos 14 PDFs locais.

## Verificação do Supabase (somente leitura)

Reconsulta pela identidade de cada um dos 90 grupos auditados (tabela, concurso, cargo, banca, ano e, nos itens de banca, URL do caderno), status ativo e resposta diferente de X: 5.103 registros, zero divergências de contagem, zero enunciados vazios, zero números repetidos dentro de cada grupo. 438 linhas sinalizadas por flags de revisão visual/jurídica; a regra completa de elegibilidade também avalia legislação e outras condições e não foi substituída nesta auditoria. Isso não afirma ausência de duplicidades entre grupos, nem garante que cada prova tenha todos os itens originais importados.

### EXPLAIN ANALYZE de quatro consultas representativas (uma execução por caderno)

| Caderno | Linhas | Execução SQL (ms) | Planejamento (ms) |
|---|---:|---:|---:|
| PC-BA Investigador 2026 | 100 | 0,866 | 140,794 |
| PC-MA Investigador G1 2026 | 45 | 0,780 | 3,238 |
| PC-MA Investigador G2 2026 | 55 | 0,665 | 2,939 |
| PCDF Delegado 2026 | 111 | 0,751 | 25,857 |

Consultas de leitura com ordenação pelo número e ID, limite de 500. Tempo SQL do banco não equivale ao tempo total da experiência web; inclui medição separada de planejamento, não rede, autenticação, dados de apoio e renderização.

## PDFs públicos hospedados em norteconcursos.xyz

14/14 arquivos do manifesto foram abertos individualmente no visualizador do navegador, com primeira página renderizada: Bahia (três provas e dois gabaritos), Maranhão (três provas incluindo grupos I e II), Amapá (duas provas e um gabarito), Espírito Santo (uma prova), Rio Grande do Sul (duas provas). Os controles de impressão e download estavam presentes no visualizador. Não foi realizada impressão física nem revalidação de cada página ou de todos os links de terceiros.

## Limitação

O painel autenticado retornou à tela de login por sessão expirada. Não foi efetuada alteração de credenciais, de permissões nem do progresso do aluno. Assim, a presença da última versão do catálogo no site e a experiência ponta a ponta (seleção, tempo até a primeira questão, filtros, resolução e persistência) não foram novamente confirmadas no navegador nesta rodada. Os testes automatizados e as consultas SQL não substituem esse último teste.
