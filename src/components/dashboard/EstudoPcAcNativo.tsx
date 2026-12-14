import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, ListChecks, ChevronRight } from "lucide-react";
import "@/styles/estudo-nativo.css";
import { useStudyMaterialList } from "@/lib/studyMaterials";
import { useAuthStatus } from "@/hooks/useDashboard";
import { canonicalSubject, canonicalTopic } from "@/lib/subjects";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
const EDITAL_IDS: Record<string,string> = { port:"portugues", rl:"raciocinio-logico", info:"informatica", acre:"realidade-acre", const:"nocoes-constitucional", dadm:"nocoes-administrativo", penal:"nocoes-penal-processual", leginst:"legislacao-institucional-nocoes", contabilidade:"contabilidade-analise-financeira", estatistica:"estatistica", arquivologia:"arquivologia", ti:"tecnologia-informacao-seguranca", analise:"analise-dados", adm:"nocoes-administracao" };
const official = pcAcVerticalCargos.find(c => c.id === "investigador")?.blocks.flatMap(b => b.disciplines) ?? [];


type Topico = {
  id: string;
  nome: string;
  edital?: string;
  prio?: string;
  motivo?: string;
  teoria?: string;
  macete?: string;
  exemplo?: string;
  receita?: string;
};
type Disciplina = { id: string; nome: string; bloco: string; topics?: Topico[] };
type Questao = { t: string; q: string; ops: string[]; c: number; exp?: string };
type Conteudo = { subjects: Disciplina[]; topics: Topico[]; questions: Questao[] };

const BLOCOS: Record<string, string> = { basicos: "Básicos", juridicos: "Jurídicos", especificos: "Específicos" };
const LETRAS = "ABCDE";
const PESOS: Record<string, { points: number; questions: number; percent: number }> = {
  basicos: { points: 24, questions: 24, percent: 15 },
  juridicos: { points: 16, questions: 16, percent: 10 },
  especificos: { points: 120, questions: 60, percent: 75 },
};
const QUESTOES: Record<string, number> = { port: 6, rl: 6, info: 8, acre: 4, const: 3, dadm: 3, penal: 6, leginst: 4 };

const TREINO: Record<string, string> = {
  port: "Língua Portuguesa",
  rl: "Raciocínio Lógico",
  info: "Informática",
  acre: "Realidade do Acre",
  const: "Direito Constitucional",
  dadm: "Direito Administrativo",
  penal: "Direito Penal",
  leginst: "Legislação Institucional",
  contabilidade: "Contabilidade",
  estatistica: "Estatística",
  arquivologia: "Arquivologia",
  ti: "Informática",
  analise: "Análise de Dados e Informações",
  adm: "Administração",
};

