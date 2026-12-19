import React from "react";
import { toast } from "sonner";
import {
  BookOpen,
  FileText,
  Landmark,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { confirmDialog } from "@/lib/confirm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  parseSyllabusImport,
  validateSyllabusMeta,
  type SyllabusEditionMeta,
  type SyllabusParseResult,
} from "@/lib/syllabusImport";
import {
  loadEmbeddedContentRegistry,
  type EmbeddedContentRegistry,
} from "@/lib/embeddedContentRegistry";

/**
 * Gestão real de editais (syllabus_*), leis (legal_*) e inventário do
 * conteúdo embutido no código. Substitui a antiga importação simulada:
 * tudo aqui lê e grava no Supabase de verdade, com erro honesto quando
 * o banco recusa (ex.: migration de policies admin ainda não aplicada).
 * O acesso já é barrado para não-admin na página que monta este componente;
 * no banco, quem autoriza é a RLS has_role('admin').
 */

const selectCls =
  "h-9 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

type EditionRow = {
  id: string;
  contest_name: string;
  role_name: string;
  contest_year: number;
  exam_board: string | null;
  status: "active" | "superseded" | "archived";
  source_id: string;
  topic_count: number | null;
};

type TopicRow = {
  id: string;
  edition_id: string;
  block_name: string;
  discipline: string;
  topic_order: number;
  topic_text: string;
  content_status: "current" | "obsolete" | "revoked" | "under_review";
};

type LegalCourseRow = {
  id: string;
  slug: string;
  title: string;
  source_url: string;
  checked_at: string;
  material_slug: string;
  status: "under_review" | "active" | "archived";
  unit_count: number | null;
  explained: number | null;
  total_units: number | null;
};

type LegalUnitRow = {
  id: string;
  unit_key: string;
  label: string;
  chapter: string;
  position: number;
  content_status: "current" | "excluded";
};

const EDITION_STATUS: Record<EditionRow["status"], string> = {
  active: "Ativa",
  superseded: "Substituída",
  archived: "Arquivada",
};
const TOPIC_STATUS: Record<TopicRow["content_status"], string> = {
  current: "Vigente",
  obsolete: "Obsoleto",
  revoked: "Revogado",
  under_review: "Em revisão",
};
const LEGAL_STATUS: Record<LegalCourseRow["status"], string> = {
  active: "Publicada",
  under_review: "Em revisão",
  archived: "Arquivada",
};

function errorText(error: unknown): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return error instanceof Error ? error.message : String(error);
}

export function AdminContentManager({ userId }: { userId?: string }) {
  return (
    <Tabs defaultValue="editions" className="w-full">
      <TabsList>
        <TabsTrigger value="editions" className="gap-1.5">
          <FileText className="h-4 w-4" /> Editais
        </TabsTrigger>
        <TabsTrigger value="import" className="gap-1.5">
          <Upload className="h-4 w-4" /> Importar edital
        </TabsTrigger>
        <TabsTrigger value="laws" className="gap-1.5">
          <Landmark className="h-4 w-4" /> Leis
        </TabsTrigger>
        <TabsTrigger value="embedded" className="gap-1.5">
          <BookOpen className="h-4 w-4" /> Conteúdo embutido
        </TabsTrigger>
      </TabsList>
      <TabsContent value="editions" className="mt-4">
        <EditionsManager />
      </TabsContent>
      <TabsContent value="import" className="mt-4">
        <SyllabusImporter />
      </TabsContent>
      <TabsContent value="laws" className="mt-4">
        <LegalManager {...(userId ? { userId } : {})} />
      </TabsContent>
      <TabsContent value="embedded" className="mt-4">
        <EmbeddedInventory />
      </TabsContent>
    </Tabs>
  );
}

/* ------------------------------- Editais -------------------------------- */

