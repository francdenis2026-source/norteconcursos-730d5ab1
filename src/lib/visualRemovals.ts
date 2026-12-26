import * as React from "react";
import { createIsolatedSupabaseClient, supabase } from "@/integrations/supabase/client";

/** E-mail do dono da plataforma (mesmo critério da área administrativa e da função no banco). */
export const PLATFORM_OWNER_EMAIL = "francdenisbr@gmail.com";

const EVENT = "norte:visual-removals";
let cache: Set<string> | null = null;

async function loadRemoved(): Promise<Set<string>> {
  const { data, error } = await supabase.from("visual_piece_removals").select("piece_id");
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

/**
 * Qualquer aluno pode pedir a exclusão, mas só a senha do administrador é aceita: ela é conferida
 * em um cliente isolado (sem trocar a sessão de quem está usando) e a exclusão roda com a sessão do dono.
 */
export async function removeVisualPieceAsOwner(
  piece: { id: string; image?: string | undefined; back?: string | undefined },
  password: string,
): Promise<RemoveResult> {
  const isolated = createIsolatedSupabaseClient("norte-owner-reauth");
  const { error: authError } = await isolated.auth.signInWithPassword({ email: PLATFORM_OWNER_EMAIL, password });
  if (authError) {
    void isolated.auth.signOut().catch(() => undefined);
    return { ok: false, reason: "password" };
  }
  const { error } = await isolated.rpc("remove_visual_piece", {
    p_piece_id: piece.id,
    // Peça só de texto não tem arquivo, e o banco exige este campo preenchido.
    p_image_path: piece.image ?? "sem-imagem",
    p_back_path: piece.back ?? null,
  });
  void isolated.auth.signOut().catch(() => undefined);
  if (error) return { ok: false, reason: error.code === "42501" ? "forbidden" : "failed" };
  cache = null;
  window.dispatchEvent(new Event(EVENT));
  return { ok: true };
}
