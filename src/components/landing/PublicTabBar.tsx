import { Link } from "@tanstack/react-router";
import { CalendarCheck, Home, Landmark, LayoutGrid, UserRound } from "lucide-react";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";

const TABS = [
  ["/", "Início", Home],
  ["/plataforma", "Plataforma", LayoutGrid],
  ["/concursos", "Concursos", Landmark],
  ["/desafio-diario", "Desafio", CalendarCheck],
] as const;

/** Barra inferior das páginas públicas no celular e no tablet, como em um aplicativo. */
export function PublicTabBar({ current }: { current: string }) {
  const { isAuthenticated } = useAuthStatus();
  return (
    <nav className="nh-tabs" aria-label="Navegação rápida">
      {TABS.map(([to, label, Icon]) => (
        <Link key={to} to={to} aria-current={current === to ? "page" : undefined}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </Link>
      ))}
      {isAuthenticated ? (
        <Link to="/dashboard">
          <UserRound aria-hidden="true" />
          <span>Meu painel</span>
        </Link>
      ) : (
        <Link to="/auth" search={{ mode: undefined }}>
          <UserRound aria-hidden="true" />
          <span>Entrar</span>
        </Link>
      )}
    </nav>
  );
}
