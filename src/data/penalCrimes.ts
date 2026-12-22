import type { Pena } from "@/lib/penalCalc";

/**
 * Catálogo de crimes da calculadora penal.
 * Penas conferidas no texto compilado da Biblioteca de leis (normas.leg.br, outubro de 2026) e, para as leis de 2026,
 * na publicação oficial: 15.358 (facções), 15.384 (vicaricídio), 15.397 (patrimônio), 15.487 (crimes do ECA) e 15.517 (combustíveis).
 */
export type CrimeTraits = {
  /** Violência ou grave ameaça contra a pessoa: muda progressão, ANPP e substituição. */
  violent?: true;
  /** Lei 8.072/1990, art. 1º (hediondo) e art. 2º (equiparado). */
  nature?: "hediondo" | "equiparado";
  /** Resultado morte (LEP, art. 112, VI e VIII). */
  death?: true;
  /** Crime de funcionário público: perda do cargo com 1 ano (CP, art. 92, I, a). */
  functional?: true;
  culpable?: true;
  /** Omissão pura, ou tentativa já punida como crime completo. */
  noAttempt?: true;
  /** Lei 9.099 afastada: crimes do ECA (art. 226, § 1º), da pessoa idosa (art. 94) e violência contra a mulher (Lei 11.340, art. 41). */
  noJecrim?: true;
  /** Contra a mulher por razões da condição do sexo feminino: também afasta o ANPP (CPP, art. 28-A, § 2º, IV). */
  woman?: true;
  /** Só o juiz concede fiança. */
  judgeBail?: true;
  /** Racismo: inafiançável e imprescritível (CF, art. 5º, XLII). */
  racism?: true;
  /** Lei 11.343, art. 44: sem fiança, sursis, graça, indulto e anistia; livramento com 2/3. */
  drugRules?: true;
  /** Livramento com mais de 2/3 mesmo sem ser hediondo (tráfico de pessoas: CP, art. 83, V). */
  parole23?: true;
  /** Livramento vedado pela própria lei (Lei 15.358, art. 2º, § 4º, III, e art. 3º, parágrafo único). */
  noParole?: true;
  /** Hipótese própria do art. 112 da LEP. */
  progression?: "vic" | "vid";
  /** Substituição por restritiva de direitos vedada (CTB, art. 312-B). */
  noSubstitution?: true;
  /** Lei 13.869, art. 4º: perda do cargo só na reincidência em abuso de autoridade. */
  abuse?: true;
};
export type Crime = {
  id: string;
  label: string;
  min: Pena;
  max: Pena;
  tipo: "reclusão" | "detenção";
  group: string;
  law: { slug: string; art: string };
  traits: CrimeTraits;
  /** O ponto que a prova cobra. */
  note?: string | undefined;
};

/** "6m", "3a", "15d" */
const pena = (t: string): Pena => {
  const p: Pena = { anos: 0, meses: 0, dias: 0 };
  for (const [, n, u] of t.matchAll(/(\d+)([amd])/g)) p[({ a: "anos", m: "meses", d: "dias" } as const)[u as "a" | "m" | "d"]] = Number(n);
  return p;
};
const LAWS: Record<string, string> = {
  "codigo-penal": "CP", eca: "ECA", drogas: "Lei 11.343/2006", armas: "Lei 10.826/2003", antifaccao: "Lei 15.358/2026", organizacoes: "Lei 12.850/2013",
  lavagem: "Lei 9.613/1998", terrorismo: "Lei 13.260/2016", tortura: "Lei 9.455/1997", "maria-penha": "Lei 11.340/2006", "henry-borel": "Lei 14.344/2022",
  idosa: "Lei 10.741/2003", racismo: "Lei 7.716/1989", interceptacao: "Lei 9.296/1996", ambientais: "Lei 9.605/1998", abuso: "Lei 13.869/2019", transito: "CTB",
};
type Row = [id: string, art: string, name: string, penalty: string, traits?: CrimeTraits, note?: string];
/** art: "121 § 2º" ou "121-A". penalty: "R 6a-20a" (reclusão) ou "D 3m-1a" (detenção). */
const rows = (group: string, slug: string, list: Row[]): Crime[] =>
  list.map(([id, art, name, penalty, traits = {}, note]) => {
    const [kind, range] = penalty.split(" ") as [string, string];
    const [min, max] = range.split("-") as [string, string];
    const [number, ...rest] = art.split(" ") as [string, ...string[]];
    return {
      id, group, traits, note,
      label: `${name} (${LAWS[slug]}, art. ${number}${rest.length ? `, ${rest.join(" ")}` : ""})`,
      min: pena(min), max: pena(max), tipo: kind === "R" ? "reclusão" as const : "detenção" as const,
      law: { slug, art: `art-${number.toLowerCase().replace("º", "")}` },
    };
  });

const V = { violent: true } as const;
const F = { functional: true } as const;
const J = { noJecrim: true } as const;
const H = { nature: "hediondo" } as const;
const AB = { abuse: true } as const;

