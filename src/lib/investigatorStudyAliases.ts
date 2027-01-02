/** Rótulos editoriais revisados, com correspondência exata por disciplina. */
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const groups: Record<string, Record<string, string[]>> = {
  penal: {
    penal_crime: ["Concurso de pessoas","Tentativa","Desistência voluntária","Erro de tipo essencial","Culpabilidade — obediência hierárquica","Concurso de pessoas: autoria colateral","Territorialidade e extraterritorialidade","Excludentes de ilicitude — excesso","Autoria mediata","Excludentes de ilicitude — legítima defesa","Elementos do fato típico","Excludentes de ilicitude","Territorialidade","Imputabilidade — embriaguez acidental","Descriminantes putativas","Erro de proibição indireto","Nexo causal","Conduta e inconsciência","Tipicidade conglobante","Legítima defesa","Dolo eventual","requisitos da participação","Concurso de pessoas e comunicabilidade","iter criminis","Arrependimento eficaz"],
    penal_esp: ["Aborto","Tentativa de homicídio","Estupro","Lesões corporais","Violação de domicílio","Induzimento ao suicídio","Lesão corporal — deformidade permanente","Induzimento ao suicídio: pacto de suicídio a dois","Homicídio qualificado: hipóteses do art. 121, § 2º","Furto","Furto: elementos do tipo","Distinção entre furto e roubo","Extorsão — consumação"],
    penal_func: ["Moeda falsa","Corrupção passiva","Peculato","Concussão","Prevaricação","Falsidade ideológica — art. 299 do CP"],
    penal_prova: ["Cadeia de custódia","Exame de corpo de delito","Reconhecimento de pessoas","Autópsia","Medicina legal — exame complementar de lesões","Exame pericial de lesões","Provas processuais","Comparecimento do perito","Cadeia de custódia — consequências da quebra","Provas","Valor do laudo pericial","Aceitação do encargo pericial","Provas ilícitas e inadmissibilidade","Cadeia de custódia: etapas iniciais","preservação e rastreabilidade do vestígio","Etapas da cadeia de custódia","Provas, cadeia de custódia e busca","Provas ilícitas por derivação","Nomeação do perito","CPP — arts. 158 e 167","CPP — arts. 158-A a 158-C"],
    penal_pris: ["Prisão em flagrante","Prisão temporária","Prisão preventiva","Prisão em flagrante e audiência de custódia","Prisão temporária — fundamentação","Prisão temporária — prazo","Prisão preventiva — requisitos e excesso de prazo","Prisão preventiva — revisão periódica","Prisão temporária — requisitos","Prisão em flagrante impróprio","Audiência de custódia","Prisão em flagrante — formalidades","Prisão temporária — iniciativa","Espécies de flagrante","Flagrante presumido","Providências judiciais após o flagrante","Prisão preventiva e iniciativa","CPP — art. 312, § 3º","CPP — art. 312, § 4º","CPP — art. 316, parágrafo único","CPP — art. 310, caput","CPP — art. 310, §§ 5º e 6º","Lei nº 7.960/1989 — ADIs 3.360 e 4.109"],
    penal_ip: ["Indiciamento","Requerimento de diligências","Novas pesquisas após arquivamento"]
  },
  port: {
    port_sem: ["Classes de palavras","Classes de palavras e seus empregos","Morfologia, estrutura e formação de palavras","Formação de palavras — prefixo de negação","Polissemia: jogo com a dupla possibilidade de sentido","Sinonímia, antonímia, polissemia e ambiguidade","Definição lexicográfica: hiperônimo adequado","Ambiguidade: frase sem ambiguidade","Antônimos: frase sem antonímia","Estrangeirismos: anglicismo substituído por palavra portuguesa"],
    port_interp: ["Variação linguística, norma-padrão e adequação de registro","Variação linguística: diferenças sociais e geográficas","Variação linguística — informalidade","Reescrita, equivalência e paralelismo","Reescrita de frase de Confúcio: alteração de sentido","Reescrita e preservação de sentido","Reescrita e equivalência","Inferência e extrapolação","informação implícita","Argumentação: tese acompanhada de argumento","Argumentação: premissa que leva a conclusão","Gêneros textuais: definição adequada de documento","Paralelismo sintático: frase com estrutura paralelística"],
    port_tempos: ["Verbos — modo subjuntivo","Gerúndio: emprego adequado"],
    port_red: ["Pronomes de tratamento: destinatário correto"]
  },
  const: { const_ac: ["Constituição do Acre", "Constituições estaduais e simetria"] },
  dadm: { dadm_ag: ["Estabilidade do servidor","Servidor policial — direito de greve"] }
};
const aliases = new Map<string,string>();
for (const [subject,topics] of Object.entries(groups)) for (const [topic,labels] of Object.entries(topics))
  for (const label of labels) aliases.set(subject+"|"+fold(label),topic);
export function reviewedStudyTopic(subject: string, labels: string[]): string | undefined {
  for (const label of labels) { const topic = aliases.get(subject+"|"+fold(label)); if (topic) return topic; }
  return undefined;
}
const lessonNames: Record<string,string> = {
  const_ac:"Constituição do Acre: segurança pública e Polícia Civil",
  penal_crime:"Lei penal e teoria do crime", penal_esp:"Crimes contra a pessoa, o patrimônio, a dignidade sexual e os mortos",
  penal_func:"Fé pública e administração pública", penal_prova:"Prova, perícia e identificação criminal",
  penal_pris:"Prisões e medidas cautelares", penal_ip:"Inquérito policial",
  port_sem:"Semântica, ortografia e acentuação", port_interp:"Interpretação de texto e tipologia",
  port_tempos:"Tempos e modos verbais", port_red:"Redação oficial", dadm_ag:"Agentes públicos"
};
export function matchesReviewedStudyLesson(subject: string, labels: string[], lesson: string): boolean {
  const s=fold(subject);
  const lid=s.includes("direito constitucional")?"const":s.includes("portugues")?"port":s.includes("direito administrativo")?"dadm":
    s.includes("direito penal")||s.includes("processual penal")?"penal":"";
  const topic=lid && reviewedStudyTopic(lid,labels);
  return !!topic && fold(lessonNames[topic]??"")===fold(lesson);
}
