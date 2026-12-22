import { PlanGate } from "@/components/dashboard/PlanGate";
import { AreaWait } from "@/components/dashboard/AreaWait";
import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/hooks/useDashboard";
import { ChevronDown, CircleCheck, CircleHelp, CircleX, NotebookPen } from "lucide-react";
import { LockedState } from "@/components/dashboard/PageHero";
import { RedacaoHub } from "@/components/redacao/RedacaoHub";

export const Route = createFileRoute("/dashboard/essays")({
  component: () => (
    <PlanGate feature="essays" title="Redação para concursos">
      <EssaysPage />
    </PlanGate>
  ),
});

interface Topico {
  descricao: string;
  valor_pontos: number | null;
  abordado: boolean | null;
  obs?: string;
}
interface Correcao {
  nota_estimada: number | null;
  pontos_fortes: string[];
  pontos_fracos: string[];
  comentario: string;
  confianca: string;
}
interface Essay {
  id: string;
  contest_name: string;
  contest_year: string;
  tema: string;
  topicos: Topico[];
  nota_maxima: number | null;
  status: string;
  transcricao: string | null;
  correcao: Correcao;
}

const STATUS: Record<string, string> = {
  texto_completo: "Texto completo",
  rascunho_incompleto: "Rascunho incompleto",
  corrigida: "Corrigida",
};

/** Uma prova por linha; o detalhe abre no toque. */
function Prova({ e, aberta }: { e: Essay; aberta: boolean }) {
  const topicos = e.topicos ?? [];
  const abordados = topicos.filter((t) => t.abordado === true).length;
  const fortes = e.correcao?.pontos_fortes ?? [];
  const fracos = e.correcao?.pontos_fracos ?? [];
  return (
    <details className="lx-fold rd-proof" open={aberta}>
      <summary>
        <span>
          <b>{e.tema}</b>
          <small>
            {e.contest_name}, {e.contest_year}
            {topicos.length ? `, ${abordados} de ${topicos.length} tópicos abordados` : ""}
          </small>
        </span>
        <em data-s={e.status}>{STATUS[e.status] ?? e.status}</em>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="rd-proof__in">
        {topicos.length > 0 && (
          <ul className="rd-finds">
            {topicos.map((t, i) => (
              <li key={i} data-n={t.abordado === true ? "ok" : t.abordado === false ? "erro" : undefined}>
                {t.abordado === true ? <CircleCheck aria-label="Abordado" /> : t.abordado === false ? <CircleX aria-label="Não abordado" /> : <CircleHelp aria-label="Sem avaliação" />}
                <span>
                  {t.descricao}
                  {t.valor_pontos ? ` (${t.valor_pontos} pontos)` : ""}
                  {t.obs && <small>{t.obs}</small>}
                </span>
              </li>
            ))}
          </ul>
        )}
        {(fortes.length > 0 || fracos.length > 0) && (
          <div className="rd-cols">
            {fortes.length > 0 && (
              <section>
                <h3>Pontos fortes</h3>
                <ul>{fortes.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </section>
            )}
            {fracos.length > 0 && (
              <section>
                <h3>O que melhorar</h3>
                <ul>{fracos.map((p, i) => <li key={i}>{p}</li>)}</ul>
              </section>
            )}
          </div>
        )}
        {e.correcao?.comentario && <p className="rd-remind">{e.correcao.comentario}</p>}
        {e.nota_maxima ? <p className="rd-note">Nota máxima da prova: {e.nota_maxima} pontos.</p> : null}
        {e.transcricao && (
          <details className="rd-hint">
            <summary>
              Ler o texto escrito <ChevronDown aria-hidden="true" />
            </summary>
            <p style={{ whiteSpace: "pre-wrap" }}>{e.transcricao}</p>
          </details>
        )}
      </div>
    </details>
  );
}

function EssaysPage() {
  const { user, isLoading: authLoading } = useAuthStatus();
  const [essays, setEssays] = React.useState<Essay[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (authLoading || !user || user.id === "demo-user") {
      setIsLoading(false);
      return;
    }
    const load = async () => {
      setIsLoading(true);
      const { data } = await supabase
        .from("essay_submissions")
        .select("*")
        .eq("user_id", user.id)
        .order("contest_year", { ascending: true });
      setEssays((data as Essay[]) || []);
      setIsLoading(false);
    };
    load();
  }, [user, authLoading]);

  if (authLoading || isLoading) return <AreaWait label="Carregando redações" />;

  if (!user || user.id === "demo-user") {
    return (
      <LockedState
        image="toolkit"
        title={
          <>
            Treino de <em>redação</em>
          </>
        }
        description="Entre na sua conta para registrar discursivas e acompanhar a aderência aos tópicos do edital."
      />
    );
  }

  return (
    <RedacaoHub
      userId={user.id}
      stats={{ registradas: essays.length, corrigidas: essays.filter((e) => e.status === "corrigida").length }}
      imported={
        essays.length === 0 ? (
          <div className="lx-none">
            <NotebookPen aria-hidden="true" />
            <h2>Nenhuma prova registrada</h2>
            <p>As discursivas dos seus concursos aparecem aqui. Enquanto isso, treine no passo a passo ou no caderno.</p>
          </div>
        ) : (
          essays.map((e, i) => <Prova key={e.id} e={e} aberta={i === 0} />)
        )
      }
    />
  );
}
