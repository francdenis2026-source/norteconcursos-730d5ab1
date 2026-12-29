/**
 * Demonstração 3D das técnicas de proteção e reforço do papel (aula arq_pres).
 * O nome e a definição de cada técnica seguem o Dicionário Brasileiro de Terminologia Arquivística (Arquivo Nacional, 2005).
 * `corte` mostra as camadas de cima para baixo quando o passo termina.
 */
export type Camada = "folha" | "ondulada" | "poliester" | "selo" | "adesivo" | "reforco" | "fino" | "mata" | "peso" | "insetos" | "acida" | "alcalina" | "caixa";
export type Passo = { titulo: string; texto: string; corte: readonly Camada[] };
export type TecnicaId = "encapsulacao" | "velatura" | "laminacao" | "planificacao" | "desacidificacao" | "desinfestacao";
export type Tecnica = { id: TecnicaId; nome: string; problema: string; passos: readonly Passo[]; prova: string };

export const CAMADA: Record<Camada, string> = {
  folha: "Documento", ondulada: "Documento deformado", poliester: "Poliéster transparente", selo: "Selo, só na borda", adesivo: "Adesivo",
  reforco: "Reforço de papel ou tecido", fino: "Papel de baixa gramatura", mata: "Mata-borrão", peso: "Prancha e peso", insetos: "Insetos",
  acida: "Documento ácido", alcalina: "Documento com pH 7 ou mais", caixa: "Área isolada",
};

export const TECNICAS_PAPEL: readonly Tecnica[] = [
  {
    id: "encapsulacao", nome: "Encapsulação", problema: "A folha é frágil e muita gente precisa consultá-la.",
    passos: [
      { titulo: "Folha avaliada", texto: "O documento já foi limpo e está seco. Tem um rasgo e não aguenta manuseio direto.", corte: ["folha"] },
      { titulo: "Lâmina de baixo", texto: "A folha é apoiada em uma lâmina de poliéster transparente, maior do que ela.", corte: ["folha", "poliester"] },
      { titulo: "Lâmina de cima", texto: "Outra lâmina cobre o documento. Não há cola entre ela e o papel.", corte: ["poliester", "folha", "poliester"] },
      { titulo: "Bordas seladas", texto: "O selo une uma lâmina à outra, fora da folha. O documento fica solto lá dentro.", corte: ["poliester", "selo", "folha", "poliester"] },
      { titulo: "Pronto para consulta", texto: "Dá para ler os dois lados sem tocar no papel. Cortando a borda, a folha sai como entrou.", corte: ["poliester", "selo", "folha", "poliester"] },
    ],
    prova: "Viu poliéster, transparente ou bordas seladas? É encapsulação.",
  },
  {
    id: "velatura", nome: "Velatura", problema: "A folha inteira perdeu resistência e tem pequenas rupturas.",
    passos: [
      { titulo: "Folha sem força", texto: "O papel está mole e rasgado. Só trocar a embalagem não devolve a resistência.", corte: ["ondulada"] },
      { titulo: "Escolha da face", texto: "Aqui o reforço vai no verso, para deixar a escrita livre. A técnica admite qualquer face.", corte: ["folha"] },
      { titulo: "Adesivo", texto: "O adesivo é aplicado na face escolhida, em camada fina.", corte: ["adesivo", "folha"] },
      { titulo: "Reforço", texto: "Uma folha fina de papel ou tecido é estendida sobre toda a face e adere a ela.", corte: ["reforco", "adesivo", "folha"] },
      { titulo: "Folha firme", texto: "O reforço segura o papel por trás. Olhe o rasgo: agora há um apoio atrás dele.", corte: ["folha", "adesivo", "reforco"] },
    ],
    prova: "Viu fragilidade generalizada e reforço da folha? É velatura.",
  },
  {
    id: "laminacao", nome: "Laminação", problema: "A folha precisa de sustentação nas duas faces.",
    passos: [
      { titulo: "Folha frágil", texto: "O documento está rasgado e precisa de apoio dos dois lados.", corte: ["ondulada"] },
      { titulo: "Papel fino embaixo", texto: "Entra uma folha de papel de baixa gramatura, com adesivo, por baixo.", corte: ["folha", "adesivo", "fino"] },
      { titulo: "Papel fino em cima", texto: "Outra folha igual, também com adesivo, vem por cima.", corte: ["fino", "adesivo", "folha", "adesivo", "fino"] },
      { titulo: "Pressão", texto: "A pressão encosta as camadas para o adesivo fixar tudo.", corte: ["peso", "fino", "adesivo", "folha", "adesivo", "fino"] },
      { titulo: "Um corpo só", texto: "As camadas ficam coladas. O texto é lido através do papel fino.", corte: ["fino", "adesivo", "folha", "adesivo", "fino"] },
    ],
    prova: "Viu folhas de papel fino dos dois lados, fixadas por adesivo? É laminação.",
  },
  {
    id: "planificacao", nome: "Planificação", problema: "O papel está firme, mas enrolado, dobrado ou amassado.",
    passos: [
      { titulo: "Folha enrolada", texto: "O problema é a forma. O papel não está fraco.", corte: ["ondulada"] },
      { titulo: "Papel relaxado", texto: "Se o papel e a tinta permitem, o profissional usa umidade controlada para a fibra ceder.", corte: ["ondulada"] },
      { titulo: "Pressão", texto: "A folha fica entre mata-borrões, com uma prancha e um peso por cima.", corte: ["peso", "mata", "folha", "mata"] },
      { titulo: "Folha plana", texto: "A forma voltou. A marca da dobra pode ficar, e nada foi colado.", corte: ["folha"] },
    ],
    prova: "Viu dobrado, enrolado ou amassado, e pressão? É planificação.",
  },
  {
    id: "desacidificacao", nome: "Desacidificação", problema: "A acidez está quebrando as fibras: o papel escurece e fica quebradiço.",
    passos: [
      { titulo: "Papel ácido", texto: "O pH está abaixo de 7. A acidez continua agindo mesmo com o documento guardado.", corte: ["acida"] },
      { titulo: "Produto alcalino", texto: "Depois de testar a tinta, o profissional aplica um produto alcalino.", corte: ["alcalina"] },
      { titulo: "Acidez neutralizada", texto: "O pH sobe a 7 ou mais. A reação ácida perde força.", corte: ["alcalina"] },
      { titulo: "O que não muda", texto: "O papel continua amarelado e com o rasgo. A técnica não clareia nem reforça.", corte: ["alcalina"] },
    ],
    prova: "Viu acidez ou pH? É desacidificação.",
  },
  {
    id: "desinfestacao", nome: "Desinfestação", problema: "Há insetos vivos no documento ou no acervo.",
    passos: [
      { titulo: "Insetos ativos", texto: "Eles comem o papel e abrem furos.", corte: ["insetos", "folha"] },
      { titulo: "Isolamento", texto: "O item é separado dos outros, para a infestação não passar adiante.", corte: ["caixa", "insetos", "folha"] },
      { titulo: "Tratamento", texto: "O método, escolhido por profissional, destrói os insetos ou inibe a atividade deles.", corte: ["caixa", "insetos", "folha"] },
      { titulo: "Restos retirados", texto: "Os insetos acabaram, os furos ficaram. Consertar o furo é outra etapa.", corte: ["folha"] },
    ],
    prova: "Viu destruir ou inibir insetos? É desinfestação.",
  },
];
