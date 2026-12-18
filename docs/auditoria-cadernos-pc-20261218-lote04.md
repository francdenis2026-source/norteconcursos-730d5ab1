# Auditoria PC — cadernos importados — Lote 04 (18/12/2026)

Escopo: sete itens ativos dos cadernos PC-BA, PC-AP e PC-MA para Investigador, com gabarito de origem preservado e vinculação ao edital corrente cadastrado da PC-AC. Revisão jurídica pontual, não revisão editorial integral nem confirmação do edital definitivo ou gabaritos definitivos.

| Prova | Item | Gabarito | Base oficial e nota |
|---|---:|---|---|
| Polícia Civil da Bahia | 65 | C | [Constituição Federal](https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm) — arts. 37, 61, § 1º, II, a, e 84, VI; [STF — ADI 3232](https://portal.stf.jus.br/jurisprudencia/obterInteiroTeor.asp?classe=ADI&numero=3232) — julgamento de mérito. Criação de cargos públicos remunerados exige lei formal; a autorização para criá-los por decreto é inconstitucional. Vínculo: Administração Pública e servidores. |
| Polícia Civil da Bahia | 67 | C | [Constituição Federal](https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm) — art. 12, I, c. Nacionalidade originária de filho de brasileiro nascido no exterior nas condições constitucionais. Vínculo: direitos e garantias fundamentais (Título II). |
| Polícia Civil da Bahia | 80 | C | [Código de Processo Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm) — art. 185, §§ 2º a 6º. O § 6º prevê fiscalização da sala de videoconferência pelos órgãos indicados na alternativa. Vínculo: provas e interrogatório. |
| Polícia Civil do Amapá | 53 | A | [Lei 12.850/2013](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12850.htm) — art. 8º e § 1º. Ação controlada requer comunicação judicial prévia, e não autorização prévia, nos termos do dispositivo. Vínculo: investigação e obtenção de provas. |
| Polícia Civil do Maranhão | 54 | D | [Código Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm) — art. 344. Coação no curso do processo alcança intervenção em processo administrativo, com a finalidade específica prevista no tipo. Vínculo: crimes contra a Administração. |
| Polícia Civil do Maranhão | 57 | B | [Código de Processo Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm) — art. 3º-A; [STF — ADI 6298 e conexas](https://portal.stf.jus.br/processos/listarProcessos.asp?classe=ADI&numeroProcesso=6298) — interpretação conforme do art. 3º-A. A estrutura acusatória veda iniciativa judicial na investigação e substituição da acusação; o STF admite diligências suplementares pontuais para dúvida relevante no julgamento, nos limites legais. Vínculo: investigação e provas. |
| Polícia Civil do Maranhão | 84 | E | [Lei 9.296/1996](https://www.planalto.gov.br/ccivil_03/leis/l9296.htm) — arts. 2º, III, e 5º. O texto legal exclui infrações punidas no máximo com detenção e prevê período de até quinze dias, renovável por igual período se indispensável. Vínculo: provas. |

## Validação real

- Supabase: sete registros atualizados com guarda de ID, gabarito, fonte importada, visual, status, tópico inicialmente nulo, tópico vigente e fonte oficial. Nenhuma alteração de schema, RLS, enunciado, alternativas ou gabarito.
- Na amostra integral de 820 itens com source_url urn:sha256, 442 ativos sem sinalização jurídica, 358 ativos sinalizados e 20 revogados/anulados.
- Execução isolada da função isEligibleQuestion de src/lib/questionFormat.ts da main, com mapeamento de contexto visual e auditoria jurídica do treinador, sobre os 442 ativos sem sinalização: 440 aptos, incluindo os sete deste lote, dois bloqueados por base legal ausente.
- Restam 360 ativos não aptos; dos 358 sinalizados, 259 ainda sem vínculo temático e 99 vinculados. Dos 442 sem sinalização, 84 não têm vínculo temático (incluem dois bloqueados).
- Não foram testados neste lote o fluxo autenticado por prova, a abertura de PDF/gabarito, latência, revisão editorial integral, licenças/reprodução ou verificação de gabaritos definitivos. Não confundir elegibilidade computada com aprovação editorial.
- SQL aplicado no Supabase e versionado em scripts/review/pc-cadernos-20261218-lote04.sql.
