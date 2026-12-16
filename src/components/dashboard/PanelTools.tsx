import "@/styles/investigador-panel.css";
import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogOut, Maximize, Minimize, Moon, Sun } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getActiveTheme, subscribeThemeChange, toggleTheme } from "@/lib/theme";
import { flushStudyClock, stopStudyClock } from "@/lib/studyClock";
import { clearCatalogCache } from "@/lib/catalogCache";

/** Botões da tela cheia dos painéis: tela inteira, modo claro/escuro e sair, na linha do título. */
export function PanelTools() {
  const navigate = useNavigate();
  const [dark, setDark] = React.useState(() => getActiveTheme() === "dark");
  const [full, setFull] = React.useState(false);
  React.useEffect(() => {
    const sync = () => setDark(getActiveTheme() === "dark");
    sync();
    return subscribeThemeChange(sync);
  }, []);
  React.useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  };
  const signOut = async () => {
    await flushStudyClock();
    stopStudyClock();
    void clearCatalogCache();
    await supabase.auth.signOut({ scope: "local" });
    await navigate({ to: "/", replace: true });
  };
  return (
    <div className="pnl-tools" role="group" aria-label="Ferramentas da tela">
      <button type="button" onClick={toggleFull} aria-label={full ? "Sair da tela cheia" : "Tela cheia"} title={full ? "Sair da tela cheia" : "Tela cheia"}>
        {full ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
      </button>
      <button type="button" onClick={toggleTheme} aria-label={dark ? "Modo claro" : "Modo escuro"} title={dark ? "Modo claro" : "Modo escuro"}>
        {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
      <button type="button" onClick={() => void signOut()} aria-label="Sair" title="Sair" data-danger>
        <LogOut aria-hidden="true" />
      </button>
    </div>
  );
}
