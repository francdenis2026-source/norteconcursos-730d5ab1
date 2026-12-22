import { useSyncExternalStore } from "react";
import { createClient, type RealtimeChannel } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "@/integrations/supabase/client";
import { isPlaylistId } from "@/lib/arsenal";
import { trackVideoWatch } from "@/lib/videoClock";
import { readScreen, topIndex, type ScreenText } from "./tvMirror";
import { cleanTvCode, splitItems, tvTopic, type TvState } from "./tvProtocol";

/** Ligação deste aparelho com a TV. Vive fora do React: trocar de área não derruba a conexão. */
export interface CastVideo { id: string; title: string; subject: string; topic?: string | undefined }
interface Snapshot {
  open: boolean;
  status: "off" | "connecting" | "on" | "lost";
  code: string;
  error: string;
  tv: TvState | null;
  /** Quando o último estado chegou: a posição do vídeo anda a partir daí. */
  at: number;
  video: CastVideo | null;
  /** Vídeo escolhido antes de conectar: segue assim que a TV responder. */
  waiting: string;
  follow: boolean;
  pageTitle: string;
}
const START: Snapshot = { open: false, status: "off", code: "", error: "", tv: null, at: 0, video: null, waiting: "", follow: false, pageTitle: "" };
const CODE_KEY = "norte:tv-code";
const PENDING_KEY = "norte:tv-pending";

let snap = START;
const listeners = new Set<() => void>();
const set = (next: Partial<Snapshot>) => { snap = { ...snap, ...next }; listeners.forEach((fn) => fn()); };
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
export const useTv = () => useSyncExternalStore(subscribe, () => snap, () => START);
export const tvNow = () => snap;

const keep = (key: string, value: string | null) => {
  try { if (value === null) sessionStorage.removeItem(key); else sessionStorage.setItem(key, value); } catch { /* sem armazenamento */ }
};
const kept = (key: string) => { try { return sessionStorage.getItem(key) ?? ""; } catch { return ""; } };

/** Este aparelho, para a TV reconhecê-lo depois de recarregar a página. */
let self = "";
function deviceId() {
  if (self) return self;
  const KEY = "norte:tv-device";
  try { self = localStorage.getItem(KEY) ?? ""; } catch { /* sem armazenamento */ }
  if (!self) {
    self = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
    try { localStorage.setItem(KEY, self); } catch { /* vale só nesta visita */ }
  }
  return self;
}

let client: ReturnType<typeof createClient> | null = null;
let channel: RealtimeChannel | null = null;
let timer = 0;
let queued: (() => void) | null = null;

function send(message: Record<string, unknown>) {
  void channel?.send({ type: "broadcast", event: "tv", payload: { ...message, from: deviceId() } });
}

export function connectTv(raw: string) {
  const code = cleanTvCode(raw);
  if (!code) return set({ error: "O código tem 6 letras e números. Confira na tela da TV." });
  closeChannel();
  // Cliente próprio: o canal da TV não carrega a sessão da conta.
  client ??= createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "norte-tv" } });
  set({ status: "connecting", code, error: "", tv: null });
  timer = window.setTimeout(() => fail("A TV não respondeu. Confira o código e se a página continua aberta nela."), 10_000);
  const mine = client.channel(tvTopic(code), { config: { broadcast: { self: false } } });
  channel = mine;
  mine.on("broadcast", { event: "tv" }, ({ payload }) => { if (mine === channel) receive(payload as TvState); })
    .subscribe((status) => {
      if (mine !== channel) return;
      if (status === "SUBSCRIBED") send({ t: "hello" });
      else if (snap.status === "on") set({ status: "lost" });
    });
}
function fail(error: string) {
  closeChannel();
  keep(CODE_KEY, null);
  set({ status: "off", code: "", error, tv: null });
}
function closeChannel() {
  window.clearTimeout(timer);
  if (channel && client) void client.removeChannel(channel);
  channel = null;
}
function receive(message: TvState | { t: "ready" } | { t: "busy"; to: string } | { t: "bye"; to: string }) {
  // A página da TV foi recarregada: apresenta-se de novo.
  if (message.t === "ready") return send({ t: "hello" });
  if (message.to !== deviceId()) return;
  if (message.t === "busy") return fail("Esta TV já está com outro aparelho. Na TV, escolha Conectar outro aparelho.");
  if (message.t === "bye") return disconnectTv("A TV encerrou a conexão.", false);
  window.clearTimeout(timer);
  const first = snap.status !== "on";
  if (first) keep(CODE_KEY, snap.code);
  if (message.view !== "page" && snap.follow && snap.tv?.view === "page") stopFollow();
  set({ status: "on", error: "", tv: message, at: Date.now(), ...(message.view === "video" ? {} : { video: null }) });
  if (!first) return;
  if (queued) { const run = queued; queued = null; set({ waiting: "" }); run(); }
  // Conectou: a TV já passa a mostrar o que está aberto aqui, sem outro toque. Aula em andamento continua.
  else if (message.view !== "video") mirrorScreen();
}
export function disconnectTv(error = "", tell = true) {
  if (tell) send({ t: "bye" });
  stopFollow();
  closeChannel();
  keep(CODE_KEY, null);
  queued = null;
  set({ ...START, open: snap.open, error });
}

