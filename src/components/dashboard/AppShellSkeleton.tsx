import "@/styles/app-shell-skeleton.css";
import { INITIAL_LOADING_ART } from "@/components/PlatformLoadingScreen";

/** Continuação visual da abertura (mesma arte, logo e barra): uma única tela de carregamento, sem troca de imagens. */
export function AppShellSkeleton({ label }: { label: string }) {
  return (
    <div className="ass" role="status" aria-label={label} aria-busy="true">
      <img className="ass-art" src={INITIAL_LOADING_ART} alt="" decoding="sync" />
      <div className="ass-c">
        <img className="ass-logo" src="/media/brand/norte-identity/logo-vertical-escuro.svg" alt="Norte Concursos" />
        <span className="ass-rule" aria-hidden="true" />
        <p className="ass-motto">Direção. Disciplina. Conquista.</p>
        <span className="ass-status">{label}</span>
        <span className="ass-track" aria-hidden="true" />
      </div>
    </div>
  );
}
