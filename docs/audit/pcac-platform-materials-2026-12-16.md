# Auditoria PC-AC — 2026-12-16

## Alterações verificadas
- Commit de código: eb656b02263c55de507fcede6c289468639a4009.
- Service worker: cache de navegação autenticada removido; fallback offline estático, limpeza limitada ao namespace do aplicativo, ativos opcionais não impedem instalação.
- Temporização: relógio monotônico compartilhado entre treino autenticado e visitante, limita períodos ociosos e preserva a espera mínima de resposta.
- GitHub Actions run 49946311706: testes, snapshot de quiz PC-AC, validação de migrações, typecheck, lint e build de produção concluídos com sucesso.

## Banco de dados
Atualizados 17 materiais ativos de Informática com flashcards vazios: cinco cartões por material (85 no total). Atualização transacional restrita aos IDs e ao estado vazio; nenhum material excluído. Verificação posterior: 195 materiais PC-AC ativos nas três denominações auditadas, todos com corpo, resumo, quiz e flashcards não vazios. Isso não equivale à revisão pedagógica integral.

| ID | Material |
|---|---|
| 60f2af93-6a03-44fe-b3d5-87fbd919c9eb | Navegadores, cookies e privacidade |
| 6dabfc28-7051-486b-b007-3287b569bd74 | Linux: diretórios e comandos |
| eea367b2-048c-44bd-8c4a-a5f59807ab6f | E-mail: SMTP, IMAP e POP3 |
| 300392d2-827b-435e-ad85-0b2dcf5acdf3 | Linux: permissões |
| 55e2f663-42a6-4ba9-9908-0c7902c1c90f | Windows: arquivos e atalhos |
| daf2160c-b70b-4ec5-91f0-4d2fb7111679 | Malware, phishing e prevenção |
| 98325dc6-a9c8-40ff-bd7b-ae6d8d2bcf8c | Backup completo, incremental e diferencial |
| 72a4a26d-d629-4508-9b0d-2997b39f4912 | Modelo OSI e TCP/IP |
| f4c3aa59-13bc-4847-b9dd-b95f5330d88c | Internet, intranet e VPN |
| 08d418f9-748c-44c8-8554-0aadaad9dc98 | Sistemas operacionais e arquivos |
| 23a4c4a7-4c26-4d3d-b3f7-79ff6d103278 | Memória RAM, cache e SSD |
| 195d22fe-52c9-4e3c-bca6-352671de36bf | Word e Writer: estilos, formatação e recursos de prova |
| 66596184-1ec2-4123-a659-bbd906bdd61a | Excel e Calc: fórmulas, referências e funções de prova |
| 7364deaa-4002-49ea-88b0-47637fb85d9f | PowerPoint e Impress |
| 84a0e3ed-3e6d-4989-bbe2-ba8f664b1919 | Hardware, software e periféricos |
| 2db33857-a0cb-4fac-b25f-3781d0ac942e | Confidencialidade, integridade e disponibilidade |
| 9053c6eb-c1e1-43d0-b6c8-2cec8035e54f | DNS, DHCP, HTTP e HTTPS |

## Limites da validação
- A edição de Investigador possui questões IDECAN ativas vinculadas em suas 14 disciplinas. Não implica cobertura integral de cada subtema.
- Contabilidade Geral possui nove materiais ativos na denominação PC-AC 2026; a ponte da aplicação aceita correspondência por nome canônico/contido.
- Questões não vinculadas e registros em revisão editorial não devem ser automaticamente aprovados. A verificação de aderência individual, imagens/fórmulas e divergências remanescentes requer evidência de origem.
- Abertura e responsividade: testes automatizados aprovados; execução física em Android/iOS e confirmação da implantação no domínio de produção não foram realizadas.
