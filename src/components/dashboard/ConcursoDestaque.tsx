/** Destaque do concurso PC-AC: imagem de divulgação oficial, com crédito e link para a fonte. */
export function ConcursoDestaque() {
  return (
    <figure
      style={{
        margin: "0 0 16px",
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid var(--border, rgba(128,128,128,.3))",
        background: "var(--card, transparent)",
      }}
    >
      <img
        src="/media/news/pcac-inscricoes-divulgacao.webp"
        alt="Divulgação do concurso da Polícia Civil do Acre: Delegado e demais carreiras, nível superior, inscrições prorrogadas até 14 de janeiro de 2027"
        width={1255}
        height={507}
        loading="lazy"
        decoding="async"
        style={{ display: "block", width: "100%", height: "auto", maxHeight: 260, objectFit: "cover" }}
      />
      <figcaption
        style={{
          padding: "8px 12px",
          fontSize: 12,
          lineHeight: 1.4,
          color: "var(--muted-foreground, inherit)",
          display: "flex",
          flexWrap: "wrap",
          gap: "4px 12px",
          justifyContent: "space-between",
        }}
      >
        <span>Imagem: divulgação da Polícia Civil do Estado do Acre / Governo do Acre. Direitos de seus titulares.</span>
        <span>
          Informações oficiais no edital do concurso. A Norte Concursos não tem vínculo com a Polícia Civil nem com a banca.
        </span>
      </figcaption>
    </figure>
  );
}
