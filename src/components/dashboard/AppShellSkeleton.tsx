import "@/styles/app-shell-skeleton.css";

/** Estrutura da área do aluno enquanto o acesso é verificado: evita tela de cor sólida e salto de layout. */
export function AppShellSkeleton({ label }: { label: string }) {
  return (
    <div className="ass" role="status" aria-label={label} aria-busy="true">
      <div className="ass-bar">
        <img src="/media/brand/norte-identity/logo-vertical-escuro.svg" alt="" width="28" height="28" />
        <i /> <i /> <i /> <i />
      </div>
      <div className="ass-body">
        <div className="ass-row ass-row--kpi"><i /><i /><i /><i /></div>
        <div className="ass-row ass-row--board"><i /><i /><i /></div>
        <div className="ass-row ass-row--wide"><i /></div>
      </div>
      <span className="sr-only">{label}…</span>
    </div>
  );
}
