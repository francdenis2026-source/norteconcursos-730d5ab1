import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, Check, ChevronDown } from "lucide-react";
import dados from "@/data/planoEstudoPcAc.json";
import { examDaysLeft } from "@/lib/examClock";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import "@/styles/plano-estudo.css";
import "@/styles/plano-estudo-v2.css";

type Bloco = {
  t: string;
  k: string;
  x: string;
  m: string | null;
  c: boolean;
  tp?: string;
  tpd?: number;
};
type Dia = { wd: string; s: Bloco[]; f: number };
type Dados = {
  dias: Dia[];
  temas: string[];
  assuntos: Record<string, string>;
  cores: Record<string, string>;
  prioridades: [string, [string, number][]][];
  areas: Record<string, string>;
};
const DADOS = dados as unknown as Dados;

const KEYS = {
  start: "pcac-plano-start",
  done: "pcac-plano-v2",
  extra: "pcac-plano-extra",
} as const;
const DIA_MS = 86_400_000;
const SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"] as const;
const FASES = ["", "Teoria e questões", "Revisão e simulados", "Reta final"] as const;
const FIM = Date.UTC(2027, 1, 28);
const INICIO_PADRAO = Date.UTC(2026, 11, 1);

type Extra = Record<string, [number, number][]>;

function ler<T>(key: string, vazio: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : vazio;
  } catch {
    return vazio;
  }
}
function gravar(key: string, valor: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(valor));
  } catch {
    /* sem armazenamento: vale só para esta visita */
  }
}

const cor = (m: string | null) => (m && DADOS.cores[m]) || "#64748b";
const dd = (ms: number) => {
  const d = new Date(ms);
  return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
};
const isoDia = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** O plano sempre cabe entre o início escolhido e a prova: tira dias de revisão e, se faltar, dias da fase 1. A reta final fica colada na prova. */
function montarDias(inicio: number): Dia[] {
  let dias = DADOS.dias.map((d) => ({ ...d, s: d.s.map((b) => ({ ...b })) }));
  const disponiveis = Math.floor((FIM - inicio) / DIA_MS) + 1;
  if (disponiveis >= 12 && disponiveis < dias.length) {
    let faltam = dias.length - disponiveis;
    const indices = (fase: number) =>
      dias
        .map((d, i) => (d.f === fase && !d.s.some((x) => /Simulado/i.test(x.x)) ? i : -1))
        .filter((i) => i >= 0);
    const escolher = (arr: number[], k: number) => {
      const n = Math.max(0, Math.min(k, arr.length - 3));
      const out: number[] = [];
      for (let q = 0; q < n; q++) {
        const idx = arr[Math.floor(((q + 0.5) * arr.length) / n)];
        if (idx !== undefined) out.push(idx);
      }
      return out;
    };
    let tirar = escolher(indices(2), faltam);
    faltam -= tirar.length;
    if (faltam > 0) tirar = tirar.concat(escolher(indices(1), faltam));
    const set = new Set(tirar);
    dias = dias.filter((_, i) => !set.has(i));
  }
  // Perguntas e revisões herdam o assunto do último bloco de teoria da mesma matéria.
  const ultimo: Record<string, string> = {};
  for (const d of dias)
    for (const b of d.s) {
      if (!b.c || !b.m) continue;
      const anterior = ultimo[b.m];
      if (b.tp) ultimo[b.m] = b.tp;
      else if (anterior && /quest|fixa|manuten|revis/i.test(b.x)) {
        b.tp = anterior;
        b.tpd = 1;
      }
    }
  return dias;
}

function Secao({
  titulo,
  resumo,
  children,
  aberto,
}: {
  titulo: string;
  resumo: string;
  children: React.ReactNode;
  aberto?: boolean;
}) {
  return (
    <details className="pl-acc" open={aberto}>
      <summary>
        <span>
          <b>{titulo}</b>
          <small>{resumo}</small>
        </span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="pl-acc__body">{children}</div>
    </details>
  );
}

