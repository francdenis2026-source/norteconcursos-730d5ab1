/**
 * Vídeos curtos do TikTok, por aula. Só entra vídeo com a fala conferida e aprovado pelo dono da plataforma.
 * O vídeo toca no player oficial do TikTok e o crédito do autor fica sempre à vista.
 */
export type QuickTip = { id: string; user: string; author: string; title: string; seconds: number; /** Ajuste que o aluno precisa ler junto. */ note?: string };

export const DICAS_RAPIDAS: Record<string, QuickTip[]> = {
  arq_conc: [
    { id: "7710615290467355925", user: "concursonamiracp", author: "Concurso na Mira", title: "Princípio da proveniência em uma questão comentada", seconds: 72 },
  ],
  arq_ciclo: [
    { id: "7250942799443463429", user: "focusconcursos", author: "Focus Concursos", title: "O que é a teoria das três idades", seconds: 61 },
    { id: "7491669114793004343", user: "projcaveira", author: "Projeto Caveira", title: "Valor primário e secundário: a pegadinha do arquivo intermediário", seconds: 64 },
    { id: "7707452954055298325", user: "concursonamiracp", author: "Concurso na Mira", title: "Questões comentadas para a PC-AC: idades, transferência e recolhimento", seconds: 1007 },
  ],
  arq_dig: [
    { id: "7429414183206227205", user: "agarotadoarquivo", author: "A Garota do Arquivo", title: "Documento digital e documento digitalizado: qual a diferença", seconds: 53,
      note: "O vídeo chama de “digital” o documento que já nasce em sistema. Na prova, o nome dele é nato-digital. O digitalizado também é um documento digital, só que feito a partir do papel." },
  ],
  arq_info: [
    { id: "7530363777133415686", user: "vitor.memoria", author: "Vitor Memória", title: "Macete dos prazos de sigilo: 25, 15 e 5 anos", seconds: 55 },
    { id: "7179552726290795781", user: "eronprofessor", author: "Eron Professor", title: "Lei 8.159, art. 18: pegadinhas sobre o Arquivo Nacional", seconds: 184 },
  ],
};

export const tipUrl = (tip: QuickTip) => `https://www.tiktok.com/@${tip.user}/video/${tip.id}`;
export const tipLength = (seconds: number) => {
  const minutes = Math.floor(seconds / 60), rest = seconds % 60;
  return minutes ? `${minutes} min${rest ? ` ${rest} s` : ""}` : `${rest} s`;
};
