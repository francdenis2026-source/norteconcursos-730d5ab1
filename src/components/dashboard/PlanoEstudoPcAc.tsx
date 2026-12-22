import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { AlarmClock, ArrowRight, CalendarClock, CalendarDays, CalendarPlus, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, FileText, PanelRightClose, PanelRightOpen, RotateCcw, SlidersHorizontal, Table2, X } from "lucide-react";
import dados from "@/data/planoEstudoPcAc.json";
import { examDaysLeft } from "@/lib/examClock";
import { PCAC_EXAM_DATE } from "@/lib/pcAcreStudyPlan";
import "@/styles/plano-estudo.css";
import "@/styles/plano-estudo-v2.css";
import "@/styles/plano-estudo-pro.css";
import "@/styles/plano-semana.css";
import "@/styles/plano-workspace-pro.css";
import "@/styles/plano-compact-mobile.css";
import "@/styles/plano-topbar.css";
import "@/styles/planner-editorial.css";
import { useAuthStatus } from "@/hooks/useDashboard";
import { usePlanoAtividade } from "@/hooks/usePlanoAtividade";
import { canonicalSubject, topicIdentity } from "@/lib/subjects";
import { ROTULO_TIPO, destinoDoBloco, materiaTreino, metaQuestoes, minutosDoBloco, partesDoTexto, tipoDoBloco, type EstadoBloco, type TipoBloco } from "@/lib/planoBloco";
import { CampoData, CampoPasso } from "@/components/dashboard/PlanoCampos";
import { dataBR, horaTexto, lerHora, mascararHora } from "@/lib/planoCampos";
import { StudyHubMenu } from "@/components/dashboard/StudyHubNav";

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
  horario: "pcac-plano-horario",
  lateral: "pcac-plano-lateral",
} as const;

/** Horário do dia de estudo: tudo o que o aluno pode ajustar sem mudar o conteúdo do plano. */
/** bloco 0 = automático: os blocos se ajustam para caber entre o início e o fim do dia. */
type Horario = { inicio: string; fim: string; bloco: number; pausa: number; almoco: number };
const HORARIO_PADRAO: Horario = { inicio: "08:00", fim: "22:00", bloco: 120, pausa: 15, almoco: 75 };
const hhmm = (min: number) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/** Refaz os horários de cada dia a partir da preferência do aluno; o conteúdo dos blocos não muda. */
function retimar(dias: Dia[], h: Horario): Dia[] {
  const padrao = h.inicio === HORARIO_PADRAO.inicio && h.bloco === HORARIO_PADRAO.bloco && h.pausa === HORARIO_PADRAO.pausa && h.almoco === HORARIO_PADRAO.almoco;
  if (padrao) return dias;
  const minutos = (valor: string, reserva: number) => {
    const [a, b] = valor.split(":");
    const hh = Number(a);
    const mm = Number(b);
    return (Number.isFinite(hh) ? hh : reserva) * 60 + (Number.isFinite(mm) ? mm : 0);
  };
  const base = minutos(h.inicio, 8);
  const limite = Math.max(base + 60, minutos(h.fim, 22));
  return dias.map((d) => {
    const blocos = d.s.filter((b) => b.c).length;
    const almocos = d.s.filter((b) => !b.c && /almo/i.test(b.x)).length;
    const pausas = d.s.filter((b) => !b.c && !/almo/i.test(b.x)).length;
    const livre = limite - base - almocos * h.almoco - pausas * h.pausa;
    const bloco = h.bloco > 0 ? h.bloco : Math.max(30, Math.floor(livre / Math.max(1, blocos) / 5) * 5);
    let t = base;
    return {
      ...d,
      s: d.s.map((b) => {
        if (b.c) { const ini = t; t += bloco; return { ...b, t: `${hhmm(ini)}–${hhmm(t)}` }; }
        const almoco = /almo/i.test(b.x);
        const ini = t;
        t += almoco ? h.almoco : h.pausa;
        return { ...b, t: hhmm(ini), x: almoco ? b.x : `Pausa de ${h.pausa} min` };
      }),
    };
  });
}

/** Hora em que o dia mais cheio termina, com os ajustes escolhidos. */
function fimDoDia(dias: Dia[]): string {
  let fim = "";
  for (const d of dias) {
    const ultimo = [...d.s].reverse().find((b) => b.c);
    const hora = ultimo?.t.split("–")[1] ?? "";
    if (hora > fim) fim = hora;
  }
  return fim;
}
const DIA_MS = 86_400_000;
const SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"] as const;
const FASES = ["", "Teoria e questões", "Revisão e simulados", "Reta final"] as const;
/** Dia da prova; o cronograma termina na véspera. */
const PROVA = Date.UTC(2027, 1, 28);
const FIM = PROVA - 86_400_000;
const INICIO_PADRAO = Date.UTC(2026, 11, 1);
/** Limites para o início do plano: até seis meses antes da prova e pelo menos 13 dias de estudo. */
const INICIO_MIN = PROVA - 180 * DIA_MS;
const INICIO_MAX = FIM - 12 * DIA_MS;
const soDigitos = (t: string) => t.replace(/\D/g, "").slice(0, 3);
const lerMinutos = (t: string) => (/^\d+$/.test(t) ? Number(t) : null);

type Extra = Record<string, [number, number][]>;
type Auto = { feito: boolean; atual?: number; meta?: number; motivo: string };
const ROTULO_ACAO: Record<TipoBloco, string> = { teoria: "Estudar", questoes: "Praticar", mistas: "Praticar", simulado: "Simulado", revisao: "Revisar", redacao: "Escrever" };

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

