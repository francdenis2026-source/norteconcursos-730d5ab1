import "@/styles/app-shell-skeleton.css";

/** Tela de transição da área do aluno: marca, barra dourada e mensagem curta. */
export function AppShellSkeleton({ label }: { label: string }) {
  return (
    <div className="ass" role="status" aria-label={label} aria-busy="true">
      <div className="ass-c">
        <img src="/media/brand/norte-identity/logo-vertical-escuro.svg" alt="" width="120" height="120" />
        <span className="ass-track" aria-hidden="true" />
        <p>{label}…</p>
      </div>
    </div>
  );
}
