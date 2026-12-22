import { acreDate } from "@/lib/acreTime";
import React from "react";
import { toast } from "sonner";
import { FilePlus2, Save, Trash2, Maximize2, Minimize2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { confirmDialog } from "@/lib/confirm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { QuestionTimer } from "@/components/dashboard/QuestionTimer";

const MAX_LINES = 30;
const LINE_PX = 32;

interface SavedEssay {
  id: string;
  title: string;
  body: string;
  updated_at: string;
}

export function EssayNotebook({ userId }: { userId: string }) {
  const [list, setList] = React.useState<SavedEssay[]>([]);
  const [id, setId] = React.useState<string | null>(null);
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");
  const [lines, setLines] = React.useState(0);
  const [saving, setSaving] = React.useState(false);
  const [fullscreen, setFullscreen] = React.useState(false);
  const [startedAt, setStartedAt] = React.useState<number | null>(null);
  const [elapsed, setElapsed] = React.useState(0);
  const taRef = React.useRef<HTMLTextAreaElement>(null);

  const load = React.useCallback(async () => {
    const { data } = await supabase
      .from("user_essays")
      .select("id,title,body,updated_at")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });
    setList((data as SavedEssay[]) || []);
  }, [userId]);

  React.useEffect(() => {
    load();
  }, [load]);

  // O textarea cresce com o texto; linhas = altura / altura da pauta.
  React.useEffect(() => {
    if (!fullscreen || !startedAt) return;
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [fullscreen, startedAt]);

  React.useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, LINE_PX * MAX_LINES)}px`;
    setLines(body ? Math.ceil(el.scrollHeight / LINE_PX) : 0);
  }, [body]);

  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const reset = () => {
    setId(null);
    setTitle("");
    setBody("");
  };

  const save = async () => {
    if (!body.trim()) {
      toast.error("Escreva algo antes de salvar.");
      return;
    }
    setSaving(true);
    const payload = { title: title.trim() || "Sem título", body, user_id: userId };
    const { data, error } = id
      ? await supabase.from("user_essays").update(payload).eq("id", id).select("id").single()
      : await supabase.from("user_essays").insert(payload).select("id").single();
    setSaving(false);
    if (error || !data) {
      toast.error("Não foi possível salvar. Tente novamente.");
      return;
    }
    setId(data.id);
    toast.success("Redação salva.");
    load();
  };

  const remove = async (e: SavedEssay) => {
    if (
      !(await confirmDialog({
        title: "Excluir redação?",
        message: `"${e.title}" será excluída. Esta ação não pode ser desfeita.`,
        confirmLabel: "Excluir",
      }))
    )
      return;
    const { error } = await supabase.from("user_essays").delete().eq("id", e.id);
    if (error) {
      toast.error("Não foi possível excluir.");
      return;
    }
    if (id === e.id) reset();
    toast.success("Redação excluída.");
    load();
  };

  return (
    <div className={fullscreen ? "essay-fullscreen" : "essay-notebook grid gap-4 lg:grid-cols-[1fr_280px]"}>
      {fullscreen && <div className="essay-fullscreen__toolbar"><QuestionTimer seconds={elapsed} compact /><Button type="button" variant="outline" size="sm" onClick={() => setFullscreen(false)}><Minimize2 className="mr-2 h-4 w-4" />Fechar tela cheia</Button></div>}
      <Card className={fullscreen ? "essay-fullscreen__paper" : undefined}>
        <CardHeader className="space-y-3">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tema ou título da redação"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className={lines > MAX_LINES ? "font-bold text-rose-600 dark:text-rose-400" : ""}>
              {lines} / {MAX_LINES} linhas (estimativa) · {words} palavras
            </span>
            <span className="flex items-center gap-2">{fullscreen && <QuestionTimer seconds={elapsed} compact />}{id ? "Editando redação salva" : "Nova redação"}</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-md border bg-[#fffef8] dark:bg-zinc-900 overflow-hidden">
            <Textarea
              ref={taRef}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Escreva sua redação aqui, como na folha de texto definitivo…"
              spellCheck
              style={{
                lineHeight: `${LINE_PX}px`,
                minHeight: LINE_PX * MAX_LINES,
                backgroundImage: `repeating-linear-gradient(transparent, transparent ${LINE_PX - 1}px, rgb(148 163 184 / 0.45) ${LINE_PX - 1}px, rgb(148 163 184 / 0.45) ${LINE_PX}px)`,
                backgroundAttachment: "local",
                paddingTop: 0,
                paddingBottom: 0,
              }}
              className="w-full resize-none border-0 bg-transparent px-4 text-base shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {!fullscreen && <Button type="button" variant="outline" onClick={() => { setFullscreen(true); setStartedAt((value) => value ?? Date.now()); }}><Maximize2 className="h-4 w-4" /> Escrever em tela cheia</Button>}
            <Button onClick={save} disabled={saving}>
              <Save className="h-4 w-4" /> {id ? "Salvar alterações" : "Salvar redação"}
            </Button>
            <Button variant="outline" onClick={reset}>
              <FilePlus2 className="h-4 w-4" /> Nova
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className={cn("grid content-start gap-3", fullscreen && "hidden")}>
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-base">Minhas redações</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {list.length === 0 && (
            <p className="text-sm text-muted-foreground">Nenhuma redação salva ainda.</p>
          )}
          {list.map((e) => (
            <div
              key={e.id}
              className={`flex items-center gap-2 rounded-lg border p-2 ${e.id === id ? "border-primary" : ""}`}
            >
              <button
                type="button"
                className="flex-1 text-left min-w-0"
                onClick={() => {
                  setId(e.id);
                  setTitle(e.title);
                  setBody(e.body);
                }}
              >
                <p className="truncate text-sm font-medium">{e.title}</p>
                <p className="text-xs text-muted-foreground">
                  {acreDate(e.updated_at).toLocaleDateString("pt-BR", { timeZone: "America/Rio_Branco" })}
                </p>
              </button>
              <Button
                size="icon"
                variant="ghost"
                aria-label={`Excluir ${e.title}`}
                onClick={() => remove(e)}
              >
                <Trash2 className="h-4 w-4 text-rose-500 dark:text-rose-400" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="h-fit essay-guide">
        <CardHeader>
          <CardTitle className="text-base">Mapa da folha</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <ol className="essay-guide__map">
            {[
              ["Introdução", "linhas 1–6", "Contexto, tese e anúncio dos 2 argumentos"],
              ["Desenvolvimento 1", "linhas 7–14", "Frase-tópico, explicação, prova, fechamento"],
              ["Desenvolvimento 2", "linhas 15–22", "Novo argumento ou limite, com base legal"],
              ["Conclusão", "linhas 23–30", "Retome a tese e feche com a proposta"],
            ].map(([t, l, d]) => (
              <li key={t}>
                <b>{t}</b> <small>{l}</small>
                <span>{d}</span>
              </li>
            ))}
          </ol>
          <div className="essay-guide__cons">
            <p>Conectivos úteis</p>
            {["Nesse contexto,", "Em primeiro lugar,", "Além disso,", "No entanto,", "Dessa forma,", "Portanto,"].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
