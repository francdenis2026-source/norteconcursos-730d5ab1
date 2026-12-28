import type { VisualCard } from "./visualCards";
import { ARQ_FUNDAMENTOS_COMPLEMENTOS } from "./arquivologiaFundamentos.ts";
import { ARQ_CICLO_COMPLEMENTOS } from "./arquivologiaCiclo.ts";
import { ARQ_GESTAO_COMPLEMENTOS } from "./arquivologiaGestao.ts";
import { ARQ_PRESERVACAO_COMPLEMENTOS } from "./arquivologiaPreservacao.ts";

/** Conteúdo original PC-AC, alinhado aos seis blocos do edital. */
export const ARQUIVOLOGIA_CARDS: VisualCard[] = [
  { id: "nc-arq-sigad-ilustrado", kind: "resumo", title: "Pôster ilustrado: SIGAD", area: "arquivologia", topic: "arq_dig", order: 0, generatedWith: "gpt", image: "/media/visuais/arquivologia/nc-arq-sigad-ilustrado.webp", alt: "Captura, classificação, tramitação, avaliação e destinação ilustradas.", caption: "Gestão informatizada de documentos digitais e convencionais." },
  { id: "nc-arq-sigad-mapa", kind: "esquema", title: "Mapa visual: operações do SIGAD", area: "arquivologia", topic: "arq_dig", order: 0, generatedWith: "gpt", image: "/media/visuais/arquivologia/nc-arq-sigad-mapa.svg", alt: "Operações do SIGAD com exemplos." },
  { id: "nc-arq-sigad-postit", kind: "postit", title: "Post-it: SIGAD e suas funções", area: "arquivologia", topic: "arq_dig", order: 0, generatedWith: "gpt", image: "/media/visuais/arquivologia/nc-arq-sigad-postit.svg", alt: "Justificativa da alternativa E e erros das demais." },

  ...([
  {
    "id": "nc-arq-funcoes-rousseau-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: funções arquivísticas",
    "image": "/media/visuais/arquivologia/nc-arq-funcoes-rousseau-mapa.webp",
    "alt": "Produção, aquisição, classificação, avaliação, conservação, descrição e difusão.",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Funções arquivísticas",
    "caption": "Produção, aquisição, classificação, avaliação, conservação, descrição e difusão.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 0
  },
  {
    "id": "nc-arq-descricao-permanente-postit-gpt",
    "kind": "postit",
    "title": "Post-it: descrição nos arquivos permanentes",
    "image": "/media/visuais/arquivologia/nc-arq-descricao-permanente-postit.webp",
    "alt": "Descrição identifica e contextualiza documentos e facilita a pesquisa. Gabarito D.",
    "area": "arquivologia",
    "topic": "arq_desc",
    "sub": "Funções arquivísticas",
    "caption": "Descrição identifica e contextualiza documentos e facilita a pesquisa. Gabarito D.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 0
  }
] as VisualCard[]),
  ...([
  {
    "id": "nc-arq-reversibilidade-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: reversibilidade",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Princípios arquivísticos",
    "image": "/media/visuais/arquivologia/nc-arq-reversibilidade-mapa.webp",
    "alt": "Reversibilidade permite desfazer uma intervenção quando viável; ordem original preserva a organização do produtor.",
    "caption": "Diferencie desfazer um tratamento de preservar a ordem original.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-reversibilidade-postit-gpt",
    "kind": "postit",
    "title": "Post-it: reversibilidade",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Princípios arquivísticos",
    "image": "/media/visuais/arquivologia/nc-arq-reversibilidade-postit.webp",
    "alt": "Reversibilidade permite desfazer uma intervenção quando viável; ordem original preserva a organização do produtor.",
    "caption": "Diferencie desfazer um tratamento de preservar a ordem original.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  }
] as VisualCard[]),
  ...([
  {
    "id": "nc-arq-ordem-original-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: ordem original",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Princípios arquivísticos",
    "image": "/media/visuais/arquivologia/nc-arq-ordem-original-mapa.webp",
    "alt": "Preservar a organização dada pelo produtor e os vínculos entre documentos; a posição física anterior não basta.",
    "caption": "Pedido, parecer e decisão mantêm o contexto do processo.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-ordem-original-postit-gpt",
    "kind": "postit",
    "title": "Post-it: ordem original",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Princípios arquivísticos",
    "image": "/media/visuais/arquivologia/nc-arq-ordem-original-postit.webp",
    "alt": "Preservar a organização dada pelo produtor e os vínculos entre documentos; a posição física anterior não basta.",
    "caption": "Pedido, parecer e decisão mantêm o contexto do processo.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  }
] as VisualCard[]),
  {
  "id": "nc-arq-caracteristicas-questao-postit-gpt",
  "kind": "postit",
  "title": "Post-it: identificar características arquivísticas",
  "area": "arquivologia",
  "topic": "arq_conc",
  "sub": "Conceitos fundamentais",
  "image": "/media/visuais/arquivologia/nc-arq-caracteristicas-questao-postit.webp",
  "alt": "Resposta E: organicidade, unicidade, naturalidade, autenticidade e imparcialidade.",
  "caption": "Identifique os cinco atributos e descarte características de outros tipos de acervo.",
  "signedImage": true,
  "generatedWith": "gpt",
  "order": 3
},
  ...([
  {
    "id": "nc-arq-caracteristicas-ilustrado-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: características dos documentos de arquivo",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-caracteristicas-ilustrado-mapa.webp",
    "alt": "Organicidade: relações documentais. Unicidade: posição singular. Naturalidade: acumulação. Imparcialidade: registro da atividade. Autenticidade: identidade e integridade.",
    "caption": "Revise os cinco conceitos com exemplos e pegadinhas.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-caracteristicas-ilustrado-postit-gpt",
    "kind": "postit",
    "title": "Post-its: características dos documentos de arquivo",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-caracteristicas-ilustrado-postit.webp",
    "alt": "Organicidade: relações documentais. Unicidade: posição singular. Naturalidade: acumulação. Imparcialidade: registro da atividade. Autenticidade: identidade e integridade.",
    "caption": "Revise os cinco conceitos com exemplos e pegadinhas.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  }
] as VisualCard[]),
  ...([
  {
    "id": "nc-arq-caracteres-externos-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: caracteres externos",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-caracteres-externos-mapa.webp",
    "alt": "Gênero, suporte, formato e forma descrevem o documento.",
    "caption": "Gênero, suporte, formato e forma descrevem o documento.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-caracteres-externos-postit-gpt",
    "kind": "postit",
    "title": "Post-it: caracteres externos",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-caracteres-externos-postit.webp",
    "alt": "Gênero, suporte, formato e forma descrevem o documento.",
    "caption": "Gênero, suporte, formato e forma descrevem o documento.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  },
  {
    "id": "nc-arq-fundo-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: fundo de arquivo",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-fundo-mapa.webp",
    "alt": "Fundo reúne documentos de mesma proveniência. Material, conceitual e virtual.",
    "caption": "Fundo reúne documentos de mesma proveniência. Material, conceitual e virtual.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-fundo-postit-gpt",
    "kind": "postit",
    "title": "Post-it: fundo de arquivo",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-fundo-postit.webp",
    "alt": "Fundo reúne documentos de mesma proveniência. Material, conceitual e virtual.",
    "caption": "Fundo reúne documentos de mesma proveniência. Material, conceitual e virtual.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  }
] as VisualCard[]),
  ...[
  {
    "id": "nc-arq-especie-tipo-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: espécie e tipo documental",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-especie-tipo-mapa.webp",
    "alt": "Espécie: requerimento, ofício e portaria. Tipo: requerimento de aposentadoria, ofício de solicitação e portaria de nomeação.",
    "caption": "Espécie é a configuração; tipo relaciona a espécie à atividade.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-especie-tipo-postit-gpt",
    "kind": "postit",
    "title": "Post-it: espécie × tipo documental",
    "area": "arquivologia",
    "topic": "arq_conc",
    "sub": "Conceitos fundamentais",
    "image": "/media/visuais/arquivologia/nc-arq-especie-tipo-postit.webp",
    "alt": "Requerimento é espécie; requerimento de aposentadoria é tipo documental.",
    "caption": "Pegadinha CEBRASPE: requerimento de aposentadoria é tipo documental.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  }
] as VisualCard[],
  ...[
  {
    "id": "nc-arq-geografico-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: método geográfico",
    "area": "arquivologia",
    "topic": "arq_gest",
    "sub": "3.4 — Métodos de arquivamento",
    "image": "/media/visuais/arquivologia/nc-arq-metodo-geografico-mapa.webp",
    "alt": "Estado primeiro: capital antes das demais cidades alfabetizadas. Cidade primeiro: ordem alfabética sem prioridade para capitais. Servidores da mesma cidade: sobrenome.",
    "caption": "Bahia — Salvador, Feira de Santana, Tanhaçu.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 1
  },
  {
    "id": "nc-arq-geografico-postit-gpt",
    "kind": "postit",
    "title": "Post-it: capital ou ordem alfabética?",
    "area": "arquivologia",
    "topic": "arq_gest",
    "sub": "3.4 — Métodos de arquivamento",
    "image": "/media/visuais/arquivologia/nc-arq-metodo-geografico-postit.webp",
    "alt": "Estado primeiro: capital na frente. Cidade primeiro: cidades alfabetadas sem destaque à capital.",
    "caption": "Macete: estado manda na capital; cidade manda no alfabeto.",
    "signedImage": true,
    "generatedWith": "gpt",
    "order": 2
  }
] as VisualCard[],
  {"id":"nc-arq-niveis-rhoads-gpt","kind":"resumo","title":"Quatro níveis de gestão documental — Rhoads / Unesco","area":"arquivologia","topic":"arq_gest","sub":"3 — Gestão de documentos","image":"/media/visuais/arquivologia/nc-arq-niveis-gestao-rhoads.webp","signedImage":true,"generatedWith":"gpt","alt":"Nível mínimo: retenção, eliminação e recolhimento. Mínimo ampliado: acrescenta centros intermediários. Intermediário: acrescenta formulários, correspondência e sistemas de arquivo. Máximo: acrescenta diretrizes, telecomunicações e automação.","caption":"FGV: a expressão “ao menos” com retenção, eliminação e recolhimento indica o nível mínimo.","order":3},
  ...[
  {
    "id": "nc-arq-classificacao-mapa-gpt",
    "kind": "esquema",
    "title": "Mapa mental: classificação estrutural, funcional e por assunto",
    "area": "arquivologia",
    "topic": "arq_gest",
    "sub": "3.3 — Classificação documental",
    "image": "/media/visuais/arquivologia/nc-arq-classificacao-mapa.webp",
    "signedImage": true,
    "generatedWith": "gpt",
    "alt": "Três critérios de classificação: estrutural identifica unidades, funcional identifica funções e atividades, por assunto identifica temas.",
    "caption": "Setor → estrutural; fazer → funcional; tema → assunto.",
    "order": 1
  },
  {
    "id": "nc-arq-classificacao-postit-gpt",
    "kind": "postit",
    "title": "Post-it: setor, atividade ou assunto?",
    "area": "arquivologia",
    "topic": "arq_gest",
    "sub": "3.3 — Classificação documental",
    "image": "/media/visuais/arquivologia/nc-arq-classificacao-postit.webp",
    "signedImage": true,
    "generatedWith": "gpt",
    "alt": "Estrutural: setor produtor, como RH. Funcional: atividade, como concessão de férias. Por assunto: tema, como férias.",
    "caption": "Pegadinha CEBRASPE: funções e atividades indicam classificação funcional.",
    "order": 2
  }
] as VisualCard[],
  {
    "id": "nc-arq-pcac-conc-mapa",
    "kind": "esquema",
    "title": "Mapa mental: Princípios e atributos arquivísticos",
    "area": "arquivologia",
    "topic": "arq_conc",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-conc-mapa.svg",
    "alt": "Seis ramos: proveniência, ordem original, organicidade, unicidade, indivisibilidade e cumulatividade, cada qual com definição e exemplo.",
    "caption": "Origem, arranjo e relações são conceitos distintos: preserve o contexto arquivístico.",
    "order": 1,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-conc-caderno",
    "kind": "caderno",
    "title": "Caderno de estudo: Fundamentos de Arquivologia",
    "area": "arquivologia",
    "topic": "arq_conc",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-conc-caderno.svg",
    "alt": "Proveniência: Não misture documentos de produtores diferentes.; Organicidade: As relações documentam funções e atividades do produtor.; Espécie e gênero: Espécie: ofício, ata. Gênero: textual, sonoro, iconográfico.; Suporte e natureza: Suporte: papel ou meio digital. Natureza: observe o critério do enunciado.",
    "caption": "Tipo documental = espécie + atividade. Ex.: relatório de inspeção.",
    "order": 3,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-conc-ficha",
    "kind": "ficha",
    "title": "Ficha de memorização: Fundamentos de Arquivologia",
    "area": "arquivologia",
    "topic": "arq_conc",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-conc-ficha.svg",
    "alt": "Um relatório de inspeção é o gênero textual? Relatório de inspeção é o tipo; relatório é a espécie; textual é o gênero.",
    "caption": "Tipo documental = espécie + atividade. Ex.: relatório de inspeção.",
    "order": 5,
    "generatedWith": "gpt"
  },
  ...ARQ_FUNDAMENTOS_COMPLEMENTOS,
  {
    "id": "nc-arq-pcac-ciclo-caderno",
    "kind": "caderno",
    "title": "Caderno de estudo: As três idades do arquivo",
    "area": "arquivologia",
    "topic": "arq_ciclo",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-ciclo-caderno.svg",
    "alt": "Corrente: Uso frequente ou necessário à atividade em andamento.; Intermediário: Uso menos frequente; aguarda cumprimento dos prazos.; Permanente: Guarda definitiva por valor secundário reconhecido.; Destinação: Transferência ao intermediário; recolhimento ao permanente; eliminação autorizada.",
    "caption": "Idade não é data de criação. O uso, a avaliação e a destinação definem o ciclo.",
    "order": 3,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-ciclo-ficha",
    "kind": "ficha",
    "title": "Ficha de memorização: As três idades do arquivo",
    "area": "arquivologia",
    "topic": "arq_ciclo",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-ciclo-ficha.svg",
    "alt": "Todo documento antigo é permanente? Não. A guarda permanente depende da avaliação; a antiguidade isolada não define a idade.",
    "caption": "Idade não é data de criação. O uso, a avaliação e a destinação definem o ciclo.",
    "order": 5,
    "generatedWith": "gpt"
  },
  ...ARQ_CICLO_COMPLEMENTOS,
  {
    "id": "nc-arq-pcac-gest-caderno",
    "kind": "caderno",
    "title": "Caderno de estudo: Da produção à destinação",
    "area": "arquivologia",
    "topic": "arq_gest",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-gest-caderno.svg",
    "alt": "Produção e protocolo: Receber, registrar, classificar, distribuir e controlar a tramitação.; Classificação: Plano de classes vinculado às funções e atividades.; Ordenação e guarda: Escolher método alfabético, numérico, geográfico ou por assunto, conforme o acervo.; Avaliação e prazos: Tabela de temporalidade orienta guarda e destinação; siga o procedimento autorizado.",
    "caption": "Plano de classificação organiza; tabela de temporalidade define guarda e destinação.",
    "order": 3,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-gest-ficha",
    "kind": "ficha",
    "title": "Ficha de memorização: Da produção à destinação",
    "area": "arquivologia",
    "topic": "arq_gest",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-gest-ficha.svg",
    "alt": "Ordenação alfabética substitui a classificação? Não. Ordenação define sequência; classificação vincula os documentos ao contexto.",
    "caption": "Plano de classificação organiza; tabela de temporalidade define guarda e destinação.",
    "order": 5,
    "generatedWith": "gpt"
  },
  ...ARQ_GESTAO_COMPLEMENTOS,
  {
    "id": "nc-arq-pcac-pres-caderno",
    "kind": "caderno",
    "title": "Caderno de estudo: Preservação e conservação",
    "area": "arquivologia",
    "topic": "arq_pres",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-pres-caderno.svg",
    "alt": "Riscos físicos: Luz, calor, umidade e oscilações ambientais.; Riscos químicos e biológicos: Acidez, poluentes, fungos, insetos; monitore e previna.; Acondicionamento: Materiais adequados, caixas, estantes, limpeza e armazenamento estável.; Intervenções: Preservação é ampla; conservação estabiliza; restauração é técnica especializada.",
    "caption": "Prevenir dano é diferente de restaurar. Não aplique produtos domésticos ao acervo.",
    "order": 3,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-pres-ficha",
    "kind": "ficha",
    "title": "Ficha de memorização: Preservação e conservação",
    "area": "arquivologia",
    "topic": "arq_pres",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-pres-ficha.svg",
    "alt": "Digitalização elimina a necessidade de conservar o original? Não. A reprodução não substitui automaticamente a guarda do original.",
    "caption": "Prevenir dano é diferente de restaurar. Não aplique produtos domésticos ao acervo.",
    "order": 5,
    "generatedWith": "gpt"
  },
  ...ARQ_PRESERVACAO_COMPLEMENTOS,
  {
    "id": "nc-arq-pcac-dig-caderno",
    "kind": "caderno",
    "title": "Caderno de estudo: Documentos digitais",
    "area": "arquivologia",
    "topic": "arq_dig",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-dig-caderno.svg",
    "alt": "Digital × digitalizado: Nato-digital nasce digital; digitalizado resulta da conversão de outro suporte.; SIGAD e e-ARQ: SIGAD gerencia o ciclo arquivístico; e-ARQ Brasil orienta requisitos.; Metadados e indexação: Registre identidade, contexto, datas, relações e termos para recuperação.; Confiança e versões: Autenticidade, integridade, confiabilidade; controle mudanças e trilha de auditoria.",
    "caption": "Backup não equivale a preservação digital. Hash ajuda a verificar integridade, não prova tudo sozinho.",
    "order": 3,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-dig-ficha",
    "kind": "ficha",
    "title": "Ficha de memorização: Documentos digitais",
    "area": "arquivologia",
    "topic": "arq_dig",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-dig-ficha.svg",
    "alt": "Um arquivo íntegro é necessariamente confiável? Não. Integridade é ausência de alteração indevida; confiabilidade relaciona-se à representação e produção.",
    "caption": "Backup não equivale a preservação digital. Hash ajuda a verificar integridade, não prova tudo sozinho.",
    "order": 5,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-info-mapa",
    "kind": "esquema",
    "title": "Mapa mental: Gestão da informação arquivística",
    "area": "arquivologia",
    "topic": "arq_info",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-info-mapa.svg",
    "alt": "Organizar acervos: Classifique e descreva; vincule localização física ou identificador digital.; Recuperar: Índices, instrumentos de pesquisa, metadados e busca por contexto.; Controlar acesso: Permissões por função, necessidade e regras aplicáveis; registre acessos.; Proteger e compartilhar: Verifique restrições, autorizações e proteção de dados antes de disponibilizar.",
    "caption": "Acesso não significa divulgação irrestrita; controle de acesso não é sinônimo de sigilo automático.",
    "order": 1,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-info-caderno",
    "kind": "caderno",
    "title": "Caderno de estudo: Gestão da informação arquivística",
    "area": "arquivologia",
    "topic": "arq_info",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-info-caderno.svg",
    "alt": "Organizar acervos: Classifique e descreva; vincule localização física ou identificador digital.; Recuperar: Índices, instrumentos de pesquisa, metadados e busca por contexto.; Controlar acesso: Permissões por função, necessidade e regras aplicáveis; registre acessos.; Proteger e compartilhar: Verifique restrições, autorizações e proteção de dados antes de disponibilizar.",
    "caption": "Acesso não significa divulgação irrestrita; controle de acesso não é sinônimo de sigilo automático.",
    "order": 3,
    "generatedWith": "gpt"
  },
  {
    "id": "nc-arq-pcac-info-ficha",
    "kind": "ficha",
    "title": "Ficha de memorização: Gestão da informação arquivística",
    "area": "arquivologia",
    "topic": "arq_info",
    "image": "/media/visuais/arquivologia/nc-arq-pcac-info-ficha.svg",
    "alt": "Encontrar um documento autoriza divulgar todo seu conteúdo? Não. Recuperação localiza; disponibilização depende das regras e permissões aplicáveis.",
    "caption": "Acesso não significa divulgação irrestrita; controle de acesso não é sinônimo de sigilo automático.",
    "order": 5,
    "generatedWith": "gpt"
  }
];
