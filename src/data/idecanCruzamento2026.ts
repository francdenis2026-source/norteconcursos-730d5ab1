/**
 * Atualização da Inteligência IDECAN com o cruzamento das provas de Polícia Civil de 2026
 * (16 provas, 1.540 questões; 10 provas de agente/investigador). Só contagens e rótulos próprios:
 * nenhum texto de prova de banca é reproduzido.
 */
export const IDECAN_CRUZAMENTO = {
  atualizadoEm: "13/12/2026",
  provasIdecan: [
    { prova: "PC-SC · Agente de Polícia", questoes: 100 },
    { prova: "PC-SC · Escrivão de Polícia", questoes: 100 },
  ],
  disciplinasIdecan: [
    { disciplina: "Informática e TI", questoes: 40 },
    { disciplina: "Língua Portuguesa", questoes: 40 },
    { disciplina: "Raciocínio Lógico-Matemático", questoes: 23 },
    { disciplina: "Direito Penal", questoes: 19 },
    { disciplina: "Direito Processual Penal", questoes: 14 },
    { disciplina: "Direito Constitucional", questoes: 12 },
    { disciplina: "Direito Administrativo", questoes: 12 },
    { disciplina: "Contabilidade e Análise Financeira", questoes: 11 },
    { disciplina: "Direitos Humanos", questoes: 9 },
    { disciplina: "Legislação Institucional e Estatutos", questoes: 8 },
    { disciplina: "Administração Geral e Pública", questoes: 5 },
    { disciplina: "Estatística", questoes: 4 },
    { disciplina: "Legislação Penal Especial", questoes: 3 },
  ],
  assuntosIdecan: [
    { assunto: "Sintaxe (termos e orações)", questoes: 12 },
    { assunto: "Redes, internet e protocolos", questoes: 11 },
    { assunto: "Teoria do crime (fato típico, dolo/culpa, erro)", questoes: 7 },
    { assunto: "Hardware e conceitos gerais", questoes: 7 },
    { assunto: "Segurança da informação, malware e golpes", questoes: 7 },
    { assunto: "Forense digital e investigação cibernética", questoes: 6 },
    { assunto: "Prisões, liberdade provisória e cautelares", questoes: 5 },
    { assunto: "Princípios da Administração Pública", questoes: 5 },
  ],
  /** Todas as provas de agente/investigador de 2026, 10 provas de 7 bancas. */
  panoramaPc2026: [
    { disciplina: "Língua Portuguesa", pct: 15.8 },
    { disciplina: "Noções de Informática", pct: 14.9 },
    { disciplina: "Raciocínio Lógico", pct: 8.7 },
    { disciplina: "Direito Penal", pct: 6.8 },
    { disciplina: "Direito Constitucional", pct: 6.8 },
    { disciplina: "Contabilidade", pct: 6.4 },
    { disciplina: "Direito Administrativo", pct: 6.4 },
    { disciplina: "Processo Penal", pct: 5.9 },
    { disciplina: "Legislação Penal Especial", pct: 5.5 },
    { disciplina: "Estatística", pct: 5.1 },
  ],
  presentesEm10de10: [
    "Interpretação de texto",
    "Redes e internet",
    "Segurança da informação e golpes",
    "Lógica de problemas",
  ],
} as const;