function EditionsManager() {
  const [editions, setEditions] = React.useState<EditionRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [savingId, setSavingId] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase
      .from("syllabus_editions")
      .select("id,contest_name,role_name,contest_year,exam_board,status,source_id")
      .order("contest_name")
      .order("contest_year", { ascending: false });
    if (error) {
      setLoadError(errorText(error));
      setLoading(false);
      return;
    }
    const rows = (data ?? []) as Omit<EditionRow, "topic_count">[];
    const counts = await Promise.all(
      rows.map(async (row) => {
        const { count, error: countError } = await supabase
          .from("syllabus_topics")
          .select("id", { count: "exact", head: true })
          .eq("edition_id", row.id);
        return countError ? null : (count ?? 0);
      }),
    );
    setEditions(rows.map((row, i) => ({ ...row, topic_count: counts[i] ?? null })));
    setLoading(false);
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const changeStatus = async (edition: EditionRow, status: EditionRow["status"]) => {
    setSavingId(edition.id);
    const { error } = await supabase
      .from("syllabus_editions")
      .update({ status })
      .eq("id", edition.id);
    setSavingId(null);
    if (error) {
      toast.error(`Não foi possível alterar o status: ${errorText(error)}`);
      return;
    }
    toast.success(`Edição ${edition.contest_name} ${edition.contest_year}: ${EDITION_STATUS[status]}.`);
    void load();
  };

  const filtered = editions.filter((e) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [e.contest_name, e.role_name, e.exam_board ?? "", String(e.contest_year)]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
  const selected = editions.find((e) => e.id === selectedId) ?? null;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Edições de edital cadastradas</CardTitle>
            <CardDescription>
              Fonte real: syllabus_editions/syllabus_topics. Ativar, substituir ou arquivar aqui
              muda o que as telas do aluno leem do banco.
            </CardDescription>
          </div>
          <Button size="sm" variant="outline" className="gap-2" onClick={() => void load()}>
            <RefreshCw className="h-4 w-4" /> Atualizar
          </Button>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar concurso, cargo, banca ou ano..."
              aria-label="Buscar edição de edital"
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {loadError && <p className="mb-4 text-sm text-destructive">Erro ao carregar: {loadError}</p>}
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Concurso / Cargo</TableHead>
                  <TableHead>Ano</TableHead>
                  <TableHead>Banca</TableHead>
                  <TableHead>Tópicos</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      Carregando edições do banco...
                    </TableCell>
                  </TableRow>
                ) : filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      Nenhuma edição encontrada. Use a aba “Importar edital” para cadastrar a primeira.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((edition) => (
                    <TableRow key={edition.id}>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span>{edition.contest_name}</span>
                          <span className="text-xs text-muted-foreground">{edition.role_name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="tabular-nums">{edition.contest_year}</TableCell>
                      <TableCell>{edition.exam_board || "—"}</TableCell>
                      <TableCell className="tabular-nums">{edition.topic_count ?? "?"}</TableCell>
                      <TableCell>
                        <select
                          className={selectCls}
                          aria-label={`Status de ${edition.contest_name} ${edition.contest_year}`}
                          value={edition.status}
                          disabled={savingId === edition.id}
                          onChange={(e) =>
                            void changeStatus(edition, e.target.value as EditionRow["status"])
                          }
                        >
                          {(Object.keys(EDITION_STATUS) as EditionRow["status"][]).map((s) => (
                            <option key={s} value={s}>
                              {EDITION_STATUS[s]}
                            </option>
                          ))}
                        </select>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setSelectedId(selectedId === edition.id ? null : edition.id)
                          }
                        >
                          {selectedId === edition.id ? "Fechar tópicos" : "Gerenciar tópicos"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      {selected && <TopicsManager edition={selected} onChanged={() => void load()} />}
    </div>
  );
}

function TopicsManager({ edition, onChanged }: { edition: EditionRow; onChanged: () => void }) {
  const [topics, setTopics] = React.useState<TopicRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState("");
  const [newBlock, setNewBlock] = React.useState("");
  const [newDiscipline, setNewDiscipline] = React.useState("");
  const [newText, setNewText] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const rows: TopicRow[] = [];
    for (let start = 0; ; start += 1000) {
      const { data, error } = await supabase
        .from("syllabus_topics")
        .select("id,edition_id,block_name,discipline,topic_order,topic_text,content_status")
        .eq("edition_id", edition.id)
        .order("discipline")
        .order("topic_order")
        .range(start, start + 999);
      if (error) {
        setLoadError(errorText(error));
        break;
      }
      rows.push(...((data ?? []) as TopicRow[]));
      if (!data || data.length < 1000) break;
    }
    setTopics(rows);
    setLoading(false);
  }, [edition.id]);

  React.useEffect(() => {
    void load();
  }, [load]);

  const refresh = async () => {
    await load();
    onChanged();
  };

  const saveText = async (topic: TopicRow) => {
    const text = draft.trim();
    if (!text) {
      toast.error("O texto do tópico não pode ficar vazio.");
      return;
    }
    setBusy(true);
    const { error } = await supabase
      .from("syllabus_topics")
      .update({ topic_text: text })
      .eq("id", topic.id);
    setBusy(false);
    if (error) {
      toast.error(`Não foi possível salvar: ${errorText(error)}`);
      return;
    }
    toast.success("Tópico atualizado no banco.");
    setEditingId(null);
    void refresh();
  };

  const changeTopicStatus = async (topic: TopicRow, status: TopicRow["content_status"]) => {
    const { error } = await supabase
      .from("syllabus_topics")
      .update({ content_status: status })
      .eq("id", topic.id);
    if (error) {
      toast.error(`Não foi possível alterar: ${errorText(error)}`);
      return;
    }
    toast.success(`Tópico marcado como ${TOPIC_STATUS[status]}.`);
    void refresh();
  };

  const deleteTopic = async (topic: TopicRow) => {
    if (
      !(await confirmDialog({
        title: "Excluir tópico do edital?",
        message: `"${topic.topic_text.slice(0, 120)}" será removido de ${edition.contest_name} ${edition.contest_year}. Questões vinculadas a ele perdem o vínculo.`,
        confirmLabel: "Excluir tópico",
      }))
    )
      return;
    const { error } = await supabase.from("syllabus_topics").delete().eq("id", topic.id);
    if (error) {
      toast.error(`Não foi possível excluir: ${errorText(error)}`);
      return;
    }
    toast.success("Tópico excluído.");
    void refresh();
  };

  const addTopic = async () => {
    const discipline = newDiscipline.trim();
    const text = newText.trim();
    if (!discipline || !text) {
      toast.error("Informe disciplina e texto do novo tópico.");
      return;
    }
    const order =
      Math.max(
        0,
        ...topics
          .filter((t) => t.discipline.toLowerCase() === discipline.toLowerCase())
          .map((t) => t.topic_order),
      ) + 1;
    setBusy(true);
    const { error } = await supabase.from("syllabus_topics").insert({
      edition_id: edition.id,
      block_name: newBlock.trim() || "Geral",
      discipline,
      topic_order: order,
      topic_text: text,
      content_status: "current",
    });
    setBusy(false);
    if (error) {
      toast.error(`Não foi possível adicionar: ${errorText(error)}`);
      return;
    }
    toast.success(`Tópico adicionado (${discipline}, ordem ${order}).`);
    setNewText("");
    void refresh();
  };

  const filtered = topics.filter((t) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [t.block_name, t.discipline, t.topic_text].join(" ").toLowerCase().includes(q);
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          Tópicos — {edition.contest_name} · {edition.role_name} · {edition.contest_year}
        </CardTitle>
        <CardDescription>
          {topics.length} tópico(s) no banco. Editar texto/status e excluir gravam de verdade.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar nos tópicos..."
            aria-label="Buscar nos tópicos"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {loadError && <p className="text-sm text-destructive">Erro ao carregar: {loadError}</p>}
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bloco / Disciplina</TableHead>
                <TableHead>Ordem</TableHead>
                <TableHead>Tópico</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    Carregando tópicos...
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    Nenhum tópico encontrado.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.slice(0, 200).map((topic) => (
                  <TableRow key={topic.id}>
                    <TableCell className="text-xs">
                      <div className="flex flex-col">
                        <span className="font-medium">{topic.discipline}</span>
                        <span className="text-muted-foreground">{topic.block_name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="tabular-nums">{topic.topic_order}</TableCell>
                    <TableCell className="max-w-[420px] text-sm">
                      {editingId === topic.id ? (
                        <div className="space-y-2">
                          <Textarea
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            rows={3}
                            aria-label="Texto do tópico"
                          />
                          <div className="flex gap-2">
                            <Button size="sm" disabled={busy} onClick={() => void saveText(topic)}>
                              Salvar
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                              Cancelar
                            </Button>
                          </div>
                        </div>
                      ) : (
                        topic.topic_text
                      )}
                    </TableCell>
                    <TableCell>
                      <select
                        className={selectCls}
                        aria-label="Status do tópico"
                        value={topic.content_status}
                        onChange={(e) =>
                          void changeTopicStatus(
                            topic,
                            e.target.value as TopicRow["content_status"],
                          )
                        }
                      >
                        {(Object.keys(TOPIC_STATUS) as TopicRow["content_status"][]).map((s) => (
                          <option key={s} value={s}>
                            {TOPIC_STATUS[s]}
                          </option>
                        ))}
                      </select>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          aria-label="Editar texto do tópico"
                          onClick={() => {
                            setEditingId(topic.id);
                            setDraft(topic.topic_text);
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          aria-label="Excluir tópico"
                          onClick={() => void deleteTopic(topic)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          {filtered.length > 200 && (
            <p className="p-3 text-center text-sm text-muted-foreground border-t">
              Mostrando 200 de {filtered.length} tópicos — refine a busca para ver os demais.
            </p>
          )}
        </div>
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_2fr_auto] md:items-end">
          <div className="space-y-1.5">
            <Label htmlFor="new-topic-block">Bloco</Label>
            <Input
              id="new-topic-block"
              placeholder="Ex.: Bloco I"
              value={newBlock}
              onChange={(e) => setNewBlock(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="new-topic-discipline">Disciplina</Label>
            <Input
              id="new-topic-discipline"
              placeholder="Ex.: Língua Portuguesa"
              value={newDiscipline}
              onChange={(e) => setNewDiscipline(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="new-topic-text">Texto do tópico</Label>
            <Input
              id="new-topic-text"
              placeholder="Item do conteúdo programático"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
            />
          </div>
          <Button className="gap-2" disabled={busy} onClick={() => void addTopic()}>
            <Plus className="h-4 w-4" /> Adicionar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ----------------------------- Importação ------------------------------- */

const EMPTY_META: SyllabusEditionMeta = {
  contest_name: "",
  role_name: "",
  contest_year: new Date().getFullYear(),
  exam_board: "",
  source_title: "",
  source_url: "",
  source_issuer: "",
  source_published_on: "",
};

function SyllabusImporter() {
  const [meta, setMeta] = React.useState<SyllabusEditionMeta>(EMPTY_META);
  const [raw, setRaw] = React.useState("");
  const [preview, setPreview] = React.useState<SyllabusParseResult | null>(null);
  const [importing, setImporting] = React.useState(false);
  const [result, setResult] = React.useState<string | null>(null);

  const setField = (key: keyof SyllabusEditionMeta, value: string) =>
    setMeta((m) => ({ ...m, [key]: key === "contest_year" ? Number(value) || 0 : value }));

  const runPreview = (text: string) => {
    const parsed = parseSyllabusImport(text);
    setPreview(parsed);
    setResult(null);
    if (parsed.meta) {
      setMeta((m) => ({
        contest_name: parsed.meta?.contest_name ?? m.contest_name,
        role_name: parsed.meta?.role_name ?? m.role_name,
        contest_year: parsed.meta?.contest_year ?? m.contest_year,
        exam_board: parsed.meta?.exam_board ?? m.exam_board,
        source_title: parsed.meta?.source_title ?? m.source_title,
        source_url: parsed.meta?.source_url ?? m.source_url,
        source_issuer: parsed.meta?.source_issuer ?? m.source_issuer,
        source_published_on: parsed.meta?.source_published_on ?? m.source_published_on,
      }));
    }
    return parsed;
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    setRaw(text);
    runPreview(text);
    toast.info(`Arquivo "${file.name}" lido. Confira a prévia antes de gravar.`);
  };

  const doImport = async () => {
    const parsed = preview ?? runPreview(raw);
    const metaErrors = validateSyllabusMeta(meta);
    if (parsed.errors.length > 0 || metaErrors.length > 0) {
      toast.error("Corrija os erros da prévia antes de gravar.");
      return;
    }
    if (
      !(await confirmDialog({
        title: "Gravar edital no banco?",
        message: `${parsed.topics.length} tópico(s) serão gravados em ${meta.contest_name} · ${meta.role_name} · ${meta.contest_year}. Se a edição já existir, tópicos com mesma disciplina+ordem são atualizados e os demais são acrescentados; nada é apagado.`,
        confirmLabel: "Gravar no banco",
        tone: "default",
      }))
    )
      return;
    setImporting(true);
    setResult(null);
    try {
      // 1) Fonte oficial (content_sources é única por URL).
      const sourceUrl = meta.source_url.trim();
      const { data: existingSource, error: sourceLookupError } = await supabase
        .from("content_sources")
        .select("id")
        .eq("url", sourceUrl)
        .maybeSingle();
      if (sourceLookupError) throw sourceLookupError;
      let sourceId = existingSource?.id as string | undefined;
      if (!sourceId) {
        const { data: insertedSource, error: sourceError } = await supabase
          .from("content_sources")
          .insert({
            source_type: "edital",
            title: meta.source_title.trim(),
            issuer: meta.source_issuer.trim(),
            url: sourceUrl,
            published_on: meta.source_published_on || null,
            status: "vigente",
            is_official: true,
          })
          .select("id")
          .single();
        if (sourceError) throw sourceError;
        sourceId = insertedSource.id as string;
      }
      // 2) Edição (única por concurso+cargo+ano).
      const { data: edition, error: editionError } = await supabase
        .from("syllabus_editions")
        .upsert(
          {
            contest_name: meta.contest_name.trim(),
            role_name: meta.role_name.trim(),
            contest_year: meta.contest_year,
            exam_board: meta.exam_board?.trim() || null,
            source_id: sourceId,
            status: "active",
          },
          { onConflict: "contest_name,role_name,contest_year" },
        )
        .select("id")
        .single();
      if (editionError) throw editionError;
      // 3) Tópicos em lotes (upsert por edição+disciplina+ordem).
      let written = 0;
      for (let i = 0; i < parsed.topics.length; i += 200) {
        const batch = parsed.topics.slice(i, i + 200).map((t) => ({
          edition_id: edition.id as string,
          block_name: t.block_name,
          discipline: t.discipline,
          topic_order: t.topic_order,
          topic_text: t.topic_text,
          content_status: t.content_status,
        }));
        const { error: topicsError } = await supabase
          .from("syllabus_topics")
          .upsert(batch, { onConflict: "edition_id,discipline,topic_order" });
        if (topicsError) {
          throw new Error(
            `Gravados ${written} de ${parsed.topics.length} tópicos antes do erro: ${errorText(topicsError)}`,
          );
        }
        written += batch.length;
      }
      const message = `Edital gravado: ${meta.contest_name} · ${meta.role_name} · ${meta.contest_year} com ${written} tópico(s) em syllabus_topics. Confira na aba Editais.`;
      setResult(message);
      toast.success(message);
    } catch (error) {
      const message = `Importação não concluída: ${errorText(error)}`;
      setResult(message);
      toast.error(message);
    } finally {
      setImporting(false);
    }
  };

  const metaErrors = preview ? validateSyllabusMeta(meta) : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Importar edital (gravação real)</CardTitle>
        <CardDescription>
          Cole o conteúdo programático ou escolha um arquivo .json, .csv ou .txt. Formatos: JSON
          com topics, CSV bloco,disciplina,topico, ou texto com “# Bloco” / “## Disciplina” e um
          tópico por linha. Nada é gravado antes da prévia e da sua confirmação.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="imp-contest">Concurso</Label>
            <Input
              id="imp-contest"
              placeholder="Ex.: Polícia Civil do Acre"
              value={meta.contest_name}
              onChange={(e) => setField("contest_name", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imp-role">Cargo</Label>
            <Input
              id="imp-role"
              placeholder="Ex.: Agente de Polícia Civil"
              value={meta.role_name}
              onChange={(e) => setField("role_name", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imp-year">Ano</Label>
            <Input
              id="imp-year"
              type="number"
              value={meta.contest_year || ""}
              onChange={(e) => setField("contest_year", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imp-board">Banca</Label>
            <Input
              id="imp-board"
              placeholder="Ex.: Ibest"
              value={meta.exam_board ?? ""}
              onChange={(e) => setField("exam_board", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imp-source-title">Título da fonte oficial</Label>
            <Input
              id="imp-source-title"
              placeholder="Ex.: Edital nº 1 – PC-AC"
              value={meta.source_title}
              onChange={(e) => setField("source_title", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imp-source-issuer">Emissor da fonte</Label>
            <Input
              id="imp-source-issuer"
              placeholder="Ex.: Polícia Civil do Acre / Ibest"
              value={meta.source_issuer}
              onChange={(e) => setField("source_issuer", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <Label htmlFor="imp-source-url">URL oficial do edital (https)</Label>
            <Input
              id="imp-source-url"
              placeholder="https://…"
              value={meta.source_url}
              onChange={(e) => setField("source_url", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="imp-source-date">Publicação da fonte (opcional)</Label>
            <Input
              id="imp-source-date"
              type="date"
              value={meta.source_published_on ?? ""}
              onChange={(e) => setField("source_published_on", e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="imp-raw">Conteúdo programático</Label>
          <Textarea
            id="imp-raw"
            rows={8}
            placeholder={"# Conhecimentos Básicos\n## Língua Portuguesa\nInterpretação de texto\nOrtografia oficial"}
            value={raw}
            onChange={(e) => {
              setRaw(e.target.value);
              setPreview(null);
            }}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={() => runPreview(raw)}>
            <FileText className="h-4 w-4" /> Gerar prévia
          </Button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm hover:bg-muted/50">
            <Upload className="h-4 w-4" /> Escolher arquivo (.json/.csv/.txt)
            <input
              type="file"
              accept=".json,.csv,.txt"
              className="hidden"
              onChange={(e) => void onFile(e.target.files?.[0])}
            />
          </label>
          <Button
            className="gap-2"
            disabled={importing || !preview || preview.errors.length > 0 || metaErrors.length > 0}
            onClick={() => void doImport()}
          >
            {importing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            {importing ? "Gravando…" : "Gravar no banco"}
          </Button>
        </div>
        {preview && (
          <div className="space-y-2 rounded-md border p-3 text-sm">
            {preview.warnings.map((w) => (
              <p key={w} className="text-muted-foreground">
                {w}
              </p>
            ))}
            {[...preview.errors, ...metaErrors].map((e) => (
              <p key={e} className="text-destructive">
                {e}
              </p>
            ))}
            {preview.topics.length > 0 && (
              <div className="max-h-64 overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bloco</TableHead>
                      <TableHead>Disciplina</TableHead>
                      <TableHead>Ordem</TableHead>
                      <TableHead>Tópico</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {preview.topics.slice(0, 100).map((t, i) => (
                      <TableRow key={`${t.discipline}-${t.topic_order}-${i}`}>
                        <TableCell className="text-xs">{t.block_name}</TableCell>
                        <TableCell className="text-xs">{t.discipline}</TableCell>
                        <TableCell>{t.topic_order}</TableCell>
                        <TableCell className="text-sm">{t.topic_text}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {preview.topics.length > 100 && (
                  <p className="p-2 text-center text-xs text-muted-foreground">
                    Prévia dos 100 primeiros de {preview.topics.length} tópicos.
                  </p>
                )}
              </div>
            )}
          </div>
        )}
        {result && <p className="text-sm font-medium">{result}</p>}
      </CardContent>
    </Card>
  );
}

/* -------------------------------- Leis ---------------------------------- */

function LegalManager({ userId }: { userId?: string }) {
  const [courses, setCourses] = React.useState<LegalCourseRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [editingTitleId, setEditingTitleId] = React.useState<string | null>(null);
  const [titleDraft, setTitleDraft] = React.useState("");
  const [busySlug, setBusySlug] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await supabase
      .from("legal_courses")
      .select("id,slug,title,source_url,checked_at,material_slug,status")
      .order("title");
    if (error) {
      setLoadError(errorText(error));
      setLoading(false);
      return;
    }
    const rows = (data ?? []) as Omit<LegalCourseRow, "unit_count" | "explained" | "total_units">[];
    const [counts, coverage] = await Promise.all([
      Promise.all(
        rows.map(async (row) => {
          const { count, error: countError } = await supabase
            .from("legal_course_units")
            .select("id", { count: "exact", head: true })
            .eq("course_id", row.id);
          return countError ? null : (count ?? 0);
        }),
      ),
      supabase.rpc("legal_explanation_coverage").then(
        ({ data: cov, error: covError }) =>
          covError
            ? new Map<string, { explained: number; total: number }>()
            : new Map(
                ((cov ?? []) as { course_slug: string; total_units: number; explained: number }[]).map(
                  (c) => [c.course_slug, { explained: c.explained, total: c.total_units }],
                ),
              ),
      ),
    ]);
    setCourses(
      rows.map((row, i) => ({
        ...row,
        unit_count: counts[i] ?? null,
        explained: coverage.get(row.slug)?.explained ?? null,
        total_units: coverage.get(row.slug)?.total ?? null,
      })),
    );
    setLoading(false);
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const changeStatus = async (course: LegalCourseRow, status: LegalCourseRow["status"]) => {
    if (
      status !== "active" &&
      !(await confirmDialog({
        title: status === "archived" ? "Arquivar lei?" : "Voltar lei para revisão?",
        message: `"${course.title}" deixará de aparecer para os alunos até ser publicada de novo. Nada é apagado.`,
        confirmLabel: status === "archived" ? "Arquivar" : "Mover para revisão",
      }))
    )
      return;
    setBusySlug(course.slug);
    const update: Record<string, unknown> = { status };
    if (status === "active") {
      // Constraint do banco: ativa exige revisor e data de revisão.
      update["reviewed_by"] = userId ?? null;
      update["reviewed_at"] = new Date().toISOString();
    }
    const { error } = await supabase.from("legal_courses").update(update).eq("id", course.id);
    setBusySlug(null);
    if (error) {
      toast.error(
        `Não foi possível alterar o status: ${errorText(error)}. Se a migration de gestão admin de legal_* ainda não foi aplicada no Supabase, aplique-a e tente de novo.`,
      );
      return;
    }
    toast.success(`"${course.title}": ${LEGAL_STATUS[status]}.`);
    void load();
  };

  const saveTitle = async (course: LegalCourseRow) => {
    const title = titleDraft.trim();
    if (!title) {
      toast.error("O título não pode ficar vazio.");
      return;
    }
    setBusySlug(course.slug);
    const { error } = await supabase.from("legal_courses").update({ title }).eq("id", course.id);
    setBusySlug(null);
    if (error) {
      toast.error(`Não foi possível salvar o título: ${errorText(error)}`);
      return;
    }
    toast.success("Título atualizado.");
    setEditingTitleId(null);
    void load();
  };

  const toggleExplanations = async (course: LegalCourseRow, publish: boolean) => {
    setBusySlug(course.slug);
    const { data, error } = await supabase.rpc("publish_legal_explanations", {
      p_course_slug: course.slug,
      p_publish: publish,
    });
    setBusySlug(null);
    if (error) {
      toast.error(`Não foi possível ${publish ? "publicar" : "despublicar"} explicações: ${errorText(error)}`);
      return;
    }
    toast.success(
      publish
        ? `${Number(data ?? 0)} explicação(ões) de "${course.title}" publicada(s) para os alunos.`
        : `${Number(data ?? 0)} explicação(ões) de "${course.title}" voltaram para revisão.`,
    );
    void load();
  };

  const filtered = courses.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [c.title, c.slug, c.material_slug].join(" ").toLowerCase().includes(q);
  });
  const selected = courses.find((c) => c.id === selectedId) ?? null;
  const onlyActiveVisible =
    !loading && courses.length > 0 && courses.every((c) => c.status === "active");

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Leis cadastradas (legal_courses)</CardTitle>
            <CardDescription>
              Publicar, voltar para revisão ou arquivar muda o que o aluno vê. O texto oficial dos
              dispositivos não é editado aqui de propósito: ele é amarrado ao hash da fonte
              (content_sha256); correção de texto entra por importação conferida.
            </CardDescription>
          </div>
          <Button size="sm" variant="outline" className="gap-2" onClick={() => void load()}>
            <RefreshCw className="h-4 w-4" /> Atualizar
          </Button>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar lei..."
              aria-label="Buscar lei"
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {loadError && <p className="mb-4 text-sm text-destructive">Erro ao carregar: {loadError}</p>}
          {onlyActiveVisible && (
            <p className="mb-4 text-sm text-muted-foreground">
              Só leis publicadas apareceram. Se existirem leis em revisão/arquivadas e elas não
              estão aqui, a migration de gestão admin de legal_* ainda não foi aplicada no
              Supabase (a leitura antiga só enxerga publicadas).
            </p>
          )}
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lei</TableHead>
                  <TableHead>Dispositivos</TableHead>
                  <TableHead>Explicações publicadas</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      Carregando leis do banco...
                    </TableCell>
                  </TableRow>
                ) : filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      Nenhuma lei encontrada.
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium">
                        {editingTitleId === course.id ? (
                          <div className="flex items-center gap-2">
                            <Input
                              value={titleDraft}
                              onChange={(e) => setTitleDraft(e.target.value)}
                              aria-label="Título da lei"
                            />
                            <Button
                              size="sm"
                              disabled={busySlug === course.slug}
                              onClick={() => void saveTitle(course)}
                            >
                              Salvar
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setEditingTitleId(null)}>
                              Cancelar
                            </Button>
                          </div>
                        ) : (
                          <div className="flex flex-col">
                            <span>{course.title}</span>
                            <span className="text-xs text-muted-foreground">
                              {course.slug} · material {course.material_slug}
                            </span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>{course.unit_count ?? "?"}</TableCell>
                      <TableCell>
                        {course.explained === null
                          ? "—"
                          : `${course.explained} de ${course.total_units ?? "?"}`}
                      </TableCell>
                      <TableCell>
                        <select
                          className={selectCls}
                          aria-label={`Status de ${course.title}`}
                          value={course.status}
                          disabled={busySlug === course.slug}
                          onChange={(e) =>
                            void changeStatus(course, e.target.value as LegalCourseRow["status"])
                          }
                        >
                          {(Object.keys(LEGAL_STATUS) as LegalCourseRow["status"][]).map((s) => (
                            <option key={s} value={s}>
                              {LEGAL_STATUS[s]}
                            </option>
                          ))}
                        </select>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex flex-wrap justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Editar título de ${course.title}`}
                            onClick={() => {
                              setEditingTitleId(course.id);
                              setTitleDraft(course.title);
                            }}
                          >
                            <Pencil className="h-4 w-4" aria-hidden="true" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={busySlug === course.slug}
                            onClick={() => void toggleExplanations(course, true)}
                          >
                            Publicar explicações
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={busySlug === course.slug}
                            onClick={() => void toggleExplanations(course, false)}
                          >
                            Despublicar
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setSelectedId(selectedId === course.id ? null : course.id)
                            }
                          >
                            {selectedId === course.id ? "Fechar dispositivos" : "Dispositivos"}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      {selected && <LegalUnitsManager course={selected} onChanged={() => void load()} />}
    </div>
  );
}

function LegalUnitsManager({
  course,
  onChanged,
}: {
  course: LegalCourseRow;
  onChanged: () => void;
}) {
  const [units, setUnits] = React.useState<LegalUnitRow[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");

  const load = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const rows: LegalUnitRow[] = [];
    for (let start = 0; ; start += 1000) {
      const { data, error } = await supabase
        .from("legal_course_units")
        .select("id,unit_key,label,chapter,position,content_status")
        .eq("course_id", course.id)
        .order("position")
        .order("unit_key")
        .range(start, start + 999);
      if (error) {
        setLoadError(errorText(error));
        break;
      }
      rows.push(...((data ?? []) as LegalUnitRow[]));
      if (!data || data.length < 1000) break;
    }
    setUnits(rows);
    setLoading(false);
  }, [course.id]);

  React.useEffect(() => {
    void load();
  }, [load]);

  const changeUnitStatus = async (unit: LegalUnitRow, status: LegalUnitRow["content_status"]) => {
    const { error } = await supabase
      .from("legal_course_units")
      .update({ content_status: status })
      .eq("id", unit.id);
    if (error) {
      toast.error(
        `Não foi possível alterar o dispositivo: ${errorText(error)}. Se a migration de gestão admin de legal_* ainda não foi aplicada, aplique-a e tente de novo.`,
      );
      return;
    }
    toast.success(
      status === "excluded"
        ? `"${unit.label}" excluído da leitura do aluno.`
        : `"${unit.label}" voltou para a leitura do aluno.`,
    );
    await load();
    onChanged();
  };

  const filtered = units.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [u.label, u.chapter, u.unit_key].join(" ").toLowerCase().includes(q);
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Dispositivos — {course.title}</CardTitle>
        <CardDescription>
          {units.length} dispositivo(s); {units.filter((u) => u.content_status === "current").length}{" "}
          vigentes na leitura. Excluir aqui tira o dispositivo do percurso do aluno sem apagar o
          texto oficial.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar artigo, capítulo..."
            aria-label="Buscar dispositivo"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {loadError && <p className="text-sm text-destructive">Erro ao carregar: {loadError}</p>}
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dispositivo</TableHead>
                <TableHead>Capítulo</TableHead>
                <TableHead>Leitura do aluno</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                    Carregando dispositivos...
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                    Nenhum dispositivo encontrado.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.slice(0, 200).map((unit) => (
                  <TableRow key={unit.id}>
                    <TableCell className="font-medium">{unit.label}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{unit.chapter}</TableCell>
                    <TableCell>
                      <select
                        className={selectCls}
                        aria-label={`Leitura de ${unit.label}`}
                        value={unit.content_status}
                        onChange={(e) =>
                          void changeUnitStatus(
                            unit,
                            e.target.value as LegalUnitRow["content_status"],
                          )
                        }
                      >
                        <option value="current">Vigente</option>
                        <option value="excluded">Excluído</option>
                      </select>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          {filtered.length > 200 && (
            <p className="p-3 text-center text-sm text-muted-foreground border-t">
              Mostrando 200 de {filtered.length} dispositivos — refine a busca para ver os demais.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* -------------------------- Conteúdo embutido --------------------------- */

function EmbeddedInventory() {
  const [registry, setRegistry] = React.useState<EmbeddedContentRegistry | null>(null);
  const [loadError, setLoadError] = React.useState<string | null>(null);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    let cancelled = false;
    loadEmbeddedContentRegistry()
      .then((data) => {
        if (!cancelled) setRegistry(data);
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(errorText(error));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = (registry?.entries ?? []).filter((e) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return [e.title, e.discipline, e.id].join(" ").toLowerCase().includes(q);
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conteúdo embutido no código (somente leitura)</CardTitle>
        <CardDescription>
          Trilhas (src/data/tracks) e cursos embutidos (UpdatedStudyCollections) ainda não vivem no
          banco; aqui eles aparecem inventariados com contagens reais, a partir do registro central
          (src/lib/embeddedContentRegistry.ts). Editar esse conteúdo hoje é editar o código e
          publicar. Migração planejada: importar para tabelas próprias mantendo os ids atuais das
          aulas (para não perder progresso), ler do banco com fallback para o embutido durante a
          conferência e só então aposentar o código — sem apagar conteúdo.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loadError && <p className="text-sm text-destructive">Erro ao inventariar: {loadError}</p>}
        {registry && (
          <div className="flex flex-wrap gap-2 text-sm">
            <Badge variant="outline">
              {registry.totals.tracks} trilhas · {registry.totals.trackLessons} aulas
            </Badge>
            <Badge variant="outline">
              {registry.totals.courses} cursos embutidos · {registry.totals.courseLessons} aulas
            </Badge>
          </div>
        )}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar trilha ou curso..."
            aria-label="Buscar conteúdo embutido"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipo</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Aulas</TableHead>
                <TableHead>Origem no código</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!registry && !loadError ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    Inventariando conteúdo embutido...
                  </TableCell>
                </TableRow>
              ) : filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    Nenhum item encontrado.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((entry) => (
                  <TableRow key={`${entry.kind}-${entry.id}`}>
                    <TableCell>
                      <Badge variant="secondary">{entry.kind === "trilha" ? "Trilha" : "Curso"}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      <div className="flex flex-col">
                        <span>{entry.title}</span>
                        <span className="text-xs font-normal text-muted-foreground">
                          {entry.source}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{entry.lessons}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{entry.origin}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
