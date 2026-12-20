import { MaterialSignature } from "@/components/brand/MaterialSignature";
import "@/styles/redacao-studio.css";
import React from "react";
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  AlertTriangle,
  XCircle,
  Clock,
  Eye,
  EyeOff,
  Shuffle,
  RotateCcw,
  Compass,
  Sparkles,
  PenLine,
  FileText,
  Wrench,
  Target,
  NotebookPen,
  ClipboardList,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RdxGuiado, RdxKit, RdxModelos, RdxVisao } from "@/components/redacao/RedacaoStudio";
import { cn } from "@/lib/utils";
import { EssayNotebook } from "@/components/dashboard/EssayWorkshop";
import {
  CHECKLIST_FINAL,
  CONECTIVOS,
  ERROS_FORMAIS,
  ESQUELETOS,
  PASSOS,
  PLANO_TREINO,
  REDACAO_EDITAL,
  TEMAS,
  type TemaRedacao,
} from "@/data/redacaoPcac";
import { analisarRedacao, type Achado } from "@/lib/redacaoAnalise";

/** Bloco recolhível: título sempre visível, conteúdo abre ao toque. */
function Bloco({
  titulo,
  resumo,
  aberto = false,
  children,
}: {
  titulo: React.ReactNode;
  resumo?: React.ReactNode;
  aberto?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={aberto} className="group rounded-xl border bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-foreground">{titulo}</span>
          {resumo ? <span className="block text-xs text-muted-foreground">{resumo}</span> : null}
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-3 border-t px-4 py-3 text-sm">{children}</div>
    </details>
  );
}

