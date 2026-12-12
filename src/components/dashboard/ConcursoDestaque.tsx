import "@/styles/concurso-destaque.css";

/** Destaque do concurso PC-AC: faixa baixa com miniatura da divulgação oficial, crédito e aviso de que não há vínculo. */
export function ConcursoDestaque() {
  return (
    <figure className="cdz">
      <img
        src="/media/news/pcac-inscricoes-divulgacao.webp"
        alt="Divulgação do concurso da Polícia Civil do Acre: Delegado e demais carreiras, nível superior, inscrições prorrogadas até 14 de janeiro de 2027"
        width={1255}
        height={507}
        loading="lazy"
        decoding="async"
      />
      <figcaption>
        <strong>Concurso PC-AC · inscrições prorrogadas até 14/01/2027</strong>
        <span title="Imagem: divulgação da Polícia Civil do Estado do Acre / Governo do Acre. Direitos de seus titulares. Informações oficiais no edital do concurso. A Norte Concursos não tem vínculo com a Polícia Civil nem com a banca.">
          Imagem de divulgação da PC-AC / Governo do Acre · sem vínculo da Norte Concursos com a Polícia Civil ou a banca
        </span>
      </figcaption>
    </figure>
  );
}
