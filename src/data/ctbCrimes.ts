/**
 * Crimes de trânsito (CTB, arts. 291 a 312-B) para estudo.
 * Texto conferido na redação compilada da Lei nº 9.503/1997 (normas.leg.br / LexML),
 * cópia em github.com/ctresb/leis, baixada em 13/10/2026. Confira sempre a fonte oficial.
 */
export const CTB_FONTE = "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm";
export const CTB_CONFERIDO_EM = "18/12/2026";

export type CtbCrime = { art: string; nome: string; pena: string; tipo: "dano" | "perigo" | "processual"; dica: string };

export const CTB_CRIMES: CtbCrime[] = [
  { art: "302", nome: "Homicídio culposo na direção de veículo", pena: "Detenção de 2 a 4 anos + suspensão ou proibição de obter permissão/habilitação", tipo: "dano", dica: "Aumenta de 1/3 à metade (§ 1º) se: sem habilitação; na faixa de pedestres ou calçada; sem prestar socorro possível; motorista profissional de transporte de passageiros." },
  { art: "302, § 3º", nome: "Homicídio culposo sob influência de álcool ou substância psicoativa", pena: "Reclusão de 5 a 8 anos + suspensão ou proibição", tipo: "dano", dica: "Reclusão, não detenção. Não cabe substituição por restritiva de direitos pelo art. 44, I, do CP (art. 312-B)." },
  { art: "303", nome: "Lesão corporal culposa na direção de veículo", pena: "Detenção de 6 meses a 2 anos + suspensão ou proibição", tipo: "dano", dica: "As mesmas causas de aumento do § 1º do art. 302 valem aqui (§ 1º)." },
  { art: "303, § 2º", nome: "Lesão culposa grave ou gravíssima com capacidade psicomotora alterada", pena: "Reclusão de 2 a 5 anos, sem prejuízo das outras penas", tipo: "dano", dica: "Exige as duas coisas: álcool/substância E lesão grave ou gravíssima. Também barrado pelo art. 312-B." },
  { art: "304", nome: "Omissão de socorro", pena: "Detenção de 6 meses a 1 ano, ou multa, se não for elemento de crime mais grave", tipo: "perigo", dica: "Vale mesmo se a vítima tiver morte instantânea, ferimentos leves ou for socorrida por terceiros (parágrafo único)." },
  { art: "305", nome: "Fuga do local do sinistro", pena: "Detenção de 6 meses a 1 ano, ou multa", tipo: "processual", dica: "O objetivo é fugir à responsabilidade penal ou civil." },
  { art: "306", nome: "Embriaguez ao volante", pena: "Detenção de 6 meses a 3 anos + multa + suspensão ou proibição", tipo: "perigo", dica: "Constatação: 6 dg de álcool por litro de sangue ou 0,3 mg por litro de ar alveolar, ou sinais de alteração psicomotora (§ 1º). Admite vídeo, testemunha e outros meios de prova (§ 2º)." },
  { art: "307", nome: "Violar suspensão ou proibição de dirigir", pena: "Detenção de 6 meses a 1 ano + multa + nova suspensão de igual prazo", tipo: "processual", dica: "Também comete quem não entrega a permissão ou CNH em 48 horas após o trânsito em julgado (art. 293, § 1º)." },
  { art: "308", nome: "Racha, disputa ou exibição de manobra não autorizada", pena: "Detenção de 6 meses a 3 anos + multa + suspensão ou proibição", tipo: "perigo", dica: "Lesão grave sem dolo: reclusão de 3 a 6 anos (§ 1º). Morte sem dolo: reclusão de 5 a 10 anos (§ 2º)." },
  { art: "309", nome: "Dirigir sem permissão ou habilitação, ou com direito cassado", pena: "Detenção de 6 meses a 1 ano, ou multa", tipo: "perigo", dica: "Exige perigo de dano (crime de perigo concreto). Sem perigo, é infração administrativa." },
  { art: "310", nome: "Entregar a direção a quem não pode dirigir", pena: "Detenção de 6 meses a 1 ano, ou multa", tipo: "perigo", dica: "Não habilitado, cassado, suspenso, sem condições de saúde ou embriagado. Não exige perigo concreto (Súmula 575 do STJ)." },
  { art: "311", nome: "Velocidade incompatível perto de escolas, hospitais e aglomerações", pena: "Detenção de 6 meses a 1 ano, ou multa", tipo: "perigo", dica: "Exige perigo de dano e local específico (escolas, hospitais, embarque de passageiros, logradouros estreitos ou com muita gente)." },
  { art: "312", nome: "Fraude processual em sinistro com vítima", pena: "Detenção de 6 meses a 1 ano, ou multa", tipo: "processual", dica: "Alterar lugar, coisa ou pessoa para enganar policial, perito ou juiz. Vale mesmo antes de iniciado o procedimento (parágrafo único)." },
];

export type CtbRegra = { art: string; titulo: string; texto: string };

export const CTB_REGRAS_GERAIS: CtbRegra[] = [
  { art: "291", titulo: "Normas aplicáveis", texto: "Aplicam-se o Código Penal, o CPP e a Lei 9.099/1995 no que couber. A lesão culposa segue os arts. 74, 76 e 88 da Lei 9.099, salvo exceções do § 1º (álcool, racha, velocidade acima de 50 km/h do permitido)." },
  { art: "293", titulo: "Duração da suspensão ou proibição", texto: "De 2 meses a 5 anos. Após o trânsito em julgado, o réu entrega a permissão ou CNH em 48 horas." },
  { art: "294", titulo: "Suspensão cautelar", texto: "Em qualquer fase, o juiz pode suspender a habilitação para garantir a ordem pública, de ofício, a pedido do MP ou por representação da autoridade policial." },
  { art: "298", titulo: "Agravantes", texto: "Dano potencial a duas ou mais pessoas, veículo sem placa ou com placa falsa, sem habilitação, com categoria diferente, profissional de transporte, veículo alterado, sobre faixa de pedestres." },
  { art: "301", titulo: "Sem flagrante nem fiança", texto: "Ao condutor que presta pronto e integral socorro à vítima não se impõe prisão em flagrante nem se exige fiança." },
  { art: "312-A", titulo: "Pena substitutiva", texto: "Nos arts. 302 a 312, a restritiva de direitos deve ser prestação de serviço à comunidade ligada ao trânsito (resgate, pronto-socorro, reabilitação)." },
];
