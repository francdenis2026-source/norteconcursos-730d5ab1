import { canonicalSubject, canonicalTopic } from "@/lib/subjects";
/**
 * Montagem pura do catálogo da Central de mídia (sem React/Supabase, testável em Node puro —
 * ver `scripts/media-catalog-merge.test.mjs`). Quem busca no banco é `mediaStore.ts`.
 *
 * Transição estático → banco (etapa 3 da consolidação do material didático):
 * o mesmo acervo vive nas listas estáticas (`src/data/*Videos.ts`, `mediaCatalog.ts`) e nas
 * tabelas `media_videos`/`media_podcasts`. Antes, qualquer linha ativa no banco fazia o app
 * descartar quase todo o estático (~600 vídeos sumiam). Agora os dois estados são seguros:
 *
 * 1. Banco vazio/indisponível → catálogo estático completo.
 * 2. Banco parcial (importação ainda não aplicada) → união banco + estático, deduplicada por
 *    matéria+assunto+youtube_id (nomes canônicos); em conflito de título/canal, o banco vence.
 * 3. Banco cobrindo o catálogo → banco é a fonte única, sem duplicar o que já foi importado.
 *
 * A aposentadoria total do estático só ocorre no estado 3, medido por `mediaCatalogCoverage`:
 * quando o nº de youtube_ids distintos ativos no banco alcança o nº distinto das listas
 * estáticas. A importação que leva ao estado 3 é a migration
 * `supabase/migrations/20261212210000_import_static_media_catalog.sql` (idempotente).
 * Depois de aplicada e conferida, as listas estáticas podem ser removidas do código numa
 * etapa seguinte; até lá, desativar no admin um vídeo importado pode fazê-lo reaparecer pela
 * cópia estática enquanto a cobertura não se mantiver — é o preço de nunca perder conteúdo.
 */
import { PLAYLISTS, PODCASTS, type Podcast, type VideoPlaylist } from "@/data/mediaCatalog";
import { TOPIC_VIDEOS, type TopicVideo } from "@/data/topicVideos";
import { PCAC_VIDEOS, PCAC_VIDEOS_EXTRA } from "@/data/pcAcVideos";
import { PCAC_EDITAL_VIDEOS } from "@/data/pcAcEditalVideos";
import { PCAC_VIDEO_REFRESH } from "@/data/pcAcVideoRefresh";
import { ENEM_VIDEOS } from "@/data/enemVideos";
import { VIDEO_REFRESH_2026 } from "@/data/videoRefresh2026";
import { VIDEOS_FORA_DO_AR } from "@/data/videosForaDoAr";
import { PCAC_VIDEO_REFRESH_DEC20 } from "@/data/pcAcVideoRefreshDec20";
import { PCAC_VIDEO_LESSON_GAPS } from "@/data/pcAcVideoLessonGaps";

const RECENT_PCAC_IDS = new Set(Object.values(PCAC_VIDEO_REFRESH_DEC20).flatMap(
  (topics) => Object.values(topics).flatMap((videos) => videos.map((video) => video.id)),
));

export interface MediaCatalog {
  /** matéria → assunto → vídeos ("*" = gerais da matéria). */
  topicVideos: Record<string, Record<string, TopicVideo[]>>;
  /** Playlists gerais por disciplina (aba "Videoaulas gratuitas"). */
  playlists: VideoPlaylist[];
  podcasts: Podcast[];
  fromDb: boolean;
  /** De onde veio o catálogo exibido: só estático, união dos dois, ou só banco. */
  source: "static" | "merged" | "db";
}

export interface VideoRow {
  id: string;
  subject: string;
  topic: string;
  youtube_id: string;
  title: string;
  channel: string | null;
  is_playlist: boolean;
  embeddable: boolean;
  status: "ok" | "blocked" | "gone" | "unchecked";
  checked_at: string | null;
  active: boolean;
  sort_order: number;
  created_at: string;
}
export interface PodcastRow {
  id: string;
  title: string;
  subject: string;
  description: string | null;
  audio_url: string;
  audio_path: string | null;
  duration_seconds: number | null;
  active: boolean;
  sort_order: number;
  created_at: string;
}

