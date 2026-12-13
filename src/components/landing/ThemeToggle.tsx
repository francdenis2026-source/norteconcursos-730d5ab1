import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getActiveTheme, subscribeThemeChange, toggleTheme, type Theme } from "@/lib/theme";

export function ThemeToggle() {
  // O script do head garante que a classe .dark já está no <html> antes da
  // hidratação; "dark" é o default estável do SSR (src/lib/theme.ts).
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const sync = () => setTheme(getActiveTheme());
    sync();
    return subscribeThemeChange(sync);
  }, []);
  return (
    <button
      type="button"
      className="lp-theme-toggle"
      onClick={() => toggleTheme()}
      title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
      aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
    >
      {theme === "dark" ? <Sun /> : <Moon />}
    </button>
  );
}
