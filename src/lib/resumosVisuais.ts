/** Resumos em imagem (PNG) guardados em public/media/resumos. Lista fixa: sem consulta ao banco. */
export type ResumoVisual = {
  id: string;
  titulo: string;
  uso: string;
  arquivo: string;
  tema: "Contabilidade";
  versao: "Colorida" | "Escura" | "Imprimir" | "Exercício" | "Respostas" | "Fórmulas";
};

const BASE = "/media/resumos/";

export const RESUMOS_VISUAIS: ResumoVisual[] = [
  { id: "escada-colorida", titulo: "Escada do lucro", uso: "Da receita bruta ao lucro líquido, com o exemplo da padaria.", arquivo: "escada-do-lucro-colorida.png", tema: "Contabilidade", versao: "Colorida" },
  { id: "escada-escura", titulo: "Escada do lucro", uso: "Mesma escada com fundo escuro, para estudar à noite.", arquivo: "escada-do-lucro-escura.png", tema: "Contabilidade", versao: "Escura" },
  { id: "escada-imprimir", titulo: "Escada do lucro", uso: "Preto e branco, gasta pouca tinta para imprimir.", arquivo: "escada-do-lucro-imprimir.png", tema: "Contabilidade", versao: "Imprimir" },
  { id: "exercicio", titulo: "Monte a escada sozinho", uso: "Folha com os resultados em branco para você preencher.", arquivo: "escada-exercicio-em-branco.png", tema: "Contabilidade", versao: "Exercício" },
  { id: "respostas", titulo: "Escada resolvida", uso: "Mesmos números da folha em branco, com as respostas.", arquivo: "escada-exercicio-respostas.png", tema: "Contabilidade", versao: "Respostas" },
  { id: "formulas", titulo: "Fórmulas rápidas do resultado", uso: "As 5 contas que resolvem qualquer questão de lucro.", arquivo: "formulas-rapidas.png", tema: "Contabilidade", versao: "Fórmulas" },
];

export const resumoUrl = (r: ResumoVisual) => BASE + r.arquivo;
export const resumoNomeArquivo = (r: ResumoVisual) =>
  `Norte_Concursos_${r.titulo.replace(/\s+/g, "_")}_${r.versao}.png`;
