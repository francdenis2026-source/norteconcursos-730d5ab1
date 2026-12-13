/**
 * Registro central do conteúdo didático EMBUTIDO NO CÓDIGO (somente leitura).
 *
 * Hoje parte do material vive fora do banco:
 * - Trilhas guiadas: src/data/tracks/* (TRACKS) — aulas com quiz por disciplina.
 * - Cursos embutidos: UpdatedStudyCollections COURSES (BASE_COURSES +
 *   pcAcCoreStudyCourses + aulas suplementares PC-AC).
 *
 * Este registro é a ponte/fonte única de inventário: o admin lista daqui,
 * com contagens reais calculadas dos próprios dados, sem duplicar números
 * à mão. Nada aqui apaga ou altera conteúdo.
 *
 * Plano de migração (etapa futura, sem perda):
 * 1. Criar tabelas de trilhas/cursos no Supabase (track, lesson, quiz) ou
 *    reaproveitar study_materials com um tipo "trilha", mantendo os ids
 *    atuais das aulas como chave estável para não perder progresso salvo.
 * 2. Script de importação idempotente (upsert por id/slug) a partir deste
 *    registro, conferindo contagens antes/depois.
 * 3. Telas do aluno passam a ler do banco com fallback para o embutido
 *    enquanto a conferência não fecha; só então o código vira legado.
 * 4. Progresso hoje em chaves locais/por tela migra junto, por usuário.
 *
 * O carregamento é dinâmico para o painel admin não baixar o conteúdo
 * embutido inteiro só por abrir a página.
 */

export type EmbeddedContentEntry = {
  kind: "trilha" | "curso";
  id: string;
  title: string;
  discipline: string;
  source: string;
  lessons: number;
  /** Arquivo/módulo onde o conteúdo vive hoje. */
  origin: string;
};

export type EmbeddedContentRegistry = {
  entries: EmbeddedContentEntry[];
  totals: { tracks: number; trackLessons: number; courses: number; courseLessons: number };
};

export async function loadEmbeddedContentRegistry(): Promise<EmbeddedContentRegistry> {
  const [{ TRACKS }, { COURSES }] = await Promise.all([
    import("@/data/tracks"),
    import("@/components/dashboard/UpdatedStudyCollections"),
  ]);
  const trackEntries: EmbeddedContentEntry[] = TRACKS.map((track) => ({
    kind: "trilha",
    id: track.slug,
    title: track.title,
    discipline: track.discipline,
    source: track.source,
    lessons: track.lessons.length,
    origin: "src/data/tracks/",
  }));
  const courseEntries: EmbeddedContentEntry[] = COURSES.map((course) => ({
    kind: "curso",
    id: course.id,
    title: course.title,
    discipline: course.title,
    source: course.origin,
    lessons: course.lessons.length,
    origin: "UpdatedStudyCollections (COURSES) + src/data/pcAc*",
  }));
  return {
    entries: [...trackEntries, ...courseEntries],
    totals: {
      tracks: trackEntries.length,
      trackLessons: trackEntries.reduce((sum, e) => sum + e.lessons, 0),
      courses: courseEntries.length,
      courseLessons: courseEntries.reduce((sum, e) => sum + e.lessons, 0),
    },
  };
}