function Rotulo({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{children}</p>;
}

function CartaoTema({ t, irTreinar }: { t: TemaRedacao; irTreinar: (id: string) => void }) {
  const [modelo, setModelo] = React.useState(false);
  return (
    <details className="group rounded-xl border bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{t.titulo}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <Badge variant={t.chance === "Alta" ? "default" : "secondary"}>Chance {t.chance.toLowerCase()}</Badge>
            <span className="text-xs text-muted-foreground">{t.eixo}</span>
          </span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-4 border-t px-4 py-4 text-sm">
        <div>
          <Rotulo>Por que pode cair</Rotulo>
          <p>{t.porQueCai}</p>
        </div>
        <div className="rounded-lg bg-muted/40 p-3">
          <Rotulo>Comando de treino</Rotulo>
          <p className="italic">{t.enunciado}</p>
        </div>
        <div>
          <Rotulo>Quesitos que a banca costuma cobrar</Rotulo>
          <ul className="list-disc space-y-1 pl-4">
            {t.quesitos.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
        <div>
          <Rotulo>Repertório legal para citar</Rotulo>
          <ul className="space-y-1.5">
            {t.repertorio.map((r) => (
              <li key={r.ref}>
                <span className="font-semibold">{r.ref}</span>
                <span className="text-muted-foreground"> — {r.uso}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Rotulo>Tese possível</Rotulo>
            <p>{t.tese}</p>
          </div>
          <div>
            <Rotulo>Proposta de intervenção</Rotulo>
            <p>{t.proposta}</p>
          </div>
        </div>
        <div>
          <Rotulo>Dois argumentos que sustentam a tese</Rotulo>
          <ol className="list-decimal space-y-1 pl-4">
            {t.argumentos.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </div>
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-3">
          <Rotulo>Armadilhas</Rotulo>
          <ul className="list-disc space-y-1 pl-4">
            {t.armadilhas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="min-h-11" onClick={() => setModelo((v) => !v)}>
            {modelo ? <EyeOff className="mr-1.5 h-4 w-4" /> : <Eye className="mr-1.5 h-4 w-4" />}
            {modelo ? "Ocultar redação-modelo" : "Ver redação-modelo"}
          </Button>
          <Button size="sm" className="min-h-11" onClick={() => irTreinar(t.id)}>
            Treinar este tema
          </Button>
        </div>
        {modelo ? <Modelo t={t} /> : null}
      </div>
    </details>
  );
}

const PAPEIS = ["Introdução", "Desenvolvimento 1", "Desenvolvimento 2", "Conclusão"];

function Modelo({ t }: { t: TemaRedacao }) {
  return (
    <div className="space-y-3 rounded-lg border bg-muted/30 p-3">
      <p className="text-xs text-muted-foreground">
        Texto autoral da plataforma, apenas como apoio de estrutura. Não é gabarito oficial de banca.
      </p>
      {t.modelo.map((p, i) => (
        <div key={i}>
          <Rotulo>{PAPEIS[i] ?? `Parágrafo ${i + 1}`}</Rotulo>
          <p className="leading-relaxed">{p}</p>
        </div>
      ))}
    </div>
  );
}

function Temas({ irTreinar }: { irTreinar: (id: string) => void }) {
  const altos = TEMAS.filter((t) => t.chance === "Alta");
  const medios = TEMAS.filter((t) => t.chance !== "Alta");
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-500/40 bg-amber-500/5 p-3 text-sm">
        O edital cobra "redação sobre conhecimentos específicos da respectiva carreira" e não divulga os temas.
        Por isso, os temas mais prováveis seguem as disciplinas do Anexo III do Oficial Investigador. Os demais
        são complementares, inspirados em redações de outras polícias civis. Tudo é palpite de treino: confira as
        leis na fonte oficial.
      </div>
      <section className="space-y-3">
        <h3 className="text-sm font-semibold">Mais prováveis: conhecimentos específicos do cargo</h3>
        {altos.map((t) => (
          <CartaoTema key={t.id} t={t} irTreinar={irTreinar} />
        ))}
      </section>
      <section className="space-y-3">
        <h3 className="text-sm font-semibold">Complementares: segurança pública e atualidades</h3>
        {medios.map((t) => (
          <CartaoTema key={t.id} t={t} irTreinar={irTreinar} />
        ))}
      </section>
    </div>
  );
}

const ICONE: Record<Achado["nivel"], React.ReactNode> = {
  ok: <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />,
  atencao: <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />,
  erro: <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />,
};

const chaveRascunho = (id: string) => `norte:redacao:rascunho:${id}`;

function lerRascunho(id: string): string {
  try {
    return window.localStorage.getItem(chaveRascunho(id)) ?? "";
  } catch {
    return "";
  }
}
function gravarRascunho(id: string, v: string) {
  try {
    window.localStorage.setItem(chaveRascunho(id), v);
  } catch {
    /* armazenamento indisponível: o texto continua na tela */
  }
}

function fmt(seg: number) {
  const m = Math.floor(seg / 60);
  return `${String(m).padStart(2, "0")}:${String(seg % 60).padStart(2, "0")}`;
}

function Treinar({ temaId, setTemaId }: { temaId: string; setTemaId: (id: string) => void }) {
  const tema = TEMAS.find((t) => t.id === temaId) ?? TEMAS[0]!;
  const [texto, setTexto] = React.useState("");
  const [resultado, setResultado] = React.useState<ReturnType<typeof analisarRedacao> | null>(null);
  const [modelo, setModelo] = React.useState(false);
  const [dicas, setDicas] = React.useState(false);
  const [inicio, setInicio] = React.useState<number | null>(null);
  const [seg, setSeg] = React.useState(0);

  React.useEffect(() => {
    setTexto(lerRascunho(tema.id));
    setResultado(null);
    setModelo(false);
    setDicas(false);
    setInicio(null);
    setSeg(0);
  }, [tema.id]);

  React.useEffect(() => {
    if (inicio === null) return;
    const id = window.setInterval(() => setSeg(Math.floor((Date.now() - inicio) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, [inicio]);

  const aoEscrever = (v: string) => {
    setTexto(v);
    gravarRascunho(tema.id, v);
    if (inicio === null && v.trim()) setInicio(Date.now());
  };

  const sortear = () => {
    const outros = TEMAS.filter((t) => t.id !== tema.id);
    const t = outros[Math.floor(Math.random() * outros.length)];
    if (t) setTemaId(t.id);
  };

  const limpar = () => {
    setTexto("");
    gravarRascunho(tema.id, "");
    setResultado(null);
    setInicio(null);
    setSeg(0);
  };

  const palavras = texto.trim() ? texto.trim().split(/\s+/).length : 0;
  const limite = 40 * 60;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="tema-treino">
          Tema
        </label>
        <select
          id="tema-treino"
          value={tema.id}
          onChange={(e) => setTemaId(e.target.value)}
          className="min-h-11 min-w-0 flex-1 rounded-md border bg-background px-3 text-sm"
        >
          {TEMAS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.titulo}
            </option>
          ))}
        </select>
        <Button variant="outline" className="min-h-11" onClick={sortear}>
          <Shuffle className="mr-1.5 h-4 w-4" />
          Sortear
        </Button>
      </div>

      <Card>
        <CardContent className="space-y-2 pt-4">
          <Rotulo>Comando</Rotulo>
          <p className="text-sm font-medium">{tema.enunciado}</p>
          <button
            type="button"
            onClick={() => setDicas((v) => !v)}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm text-primary underline-offset-4 hover:underline"
          >
            <BookOpenCheck className="h-4 w-4" />
            {dicas ? "Ocultar o que a banca cobra" : "Ver o que a banca cobra"}
          </button>
          {dicas ? (
            <ul className="list-disc space-y-1 pl-4 text-sm">
              {tema.quesitos.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          ) : null}
        </CardContent>
      </Card>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            {fmt(seg)} <span>(sugestão: até {fmt(limite)})</span>
          </span>
          <span className="tabular-nums">
            {palavras} palavras · cerca de {Math.ceil(palavras / 13)} linhas
          </span>
        </div>
        <Textarea
          value={texto}
          onChange={(e) => aoEscrever(e.target.value)}
          rows={14}
          placeholder="Escreva aqui a sua redação. O rascunho fica salvo neste aparelho."
          className="min-h-72 text-base leading-relaxed"
        />
        <div className="flex flex-wrap gap-2">
          <Button className="min-h-11" onClick={() => setResultado(analisarRedacao(texto, tema.conceitos))}>
            Conferir meu texto
          </Button>
          <Button variant="outline" className="min-h-11" onClick={() => setModelo((v) => !v)}>
            {modelo ? "Ocultar modelo" : "Ver redação-modelo"}
          </Button>
          <Button variant="ghost" className="min-h-11" onClick={limpar}>
            <RotateCcw className="mr-1.5 h-4 w-4" />
            Recomeçar
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Dica: tente primeiro sem abrir o modelo. Depois compare estrutura, base legal e proposta.
        </p>
      </div>

      {resultado ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Conferência automática</CardTitle>
            <CardDescription>
              Estimativa didática por regras. Não é a nota oficial e não substitui a correção de um professor.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Formal", resultado.estimativa.formal, 12],
                ["Textual", resultado.estimativa.textual, 12],
                ["Técnico", resultado.estimativa.tecnico, 16],
                ["Total", resultado.estimativa.total, 40],
              ].map(([n, v, m]) => (
                <div key={String(n)} className="rounded-lg border bg-muted/30 p-2.5 text-center">
                  <p className="text-xs text-muted-foreground">{n}</p>
                  <p className="text-lg font-bold tabular-nums">
                    {v}
                    <span className="text-xs font-normal text-muted-foreground">/{m}</span>
                  </p>
                </div>
              ))}
            </div>
            <ul className="space-y-1.5 text-sm">
              {resultado.achados.map((a, i) => (
                <li key={i} className="flex items-start gap-2">
                  {ICONE[a.nivel]}
                  <span>{a.texto}</span>
                </li>
              ))}
            </ul>
            {resultado.conceitosFaltantes.length ? (
              <div>
                <Rotulo>Conceitos do tema que não apareceram</Rotulo>
                <div className="flex flex-wrap gap-1.5">
                  {resultado.conceitosFaltantes.map((c) => (
                    <Badge key={c} variant="outline">
                      {c}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}

      {modelo ? <Modelo t={tema} /> : null}
    </div>
  );
}

const ABAS = [
  { v: "visao", t: "Visão geral", d: "Critérios e roteiro", i: Compass },
  { v: "guiado", t: "Modo guiado", d: "Aprenda a redigir passo a passo", i: Sparkles },
  { v: "treinar", t: "Treinar", d: "Escreva com tempo e conferência", i: PenLine },
  { v: "modelos", t: "Modelos", d: "Redações comentadas", i: FileText },
  { v: "kit", t: "Kit de escrita", d: "Esqueletos, conectivos, erros", i: Wrench },
  { v: "temas", t: "Temas prováveis", d: "O que pode cair", i: Target },
  { v: "caderno", t: "Caderno", d: "Folha de 30 linhas", i: NotebookPen },
  { v: "provas", t: "Discursivas", d: "Suas provas registradas", i: ClipboardList },
] as const;

export function RedacaoHub({
  userId,
  imported,
  stats,
}: {
  userId: string;
  imported: React.ReactNode;
  stats?: { registradas: number; corrigidas: number };
}) {
  const [aba, setAba] = React.useState<string>("visao");
  const [temaId, setTemaId] = React.useState(TEMAS[0]!.id);
  const [versao, setVersao] = React.useState(0);
  const painel = React.useRef<HTMLDivElement>(null);
  const ir = (v: string) => {
    setAba(v);
    painel.current?.scrollTo({ top: 0 });
  };
  const irTreinar = (id: string) => {
    setTemaId(id);
    ir("treinar");
  };
  const levarParaTreino = (id: string, texto: string) => {
    gravarRascunho(id, texto);
    setVersao((n) => n + 1);
    irTreinar(id);
  };
  const atual = ABAS.find((x) => x.v === aba) ?? ABAS[0];
  return (
    <section className="rdx">
      <header className="rdx-top">
        <img src="/media/hero/card-treinar.webp" alt="" aria-hidden="true" className="rdx-top__bg" loading="lazy" />
        <div className="rdx-top__title">
          <span className="rdx-top__icon"><PenLine aria-hidden="true" /></span>
          <div>
            <h1>Redação para concursos</h1>
            <p>Aprenda a estrutura, treine com tempo e compare com modelos comentados.</p>
          </div>
        </div>
        {stats ? (
          <dl className="rdx-top__stats">
            <div><dd>{stats.registradas}</dd><dt>Registradas</dt></div>
            <div><dd>{stats.corrigidas}</dd><dt>Corrigidas</dt></div>
            <div><dd>{TEMAS.length}</dd><dt>Temas com modelo</dt></div>
          </dl>
        ) : null}
      </header>
      <div className="rdx-body">
        <nav className="rdx-nav" aria-label="Seções da redação">
          {ABAS.map(({ v, t, d, i: Icon }) => (
            <button key={v} type="button" className={cn("rdx-nav__btn", aba === v && "is-on")} aria-current={aba === v ? "page" : undefined} onClick={() => ir(v)} data-tab={v}>
              <Icon aria-hidden="true" />
              <span><b>{t}</b><small>{d}</small></span>
            </button>
          ))}
        </nav>
        <div className="rdx-panel" ref={painel}>
          <h2 className="sr-only">{atual.t}</h2>
          {aba === "visao" ? <RdxVisao ir={ir} /> : null}
          {aba === "guiado" ? <RdxGuiado levarParaTreino={levarParaTreino} /> : null}
          {aba === "treinar" ? <Treinar key={versao} temaId={temaId} setTemaId={setTemaId} /> : null}
          {aba === "modelos" ? <RdxModelos irTreinar={irTreinar} /> : null}
          {aba === "kit" ? <RdxKit /> : null}
          {aba === "temas" ? <Temas irTreinar={irTreinar} /> : null}
          {aba === "caderno" ? <EssayNotebook userId={userId} /> : null}
          {aba === "provas" ? imported : null}
          <MaterialSignature />
        </div>
      </div>
    </section>
  );
}
