import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from '@tanstack/react-router';
import { clearPersistedAuthSession, supabase } from '@/integrations/supabase/client';
import { createAccountSessionMonitor, type AccountSessionState } from '@/lib/accountSession';
import { verifyAccountSession } from '@/lib/accountSessionApi';
import { endIdleSession } from '@/lib/sessionIdle';
import { endFocus } from '@/lib/focusSession';
import { stopStudyClock } from '@/lib/studyClock';
import { SessionVerificationScreen } from './SessionVerificationScreen';
import { clearCatalogCache } from "@/lib/catalogCache";

const OK_KEY = 'nc:session-ok';
const OK_TTL = 30 * 60_000;
function recentlyVerified(sessionKey: string) {
  try {
    const v = JSON.parse(sessionStorage.getItem(OK_KEY) || 'null');
    return !!v && v.k === sessionKey && Date.now() - v.t < OK_TTL;
  } catch { return false; }
}
function rememberVerified(sessionKey: string, ok: boolean) {
  try { if (ok) sessionStorage.setItem(OK_KEY, JSON.stringify({ k: sessionKey, t: Date.now() })); else sessionStorage.removeItem(OK_KEY); } catch { /* ignore */ }
}

export type AccountAccess = { userId: string; sessionKey: string; claim: boolean; accessToken: string };

/** Server ownership is independent of the same-browser tab lock. */
export function AccountSessionGuard({ access, children }: { access: AccountAccess | null; children: ReactNode }) {
  const { pathname } = useLocation();
  const [snapshot, setSnapshot] = useState<{ key: string; state: AccountSessionState } | null>(null);
  const monitor = useRef<ReturnType<typeof createAccountSessionMonitor> | null>(null);
  const currentAccess = useRef(access);
  currentAccess.current = access;
  const state = access ? snapshot?.key === access.sessionKey ? snapshot.state : 'checking' : 'verified';
  // Sessão já confirmada neste aparelho: falha de rede não pode desmontar a tela (perderia o que o aluno estava fazendo).
  const confirmedKey = useRef<string | null>(null);
  if (access && state === 'verified') confirmedKey.current = access.sessionKey;
  useEffect(() => {
    if (!access) return;
    const { userId, sessionKey, claim } = access;
    const session = createAccountSessionMonitor({
      claim,
      verify: (takeover, signal) => {
        const current = currentAccess.current;
        if (!current || current.sessionKey !== sessionKey) throw new Error('Authentication session changed');
        return verifyAccountSession(userId, sessionKey, takeover, signal, current.accessToken);
      },
      publish: state => { if (state !== 'checking') rememberVerified(sessionKey, state === 'verified'); setSnapshot({ key: sessionKey, state }); },
      revoke: () => {
        void endIdleSession({
          // Never write progress under a session that has lost ownership.
          save: async () => {},
          stop: () => { endFocus(); stopStudyClock(); },
          signOut: () => { void clearCatalogCache(); return supabase.auth.signOut({ scope: 'local' }); },
          clear: clearPersistedAuthSession,
          redirect: () => window.location.replace('/auth?reason=another-device'),
        });
      },
    });
    monitor.current = session;
    void session.check(true);
    // Realtime pushes an eviction the instant another device claims the account; the poll below
    // is only a fallback for a dropped channel. Neither needs help from tab-switch or token-refresh
    // churn, which used to force an extra check on every focus/visibilitychange and every silent
    // auto-refresh (itself triggered by focus) — making a mere tab switch look like a logout.
    const channel = supabase.channel(`account-session:${userId}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'active_user_sessions', filter: `user_id=eq.${userId}` }, () => { void session.check(); })
      .subscribe();
    const reconnect = () => { if (document.visibilityState !== 'hidden') void session.check(); };
    const poll = window.setInterval(() => { void session.check(); }, 60_000);
    window.addEventListener('online', reconnect);
    return () => {
      session.dispose(); monitor.current = null;
      void supabase.removeChannel(channel);
      window.clearInterval(poll);
      window.removeEventListener('online', reconnect);
    };
  }, [access?.userId, access?.sessionKey, access?.claim]);
  // Re-checks after a refresh/navigation run in the background when this tab already verified the same session recently: no blocking splash.
  const knownGood = !!access && (confirmedKey.current === access.sessionKey || recentlyVerified(access.sessionKey));
  const optimistic = state === 'checking' && knownGood;
  if (state === 'unavailable' && knownGood) {
    return <>
      {children}
      {/* Aviso discreto: fica acima da barra inferior, não cobre cabeçalho nem barra de status e não captura toques. */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 z-[90] mx-auto flex w-fit max-w-[calc(100vw-24px)] items-center gap-2 rounded-full border border-white/10 bg-slate-900/90 px-3 py-1.5 text-slate-200 shadow-md md:bottom-4"
        style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 84px)", fontSize: 12, lineHeight: 1.3 }}
      >
        <span aria-hidden="true" className="inline-block h-2 w-2 shrink-0 rounded-full bg-amber-400" />
        <span>Conexão instável · seu progresso fica salvo e reconecta sozinho</span>
      </div>
    </>;
  }
  if (pathname === '/' || state === 'verified' || optimistic || (state === 'checking' && (pathname === '/auth' || pathname === '/admin'))) return children;
  return <SessionVerificationScreen state={state} onRetry={() => { void monitor.current?.check(true); }} />;
}
