// Transição estático → banco da Central de mídia (etapa 3: mídia única).
// Rodar: node --import ./scripts/alias.mjs --test scripts/media-catalog-merge.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import {
  STATIC_CATALOG,
  STATIC_MEDIA_ENTRIES,
  STATIC_MEDIA_VIDEO_IDS,
  buildCatalog,
  mediaCatalogCoverage,
  mediaEntryKey,
} from "@/lib/mediaCatalogMerge";

const row = (over = {}) => ({
  id: crypto.randomUUID(),
  subject: "Direito Penal",
  topic: "*",
  youtube_id: "AAAAAAAAAAA",
  title: "Título do banco",
  channel: "Canal do banco",
  is_playlist: false,
  embeddable: true,
  status: "ok",
  checked_at: null,
  active: true,
  sort_order: 0,
  created_at: "2026-12-12T00:00:00Z",
  ...over,
});

const allVideos = (catalog) =>
  Object.entries(catalog.topicVideos).flatMap(([subject, topics]) =>
    Object.entries(topics).flatMap(([topic, videos]) =>
      videos.map((video) => ({ subject, topic, ...video })),
    ),
  );
const staticCount = allVideos(STATIC_CATALOG).length;

test("banco vazio = catálogo estático completo", () => {
  const catalog = buildCatalog([], []);
  assert.equal(catalog, STATIC_CATALOG);
  assert.equal(catalog.source, "static");
  assert.ok(staticCount > 700, `estático deveria ter centenas de vídeos, tem ${staticCount}`);
  assert.equal(catalog.playlists.length, 20);
});

test("catálogo estático não tem matéria+assunto+youtube_id duplicado", () => {
  const keys = allVideos(STATIC_CATALOG).map((v) => mediaEntryKey(v.subject, v.topic, v.id));
  assert.equal(new Set(keys).size, keys.length);
  const entryKeys = STATIC_MEDIA_ENTRIES.map((e) =>
    mediaEntryKey(e.subject, e.topic, e.youtubeId),
  );
  assert.equal(new Set(entryKeys).size, entryKeys.length);
  assert.equal(STATIC_MEDIA_VIDEO_IDS.size, 878);
  assert.equal(STATIC_MEDIA_ENTRIES.length, 911);
});

test("banco parcial: união deduplicada, banco vence em título/canal, nada some", () => {
  const [first] = STATIC_MEDIA_ENTRIES;
  const catalog = buildCatalog(
    [
      row({
        subject: first.subject,
        topic: first.topic,
        youtube_id: first.youtubeId,
        title: "Título corrigido no admin",
        channel: "Canal corrigido",
      }),
      row({ youtube_id: "BBBBBBBBBBB", title: "Vídeo só do banco" }),
    ],
    [],
  );
  assert.equal(catalog.source, "merged");
  const videos = allVideos(catalog);
  // estático inteiro + 1 vídeo novo do banco; o repetido substitui, não duplica
  assert.equal(videos.length, staticCount + 1);
  const replaced = videos.filter((v) => v.id === first.youtubeId && v.topic === first.topic);
  assert.equal(replaced.length, 1);
  assert.equal(replaced[0].title, "Título corrigido no admin");
  assert.equal(replaced[0].channel, "Canal corrigido");
  assert.ok(videos.some((v) => v.id === "BBBBBBBBBBB"));
  // playlists estáticas continuam visíveis na união
  assert.equal(catalog.playlists.length, 20);
});

test("canal nulo no banco não apaga o canal da lista estática", () => {
  const withChannel = STATIC_MEDIA_ENTRIES.find((e) => e.channel);
  const catalog = buildCatalog(
    [
      row({
        subject: withChannel.subject,
        topic: withChannel.topic,
        youtube_id: withChannel.youtubeId,
        channel: null,
      }),
    ],
    [],
  );
  const found = allVideos(catalog).find(
    (v) => v.id === withChannel.youtubeId && v.topic === withChannel.topic,
  );
  assert.equal(found.channel, withChannel.channel);
});

test("matéria com nome variante no banco cai no balde já exibido, sem duplicar matéria", () => {
  // "Raciocínio Lógico" (estático) e "Matemática e Raciocínio Lógico" (canônico) são a mesma.
  const catalog = buildCatalog(
    [row({ subject: "Matemática e Raciocínio Lógico", topic: "*", youtube_id: "CCCCCCCCCCC" })],
    [],
  );
  assert.ok(catalog.topicVideos["Raciocínio Lógico"]["*"].some((v) => v.id === "CCCCCCCCCCC"));
  assert.equal(catalog.topicVideos["Matemática e Raciocínio Lógico"], undefined);
});