const DIVISAO = [
  [
    "08:00–12:15 · Específica do dia",
    "Teoria com exemplo resolvido e, depois da pausa, questões da IDECAN. Matérias de peso 2 sempre na hora de cabeça fresca.",
  ],
  [
    "13:30–15:30 · Fixação",
    "Questões da específica de ontem. Voltar a uma matéria no dia seguinte fixa mais do que estudar duas vezes seguidas.",
  ],
  [
    "15:45–17:45 · Básica e jurídica",
    "Uma hora de Português, Informática ou Lógico e uma de jurídico ou Acre, em rodízio, para garantir o mínimo de 1 acerto em cada.",
  ],
  [
    "19:00–20:30 · Redação ou questões",
    "Quarta e sábado: redação. Nos outros dias: 40 questões mistas cronometradas, 2 minutos cada.",
  ],
  [
    "20:30–22:00 · Revisão",
    "Revisão espaçada, caderno de erros e um resumo de uma página escrito de memória.",
  ],
  [
    "Domingo · Simulado",
    "50 questões da semana das 8h às 10h30, correção até o meio-dia e o resto do dia livre.",
  ],
] as const;

const HABITOS = [
  [
    "Questão antes de reler",
    "Ao terminar a teoria, feche o material e faça questões. Lembrar sozinho fixa muito mais do que reler.",
  ],
  [
    "Caderno de erros",
    "Para cada erro: a questão, por que errou e a regra certa em uma linha. Na reta final, você revisa só isso.",
  ],
  ["Revisão 1-7-30", "Revisar 1, 7 e 30 dias depois. A página monta a lista de cada dia sozinha."],
  [
    "Resumo de uma página",
    "À noite, escreva de memória o que estudou. O que não vier é o que você revisa no dia seguinte.",
  ],
  [
    "Explicar em voz alta",
    "Se não consegue explicar um macete em 30 segundos, ainda não aprendeu. Volte ao exemplo resolvido.",
  ],
  [
    "Tempo de prova",
    "São 100 questões e a redação em 5 horas: cerca de 2 minutos por questão e 40 a 50 minutos para a redação. Treine com cronômetro.",
  ],
] as const;

