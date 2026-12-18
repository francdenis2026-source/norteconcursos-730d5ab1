import { AppShellSkeleton } from "@/components/dashboard/AppShellSkeleton";
import { createFileRoute, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { rememberAfterAuth } from "@/lib/afterAuth";
import { useAuthStatus } from "@/hooks/useDashboard";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/dashboard")({ component: DashboardComponent });

function DashboardComponent() {
  const { user, isLoading, isAuthenticated, error, retry } = useAuthStatus();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const hadSession = useRef(false);
  const retried = useRef(false);
  useEffect(() => {
    if (isAuthenticated && user) hadSession.current = true;
    if (
      !isLoading &&
      !error &&
      (!isAuthenticated || !user) &&
      (pathname === "/dashboard" || pathname.startsWith("/dashboard/"))
    ) {
      // Logo depois do login o estado de autenticação ainda pode estar atrasado em relação à sessão
      // já gravada. Confere a sessão real antes de mandar o aluno embora (evitava pedir o login duas vezes).
      let cancelled = false;
      void supabase.auth.getSession().then(({ data }) => {
        if (cancelled) return;
        if (data.session && !retried.current) { retried.current = true; retry(); return; }
        leave();
      }).catch(() => { if (!cancelled) leave(); });
      return () => { cancelled = true; };
    }
    return undefined;
    function leave() {
      // Replace protected history entries, including sign-out from another tab.
      const shared = !hadSession.current && pathname === "/dashboard/estudo-pc-acre";
      if (shared) rememberAfterAuth(pathname + window.location.search);
      const to = shared
        ? "/auth"
        : !hadSession.current && pathname === "/dashboard/question-trainer"
          ? "/desafio-diario"
          : "/";
      void navigate({ to, replace: true });
    }
  }, [isLoading, isAuthenticated, user, pathname, navigate, error, retry]);
  if (error && !user) return (
    <main className="grid min-h-dvh place-items-center bg-background px-6 text-foreground">
      <div className="max-w-md space-y-4 text-center">
        <h1 className="text-xl font-bold">Seu acesso ainda não foi confirmado</h1>
        <p role="alert">{error}</p>
        <button type="button" onClick={retry} className="rounded-lg border px-5 py-3 font-semibold">Tentar novamente</button>
      </div>
    </main>
  );
  if (isLoading || !isAuthenticated || !user)
    return <AppShellSkeleton label="Carregando" />;
  return (
    <DashboardLayout key={user.id}>
      <Outlet />
    </DashboardLayout>
  );
}
