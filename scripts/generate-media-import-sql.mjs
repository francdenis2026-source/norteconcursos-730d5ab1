// Gera a migration que importa o catálogo estático de mídia para `media_videos`
// (etapa 3 da consolidação do material didático: mídia única).
//
// Uso: node --import ./scripts/alias.mjs scripts/generate-media-import-sql.mjs
//
// A fonte é a mesma do app (`staticMediaEntries`, deduplicada por
// matéria+assunto+youtube_id), então o SQL nunca diverge das listas exibidas.
// O insert é idempotente (`on conflict (subject, topic, youtube_id) do nothing`):
// rodar de novo, ou com os seeds antigos já aplicados, não duplica nem sobrescreve
// título/canal que o admin já tenha corrigido no banco.
// `is_playlist` não entra: é coluna gerada. `status`/`checked_at` ficam no padrão
// ('unchecked'/null): esta importação não reconferiu os vídeos no YouTube.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { staticMediaEntries } from "@/lib/mediaCatalogMerge";
import { TOPIC_VIDEOS } from "@/data/topicVideos";
import { ENEM_VIDEOS } from "@/data/enemVideos";
import { PCAC_VIDEOS, PCAC_VIDEOS_EXTRA } from "@/data/pcAcVideos";
import { PCAC_EDITAL_VIDEOS } from "@/data/pcAcEditalVideos";
import { PLAYLISTS, PODCASTS } from "@/data/mediaCatalog";

const OUT = path.resolve(
  import.meta.dirname,
  "../supabase/migrations/20261212210000_import_static_media_catalog.sql",
);
const SORT_ORDER_BASE = 2000; // depois dos seeds antigos (sort_order até ~1090)
const BATCH = 200;

const rawBySource = {};
for (const [name, map] of Object.entries({
  TOPIC_VIDEOS,
  ENEM_VIDEOS,
  PCAC_VIDEOS,
  PCAC_VIDEOS_EXTRA,
  PCAC_EDITAL_VIDEOS,
}))
  rawBySource[name] = Object.values(map).reduce(
    (n, topics) => n + Object.values(topics).reduce((m, videos) => m + videos.length, 0),
    0,
  );
rawBySource.PLAYLISTS = PLAYLISTS.length;

const entries = staticMediaEntries();
const distinctIds = new Set(entries.map((e) => e.youtubeId)).size;
const rawTotal = Object.values(rawBySource).reduce((a, b) => a + b, 0);
const keptBySource = {};
for (const e of entries) keptBySource[e.source] = (keptBySource[e.source] ?? 0) + 1;

const sqlText = (value) => (value == null ? "null" : `'${String(value).replaceAll("'", "''")}'`);

const lines = [
  "-- Importação do catálogo estático de mídia para media_videos (mídia única, etapa 3).",
  "-- Gerado por scripts/generate-media-import-sql.mjs a partir das listas do app",
  "-- (src/data/topicVideos.ts, enemVideos.ts, pcAcVideos.ts, pcAcEditalVideos.ts, mediaCatalog.ts).",
  "-- Não editar à mão: altere as listas e rode o gerador de novo.",
  "--",
  `-- Contagens na geração: ${rawTotal} linhas brutas nas listas, ${entries.length} após deduplicar`,
  `-- por (subject, topic, youtube_id) (${rawTotal - entries.length} repetidas removidas),`,
  `-- ${distinctIds} youtube_ids distintos. Podcasts estáticos: ${PODCASTS.length} (nada a importar).`,
  "--",
  "-- Idempotente: on conflict do nothing — pode rodar de novo e convive com os seeds",
  "-- antigos (20261004100000, 20261004120000, 20261109150000, 20261109210000) sem duplicar",
  "-- nem sobrescrever correções feitas no Admin → Central de mídia.",
  "-- is_playlist é coluna gerada (fora do insert); status fica 'unchecked' porque esta",
  "-- importação não reconferiu os vídeos no YouTube. sort_order a partir de 2000 preserva",
  "-- a ordem das listas depois das linhas que já existiam.",
  "--",
  "-- Depois de aplicada, o banco cobre o catálogo e o app passa a usá-lo como fonte única",
  "-- (ver mediaCatalogCoverage em src/lib/mediaCatalogMerge.ts). Antes dela, o app mostra",
  "-- a união banco + estático deduplicada, então aplicar depois não perde nem duplica nada.",
  "",
];

for (let start = 0; start < entries.length; start += BATCH) {
  const batch = entries.slice(start, start + BATCH);
  lines.push(
    "insert into public.media_videos (subject, topic, youtube_id, title, channel, embeddable, active, sort_order) values",
  );
  batch.forEach((entry, i) => {
    const sortOrder = SORT_ORDER_BASE + start + i;
    const row = [
      sqlText(entry.subject),
      sqlText(entry.topic),
      sqlText(entry.youtubeId),
      sqlText(entry.title),
      sqlText(entry.channel ?? null),
      entry.embeddable === false ? "false" : "true",
      "true",
      String(sortOrder),
    ].join(", ");
    lines.push(`  (${row})${i === batch.length - 1 ? "" : ","}`);
  });
  lines.push("on conflict (subject, topic, youtube_id) do nothing;", "");
}

writeFileSync(OUT, lines.join("\n"));
console.log(`escrito: ${path.relative(process.cwd(), OUT)}`);
console.log("bruto por fonte:", rawBySource, "total", rawTotal);
console.log("mantidas por fonte (após dedup):", keptBySource, "total", entries.length);
console.log("repetidas removidas:", rawTotal - entries.length);
console.log("youtube_ids distintos:", distinctIds);
console.log("podcasts estáticos:", PODCASTS.length);
console.log("sem canal:", entries.filter((e) => !e.channel).length);
console.log("embeddable=false:", entries.filter((e) => e.embeddable === false).length);
