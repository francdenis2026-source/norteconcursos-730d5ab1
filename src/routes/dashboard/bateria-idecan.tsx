import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, FileText, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  BATERIA_DISC_CURTA,
  BATERIA_NIVEIS,
  BATERIA_PLATAFORMA,
  bateriaLongCode,
  bateriaResumo,
  loadBateria,
  matchShortCodes,
  type BateriaDados,
  type BateriaGrupo,
  type CodeRow,
} from "@/lib/bateriaIdecan";
import "@/styles/bateria-idecan-page.css";
import { QuestoesSubnav } from "@/components/dashboard/QuestoesSubnav";

export const Route = createFileRoute("/dashboard/bateria-idecan")({
  head: () => ({ meta: [{ title: "Bateria IDECAN em PDF | Norte Concursos" }] }),
  component: BateriaIdecanPage,
});


function BateriaIdecanPage() {
  const [grupo, setGrupo] = React.useState<BateriaGrupo>("2");
  const bateria = useQuery({
    queryKey: ["bateria-idecan", grupo],
    staleTime: Infinity,
    queryFn: () => loadBateria(grupo),
  });
  // Mesma chave e mesmo formato da página "Códigos das questões": o cache é compartilhado.
  const codigos = useQuery({
    queryKey: ["question-codes"],
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("list_question_codes" as never);
      if (error) throw error;
      return ((data ?? []) as [string, string | null, string, string][]).map(
        ([subject, topic, code, preview]) => ({ subject, topic, code, preview }) as CodeRow,
      );
    },
  });

  const dados: BateriaDados | undefined = bateria.data;
  const resumo = React.useMemo(() => (dados ? bateriaResumo(dados) : null), [dados]);
  const codes = React.useMemo(
    () => (dados && codigos.data ? matchShortCodes(dados, codigos.data) : new Map<string, string>()),
    [dados, codigos.data],
  );
  const semCodigo = dados ? dados.questoes.filter((q) => !codes.has(q.u)).length : 0;
  const [making, setMaking] = React.useState<"" | "full" | "questions">("");
  const [failed, setFailed] = React.useState(false);

  const download = async (withKey: boolean) => {
    if (!dados || making) return;
    setMaking(withKey ? "full" : "questions");
    setFailed(false);
    try {
      const { bateriaIdecanPdf } = await import("@/lib/bateriaIdecanPdf");
      const blob = bateriaIdecanPdf(dados, codes, { gabarito: withKey });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Bateria_IDECAN_${grupo === "est" ? "Estatistica" : `Peso${grupo}`}_${withKey ? "Questoes_e_Gabarito" : "Questoes"}_Norte_Concursos.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      setFailed(true);
    } finally {
      setMaking("");
    }
  };

  const pronto = !!dados && !codigos.isPending;

  return (
    <div className="bat">
      <QuestoesSubnav />
      <header className="bat__head">
        <div>
          <p className="bat__kicker">
            <FileText aria-hidden="true" /> Questões
          </p>
          <h1>{dados?.titulo ?? "Bateria IDECAN"}</h1>
          <p className="bat__sub">
            Polícia Civil do Acre · Oficial Investigador · {BATERIA_PLATAFORMA.nome} · Desenvolvedor:{" "}
            {BATERIA_PLATAFORMA.desenvolvedor}
          </p>
        </div>
        <div className="bat__actions">
          <button type="button" className="bat__pdf" onClick={() => void download(true)} disabled={!pronto || !!making}>
            {making === "full" ? <Loader2 className="bat__spin" aria-hidden="true" /> : <Download aria-hidden="true" />}
            Baixar PDF
          </button>
          <button type="button" className="bat__alt" onClick={() => void download(false)} disabled={!pronto || !!making}>
            {making === "questions" ? <Loader2 className="bat__spin" aria-hidden="true" /> : null}
            Só as questões
          </button>
        </div>
      </header>

      <div className="bat__tabs" role="tablist" aria-label="Grupo da bateria">
        {(
          [
            ["2", "Peso 2"],
            ["1", "Peso 1"],
            ["est", "Estatística"],
          ] as const
        ).map(([id, nome]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={grupo === id}
            className={grupo === id ? "is-on" : ""}
            onClick={() => setGrupo(id)}
          >
            {nome}
          </button>
        ))}
      </div>

      {bateria.isPending ? (
        <p className="bat__state">
          <Loader2 className="bat__spin" aria-hidden="true" /> Carregando a bateria…
        </p>
      ) : bateria.isError || !dados || !resumo ? (
        <p className="bat__state">
          Não foi possível carregar a bateria.{" "}
          <button type="button" onClick={() => void bateria.refetch()}>
            Tentar novamente
          </button>
        </p>
      ) : (
        <>
          <p className="bat__count">
            {resumo.totais.total} questões da própria plataforma · {dados.disciplinas.length} disciplinas · PDF compacto em
            duas colunas, com o gabarito na última página.
          </p>
          {failed && <p className="bat__alert">Não foi possível gerar o PDF agora. Tente novamente.</p>}
          {codigos.isError && (
            <p className="bat__alert">
              Os códigos curtos não carregaram; o PDF usará o código completo de cada questão. Recarregue a página para
              tentar de novo.
            </p>
          )}
          {!codigos.isError && !codigos.isPending && semCodigo > 0 && (
            <p className="bat__alert">
              {semCodigo} questão(ões) ainda sem código curto no banco; no PDF aparecem com o código completo.
            </p>
          )}

          <div className="bat__table" role="table" aria-label="Questões por disciplina e nível de chance">
            <div className="bat__row bat__row--head" role="row">
              <span role="columnheader">Disciplina (peso {dados.peso})</span>
              {BATERIA_NIVEIS.map((n) => (
                <span key={n.id} role="columnheader" className={`bat__num bat__num--${n.id}`}>
                  {n.id === "alta" ? "Alta" : n.id === "media" ? "Média" : "Baixa"}
                </span>
              ))}
              <span role="columnheader" className="bat__num">
                Total
              </span>
            </div>
            {resumo.linhas.map((l) => (
              <div key={l.disciplina.id} className="bat__row" role="row">
                <span role="cell">{l.disciplina.nome}</span>
                <span role="cell" className="bat__num">{l.alta}</span>
                <span role="cell" className="bat__num">{l.media}</span>
                <span role="cell" className="bat__num">{l.baixa}</span>
                <span role="cell" className="bat__num">{l.total}</span>
              </div>
            ))}
            <div className="bat__row bat__row--total" role="row">
              <span role="cell">Total</span>
              <span role="cell" className="bat__num">{resumo.totais.alta}</span>
              <span role="cell" className="bat__num">{resumo.totais.media}</span>
              <span role="cell" className="bat__num">{resumo.totais.baixa}</span>
              <span role="cell" className="bat__num">{resumo.totais.total}</span>
            </div>
          </div>

          <p className="bat__note">
            <b>Níveis:</b> alta, 70% ou mais; média, de 40% a 69%; baixa, abaixo de 40%. É uma estimativa pelas provas
            já cadastradas na plataforma, não uma estatística oficial da banca.
            {dados.grupo === "2" ? " A Estatística tem bateria própria, na aba ao lado." : ""}
          </p>

          {BATERIA_NIVEIS.map((n) => {
            const lista = dados.questoes.filter((q) => q.n === n.id);
            return (
              <details key={n.id} className={`bat__level bat__level--${n.id}`}>
                <summary>
                  <span>{n.nome}</span>
                  <small>
                    {n.faixa} · {lista.length} questões
                  </small>
                </summary>
                <ul>
                  {lista.map((q) => (
                    <li key={q.u}>
                      <code className="bat__code">{codes.get(q.u) ?? bateriaLongCode(q.u).slice(0, 13) + "…"}</code>
                      <span className="bat__disc">{BATERIA_DISC_CURTA[q.d] ?? q.d}</span>
                      <span className="bat__topic">{q.a}</span>
                      <span className="bat__pct">{q.c}%</span>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </>
      )}
    </div>
  );
}
