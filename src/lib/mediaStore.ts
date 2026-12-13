/**
 * Catálogo da Central de mídia lido do banco (tabelas `media_videos` e `media_podcasts`, geridas por
 * Admin → Central de mídia). A montagem/transição estático↔banco fica em `mediaCatalogMerge.ts`
 * (pura e testável): banco vazio ou indisponível mostra o catálogo estático completo, banco
 * parcial mostra a união deduplicada e banco cobrindo o catálogo vira a fonte única.
 */
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  STATIC_CATALOG,
  buildCatalog,
  type MediaCatalog,
  type PodcastRow,
  type VideoRow,
} from "@/lib/mediaCatalogMerge";

export {
  STATIC_CATALOG,
  STATIC_MEDIA_ENTRIES,
  STATIC_MEDIA_VIDEO_IDS,
  buildCatalog,
  mediaCatalogCoverage,
  mediaEntryKey,
  staticMediaEntries,
  type MediaCatalog,
  type MediaCatalogCoverage,
  type PodcastRow,
  type StaticMediaEntry,
  type VideoRow,
} from "@/lib/mediaCatalogMerge";

export const MEDIA_KEY = ["media-catalog"] as const;

export async function fetchMediaCatalog(): Promise<MediaCatalog> {
  try {
    const [v, p] = await Promise.all([
      supabase.from("media_videos").select("*").eq("active", true).order("sort_order").limit(5000),
      supabase
        .from("media_podcasts")
        .select("*")
        .eq("active", true)
        .order("sort_order")
        .limit(1000),
    ]);
    const videos = v.error ? [] : ((v.data ?? []) as VideoRow[]);
    const podcasts = p.error ? [] : ((p.data ?? []) as PodcastRow[]);
    // Tabela ausente, vazia (ex.: visitante sem permissão) ou banco fora do ar:
    // buildCatalog devolve o estático completo; com linhas parciais, a união deduplicada.
    if (!videos.length && !podcasts.length) return STATIC_CATALOG;
    return buildCatalog(videos, podcasts);
  } catch {
    return STATIC_CATALOG;
  }
}

export function useMediaCatalog() {
  const q = useQuery({ queryKey: MEDIA_KEY, queryFn: fetchMediaCatalog, staleTime: 5 * 60_000 });
  // Enquanto o banco responde (ou se estiver lento/fora do ar) mostra o catálogo padrão do app.
  return { catalog: q.data ?? STATIC_CATALOG, isLoading: q.isPending };
}

/** Extrai o id de um vídeo ou playlist de um link do YouTube (ou aceita o id puro). */
export function parseYoutube(input: string): { id: string; isPlaylist: boolean } | null {
  const text = input.trim();
  if (!text) return null;
  const plain = text.match(/^[A-Za-z0-9_-]{11}$/);
  if (plain) return { id: text, isPlaylist: false };
  const list = text.match(/[?&]list=(PL[A-Za-z0-9_-]{10,})/);
  const video = text.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  if (list && !video) return { id: list[1]!, isPlaylist: true };
  if (video) return { id: video[1]!, isPlaylist: false };
  if (list) return { id: list[1]!, isPlaylist: true };
  if (/^PL[A-Za-z0-9_-]{10,}$/.test(text)) return { id: text, isPlaylist: true };
  return null;
}

export interface OEmbedResult {
  status: "ok" | "blocked" | "gone";
  title?: string;
  channel?: string;
}

/** Confere no YouTube (oEmbed): 200 = disponível; 401/403 = não permite exibir fora do YouTube; 404/400 = removido. */
export async function checkYoutube(id: string): Promise<OEmbedResult | null> {
  const playlist = id.startsWith("PL") && id.length > 12;
  const url = playlist
    ? `https://www.youtube.com/playlist?list=${id}`
    : `https://www.youtube.com/watch?v=${id}`;
  try {
    const r = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`,
    );
    if (r.ok) {
      const j = (await r.json()) as { title?: string; author_name?: string };
      return {
        status: "ok",
        ...(j.title ? { title: j.title } : {}),
        ...(j.author_name ? { channel: j.author_name } : {}),
      };
    }
    if (r.status === 401 || r.status === 403) return { status: "blocked" };
    if (r.status === 404 || r.status === 400) return { status: "gone" };
    return null;
  } catch {
    return null; // sem rede / bloqueado: não altera o status
  }
}
