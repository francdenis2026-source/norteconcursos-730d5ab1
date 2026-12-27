import type { VisualCard } from "@/data/visualCards";

/**
 * Desenhos que mostram algo que o texto e o painel "Entender melhor" não mostram: caminho, ligação ou cena.
 * Caderno, resumo, ficha, post-it, quadro e checklist repetem a aula em outro formato; continuam no Estudo Visual.
 * Valor: trecho do título da parte da aula em que o desenho aparece (uma vez só).
 */
export const DRAWINGS: Record<string, string> = {
  "nc-mapa-port-funcoes-se": "Funções do “se”",
  "nc-postit-port-se-conjuncoes": "Conjunções: integrante, condicional e causal",
  "nc-postit-port-se-pronomes": "Reflexivo, recíproco e verbo pronominal",
  "nc-postit-port-se-concordancia": "O “se” e a concordância verbal",
  "nc-postit-port-se-passiva": "Voz passiva: quem recebe a ação?",
  "nc-mnemonico-const-fundamentos-republica": "o que cada artigo quer dizer",
  "nc-mnemonico-const-objetivos-fundamentais": "Art. 3º",
  "nc-mnemonico-const-relacoes-internacionais": "Art. 4º",
  "nc-mapa-const-remedios-qual-cabe": "Remédios constitucionais: o que cada um faz",
  "nc-mnemonico-const-clausulas-petreas": "Cláusulas pétreas",
  "nc-mnemonico-const-limpe-socidivaplu": "Aprofundando a Administração Pública",
  "nc-mnemonico-const-ricci-p": "Perda ou suspensão de direitos políticos",
  "nc-mnemonico-const-idade-minima": "Condições de elegibilidade",
  "nc-historia-const-ricci-p-casos": "Perda ou suspensão de direitos políticos",
  "nc-mnemonico-const-formal-de-pedra": "Classificação da Constituição de 1988",
  "nc-arq-pcac-conc-mapa": "Princípios e atributos",
  "nc-arq-ciclo-fluxograma": "Três idades",
  "nc-arq-gest-fluxo": "Protocolo e controle",
  "nc-arq-pres-riscos": "Agentes de deterioração",
  "nc-arq-pcac-info-mapa": "Recuperação da informação",
  "claude-arquivologia-descarte-papel-digitalizado-fluxo": "Digitalização de documentos",
  "claude-arquivologia-documento-digital-conceitual": "Conceitos fundamentais",
  "claude-arquivologia-descricao-arquivistica-mapa": "Instrumentos de pesquisa",
  "claude-arquivologia-nobrade-obrigatorios-palacio": "NOBRADE",
  "nc-mapa-concordancia-nominal": "Concordância nominal",
  "nc-mapa-crase": "Quando HÁ crase",
  "nc-mapa-port-substantivacao": "As dez classes",
  "nc-mapa-port-mesoclise": "Mesóclise",
  "nc-historia-art5-domicilio": "Casa e sigilo",
  "nc-mapa-administracao-publica": "Administração indireta",
  "nc-mnemonico-dadm-comfifomob": "Os 5 elementos explicados",
  "nc-mnemonico-dadm-pati": "Atributos (macete PATI)",
  "nc-comparativo-dadm-vinculado-discricionario": "Classificações que caem",
  "nc-mnemonico-dadm-limpe-exemplos": "Aprofundando os princípios",
  "nc-mnemonico-adm-ppa-ldo-loa": "Planejamento na administração pública",
  "nc-mnemonico-dadm-oito-macetes-1": "Macetes de concurseiro",
  "nc-mnemonico-dadm-ex-tunc-ex-nunc": "Anular x revogar",
  "nc-mnemonico-dadm-oito-macetes-2": "Resumo para revisão",
  "nc-mnemonico-const-liberdade-associacao": "Liberdades e vida privada",
  "nc-resumo-const-racismo": "Garantias penais e processuais",
  "nc-mnemonico-const-acao-popular-papa": "Macetes de concurseiro",
  "nc-resumo-dadm-lia-tres-tipos": "Os três tipos",
  "nc-mnemonico-dadm-dihirepo": "Um por um, com exemplo",
  "nc-mnemonico-dadm-pao-doce": "Espécies mais cobradas",
  "nc-mnemonico-dadm-improbidade-paris": "Sanções do art. 12",
  "nc-mnemonico-port-poco-sapo": "Orações subordinadas: com o que se confundem",
  "nc-mapa-dadm-extincao-atos": "Aprofundando os atos",
  "nc-mapa-dadm-orgaos-posicao": "Aprofundando a organização administrativa",
  "nc-mapa-dadm-orgaos-estrutura-atuacao": "Aprofundando a organização administrativa",
  "nc-comparativo-dadm-desconcentracao-descentralizacao": "desconcentração",
  "nc-mapa-dadm-desconcentracao-descentralizacao": "desconcentração",
  "nc-mapa-conectivos": "conectivos",
  "nc-mapa-penal-imputabilidade": "Culpabilidade",
  "claude-analise-relatorio-palacio": "Estrutura de um relatório",
};
export const isDrawing = (card: Pick<VisualCard, "id" | "image">) => !!card.image && card.id in DRAWINGS;
/** Peças com destino na aula que não entram no painel Desenho: interativas ou com cena já mostrada por outro desenho. */
const INTERACTIVE_SECTIONS: Record<string, string> = {
  "nc-resumo-dadm-seis-poderes": "Um por um, com exemplo",
  "nc-mnemonico-dadm-cenora": "Um por um, com exemplo",
  "nc-comparativo-dadm-pati-tres-atos": "Atributos (macete PATI)",
  "nc-historia-dadm-pati-fiscaliza": "Atributos (macete PATI)",
  "nc-resumo-const-pedra-exemplos": "Classificação da Constituição de 1988",
  "nc-mnemonico-const-sigilo-comunicacoes": "Casa e sigilo",
  "nc-mnemonico-const-assina-responde": "Liberdades e vida privada",
  "nc-mnemonico-const-liberdade-reuniao": "Liberdades e vida privada",
  "nc-resumo-const-acao-popular-passos": "Remédios constitucionais: o que cada um faz",
  "nc-resumo-const-remedios-farmacia": "Remédios constitucionais: o que cada um faz",
  "nc-resumo-const-remedios-pista-exemplo": "Remédios constitucionais: o que cada um faz",
  "nc-comparativo-port-funcoes-se": "Funções do “se”",
  "nc-ficha-port-funcoes-se": "Funções do “se”",
  "nc-exemplo-port-se-concordancia": "Voz passiva: quem recebe a ação?",
};
export const lessonSection = (id: string) => DRAWINGS[id] ?? INTERACTIVE_SECTIONS[id];
/** Trecho de destino da peça, mesmo depois de uma revisão que mude a ordem da aula. */
export const drawingPart = (id: string, labels: string[]) => labels.findIndex((label) => label.includes(lessonSection(id) ?? "\0"));
