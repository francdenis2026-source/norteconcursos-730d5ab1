import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { closeTopLayer } from "@/lib/backLayer";
import { panelUp, stepsBack, recordVisit } from "@/lib/navHistory";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Hint } from "@/components/ui/hint";

/** Áreas em iframe (ex.: estudo PC-AC) podem ter navegação interna: volta lá primeiro. */
function backInsideFrame(): boolean {
  try {
    for (const f of Array.from(document.querySelectorAll("iframe"))) {
      const w = f.contentWindow as (Window & { __ncBack?: () => boolean }) | null;
      if (w?.__ncBack?.()) return true;
    }
  } catch {
    /* iframe de outra origem */
  }
  return false;
}

/** The dashboard layout persists between sections, so only known internal history is used. */
export function PlatformBack() {
  const location = useLocation();
  const router = useRouter();
  const [steps, setSteps] = useState(0);
  const index = location.state.__TSR_index;
  useEffect(() => {
    recordVisit(index, location.href);
    setSteps(stepsBack(index));
  }, [index, location.href]);
  const up = panelUp(location.href);
  if (up) return (
    <Hint content={up.d ? "Voltar aos assuntos" : "Voltar às disciplinas"} side="bottom">
      <Link onClick={(e) => { if (closeTopLayer()) e.preventDefault(); }} to="/dashboard/painel-investigador" search={up} className="app-top-btn platform-back no-print" aria-label={up.d ? "Voltar aos assuntos" : "Voltar às disciplinas"}><ArrowLeft aria-hidden="true" /></Link>
    </Hint>
  );
  if (!steps) return (
    <Hint content={location.pathname === '/dashboard' ? 'Página inicial' : 'Área do aluno'} side="bottom">
      <Link onClick={(e) => { if (closeTopLayer() || backInsideFrame()) e.preventDefault(); }} to={location.pathname === '/dashboard' ? '/' : '/dashboard'} className="app-top-btn platform-back no-print" aria-label={location.pathname === '/dashboard' ? 'Ir para a página inicial' : 'Voltar à área do aluno'}><ArrowLeft aria-hidden="true" /></Link>
    </Hint>
  );
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => {
            if (closeTopLayer() || backInsideFrame()) return;
            router.history.go(-steps);
          }}
          className="app-top-btn platform-back no-print cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Voltar à seção anterior da plataforma"
        >
          <ArrowLeft aria-hidden="true" />
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Voltar à seção anterior</TooltipContent>
    </Tooltip>
  );
}