/** Uma linha do catálogo estático, já no formato de `media_videos` (subject/topic/youtube_id). */
export interface StaticMediaEntry {
  subject: string;
  topic: string;
  youtubeId: string;
  title: string;
  channel?: string;
  embeddable?: false;
  /** Lista de origem, para contagens e para o gerador do SQL de importação. */
  source: string;
}

const TOPIC_SOURCES: Array<[string, Record<string, Record<string, TopicVideo[]>>]> = [
  ["TOPIC_VIDEOS", TOPIC_VIDEOS],
  ["ENEM_VIDEOS", ENEM_VIDEOS],
  ["PCAC_VIDEOS", PCAC_VIDEOS],
  ["PCAC_VIDEOS_EXTRA", PCAC_VIDEOS_EXTRA],
  ["PCAC_EDITAL_VIDEOS", PCAC_EDITAL_VIDEOS],
  ["PCAC_VIDEO_REFRESH", PCAC_VIDEO_REFRESH],
  ["VIDEO_REFRESH_2026", VIDEO_REFRESH_2026],
  ["PCAC_VIDEO_REFRESH_DEC20", PCAC_VIDEO_REFRESH_DEC20],
  ["PCAC_VIDEO_LESSON_GAPS", PCAC_VIDEO_LESSON_GAPS],
];

/** Identidade de um vídeo no catálogo: matéria e assunto canônicos + youtube_id. */
export function mediaEntryKey(subject: string, topic: string, youtubeId: string): string {
  return `${canonicalSubject(subject)}\0${canonicalTopic(topic) ?? "*"}\0${youtubeId}`;
}

/**
 * Todas as linhas estáticas deduplicadas por matéria+assunto+youtube_id (a primeira ocorrência
 * vence — as listas de assunto vêm antes de PLAYLISTS, então o canal delas é preservado).
 * Inclui as playlists gerais como topic "*": é assim que elas entram em `media_videos`.
 */
export function staticMediaEntries(): StaticMediaEntry[] {
  const seen = new Set<string>();
  const entries: StaticMediaEntry[] = [];
  const push = (entry: StaticMediaEntry) => {
    if (VIDEOS_FORA_DO_AR.has(entry.youtubeId)) return;
    const key = mediaEntryKey(entry.subject, entry.topic, entry.youtubeId);
    if (seen.has(key)) return;
    seen.add(key);
    entries.push(entry);
  };
  for (const [source, map] of TOPIC_SOURCES)
    for (const [subject, topics] of Object.entries(map))
      for (const [topic, videos] of Object.entries(topics))
        for (const video of videos)
          push({
            subject,
            topic,
            youtubeId: video.id,
            title: video.title,
            ...(video.channel ? { channel: video.channel } : {}),
            ...(video.embeddable === false ? { embeddable: false as const } : {}),
            source,
          });
  for (const playlist of PLAYLISTS)
    push({
      subject: playlist.discipline,
      topic: "*",
      youtubeId: playlist.id,
      title: playlist.title,
      source: "PLAYLISTS",
    });
  return entries;
}

export const STATIC_MEDIA_ENTRIES: StaticMediaEntry[] = staticMediaEntries();
/** youtube_ids distintos do catálogo estático (um vídeo pode estar em vários assuntos). */
export const STATIC_MEDIA_VIDEO_IDS: ReadonlySet<string> = new Set(
  STATIC_MEDIA_ENTRIES.map((entry) => entry.youtubeId),
);

/**
 * Nome de exibição estável da matéria: quando o banco traz uma matéria que já existe no
 * estático, mantém o nome que o aluno já via ("Raciocínio Lógico", "PC-AC 2026") em vez do
 * nome canônico interno ("Matemática e Raciocínio Lógico", "Pc-ac 2026").
 */
const STATIC_SUBJECT_BY_CANONICAL = new Map<string, string>();
for (const entry of STATIC_MEDIA_ENTRIES) {
  const canonical = canonicalSubject(entry.subject);
  if (!STATIC_SUBJECT_BY_CANONICAL.has(canonical))
    STATIC_SUBJECT_BY_CANONICAL.set(canonical, entry.subject);
}
function displaySubject(raw: string): string {
  const canonical = canonicalSubject(raw);
  return STATIC_SUBJECT_BY_CANONICAL.get(canonical) ?? canonical;
}