test("cobertura: parcial não aposenta o estático; cobrindo tudo, banco é fonte única", () => {
  const partial = mediaCatalogCoverage([row({ youtube_id: "AAAAAAAAAAA" })]);
  assert.equal(partial.coversCatalog, false);
  assert.equal(partial.staticDistinctIds, STATIC_MEDIA_VIDEO_IDS.size);
  assert.equal(partial.missingStaticIds, partial.staticDistinctIds - partial.coveredStaticIds);

  // Simula a importação aplicada: uma linha ativa por entrada estática.
  const imported = STATIC_MEDIA_ENTRIES.map((entry, i) =>
    row({
      subject: entry.subject,
      topic: entry.topic,
      youtube_id: entry.youtubeId,
      title: entry.title,
      channel: entry.channel ?? null,
      embeddable: entry.embeddable !== false,
      is_playlist: entry.youtubeId.startsWith("PL") && entry.youtubeId.length > 12,
      sort_order: 2000 + i,
    }),
  );
  const coverage = mediaCatalogCoverage(imported);
  assert.equal(coverage.coversCatalog, true);
  assert.equal(coverage.missingStaticIds, 0);
  assert.equal(coverage.dbDistinctIds, STATIC_MEDIA_VIDEO_IDS.size);

  const catalog = buildCatalog(imported, []);
  assert.equal(catalog.source, "db");
  assert.equal(catalog.fromDb, true);
  const videos = allVideos(catalog);
  // Sem duplicar: uma linha por entrada importada (playlists gerais entram no "*").
  assert.equal(videos.length, STATIC_MEDIA_ENTRIES.length);
  const keys = videos.map((v) => mediaEntryKey(v.subject, v.topic, v.id));
  assert.equal(new Set(keys).size, keys.length);
  // As playlists gerais voltam pela regra topic "*" + is_playlist: as 19 de PLAYLISTS
  // mais 3 playlists "*" das listas de assunto (Direito Administrativo, Criminologia,
  // ENEM — Matemática), que no estático só apareciam dentro da matéria.
  assert.equal(catalog.playlists.length, 23);
  for (const playlist of STATIC_CATALOG.playlists)
    assert.ok(catalog.playlists.some((p) => p.id === playlist.id), playlist.id);
  // Nome exibido da matéria se mantém o do estático mesmo vindo só do banco.
  assert.ok(catalog.topicVideos["PC-AC 2026"]);
  assert.ok(catalog.topicVideos["Raciocínio Lógico"]);
});

test("linha inativa não conta para cobertura nem aparece", () => {
  const catalog = buildCatalog([row({ active: false, youtube_id: "DDDDDDDDDDD" })], []);
  assert.equal(catalog, STATIC_CATALOG);
  assert.equal(mediaCatalogCoverage([row({ active: false })]).dbDistinctIds, 0);
});

test("podcast só do banco aparece sem derrubar os vídeos estáticos", () => {
  const catalog = buildCatalog(
    [],
    [
      {
        id: "pod-1",
        title: "Episódio 1",
        subject: "Direito Penal",
        description: null,
        audio_url: "https://example.com/a.mp3",
        audio_path: null,
        duration_seconds: null,
        active: true,
        sort_order: 0,
        created_at: "2026-12-12T00:00:00Z",
      },
    ],
  );
  assert.equal(catalog.source, "merged");
  assert.equal(allVideos(catalog).length, staticCount);
  assert.equal(catalog.podcasts.length, 1);
  assert.equal(catalog.podcasts[0].src, "https://example.com/a.mp3");
});


test("curadoria PC-AC de dezembro aparece antes das aulas anteriores", () => {
  const entries = STATIC_MEDIA_ENTRIES.filter((e) => e.source === "PCAC_VIDEO_REFRESH_DEC20");
  assert.equal(entries.length, 9);
  assert.equal(new Set(entries.map((e) => e.youtubeId)).size, 9);
  const latest = STATIC_CATALOG.topicVideos["Língua Portuguesa"]["Concordância verbal e nominal"];
  assert.equal(latest[0].id, "_K1up6Hsgvk");
  const allRows = [...STATIC_MEDIA_ENTRIES].reverse().map((e) => row({
    subject: e.subject, topic: e.topic, youtube_id: e.youtubeId, title: e.title, channel: e.channel,
  }));
  const dbCatalog = buildCatalog(allRows, []);
  assert.equal(dbCatalog.source, "db");
  const portuguese = Object.entries(dbCatalog.topicVideos["Língua Portuguesa"]).find(
    ([topic]) => mediaEntryKey("Língua Portuguesa", topic, "x") ===
      mediaEntryKey("Língua Portuguesa", "Concordância verbal e nominal", "x")
  )[1];
  assert.equal(portuguese[0].id, "_K1up6Hsgvk");
});

test("aulas que estavam sem vídeo: 18 vídeos, cada tema ligado a uma aula, avisos só de vídeo existente", async () => {
  const { AULA_VIDEOS } = await import("../src/data/aulaVideos.ts");
  const { VIDEO_NOTES } = await import("../src/data/pcAcVideoLessonGaps.ts");
  const entries = STATIC_MEDIA_ENTRIES.filter((e) => e.source === "PCAC_VIDEO_LESSON_GAPS");
  assert.equal(entries.length, 18);
  const ligados = new Set(Object.values(AULA_VIDEOS).flatMap((a) => Object.values(a)).flat().map(([m, t]) => `${m}|${t}`));
  for (const e of entries) assert.ok(ligados.has(`${e.subject}|${e.topic}`), e.topic);
  for (const id of Object.keys(VIDEO_NOTES)) assert.ok(entries.some((e) => e.youtubeId === id), id);
});
