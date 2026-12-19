import * as React from "react";
import { createIsolatedSupabaseClient, supabase } from "@/integrations/supabase/client";

/** E-mail do dono da plataforma (mesmo critério da área administrativa e da função no banco). */
export const PLATFORM_OWNER_EMAIL = "francdenisbr@gmail.com";

const EVENT = "norte:visual-removals";
let cache: Set<string> | null = null;

async function loadRemoved(): Promise<Set<string>> {
  const { data, error } = await (supabase as any).from("visual_piece_removals").select("piece_id");
  if (error || !Array.isArray(data)) return cache ?? new Set();
  cache = new Set((data as { piece_id: string }[]).map((row) => row.piece_id));
  return cache;
}

/** Ids das peças excluídas pelo dono; vazio enquanto carrega ou se a tabela ainda não existe. */
export function useRemovedVisualPieces(): Set<string> {
  const [removed, setRemoved] = React.useState<Set<string>>(() => cache ?? new Set());
  React.useEffect(() => {
    let alive = true;
    const refresh = () => void loadRemoved().then((set) => alive && setRemoved(new Set(set)));
    refresh();
    window.addEventListener(EVENT, refresh);
    return () => {
      alive = false;
      window.removeEventListener(EVENT, refresh);
    };
  }, []);
  return removed;
}

/** Verdadeiro só para a conta do dono; o banco repete a checagem ao excluir. */
export function useIsPlatformOwner(): boolean {
  const [owner, setOwner] = React.useState(false);
  React.useEffect(() => {
    let alive = true;
    const check = (email?: string | null) => alive && setOwner(email?.toLowerCase() === PLATFORM_OWNER_EMAIL);
    void supabase.auth.getUser().then(({ data }) => check(data.user?.email));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => check(session?.user?.email));
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);
  return owner;
}

export type RemoveResult = { ok: true } | { ok: false; reason: "password" | "forbidden" | "failed" };

/** Confere a senha do dono em um cliente isolado (sem trocar a sessão) e só então exclui a peça. */
export async function removeVisualPieceAsOwner(
  piece: { id: string; image: string; back?: string | undefined },
  password: string,
): Promise<RemoveResult> {
  const { data: current } = await supabase.auth.getUser();
  const email = current.user?.email?.toLowerCase();
  if (email !== PLATFORM_OWNER_EMAIL) return { ok: false, reason: "forbidden" };
  const isolated = createIsolatedSupabaseClient("norte-owner-reauth");
  const { error: authError } = await isolated.auth.signInWithPassword({ email, password });
  void isolated.auth.signOut().catch(() => undefined);
  if (authError) return { ok: false, reason: "password" };
  const { error } = await (supabase as any).rpc("remove_visual_piece", {
    p_piece_id: piece.id,
    p_image_path: piece.image,
    p_back_path: piece.back ?? null,
  });
  if (error) return { ok: false, reason: error.code === "42501" ? "forbidden" : "failed" };
  cache = null;
  window.dispatchEvent(new Event(EVENT));
  return { ok: true };
}