export interface MediaCatalogCoverage {
  /** youtube_ids distintos ativos no banco. */
  dbDistinctIds: number;
  /** youtube_ids distintos nas listas estáticas. */
  staticDistinctIds: number;
  /** Quantos ids estáticos já estão no banco. */
  coveredStaticIds: number;
  /** Quantos ids estáticos ainda faltam no banco. */
  missingStaticIds: number;
  /** Banco cobre o catálogo: pode ser a fonte única e o estático aposenta. */
  coversCatalog: boolean;
}

/**
 * Cobertura do catálogo estático pelo banco (função pura).
 * `coversCatalog` quando o banco tem pelo menos tantos youtube_ids distintos quanto o
 * estático — é o que acontece depois da importação idempotente. `coveredStaticIds`/
 * `missingStaticIds` mostram quanto do estático já está lá, para diagnóstico.
 */
export function mediaCatalogCoverage(
  videos: Array<Pick<VideoRow, "youtube_id" | "active">>,
  staticIds: ReadonlySet<string> = STATIC_MEDIA_VIDEO_IDS,
): MediaCatalogCoverage {
  const dbIds = new Set(videos.filter((v) => v.active !== false).map((v) => v.youtube_id));
  let covered = 0;
  for (const id of staticIds) if (dbIds.has(id)) covered++;
  return {
    dbDistinctIds: dbIds.size,
    staticDistinctIds: staticIds.size,
    coveredStaticIds: covered,
    missingStaticIds: staticIds.size - covered,
    coversCatalog: staticIds.size > 0 && covered === staticIds.size,
  };
}

function prioritizeRecentPcac(topicVideos: MediaCatalog["topicVideos"]): void {
  for (const topics of Object.values(topicVideos))
    for (const list of Object.values(topics))
      list.sort((a, b) => Number(RECENT_PCAC_IDS.has(b.id)) - Number(RECENT_PCAC_IDS.has(a.id)));
}

function staticTopicVideos(): MediaCatalog["topicVideos"] {
  const topicVideos: MediaCatalog["topicVideos"] = {};
  for (const entry of STATIC_MEDIA_ENTRIES) {
    if (entry.source === "PLAYLISTS") continue; // playlist geral vive em `playlists`, não no assunto "*"
    const video: TopicVideo = {
      id: entry.youtubeId,
      title: entry.title,
      ...(entry.channel ? { channel: entry.channel } : {}),
      ...(entry.embeddable === false ? { embeddable: false as const } : {}),
    };
    ((topicVideos[entry.subject] ??= {})[entry.topic] ??= []).push(video);
  }
  prioritizeRecentPcac(topicVideos);
  return topicVideos;
}

export const STATIC_CATALOG: MediaCatalog = {
  topicVideos: staticTopicVideos(),
  playlists: PLAYLISTS.map((playlist) => ({ ...playlist })),
  podcasts: PODCASTS.map((podcast) => ({ ...podcast })),
  fromDb: false,
  source: "static",
};

const isPlaylistId = (id: string) => id.startsWith("PL") && id.length > 12;

/**
 * Monta o catálogo exibido a partir das linhas do banco, aplicando a transição descrita no
 * topo do arquivo. Linhas inativas são ignoradas. Nunca duplica matéria+assunto+youtube_id.
 */