function gravarTexto(key: string, valor: string) {
  try {
    window.localStorage.setItem(key, valor);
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
  } else if (disponiveis > dias.length) {
    // Mais tempo que o plano-base: repete dias de revisão da fase 2, espalhados, até a véspera.
    const base = dias
      .map((d, i) => (d.f === 2 && !d.s.some((x) => /Simulado/i.test(x.x)) ? i : -1))
      .filter((i) => i >= 0);
    const fonte = base.length ? base : dias.map((_, i) => i);
    const sobra = disponiveis - dias.length;
    const inserir = new Map<number, Dia[]>();
    for (let q = 0; q < sobra; q++) {
      const alvo = fonte[q % fonte.length]!;
      const copia = dias[alvo]!;
      const lista = inserir.get(alvo) ?? [];
      lista.push({ ...copia, s: copia.s.map((b) => ({ ...b })) });
      inserir.set(alvo, lista);
    }
    dias = dias.flatMap((d, i) => [d, ...(inserir.get(i) ?? [])]);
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
  const [view, setView] = useState<"agenda" | "week" | "resources">("agenda");
  const [semSel, setSemSel] = useState(0);
  const [horario, setHorario] = useState<Horario>(HORARIO_PADRAO);
  const [rascunho, setRascunho] = useState<Horario>(HORARIO_PADRAO);
  const [avisoHorario, setAvisoHorario] = useState("");
  const [lateralAberta, setLateralAberta] = useState(false);
  const [mesCursor, setMesCursor] = useState<number | null>(null);
  const agendaRef = useRef<HTMLOListElement>(null);
  const calendarRef = useRef<HTMLElement>(null);
  const calendarToggleRef = useRef<HTMLButtonElement>(null);
  const focusDay = useRef<number | null>(null);
  const { user } = useAuthStatus();
  const [aberto, setAberto] = useState<[number, number] | null>(null);
  const [tick, setTick] = useState(0);
  const [cfgAberta, setCfgAberta] = useState(false);
  const cfgRef = useRef<HTMLDivElement>(null);
  const cfgBtnRef = useRef<HTMLButtonElement>(null);
  /** undefined = data em vigor; null = o que foi digitado ainda não é uma data que serve. */
  const [dataRascunho, setDataRascunho] = useState<string | null | undefined>(undefined);
  const [confirmando, setConfirmando] = useState(false);
  const [zerar, setZerar] = useState(true);
  useEffect(() => {
    if (!cfgAberta) return;
    // Camada superior do navegador: nenhum botão flutuante ou rodapé cobre o painel.
    const painel = cfgRef.current?.querySelector<HTMLElement>("#pl-cfg-panel");
    const posicionar = () => {
      const b = cfgBtnRef.current?.getBoundingClientRect();
      if (!painel || !b) return;
      const direita = Math.min(window.innerWidth - b.right, window.innerWidth - painel.offsetWidth - 12);
      painel.style.setProperty("--cfg-top", `${Math.round(b.bottom + 8)}px`);
      painel.style.setProperty("--cfg-right", `${Math.round(Math.max(12, direita))}px`);
    };
    painel?.showPopover?.();
    posicionar();
    window.addEventListener("resize", posicionar);
    const fora = (e: PointerEvent) => {
      if (cfgRef.current && !cfgRef.current.contains(e.target as Node)) setCfgAberta(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setCfgAberta(false); cfgBtnRef.current?.focus(); }
    };
    window.addEventListener("pointerdown", fora);
    window.addEventListener("keydown", esc);
    const foco = window.setTimeout(() => {
      cfgRef.current?.querySelector<HTMLElement>("summary")?.focus({ preventScroll: true });
    }, 40);
    return () => {
      window.removeEventListener("resize", posicionar);
      window.removeEventListener("pointerdown", fora);
      window.removeEventListener("keydown", esc);
      window.clearTimeout(foco);
    };
  }, [cfgAberta]);
  /** Os comandos do plano vivem na barra superior do app, não em uma barra própria na tela. */
  const [topSlot, setTopSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setTopSlot(document.getElementById("app-topbar-slot"));
  }, []);
  useEffect(() => {
    const id = window.setInterval(() => setTick((v) => v + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => { if (e.key === "Escape") setAberto(null); };
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberto]);

  useEffect(() => {
    const salvo = window.localStorage.getItem(KEYS.start);
    const parsed = salvo ? Date.parse(`${salvo}T00:00:00Z`) : NaN;
    if (!Number.isNaN(parsed)) setInicio(parsed);
    setFeitos(ler<Record<string, boolean>>(KEYS.done, {}));
    setExtra(ler<Extra>(KEYS.extra, {}));
    const h = { ...HORARIO_PADRAO, ...ler<Partial<Horario>>(KEYS.horario, {}) };
    setHorario(h);
    setRascunho(h);
    setLateralAberta(ler<boolean>(KEYS.lateral, window.matchMedia("(min-width: 920px)").matches));
    setPronto(true);
  }, []);

  const dias = useMemo(() => retimar(montarDias(inicio), horario), [inicio, horario]);
  const mudarHorario = (parcial: Partial<Horario>) => setRascunho((atual) => ({ ...atual, ...parcial }));
  const salvarHorario = (valor: Horario, texto: string) => {
    setHorario(valor);
    setRascunho(valor);
    gravar(KEYS.horario, valor);
    setAvisoHorario(texto);
    setCfgAberta(false);
    window.setTimeout(() => setAvisoHorario(""), 4000);
  };
  const horarioMudou = JSON.stringify(rascunho) !== JSON.stringify(horario);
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
  const atividade = usePlanoAtividade(user?.id, isoDia(inicio));
  /** O que o sistema já reconheceu do que o aluno fez (questões respondidas, simulado, assunto estudado). */
  const auto = useMemo(() => {
    const out: Record<string, Auto> = {};
    dias.forEach((d, i) => {
      const dia = isoDia(inicio + i * DIA_MS);
      const pool = new Map<string, number>();
      for (const [k, n] of atividade.porDisciplina) if (k.startsWith(`${dia}|`)) pool.set(k.slice(11), n);
      const sim = atividade.simulado.get(dia) ?? 0;
      d.s.forEach((b, j) => {
        if (!b.c) return;
        const tipo = tipoDoBloco(b);
        const meta = metaQuestoes(b);
        const chave = `${i}-${j}`;
        if (tipo === "teoria") {
          if (b.tp && atividade.estudados.has(b.tp)) out[chave] = { feito: true, motivo: "Este assunto está marcado como estudado na área de estudo." };
        } else if (tipo === "simulado") {
          const alvo = Math.ceil(meta * 0.8);
          out[chave] = { feito: sim >= alvo, atual: sim, meta, motivo: `Você respondeu ${sim} questões de simulado neste dia.` };
        } else if (tipo === "questoes") {
          const mat = materiaTreino(b);
          const id = mat ? topicIdentity(canonicalSubject(mat)) : "";
          const tem = pool.get(id) ?? 0;
          if (tem >= meta) pool.set(id, tem - meta);
          out[chave] = { feito: tem >= meta, atual: tem, meta, motivo: `Você respondeu ${tem} questões de ${b.m ?? mat} neste dia.` };
        } else if (tipo === "mistas") {
          const tem = [...pool.values()].reduce((a, c) => a + c, 0);
          if (tem >= meta) {
            let falta = meta;
            for (const [k, n] of [...pool.entries()].sort((a, c) => c[1] - a[1])) { const t = Math.min(n, falta); pool.set(k, n - t); falta -= t; }
          }
          out[chave] = { feito: tem >= meta, atual: tem, meta, motivo: `Você respondeu ${tem} questões neste dia.` };
        }
      });
    });
    return out;
  }, [dias, inicio, atividade]);
  const ok = (i: number, j: number) => {
    const manual = feitos[`${i}-${j}`];
    return manual !== undefined ? manual : !!auto[`${i}-${j}`]?.feito;
  };
  void tick;
  const agoraMs = Date.now() - 5 * 3_600_000;
  const estado = (i: number, j: number, b: Bloco): EstadoBloco => {
    if (ok(i, j)) return "feito";
    const [a, f] = minutosDoBloco(b.t);
    if (agoraMs >= inicio + i * DIA_MS + f * 60_000) return "atrasado";
    if (agoraMs >= inicio + i * DIA_MS + a * 60_000) return "agora";
    return "futuro";
  };
  const fracao = (i: number) => {
    const t = tarefas(i);
    return t.length ? t.filter((o) => ok(i, o.j)).length / t.length : 0;
  };
  const alternar = (i: number, j: number) => {
    const prox = { ...feitos };
    // Grava a escolha explícita (inclusive "não feito"), para ela valer também sobre o que o sistema detectou.
    prox[`${i}-${j}`] = !ok(i, j);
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

  const inicioIso = isoDia(inicio);
  const dataEscolhida = dataRascunho === undefined ? inicioIso : dataRascunho;
  const dataMudou = !!dataEscolhida && dataEscolhida !== inicioIso;
  const horaIni = lerHora(rascunho.inicio) ?? 480;
  const horaFim = lerHora(rascunho.fim) ?? 1320;
  const horarioValido = horaFim > horaIni;
  const podeSalvar = !!dataEscolhida && horarioValido && (dataMudou || horarioMudou);
  const textoSalvo = `Horários salvos: ${rascunho.inicio} às ${rascunho.fim}, ${rascunho.bloco > 0 ? `blocos de ${rascunho.bloco} min` : "blocos automáticos"}, intervalo de ${rascunho.pausa} min.`;
  /** Como fica o dia mais cheio com o que está na janela, antes de salvar. */
  const fimPrevisto = useMemo(
    () => (cfgAberta && dataEscolhida && horarioValido ? fimDoDia(retimar(montarDias(Date.parse(`${dataEscolhida}T00:00:00Z`)), rascunho)) : ""),
    [cfgAberta, dataEscolhida, horarioValido, rascunho],
  );
  const fecharCfg = () => { setCfgAberta(false); cfgBtnRef.current?.focus(); };
  const salvarCfg = () => {
    if (dataMudou) setConfirmando(true);
    else salvarHorario(rascunho, textoSalvo);
  };
  const confirmarInicio = () => {
    if (!dataEscolhida) return;
    gravarTexto(KEYS.start, dataEscolhida);
    // Os índices dos dias mudam ao recalcular: reagendamentos antigos deixam de valer.
    setExtra({});
    gravar(KEYS.extra, {});
    if (zerar) {
      setFeitos({});
      gravar(KEYS.done, {});
    }
    setInicio(Date.parse(`${dataEscolhida}T00:00:00Z`));
    setDataRascunho(undefined);
    salvarHorario(rascunho, `Cronograma refeito a partir de ${dataBR(dataEscolhida)}.`);
  };
  const hojeIso = isoDia(Date.UTC(agora.getUTCFullYear(), agora.getUTCMonth(), agora.getUTCDate()));
  const previa = dataMudou ? Math.floor((FIM - Date.parse(`${dataEscolhida}T00:00:00Z`)) / DIA_MS) + 1 : 0;

  const exportar = (tipo: "csv" | "ics" | "pdf") => {
    const linhas = dias.flatMap((d, i) =>
      d.s.filter((b) => b.c).map((b) => ({ data: isoDia(data(i)), dia: i + 1, fase: FASES[d.f] ?? "", hora: b.t, materia: b.m ?? "", tarefa: b.x, assunto: b.tp ?? "", feito: ok(i, d.s.indexOf(b)) })),
    );
    const baixar = (conteudo: string, nome: string, mime: string) => {
      const url = URL.createObjectURL(new Blob([conteudo], { type: mime }));
      const a = document.createElement("a");
      a.href = url;
      a.download = nome;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    if (tipo === "csv") {
      const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
      const cab = ["Data", "Dia", "Fase", "Horário", "Matéria", "Tarefa", "Assunto", "Concluído"];
      const corpo = linhas.map((l) => [l.data.split("-").reverse().join("/"), l.dia, l.fase, l.hora, l.materia, l.tarefa, l.assunto, l.feito ? "Sim" : "Não"].map(esc).join(";"));
      baixar("\ufeff" + [cab.map(esc).join(";"), ...corpo].join("\r\n"), "cronograma-pc-ac.csv", "text/csv;charset=utf-8");
    } else if (tipo === "ics") {
      const hm = (h: string) => h.replace(":", "") + "00";
      const evs = linhas.map((l, n) => {
        const [h1 = "08:00", h2 = h1] = l.hora.split(/[–-]/).map((x) => x.trim());
        const d = l.data.replace(/-/g, "");
        const txt = (v: string) => v.replace(/[,;\\]/g, (c) => "\\" + c).replace(/\n/g, " ");
        return ["BEGIN:VEVENT", `UID:pcac-${d}-${n}@norteconcursos`, `DTSTAMP:${d}T000000`, `DTSTART;TZID=America/Rio_Branco:${d}T${hm(h1)}`, `DTEND;TZID=America/Rio_Branco:${d}T${hm(h2)}`, `SUMMARY:${txt(l.materia ? `${l.materia}: ${l.tarefa}` : l.tarefa)}`, l.assunto ? `DESCRIPTION:${txt(l.assunto)}` : "", "END:VEVENT"].filter(Boolean).join("\r\n");
      });
      baixar(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Norte Concursos//Plano PC-AC//PT", ...evs, "END:VCALENDAR"].join("\r\n"), "cronograma-pc-ac.ics", "text/calendar;charset=utf-8");
    } else {
      const pdfDias = dias.map((d, i) => ({
        iso: isoDia(data(i)),
        dia: i + 1,
        fase: FASES[d.f] ?? "",
        blocos: d.s.map((b, j) => ({ b, j })).filter(({ b }) => b.c).map(({ b, j }) => ({ hora: b.t, materia: b.m ?? "", tarefa: b.x, assunto: b.tp ?? "", feito: ok(i, j), cor: cor(b.m) })),
      }));
      void import("@/lib/planoEstudoPdf").then((m) => m.gerarPlanoEstudoPdf({ dias: pdfDias }));
    }
  };

  const selectedDate = new Date(inicio + sel * DIA_MS);
  const monthStart = mesCursor ?? Date.UTC(selectedDate.getUTCFullYear(), selectedDate.getUTCMonth(), 1);
  const monthDate = new Date(monthStart);
  const monthEnd = Date.UTC(monthDate.getUTCFullYear(), monthDate.getUTCMonth() + 1, 1);
  const desloc = (new Date(monthStart).getUTCDay() + 6) % 7;
  const semanas = Math.ceil((desloc + (monthEnd - monthStart) / DIA_MS) / 7);
  const moveMonth = (delta: number) => {
    const target = Date.UTC(monthDate.getUTCFullYear(), monthDate.getUTCMonth() + delta, 1);
    if (target <= data(N - 1) && Date.UTC(monthDate.getUTCFullYear(), monthDate.getUTCMonth() + delta + 1, 1) > inicio) setMesCursor(target);
  };
  const toggleCalendar = () => {
    const next = !lateralAberta;
    setLateralAberta(next);
    gravar(KEYS.lateral, next);
    if (next && window.matchMedia("(max-width: 919px)").matches) {
      requestAnimationFrame(() => calendarRef.current?.querySelector<HTMLButtonElement>(".pl-calendar-close")?.focus());
    }
  };
  const selectCalendarDay = (i: number) => {
    setSel(i);
    setMesCursor(null);
    if (window.matchMedia("(max-width: 919px)").matches) {
      setLateralAberta(false);
      gravar(KEYS.lateral, false);
      calendarToggleRef.current?.focus();
    }
  };
  useEffect(() => { setMesCursor(null); }, [sel, inicio]);
  useEffect(() => {
    if (focusDay.current === null) return;
    calendarRef.current?.querySelector<HTMLButtonElement>('[data-day-index="' + focusDay.current + '"]')?.focus();
    focusDay.current = null;
  }, [sel, monthStart]);

  const porMateria = useMemo(() => {
    const m = new Map<string, { total: number; feito: number }>();
    todos.forEach(([i, j]) => {
      const mat = dias[i]?.s[j]?.m;
      if (!mat) return;
      const cur = m.get(mat) ?? { total: 0, feito: 0 };
      cur.total += 1;
      if (ok(i, j)) cur.feito += 1;
      m.set(mat, cur);
    });
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dias, feitos, auto]);

  // Em telas estreitas o conteúdo inteiro rola; em listas internas, retorna ao início ao mudar o dia.
  useEffect(() => {
    const list = agendaRef.current;
    if (!pronto || view !== "agenda" || !list) return;
    list.scrollTop = 0;
    list.closest("#dashboard-content")?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [pronto, sel, view]);

  if (!pronto) return <div className="pl pl-studio" aria-busy="true" />;
  const diaSel = dias[sel];
  const extrasDoDia = (extra[String(sel)] ?? []).flatMap(([i, j]) => {
    const s = dias[i]?.s[j];
    return s ? [{ i, j, s }] : [];
  });

  // Hoje: o primeiro bloco ainda por vir (ou em andamento) vira o ponto de partida da lista.
  const proxJ = sel === hoje ? (diaSel?.s ?? []).findIndex((b, j) => b.c && (estado(sel, j, b) === "agora" || estado(sel, j, b) === "futuro")) : -1;

  const renderBloco = ({
    i,
    j,
    s,
    reagendado,
    prox,
  }: {
    i: number;
    j: number;
    s: Bloco;
    reagendado?: boolean;
    prox?: boolean;
  }) => {
    const feito = ok(i, j);
    const e = estado(i, j, s);
    const tipo = tipoDoBloco(s);
    const dest = destinoDoBloco(s, s.m ? DADOS.areas[s.m] : undefined);
    const assunto = s.tp ? DADOS.assuntos[s.tp] : undefined;
    const a = auto[`${i}-${j}`];
    return (
      <li
        key={`${reagendado ? "x-" : ""}${i}-${j}`}
        className="pl-bloco"
        data-done={feito || undefined}
        data-e={s.c ? e : undefined}
        data-pause={!s.c || undefined}
        data-prox={prox || undefined}
        style={{ ["--mc" as string]: cor(s.m) }}
      >
        <span className="pl-hora">{s.t}</span>
        {s.c ? (
          <button
            type="button"
            className="pl-check"
            aria-pressed={feito}
            aria-label={`${feito ? "Desmarcar" : "Concluir"}: ${s.x}, ${s.t}`}
            onClick={() => alternar(i, j)}
          >
            <span className="pl-checkmark" aria-hidden="true">{feito ? <Check /> : null}</span>
          </button>
        ) : (
          <span className="pl-check pl-check--off" aria-hidden="true" />
        )}
        {s.c ? (
          <button type="button" className="pl-txt" aria-haspopup="dialog" onClick={() => setAberto([i, j])}>
            <span className="pl-row-meta">
              {s.m ? <em>{s.m}</em> : <em>{ROTULO_TIPO[tipo]}</em>}
              {e === "atrasado" ? <small className="pl-late" title="O horário passou e o bloco ainda não foi concluído.">Atrasado</small> : null}
              {e === "agora" ? <small className="pl-now">Em andamento</small> : null}
              {feito ? <small className="pl-complete"><Check aria-hidden="true" /> Feito</small> : null}
              {reagendado ? <small>Reagendado de {dd(data(i))}</small> : null}
            </span>
            <span className="pl-task-title">{s.x}</span>
            {assunto ? <small>Assunto: {assunto}</small> : null}
            {a?.meta && !feito ? <small>{Math.min(a.atual ?? 0, a.meta)} de {a.meta} questões feitas neste dia</small> : null}
            {feito && a?.feito && feitos[`${i}-${j}`] === undefined ? <small>Reconhecido automaticamente</small> : null}
          </button>
        ) : (
          <span className="pl-txt">
            <span>{s.x}</span>
          </span>
        )}
        {s.c && dest ? (
          <Link
            to={dest.to as never}
            search={dest.search as never}
            className="pl-go"
            aria-label={dest.rotulo}
          >
            {ROTULO_ACAO[tipo]} <ArrowRight aria-hidden="true" />
          </Link>
        ) : null}
      </li>
    );
  };

  const detalhe = () => {
    if (!aberto) return null;
    const [i, j] = aberto;
    const s = dias[i]?.s[j];
    if (!s) return null;
    const tipo = tipoDoBloco(s);
    const dest = destinoDoBloco(s, s.m ? DADOS.areas[s.m] : undefined);
    const a = auto[`${i}-${j}`];
    const e = estado(i, j, s);
    const feito = ok(i, j);
    const manual = feitos[`${i}-${j}`] === true;
    const { titulo, resto } = partesDoTexto(s);
    const assunto = s.tp ? DADOS.assuntos[s.tp] : undefined;
    const situacao = feito
      ? manual ? "Feito: marcado por você." : "Feito: reconhecido pela sua atividade na plataforma."
      : e === "atrasado" ? "O horário passou e o bloco ainda não foi concluído."
      : e === "agora" ? "Este bloco está no horário agora."
      : "Ainda não chegou a hora deste bloco.";
    if (typeof document === "undefined") return null;
    return createPortal(
      <div className="pl-det" onClick={(ev) => { if (ev.target === ev.currentTarget) setAberto(null); }}>
        <aside className="pl-det__box" role="dialog" aria-modal="true" aria-labelledby="pl-det-t" style={{ ["--mc" as string]: cor(s.m) }}>
          <header>
            <span className="pl-det__tipo">{ROTULO_TIPO[tipo]}</span>
            <button type="button" className="pl-det__x" aria-label="Fechar" autoFocus onClick={() => setAberto(null)}><X aria-hidden="true" /></button>
          </header>
          <h3 id="pl-det-t">{s.m ?? titulo}</h3>
          <p className="pl-det__quando">{SEMANA[new Date(data(i)).getUTCDay()]} {dd(data(i))} · {s.t} · Dia {i + 1} de {N}</p>
          <p className="pl-det__texto">{resto || s.x}</p>
          {assunto ? <p className="pl-det__assunto">Assunto do edital: <b>{assunto}</b></p> : null}
          <p className="pl-det__estado" data-e={e}>{situacao}</p>
          {a?.meta ? (
            <div className="pl-det__prog">
              <progress max={a.meta} value={Math.min(a.atual ?? 0, a.meta)} aria-label="Questões feitas neste dia" />
              <small>{a.motivo} Meta do bloco: {a.meta}.</small>
            </div>
          ) : a?.feito ? <p className="pl-det__nota">{a.motivo}</p> : null}
          <div className="pl-det__acoes">
            {dest ? (
              <Link to={dest.to as never} search={dest.search as never} className="pl-det__go" onClick={() => setAberto(null)}>
                {dest.rotulo} <ArrowRight aria-hidden="true" />
              </Link>
            ) : null}
            <button type="button" onClick={() => alternar(i, j)}>{feito ? "Desmarcar" : "Marcar como feito"}</button>
            <button type="button" onClick={() => { setSel(i); setView("agenda"); setAberto(null); }}>Ver o dia inteiro</button>
          </div>
        </aside>
      </div>,
      document.body,
    );
  };

  const totalSemanas = Math.ceil(N / 7);
  const w = Math.min(Math.max(semSel, 0), totalSemanas - 1);
  const ini = w * 7;
  const idx = Array.from({ length: 7 }, (_, k) => ini + k).filter((i) => i < N);
  const faseSem = (k: number) => {
    const cont: Record<number, number> = {};
    for (let i = k * 7; i < Math.min(N, k * 7 + 7); i++) cont[dias[i]!.f] = (cont[dias[i]!.f] ?? 0) + 1;
    return Number(Object.entries(cont).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 1);
  };
  const fracSem = (k: number) => {
    let t = 0, f = 0;
    for (let i = k * 7; i < Math.min(N, k * 7 + 7); i++) for (const o of tarefas(i)) { t++; if (ok(i, o.j)) f++; }
    return t ? f / t : 0;
  };
  const totalSemana = idx.reduce((acc, i) => acc + tarefas(i).length, 0);

  const controles = (
    <div className="pl-top">
      <div className="pl-top__navigation">
        <StudyHubMenu inTopbar />
        <div className="pl-top__views" role="group" aria-label="Modo de exibição do plano">
          <button type="button" aria-pressed={view === "agenda"} onClick={() => setView("agenda")}>Dia</button>
          <button type="button" aria-pressed={view === "week"} onClick={() => { setSemSel(Math.floor(sel / 7)); setView("week"); }}>Semana</button>
          <button type="button" aria-pressed={view === "resources"} onClick={() => setView("resources")}>Estratégia</button>
        </div>
      </div>
      {view === "week" && (
        <div className="pl-week-picker" role="group" aria-label="Navegação das semanas"
          title={`${FASES[faseSem(w)]} · ${totalSemana} blocos · ${Math.round(fracSem(w) * 100)}% concluídos`}>
          <button type="button" aria-label="Semana anterior" disabled={w <= 0} onClick={() => setSemSel(w - 1)}><ChevronLeft aria-hidden="true" /></button>
          <select aria-label="Escolher semana" value={w} onChange={(e) => setSemSel(Number(e.target.value))}>
            {Array.from({ length: totalSemanas }, (_, k) => (
              <option key={k} value={k} aria-label={`Semana ${k + 1} de ${totalSemanas}, ${dd(data(k * 7))} a ${dd(data(Math.min(N - 1, k * 7 + 6)))}, ${FASES[faseSem(k)]}, ${Math.round(fracSem(k) * 100)}% concluídos`}>Sem. {k + 1}/{totalSemanas} · {dd(data(k * 7))}–{dd(data(Math.min(N - 1, k * 7 + 6)))}</option>
            ))}
          </select>
          <button type="button" aria-label="Próxima semana" disabled={w >= totalSemanas - 1} onClick={() => setSemSel(w + 1)}><ChevronRight aria-hidden="true" /></button>
          <small className="sr-only" aria-live="polite">{FASES[faseSem(w)]} · {totalSemana} blocos · {Math.round(fracSem(w) * 100)}% concluídos</small>
        </div>
      )}
      {atrasados.length > 0 && (
        <button type="button" className="pl-top__alerta" onClick={() => reagendar(atrasados)} title="Até 2 blocos por dia ao reagendar">
          <AlarmClock aria-hidden="true" />
          <b>{atrasados.length}</b>
          <span>{atrasados.length === 1 ? "atrasado" : "atrasados"}</span>
        </button>
      )}
      <span className="pl-top__cd" title="Prova em 28/02/2027" aria-label={`Faltam ${diasProva} dias para a prova`}>
        <b>{diasProva}</b>d
      </span>
      <span className="pl-top__pg" title={`${feitosTotal} de ${totalBlocos} blocos concluídos`} aria-label={`Avanço do plano: ${percentual}%`}>
        <progress max={100} value={percentual} aria-hidden="true" />
        <b>{percentual}%</b>
      </span>
      <div className="pl-cfg" ref={cfgRef}>
        <button ref={cfgBtnRef} type="button" className="pl-top__cfg" data-state={cfgAberta ? "open" : "closed"} aria-expanded={cfgAberta} aria-controls="pl-cfg-panel" aria-label="Configurações do plano" title="Configurações do plano" onClick={() => {
          setConfirmando(false);
          setZerar(true);
          if (dataRascunho === null) setDataRascunho(undefined);
          setCfgAberta((v) => !v);
        }}>
          <SlidersHorizontal aria-hidden="true" />
        </button>
        {cfgAberta && (
          <div id="pl-cfg-panel" className="pl-cfg__panel" popover="manual" role="dialog" aria-label="Configurações do plano">
            <header className="pl-cfg__head">
              <strong>Configurações do plano</strong>
              <small>{N} dias</small>
              <button type="button" className="pl-cfg__x" aria-label="Fechar configurações" title="Fechar" onClick={fecharCfg}>
                <X aria-hidden="true" />
              </button>
            </header>
            <div className="pl-cfg__body">
              <details className="pl-cfg__sec" name="pl-cfg" open>
                <summary>
                  <ChevronRight aria-hidden="true" /><span>Início do plano</span>
                  <b data-erro={dataEscolhida ? undefined : ""}>{dataEscolhida ? dataBR(dataEscolhida) : "Revise a data"}</b>
                </summary>
                <div className="pl-cfg__in">
                  <CampoData rotulo="Data de início" valor={dataEscolhida} atual={inicioIso} min={isoDia(INICIO_MIN)} max={isoDia(INICIO_MAX)} hoje={hojeIso} onChange={setDataRascunho} />
                </div>
              </details>
              <details className="pl-cfg__sec" name="pl-cfg">
                <summary>
                  <ChevronRight aria-hidden="true" /><span>Horário de estudo</span>
                  <b data-erro={horarioValido ? undefined : ""}>{rascunho.inicio} – {rascunho.fim}</b>
                </summary>
                <div className="pl-cfg__in">
                  <CampoPasso rotulo="Começar às" valor={horaIni} min={0} max={1425} passo={15} texto={horaTexto} ler={lerHora} mascarar={mascararHora} onChange={(v) => mudarHorario({ inicio: horaTexto(v) })} />
                  <CampoPasso rotulo="Parar às" valor={horaFim} min={0} max={1439} passo={15} texto={horaTexto} ler={lerHora} mascarar={mascararHora} onChange={(v) => mudarHorario({ fim: horaTexto(v) })} />
                  {!horarioValido && <p className="pl-cfg__erro" role="alert">A hora de parar precisa ser depois da hora de começar.</p>}
                </div>
              </details>
              <details className="pl-cfg__sec" name="pl-cfg">
                <summary>
                  <ChevronRight aria-hidden="true" /><span>Ritmo</span>
                  <b>{rascunho.bloco > 0 ? `${rascunho.bloco} min` : "Automático"}</b>
                </summary>
                <div className="pl-cfg__in">
                  <label className="pl-cfg__row pl-cfg__auto" title="Cada bloco ocupa o tempo que couber no horário">
                    <span>Blocos automáticos</span>
                    <input type="checkbox" role="switch" checked={rascunho.bloco === 0} onChange={(e) => mudarHorario({ bloco: e.target.checked ? 0 : horario.bloco || HORARIO_PADRAO.bloco })} />
                  </label>
                  {rascunho.bloco > 0 && <CampoPasso rotulo="Cada bloco" valor={rascunho.bloco} min={30} max={240} passo={15} unidade="min" texto={String} ler={lerMinutos} mascarar={soDigitos} onChange={(v) => mudarHorario({ bloco: v })} />}
                  <CampoPasso rotulo="Intervalo" valor={rascunho.pausa} min={5} max={60} passo={5} unidade="min" texto={String} ler={lerMinutos} mascarar={soDigitos} onChange={(v) => mudarHorario({ pausa: v })} />
                  <CampoPasso rotulo="Almoço" valor={rascunho.almoco} min={15} max={180} passo={15} unidade="min" texto={String} ler={lerMinutos} mascarar={soDigitos} onChange={(v) => mudarHorario({ almoco: v })} />
                </div>
              </details>
              <details className="pl-cfg__sec" name="pl-cfg">
                <summary>
                  <ChevronRight aria-hidden="true" /><span>Exportar cronograma</span>
                </summary>
                <div className="pl-cfg__in pl-cfg__export">
                  <button type="button" onClick={() => exportar("pdf")}><FileText aria-hidden="true" /><span>PDF</span></button>
                  <button type="button" onClick={() => exportar("csv")}><Table2 aria-hidden="true" /><span>Excel</span></button>
                  <button type="button" onClick={() => exportar("ics")}><CalendarPlus aria-hidden="true" /><span>Agenda</span></button>
                </div>
              </details>
            </div>
            {confirmando && dataMudou && horarioValido ? (
              <footer className="pl-cfg__foot pl-cfg__foot--ok" role="group" aria-labelledby="pl-cfg-ok">
                <p id="pl-cfg-ok">
                  <b>Refazer o plano a partir de {dataBR(dataEscolhida)}?</b> Serão {previa} dias de estudo até a véspera da prova.
                  {previa < N ? " Algumas revisões saem." : previa > N ? " Entram revisões extras." : ""}
                  {dataEscolhida < hojeIso ? " Os dias já passados aparecerão como atrasados." : ""}
                </p>
                <label>
                  <input type="checkbox" checked={zerar} onChange={(e) => setZerar(e.target.checked)} />
                  Limpar os blocos já concluídos
                </label>
                <div>
                  <button type="button" className="pl-cfg__reset" onClick={() => setConfirmando(false)}>Voltar</button>
                  <button type="button" className="pl-cfg__save" autoFocus onClick={confirmarInicio}>Refazer plano</button>
                </div>
              </footer>
            ) : (
              <footer className="pl-cfg__foot">
                <p aria-live="polite">{fimPrevisto ? <>Dia mais cheio termina às <b>{fimPrevisto}</b></> : null}</p>
                <div>
                  <button type="button" className="pl-cfg__reset" title="Voltar os horários ao padrão" onClick={() => { setDataRascunho(undefined); salvarHorario(HORARIO_PADRAO, "Horários voltaram ao padrão."); }}>
                    <RotateCcw aria-hidden="true" /> Restaurar horários
                  </button>
                  <button type="button" className="pl-cfg__save" disabled={!podeSalvar} onClick={salvarCfg}>Salvar</button>
                </div>
              </footer>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="pl pl-studio pl-c" data-planner-layout="v3" data-planner-design="editorial" data-plan-view={view} lang="pt-BR">
      <h1 className="sr-only">Plano de estudo PC-AC</h1>

      {topSlot ? createPortal(controles, topSlot) : null}

      {atrasados.length > 0 && (
        <div className="pl-alerta" role="status">
          <span>
            <b>{atrasados.length} {atrasados.length === 1 ? "bloco atrasado" : "blocos atrasados"}</b> <small>Até 2 por dia ao reagendar.</small>
          </span>
          <button type="button" onClick={() => reagendar(atrasados)}>
            Reagendar
          </button>
        </div>
      )}

      {avisoHorario && <p className="pl-aviso" role="status"><Check aria-hidden="true" /> {avisoHorario}</p>}
      {view === "agenda" && <div className="pl-main" data-side={lateralAberta ? "on" : "off"}>
        <section className="pl-dia" aria-live="polite">
          <header>
            <div className="pl-day-heading">
              <h2>
                {sel === hoje ? "Hoje · " : ""}
                {`${SEMANA[new Date(data(sel)).getUTCDay()] ?? ""} ${dd(data(sel))}`}
              </h2>
              <p>
                <progress max={Math.max(1, tarefas(sel).length)} value={tarefas(sel).filter(o => ok(sel, o.j)).length} aria-label="Progresso do dia" />
                {tarefas(sel).filter(o => ok(sel, o.j)).length}/{tarefas(sel).length} concluídos · Dia {sel + 1} de {N}
                {diaSel ? ` · ${FASES[diaSel.f] ?? ""}` : ""}
              </p>
            </div>
            <div className="pl-nav">
              <button
                type="button"
                onClick={() => setSel((v) => Math.max(0, v - 1))}
                disabled={sel <= 0}
              >
                <ChevronLeft aria-hidden="true" /><span className="sr-only">Dia anterior</span>
              </button>
              {hojeNoPlano && sel !== hoje ? (
                <button type="button" onClick={() => setSel(hoje)}>
                  Hoje
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setSel((v) => Math.min(N - 1, v + 1))}
                disabled={sel >= N - 1}
              >
                <ChevronRight aria-hidden="true" /><span className="sr-only">Próximo dia</span>
              </button>
              <button ref={calendarToggleRef} type="button" className="pl-calendar-toggle" aria-expanded={lateralAberta} aria-controls="pl-calendar-panel" onClick={toggleCalendar} title={lateralAberta ? "Recolher calendário" : "Mostrar calendário"}>
                {lateralAberta ? <PanelRightClose aria-hidden="true" /> : <PanelRightOpen aria-hidden="true" />} <span>Calendário</span>
              </button>
            </div>
          </header>
          <div className="pl-strip" role="group" aria-label="Dias da semana">
            {Array.from({ length: 7 }, (_, k) => {
              const i = sel - ((new Date(data(sel)).getUTCDay() + 6) % 7) + k;
              if (i < 0 || i >= N) return <span key={k} className="pl-strip__vazio" aria-hidden="true" />;
              const total = tarefas(i).length;
              const feitos = tarefas(i).filter((o) => ok(i, o.j)).length;
              return (
                <button
                  key={k}
                  type="button"
                  className="pl-strip__dia"
                  data-sel={i === sel || undefined}
                  data-hoje={i === hoje || undefined}
                  data-complete={total > 0 && feitos === total || undefined}
                  aria-pressed={i === sel}
                  aria-label={`${SEMANA[new Date(data(i)).getUTCDay()] ?? ""} ${dd(data(i))}, ${feitos} de ${total} concluídos${i === hoje ? ", hoje" : ""}`}
                  onClick={() => { setSel(i); setMesCursor(null); }}
                >
                  <small>{(SEMANA[new Date(data(i)).getUTCDay()] ?? "").slice(0, 3)}</small>
                  <b>{new Date(data(i)).getUTCDate()}</b>
                  <i aria-hidden="true" style={{ width: `${fracao(i) * 100}%` }} />
                </button>
              );
            })}
          </div>
          <ol ref={agendaRef} className="pl-blocos">
            {(diaSel?.s ?? []).map((s, j) => (
              renderBloco({ i: sel, j, s, prox: j === proxJ })
            ))}
            {extrasDoDia.map(({ i, j, s }) => (
              renderBloco({ i, j, s, reagendado: true })
            ))}
          </ol>
        </section>

        {lateralAberta && <button type="button" className="pl-scrim" tabIndex={-1} aria-hidden="true" onClick={() => { toggleCalendar(); calendarToggleRef.current?.focus(); }} />}
        {lateralAberta && <aside ref={calendarRef} id="pl-calendar-panel" className="pl-side" aria-label="Calendário e revisões" onKeyDown={(e) => { if (e.key === "Escape") { toggleCalendar(); calendarToggleRef.current?.focus(); } }}>
          <section className="pl-box" aria-labelledby="pl-sem">
            <h2 id="pl-sem"><CalendarDays aria-hidden="true" /> Calendário de estudos <button type="button" className="pl-calendar-close" aria-label="Recolher calendário" onClick={() => { toggleCalendar(); calendarToggleRef.current?.focus(); }}><X aria-hidden="true" /></button></h2>
            <div className="pl-month pl-nav">
              <button type="button" aria-label="Mês anterior" disabled={monthStart <= inicio} onClick={()=>moveMonth(-1)}><ChevronLeft aria-hidden="true" /></button>
              <strong>{new Intl.DateTimeFormat("pt-BR",{month:"long",year:"numeric",timeZone:"UTC"}).format(monthDate)}</strong>
              <button type="button" aria-label="Próximo mês" disabled={monthEnd > data(N-1)} onClick={()=>moveMonth(1)}><ChevronRight aria-hidden="true" /></button>
            </div>
            <div className="pl-grade" role="group" aria-label="Escolha um dia do plano" onKeyDown={(e) => {
              const button = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-day-index]");
              if (!button) return;
              const delta = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as Record<string, number>)[e.key];
              if (delta == null) return;
              e.preventDefault();
              const next = Math.max(0, Math.min(N - 1, Number(button.dataset["dayIndex"]) + delta));
              if (next === Number(button.dataset["dayIndex"])) return;
              focusDay.current = next;
              setSel(next);
              setMesCursor(null);
            }}>
              {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((l, k) => (
                <span key={k} className="pl-sem">
                  {l}
                </span>
              ))}
              {Array.from({ length: semanas * 7 }, (_, k) => {
                const cellDate = monthStart + (k - desloc) * DIA_MS;
                const i = Math.round((cellDate - inicio) / DIA_MS);
                const d = cellDate >= monthStart && cellDate < monthEnd && i >= 0 && i < N ? dias[i] : undefined;
                if (!d) return <span key={k} aria-hidden="true" className="pl-empty-day" />;
                const count = tarefas(i).length;
                const completed = tarefas(i).filter(o => ok(i, o.j)).length;
                const progress = fracao(i);
                return (
                  <button
                    key={k}
                    type="button"
                    className="pl-cel"
                    data-f={d.f}
                    data-day-index={i}
                    data-complete={count > 0 && completed === count || undefined}
                    data-sel={i === sel || undefined}
                    data-hoje={i === hoje || undefined}
                    aria-label={`${dd(data(i))}, ${completed} de ${count} blocos concluídos, ${FASES[d.f] ?? ""}${i === hoje ? ", hoje" : ""}`}
                    aria-current={i === sel ? "date" : undefined}
                    onClick={() => selectCalendarDay(i)}
                    title={`${dd(data(i))} · ${completed}/${count} concluídos`}
                  >
                    <span>{new Date(data(i)).getUTCDate()}</span>
                    <i aria-hidden="true" style={{ width: `${progress * 100}%` }} />
                  </button>
                );
              })}
            </div>
            <div className="pl-calendar-foot">
              <span><span className="pl-calendar-done" aria-hidden="true" /> Dia concluído</span>
              {hojeNoPlano && <button type="button" onClick={() => selectCalendarDay(hoje)}>Voltar a hoje</button>}
            </div>
            <ul className="pl-legenda">
              {[1, 2, 3].map((f) => (
                <li key={f} data-f={f}>
                  {FASES[f]}
                </li>
              ))}
            </ul>
          </section>
          <details className="pl-box pl-review">
            <summary>Revisão espaçada <span>{revisao.length} tópicos</span><ChevronDown aria-hidden="true" /></summary>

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
        </aside>}
      </div>}

      {view === "week" && (
          <section className="pl-week" aria-label="Plano da semana">
            <div className="pl-week__grid">
              {idx.map((i) => {
                const lista = tarefas(i);
                const feitosDia = lista.filter((o) => ok(i, o.j)).length;
                return (
                  <article key={i} className="pl-wd" data-hoje={i === hoje || undefined} data-f={dias[i]!.f}>
                    <header>
                      <button type="button" onClick={() => { setSel(i); setView("agenda"); }} title="Abrir este dia">
                        <b>{SEMANA[new Date(data(i)).getUTCDay()]} {dd(data(i))}</b>
                        {i === hoje ? <em>hoje</em> : null}
                      </button>
                      <span>{feitosDia}/{lista.length}</span>
                    </header>
                    <div className="pl-wbs">
                      {lista.map(({ s, j }) => {
                        const e = estado(i, j, s);
                        const tipo = tipoDoBloco(s);
                        const a = auto[`${i}-${j}`];
                        const { titulo, resto } = partesDoTexto(s);
                        const feito = ok(i, j);
                        return (
                          <div key={j} className="pl-wb" data-e={e} data-tipo={tipo} style={{ ["--mc" as string]: cor(s.m) }}>
                            <button type="button" className="pl-wb__chk" aria-pressed={feito} aria-label={`${feito ? "Desmarcar" : "Concluir"}: ${titulo}, ${s.t}`} onClick={() => alternar(i, j)}>
                              <span className="pl-checkmark" aria-hidden="true">{feito ? <Check /> : null}</span>
                            </button>
                            <button type="button" className="pl-wb__body" aria-haspopup="dialog" title={`${titulo} · ${s.t} · ${ROTULO_TIPO[tipo]}
${resto}`} onClick={() => setAberto([i, j])}>
                              <b>{titulo}</b>
                              <span className="pl-wb__meta">{s.t.slice(0, 5)} · {ROTULO_TIPO[tipo]}{a?.meta && !feito ? ` · ${Math.min(a.atual ?? 0, a.meta)}/${a.meta}` : ""}{e === "atrasado" || e === "agora" ? <span className="pl-wb__status"> · {e}</span> : null}</span>
                              {resto ? <span className="pl-wb__txt">{resto}</span> : null}
                            </button>
                          </div>
                        );
                      })}
                      {lista.length === 0 && <p className="pl-wd__free">Livre</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
      )}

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
                <li key={i} className="pl-strategy-day">
                  <button
                    type="button"
                    className="pl-strategy-date"
                    aria-label={`Abrir agenda de ${SEMANA[new Date(data(i)).getUTCDay()]} ${dd(data(i))}`}
                    onClick={() => {
                      setSel(i);
                      setView("agenda");
                    }}
                  >
                    <b>{SEMANA[new Date(data(i)).getUTCDay()]} {dd(data(i))}</b>
                    <small>{blocos.length} {blocos.length === 1 ? "atividade" : "atividades"}</small>
                    <ChevronRight aria-hidden="true" />
                  </button>
                  <ul className="pl-strategy-tasks">
                    {blocos.map((b, k) => (
                      <li className="pl-strategy-task" key={k} style={{ ["--mc" as string]: cor(b.m) }}>
                        <time className="pl-strategy-task-time">{b.t.slice(0, 5)}</time>
                        <span className="pl-strategy-task-text">{b.x}</span>
                      </li>
                    ))}
                  </ul>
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
      {detalhe()}
    </div>
  );
}
