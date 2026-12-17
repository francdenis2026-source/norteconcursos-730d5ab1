# IDECAN PC-AC — recuperação visual e filtro do Investigador

Rodada 16/12/2026. PDFs originais de espelhos de prova tipo A (BA 2022) e tipo B (CE 2021), confrontados com o identificador, cargo, número, enunciado, alternativas e o gabarito disponível. Gabarito definitivo BA: https://concurso.idecan.org.br/ConcursoDownloadArquivo.aspx?ID=9F0A9X639VOQR36D3XE9Q5KSAEHC5P7JUQRWJFIHNV5WRJEPYJXP6DD0XQLNBRBB4B0GCPSCWI2VLQP12872.pdf&ID2=1. Ceará Escrivão: https://arquivos.qconcursos.com/prova/arquivo_gabarito/83736/idecan-2021-pc-ce-escrivao-de-policia-civil-gabarito.pdf. Inspetor: o espelho disponível contém seção intitulada preliminar; não foi certificado definitivo nesta rodada.

| UUID | Item | Recuperação | Bloqueio |
|---|---|---|---|
| a8d338f7-1928-4993-9a23-96c23493b03f | ba57 | Transcrição literal de fórmula | Removido o bloqueio visual |
| 0c8e469d-522c-4877-affe-0e6f33f5d056 | ba61 | Transcrição literal de fórmula | Removido o bloqueio visual |
| 79037b96-a94a-4867-a6fa-2f4ee892bbee | ba65 | Transcrição literal de fórmula | Removido o bloqueio visual |
| deb2de39-cc30-4cd9-a2c4-1342e0e9021a | ba67 | Recorte original (PNG) | Removido o bloqueio visual |
| b8e3cf7c-6c88-4fe5-b9ce-2684e8d59641 | bm57 | Recorte original (PNG) | Removido o bloqueio visual |
| 848bd095-a5a0-473a-b0b8-54567c60d2cc | bo98 | Recorte original (PNG) | Removido o bloqueio visual |
| bd124fc5-aef0-5191-a071-80024e4fa802 | ce12 | Recorte original (PNG) | Removido o bloqueio visual |
| 60ab028c-9ca1-569a-9b87-08f173aa300e | ce15 | Recorte original (PNG) | Removido o bloqueio visual |
| 02c803d1-c30f-53b7-8623-f22b5cd9522b | ce16 | Recorte original (PNG) | Removido o bloqueio visual |
| 9946a906-bad3-5b33-8dc0-e380398a700f | ce19 | Recorte original (PNG) | Removido o bloqueio visual |
| a9f10634-ec2a-5854-b900-dc6dca1b382d | ci14 | Recorte original (PNG) | Mantido, gabarito definitivo não certificado |
| 64f538f9-ea5f-53ba-8a3d-dd4f5d0d4261 | ci15 | Recorte original (PNG) | Mantido, gabarito definitivo não certificado |

Três itens adicionais com OCR quebrado foram corrigidos no caderno BA Perito Criminal (56, 58, 64); quatro chaves do painel prefixadas com ! passaram a complementares após conferência. Total: 15 registros corrigidos ou recuperados; 13 sem bloqueio visual; 2 retidos apesar de figura recuperada. Nenhum gabarito, status ou vínculo de origem alterado. Os textos de OCR anteriores foram preservados nas notas.

Correções no frontend: aceitar PNG embutido e arquivo raster local no campo estruturado de figuras, sem relaxar a regra de markdown; aplicar a flag de revisão jurídica sem aceitar data de revisão anterior como liberação; restringir o recorte histórico CE/BA/SC aos vínculos explícitos, usando a disciplina de destino. O catálogo separado já possui 345 registros/285 representantes, incluindo 97 registros originários de outros editais.

Verificação: consulta de banco confirmou zero imagens ausentes entre os itens antes sinalizados, dois bloqueios remanescentes e zero chaves OCR pendentes. Teste unitário local isolado confirmou o filtro de formato e a classificação do painel. CI completo necessário após commit; a exibição em dispositivo real ainda precisa ser validada.
