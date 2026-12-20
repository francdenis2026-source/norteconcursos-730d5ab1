/**
 * Assinatura discreta dos materiais de estudo — fonte única.
 * Logo pequena + nome da plataforma + crédito do desenvolvedor na
 * grafia já usada no site (DevStrip/.app-signature):
 * "Desenvolvido por Franc D'nis, Feijó, Acre".
 * variant="overlay": pílula sobre a peça do Estudo Visual (cartão/visualizador).
 */
export function MaterialSignature({ variant }: { variant?: "overlay" }) {
  return (
    <span
      className={variant === "overlay" ? "nc-material-signature nc-material-signature--overlay" : "nc-material-signature"}
      role="contentinfo"
    >
      <img src="/media/brand/norte-mark.svg" width={18} height={18} alt="" aria-hidden="true" decoding="async" />
      <span>
        <strong>Norte Concursos</strong>
        <span aria-hidden="true"> · </span>
        Desenvolvido por <strong>Franc D'nis</strong>, Feijó, Acre
      </span>
    </span>
  );
}
