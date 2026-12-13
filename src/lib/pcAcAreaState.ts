import { supabase } from "@/integrations/supabase/client";

/** Chaves da área de estudo que pertencem ao aluno e precisam ir para o banco (não só ficar no navegador). */
export const AREA_STATE_KEYS = [
  "pcac_seen",
  "pcac_plan",
  "pcac_plan_done",
  "pcac_marks",
  "pcac_retest",
  "pcac_strike",
  "pcac_skip",
  "pcac_parts",
  "pcac_hb",
  "pcac_cont_off",
] as const;

/** Chaves locais que dependem de quem está logado: limpas se outra conta entrar no mesmo navegador. */
const PER_USER_LOCAL = [...AREA_STATE_KEYS, "pcac_ans", "pcac_log", "pcac_synced", "pcac_prog", "pcac_train"];

export type AreaState = { uid: string; kv: Record<string, { v: string; t: number }> };

export async function loadAreaState(): Promise<AreaState | null> {
  try {
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id;
    if (!uid) return null;
    const { data, error } = await supabase
      .from("pcac_area_state" as never)
      .select("key,value,updated_at")
      .eq("user_id", uid);
    if (error) return { uid, kv: {} };
    const kv: AreaState["kv"] = {};
    for (const r of (data ?? []) as unknown as { key: string; value: string; updated_at: string }[]) {
      kv[r.key] = { v: r.value, t: Date.parse(r.updated_at) || 0 };
    }
    return { uid, kv };
  } catch {
    return null;
  }
}

/** Roda no quadro ANTES da área: separa por conta, traz o que está no banco e avisa o pai a cada mudança. */
export function areaStateBootScript(state: AreaState | null): string {
  const cfg = JSON.stringify({ state, keys: AREA_STATE_KEYS, per: PER_USER_LOCAL }).replace(/</g, "\\u003c");
  return `<script>(function(){try{var C=${cfg};var S=C.state;var L=window.localStorage;var raw=Storage.prototype;var set=raw.setItem,rem=raw.removeItem;
function ts(k){return +(L.getItem("pcac_ts:"+k)||0)}
if(S){var own=L.getItem("pcac_owner");
if(own&&own!==S.uid){C.per.forEach(function(k){rem.call(L,k);rem.call(L,"pcac_ts:"+k)})}
set.call(L,"pcac_owner",S.uid);
C.keys.forEach(function(k){var r=S.kv[k];if(r&&r.t>ts(k)){set.call(L,k,r.v);set.call(L,"pcac_ts:"+k,String(r.t))}
else if(!r){var cur=L.getItem(k);if(cur!=null)send(k,cur,Date.now())}})}
function send(k,v,t){try{window.parent.postMessage({type:"pcac-state",key:k,value:v,t:t},window.location.origin)}catch(e){}}
var watch={};C.keys.forEach(function(k){watch[k]=1});
Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===L&&watch[k]){var t=Date.now();set.call(L,"pcac_ts:"+k,String(t));send(k,String(v),t)}};
Storage.prototype.removeItem=function(k){rem.call(this,k);if(this===L&&watch[k]){var t=Date.now();set.call(L,"pcac_ts:"+k,String(t));send(k,null,t)}};
}catch(e){}})();</script>`;
}

const QUEUE_KEY = "pcac-area-state-pending";
type Pending = Record<string, { v: string | null; t: number }>;
const readQ = (): Pending => {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) || "{}") || {};
  } catch {
    return {};
  }
};
let timer: number | undefined;
let busy = false;

export function queueAreaState(data: unknown) {
  const d = data as { type?: string; key?: unknown; value?: unknown; t?: unknown } | null;
  if (!d || d.type !== "pcac-state" || typeof d.key !== "string") return false;
  if (!(AREA_STATE_KEYS as readonly string[]).includes(d.key)) return true;
  if (d.value !== null && typeof d.value !== "string") return true;
  if (typeof d.value === "string" && d.value.length > 400000) return true;
  const q = readQ();
  q[d.key] = { v: d.value as string | null, t: typeof d.t === "number" ? d.t : Date.now() };
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
  } catch {
    /* sem espaço: segue só na memória do navegador */
  }
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void flushAreaState(), 1500);
  return true;
}

export async function flushAreaState() {
  if (busy) return;
  const q = readQ();
  const keys = Object.keys(q);
  if (!keys.length) return;
  busy = true;
  try {
    const { data } = await supabase.auth.getUser();
    const uid = data.user?.id;
    if (!uid) return;
    for (const k of keys) {
      const item = q[k];
      if (!item) continue;
      const updated_at = new Date(item.t).toISOString();
      const { error } =
        item.v === null
          ? await supabase.from("pcac_area_state" as never).delete().eq("user_id", uid).eq("key", k)
          : await supabase
              .from("pcac_area_state" as never)
              .upsert({ user_id: uid, key: k, value: item.v, updated_at } as never, { onConflict: "user_id,key" });
      if (!error) {
        const cur = readQ();
        if (cur[k] && cur[k].t === item.t) delete cur[k];
        try {
          localStorage.setItem(QUEUE_KEY, JSON.stringify(cur));
        } catch {
          /* ignora */
        }
      }
    }
  } finally {
    busy = false;
  }
}
