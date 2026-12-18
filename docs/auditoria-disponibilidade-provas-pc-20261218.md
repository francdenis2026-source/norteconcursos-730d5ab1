# Disponibilidade dos cadernos PC — 18/12/2026

- 11 cadernos importados; 820 registros, 800 ativos (RLS permite ao aluno somente ativos), 20 revogados; 413 aptos pela regra efetiva de elegibilidade; 387 ativos não aptos.
- Provas permanecem no acervo por metadados ativos mesmo quando não há itens aptos. A área geral permanece filtrada. Nenhuma regra do treino, autorização de banco ou gabarito foi alterada.
- Links PDF são visíveis sem expandir disciplinas. Contagem separa itens ativos de itens disponíveis, disciplinas listam somente conteúdo elegível. Resolver desabilitado se nenhuma questão apta.
- Todos os 11 grupos foram testados com 800 metadados reais, identidade física, classificação de elegibilidade, ordenação e resolução de uma referência de prova e uma de gabarito por grupo. Não equivale a verificar todos os endpoints externos em produção.
- PDF PC-BA Investigador abriu em produção no navegador: 34 páginas. Gabarito PC-AP arquivado verificado por SHA-256 e texto: contém Prova 1 Delegado e Prova 2 Oficial Investigador, portanto referência compartilhada legítima.
- EXPLAIN ANALYZE da consulta de 100 itens da PC-BA Investigador: execução 10,891 ms, índice composto já usado; não inclui rede, autenticação ou renderização. Não foi criado índice redundante.
- 6 testes de escopo/isolamento e regressão aprovados localmente com Node. Suite completa/build sob CI. Navegação autenticada não testada: navegador sem sessão, redirecionado à página inicial.
- Pendentes: revisão jurídica individual e editorial dos demais itens, confirmação de todos os links de gabarito externos, teste E2E autenticado e medição de latência total.
