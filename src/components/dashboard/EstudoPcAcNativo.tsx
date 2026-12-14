import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, ListChecks } from "lucide-react";
import "@/styles/estudo-nativo.css";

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
  const [dados, setDados] = useState<Conteudo | null>(null);
  const [disc, setDisc] = useState<string | null>(area ?? null);
  const [top, setTop] = useState<string | null>(topic ?? null);

  useEffect(() => {
    let vivo = true;
    void import("@/data/estudoPcAcConteudo.json").then((m) => {
      if (vivo) setDados(m.default as unknown as Conteudo);
    });
    return () => {
      vivo = false;
    };
  }, []);
  useEffect(() => {
    if (area) setDisc(area);
    if (topic) setTop(topic);
  }, [area, topic]);

  const atual = useMemo(() => dados?.subjects.find((s) => s.id === disc) ?? null, [dados, disc]);
  const lista: Topico[] = useMemo(() => (atual ? (atual.topics ?? (disc === "estatistica" ? (dados?.topics ?? []) : [])) : []), [atual, dados, disc]);
  const aberto = lista.find((t) => t.id === top) ?? null;
  const questoes = useMemo(() => (dados && aberto ? dados.questions.filter((q) => q.t === aberto.id) : []), [dados, aberto]);

  if (!dados) return <p className="en-carga">Carregando o conteúdo…</p>;

  return (
    <div className="en">
      <nav className="en-nav" aria-label="Disciplinas">
        {Object.entries(BLOCOS).map(([b, nome]) => (
          <div key={b}>
            <h2>{nome}</h2>
            {dados.subjects
              .filter((s) => s.bloco === b)
              .map((s) => (
                <button
                  key={s.id}
                  type="button"
                  data-on={s.id === disc}
                  onClick={() => {
                    setDisc(s.id);
                    setTop(null);
                  }}
                >
                  {s.nome}
                </button>
              ))}
          </div>
        ))}
      </nav>
      <main className="en-main">
        {!atual ? (
          <p className="en-vazio">Escolha uma disciplina para ver os assuntos, a teoria e as questões.</p>
        ) : !aberto ? (
          <>
            <header className="en-head">
              <h1>{atual.nome}</h1>
              {TREINO[atual.id] ? (
                <Link to="/dashboard/question-trainer" search={{ subject: TREINO[atual.id] }} className="en-link">
                  <ListChecks aria-hidden="true" /> Fazer questões da disciplina
                </Link>
              ) : null}
            </header>
            <ul className="en-lista">
              {lista.map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => setTop(t.id)}>
                    <b>{t.nome}</b>
                    <span>{t.edital ?? ""}</span>
                    {t.prio ? <em data-p={t.prio}>{t.prio === "alta" ? "Alta prioridade" : t.prio === "media" ? "Média" : "Baixa"}</em> : null}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <article className="en-art">
            <button type="button" className="en-voltar" onClick={() => setTop(null)}>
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
            <Questoes key={aberto.id} lista={questoes} />
          </article>
        )}
      </main>
    </div>
  );
}