export function buildCatalog(videos: VideoRow[], podcasts: PodcastRow[]): MediaCatalog {
  const activeVideos = videos.filter((v) => v.active !== false && !VIDEOS_FORA_DO_AR.has(v.youtube_id));
  const activePodcasts = podcasts.filter((p) => p.active !== false);
  if (!activeVideos.length && !activePodcasts.length) return STATIC_CATALOG;

  const dbOnly = mediaCatalogCoverage(activeVideos).coversCatalog;
  const topicVideos: MediaCatalog["topicVideos"] = dbOnly
    ? {}
    : Object.fromEntries(
        Object.entries(STATIC_CATALOG.topicVideos).map(([subject, topics]) => [
          subject,
          Object.fromEntries(
            Object.entries(topics).map(([topic, list]) => [topic, list.map((v) => ({ ...v }))]),
          ),
        ]),
      );

  // Índice do que já está no catálogo, para o banco substituir em vez de duplicar,
  // e dos baldes matéria/assunto existentes, para o banco cair no nome já exibido.
  const positionByKey = new Map<string, { subject: string; topic: string; index: number }>();
  const bucketByCanonical = new Map<string, { subject: string; topic: string }>();
  for (const [subject, topics] of Object.entries(topicVideos))
    for (const [topic, list] of Object.entries(topics)) {
      bucketByCanonical.set(`${canonicalSubject(subject)}\0${canonicalTopic(topic) ?? "*"}`, {
        subject,
        topic,
      });
      list.forEach((video, index) =>
        positionByKey.set(mediaEntryKey(subject, topic, video.id), { subject, topic, index }),
      );
    }

  const dbPlaylists: VideoPlaylist[] = [];
  const dbPlaylistKeys = new Set<string>();
  for (const row of activeVideos) {
    const canonicalTopicName = canonicalTopic(row.topic) ?? "*";
    const bucket = bucketByCanonical.get(
      `${canonicalSubject(row.subject)}\0${canonicalTopicName}`,
    );
    const subject = bucket?.subject ?? displaySubject(row.subject);
    const topic = bucket?.topic ?? canonicalTopicName;
    const key = mediaEntryKey(row.subject, row.topic, row.youtube_id);
    const existing = positionByKey.get(key);
    if (existing) {
      // Banco vence em título e embeddable; canal só vence quando o banco tem um
      // (canal nulo no banco não apaga o canal conhecido da lista estática).
      const previous = topicVideos[existing.subject]![existing.topic]![existing.index]!;
      topicVideos[existing.subject]![existing.topic]![existing.index] = {
        id: row.youtube_id,
        title: row.title,
        ...(row.channel
          ? { channel: row.channel }
          : previous.channel
            ? { channel: previous.channel }
            : {}),
        ...(row.embeddable ? {} : { embeddable: false as const }),
      };
    } else {
      const list = ((topicVideos[subject] ??= {})[topic] ??= []);
      positionByKey.set(key, { subject, topic, index: list.length });
      if (!bucket)
        bucketByCanonical.set(`${canonicalSubject(row.subject)}\0${canonicalTopicName}`, {
          subject,
          topic,
        });
      list.push({
        id: row.youtube_id,
        title: row.title,
        ...(row.channel ? { channel: row.channel } : {}),
        ...(row.embeddable ? {} : { embeddable: false as const }),
      });
    }
    if (row.topic === "*" && (row.is_playlist || isPlaylistId(row.youtube_id))) {
      const playlistKey = `${canonicalSubject(row.subject)}\0${row.youtube_id}`;
      if (!dbPlaylistKeys.has(playlistKey)) {
        dbPlaylistKeys.add(playlistKey);
        dbPlaylists.push({ id: row.youtube_id, title: row.title, discipline: subject });
      }
    }
  }

  // Priorizar a nova curadoria também quando o banco for a fonte única.
  prioritizeRecentPcac(topicVideos);

  // Playlists: no estado de união, as estáticas continuam e as do banco substituem pelo
  // id+matéria (banco vence no título); depois da importação, só as do banco.
  let playlists: VideoPlaylist[];
  if (dbOnly) {
    playlists = dbPlaylists;
  } else {
    playlists = STATIC_CATALOG.playlists.map((playlist) => ({ ...playlist }));
    const indexByKey = new Map(
      playlists.map((playlist, index) => [
        `${canonicalSubject(playlist.discipline)}\0${playlist.id}`,
        index,
      ]),
    );
    for (const playlist of dbPlaylists) {
      const key = `${canonicalSubject(playlist.discipline)}\0${playlist.id}`;
      const index = indexByKey.get(key);
      if (index === undefined) {
        indexByKey.set(key, playlists.length);
        playlists.push(playlist);
      } else {
        playlists[index] = playlist;
      }
    }
  }

  return {
    topicVideos,
    playlists,
    // Podcasts estáticos hoje são vazios; se um dia houver e o banco ainda não tiver
    // nenhum, eles continuam visíveis em vez de sumirem na transição.
    podcasts: activePodcasts.length
      ? activePodcasts.map((p) => ({
          id: p.id,
          title: p.title,
          discipline: displaySubject(p.subject),
          src: p.audio_url,
          ...(p.description ? { description: p.description } : {}),
        }))
      : STATIC_CATALOG.podcasts.map((podcast) => ({ ...podcast })),
    fromDb: true,
    source: dbOnly ? "db" : "merged",
  };
}