function Questoes({ lista }: { lista: Questao[] }) {
  const [resp, setResp] = useState<Record<number, number>>({});
  if (!lista.length) return null;
  return (
    <section className="en-q" aria-label="Questões do assunto">
      <h3>Questões deste assunto</h3>
      {lista.map((q, i) => {
        const r = resp[i];
        return (
          <article key={i} className="en-qi">
            <p className="en-qt">
              <b>{i + 1}.</b> {q.q}
            </p>
            <div className="en-ops">
              {q.ops.map((o, k) => {
                const estado = r === undefined ? "" : k === q.c ? "ok" : k === r ? "erro" : "";
                return (
                  <button
                    key={k}
                    type="button"
                    className="en-op"
                    data-s={estado}
                    disabled={r !== undefined}
                    onClick={() => setResp((p) => ({ ...p, [i]: k }))}
                  >
                    <b>{LETRAS[k]}</b>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>
            {r !== undefined ? (
              <div className="en-exp" data-ok={r === q.c}>
                <b>{r === q.c ? "Correta." : `Resposta: ${LETRAS[q.c]}.`}</b> <span dangerouslySetInnerHTML={{ __html: q.exp ?? "" }} />
              </div>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}

export function EstudoPcAcNativo({ area, topic }: { area: string | undefined; topic: string | undefined }) {
  const navigate = useNavigate();
  const { user } = useAuthStatus();
  const materials = useStudyMaterialList(!!user && user.id !== "demo-user");
  const [falha, setFalha] = useState(false);
  const [dados, setDados] = useState<Conteudo | null>(null);
  const disc = area ?? null;
  const top = topic ?? null;

  useEffect(() => {
    let vivo = true;
    void import("@/data/estudoPcAcConteudo.json").then((m) => {
      if (vivo) setDados(m.default as unknown as Conteudo);
    }).catch(() => { if (vivo) setFalha(true); });
    return () => {
      vivo = false;
    };
  }, []);


  const atual = useMemo(() => dados?.subjects.find((s) => s.id === disc) ?? null, [dados, disc]);
  const lista: Topico[] = useMemo(() => (atual ? (atual.topics ?? (disc === "estatistica" ? (dados?.topics ?? []) : [])) : []), [atual, dados, disc]);
  const aberto = lista.find((t) => t.id === top) ?? null;
  const questoes = useMemo(() => (dados && aberto ? dados.questions.filter((q) => q.t === aberto.id) : []), [dados, aberto]);

  const officialTopics = official.find(d => d.id === EDITAL_IDS[disc ?? ""])?.topics ?? [];
  const subjects = disc === "penal" ? ["Direito Penal","Direito Processual Penal"] : [TREINO[disc ?? ""] ?? ""];
  const disciplineMaterials = (materials.data ?? []).filter(m => subjects.some(s => canonicalSubject(s) === m.discipline));
  const topicMaterials = aberto ? disciplineMaterials.filter(m => m.topic_label === canonicalTopic(aberto.nome) || m.title === aberto.nome) : [];
  const abrir = (area?: string, topic?: string) => {
    void navigate({ to: "/dashboard/estudo-pc-acre", search: { area, topic } });
  };
  if (falha) return <p role="alert" className="en-carga">Não foi possível carregar o conteúdo. Atualize a página para tentar novamente.</p>;
  if (!dados) return <p className="en-carga">Carregando o conteúdo…</p>;

  return (
    <div className={atual ? "en" : "en en-overview"}>
      {atual && <nav className="en-nav" aria-label="Disciplinas">
        {Object.entries(BLOCOS).map(([b, nome]) => (
          <div key={b}>
            <h2>{nome} · {PESOS[b].points} pontos ({PESOS[b].percent}%)</h2>
            {dados.subjects
              .filter((s) => s.bloco === b)
              .map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-on={s.id === disc}
                  aria-pressed={s.id === disc}
                  onClick={() => abrir(s.id)}
                >
                  {s.nome}
                </button>
              ))}
          </div>
        ))}
      </nav>}
      <main className="en-main">
        {!atual ? (
          <section className="en-atlas">
            <header><p className="en-kicker">PC-AC 2027 / OFICIAL INVESTIGADOR</p><h1>Central de preparação</h1><p>Escolha uma disciplina para acessar os assuntos, teoria e questões existentes.</p></header>
            <div className="en-actions"><Link to="/dashboard/plano-estudo-pcac">Plano de estudo</Link><Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" }}>Edital completo</Link><Link to="/dashboard/inteligencia-idecan">Inteligência IDECAN</Link><Link to="/dashboard/essays">Discursiva · 40 pontos</Link></div>
            {Object.entries(BLOCOS).map(([b,nome]) => <section key={b} className="en-block">
              <div className="en-block-head"><h2>{nome}</h2><strong>{PESOS[b].points} pontos · {PESOS[b].percent}%</strong></div>
              <div className="en-meter"><span style={{width: PESOS[b].percent + "%"}} /></div>
              <div className="en-cards">{dados.subjects.filter(s => s.bloco === b).map(s => <button type="button" key={s.id} onClick={() => abrir(s.id)}><b>{s.nome}</b><small>{(s.topics ?? (s.id === "estatistica" ? dados.topics : [])).length} assuntos disponíveis · {QUESTOES[s.id] ? QUESTOES[s.id] + " pontos" : "peso 2 por questão"}</small><ChevronRight aria-hidden="true" /></button>)}</div>
            </section>)}
            <p className="en-disclaimer">O bloco específico tem 60 questões no total; o edital não fixa a quantidade por disciplina. Prioridades dos assuntos são orientações de estudo, não probabilidades oficiais.</p>
          </section>
        ) : !aberto ? (
          <>
            <header className="en-head">
              <div><button type="button" className="en-voltar" onClick={() => abrir()}>← Todas as disciplinas</button><h1>{atual.nome}</h1><p className="en-kicker">{PESOS[atual.bloco]?.points} pontos no bloco · {QUESTOES[atual.id] ? QUESTOES[atual.id] + " questões na disciplina" : "peso 2 por questão"}</p></div>
              {TREINO[atual.id] ? (
                <Link to="/dashboard/question-trainer" search={{ subject: TREINO[atual.id] }} className="en-link">
                  <ListChecks aria-hidden="true" /> Fazer questões da disciplina
                </Link>
              ) : null}
            </header>
            {!lista.length && <p>Nenhum assunto interativo disponível. Consulte o edital completo.</p>}
            <ul className="en-lista">
              {lista.map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => abrir(atual.id, t.id)}>
                    <b>{t.nome}</b>
                    <span>{t.edital ?? ""}</span>
                    {t.prio ? <em data-p={t.prio}>{t.prio === "alta" ? "Alta prioridade" : t.prio === "media" ? "Média" : "Baixa"}</em> : null}
                  </button>
                </li>
              ))}
            </ul>
            <details className="en-official"><summary>Conteúdo programático integral · {officialTopics.length} itens</summary><ol>{officialTopics.map((t,i) => <li key={i}>{t}</li>)}</ol></details>
            <section className="en-resources"><h3>Materiais da disciplina</h3>{materials.isLoading ? <p>Carregando biblioteca…</p> : materials.isError ? <button type="button" onClick={() => void materials.refetch()}>Tentar carregar novamente</button> : disciplineMaterials.length ? disciplineMaterials.map(m => <Link key={m.id} to="/dashboard/library/$slug" params={{slug:m.slug}}>{m.title}</Link>) : <p>Nenhum material correspondente encontrado na biblioteca.</p>}</section>
          </>
        ) : (
          <article className="en-art">
            <button type="button" className="en-voltar" onClick={() => abrir(atual.id)}>
              ← {atual.nome}
            </button>
            <h1>{aberto.nome}</h1>
            {aberto.motivo ? <p className="en-motivo">{aberto.motivo}</p> : null}
            {aberto.macete ? (
              <div className="en-macete">
                <b>Macete:</b> {aberto.macete}
              </div>
            ) : null}
            <div className="en-teoria" dangerouslySetInnerHTML={{ __html: aberto.teoria ?? "" }} />
            {aberto.exemplo ? (
              <div className="en-exemplo">
                <h3>
                  <BookOpen aria-hidden="true" /> Exemplo resolvido
                </h3>
                <p dangerouslySetInnerHTML={{ __html: aberto.exemplo }} />
              </div>
            ) : null}
            {aberto.receita ? (
              <div className="en-receita">
                <h3>Receita para resolver</h3>
                <p>{aberto.receita}</p>
              </div>
            ) : null}
            <section className="en-resources"><h3>Acervo relacionado</h3>{topicMaterials.map(m => <Link key={m.id} to="/dashboard/library/$slug" params={{slug:m.slug}}>{m.title}</Link>)}{!topicMaterials.length && <p>Nenhum material com correspondência exata de assunto identificado.</p>}{subjects.filter(Boolean).map(s => <Link key={s} to="/dashboard/question-trainer" search={{subject:s, board:"IDECAN", topic:canonicalTopic(aberto.nome) ?? aberto.nome}}>Buscar questões IDECAN · {s}</Link>)}</section>
            <Questoes key={aberto.id} lista={questoes} />
          </article>
        )}
      </main>
    </div>
  );
}
