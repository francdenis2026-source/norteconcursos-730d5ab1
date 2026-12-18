# Auditoria documental PC — lote de 18/12/2026

## Resultado

- 5.103 itens ativos preservados no recorte do catálogo PC; 90 grupos de caderno após normalização documental, antes 93.
- Antes da revisão, a interface em produção mostrava 49 grupos com prova e gabarito. Após os ajustes de banco, a simulação do resolvedor encontrou 84/90. Com os aliases exatos deste lote, encontrou 90/90 grupos com referências navegáveis para prova e gabarito.
- Isso comprova a resolução das referências, não que cada URL externa permaneça acessível indefinidamente, nem que todas as questões estejam liberadas para treino. A publicação da interface e a abertura dos documentos em produção precisam de teste final separado.

## Alterações aplicadas no banco

- MG TPAG: 77 referências de questões ativas corrigidas por eixo (1–15, 16–30, 31–60); edital 2025/aplicação 2026 preservados. Gabarito do item 25 na cópia 2025 corrigido de A para B conforme definitivo, com resposta anterior preservada na nota. Dois itens arquivados não alterados.
- DF Delegado 2026: duas fontes revisadas; 111 respostas ativas conferem com o gabarito definitivo. A prova localizada é uma cópia comentada/com justificativas, não um caderno limpo. Gabarito oficial: https://cdn.cebraspe.org.br/concursos/PC_DF_26_DELEGADO/arquivos/793E15AB2B5B357F2DD614A0ACAEE093B9DFE97618931164855D005CDFF89841.pdf
- RO 2022: 224 referências de itens ativos em oito grupos corrigidas para cadernos e gabaritos públicos da banca; seis fontes corrigidas, outras 268 referências de itens ativos ajustadas. Três agrupamentos convergiram por identidade documental. Referências anteriores preservadas em notas. Links de seleção antigos cuja identidade incluía o URL anterior podem exigir selecionar novamente o caderno.
- ES Delegado 2022: quatro fontes públicas corrigidas, referentes a 70 registros.
- Total: 569 linhas de questões diretamente ajustadas e 12 fontes atualizadas. Nenhuma exclusão de questão, nenhuma ampliação de permissões do Drive, nenhuma liberação automática de item jurídico/visual em revisão.

## Aliases documentais verificados (sem alterar identidade de caderno)

- idecan-2022-pc-ba-perito-criminal-prova.pdf: https://arquivos.qconcursos.com/prova/arquivo_prova/91008/idecan-2022-pc-ba-perito-criminal-de-policia-civil-prova.pdf
  - idecan-2022-pc-ba-peritos-gabarito.pdf: https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf
- idecan-2022-pc-ba-perito-medico-legista-prova.pdf: https://arquivos.qconcursos.com/prova/arquivo_prova/91007/idecan-2022-pc-ba-perito-medico-legista-de-policia-civil-prova.pdf
  - idecan-2022-pc-ba-peritos-gabarito.pdf: https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf
- idecan-2022-pc-ba-perito-odonto-legal-prova.pdf: https://arquivos.qconcursos.com/prova/arquivo_prova/91009/idecan-2022-pc-ba-perito-odonto-legal-de-policia-civil-prova.pdf
  - idecan-2022-pc-ba-peritos-gabarito.pdf: https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf
- idecan-2022-pc-ba-perito-tecnico-prova.pdf: https://arquivos.qconcursos.com/prova/arquivo_prova/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-prova.pdf
  - idecan-2022-pc-ba-peritos-gabarito.pdf: https://arquivos.qconcursos.com/prova/arquivo_gabarito/91010/idecan-2022-pc-ba-perito-tecnico-de-policia-civil-gabarito.pdf
- idecan-2021-pc-ce-escrivao-prova.pdf: https://arquivos.qconcursos.com/prova/arquivo_prova/83736/idecan-2021-pc-ce-escrivao-de-policia-civil-prova.pdf
  - idecan-2021-pc-ce-gabarito.pdf: https://arquivos.qconcursos.com/prova/arquivo_gabarito/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-gabarito.pdf
- idecan-2021-pc-ce-inspetor-prova.pdf: https://arquivos.qconcursos.com/prova/arquivo_prova/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-prova.pdf
  - idecan-2021-pc-ce-gabarito.pdf: https://arquivos.qconcursos.com/prova/arquivo_gabarito/83735/idecan-2021-pc-ce-inspetor-de-policia-civil-gabarito.pdf

Os quatro cadernos BA 2022 são tipo A; os dois cadernos CE 2021 são tipo B. O PDF compartilhado CE tem cabeçalhos distintos: para Escrivão B consta definitivo e para Inspetor B consta preliminar. Não se deve tratar a página do Inspetor B como definitiva sem confirmação independente. As correspondências foram verificadas por amostras e cabeçalho, não por auditoria integral de todos os itens dos seis grupos.

## Testes

- Cinco testes locais focados no resolvedor (URL segura, deduplicação, hash, aliases exatos, rótulos): sucesso.
- Simulação com metadados reais de 5.103 itens: 90 grupos com prova e gabarito; zero grupos sem referência.
- O teste de integridade dos PDFs locais exige o checkout completo com os binários; não executado com sucesso na cópia temporária que só contém o código. CI do repositório e deploy devem ser conferidos.
- Pendências independentes: consolidação de duplicidades históricas, auditoria jurídica e visual restante, cruzamento edital/bancas e validação de desempenho no site publicado.
