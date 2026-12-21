import { supabase } from "@/integrations/supabase/client";

let owner = "guest";
export function setStorageOwner(userId: string | null) {
  const next = userId || "guest";
  // Posição/estado de widgets guardados só para a sessão de login (ex.: o cronograma
  // flutuante) somem ao trocar de conta ou sair, para voltar ao padrão no próximo login.
  if (next !== owner && typeof window !== "undefined") {
    try {
      for (let i = sessionStorage.length - 1; i >= 0; i -= 1) {
        const key = sessionStorage.key(i);
        if (key?.startsWith("norte:floating-schedule:")) sessionStorage.removeItem(key);
      }
    } catch {
      /* sessionStorage indisponível (modo privado, por exemplo) */
    }
  }
  owner = next;
}
export function userStorageKey(base: string) {
  return `${base}:${owner}`;
}
export function getStorageOwner() {
  return owner;
}
if (typeof window !== "undefined") {
  void supabase.auth
    .getSession()
    .then(({ data }) => setStorageOwner(data.session?.user.id ?? null));
  supabase.auth.onAuthStateChange((_event, session) => setStorageOwner(session?.user.id ?? null));
}
