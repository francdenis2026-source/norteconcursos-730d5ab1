import "@/styles/essay-tabs.css";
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
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

function ComeceAqui({ ir }: { ir: (aba: string) => void }) {
  const e = REDACAO_EDITAL;
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Como a banca vai avaliar você</CardTitle>
          <CardDescription>
            Edital 001/2026 PC-AC (IDECAN): {e.valor} pontos, mínimo de {e.minimo}, texto de {e.linhasMin} a{" "}
            {e.linhasMax} linhas.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {e.criterios.map((c) => (
            <div key={c.id} className="rounded-lg border bg-muted/30 p-3">
              <div className="flex items-baseline justify-between gap-2">
                <p className={cn("text-sm font-semibold", c.cor)}>{c.nome}</p>
                <span className="text-lg font-bold tabular-nums text-foreground">{c.pontos}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{c.avalia}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-foreground">
                {c.comoGanhar.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>

      <Bloco
        titulo="O que a banca chama de conhecimentos específicos"
        resumo="Anexo III, Oficial Investigador: é daqui que sai o tema"
      >
        <ul className="list-disc space-y-1 pl-4">
          <li>Contabilidade geral e análise financeira (extratos, PIX, TED, movimentações).</li>
          <li>Estatística (medidas, probabilidade, correlação, séries temporais).</li>
          <li>Arquivologia (três idades, gestão documental, documentos digitais).</li>
          <li>Tecnologia e segurança da informação (tríade CID, criptografia, metadados).</li>
          <li>Análise de dados e informações (vínculos, linha do tempo, análise geográfica).</li>
          <li>Noções de administração (planejamento, estruturas, eficiência).</li>
        </ul>
        <p className="text-xs text-muted-foreground">
          Resposta técnica e propositiva: defina o conceito, explique como funciona na investigação e proponha
          uma solução. O critério técnico vale 16 dos 40 pontos.
        </p>
      </Bloco>

      <Bloco titulo="O que tira nota" resumo="Descontos e casos de nota zero" aberto>
        <ul className="list-disc space-y-1 pl-4">
          {e.descontos.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">{e.aviso}</p>
      </Bloco>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Passo a passo da prova (cerca de 30 minutos)</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            {PASSOS.map((p) => (
              <li key={p.n} className="flex gap-3 rounded-lg border p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {p.n}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    {p.titulo} <span className="font-normal text-muted-foreground">· {p.tempo}</span>
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <Bloco titulo="Conectivos por função" resumo="Troque as repetições por estes">
        <div className="grid gap-2 sm:grid-cols-2">
          {CONECTIVOS.map((c) => (
            <div key={c.funcao}>
              <Rotulo>{c.funcao}</Rotulo>
              <p className="text-sm">{c.itens.join(" · ")}</p>
            </div>
          ))}
        </div>
      </Bloco>

      <Bloco titulo="Erros formais que mais custam pontos" resumo="Confira antes de entregar">
        <ul className="space-y-2">
          {ERROS_FORMAIS.map((er) => (
            <li key={er.errado} className="rounded-lg bg-muted/40 p-2.5">
              <p className="text-sm">
                <span className="text-destructive line-through">{er.errado}</span> →{" "}
                <span className="font-semibold">{er.certo}</span>
              </p>
              <p className="text-xs text-muted-foreground">{er.dica}</p>
            </li>
          ))}
        </ul>
      </Bloco>

      <Bloco titulo="Checklist final" resumo="10 perguntas para os últimos 4 minutos">
        <ul className="space-y-1.5">
          {CHECKLIST_FINAL.map((c) => (
            <li key={c} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Bloco>

      <Bloco titulo="Plano de treino sugerido" resumo="Do básico ao ritmo de prova">
        <ul className="space-y-2">
          {PLANO_TREINO.map((p) => (
            <li key={p.semana}>
              <p className="text-sm font-semibold">
                {p.semana} <span className="font-normal text-muted-foreground">· {p.foco}</span>
              </p>
              <p className="text-sm text-muted-foreground">{p.tarefa}</p>
            </li>
          ))}
        </ul>
      </Bloco>

      <div className="flex flex-wrap gap-2">
        <Button onClick={() => ir("temas")} className="min-h-11">
          Ver temas prováveis
        </Button>
        <Button variant="outline" onClick={() => ir("treinar")} className="min-h-11">
          Treinar agora
        </Button>
      </div>
    </div>
  );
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

function Esqueletos() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Escolha o esqueleto conforme o comando da prova e preencha os colchetes com o seu tema.
      </p>
      {ESQUELETOS.map((e, i) => (
        <Bloco key={e.id} titulo={e.nome} resumo={e.quandoUsar} aberto={i === 0}>
          <ol className="space-y-3">
            {e.blocos.map((b) => (
              <li key={b.papel} className="rounded-lg border p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">{b.papel}</p>
                  <span className="text-xs text-muted-foreground">{b.linhas}</span>
                </div>
                <p className="mt-1 rounded-md bg-muted/50 p-2 text-sm italic">{b.modelo}</p>
                <p className="mt-1.5 text-xs text-muted-foreground">Dica: {b.dica}</p>
              </li>
            ))}
          </ol>
        </Bloco>
      ))}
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

export function RedacaoHub({ userId, imported }: { userId: string; imported: React.ReactNode }) {
  const [aba, setAba] = React.useState("comece");
  const [temaId, setTemaId] = React.useState(TEMAS[0]!.id);
  const irTreinar = (id: string) => {
    setTemaId(id);
    setAba("treinar");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <Tabs value={aba} onValueChange={setAba} className="space-y-4">
      <TabsList className="essay-tabs h-auto">
        <TabsTrigger value="comece">Comece aqui</TabsTrigger>
        <TabsTrigger value="temas">Temas prováveis</TabsTrigger>
        <TabsTrigger value="esqueletos">Esqueletos</TabsTrigger>
        <TabsTrigger value="treinar">Treinar</TabsTrigger>
        <TabsTrigger value="caderno">Caderno (30 linhas)</TabsTrigger>
        <TabsTrigger value="provas">Discursivas de provas</TabsTrigger>
      </TabsList>
      <TabsContent value="comece">
        <ComeceAqui ir={setAba} />
      </TabsContent>
      <TabsContent value="temas">
        <Temas irTreinar={irTreinar} />
      </TabsContent>
      <TabsContent value="esqueletos">
        <Esqueletos />
      </TabsContent>
      <TabsContent value="treinar">
        <Treinar temaId={temaId} setTemaId={setTemaId} />
      </TabsContent>
      <TabsContent value="caderno">
        <EssayNotebook userId={userId} />
      </TabsContent>
      <TabsContent value="provas">{imported}</TabsContent>
    </Tabs>
  );
}
