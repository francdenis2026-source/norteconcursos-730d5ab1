/** Crédito único do site, na base da janela. */
export function DevStrip() {
  return (
    <div className="dev-strip" role="contentinfo">
      <span>© {new Date().getFullYear()} Norte Concursos</span>
      <span>
        Desenvolvido por <strong>Franc D'nis</strong>, Feijó, Acre
      </span>
    </div>
  );
}
