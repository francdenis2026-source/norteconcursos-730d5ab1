import * as React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

const KEY = "nc-rail:";

/** Painel lateral recolhido ou aberto, lembrado por tela neste aparelho. */
export function useRail(id: string) {
  const [mini, setMini] = React.useState(false);
  React.useEffect(() => {
    try {
      setMini(localStorage.getItem(KEY + id) === "1");
    } catch {
      /* armazenamento indisponível */
    }
  }, [id]);
  const toggle = () => {
    const next = !mini;
    setMini(next);
    try {
      localStorage.setItem(KEY + id, next ? "1" : "0");
    } catch {
      /* armazenamento indisponível */
    }
  };
  return { mini, toggle };
}

/** Topo do painel lateral de uma janela .lx, com o botão que recolhe e abre. */
export function RailHead({ title, mini, onToggle }: { title: string; mini: boolean; onToggle: () => void }) {
  const label = mini ? `Abrir painel: ${title}` : `Recolher painel: ${title}`;
  const Icon = mini ? PanelLeftOpen : PanelLeftClose;
  return (
    <div className="lx-railhead">
      <strong>{title}</strong>
      <button type="button" aria-expanded={!mini} aria-label={label} title={label} onClick={onToggle}>
        <Icon aria-hidden="true" />
      </button>
    </div>
  );
}
