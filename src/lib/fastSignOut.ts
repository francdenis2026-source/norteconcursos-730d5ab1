import { supabase } from "@/integrations/supabase/client";
import { flushStudyClock, stopStudyClock } from "@/lib/studyClock";
import { clearCatalogCache } from "@/lib/catalogCache";

/** Espera a promessa até `ms`; passado o prazo, segue sem travar a saída. */
const within = (p: Promise<unknown>, ms: number) =>
  Promise.race([p.catch(() => undefined), new Promise((r) => setTimeout(r, ms))]);

/**
 * Saída rápida: grava o tempo de estudo e encerra a sessão com prazo curto,
 * para o botão Sair nunca ficar preso esperando a rede.
 */
export async function fastSignOut(go: () => unknown) {
  await within(flushStudyClock(), 1200);
  stopStudyClock();
  void clearCatalogCache();
  await within(supabase.auth.signOut({ scope: "local" }), 1500);
  await go();
}
