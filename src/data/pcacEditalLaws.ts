/**
 * Leis cobradas no Edital PC-AC nº 001/2026 (IDECAN), extraídas do conteúdo programático (ANEXO III) de todos os cargos.
 * Ementa e link do texto compilado vêm do repositório de leis (normas.leg.br, baixado em 13/10/2026).
 * Gerado a partir de src/data/pcAcreVerticalizado.ts; não editar à mão os itens do edital.
 */
export type EditalLawItem = { cargo: string; discipline: string; item: number; text: string };
export type EditalLaw = {
  id: string;
  label: string;
  nick: string;
  ementa: string;
  url: string | null;
  estadual: boolean;
  area: "institucional" | "constitucional" | "administrativo" | "penal" | "pericia" | "ambiental";
  items: EditalLawItem[];
};

export const PCAC_EDITAL_LAWS: EditalLaw[] = [
 {
  "id": "lei128302013",
  "label": "Lei 12.830/2013",
  "nick": "Investigação criminal pelo delegado",
  "ementa": "Dispõe sobre a investigação criminal conduzida pelo delegado de polícia.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2013-06-20;12830",
  "estadual": false,
  "area": "institucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Processual Penal",
    "item": 6,
    "text": "Atribuições do delegado de polícia na investigação criminal (Lei nº 12.830/2013)."
   },
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 16,
    "text": "Investigação criminal conduzida pelo delegado de polícia (Lei nº 12.830/2013)."
   },
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 4,
    "text": "Lei Federal nº 12.830/2013 (Investigação criminal conduzida pelo delegado de polícia)."
   }
  ]
 },
 {
  "id": "lei136752018",
  "label": "Lei 13.675/2018",
  "nick": "Sistema Único de Segurança Pública",
  "ementa": "Disciplina a organização e o funcionamento dos órgãos responsáveis pela segurança pública, nos termos do § 7º do art. 144 da Constituição Federal; cria a Política Nacional de Segurança Pública e Defesa Social (PNSPDS); institui o Sistema Único de Segurança Pública (Susp); altera a Lei Complementar nº 79, de 7 de janeiro de 1994, a Lei nº 10.201, de 14 de fevereiro de 2001, e a Lei nº 11.530, de 24 de outubro de 2007; e revoga dispositivos da Lei nº 12.681, de 4 de julho de 2012.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2018-06-11;13675",
  "estadual": false,
  "area": "institucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Constitucional",
    "item": 11,
    "text": "Defesa do Estado e das instituições democráticas. 11.1 Estado de defesa e estado de sítio. 11.2 Forças Armadas. 11.3 Segurança pública (art. 144); Sistema Único de Segurança Pública (Lei nº 13.675/2018)."
   },
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 5,
    "text": "Lei Federal nº 13.675/2018 (Sistema Único de Segurança Pública – SUSP e Política Nacional de Segurança Pública e Defesa Social)."
   }
  ]
 },
 {
  "id": "lei147352023",
  "label": "Lei 14.735/2023",
  "nick": "Lei Orgânica Nacional das Polícias Civis",
  "ementa": "Institui a Lei Orgânica Nacional das Polícias Civis, dispõe sobre suas normas gerais de funcionamento e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2023-11-23;14735",
  "estadual": false,
  "area": "institucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 3,
    "text": "Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis): princípios, diretrizes, competências, organização, atribuições do delegado de polícia, garantias, prerrogativas, direitos, deveres e vedações."
   },
   {
    "cargo": "Investigador",
    "discipline": "Legislação Institucional",
    "item": 1,
    "text": "Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Legislação Institucional",
    "item": 1,
    "text": "Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Legislação Institucional",
    "item": 1,
    "text": "Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Legislação Institucional",
    "item": 1,
    "text": "Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Legislação Institucional",
    "item": 1,
    "text": "Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)."
   }
  ]
 },
 {
  "id": "lc1292004",
  "label": "LC 129/2004",
  "nick": "Lei Orgânica da Polícia Civil do Acre",
  "ementa": "",
  "url": "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/6614",
  "estadual": true,
  "area": "institucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 6,
    "text": "Lei Complementar Estadual nº 129/2004 e alterações (Lei Orgânica da Polícia Civil do Estado do Acre): estrutura, organização, competências, carreira de delegado, direitos, deveres e regime disciplinar."
   },
   {
    "cargo": "Investigador",
    "discipline": "Legislação Institucional",
    "item": 2,
    "text": "Lei Complementar Estadual nº 129/2004 e alterações (Lei Orgânica da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Legislação Institucional",
    "item": 2,
    "text": "Lei Complementar Estadual nº 129/2004 e alterações (Lei Orgânica da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Legislação Institucional",
    "item": 2,
    "text": "Lei Complementar Estadual nº 129/2004 e alterações (Lei Orgânica da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Legislação Institucional",
    "item": 2,
    "text": "Lei Complementar Estadual nº 129/2004 e alterações (Lei Orgânica da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Legislação Institucional",
    "item": 2,
    "text": "Lei Complementar Estadual nº 129/2004 e alterações (Lei Orgânica da Polícia Civil do Estado do Acre)."
   }
  ]
 },
 {
  "id": "lei22502009",
  "label": "Lei 2.250/2009",
  "nick": "PCCR da Polícia Civil do Acre",
  "ementa": "",
  "url": "https://app.al.ac.leg.br/legisla-e/legislacao/visualizar/5556",
  "estadual": true,
  "area": "institucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 7,
    "text": "Lei Estadual nº 2.250/2009 e alterações (Plano de Cargos, Carreiras e Remuneração da Polícia Civil do Estado do Acre): ingresso, progressão e promoção na carreira."
   },
   {
    "cargo": "Investigador",
    "discipline": "Legislação Institucional",
    "item": 3,
    "text": "Lei Estadual nº 2.250/2009 e alterações (Plano de Cargos, Carreiras e Remuneração da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Legislação Institucional",
    "item": 3,
    "text": "Lei Estadual nº 2.250/2009 e alterações (Plano de Cargos, Carreiras e Remuneração da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Legislação Institucional",
    "item": 3,
    "text": "Lei Estadual nº 2.250/2009 e alterações (Plano de Cargos, Carreiras e Remuneração da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Legislação Institucional",
    "item": 3,
    "text": "Lei Estadual nº 2.250/2009 e alterações (Plano de Cargos, Carreiras e Remuneração da Polícia Civil do Estado do Acre)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Legislação Institucional",
    "item": 3,
    "text": "Lei Estadual nº 2.250/2009 e alterações (Plano de Cargos, Carreiras e Remuneração da Polícia Civil do Estado do Acre)."
   }
  ]
 },
 {
  "id": "lc391993",
  "label": "LC 39/1993",
  "nick": "Estatuto dos Servidores Públicos do Acre",
  "ementa": "",
  "url": "https://legis.ac.gov.br/detalhar/110",
  "estadual": true,
  "area": "institucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 8,
    "text": "Lei Complementar Estadual nº 39/1993 e alterações (Estatuto dos Servidores Públicos Civis do Estado do Acre), nos dispositivos aplicáveis: direitos, deveres, regime disciplinar, sindicância e processo administrativo disciplinar."
   },
   {
    "cargo": "Investigador",
    "discipline": "Legislação Institucional",
    "item": 4,
    "text": "Lei Complementar Estadual nº 39/1993 e alterações (Estatuto dos Servidores Públicos Civis do Estado do Acre), nos dispositivos aplicáveis: direitos, deveres e regime disciplinar."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Legislação Institucional",
    "item": 4,
    "text": "Lei Complementar Estadual nº 39/1993 e alterações (Estatuto dos Servidores Públicos Civis do Estado do Acre), nos dispositivos aplicáveis: direitos, deveres e regime disciplinar."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Legislação Institucional",
    "item": 4,
    "text": "Lei Complementar Estadual nº 39/1993 e alterações (Estatuto dos Servidores Públicos Civis do Estado do Acre), nos dispositivos aplicáveis: direitos, deveres e regime disciplinar."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Legislação Institucional",
    "item": 4,
    "text": "Lei Complementar Estadual nº 39/1993 e alterações (Estatuto dos Servidores Públicos Civis do Estado do Acre), nos dispositivos aplicáveis: direitos, deveres e regime disciplinar."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Legislação Institucional",
    "item": 4,
    "text": "Lei Complementar Estadual nº 39/1993 e alterações (Estatuto dos Servidores Públicos Civis do Estado do Acre), nos dispositivos aplicáveis: direitos, deveres e regime disciplinar."
   }
  ]
 },
 {
  "id": "constituiçãofederal",
  "label": "Constituição Federal",
  "nick": "Constituição da República de 1988",
  "ementa": "",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:constituicao:1988-10-05;1988",
  "estadual": false,
  "area": "constitucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 1,
    "text": "Constituição Federal de 1988: art. 144 (segurança pública)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Constitucional",
    "item": 3,
    "text": "Administração Pública: disposições gerais e servidores públicos (arts. 37 a 41 da Constituição Federal)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Constitucional",
    "item": 4,
    "text": "Segurança pública (art. 144 da Constituição Federal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Constitucional",
    "item": 3,
    "text": "Administração Pública: disposições gerais e servidores públicos (arts. 37 a 41 da Constituição Federal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Constitucional",
    "item": 4,
    "text": "Segurança pública (art. 144 da Constituição Federal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Constitucional",
    "item": 3,
    "text": "Administração Pública: disposições gerais e servidores públicos (arts. 37 a 41 da Constituição Federal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Constitucional",
    "item": 4,
    "text": "Segurança pública (art. 144 da Constituição Federal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Constitucional",
    "item": 3,
    "text": "Administração Pública: disposições gerais e servidores públicos (arts. 37 a 41 da Constituição Federal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Constitucional",
    "item": 4,
    "text": "Segurança pública (art. 144 da Constituição Federal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Constitucional",
    "item": 3,
    "text": "Administração Pública: disposições gerais e servidores públicos (arts. 37 a 41 da Constituição Federal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Constitucional",
    "item": 4,
    "text": "Segurança pública (art. 144 da Constituição Federal)."
   }
  ]
 },
 {
  "id": "constituiçãodoacre",
  "label": "Constituição do Acre",
  "nick": "Constituição Estadual",
  "ementa": "",
  "url": "https://legis.ac.gov.br/detalhar_constituicao",
  "estadual": false,
  "area": "constitucional",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Realidade do Acre (étnica, social, geográfica, cultural, política e econômica)",
    "item": 5,
    "text": "Aspectos políticos: Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais."
   },
   {
    "cargo": "Delegado",
    "discipline": "Direito Constitucional",
    "item": 14,
    "text": "Constituição do Estado do Acre."
   },
   {
    "cargo": "Delegado",
    "discipline": "Legislação Institucional",
    "item": 2,
    "text": "Constituição do Estado do Acre: dispositivos relativos à segurança pública e à Polícia Civil."
   },
   {
    "cargo": "Investigador",
    "discipline": "Realidade do Acre (étnica, social, geográfica, cultural, política e econômica)",
    "item": 5,
    "text": "Aspectos políticos: Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Constitucional",
    "item": 5,
    "text": "Constituição do Estado do Acre: disposições sobre segurança pública e Polícia Civil."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Realidade do Acre (étnica, social, geográfica, cultural, política e econômica)",
    "item": 5,
    "text": "Aspectos políticos: Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Constitucional",
    "item": 5,
    "text": "Constituição do Estado do Acre: disposições sobre segurança pública e Polícia Civil."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Realidade do Acre (étnica, social, geográfica, cultural, política e econômica)",
    "item": 5,
    "text": "Aspectos políticos: Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Constitucional",
    "item": 5,
    "text": "Constituição do Estado do Acre: disposições sobre segurança pública e Polícia Civil."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Realidade do Acre (étnica, social, geográfica, cultural, política e econômica)",
    "item": 5,
    "text": "Aspectos políticos: Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Constitucional",
    "item": 5,
    "text": "Constituição do Estado do Acre: disposições sobre segurança pública e Polícia Civil."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Realidade do Acre (étnica, social, geográfica, cultural, política e econômica)",
    "item": 5,
    "text": "Aspectos políticos: Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Constitucional",
    "item": 5,
    "text": "Constituição do Estado do Acre: disposições sobre segurança pública e Polícia Civil."
   }
  ]
 },
 {
  "id": "decretolei46571942",
  "label": "Decreto-Lei 4.657/1942",
  "nick": "Lei de Introdução às Normas do Direito Brasileiro",
  "ementa": "Lei de introdução ao Código Civil Brasileiro.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto.lei:1942-09-04;4657",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 2,
    "text": "Lei de Introdução às Normas do Direito brasileiro aplicada ao direito público (arts. 20 a 30 do Decreto-Lei nº 4.657/1942)."
   }
  ]
 },
 {
  "id": "lei97841999",
  "label": "Lei 9.784/1999",
  "nick": "Processo administrativo federal",
  "ementa": "Regula o processo administrativo no âmbito da Administração Pública Federal.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1999-01-29;9784",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 7,
    "text": "Processo administrativo (Lei nº 9.784/1999): princípios, fases, recursos administrativos, prescrição e decadência administrativas."
   }
  ]
 },
 {
  "id": "lei141332021",
  "label": "Lei 14.133/2021",
  "nick": "Licitações e contratos",
  "ementa": "Lei de Licitações e Contratos Administrativos.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2021-04-01;14133",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 13,
    "text": "Licitações e contratos administrativos (Lei nº 14.133/2021): princípios, modalidades, contratação direta, cláusulas exorbitantes, equilíbrio econômico-financeiro, alteração e extinção dos contratos, infrações e sanções administrativas."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 4 – Informática Forense",
    "item": 13,
    "text": "Governança de TI e Legislação aplicada: ITIL 4 (características gerais), contratações de TI (Lei nº 14.133/2021), Marco Civil da Internet (Lei nº 12.965/2014, responsabilidades de provedores e coleta de logs); Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018); Lei nº 12.737/2012 (crimes informáticos)."
   }
  ]
 },
 {
  "id": "lei84291992",
  "label": "Lei 8.429/1992",
  "nick": "Lei de Improbidade Administrativa",
  "ementa": "Dispõe sobre as sanções aplicáveis em virtude da prática de atos de improbidade administrativa, de que trata o § 4º do art. 37 da Constituição Federal; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1992-06-02;8429",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 15,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 e alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   }
  ]
 },
 {
  "id": "lei142302021",
  "label": "Lei 14.230/2021",
  "nick": "Reforma da Lei de Improbidade",
  "ementa": "Altera a Lei nº 8.429, de 2 de junho de 1992, que dispõe sobre improbidade administrativa.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2021-10-25;14230",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 15,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 e alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Administrativo",
    "item": 7,
    "text": "Improbidade administrativa (Lei nº 8.429/1992 com as alterações da Lei nº 14.230/2021)."
   }
  ]
 },
 {
  "id": "lei128462013",
  "label": "Lei 12.846/2013",
  "nick": "Lei Anticorrupção",
  "ementa": "Dispõe sobre a responsabilização administrativa e civil de pessoas jurídicas pela prática de atos contra a administração pública, nacional ou estrangeira, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2013-08-01;12846",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 16,
    "text": "Responsabilização administrativa e civil de pessoas jurídicas por atos contra a administração pública (Lei nº 12.846/2013)."
   }
  ]
 },
 {
  "id": "lei125272011",
  "label": "Lei 12.527/2011",
  "nick": "Lei de Acesso à Informação",
  "ementa": "Regula o acesso a informações previsto no inciso XXXIII do art. 5º, no inciso II do § 3º do art. 37 e no § 2º do art. 216 da Constituição Federal; altera a Lei nº 8.112, de 11 de dezembro de 1990; revoga a Lei nº 11.111, de 5 de maio de 2005, e dispositivos da Lei nº 8.159, de 8 de janeiro de 1991; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2011-11-18;12527",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 17,
    "text": "Acesso à informação (Lei nº 12.527/2011) e proteção de dados pessoais (Lei nº 13.709/2018)."
   }
  ]
 },
 {
  "id": "lei137092018",
  "label": "Lei 13.709/2018",
  "nick": "Lei Geral de Proteção de Dados",
  "ementa": "Lei Geral de Proteção de Dados Pessoais (LGPD).",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2018-08-14;13709",
  "estadual": false,
  "area": "administrativo",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Administrativo",
    "item": 17,
    "text": "Acesso à informação (Lei nº 12.527/2011) e proteção de dados pessoais (Lei nº 13.709/2018)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 4 – Informática Forense",
    "item": 13,
    "text": "Governança de TI e Legislação aplicada: ITIL 4 (características gerais), contratações de TI (Lei nº 14.133/2021), Marco Civil da Internet (Lei nº 12.965/2014, responsabilidades de provedores e coleta de logs); Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018); Lei nº 12.737/2012 (crimes informáticos)."
   }
  ]
 },
 {
  "id": "decretolei39141941",
  "label": "Decreto-Lei 3.914/1941",
  "nick": "Lei de Introdução ao Código Penal",
  "ementa": "Lei de introdução do Código Penal (decreto-lei nº 2.848, de 7-12-940) e da Lei das Contravenções Penais (decreto-lei nº 3.688, de 3 de outubro de 1941).",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto.lei:1941-12-09;3914",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 1,
    "text": "Lei de Introdução ao Código Penal (Decreto-Lei nº 3.914/1941)."
   }
  ]
 },
 {
  "id": "decretolei36881941",
  "label": "Decreto-Lei 3.688/1941",
  "nick": "Lei das Contravenções Penais",
  "ementa": "Lei das Contravenções Penais.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto.lei:1941-10-03;3688",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 2,
    "text": "Contravenções penais (Decreto- Lei nº 3.688/1941)."
   }
  ]
 },
 {
  "id": "lei80721990",
  "label": "Lei 8.072/1990",
  "nick": "Lei dos Crimes Hediondos",
  "ementa": "Dispõe sobre os crimes hediondos, nos termos do art. 5º, inciso XLIII, da Constituição Federal, e determina outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1990-07-25;8072",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 3,
    "text": "Crimes hediondos (Lei nº 8.072/1990)."
   }
  ]
 },
 {
  "id": "lei113432006",
  "label": "Lei 11.343/2006",
  "nick": "Lei de Drogas",
  "ementa": "Institui o Sistema Nacional de Políticas Públicas sobre Drogas - Sisnad; prescreve medidas para prevenção do uso indevido, atenção e reinserção social de usuários e dependentes de drogas; estabelece normas para repressão à produção não autorizada e ao tráfico ilícito de drogas; define crimes e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2006-08-23;11343",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 4,
    "text": "Lei de Drogas (Lei nº 11.343/2006)."
   }
  ]
 },
 {
  "id": "lei128502013",
  "label": "Lei 12.850/2013",
  "nick": "Lei das Organizações Criminosas",
  "ementa": "Define organização criminosa e dispõe sobre a investigação criminal, os meios de obtenção da prova, infrações penais correlatas e o procedimento criminal; altera o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal); revoga a Lei nº 9.034, de 3 de maio de 1995; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2013-08-02;12850",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 5,
    "text": "Organizações criminosas (Lei nº 12.850/2013); processo e julgamento colegiado em crimes praticados por organizações criminosas (Lei nº 12.694/2012)."
   }
  ]
 },
 {
  "id": "lei126942012",
  "label": "Lei 12.694/2012",
  "nick": "Julgamento colegiado em 1º grau",
  "ementa": "Dispõe sobre o processo e o julgamento colegiado em primeiro grau de jurisdição de crimes praticados por organizações criminosas; altera o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 - Código Penal, o Decreto- Lei nº 3.689, de 3 de outubro de 1941 - Código de Processo Penal, e as Leis nºs 9.503, de 23 de setembro de 1997 - Código de Trânsito Brasileiro, e 10.826, de 22 de dezembro de 2003; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2012-07-24;12694",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 5,
    "text": "Organizações criminosas (Lei nº 12.850/2013); processo e julgamento colegiado em crimes praticados por organizações criminosas (Lei nº 12.694/2012)."
   }
  ]
 },
 {
  "id": "lei153582026",
  "label": "Lei 15.358/2026",
  "nick": "Marco Legal do Combate ao Crime Organizado",
  "ementa": "Institui o Marco Legal do Combate ao Crime Organizado no Brasil (Lei Raul Jungmann); tipifica os crimes de domínio social estruturado e de favorecimento ao domínio social estruturado; e altera os Decretos-Leis nºs 2.848, de 7 de dezembro de 1940 (Código Penal), e 3.689, de 3 de outubro de 1941 (Código de Processo Penal), e as Leis nºs 8.072, de 25 de julho de 1990 (Lei dos Crimes Hediondos), 7.210, de 11 de julho de 1984 (Lei de Execução Penal), 11.343, de 23 de agosto de 2006, 10.826, de 22 de dezembro de 2003, 9.613, de 3 de março de 1998, 4.737, de 15 de julho de 1965 (Código Eleitoral); 13.756, de 12 de dezembro de 2018; e 14.790, de 29 de dezembro de 2023.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2026-03-24;15358",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 6,
    "text": "Marco Legal do Combate ao Crime Organizado – Lei Raul Jungmann (Lei nº 15.358/2026): crimes de domínio social estruturado e de favorecimento ao domínio social estruturado; normas processuais e operacionais; medidas assecuratórias cautelares e definitivas; ação civil de perdimento de bens."
   }
  ]
 },
 {
  "id": "lei96131998",
  "label": "Lei 9.613/1998",
  "nick": "Lei de Lavagem de Dinheiro",
  "ementa": "Dispõe sobre os crimes de \"lavagem\" ou ocultação de bens, direitos e valores; a prevenção da utilização do sistema financeiro para os ilícitos previstos nesta Lei; cria o Conselho de Controle de Atividades Financeiras - COAF, e dá outras providências",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1998-03-03;9613",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 7,
    "text": "Lavagem de dinheiro (Lei nº 9.613/1998)."
   }
  ]
 },
 {
  "id": "lei132602016",
  "label": "Lei 13.260/2016",
  "nick": "Lei Antiterrorismo",
  "ementa": "Regulamenta o disposto no inciso XLIII do art. 5º da Constituição Federal, disciplinando o terrorismo, tratando de disposições investigatórias e processuais e reformulando o conceito de organização terrorista; e altera as Leis nºs 7.960, de 21 de dezembro de 1989, e 12.850, de 2 de agosto de 2013.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2016-03-16;13260",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 8,
    "text": "Terrorismo (Lei nº 13.260/2016)."
   }
  ]
 },
 {
  "id": "lei133442016",
  "label": "Lei 13.344/2016",
  "nick": "Tráfico de pessoas",
  "ementa": "Dispõe sobre prevenção e repressão ao tráfico interno e internacional de pessoas e sobre medidas de atenção às vítimas; altera a Lei nº 6.815, de 19 de agosto de 1980, o Decreto-Lei nº 3.689, de 3 de outubro de 1941 (Código de Processo Penal), e o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal); e revoga dispositivos do Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal).",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2016-10-06;13344",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 9,
    "text": "Tráfico de pessoas (Lei nº 13.344/2016)."
   }
  ]
 },
 {
  "id": "lei138692019",
  "label": "Lei 13.869/2019",
  "nick": "Lei de Abuso de Autoridade",
  "ementa": "Dispõe sobre os crimes de abuso de autoridade; altera a Lei nº 7.960, de 21 de dezembro de 1989, a Lei nº 9.296, de 24 de julho de 1996, a Lei nº 8.069, de 13 de julho de 1990, e a Lei nº 8.906, de 4 de julho de 1994; e revoga a Lei nº 4.898, de 9 de dezembro de 1965, e dispositivos do Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal).",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2019-09-05;13869",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 10,
    "text": "Abuso de autoridade (Lei nº 13.869/2019)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 10,
    "text": "Abuso de autoridade (Lei nº 13.869/2019)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 10,
    "text": "Abuso de autoridade (Lei nº 13.869/2019)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 10,
    "text": "Abuso de autoridade (Lei nº 13.869/2019)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 10,
    "text": "Abuso de autoridade (Lei nº 13.869/2019)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 10,
    "text": "Abuso de autoridade (Lei nº 13.869/2019)."
   }
  ]
 },
 {
  "id": "lei94551997",
  "label": "Lei 9.455/1997",
  "nick": "Lei de Tortura",
  "ementa": "Define os crimes de tortura e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1997-04-07;9455",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 11,
    "text": "Tortura (Lei nº 9.455/1997)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 9,
    "text": "Tortura (Lei nº 9.455/1997)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 9,
    "text": "Tortura (Lei nº 9.455/1997)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 9,
    "text": "Tortura (Lei nº 9.455/1997)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 9,
    "text": "Tortura (Lei nº 9.455/1997)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 9,
    "text": "Tortura (Lei nº 9.455/1997)."
   }
  ]
 },
 {
  "id": "lei108262003",
  "label": "Lei 10.826/2003",
  "nick": "Estatuto do Desarmamento",
  "ementa": "Dispõe sobre registro, posse e comercialização de armas de fogo e munição, sobre o Sistema Nacional de Armas - Sinarm, define crimes e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2003-12-22;10826",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 12,
    "text": "Estatuto do Desarmamento (Lei nº 10.826/2003)."
   }
  ]
 },
 {
  "id": "lei79601989",
  "label": "Lei 7.960/1989",
  "nick": "Prisão temporária",
  "ementa": "Dispõe sobre prisão temporária.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1989-12-21;7960",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 13,
    "text": "Prisão temporária (Lei nº 7.960/1989)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 15,
    "text": "Prisão em flagrante, preventiva e temporária; medidas cautelares diversas da prisão."
   }
  ]
 },
 {
  "id": "lei92961996",
  "label": "Lei 9.296/1996",
  "nick": "Interceptação telefônica",
  "ementa": "Regulamenta o inciso XII, parte final, do art. 5° da Constituição Federal.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1996-07-24;9296",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 14,
    "text": "Interceptação das comunicações telefônicas e telemáticas e captação ambiental (Lei nº 9.296/1996)."
   }
  ]
 },
 {
  "id": "lei120372009",
  "label": "Lei 12.037/2009",
  "nick": "Identificação criminal",
  "ementa": "Dispõe sobre a identificação criminal do civilmente identificado, regulamentando o art. 5º, inciso LVIII, da Constituição Federal.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2009-10-01;12037",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 15,
    "text": "Identificação criminal (Lei nº 12.037/2009)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 14,
    "text": "Identificação criminal (Lei nº 12.037/2009)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 14,
    "text": "Identificação criminal (Lei nº 12.037/2009)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Identificação",
    "item": 1,
    "text": "Lei nº 12.037/2009 (identificação criminal do civilmente identificado)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 14,
    "text": "Identificação criminal (Lei nº 12.037/2009)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 14,
    "text": "Identificação criminal (Lei nº 12.037/2009)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 14,
    "text": "Identificação criminal (Lei nº 12.037/2009)."
   }
  ]
 },
 {
  "id": "lei104462002",
  "label": "Lei 10.446/2002",
  "nick": "Repercussão interestadual ou internacional",
  "ementa": "Dispõe sobre infrações penais de repercussão interestadual ou internacional que exigem repressão uniforme, para os fins do disposto no inciso I do § 1º do art. 144 da Constituição.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2002-05-08;10446",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 17,
    "text": "Infrações penais de repercussão interestadual ou internacional que exigem repressão uniforme (Lei nº 10.446/2002)."
   }
  ]
 },
 {
  "id": "lei90991995",
  "label": "Lei 9.099/1995",
  "nick": "Juizados Especiais",
  "ementa": "Dispõe sobre os Juizados Especiais Cíveis e Criminais e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1995-09-26;9099",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 18,
    "text": "Juizados especiais criminais (Lei nº 9.099/1995)."
   }
  ]
 },
 {
  "id": "lei113402006",
  "label": "Lei 11.340/2006",
  "nick": "Lei Maria da Penha",
  "ementa": "Cria mecanismos para coibir a violência doméstica e familiar contra a mulher, nos termos do § 8º do art. 226 da Constituição Federal, da Convenção sobre a Eliminação de Todas as Formas de Discriminação contra as Mulheres e da Convenção Interamericana para Prevenir, Punir e Erradicar a Violência contra a Mulher; dispõe sobre a criação dos Juizados de Violência Doméstica e Familiar contra a Mulher; altera o Código de Processo Penal, o Código Penal e a Lei de Execução Penal; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2006-08-07;11340",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 19,
    "text": "Violência doméstica e familiar contra a mulher (Lei nº 11.340/2006)."
   }
  ]
 },
 {
  "id": "lei143442022",
  "label": "Lei 14.344/2022",
  "nick": "Lei Henry Borel",
  "ementa": "Cria mecanismos para a prevenção e o enfrentamento da violência doméstica e familiar contra a criança e o adolescente, nos termos do § 8º do art. 226 e do § 4º do art. 227 da Constituição Federal e das disposições específicas previstas em tratados, convenções ou acordos internacionais de que o Brasil seja parte; altera o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal), e as Leis nºs 7.210, de 11 de julho de 1984 (Lei de Execução Penal), 8.069, de 13 de julho de 1990 (Estatuto da Criança e do Adolescente), 8.072, de 25 de julho de 1990 (Lei de Crimes Hediondos), e 13.431, de 4 de abril de 2017, que estabelece o sistema de garantia de direitos da criança e do adolescente vítima ou testemunha de violência; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2022-05-24;14344",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 20,
    "text": "Violência doméstica e familiar contra a criança e o adolescente (Lei nº 14.344/2022)."
   }
  ]
 },
 {
  "id": "lei134312017",
  "label": "Lei 13.431/2017",
  "nick": "Escuta especializada e depoimento especial",
  "ementa": "Estabelece o sistema de garantia de direitos da criança e do adolescente vítima ou testemunha de violência e altera a Lei nº 8.069, de 13 de julho de 1990 (Estatuto da Criança e do Adolescente).",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2017-04-04;13431",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 21,
    "text": "Depoimento especial de crianças e adolescentes (Lei nº 13.431/2017)."
   }
  ]
 },
 {
  "id": "lei80691990",
  "label": "Lei 8.069/1990",
  "nick": "Estatuto da Criança e do Adolescente",
  "ementa": "Dispõe sobre o ESTATUTO DA CRIANÇA E DO ADOLESCENTE, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1990-07-13;8069",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 22,
    "text": "Estatuto da Criança e do Adolescente (Lei nº 8.069/1990): crimes, inclusive corrupção de menores (art. 244-B), infrações administrativas e apuração de ato infracional."
   }
  ]
 },
 {
  "id": "lei107412003",
  "label": "Lei 10.741/2003",
  "nick": "Estatuto da Pessoa Idosa",
  "ementa": "Dispõe sobre o Estatuto da Pessoa Idosa e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2003-10-01;10741",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 23,
    "text": "Crimes previstos no Estatuto da Pessoa Idosa (Lei nº 10.741/2003)."
   }
  ]
 },
 {
  "id": "lei131462015",
  "label": "Lei 13.146/2015",
  "nick": "Estatuto da Pessoa com Deficiência",
  "ementa": "Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência).",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2015-07-06;13146",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 24,
    "text": "Crimes previstos no Estatuto da Pessoa com Deficiência (Lei nº 13.146/2015)."
   }
  ]
 },
 {
  "id": "lei77161989",
  "label": "Lei 7.716/1989",
  "nick": "Lei do Racismo",
  "ementa": "Define os crimes resultantes de preconceito de raça ou de cor.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1989-01-05;7716",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 25,
    "text": "Crimes resultantes de preconceito (Lei nº 7.716/1989)."
   }
  ]
 },
 {
  "id": "lei96051998",
  "label": "Lei 9.605/1998",
  "nick": "Lei de Crimes Ambientais",
  "ementa": "Dispõe sobre as sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1998-02-12;9605",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 26,
    "text": "Crimes ambientais (Lei nº 9.605/1998)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 7,
    "text": "Perícia ambiental: perícia em crimes contra a fauna e a flora; desmatamento e queimadas. 7.1 Lei de Crimes Ambientais (Lei nº 9.605/1998) e Código Florestal (Lei nº 12.651/2012)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 18,
    "text": "Perícia em crimes contra animais: maus-tratos e zoonoses; art. 32 da Lei nº 9.605/1998, com as alterações da Lei nº 14.064/2020 (maus-tratos a cães e gatos)."
   }
  ]
 },
 {
  "id": "lei95031997",
  "label": "Lei 9.503/1997",
  "nick": "Código de Trânsito Brasileiro",
  "ementa": "Institui o Código de Trânsito Brasileiro.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1997-09-23;9503",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 27,
    "text": "Crimes de trânsito (arts. 291 a 312-B da Lei nº 9.503/1997)."
   }
  ]
 },
 {
  "id": "lei127372012",
  "label": "Lei 12.737/2012",
  "nick": "Lei Carolina Dieckmann",
  "ementa": "Dispõe sobre a tipificação criminal de delitos informáticos; altera o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 - Código Penal; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2012-11-30;12737",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 28,
    "text": "Crimes cibernéticos e provas digitais (Lei nº 12.737/2012, Lei nº 14.155/2021 e Marco Civil da Internet – Lei nº 12.965/2014)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 4 – Informática Forense",
    "item": 13,
    "text": "Governança de TI e Legislação aplicada: ITIL 4 (características gerais), contratações de TI (Lei nº 14.133/2021), Marco Civil da Internet (Lei nº 12.965/2014, responsabilidades de provedores e coleta de logs); Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018); Lei nº 12.737/2012 (crimes informáticos)."
   }
  ]
 },
 {
  "id": "lei141552021",
  "label": "Lei 14.155/2021",
  "nick": "Fraudes eletrônicas",
  "ementa": "Altera o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal), para tornar mais graves os crimes de violação de dispositivo informático, furto e estelionato cometidos de forma eletrônica ou pela internet; e o Decreto-Lei nº 3.689, de 3 de outubro de 1941 (Código de Processo Penal), para definir a competência em modalidades de estelionato.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2021-05-27;14155",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 28,
    "text": "Crimes cibernéticos e provas digitais (Lei nº 12.737/2012, Lei nº 14.155/2021 e Marco Civil da Internet – Lei nº 12.965/2014)."
   }
  ]
 },
 {
  "id": "lei129652014",
  "label": "Lei 12.965/2014",
  "nick": "Marco Civil da Internet",
  "ementa": "Estabelece princípios, garantias, direitos e deveres para o uso da Internet no Brasil.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2014-04-23;12965",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 28,
    "text": "Crimes cibernéticos e provas digitais (Lei nº 12.737/2012, Lei nº 14.155/2021 e Marco Civil da Internet – Lei nº 12.965/2014)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 4 – Informática Forense",
    "item": 13,
    "text": "Governança de TI e Legislação aplicada: ITIL 4 (características gerais), contratações de TI (Lei nº 14.133/2021), Marco Civil da Internet (Lei nº 12.965/2014, responsabilidades de provedores e coleta de logs); Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018); Lei nº 12.737/2012 (crimes informáticos)."
   }
  ]
 },
 {
  "id": "lei81371990",
  "label": "Lei 8.137/1990",
  "nick": "Crimes contra a ordem tributária",
  "ementa": "Define crimes contra a ordem tributária, econômica e contra as relações de consumo, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1990-12-27;8137",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 29,
    "text": "Crimes contra a ordem tributária, econômica e contra as relações de consumo (Lei nº 8.137/1990 e arts. 61 a 80 da Lei nº 8.078/1990)."
   }
  ]
 },
 {
  "id": "lei80781990",
  "label": "Lei 8.078/1990",
  "nick": "Código de Defesa do Consumidor",
  "ementa": "Dispõe sobre a proteção do consumidor e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1990-09-11;8078",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 29,
    "text": "Crimes contra a ordem tributária, econômica e contra as relações de consumo (Lei nº 8.137/1990 e arts. 61 a 80 da Lei nº 8.078/1990)."
   }
  ]
 },
 {
  "id": "lei81761991",
  "label": "Lei 8.176/1991",
  "nick": "Crimes contra a ordem econômica",
  "ementa": "Define crimes contra a ordem econômica e cria o Sistema de Estoques de   Combustíveis.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1991-02-08;8176",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 30,
    "text": "Crimes contra a ordem econômica e o sistema de estoques de combustíveis (Lei nº 8.176/1991)."
   }
  ]
 },
 {
  "id": "lei74921986",
  "label": "Lei 7.492/1986",
  "nick": "Crimes contra o sistema financeiro",
  "ementa": "Define os crimes contra o sistema financeiro nacional e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1986-06-16;7492",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 31,
    "text": "Crimes contra o Sistema Financeiro Nacional (Lei nº 7.492/1986)."
   }
  ]
 },
 {
  "id": "lei98071999",
  "label": "Lei 9.807/1999",
  "nick": "Proteção a vítimas e testemunhas",
  "ementa": "Estabelece normas para a organização e a manutenção de programas especiais de proteção a vítimas e a testemunhas ameaçadas, institui o Programa Federal de Assistência a Vítimas e a Testemunhas Ameaçadas e dispõe sobre a proteção de acusados ou condenados que tenham voluntariamente prestado efetiva colaboração à investigação policial e ao processo criminal.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1999-07-13;9807",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 32,
    "text": "Proteção a vítimas e testemunhas (Lei nº 9.807/1999)."
   }
  ]
 },
 {
  "id": "decretolei2011967",
  "label": "Decreto-Lei 201/1967",
  "nick": "Responsabilidade de prefeitos e vereadores",
  "ementa": "Dispõe sôbre a responsabilidade dos prefeitos e vereadores, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto.lei:1967-02-27;201",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 33,
    "text": "Crimes de responsabilidade de prefeitos e vereadores (Decreto-Lei nº 201/1967)."
   }
  ]
 },
 {
  "id": "lei60011973",
  "label": "Lei 6.001/1973",
  "nick": "Estatuto do Índio",
  "ementa": "Dispõe sobre o Estatuto do Índio.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1973-12-19;6001",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 34,
    "text": "Estatuto do Índio (Lei nº 6.001/1973): disposições penais."
   }
  ]
 },
 {
  "id": "lei89061994",
  "label": "Lei 8.906/1994",
  "nick": "Estatuto da Advocacia",
  "ementa": "Dispõe sobre o Estatuto da Advocacia e a Ordem dos Advogados do Brasil - OAB.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1994-07-04;8906",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 35,
    "text": "Estatuto da Advocacia (Lei nº 8.906/1994): prerrogativas do advogado na investigação criminal e crime de violação de prerrogativas (arts. 7º e 7º-B)."
   }
  ]
 },
 {
  "id": "lei72101984",
  "label": "Lei 7.210/1984",
  "nick": "Lei de Execução Penal",
  "ementa": "Institui a Lei de Execução Penal.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1984-07-11;7210",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 36,
    "text": "Lei de Execução Penal (Lei nº 7.210/1984): arts. 41-A, 41-B, 52 e 112."
   }
  ]
 },
 {
  "id": "códigopenal",
  "label": "Código Penal",
  "nick": "Decreto-Lei 2.848/1940",
  "ementa": "",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto.lei:1940-12-07;2848",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Legislação Penal e Processual Penal Especial",
    "item": 1,
    "text": "Lei de Introdução ao Código Penal (Decreto-Lei nº 3.914/1941)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 6,
    "text": "Crimes contra o respeito aos mortos (arts. 209 a 212 do Código Penal)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 7,
    "text": "Crimes contra a fé pública: falsidade documental e falsa identidade (arts. 296 a 311 do Código Penal)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 8,
    "text": "Crimes contra a administração pública, crimes praticados por funcionário público (arts. 312 a 327 do Código Penal); falso testemunho ou falsa perícia (art. 342) e fraude processual (art. 347)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 6,
    "text": "Crimes contra o respeito aos mortos (arts. 209 a 212 do Código Penal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 7,
    "text": "Crimes contra a fé pública: falsidade documental e falsa identidade (arts. 296 a 311 do Código Penal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 8,
    "text": "Crimes contra a administração pública, crimes praticados por funcionário público (arts. 312 a 327 do Código Penal); falso testemunho ou falsa perícia (art. 342) e fraude processual (art. 347)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 6,
    "text": "Crimes contra o respeito aos mortos (arts. 209 a 212 do Código Penal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 7,
    "text": "Crimes contra a fé pública: falsidade documental e falsa identidade (arts. 296 a 311 do Código Penal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 8,
    "text": "Crimes contra a administração pública, crimes praticados por funcionário público (arts. 312 a 327 do Código Penal); falso testemunho ou falsa perícia (art. 342) e fraude processual (art. 347)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 6,
    "text": "Crimes contra o respeito aos mortos (arts. 209 a 212 do Código Penal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 7,
    "text": "Crimes contra a fé pública: falsidade documental e falsa identidade (arts. 296 a 311 do Código Penal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 8,
    "text": "Crimes contra a administração pública, crimes praticados por funcionário público (arts. 312 a 327 do Código Penal); falso testemunho ou falsa perícia (art. 342) e fraude processual (art. 347)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 6,
    "text": "Crimes contra o respeito aos mortos (arts. 209 a 212 do Código Penal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 7,
    "text": "Crimes contra a fé pública: falsidade documental e falsa identidade (arts. 296 a 311 do Código Penal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 8,
    "text": "Crimes contra a administração pública, crimes praticados por funcionário público (arts. 312 a 327 do Código Penal); falso testemunho ou falsa perícia (art. 342) e fraude processual (art. 347)."
   }
  ]
 },
 {
  "id": "códigodeprocessopenal",
  "label": "Código de Processo Penal",
  "nick": "Decreto-Lei 3.689/1941",
  "ementa": "",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto.lei:1941-10-03;3689",
  "estadual": false,
  "area": "penal",
  "items": [
   {
    "cargo": "Delegado",
    "discipline": "Direito Processual Penal",
    "item": 1,
    "text": "Disposições preliminares do Código de Processo Penal; fontes, interpretação e analogia."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 11,
    "text": "Inquérito policial (arts. 4º a 23 do Código de Processo Penal)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 12,
    "text": "Prova: disposições gerais, exame de corpo de delito, cadeia de custódia e perícias em geral (arts. 155 a 184 do Código de Processo Penal)."
   },
   {
    "cargo": "Investigador",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 13,
    "text": "Peritos e intérpretes (arts. 275 a 281 do Código de Processo Penal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 11,
    "text": "Inquérito policial (arts. 4º a 23 do Código de Processo Penal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 12,
    "text": "Prova: disposições gerais, exame de corpo de delito, cadeia de custódia e perícias em geral (arts. 155 a 184 do Código de Processo Penal)."
   },
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 13,
    "text": "Peritos e intérpretes (arts. 275 a 281 do Código de Processo Penal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 11,
    "text": "Inquérito policial (arts. 4º a 23 do Código de Processo Penal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 12,
    "text": "Prova: disposições gerais, exame de corpo de delito, cadeia de custódia e perícias em geral (arts. 155 a 184 do Código de Processo Penal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 13,
    "text": "Peritos e intérpretes (arts. 275 a 281 do Código de Processo Penal)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Perícia em Locais de Incêndio",
    "item": 1,
    "text": "Noções de perícia em locais de incêndio (arts. 158 e 159 do Código de Processo Penal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 11,
    "text": "Inquérito policial (arts. 4º a 23 do Código de Processo Penal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 12,
    "text": "Prova: disposições gerais, exame de corpo de delito, cadeia de custódia e perícias em geral (arts. 155 a 184 do Código de Processo Penal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 13,
    "text": "Peritos e intérpretes (arts. 275 a 281 do Código de Processo Penal)."
   },
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Cadeia de Custódia",
    "item": 1,
    "text": "Cadeia de custódia (arts. 158-A a 158-F do Código de Processo Penal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 11,
    "text": "Inquérito policial (arts. 4º a 23 do Código de Processo Penal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 12,
    "text": "Prova: disposições gerais, exame de corpo de delito, cadeia de custódia e perícias em geral (arts. 155 a 184 do Código de Processo Penal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Noções de Direito Penal e Processual Penal",
    "item": 13,
    "text": "Peritos e intérpretes (arts. 275 a 281 do Código de Processo Penal)."
   }
  ]
 },
 {
  "id": "lei94541997",
  "label": "Lei 9.454/1997",
  "nick": "Registro de Identidade Civil",
  "ementa": "Institui o número único de Registro de Identidade Civil e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1997-04-07;9454",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Identificação",
    "item": 2,
    "text": "Lei nº 9.454/1997 (número único de registro de identidade civil)."
   }
  ]
 },
 {
  "id": "lei71161983",
  "label": "Lei 7.116/1983",
  "nick": "Carteira de Identidade",
  "ementa": "Assegura validade nacional às Carteiras de Identidade, regula sua expedição e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1983-08-29;7116",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Papiloscopista",
    "discipline": "Noções de Identificação",
    "item": 3,
    "text": "Lei nº 7.116/1983 (expedição e validade nacional das carteiras de identidade)."
   }
  ]
 },
 {
  "id": "lei120302009",
  "label": "Lei 12.030/2009",
  "nick": "Perícias oficiais",
  "ementa": "Dispõe sobre as perícias oficiais e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2009-09-17;12030",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Perícias Oficiais de Natureza Criminal",
    "item": 1,
    "text": "Lei nº 12.030/2009 (perícias oficiais de natureza criminal)."
   },
   {
    "cargo": "Médico-Legista",
    "discipline": "Medicina Legal",
    "item": 9,
    "text": "Legislação e ética: Lei nº 12.030/2009; Código de Ética Médica (Resolução CFM nº 2.217/2018), na parte de perícia médica; atendimento à vítima de violência sexual (Lei nº 12.845/2013 e Decreto nº 7.958/2013)."
   }
  ]
 },
 {
  "id": "lei126542012",
  "label": "Lei 12.654/2012",
  "nick": "Perfil genético",
  "ementa": "Altera as Leis nºs 12.037, de 1º de outubro de 2009, e 7.210, de 11 de julho de 1984 - Lei de Execução Penal, para prever a coleta de perfil genético como forma de identificação criminal, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2012-05-28;12654",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 2 – Ciências Biológicas",
    "item": 6,
    "text": "Bancos de Dados de Perfis Genéticos. 6.1 Bases de funcionamento dos Bancos de Perfis Genéticos – BPGs. 6.2 Histórico dos BPGs. 6.3 Rede Integrada de Bancos de Perfis Genéticos. 6.4 Legislação aplicada aos bancos de perfis genéticos: Lei nº 12.654/2012 e Decreto nº 7.950/2013."
   }
  ]
 },
 {
  "id": "decreto79502013",
  "label": "Decreto 7.950/2013",
  "nick": "Banco Nacional de Perfis Genéticos",
  "ementa": "INSTITUI O BANCO NACIONAL DE PERFIS GENETICOS E A REDE INTEGRADA DE BANCOS DE PERFIS  GENETICOS.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto:2013-03-12;7950",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 2 – Ciências Biológicas",
    "item": 6,
    "text": "Bancos de Dados de Perfis Genéticos. 6.1 Bases de funcionamento dos Bancos de Perfis Genéticos – BPGs. 6.2 Histórico dos BPGs. 6.3 Rede Integrada de Bancos de Perfis Genéticos. 6.4 Legislação aplicada aos bancos de perfis genéticos: Lei nº 12.654/2012 e Decreto nº 7.950/2013."
   }
  ]
 },
 {
  "id": "lei63601976",
  "label": "Lei 6.360/1976",
  "nick": "Vigilância sanitária de medicamentos",
  "ementa": "Dispõe sobre a vigilância sanitária a que ficam sujeitos os medicamentos, as drogas, os insumos farmacêuticos e correlatos, cosméticos, saneantes e outros produtos, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1976-09-23;6360",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 6 – Química",
    "item": 13,
    "text": "Legislação sanitária. 13.1 Lei nº 6.360/1976. 13.2 Portaria SVS/MS nº 344/1998 e atualizações. 13.3 RDC Anvisa nº 1.024/2026."
   }
  ]
 },
 {
  "id": "lei85011992",
  "label": "Lei 8.501/1992",
  "nick": "Cadáver não reclamado",
  "ementa": "Dispõe sobre a utilização de cadáver não reclamado, para fins de estudos   ou pesquisas científicas e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1992-11-30;8501",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Auxiliar de Necropsia",
    "discipline": "Destinação de Cadáver Não Reclamado",
    "item": 1,
    "text": "Lei nº 8.501/1992, que trata da destinação de cadáver não reclamado."
   }
  ]
 },
 {
  "id": "lei128452013",
  "label": "Lei 12.845/2013",
  "nick": "Atendimento a vítimas de violência sexual",
  "ementa": "Dispõe sobre o atendimento obrigatório e integral de pessoas em situação de violência sexual.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2013-08-01;12845",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Médico-Legista",
    "discipline": "Medicina Legal",
    "item": 9,
    "text": "Legislação e ética: Lei nº 12.030/2009; Código de Ética Médica (Resolução CFM nº 2.217/2018), na parte de perícia médica; atendimento à vítima de violência sexual (Lei nº 12.845/2013 e Decreto nº 7.958/2013)."
   }
  ]
 },
 {
  "id": "decreto79582013",
  "label": "Decreto 7.958/2013",
  "nick": "Atendimento a vítimas de violência sexual (SUS)",
  "ementa": "ESTABELECE DIRETRIZES PARA O ATENDIMENTO AS VITIMAS DE VIOLENCIA SEXUAL PELOS PROFISSIONAIS DE SEGURANÇA PUBLICA E DA REDE DE ATENDIMENTO DO SISTEMA UNICO DE SAUDE.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto:2013-03-13;7958",
  "estadual": false,
  "area": "pericia",
  "items": [
   {
    "cargo": "Médico-Legista",
    "discipline": "Medicina Legal",
    "item": 9,
    "text": "Legislação e ética: Lei nº 12.030/2009; Código de Ética Médica (Resolução CFM nº 2.217/2018), na parte de perícia médica; atendimento à vítima de violência sexual (Lei nº 12.845/2013 e Decreto nº 7.958/2013)."
   }
  ]
 },
 {
  "id": "lei102572001",
  "label": "Lei 10.257/2001",
  "nick": "Estatuto da Cidade",
  "ementa": "Regulamenta os arts. 182 e 183 da Constituição Federal, estabelece diretrizes gerais da política urbana e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2001-07-10;10257",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 2,
    "text": "Meio Ambiente Urbano e Saneamento. 2.1 Urbanização: plano diretor e Estatuto da Cidade (Lei nº 10.257/2001); zoneamento ambiental e zoneamento ecológico- econômico; noções de saúde pública e epidemiologia; Lei nº 6.766/1979 (parcelamento do solo urbano) e suas alterações. 2.2 Saneamento: sistemas urbanos de saneamento; tratamento de água para abastecimento; tratamento de efluentes para descarte e/ou reuso; tratamento de águas residuárias urbanas e efluentes industriais; Lei nº 11.445/2007 (saneamento básico), com as alterações da Lei nº 14.026/2020; gerenciamento de resíduos sólidos. 2.3 Hidrologia: bacias hidrográficas e limnologia; ciclo hidrológico e balanço hídrico; gestão e usos de recursos hídricos; impactos do uso da terra em bacias hidrográficas; drenagem urbana; potência hidráulica; medição de vazão, pressão e nível da água; modelagem hidrológica; hidrometria."
   }
  ]
 },
 {
  "id": "lei67661979",
  "label": "Lei 6.766/1979",
  "nick": "Parcelamento do solo urbano",
  "ementa": "Dispõe sobre o parcelamento do solo urbano e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1979-12-19;6766",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 2,
    "text": "Meio Ambiente Urbano e Saneamento. 2.1 Urbanização: plano diretor e Estatuto da Cidade (Lei nº 10.257/2001); zoneamento ambiental e zoneamento ecológico- econômico; noções de saúde pública e epidemiologia; Lei nº 6.766/1979 (parcelamento do solo urbano) e suas alterações. 2.2 Saneamento: sistemas urbanos de saneamento; tratamento de água para abastecimento; tratamento de efluentes para descarte e/ou reuso; tratamento de águas residuárias urbanas e efluentes industriais; Lei nº 11.445/2007 (saneamento básico), com as alterações da Lei nº 14.026/2020; gerenciamento de resíduos sólidos. 2.3 Hidrologia: bacias hidrográficas e limnologia; ciclo hidrológico e balanço hídrico; gestão e usos de recursos hídricos; impactos do uso da terra em bacias hidrográficas; drenagem urbana; potência hidráulica; medição de vazão, pressão e nível da água; modelagem hidrológica; hidrometria."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "lei114452007",
  "label": "Lei 11.445/2007",
  "nick": "Saneamento básico",
  "ementa": "Estabelece as diretrizes nacionais para o saneamento básico; cria o Comitê Interministerial de Saneamento Básico; altera as Leis n os 6.766, de 19 de dezembro de 1979, 8.666, de 21 de junho de 1993, e 8.987, de 13 de fevereiro de 1995; e revoga a Lei nº 6.528, de 11 de maio de 1978.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2007-01-05;11445",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 2,
    "text": "Meio Ambiente Urbano e Saneamento. 2.1 Urbanização: plano diretor e Estatuto da Cidade (Lei nº 10.257/2001); zoneamento ambiental e zoneamento ecológico- econômico; noções de saúde pública e epidemiologia; Lei nº 6.766/1979 (parcelamento do solo urbano) e suas alterações. 2.2 Saneamento: sistemas urbanos de saneamento; tratamento de água para abastecimento; tratamento de efluentes para descarte e/ou reuso; tratamento de águas residuárias urbanas e efluentes industriais; Lei nº 11.445/2007 (saneamento básico), com as alterações da Lei nº 14.026/2020; gerenciamento de resíduos sólidos. 2.3 Hidrologia: bacias hidrográficas e limnologia; ciclo hidrológico e balanço hídrico; gestão e usos de recursos hídricos; impactos do uso da terra em bacias hidrográficas; drenagem urbana; potência hidráulica; medição de vazão, pressão e nível da água; modelagem hidrológica; hidrometria."
   }
  ]
 },
 {
  "id": "lei140262020",
  "label": "Lei 14.026/2020",
  "nick": "Novo marco do saneamento",
  "ementa": "Atualiza o marco legal do saneamento básico e altera a Lei nº 9.984, de 17 de julho de 2000, para atribuir à Agência Nacional de Águas e Saneamento Básico (ANA) competência para editar normas de referência sobre o serviço de saneamento, a Lei nº 10.768, de 19 de novembro de 2003, para alterar o nome e as atribuições do cargo de Especialista em Recursos Hídricos, a Lei nº 11.107, de 6 de abril de 2005, para vedar a prestação por contrato de programa dos serviços públicos de que trata o art. 175 da Constituição Federal, a Lei nº 11.445, de 5 de janeiro de 2007, para aprimorar as condições estruturais do saneamento básico no País, a Lei nº 12.305, de 2 de agosto de 2010, para tratar dos prazos para a disposição final ambientalmente adequada dos rejeitos, a Lei nº 13.089, de 12 de janeiro de 2015 (Estatuto da Metrópole), para estender seu âmbito de aplicação às microrregiões, e a Lei nº 13.529, de 4 de dezembro de 2017, para autorizar a União a participar de fundo com a finalidade exclusiva de financiar serviços técnicos especializados.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2020-07-15;14026",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 2,
    "text": "Meio Ambiente Urbano e Saneamento. 2.1 Urbanização: plano diretor e Estatuto da Cidade (Lei nº 10.257/2001); zoneamento ambiental e zoneamento ecológico- econômico; noções de saúde pública e epidemiologia; Lei nº 6.766/1979 (parcelamento do solo urbano) e suas alterações. 2.2 Saneamento: sistemas urbanos de saneamento; tratamento de água para abastecimento; tratamento de efluentes para descarte e/ou reuso; tratamento de águas residuárias urbanas e efluentes industriais; Lei nº 11.445/2007 (saneamento básico), com as alterações da Lei nº 14.026/2020; gerenciamento de resíduos sólidos. 2.3 Hidrologia: bacias hidrográficas e limnologia; ciclo hidrológico e balanço hídrico; gestão e usos de recursos hídricos; impactos do uso da terra em bacias hidrográficas; drenagem urbana; potência hidráulica; medição de vazão, pressão e nível da água; modelagem hidrológica; hidrometria."
   }
  ]
 },
 {
  "id": "lei94331997",
  "label": "Lei 9.433/1997",
  "nick": "Política Nacional de Recursos Hídricos",
  "ementa": "Institui a Política Nacional de Recursos Hídricos, cria o Sistema Nacional de Gerenciamento de Recursos Hídricos, regulamenta o inciso XIX do art. 21 da Constituição Federal e altera o art. 1º da Lei nº 8.001, de 13 de março de 1990, que modificou a Lei nº 7.990, de 28 de dezembro de 1989.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1997-01-08;9433",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 3,
    "text": "Poluição, Contaminação e Qualidade Ambiental. 3.1 Poluição hídrica: conceitos e parâmetros de qualidade da água; Lei nº 9.433/1997 (política de recursos hídricos) e alterações; Resoluções CONAMA nº 274/2000, nº 357/2005 e nº 430/2011; controle e monitoramento de corpos hídricos; avaliação de poluição hídrica; impactos ambientais do saneamento; bioindicadores e ecotoxicologia; uso e manejo de herbicidas, fungicidas, nematicidas e bactericidas; amostragem, coleta e preservação de água; autodepuração em cursos d’água. 3.2 Poluição do solo: conceitos básicos; Lei nº 12.305/2010 (política nacional de resíduos sólidos) e alterações; Resoluções CONAMA nº 404/2008 e nº 420/2009; controle e monitoramento da qualidade de solos; avaliação da poluição em ambientes terrestres; técnicas de análise e remediação; conservação do solo; formas de prevenção e combate à erosão e lixiviação; permeabilidade e percolação; estabilidade de taludes e obras de contenção. 3.3 Poluição atmosférica: fundamentos e conceitos; Lei nº 14.850/2024 (política nacional de qualidade do ar); Resolução CONAMA nº 436 de 2011; controle e monitoramento da qualidade do ar."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "lei123052010",
  "label": "Lei 12.305/2010",
  "nick": "Política Nacional de Resíduos Sólidos",
  "ementa": "Institui a Política Nacional de Resíduos Sólidos; altera a Lei nº 9.605, de 12 de fevereiro de 1998; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2010-08-02;12305",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 3,
    "text": "Poluição, Contaminação e Qualidade Ambiental. 3.1 Poluição hídrica: conceitos e parâmetros de qualidade da água; Lei nº 9.433/1997 (política de recursos hídricos) e alterações; Resoluções CONAMA nº 274/2000, nº 357/2005 e nº 430/2011; controle e monitoramento de corpos hídricos; avaliação de poluição hídrica; impactos ambientais do saneamento; bioindicadores e ecotoxicologia; uso e manejo de herbicidas, fungicidas, nematicidas e bactericidas; amostragem, coleta e preservação de água; autodepuração em cursos d’água. 3.2 Poluição do solo: conceitos básicos; Lei nº 12.305/2010 (política nacional de resíduos sólidos) e alterações; Resoluções CONAMA nº 404/2008 e nº 420/2009; controle e monitoramento da qualidade de solos; avaliação da poluição em ambientes terrestres; técnicas de análise e remediação; conservação do solo; formas de prevenção e combate à erosão e lixiviação; permeabilidade e percolação; estabilidade de taludes e obras de contenção. 3.3 Poluição atmosférica: fundamentos e conceitos; Lei nº 14.850/2024 (política nacional de qualidade do ar); Resolução CONAMA nº 436 de 2011; controle e monitoramento da qualidade do ar."
   }
  ]
 },
 {
  "id": "lei148502024",
  "label": "Lei 14.850/2024",
  "nick": "Política Nacional de Qualidade do Ar",
  "ementa": "Institui a Política Nacional de Qualidade do Ar.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2024-05-02;14850",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 3,
    "text": "Poluição, Contaminação e Qualidade Ambiental. 3.1 Poluição hídrica: conceitos e parâmetros de qualidade da água; Lei nº 9.433/1997 (política de recursos hídricos) e alterações; Resoluções CONAMA nº 274/2000, nº 357/2005 e nº 430/2011; controle e monitoramento de corpos hídricos; avaliação de poluição hídrica; impactos ambientais do saneamento; bioindicadores e ecotoxicologia; uso e manejo de herbicidas, fungicidas, nematicidas e bactericidas; amostragem, coleta e preservação de água; autodepuração em cursos d’água. 3.2 Poluição do solo: conceitos básicos; Lei nº 12.305/2010 (política nacional de resíduos sólidos) e alterações; Resoluções CONAMA nº 404/2008 e nº 420/2009; controle e monitoramento da qualidade de solos; avaliação da poluição em ambientes terrestres; técnicas de análise e remediação; conservação do solo; formas de prevenção e combate à erosão e lixiviação; permeabilidade e percolação; estabilidade de taludes e obras de contenção. 3.3 Poluição atmosférica: fundamentos e conceitos; Lei nº 14.850/2024 (política nacional de qualidade do ar); Resolução CONAMA nº 436 de 2011; controle e monitoramento da qualidade do ar."
   }
  ]
 },
 {
  "id": "lei126512012",
  "label": "Lei 12.651/2012",
  "nick": "Código Florestal",
  "ementa": "Dispõe sobre a proteção da vegetação nativa; altera as Leis nºs 6.938, de 31 de agosto de 1981, 9.393, de 19 de dezembro de 1996, e 11.428, de 22 de dezembro de 2006; revoga as Leis nºs 4.771, de 15 de setembro de 1965, e 7.754, de 14 de abril de 1989, e a Medida Provisória nº 2.166- 67, de 24 de agosto de 2001; e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2012-05-25;12651",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 1 – Ambiental",
    "item": 7,
    "text": "Perícia ambiental: perícia em crimes contra a fauna e a flora; desmatamento e queimadas. 7.1 Lei de Crimes Ambientais (Lei nº 9.605/1998) e Código Florestal (Lei nº 12.651/2012)."
   },
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "lei69381981",
  "label": "Lei 6.938/1981",
  "nick": "Política Nacional do Meio Ambiente",
  "ementa": "Dispõe sobre a Política Nacional do Meio Ambiente, seus fins e mecanismos de formulação e aplicação, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:1981-08-31;6938",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "lei99852000",
  "label": "Lei 9.985/2000",
  "nick": "Sistema Nacional de Unidades de Conservação",
  "ementa": "Regulamenta o art. 225, § 1º, incisos I, II, III, e VII da Constituição Federal, institui o Sistema Nacional de Unidades de Conservação da Natureza e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2000-07-18;9985",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "lei111052005",
  "label": "Lei 11.105/2005",
  "nick": "Lei de Biossegurança",
  "ementa": "Regulamenta os incisos II, IV e V do § 1º do art. 225 da Constituição Federal, estabelece normas de segurança e mecanismos de fiscalização de atividades que envolvam organismos geneticamente modificados - OGM e seus derivados, cria o Conselho Nacional de Biossegurança - CNBS, reestrutura a Comissão Técnica Nacional de Biossegurança - CTNBio, dispõe sobre a Política Nacional de Biossegurança - PNB, revoga a Lei nº 8.974, de 5 de janeiro de 1995, e a Medida Provisória nº 2.191-9, de 23 de agosto de 2001, e os arts. 5º, 6º, 7º, 8º, 9º, 10 e 16 da Lei nº 10.814, de 15 de dezembro de 2003, e dá outras providências.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2005-03-24;11105",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "decreto65142008",
  "label": "Decreto 6.514/2008",
  "nick": "Infrações administrativas ambientais",
  "ementa": "DISPÕE SOBRE AS INFRAÇÕES E SANÇÕES ADMINISTRATIVAS AO MEIO AMBIENTE, ESTABELECE O PROCESSO ADMINISTRATIVO FEDERAL PARA APURAÇÃO DESTAS INFRAÇÕES, E DA OUTRAS PROVIDENCIAS.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:decreto:2008-07-22;6514",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 17,
    "text": "Análises ambientais. 17.1 Meio ambiente. 17.2 Conceito e definição de meio abiótico, biota, fauna, flora, comunidade, ecossistema, sucessão ecológica, contaminação, poluição, dano ambiental, recuperação ambiental, reabilitação ambiental, restauração ecológica, espécies nativas, espécies não nativas, espécies exóticas. 17.3 Sensoriamento remoto e geoprocessamento. 17.4 Avaliação de impacto ambiental. 17.5 Valoração de danos ambientais. 17.6 Políticas ambientais. 17.7 Legislação: Constituição Federal (Capítulo VI – Do meio ambiente); Lei nº 6.766/1979; Lei nº 6.938/1981; Lei nº 9.433/1997; Lei nº 9.605/1998 (sanções penais e administrativas derivadas de condutas e atividades lesivas ao meio ambiente); Lei nº 9.985/2000; Lei nº 11.105/2005; Lei nº 12.651/2012; Decreto nº 6.514/2008 e alterações; Resolução CONAMA nº 01/1986 e alterações; Resolução CONAMA nº 237/1997; Portarias do MMA sobre espécies ameaçadas; Instrução Normativa IBAMA nº 21/2014. 17.8 Requisitos técnicos da norma ABNT NBR ISO/IEC 17025:2017. 17.9 Técnicas de coleta de espécies animais, vegetais e poluentes. 17.10 Medições de parâmetros ambientais com aparelhos portáteis (oxímetro, condutivímetro, turbidímetro, pHmetro, clinômetro, GPS, decibilímetro)."
   }
  ]
 },
 {
  "id": "lei140642020",
  "label": "Lei 14.064/2020",
  "nick": "Lei Sansão (maus-tratos a cães e gatos)",
  "ementa": "Altera a Lei nº 9.605, de 12 de fevereiro de 1998, para aumentar as penas cominadas ao crime de maus-tratos aos animais quando se tratar de cão ou gato.",
  "url": "https://normas.leg.br/?urn=urn:lex:br:federal:lei:2020-09-29;14064",
  "estadual": false,
  "area": "ambiental",
  "items": [
   {
    "cargo": "Perito Criminal",
    "discipline": "Área 5 – Medicina Veterinária",
    "item": 18,
    "text": "Perícia em crimes contra animais: maus-tratos e zoonoses; art. 32 da Lei nº 9.605/1998, com as alterações da Lei nº 14.064/2020 (maus-tratos a cães e gatos)."
   }
  ]
 }
];

export const PCAC_EDITAL_AREAS = [
  { id: "institucional", label: "Legislação Institucional" },
  { id: "constitucional", label: "Constitucional" },
  { id: "administrativo", label: "Administrativo" },
  { id: "penal", label: "Penal, processo penal e leis especiais" },
  { id: "pericia", label: "Perícia, identificação e medicina legal" },
  { id: "ambiental", label: "Ambiental e urbanístico" },
] as const;

export const PCAC_CARGOS = ["Investigador", "Delegado", "Papiloscopista", "Perito Criminal", "Médico-Legista", "Auxiliar de Necropsia"] as const;