export const openTv = () => set({ open: true });
export const closeTv = () => { queued = null; set({ open: false, error: "", waiting: "" }); };

/** Guarda o código do endereço (?tv=…), lido pela câmera, até a pessoa entrar na conta. */
export function rememberTvCode(search: string) {
  const code = cleanTvCode(new URLSearchParams(search).get("tv"));
  if (code) keep(PENDING_KEY, code);
  return !!(code || kept(PENDING_KEY));
}
/** Chamado quando o painel abre: conecta pelo código da câmera ou retoma a TV desta aba. */
export function resumeTv() {
  if (snap.status !== "off") return;
  const pending = kept(PENDING_KEY);
  keep(PENDING_KEY, null);
  if (pending) {
    set({ open: true });
    connectTv(pending);
  } else if (kept(CODE_KEY)) connectTv(kept(CODE_KEY));
}

/* ---------- vídeo ---------- */
export function castVideo(video: CastVideo, pos = 0) {
  const run = () => {
    stopFollow();
    set({ video });
    send({ t: "video", id: video.id, list: isPlaylistId(video.id), title: video.title, pos });
  };
  set({ open: true });
  if (snap.status === "on") run();
  else { queued = run; set({ waiting: video.title }); }
}
export const tvCommand = (c: "play" | "pause" | "seek" | "rate" | "volume" | "mute", v?: number | boolean) => {
  const video = snap.tv?.video;
  if (video && typeof v === "number" && (c === "seek" || c === "volume")) {
    set({ at: Date.now(), tv: { ...snap.tv!, video: { ...video, [c === "seek" ? "pos" : "volume"]: v } } });
  }
  send({ t: "cmd", c, v });
};
export const tvStop = () => { stopFollow(); send({ t: "stop" }); };
/** Posição estimada entre um aviso e outro da TV. */
export function tvPosition(s: Snapshot, now = Date.now()) {
  const v = s.tv?.video;
  if (!v) return 0;
  const run = v.status === "playing" ? Math.min(15, (now - s.at) / 1000) * v.rate : 0;
  return Math.min(v.dur || Infinity, v.pos + run);
}
// O tempo assistido na TV conta como estudo, com a mesma regra do player da plataforma.
if (typeof window !== "undefined") window.setInterval(() => {
  const v = snap.tv?.video;
  if (snap.status === "on" && snap.video && v?.status === "playing" && Date.now() - snap.at < 12_000)
    trackVideoWatch({ videoId: snap.video.id, title: snap.video.title, subject: snap.video.subject, topic: snap.video.topic ?? null }, 1);
}, 1000);

/* ---------- texto ---------- */
let watcher: MutationObserver | null = null;
let last = "";
let nodes: Element[] = [];
let place = -1;
let debounce = 0;
let scrollTimer = 0;
let pageId = 0;

function sendScreen(screen: ScreenText) {
  const { nodes: seen, items, ...head } = screen;
  nodes = seen;
  const body = JSON.stringify([head, items]);
  if (body === last) return;
  last = body;
  place = -1;
  const parts = splitItems(items);
  const id = `${Date.now()}-${++pageId}`;
  parts.forEach((list, part) => send({ t: "page", id, part, parts: parts.length, items: list, ...head }));
  set({ pageTitle: head.title });
  window.setTimeout(sendPlace, 150);
}
function sendPlace() {
  if (!nodes.length) return;
  const i = topIndex(nodes);
  if (i !== place) { place = i; send({ t: "goto", i }); }
}
const onScroll = () => {
  if (scrollTimer) return;
  scrollTimer = window.setTimeout(() => { scrollTimer = 0; sendPlace(); }, 250);
};
function stopFollow() {
  watcher?.disconnect();
  watcher = null;
  window.clearTimeout(debounce);
  debounce = 0;
  document.removeEventListener("scroll", onScroll, true);
  document.removeEventListener("change", refresh, true);
  last = "";
  nodes = [];
  if (snap.follow) set({ follow: false });
}
/** Mostra o texto aberto e passa a acompanhar: nova questão, novo artigo ou rolagem aparecem na TV. */
export function mirrorScreen(): boolean {
  const screen = readScreen();
  stopFollow();
  if (screen) sendScreen(screen);
  set({ follow: true, video: null });
  watcher = new MutationObserver(refresh);
  watcher.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["data-state", "hidden", "open", "data-pane", "data-on", "aria-pressed", "aria-current", "aria-selected"] });
  document.addEventListener("scroll", onScroll, true);
  document.addEventListener("change", refresh, true);
  return !!screen;
}
function refresh() {
    if (debounce) return;
    debounce = window.setTimeout(() => {
      debounce = 0;
      const next = readScreen();
      if (next) sendScreen(next);
    }, 500);
}
export const pauseMirror = stopFollow;
export const tvScroll = (d: 1 | -1) => send({ t: "scroll", d });
export const tvSize = (v: number) => send({ t: "size", v: Math.round(v * 10) / 10 });