export const CRIMES: Crime[] = [
  ...rows("pessoa", "codigo-penal", [
    ["cp121", "121 caput", "Homicídio simples", "R 6a-20a", V],
    ["cp121q", "121 § 2º", "Homicídio qualificado", "R 12a-30a", { ...V, ...H, death: true }],
    ["cp121f", "121 § 2º-D", "Homicídio por integrante de facção ou milícia", "R 20a-40a", { ...V, ...H, death: true }, "Incluído pela Lei 15.358/2026: homicídio doloso por integrante de facção, grupo paramilitar ou milícia. A Lei 8.072 não cita este parágrafo pelo número: a natureza hedionda vem da qualificadora que costuma acompanhar o fato."],
    ["cp121c", "121 § 3º", "Homicídio culposo", "D 1a-3a", { culpable: true }, "Falta de cuidado, sem querer matar. Se o fato atinge o próprio autor de modo grave, cabe perdão judicial (§ 5º). Ao volante, aplica-se o art. 302 do CTB."],
    ["cp121a", "121-A", "Feminicídio", "R 20a-40a", { ...V, ...H, death: true, woman: true, progression: "vid" }, "Virou crime próprio em 2024 (Lei 14.994), fora do art. 121. Exige violência doméstica ou menosprezo à condição de mulher."],
    ["cp121b", "121-B", "Vicaricídio", "R 20a-40a", { ...V, ...H, death: true }, "Incluído em 2026 (Lei 15.384). A vítima é alguém ligado à mulher, morto para fazê-la sofrer."],
    ["cp122", "122 caput", "Induzir a suicídio ou automutilação", "R 6m-2a", {}, "Consuma-se mesmo sem morte ou lesão. Pela internet, a pena sobe até o dobro e o crime é hediondo."],
    ["cp129", "129 caput", "Lesão corporal", "D 3m-1a", V],
    ["cp129g", "129 § 1º", "Lesão corporal grave", "R 1a-5a", V, "Mais de 30 dias sem as ocupações habituais, perigo de vida, debilidade permanente ou parto antecipado."],
    ["cp129gg", "129 § 2º", "Lesão corporal gravíssima", "R 2a-8a", V, "Incapacidade permanente para o trabalho, doença incurável, perda de membro, deformidade permanente ou aborto."],
    ["cp129m", "129 § 3º", "Lesão corporal seguida de morte", "R 4a-12a", V, "Quis ferir e, por culpa, matou. É crime preterdoloso e vai ao juiz comum, não ao júri."],
    ["cp129d", "129 § 9º", "Lesão na violência doméstica", "R 2a-5a", V, "A vítima pode ser homem ou mulher: basta a relação familiar ou de convivência."],
    ["cp133", "133 caput", "Abandono de incapaz", "R 2a-5a", {}, "Só comete quem tem dever de cuidado, guarda, vigilância ou autoridade sobre a vítima."],
    ["cp136", "136 caput", "Maus-tratos", "R 2a-5a", {}, "O abuso é nos meios de educar, tratar ou custodiar. Se a intenção é causar sofrimento intenso como castigo, é tortura."],
    ["cp138", "138", "Calúnia", "D 6m-2a", {}, "Atribuir a alguém fato definido como crime, sabendo que é falso."],
    ["cp139", "139", "Difamação", "D 3m-1a", {}, "Atribuir fato ofensivo à reputação, ainda que verdadeiro. Se o fato for crime, é calúnia."],
    ["cp140", "140 caput", "Injúria", "D 1m-6m", {}, "Ofende a dignidade com um xingamento, sem narrar fato. Por raça ou cor, é racismo (Lei 7.716, art. 2º-A)."],
    ["cp146", "146", "Constrangimento ilegal", "D 3m-1a", V, "Forçar alguém, com violência ou grave ameaça, a fazer o que a lei não manda."],
    ["cp147", "147", "Ameaça", "D 1m-6m", V],
    ["cp147a", "147-A", "Perseguição", "R 6m-2a", {}, "Exige repetição. Depende de representação da vítima."],
    ["cp147b", "147-B", "Violência psicológica contra a mulher", "R 6m-2a", { woman: true, noJecrim: true }, "Exige dano emocional à mulher. Não cabe acordo da Lei 9.099 nem ANPP."],
    ["cp148", "148 caput", "Sequestro e cárcere privado", "R 1a-3a", {}, "Privar da liberdade, sem pedir resgate. Com resgate, é extorsão mediante sequestro. Contra menor de 18 anos é hediondo."],
    ["cp149", "149 caput", "Redução a condição análoga à de escravo", "R 2a-8a", {}, "Trabalho forçado, jornada exaustiva, condição degradante ou dívida: basta uma delas."],
    ["cp149a", "149-A", "Tráfico de pessoas", "R 4a-8a", { parole23: true }, "É hediondo quando a vítima é criança ou adolescente. O livramento exige mais de 2/3 da pena."],
    ["cp150", "150 caput", "Violação de domicílio", "D 1m-3m", {}, "Casa é qualquer compartimento habitado, inclusive quarto de hotel ocupado."],
    ["cp154a", "154-A caput", "Invasão de dispositivo informático", "R 1a-4a", {}, "Vale mesmo que o aparelho esteja fora da rede. Em regra, depende de representação."],
  ]),
  ...rows("patrimonio", "codigo-penal", [
    ["cp155", "155 caput", "Furto", "R 1a-6a"],
    ["cp155q", "155 § 4º", "Furto qualificado", "R 2a-8a", {}, "Romper obstáculo, abuso de confiança, fraude, escalada, destreza, chave falsa ou duas ou mais pessoas."],
    ["cp155x", "155 § 4º-A", "Furto com explosivo", "R 4a-10a", H, "É a única forma de furto que é crime hediondo."],
    ["cp155e", "155 § 4º-B", "Furto por fraude eletrônica", "R 4a-10a", {}, "O autor engana o sistema e tira o dinheiro sem a vítima entregar. Se a vítima entrega, é estelionato (art. 171, § 2º-A)."],
    ["cp155f", "155 § 9º", "Furto por integrante de facção ou milícia", "R 4a-10a", {}, "Incluído pela Lei 15.358/2026, no contexto da atuação do grupo."],
    ["cp155c", "155 § 10", "Furto de combustível", "R 4a-10a", {}, "Incluído pela Lei 15.517/2026: petróleo, gás, etanol, biocombustíveis e lubrificantes tirados de instalações ou dutos."],
    ["cp157", "157 caput", "Roubo", "R 6a-10a", V],
    ["cp157l", "157 § 3º, I", "Roubo com lesão grave", "R 7a-18a", { ...V, ...H }, "A lesão grave precisa vir da violência usada no roubo."],
    ["cp157m", "157 § 3º, II", "Latrocínio", "R 24a-30a", { ...V, ...H, death: true }, "Consuma-se com a morte, mesmo que o bem não seja levado (Súmula 610/STF). Quem julga é o juiz comum, não o júri (Súmula 603/STF)."],
    ["cp158", "158 caput", "Extorsão", "R 4a-10a", V],
    ["cp158r", "158 § 3º", "Extorsão com restrição da liberdade", "R 6a-12a", { ...V, ...H }, "O sequestro-relâmpago: prende a vítima para ela sacar ou transferir."],
    ["cp159", "159 caput", "Extorsão mediante sequestro", "R 8a-15a", { ...V, ...H }, "Consuma-se com a privação da liberdade: o resgate nem precisa ser pago."],
    ["cp163", "163 caput", "Dano", "D 1m-6m", {}, "Só existe dano doloso. Quebrar sem querer é ilícito civil."],
    ["cp168", "168 caput", "Apropriação indébita", "R 1a-4a", {}, "Recebeu a coisa de forma lícita e depois resolveu ficar com ela. No furto, a posse já nasce errada."],
    ["cp168a", "168-A caput", "Apropriação indébita previdenciária", "R 2a-5a", {}, "Descontar a contribuição do trabalhador e não repassar."],
    ["cp171", "171 caput", "Estelionato", "R 1a-5a"],
    ["cp171e", "171 § 2º-A", "Estelionato por fraude eletrônica", "R 4a-8a", {}, "O golpe usa dados que a vítima forneceu, enganada por rede social, telefone ou e-mail falso."],
    ["cp180", "180 caput", "Receptação", "R 2a-6a"],
    ["cp180q", "180 § 1º", "Receptação qualificada", "R 3a-8a", {}, "Exige atividade comercial ou industrial, ainda que irregular ou em casa."],
    ["cp180a", "180-A", "Receptação de animal", "R 3a-8a", {}, "Animal de produção, vivo ou já abatido, ou animal doméstico. Basta que o autor devesse saber da origem."],
  ]),
  ...rows("dignidade", "codigo-penal", [
    ["cp213", "213 caput", "Estupro", "R 6a-10a", { ...V, ...H }],
    ["cp215", "215", "Violação sexual mediante fraude", "R 2a-6a", {}, "Não há violência: a vítima é enganada."],
    ["cp215a", "215-A", "Importunação sexual", "R 1a-5a", {}, "Ato libidinoso sem consentimento, como no transporte público. Contra menor de 14 anos é estupro de vulnerável."],
    ["cp216a", "216-A", "Assédio sexual", "D 1a-2a", {}, "Só existe com superioridade no trabalho: chefe que constrange subordinado."],
    ["cp216b", "216-B", "Registro não autorizado da intimidade", "D 6m-1a", {}, "Pune gravar. Divulgar é o art. 218-C, com pena bem maior."],
    ["cp217a", "217-A caput", "Estupro de vulnerável", "R 10a-18a", { ...V, ...H, noJecrim: true }],
    ["cp218", "218", "Corrupção de menores", "R 6a-14a", J, "Induzir menor de 14 anos a satisfazer a lascívia de outra pessoa."],
    ["cp218a", "218-A", "Ato sexual na presença de menor", "R 5a-12a", J, "A criança assiste, sem participar. Vítima menor de 14 anos."],
    ["cp218b", "218-B", "Favorecer exploração sexual de menor", "R 7a-16a", { ...H, noJecrim: true }, "Vítima menor de 18 anos ou vulnerável. É crime hediondo."],
    ["cp218c", "218-C caput", "Divulgar cena de estupro ou nudez", "R 4a-10a", {}, "Sem consentimento da vítima. Por vingança ou entre quem teve relação íntima, a pena aumenta."],
  ]),
  ...rows("administracao", "codigo-penal", [
    ["cp312", "312 caput", "Peculato", "R 2a-12a", F],
    ["cp313", "313", "Peculato mediante erro de outrem", "R 1a-4a", F, "O dinheiro chega por engano de terceiro, e o funcionário fica com ele."],
    ["cp313a", "313-A", "Inserir dados falsos em sistema", "R 2a-12a", F, "Só o funcionário autorizado comete. Exige o fim de obter vantagem ou causar dano."],
    ["cp313b", "313-B", "Modificar sistema sem autorização", "D 3m-2a", F, "Aqui o alvo é o programa ou o sistema, por qualquer funcionário. No 313-A, são os dados."],
    ["cp314", "314", "Extravio ou inutilização de documento", "R 1a-4a", F, "Quem extravia tinha a guarda em razão do cargo. Se for particular, art. 337."],
    ["cp315", "315", "Emprego irregular de verbas", "D 1m-3m", F, "O dinheiro vai para outra finalidade pública. Não há proveito próprio; se houvesse, seria peculato."],
    ["cp316", "316 caput", "Concussão", "R 2a-12a", F, "O verbo é exigir. Solicitar ou receber é corrupção passiva."],
    ["cp317", "317 caput", "Corrupção passiva", "R 2a-12a", F],
    ["cp318", "318", "Facilitação de contrabando ou descaminho", "R 3a-8a", F, "O funcionário responde por este crime, e o particular, pelo art. 334 ou 334-A."],
    ["cp319", "319", "Prevaricação", "D 3m-1a", F, "Exige interesse ou sentimento pessoal. Se age por pedido de outro, é corrupção passiva privilegiada."],
    ["cp319a", "319-A", "Deixar celular entrar no presídio", "D 3m-1a", { ...F, noAttempt: true }, "O diretor ou agente que se omite. Para o preso, ter o aparelho é falta grave (LEP, art. 50)."],
    ["cp320", "320", "Condescendência criminosa", "D 15d-1m", { ...F, noAttempt: true }, "O chefe, por pena, não pune nem comunica a falta do subordinado."],
    ["cp321", "321 caput", "Advocacia administrativa", "D 1m-3m", F, "Patrocinar interesse privado usando o cargo. Não precisa ser advogado."],
    ["cp322", "322", "Violência arbitrária", "D 6m-3a", { ...F, ...V }, "Violência no exercício da função ou a pretexto dela. Soma-se a pena da violência."],
    ["cp323", "323 caput", "Abandono de função", "D 15d-1m", { ...F, noAttempt: true }, "Deixar o cargo fora dos casos legais. Na faixa de fronteira, a pena é maior."],
    ["cp325", "325 caput", "Violação de sigilo funcional", "D 6m-2a", F, "Revelar fato que conhece pelo cargo ou facilitar a revelação, inclusive emprestando senha."],
    ["cp328", "328 caput", "Usurpação de função pública", "D 3m-2a", {}, "O particular exerce função que não é dele. Se tira vantagem, reclusão de 2 a 5 anos."],
    ["cp329", "329 caput", "Resistência", "D 2m-2a", V],
    ["cp330", "330", "Desobediência", "D 15d-6m", {}, "Descumprir ordem legal, sem violência. Com violência ou ameaça, é resistência."],
    ["cp331", "331", "Desacato", "D 6m-2a"],
    ["cp332", "332", "Tráfico de influência", "R 2a-5a", {}, "Vende prestígio junto a funcionário público. Se for juiz, jurado, promotor ou perito, é exploração de prestígio (art. 357)."],
    ["cp333", "333 caput", "Corrupção ativa", "R 2a-12a"],
    ["cp334", "334", "Descaminho", "R 1a-4a", {}, "Mercadoria permitida, sem pagar o imposto."],
    ["cp334a", "334-A", "Contrabando", "R 2a-5a", {}, "Mercadoria proibida. Por ar, mar ou rio, a pena dobra."],
    ["cp337", "337", "Subtração ou inutilização de documento", "R 2a-5a", {}, "Praticado por particular, contra livro ou documento em poder de funcionário."],
    ["cp337e", "337-E", "Contratação direta ilegal", "R 4a-8a", {}, "Dispensar ou inexigir licitação fora da lei. Incluído pela Lei 14.133/2021."],
    ["cp337f", "337-F", "Frustrar o caráter competitivo da licitação", "R 4a-8a", {}, "Combinar ou fraudar a disputa para obter vantagem com o contrato."],
    ["cp337l", "337-L", "Fraude em licitação ou contrato", "R 4a-8a", {}, "Entregar produto diferente, falsificado, vencido ou em quantidade menor."],
  ]),
  ...rows("justica", "codigo-penal", [
    ["cp338a", "338-A", "Descumprir medida protetiva", "R 2a-5a", { judgeBail: true }, "Regra geral do Código Penal. Em caso de flagrante, só o juiz concede fiança."],
    ["cp339", "339 caput", "Denunciação caluniosa", "R 2a-8a", {}, "Faz abrir investigação contra quem sabe inocente. Na calúnia, só há a ofensa."],
    ["cp340", "340", "Comunicação falsa de crime", "D 1m-6m", {}, "Avisa um crime que não ocorreu, sem apontar culpado. Se aponta, é denunciação caluniosa."],
    ["cp341", "341", "Autoacusação falsa", "D 3m-2a", {}, "Assume crime que não existiu ou que outro praticou."],
    ["cp342", "342 caput", "Falso testemunho ou falsa perícia", "R 2a-4a", {}, "A retratação antes da sentença do processo em que mentiu apaga o crime. Vítima e réu não respondem por ele."],
    ["cp344", "344", "Coação no curso do processo", "R 1a-4a", V, "Violência ou ameaça contra autoridade, parte ou testemunha. Vale também no inquérito."],
    ["cp345", "345", "Exercício arbitrário das próprias razões", "D 15d-1m", {}, "Faz justiça com as próprias mãos por pretensão que acha legítima."],
    ["cp347", "347 caput", "Fraude processual", "D 3m-2a", {}, "Muda o lugar ou a coisa para enganar juiz ou perito. Em processo penal, a pena dobra."],
    ["cp348", "348 caput", "Favorecimento pessoal", "D 1m-6m", {}, "Ajuda o criminoso a fugir. Pai, mãe, filho, cônjuge ou irmão que ajuda fica isento de pena."],
    ["cp349", "349", "Favorecimento real", "D 1m-6m", {}, "Ajuda a guardar o produto do crime, sem tirar proveito. Com proveito, é receptação."],
    ["cp349a", "349-A", "Levar celular para o presídio", "D 3m-1a", {}, "Quem entra ou facilita a entrada do aparelho. O diretor que se omite responde pelo art. 319-A."],
    ["cp351", "351 caput", "Facilitar fuga de preso", "D 6m-2a", {}, "Se quem facilita é o responsável pela custódia, reclusão de 1 a 4 anos."],
    ["cp352", "352", "Fuga com violência contra a pessoa", "D 3m-1a", { ...V, noAttempt: true }, "Fugir sem violência não é crime, mas é falta grave (LEP, art. 50). A tentativa já é punida como o crime completo."],
  ]),
  ...rows("faccao", "antifaccao", [
    ["af2", "2º caput", "Domínio social estruturado", "R 20a-40a", { ...V, ...H, noParole: true }, "Lei antifacção: impor controle de território ou atacar serviços e forças de segurança, como integrante de facção, grupo paramilitar ou milícia. É hediondo, e o livramento é vedado."],
    ["af3", "3º", "Favorecimento ao domínio social estruturado", "R 12a-20a", { ...H, noParole: true }, "Lei antifacção: fundar, aderir ou apoiar o grupo, dar abrigo, armas ou informação. Também é hediondo e sem livramento."],
  ]),
  ...rows("faccao", "organizacoes", [
    ["oc2", "2º", "Organização criminosa", "R 3a-8a", {}, "Quatro ou mais pessoas, com divisão de tarefas e crimes de pena máxima acima de 4 anos ou transnacionais. Quem mantém o vínculo não progride de regime (§ 9º)."],
    ["oc21a", "21-A", "Obstrução de ações contra o crime organizado", "R 4a-12a", V, "Encomendar ou ordenar violência contra agente público, testemunha, perito ou advogado."],
    ["oc21b", "21-B", "Conspiração contra ações de combate ao crime organizado", "R 4a-12a", V, "O crime é o ajuste entre duas ou mais pessoas, antes mesmo do ataque."],
  ]),
  ...rows("faccao", "codigo-penal", [
    ["cp288", "288", "Associação criminosa", "R 1a-3a"],
    ["cp288a", "288-A", "Milícia privada", "R 4a-8a", { progression: "vic" }, "Não exige número mínimo de pessoas na lei. A progressão pede 75% da pena (LEP, art. 112, VI, c)."],
  ]),
  ...rows("faccao", "lavagem", [["lv1", "1º", "Lavagem de dinheiro", "R 3a-10a", {}, "Vale para dinheiro de qualquer infração penal, até contravenção. A tentativa é punida."]]),
  ...rows("faccao", "terrorismo", [
    ["te2", "2º", "Terrorismo", "R 12a-30a", { ...V, nature: "equiparado" }, "Exige motivo de xenofobia, discriminação ou preconceito e o fim de causar terror. Protesto e movimento social ficam fora."],
    ["te3", "3º", "Organização terrorista", "R 5a-8a", { nature: "equiparado" }, "Promover, integrar ou auxiliar o grupo já basta."],
  ]),
  ...rows("eca", "eca", [
    ["eca232", "232", "Submeter a vexame ou constrangimento", "D 6m-2a", J, "O autor tem autoridade, guarda ou vigilância sobre a criança. Os crimes do ECA não admitem a Lei 9.099, seja qual for a pena."],
    ["eca237", "237", "Subtrair criança para lar substituto", "R 2a-6a", J, "Exige o fim de colocar em lar substituto."],
    ["eca238", "238", "Entregar filho mediante pagamento", "R 1a-4a", J, "Pune quem promete ou entrega e também quem paga."],
    ["eca239", "239", "Envio ilegal de criança ao exterior", "R 4a-6a", J, "Sem as formalidades legais ou com o fim de lucro. Com violência ou fraude, a pena é maior."],
    ["eca240", "240", "Produzir conteúdo de violência sexual infantil", "R 4a-10a", { ...J, ...H }, "A Lei 15.487/2026 trocou “pornografia” por “violência sexual” e tornou o crime hediondo."],
    ["eca241", "241", "Vender conteúdo de violência sexual infantil", "R 4a-10a", { ...J, ...H }, "Vender ou expor à venda. Pela internet, a pena aumenta 1/3."],
    ["eca241a", "241-A", "Divulgar conteúdo de violência sexual infantil", "R 4a-10a", { ...J, ...H }, "Trocar, transmitir ou publicar, mesmo de graça."],
    ["eca241b", "241-B", "Guardar conteúdo de violência sexual infantil", "R 3a-6a", { ...J, ...H }, "Basta ter ou pedir o arquivo. Guardar para entregar à polícia, nos casos da lei, não é crime."],
    ["eca241c", "241-C", "Simular criança em cena de violência sexual", "R 3a-5a", J, "Montagem ou inteligência artificial, sem criança real. Não entrou na lista dos hediondos."],
    ["eca241d", "241-D", "Aliciar criança para ato libidinoso", "R 3a-5a", { ...J, ...H }, "Vítima menor de 14 anos, na internet ou fora dela."],
    ["eca242", "242", "Fornecer arma a criança ou adolescente", "R 3a-6a", J, "Para arma de fogo, aplica-se o Estatuto do Desarmamento (art. 16, § 1º, V)."],
    ["eca243", "243", "Fornecer bebida alcoólica a menor", "D 2a-4a", J, "Vender, servir ou entregar, mesmo de graça."],
    ["eca244a", "244-A", "Exploração sexual de criança ou adolescente", "R 4a-10a", { ...J, ...H }, "Só se aplica se o fato não for crime mais grave, como o art. 218-B do CP."],
    ["eca244b", "244-B", "Corrupção de menor para o crime", "R 1a-4a", J, "É crime formal: não precisa provar que o menor se corrompeu (Súmula 500/STJ)."],
    ["eca244c", "244-C", "Não comunicar desaparecimento de filho", "R 2a-4a", { ...J, noAttempt: true }, "Pai, mãe ou responsável que se omite de propósito."],
  ]),
  ...rows("protecao", "maria-penha", [["mp24a", "24-A", "Descumprir medida protetiva da Maria da Penha", "R 2a-5a", { woman: true, noJecrim: true, judgeBail: true }, "Só o juiz concede fiança. A pena subiu para 2 a 5 anos em 2024."]]),
  ...rows("protecao", "henry-borel", [
    ["hb25", "25", "Descumprir medida protetiva da Lei Henry Borel", "D 3m-2a", { ...J, judgeBail: true }, "A vítima é criança ou adolescente. A fiança só vem do juiz."],
    ["hb26", "26", "Não denunciar violência contra criança", "D 6m-3a", { ...J, noAttempt: true }, "Qualquer pessoa que sabe e não comunica à autoridade. Parente ou responsável tem pena em dobro."],
  ]),
  ...rows("protecao", "idosa", [
    ["id96", "96", "Discriminar pessoa idosa", "R 6m-1a", J, "Dificultar acesso a banco, transporte ou contrato por causa da idade."],
    ["id99", "99", "Expor pessoa idosa a perigo", "R 2a-5a", J, "Condição degradante ou falta de alimento e cuidado."],
    ["id102", "102", "Desviar bens ou pensão de pessoa idosa", "R 1a-4a", J, "Filho e cônjuge também respondem: não vale a imunidade familiar (art. 95)."],
    ["id107", "107", "Coagir pessoa idosa a doar ou assinar procuração", "R 2a-5a", J, "Coagir, de qualquer modo, a doar, contratar, testar ou dar procuração."],
  ]),
  ...rows("protecao", "racismo", [
    ["ra2a", "2º-A", "Injúria racial", "R 2a-5a", { racism: true }, "Desde 2023 é crime de racismo: inafiançável, imprescritível e de ação pública."],
    ["ra20", "20 caput", "Racismo", "R 1a-3a", { racism: true }, "Ofende um grupo, e não só uma pessoa. Pela internet ou com símbolo nazista, de 2 a 5 anos."],
  ]),
  ...rows("protecao", "tortura", [
    ["to1", "1º", "Tortura", "R 2a-8a", { ...V, nature: "equiparado" }, "Exige sofrimento físico ou mental, com fim de confissão, castigo ou discriminação. Particular também comete. Desde 2026 (Lei 15.410) inclui a mulher submetida a isso de forma repetida em violência doméstica."],
    ["to1m", "1º § 3º", "Tortura com morte", "R 8a-16a", { ...V, nature: "equiparado", death: true }, "A morte é resultado não querido. Se a intenção era matar, é homicídio qualificado pela tortura."],
  ]),
  ...rows("armas", "drogas", [
    ["d33", "33 caput", "Tráfico de drogas", "R 5a-15a", { nature: "equiparado", drugRules: true }],
    ["d34", "34", "Maquinário para produzir drogas", "R 3a-10a", { nature: "equiparado", drugRules: true }, "O objeto precisa ser destinado à produção."],
    ["d35", "35", "Associação para o tráfico", "R 3a-10a", { drugRules: true }, "Bastam duas pessoas, com vínculo estável. Não é equiparado a hediondo (STJ), mas o livramento exige 2/3."],
    ["d36", "36", "Financiar o tráfico", "R 8a-20a", { nature: "equiparado", drugRules: true }, "A maior pena da Lei de Drogas."],
    ["d37", "37", "Informante do tráfico", "R 2a-6a", { drugRules: true }, "O olheiro que só avisa. Se integra o grupo, responde por associação."],
    ["d38", "38", "Prescrever ou ministrar droga por culpa", "D 6m-2a", { culpable: true }, "Único crime culposo da Lei de Drogas."],
    ["d39", "39", "Conduzir barco ou avião sob efeito de droga", "D 6m-3a", {}, "Para carro e moto, aplica-se o art. 306 do CTB."],
  ]),
  ...rows("armas", "armas", [
    ["a12", "12", "Posse irregular de arma de uso permitido", "D 1a-3a"],
    ["a13", "13", "Omissão de cautela", "D 1a-2a", { culpable: true }, "Deixar a arma ao alcance de menor de 18 anos ou de pessoa com deficiência mental."],
    ["a14", "14", "Porte ilegal de arma de uso permitido", "R 2a-4a"],
    ["a15", "15", "Disparo de arma de fogo", "R 2a-4a", {}, "Em lugar habitado ou via pública, se o disparo não era meio para crime mais grave."],
    ["a16", "16 caput", "Posse ou porte de arma de uso restrito", "R 3a-6a"],
    ["a16p", "16 § 2º", "Posse ou porte de arma de uso proibido", "R 4a-12a", H, "Só a arma de uso proibido é hedionda. A de uso restrito não é."],
    ["a17", "17", "Comércio ilegal de arma de fogo", "R 6a-12a", H, "Exige atividade comercial ou industrial, mesmo clandestina e em casa."],
    ["a18", "18", "Tráfico internacional de arma de fogo", "R 8a-16a", H, "Quem julga é a Justiça Federal."],
  ]),
  ...rows("fe", "codigo-penal", [
    ["cp250", "250 caput", "Incêndio", "R 3a-6a", {}, "Exige perigo a pessoas ou ao patrimônio de outros. Sem esse perigo, é dano qualificado."],
    ["cp251", "251 caput", "Explosão", "R 3a-6a", {}, "Com dinamite ou material de efeito igual. Com outra substância, a pena é menor."],
    ["cp286", "286", "Incitação ao crime", "D 3m-6m", {}, "Precisa ser pública. Incitar as Forças Armadas contra os poderes também entra."],
    ["cp289", "289 caput", "Moeda falsa", "R 3a-12a", {}, "Vai à Justiça Federal. Falsificação grosseira é estelionato (Súmula 73/STJ)."],
    ["cp297", "297 caput", "Falsificar documento público", "R 2a-6a", {}, "O documento é materialmente falso. Testamento particular e cheque contam como documento público."],
    ["cp298", "298", "Falsificar documento particular", "R 1a-5a", {}, "Cartão de crédito ou débito conta como documento particular."],
    ["cp299", "299", "Falsidade ideológica", "R 1a-5a", {}, "O papel é verdadeiro, e a mentira está no conteúdo. Pena para documento público; no particular, de 1 a 3 anos."],
    ["cp307", "307", "Falsa identidade", "D 3m-1a", {}, "Dizer que é outra pessoa. Vale até para quem mente à polícia para se proteger (Súmula 522/STJ)."],
    ["cp311", "311 caput", "Adulterar placa ou chassi", "R 3a-6a", {}, "Inclui reboque e semirreboque desde 2023 (Lei 14.562)."],
    ["cp311a", "311-A caput", "Fraude em concurso público", "R 1a-4a", {}, "Usar ou divulgar conteúdo sigiloso de concurso, vestibular ou exame. Se o autor é funcionário, aumenta 1/3."],
    ["cp359l", "359-L", "Abolição violenta do Estado de Direito", "R 4a-8a", { ...V, noAttempt: true }, "Tentar já é o crime completo."],
    ["cp359m", "359-M", "Golpe de Estado", "R 4a-12a", { ...V, noAttempt: true }, "Tentar depor o governo legítimo, com violência ou grave ameaça. A tentativa já é o crime completo."],
  ]),
  ...rows("abuso", "abuso", [
    ["ab9", "9º", "Decretar prisão ilegal", "D 1a-4a", AB, "A ilegalidade precisa ser manifesta. A lei exige fim de prejudicar, beneficiar ou satisfazer capricho."],
    ["ab10", "10", "Condução coercitiva descabida", "D 1a-4a", AB, "Levar à força sem intimar antes."],
    ["ab13", "13", "Constranger preso", "D 1a-4a", { ...AB, ...V }, "Expor o preso à curiosidade pública, a vexame ou a produzir prova contra si."],
    ["ab15", "15", "Constranger a depor quem deve guardar sigilo", "D 1a-4a", AB, "Também pune seguir o interrogatório de quem escolheu o silêncio ou pediu advogado."],
    ["ab18", "18", "Interrogar preso à noite", "D 6m-2a", AB, "Salvo flagrante ou consentimento do preso, assistido."],
    ["ab20", "20", "Impedir conversa do preso com o advogado", "D 6m-2a", AB, "A entrevista é pessoal e reservada."],
    ["ab22", "22", "Invadir imóvel sem ordem judicial", "D 1a-4a", AB, "Inclui cumprir mandado depois das 21h ou antes das 5h. Flagrante, socorro e desastre afastam o crime."],
    ["ab24", "24", "Forçar hospital a receber pessoa morta", "D 1a-4a", { ...AB, ...V }, "Para mudar o local ou o momento do crime."],
    ["ab25", "25", "Obter prova por meio ilícito", "D 1a-4a", AB, "Quem usa a prova sabendo da origem também responde."],
    ["ab27", "27", "Investigar sem nenhum indício", "D 6m-2a", AB, "Investigação preliminar sumária e justificada não é crime."],
    ["ab28", "28", "Divulgar gravação sem relação com a prova", "D 1a-4a", AB, "Expõe a intimidade, a honra ou a imagem do investigado."],
    ["ab30", "30", "Processar quem sabe inocente", "D 1a-4a", AB, "Vale para a esfera penal, civil e administrativa."],
    ["ab33", "33", "Exigir obrigação sem amparo legal", "D 6m-2a", AB, "O parágrafo único pune a “carteirada”."],
    ["ab38", "38", "Atribuir culpa antes da acusação", "D 6m-2a", AB, "O responsável pela investigação que anuncia culpado em entrevista ou rede social."],
  ]),
  ...rows("transito", "transito", [
    ["ct302", "302 caput", "Homicídio culposo no trânsito", "D 2a-4a", { culpable: true }, "Sem habilitação, na calçada ou sem socorrer a vítima, a pena aumenta de 1/3 à metade."],
    ["ct302a", "302 § 3º", "Homicídio culposo no trânsito com embriaguez", "R 5a-8a", { culpable: true, noSubstitution: true }, "Não cabe trocar a prisão por pena alternativa (art. 312-B)."],
    ["ct303", "303 caput", "Lesão culposa no trânsito", "D 6m-2a", { culpable: true }, "Depende de representação e admite acordo, salvo com álcool, racha ou mais de 50 km/h acima do limite (art. 291, § 1º)."],
    ["ct305", "305", "Fugir do local do acidente", "D 6m-1a", {}, "Para escapar da responsabilidade penal ou civil. O STF considera o crime constitucional."],
    ["ct306", "306", "Dirigir embriagado", "D 6m-3a", {}, "Não precisa provar perigo. Bafômetro, vídeo e testemunhas servem de prova."],
    ["ct307", "307", "Violar a suspensão do direito de dirigir", "D 6m-1a", {}, "Dirigir com a habilitação suspensa ou proibida."],
    ["ct308", "308 caput", "Racha", "D 6m-3a", {}, "Exige risco. Com morte não querida, reclusão de 5 a 10 anos."],
    ["ct309", "309", "Dirigir sem habilitação gerando perigo", "D 6m-1a", {}, "Sem perigo de dano, é só infração administrativa."],
  ]),
  ...rows("outras", "interceptacao", [["in10", "10", "Interceptação telefônica ilegal", "R 2a-4a", {}, "Sem ordem do juiz ou com objetivo não autorizado. Quebrar segredo de justiça também entra."]]),
  ...rows("outras", "ambientais", [
    ["am32", "32 caput", "Maus-tratos a animais", "D 3m-1a", {}, "Vale para animal silvestre, doméstico ou domesticado."],
    ["am32c", "32 § 1º-A", "Maus-tratos a cão ou gato", "R 2a-5a", {}, "Lei Sansão (14.064/2020): reclusão, multa e proibição da guarda."],
  ]),
];