/** Plano de estudo do PC-AC como parte da plataforma. Guarda o progresso nas mesmas chaves de antes, no próprio aparelho. */
export function PlanoEstudoPcAc() {
  const [pronto, setPronto] = useState(false);
  const [inicio, setInicio] = useState(INICIO_PADRAO);
  const [feitos, setFeitos] = useState<Record<string, boolean>>({});
  const [extra, setExtra] = useState<Extra>({});
  const [sel, setSel] = useState(0);
  const [filtro, setFiltro] = useState("Todas");
  const [view, setView] = useState<"agenda" | "resources">("agenda");

  useEffect(() => {
    const salvo = window.localStorage.getItem(KEYS.start);
    const parsed = salvo ? Date.parse(`${salvo}T00:00:00Z`) : NaN;
    if (!Number.isNaN(parsed)) setInicio(parsed);
    setFeitos(ler<Record<string, boolean>>(KEYS.done, {}));
    setExtra(ler<Extra>(KEYS.extra, {}));
    setPronto(true);
  }, []);

  const dias = useMemo(() => montarDias(inicio), [inicio]);
  const N = dias.length;
  const agora = new Date(Date.now() - 5 * 3_600_000);
  const hoje = Math.round(
    (Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate()) - inicio) / DIA_MS,
  );
  const hojeNoPlano = hoje >= 0 && hoje < N;

  useEffect(() => {
    if (pronto) setSel(hojeNoPlano ? hoje : hoje < 0 ? 0 : N - 1);
    // só ao carregar ou quando o início muda
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pronto, inicio]);

  const data = (i: number) => inicio + i * DIA_MS;
  const tarefas = (i: number) => (dias[i]?.s ?? []).map((s, j) => ({ s, j })).filter((o) => o.s.c);
  const ok = (i: number, j: number) => !!feitos[`${i}-${j}`];
  const fracao = (i: number) => {
    const t = tarefas(i);
    return t.length ? t.filter((o) => ok(i, o.j)).length / t.length : 0;
  };
  const alternar = (i: number, j: number) => {
    const prox = { ...feitos };
    if (prox[`${i}-${j}`]) delete prox[`${i}-${j}`];
    else prox[`${i}-${j}`] = true;
    setFeitos(prox);
    gravar(KEYS.done, prox);
  };

  const todos = dias.flatMap((_, i) => tarefas(i).map((o) => [i, o.j] as const));
  const totalBlocos = todos.length;
  const feitosTotal = todos.filter(([i, j]) => ok(i, j)).length;
  const percentual = totalBlocos ? Math.round((feitosTotal / totalBlocos) * 100) : 0;
  const diasProva = examDaysLeft(PCAC_EXAM_DATE) ?? 0;

  const movidos = new Set(
    Object.values(extra)
      .flat()
      .map((o) => `${o[0]}-${o[1]}`),
  );
  const atrasados: [number, number][] = [];
  if (hojeNoPlano || hoje >= N)
    for (let i = 0; i < Math.min(hoje, N); i++)
      for (const o of tarefas(i))
        if (!ok(i, o.j) && !movidos.has(`${i}-${o.j}`)) atrasados.push([i, o.j]);

  const reagendar = (lista: [number, number][]) => {
    const prox: Extra = { ...extra };
    let d = Math.max(hoje + 1, 0);
    for (const it of lista) {
      while (d < N - 2 && (prox[d] ?? []).length >= 2) d++;
      if (d >= N - 2) break;
      prox[d] = [...(prox[d] ?? []), it];
    }
    setExtra(prox);
    gravar(KEYS.extra, prox);
  };

  const manha = (i: number) => {
    const dia = dias[i];
    if (!dia) return null;
    const s = dia.s.find(
      (x) => x.t.startsWith("08:00") && x.c && !["sim", "rev", "mix", "red"].includes(x.k),
    );
    return s ? s.x : null;
  };

  const revisao = [1, 7, 30]
    .map((n) => ({ n, texto: manha(sel - n) }))
    .filter((r): r is { n: number; texto: string } => !!r.texto);

  const mudarInicio = (valor: string) => {
    const ms = Date.parse(`${valor}T00:00:00Z`);
    if (Number.isNaN(ms)) return;
    window.localStorage.setItem(KEYS.start, valor);
    setInicio(ms);
  };

  const selectedDate = new Date(inicio + sel * DIA_MS);
  const monthStart = Date.UTC(selectedDate.getUTCFullYear(), selectedDate.getUTCMonth(), 1);
  const monthEnd = Date.UTC(selectedDate.getUTCFullYear(), selectedDate.getUTCMonth() + 1, 1);
  const desloc = (new Date(monthStart).getUTCDay() + 6) % 7;
  const semanas = Math.ceil((desloc + (monthEnd - monthStart) / DIA_MS) / 7);
  const moveMonth = (delta: number) => {
    const target = Date.UTC(selectedDate.getUTCFullYear(), selectedDate.getUTCMonth() + delta, 1);
    setSel(Math.max(0, Math.min(N - 1, Math.round((target - inicio) / DIA_MS))));
  };

  const porMateria = useMemo(() => {
    const m = new Map<string, { total: number; feito: number }>();
    todos.forEach(([i, j]) => {
      const mat = dias[i]?.s[j]?.m;
      if (!mat) return;
      const cur = m.get(mat) ?? { total: 0, feito: 0 };
      cur.total += 1;
      if (feitos[`${i}-${j}`]) cur.feito += 1;
      m.set(mat, cur);
    });
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dias, feitos]);

  if (!pronto) return <div className="pl" aria-busy="true" />;
  const diaSel = dias[sel];
  const extrasDoDia = (extra[String(sel)] ?? []).flatMap(([i, j]) => {
    const s = dias[i]?.s[j];
    return s ? [{ i, j, s }] : [];
  });

  const linkMateria = (b: Bloco) => {
    const area = b.m ? DADOS.areas[b.m] : undefined;
    return area ? { area, topic: b.tp } : null;
  };

  const Bloco = ({
    i,
    j,
    s,
    reagendado,
  }: {
    i: number;
    j: number;
    s: Bloco;
    reagendado?: boolean;
  }) => {
    const rotaEstudo = linkMateria(s);
    const feito = ok(i, j);
    const assunto = s.tp ? DADOS.assuntos[s.tp] : undefined;
    return (
      <li
        className="pl-bloco"
        data-done={feito || undefined}
        data-pause={!s.c || undefined}
        style={{ ["--mc" as string]: cor(s.m) }}
      >
        <span className="pl-hora">{s.t}</span>
        {s.c ? (
          <button
            type="button"
            className="pl-check"
            aria-pressed={feito}
            aria-label={feito ? "Desmarcar bloco" : "Marcar bloco como feito"}
            onClick={() => alternar(i, j)}
          >
            {feito ? <Check aria-hidden="true" /> : null}
          </button>
        ) : (
          <span className="pl-check pl-check--off" aria-hidden="true" />
        )}
        <span className="pl-txt">
          {s.c && s.m ? <em>{s.m}</em> : null}
          <span>{s.x}</span>
          {assunto ? <small>Assunto: {assunto}</small> : null}
          {reagendado ? <small>Reagendado de {dd(data(i))}</small> : null}
        </span>
        {s.c && rotaEstudo ? (
          <Link
            to="/dashboard/estudo-pc-acre"
            search={rotaEstudo}
            className="pl-go"
            aria-label={`Abrir ${s.m} na área de estudo`}
          >
            Estudar <ArrowRight aria-hidden="true" />
          </Link>
        ) : null}
      </li>
    );
  };

  return (
    <div className="pl">
      <header className="pl-top">
        <div className="pl-id">
          <span className="pl-eyebrow">PC-AC · OFICIAL INVESTIGADOR</span><h1>Planejamento de estudos</h1>
          <p>
            Sua rotina até a prova · 28/02/2027
          </p>
        </div>
        <div className="pl-cd" aria-label={`Faltam ${diasProva} dias para a prova`}>
          <b>{diasProva}</b>
          <span>dias para a prova</span>
        </div>
        <div className="pl-pg">
          <div>
            <span>Seu avanço</span>
            <strong>
              {feitosTotal} de {totalBlocos} blocos · {percentual}%
            </strong>
          </div>
          <progress max={100} value={percentual} aria-label="Avanço do plano" />
        </div>
        <label className="pl-start">
          <span>Início do plano</span>
          <input
            type="date"
            value={isoDia(inicio)}
            max={isoDia(FIM - 12 * DIA_MS)}
            onChange={(e) => mudarInicio(e.target.value)}
          />
        </label>
      </header>

      {atrasados.length > 0 && (
        <div className="pl-alerta" role="status">
          <span>
            <b>{atrasados.length} blocos atrasados.</b> Reagende para os próximos dias, no máximo 2
            por dia.
          </span>
          <button type="button" onClick={() => reagendar(atrasados)}>
            Reagendar atrasados
          </button>
        </div>
      )}

      <nav className="pl-worknav" aria-label="Visualização do planejamento">
        <button type="button" aria-pressed={view === "agenda"} onClick={() => setView("agenda")}>Agenda diária</button>
        <button type="button" aria-pressed={view === "resources"} onClick={() => setView("resources")}>Estratégia e cronograma completo</button>
      </nav>
      {view === "agenda" && <div className="pl-main">
        <section className="pl-dia" aria-live="polite">
          <header>
            <div>
              <h2>
                {sel === hoje ? "Hoje · " : ""}
                {`${SEMANA[new Date(data(sel)).getUTCDay()] ?? ""} ${dd(data(sel))}`}
              </h2>
              <p>
                {tarefas(sel).filter(o => ok(sel, o.j)).length}/{tarefas(sel).length} blocos concluídos · Dia {sel + 1} de {N}
                {diaSel ? ` · ${FASES[diaSel.f] ?? ""}` : ""}
              </p>
            </div>
            <div className="pl-nav">
              <button
                type="button"
                onClick={() => setSel((v) => Math.max(0, v - 1))}
                disabled={sel <= 0}
              >
                Dia anterior
              </button>
              {hojeNoPlano && sel !== hoje ? (
                <button type="button" onClick={() => setSel(hoje)}>
                  Ir para hoje
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setSel((v) => Math.min(N - 1, v + 1))}
                disabled={sel >= N - 1}
              >
                Próximo dia
              </button>
            </div>
          </header>
          <ol className="pl-blocos">
            {(diaSel?.s ?? []).map((s, j) => (
              <Bloco key={`${sel}-${j}`} i={sel} j={j} s={s} />
            ))}
            {extrasDoDia.map(({ i, j, s }) => (
              <Bloco key={`x-${i}-${j}`} i={i} j={j} s={s} reagendado />
            ))}
          </ol>
        </section>

        <aside className="pl-side">
          <details className="pl-box pl-review">
            <summary>Revisão espaçada · {dd(data(sel))} <span>{revisao.length} tópicos</span></summary>

            <p>
              Revise as matérias de 1, 7 e 30 dias atrás: ler o resumo, refazer 5 questões, corrigir
              sem olhar.
            </p>
            {revisao.length ? (
              <ul>
                {revisao.map((r) => (
                  <li key={r.n}>
                    <b>{r.n === 1 ? "Ontem" : `${r.n} dias atrás`}</b>
                    <span>{r.texto}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pl-vazio">Ainda não há matéria para revisar neste dia.</p>
            )}
          </details>
          <section className="pl-box" aria-labelledby="pl-sem">
            <h2 id="pl-sem">Calendário de estudos</h2>
            <div className="pl-month pl-nav">
              <button type="button" aria-label="Mês anterior" disabled={monthStart <= inicio} onClick={()=>moveMonth(-1)}>‹</button>
              <strong>{new Intl.DateTimeFormat("pt-BR",{month:"long",year:"numeric",timeZone:"UTC"}).format(selectedDate)}</strong>
              <button type="button" aria-label="Próximo mês" disabled={monthEnd > data(N-1)} onClick={()=>moveMonth(1)}>›</button>
            </div>
            <div className="pl-grade" role="group" aria-label="Escolha um dia do plano">
              {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((l, k) => (
                <span key={k} className="pl-sem">
                  {l}
                </span>
              ))}
              {Array.from({ length: semanas * 7 }, (_, k) => {
                const cellDate = monthStart + (k - desloc) * DIA_MS;
                const i = Math.round((cellDate - inicio) / DIA_MS);
                const d = cellDate >= monthStart && cellDate < monthEnd && i >= 0 && i < N ? dias[i] : undefined;
                if (!d) return <span key={k} />;
                return (
                  <button
                    key={k}
                    type="button"
                    className="pl-cel"
                    data-f={d.f}
                    data-sel={i === sel || undefined}
                    data-hoje={i === hoje || undefined}
                    aria-label={`Dia ${i + 1}, ${dd(data(i))}`}
                    aria-current={i === sel ? "date" : undefined}
                    onClick={() => setSel(i)}
                    title={`${dd(data(i))} · ${Math.round(fracao(i) * 100)}% feito`}
                  >
                    <span>{new Date(data(i)).getUTCDate()}</span>
                    <i style={{ width: `${fracao(i) * 100}%` }} />
                  </button>
                );
              })}
            </div>
            <ul className="pl-legenda">
              {[1, 2, 3].map((f) => (
                <li key={f} data-f={f}>
                  {FASES[f]}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>}

      {view === "resources" && <div className="pl-accs">
        <Secao
          titulo="Onde a IDECAN mais cobra e seu avanço"
          resumo="Prioridades por matéria e progresso real"
        >
          <div className="pl-duas">
            <div>
              <h3>Onde a IDECAN mais cobra</h3>
              <p className="pl-nota">
                Chance de cada assunto cair, pelo levantamento de provas da IDECAN na plataforma. O
                edital não diz quantas das 60 específicas são de cada matéria.
              </p>
              {DADOS.prioridades.map(([materia, itens]) => (
                <div key={materia} className="pl-prio">
                  <b>{materia}</b>
                  {itens.map(([nome, v]) => (
                    <div key={nome} className="pl-linha">
                      <span>{nome}</span>
                      <i aria-hidden="true">
                        <u style={{ width: `${v}%` }} />
                      </i>
                      <b>{v}%</b>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div>
              <h3>Seu avanço por matéria</h3>
              {porMateria.map(([m, v]) => (
                <div key={m} className="pl-linha" style={{ ["--mc" as string]: cor(m) }}>
                  <span>{m}</span>
                  <i aria-hidden="true">
                    <u style={{ width: `${(v.feito / v.total) * 100}%` }} />
                  </i>
                  <b>
                    {v.feito}/{v.total}
                  </b>
                </div>
              ))}
              <p className="pl-nota">
                Para não ser eliminado: pelo menos 80 dos 160 pontos e pelo menos 1 acerto em cada
                uma das 8 matérias básicas e jurídicas.
              </p>
            </div>
          </div>
        </Secao>

        <Secao
          titulo="Como o dia está dividido"
          resumo="Os blocos fixos de cada dia, das 8h às 22h"
        >
          <div className="pl-cards">
            {DIVISAO.map(([t, p]) => (
              <div key={t}>
                <b>{t}</b>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <p className="pl-nota">
            Estatística fica só em manutenção: você já fez uma semana dela. Ela volta em 2 manhãs
            para fechar lacunas e em questões aos sábados.
          </p>
        </Secao>

        <Secao
          titulo="Treino de redação e banco de temas"
          resumo="Critérios IDECAN, estrutura de 25 linhas e temas"
        >
          <div className="pl-duas">
            <div>
              <p>
                A redação vale 40 pontos e precisa de pelo menos 20. São 20 a 30 linhas sobre
                conhecimento específico do cargo. Menos de 20 linhas, fuga do tema, lápis ou letra
                ilegível dão zero.
              </p>
              <h3>Como o IDECAN corrige</h3>
              <ul className="pl-crit">
                <li>
                  <b>Aspecto técnico · 16 pts</b>
                  <span>
                    Entender a proposta, dominar o conteúdo da carreira, organizar os argumentos,
                    resolver o problema dado.
                  </span>
                </li>
                <li>
                  <b>Aspecto textual · 12 pts</b>
                  <span>
                    Estrutura do tipo de texto, coerência e coesão. Cada erro desconta 0,50.
                  </span>
                </li>
                <li>
                  <b>Aspecto formal · 12 pts</b>
                  <span>
                    Norma-padrão: pontuação, ortografia, concordância, regência. Cada erro desconta
                    0,20.
                  </span>
                </li>
              </ul>
              <h3>Estrutura que cabe em 25 linhas</h3>
              <ul className="pl-lista">
                <li>
                  <b>Introdução, 4 a 5 linhas:</b> contextualize e diga a sua tese em uma frase.
                </li>
                <li>
                  <b>Desenvolvimento 1, 7 a 8 linhas:</b> o conceito técnico (o que é, como se faz)
                  com um exemplo concreto.
                </li>
                <li>
                  <b>Desenvolvimento 2, 7 a 8 linhas:</b> limites, cuidados ou riscos, com a base
                  legal ou técnica.
                </li>
                <li>
                  <b>Conclusão, 4 a 5 linhas:</b> retome a tese e proponha a solução ou o
                  procedimento.
                </li>
              </ul>
              <h3>Checklist depois de escrever</h3>
              <ul className="pl-lista">
                <li>Respondi exatamente ao que o tema pediu?</li>
                <li>Usei pelo menos 3 termos técnicos certos da matéria?</li>
                <li>Cada parágrafo tem uma ideia só?</li>
                <li>Fiquei entre 20 e 30 linhas?</li>
                <li>Reli procurando acento, vírgula e concordância?</li>
              </ul>
            </div>
            <div>
              <h3>Banco de temas</h3>
              <p className="pl-nota">Temas no estilo do cargo, ligados às específicas.</p>
              <ol className="pl-lista pl-lista--num">
                {DADOS.temas.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
          </div>
        </Secao>

        <Secao titulo="O que acelera o aprendizado" resumo="Seis hábitos que mais fixam o conteúdo">
          <div className="pl-cards">
            {HABITOS.map(([t, p]) => (
              <div key={t}>
                <b>{t}</b>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </Secao>

        <Secao titulo="Cronograma completo" resumo="Todos os dias, filtrando por matéria">
          <div className="pl-chips" role="toolbar" aria-label="Filtrar por matéria">
            {["Todas", ...Object.keys(DADOS.areas)].map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={filtro === m}
                onClick={() => setFiltro(m)}
              >
                {m}
              </button>
            ))}
          </div>
          <ol className="pl-lista-dias">
            {dias.map((d, i) => {
              const blocos = d.s.filter((b) => b.c && (filtro === "Todas" || b.m === filtro));
              if (!blocos.length) return null;
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => {
                      setSel(i);
                      setView("agenda");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <b>
                      {SEMANA[new Date(data(i)).getUTCDay()]} {dd(data(i))}
                    </b>
                    <span>{blocos.map((b) => b.x).join(" · ")}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Secao>
      </div>}
      <p className="pl-rodape">
        <CalendarClock aria-hidden="true" /> O progresso fica salvo neste aparelho. Prova em
        28/02/2027.
      </p>
    </div>
  );
}
