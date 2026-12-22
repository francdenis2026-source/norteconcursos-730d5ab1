import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Film,
  GraduationCap,
  Layers,
  ListVideo,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Search,
  SlidersHorizontal,
  Target,
} from "lucide-react";
import { useMediaCatalog } from "@/lib/mediaStore";
import { canonicalSubject } from "@/lib/subjects";
import { subjectStyle } from "@/lib/subjectStyle";
import { isPlaylistId } from "@/lib/arsenal";
import { findPcAcStudyResource, pcAcStudyResourceUrl } from "@/lib/pcAcStudyResources";
import { pcAcDisciplineLink } from "@/lib/pcAcreVerticalLinks";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { correlates } from "@/lib/relatedVideos";
import { GENERAL_TOPIC, bestTopicMatch } from "@/lib/videoTopicMatch";
import { useAuthStatus } from "@/hooks/useDashboard";
import { readActiveStudyEdition } from "@/lib/activeStudyEdition";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LessonPlayer, type LessonSource } from "./LessonPlayer";
import { useVideoMobile } from "./useVideoMobile";
import "./video-library.css";

const fold = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const label = (text: string) => text.replace(/^ENEM\s*[—-]\s*/, "");
const TONES = ["#2563eb", "#059669", "#d97706", "#7c3aed", "#db2777", "#0891b2", "#dc2626", "#4f46e5"];
const WATCHED_KEY = "norte-video-watched:v1";

interface RailItem {
  key: string;
  label: string;
  group: string;
  subjects: string[];
  /** Matérias que o edital espera para esta disciplina, mesmo quando nenhuma tem vídeo
   * cadastrado ainda — usadas só para reconhecer um pedido vindo de fora (initialSubject),
   * nunca para montar a lista de conteúdos. */
  rawSubjects: string[];
  count: number;
  written: ReturnType<typeof findPcAcStudyResource>;
}
type Scope = "edital" | "all";

function readWatched(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(WATCHED_KEY) ?? "[]") as string[]);
  } catch {
    return new Set();
  }
}

/** Biblioteca de videoaulas: disciplinas à esquerda, player ao centro e fila de conteúdos à direita, em uma janela só. */
export function VideoWorkspace({
  mode,
  initialSubject,
  initialTopic,
}: {
  mode: "playlists" | "topics" | "enem";
  initialSubject?: string | undefined;
  initialTopic?: string | undefined;
}) {
  const { catalog } = useMediaCatalog();
  const { user } = useAuthStatus();
  const requestedKey = initialSubject ? canonicalSubject(initialSubject) : "";
  // O pedido pode vir com o nome inteiro da disciplina do edital (ex.: "Contabilidade Geral e
  // Análise Financeira"): vale igualdade canônica ou o nome conter/estar contido na matéria.
  const isRequested = (name: string) =>
    !!initialSubject && (canonicalSubject(name) === requestedKey || correlates(name, initialSubject));
  // O cargo começa pelo edital que o aluno ativou; sem ele, o de Investigador.
  const [cargoId, setCargoId] = useState(() => {
    const role = readActiveStudyEdition(user?.id)?.roleName ?? "";
    const folded = role.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const byRole = pcAcVerticalCargos.find((c) =>
      folded && c.label.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().split(/\s+/).some((w) => w.length > 5 && folded.includes(w.slice(0, 7))),
    );
    // Um pedido de fora (ex.: o cronograma) vence: usa o primeiro cargo que realmente tem a matéria.
    const byRequest = requestedKey
      ? pcAcVerticalCargos.find((c) => c.blocks.some((b) => b.disciplines.some((d) => (pcAcDisciplineLink(d.id)?.subjects ?? []).some(isRequested))))
      : undefined;
    const preferred = byRole ?? pcAcVerticalCargos.find((c) => c.id === "investigador");
    const chosen = requestedKey && preferred && !preferred.blocks.some((b) => b.disciplines.some((d) => (pcAcDisciplineLink(d.id)?.subjects ?? []).some(isRequested))) ? byRequest ?? preferred : preferred;
    return (chosen ?? pcAcVerticalCargos[0]!).id;
  });
  const [scope, setScope] = useState<Scope>(() =>
    requestedKey &&
    !pcAcVerticalCargos.some((c) => c.blocks.some((b) => b.disciplines.some((d) => (pcAcDisciplineLink(d.id)?.subjects ?? []).some(isRequested))))
      ? "all"
      : "edital",
  );
  const [pickedKey, setPickedKey] = useState("");
  const [topic, setTopic] = useState(initialTopic ?? "all");
  const [railOpen, setRailOpen] = useState(true);
  const [queueOpen, setQueueOpen] = useState(true);
  const mobile = useVideoMobile();
  const [mobilePane, setMobilePane] = useState<"rail" | "queue" | "closed">("closed");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [groupOverrides, setGroupOverrides] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);
  const queueRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const openPane = (pane: "rail" | "queue") => {
    setMobilePane((previous) => previous === pane ? "closed" : pane);
    setFiltersOpen(false);
  };
  useEffect(() => {
    if (!mobile) return;
    const panel = mobilePane === "rail" ? railRef.current : mobilePane === "queue" ? queueRef.current : null;
    panel?.scrollIntoView({ block: "nearest" });
  }, [mobile, mobilePane]);
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState("");
  const [watched, setWatched] = useState<Set<string>>(() => new Set());
  useEffect(() => setWatched(readWatched()), []);
  const toggleWatched = (id: string) =>
    setWatched((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      try {
        localStorage.setItem(WATCHED_KEY, JSON.stringify([...next]));
      } catch {
        /* sem armazenamento */
      }
      return next;
    });

  const countOf = (subject: string) =>
    mode === "playlists"
      ? catalog.playlists.filter((p) => p.discipline === subject).length
      : Object.values(catalog.topicVideos[subject] ?? {}).reduce((n, list) => n + list.length, 0);

  const catalogSubjects = useMemo(() => {
    if (mode === "enem") return Object.keys(catalog.topicVideos).filter((s) => s.startsWith("ENEM"));
    if (mode === "playlists") return [...new Set(catalog.playlists.map((p) => p.discipline))];
    return Object.keys(catalog.topicVideos).filter((s) => !s.startsWith("ENEM"));
  }, [catalog, mode]);
  const resolveSubject = (name: string) => catalogSubjects.find((candidate) => canonicalSubject(candidate) === canonicalSubject(name));

  const cargo = pcAcVerticalCargos.find((item) => item.id === cargoId) ?? pcAcVerticalCargos[0]!;
  const items: RailItem[] = useMemo(() => {
    if (mode === "topics" && scope === "edital") {
      const seen = new Set<string>();
      return cargo.blocks.flatMap((block) =>
        block.disciplines
          .filter((discipline) => !seen.has(discipline.name) && seen.add(discipline.name))
          .map((discipline) => {
            const linked = pcAcDisciplineLink(discipline.id)?.subjects;
            const plainName = discipline.name.replace(/\s*\(.*\)\s*$/, "").replace(/^no[çc][õo]es de\s+/i, "");
            // Disciplina sem vínculo cadastrado: procura no catálogo uma matéria de mesmo nome.
            const rawSubjects = linked?.length ? linked : catalogSubjects.filter((s) => correlates(s, plainName));
            const subjects = [...new Set(rawSubjects.map(resolveSubject).filter(Boolean) as string[])];
            return {
              key: discipline.id,
              label: discipline.name.replace(/\s*\(.*\)\s*$/, ""),
              group: block.title,
              subjects,
              rawSubjects,
              count: subjects.reduce((n, s) => n + countOf(s), 0),
              written: findPcAcStudyResource(discipline.name),
            };
          }),
      );
    }
    return catalogSubjects
      .map((subject) => ({
        key: subject,
        label: label(subject),
        group: mode === "playlists" ? "Cursos completos" : mode === "enem" ? "Disciplinas do ENEM" : "Matérias com videoaulas",
        subjects: [subject],
        rawSubjects: [subject],
        count: countOf(subject),
        written: findPcAcStudyResource(subject),
      }))
      .filter((item) => item.count > 0)
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "pt-BR"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalog, mode, scope, cargo, catalogSubjects]);

  const requested = initialSubject ? canonicalSubject(initialSubject) : "";
  // Procura também em rawSubjects: a disciplina pedida pode ainda não ter nenhum vídeo
  // cadastrado (subjects fica vazio), mas o pedido precisa cair na "ainda sem videoaulas"
  // dessa disciplina — nunca em outra matéria qualquer que tenha vídeo.
  const fromRequest = requested
    ? items.find(
        (item) =>
          item.subjects.some(isRequested) || item.rawSubjects.some(isRequested),
      )
    : undefined;
  const selected =
    items.find((item) => item.key === pickedKey) ??
    fromRequest ??
    (requested ? undefined : items.find((item) => item.count > 0) ?? items[0]);
  const tone = (item: RailItem | undefined) => TONES[Math.max(0, items.indexOf(item as RailItem)) % TONES.length]!;

  const entries: LessonSource[] = useMemo(() => {
    if (!selected) return [];
    if (mode === "playlists")
      return catalog.playlists.filter((p) => selected.subjects.includes(p.discipline)).map((p) => ({ ...p, subject: p.discipline, topic: "Curso completo" }));
    return selected.subjects.flatMap((subject) =>
      Object.entries(catalog.topicVideos[subject] ?? {}).flatMap(([name, videos]) =>
        videos.map((video) => ({ ...video, subject, topic: name === "*" ? "Revisões e aulas gerais" : name })),
      ),
    );
  }, [catalog, mode, selected]);
  const topics = [...new Set(entries.map((entry) => entry.topic || "Conteúdos"))];
  // Assunto vindo de fora (cronograma): leva à aula daquele assunto; sem correspondência real, às aulas gerais.
  const wantedTopic = initialTopic && topic === initialTopic ? initialTopic : "";
  const match = wantedTopic ? bestTopicMatch(wantedTopic, entries) : null;
  const fallbackTopic = wantedTopic && !match && topics.includes(GENERAL_TOPIC) ? GENERAL_TOPIC : null;
  const topicFilter = wantedTopic
    ? (match?.topic ?? fallbackTopic ?? "all")
    : topic !== "all" && topics.includes(topic)
      ? topic
      : "all";
  const visible = entries.filter(
    (entry) =>
      (topicFilter === "all" || entry.topic === topicFilter) &&
      fold(`${entry.title} ${entry.topic ?? ""} ${entry.channel ?? ""}`).includes(fold(search)),
  );
  const matchedEntry = match && visible.find((entry) => entry.id === match.entry.id && entry.topic === match.entry.topic);
  const current = visible.find((entry) => `${entry.topic}:${entry.id}` === picked) ?? matchedEntry ?? visible[0];
  const index = current ? visible.indexOf(current) : -1;
  // Computador: ao trocar de aula, a lista acompanha a aula aberta (sem rolar a página).
  const currentKey = current ? `${current.topic}:${current.id}` : "";
  useEffect(() => {
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (mobile || !list || !row) return;
    const box = list.getBoundingClientRect();
    const at = row.getBoundingClientRect();
    if (at.top < box.top || at.bottom > box.bottom) list.scrollTop += at.top - box.top - 48;
  }, [mobile, currentKey, topicFilter]);
  const groups = [...new Set(visible.map((entry) => entry.topic || "Conteúdos"))];
  const select = (entry: LessonSource) => setPicked(`${entry.topic}:${entry.id}`);
  const selectFromQueue = (entry: LessonSource) => {
    select(entry);
    if (mobile) {
      setMobilePane("closed");
      requestAnimationFrame(() => stageRef.current?.scrollIntoView({ block: "start" }));
    }
  };
  const chooseTopic = (value: string) => {
    setTopic(value);
    setGroupOverrides({});
  };
  const chooseItem = (key: string) => {
    setPickedKey(key);
    setPicked("");
    setTopic("all");
    setSearch("");
    setGroupOverrides({});
  };
  const watchedIn = (item: RailItem) =>
    item.subjects.reduce((n, subject) => n + (mode === "playlists" ? 0 : Object.values(catalog.topicVideos[subject] ?? {}).flat().filter((v) => watched.has(v.id)).length), 0);
  // Várias disciplinas do edital compartilham a mesma matéria (ex.: Criminalística): contar uma vez.
  const totalVideos = [...new Set(items.flatMap((item) => item.subjects))].reduce((n, subject) => n + countOf(subject), 0);
  const railGroups = [...new Set(items.map((item) => item.group))];
  const color = tone(selected);

  return (
    <section className="vl vl2" data-rail={railOpen ? "open" : "closed"} data-queue={queueOpen ? "open" : "closed"} data-pane={mobilePane} data-filters={filtersOpen ? "open" : "closed"} aria-label="Biblioteca de videoaulas" style={{ "--vl-tone": color } as React.CSSProperties}>
      <header className="vl__top">
        <button type="button" className="vl-mobile-filter" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((value) => !value)}>
          <SlidersHorizontal size={19} aria-hidden="true" />
          <span><strong>{mode === "topics" ? (scope === "edital" ? "Pelo meu edital" : "Todas as matérias") : mode === "playlists" ? "Cursos em playlist" : "ENEM"}</strong><small>{mode === "topics" && scope === "edital" ? cargo.label : `${totalVideos} ${mode === "playlists" ? "playlists" : "videoaulas"}`}</small></span>
          <ChevronDown size={19} aria-hidden="true" />
        </button>
        {mode === "topics" ? (
          <div className="vl__scope" role="group" aria-label="Como estudar">
            <button type="button" aria-pressed={scope === "edital"} onClick={() => { setScope("edital"); setPickedKey(""); setPicked(""); }}>
              <Target size={16} aria-hidden="true" /> Pelo meu edital
            </button>
            <button type="button" aria-pressed={scope === "all"} onClick={() => { setScope("all"); setPickedKey(""); setPicked(""); }}>
              <Layers size={16} aria-hidden="true" /> Todas as matérias
            </button>
          </div>
        ) : (
          <p className="vl__heading"><Film size={16} aria-hidden="true" /> {mode === "playlists" ? "Cursos em playlist" : "Videoaulas do ENEM"}</p>
        )}
        {mode === "topics" && scope === "edital" && (
          <label className="vl__cargo">
            <span>Cargo</span>
            <select value={cargoId} onChange={(event) => { setCargoId(event.target.value as typeof cargoId); setPickedKey(""); setPicked(""); }}>
              {pcAcVerticalCargos.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
          </label>
        )}
        <p className="vl__stats">
          <strong>{totalVideos}</strong> {mode === "playlists" ? "playlists" : "videoaulas"} · <strong>{items.filter((item) => item.count > 0).length}</strong> de <strong>{items.length}</strong> disciplinas com vídeo
        </p>
      </header>

      <div className="vl2-panes" role="group" aria-label="Navegação da videoteca">
        <button type="button" aria-expanded={mobilePane === "rail"} onClick={() => openPane("rail")}>
          <Layers size={18} aria-hidden="true" /><span>Disciplinas<small>{selected ? label(selected.label) : "Escolher disciplina"}</small></span><ChevronDown size={17} aria-hidden="true" />
        </button>
        <button type="button" aria-expanded={mobilePane === "queue"} onClick={() => openPane("queue")}>
          <ListVideo size={18} aria-hidden="true" /><span>Conteúdos<small>{entries.length} {mode === "playlists" ? "playlists" : "aulas"}</small></span><ChevronDown size={17} aria-hidden="true" />
        </button>
      </div>
      <div className="vl__body">
        <nav ref={railRef} className="vl__rail" aria-label="Disciplinas">
          <button type="button" className="vl2-railtoggle" aria-expanded={railOpen} onClick={() => setRailOpen((v) => !v)} title={railOpen ? "Recolher disciplinas" : "Mostrar disciplinas"}>
            {railOpen ? <PanelLeftClose size={16} aria-hidden="true" /> : <PanelLeftOpen size={16} aria-hidden="true" />}
            <span>{railOpen ? "Recolher" : ""}</span>
          </button>
          {railGroups.map((group) => (
            <div key={group} className="vl__rail-group">
              <h3 aria-level={2}>{group}</h3>
              <ul>
                {items.filter((item) => item.group === group).map((item) => {
                  const { Icon } = subjectStyle(label(item.label));
                  const done = watchedIn(item);
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        aria-pressed={selected?.key === item.key}
                        data-empty={item.count === 0 || undefined}
                        onClick={() => { chooseItem(item.key); setMobilePane("queue"); }}
                        title={item.label}
                      >
                        <Icon className="vl__rail-icon" size={16} aria-hidden="true" />
                        <span>{item.label}</span>
                        <small title={item.count ? `${done} de ${item.count} assistidas` : "Sem videoaulas ainda"}>
                          {item.count ? (done ? `${done}/${item.count}` : item.count) : "—"}
                        </small>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {!items.length && <p className="vl__empty-note">Nenhuma disciplina com vídeo nesta área.</p>}
        </nav>

        <div ref={stageRef} className="vl__stage">
          {current && selected ? (
            <>
              <LessonPlayer
                source={current}
                onPrevious={index > 0 ? () => select(visible[index - 1]!) : undefined}
                onNext={index < visible.length - 1 ? () => select(visible[index + 1]!) : undefined}
                onEnded={() => {
                  if (!isPlaylistId(current.id)) {
                    if (!watched.has(current.id)) toggleWatched(current.id);
                  }
                }}
              />
              <div className="vl__info">
                <div className="vl__info-text">
                  <span className="vl__crumb">{label(selected.label)} · {current.topic === "*" ? "Revisões e aulas gerais" : current.topic}</span>
                  <h2>{current.title}</h2>
                  <p>{isPlaylistId(current.id) ? "Playlist" : "Videoaula"}{current.channel ? ` · ${current.channel}` : ""} · aula {index + 1} de {visible.length}</p>
                </div>
                <div className="vl__info-actions">
                  <button type="button" className="vl__done" aria-pressed={watched.has(current.id)} onClick={() => toggleWatched(current.id)}>
                    {watched.has(current.id) ? <CheckCircle2 size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}
                    {watched.has(current.id) ? "Assistida" : "Marcar como assistida"}
                  </button>
                  <Link to="/dashboard/question-trainer" search={{ area: label(selected.label), subject: selected.subjects[0] ?? selected.label, go: "1" } as never} className="vl__practice">
                    <GraduationCap size={18} aria-hidden="true" /> Praticar questões
                  </Link>
                  <Link to="/dashboard/disciplinas" search={{ d: selected.label } as never} className="vl__practice vl2-material">
                    <BookOpen size={18} aria-hidden="true" /> Abrir material
                  </Link>
                </div>
                <div className="vl2-progress" aria-label={`${watchedIn(selected)} de ${selected.count} aulas assistidas`}>
                  <i><em style={{ width: `${selected.count ? Math.round((100 * watchedIn(selected)) / selected.count) : 0}%` }} /></i>
                  <span><b>{watchedIn(selected)}</b> de {selected.count} assistidas na disciplina</span>
                </div>
              </div>
            </>
          ) : (
            <div className="vl__empty">
              <ListVideo size={34} aria-hidden="true" />
              <h3>{selected ? `${selected.label}: ainda sem videoaulas` : "Nenhuma aula disponível"}</h3>
              <p>
                {selected?.written
                  ? `${selected.written.label} estão disponíveis em texto, com exemplo e questão comentada.`
                  : "Esta disciplina do edital ainda não tem videoaulas na biblioteca. Estude pelo conteúdo e pelas questões."}
              </p>
              <div className="vl__empty-actions">
                {selected?.written && (
                  <a className="vl__practice" href={pcAcStudyResourceUrl(selected.written.courseId)}>
                    <BookOpen size={18} aria-hidden="true" /> Abrir as aulas escritas
                  </a>
                )}
                {selected && (
                  <Link className="vl__done" to="/dashboard/disciplinas" search={{ d: selected.label } as never}>
                    <GraduationCap size={18} aria-hidden="true" /> Estudar a disciplina
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        <aside ref={queueRef} className="vl__queue" aria-label="Conteúdos da disciplina">
          <div className="vl__queue-head">
            <h3><ListVideo size={16} aria-hidden="true" /> Conteúdos</h3>
            <small>{visible.length === entries.length ? `${entries.length} ${mode === "playlists" ? "playlists" : "aulas"}` : `${visible.length} de ${entries.length}`}</small>
            <button type="button" className="vl2-queuetoggle" aria-expanded={queueOpen} aria-label={queueOpen ? "Recolher conteúdos" : "Mostrar conteúdos"} title={queueOpen ? "Recolher conteúdos" : "Mostrar conteúdos"} onClick={() => setQueueOpen((v) => !v)}>
              {queueOpen ? <PanelRightClose size={16} aria-hidden="true" /> : <PanelRightOpen size={16} aria-hidden="true" />}
            </button>
          </div>
          <label className="vl__search">
            <Search size={15} aria-hidden="true" />
            <input type="search" placeholder="Buscar nesta disciplina" aria-label="Buscar na disciplina" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          {wantedTopic && (
            <div className="vl__note" role="status">
              {match
                ? `Aula do assunto pedido: ${match.topic}.`
                : fallbackTopic
                  ? "Não há aula específica deste assunto. Mostrando as revisões gerais da matéria."
                  : "Não há aula específica deste assunto. Mostrando as aulas da matéria."}
            </div>
          )}
          {topics.length > 1 && (
            <label className="vl-mobile-topic">
              <span>Assunto</span>
              <select aria-label="Filtrar por assunto" value={topicFilter} onChange={(event) => chooseTopic(event.target.value)}>
                <option value="all">Todos os assuntos</option>
                {topics.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </label>
          )}
          {topics.length > 1 && (
            <Select value={topicFilter} onValueChange={chooseTopic}>
              <SelectTrigger className="vl-topic-select" aria-label="Filtrar por assunto"><SelectValue /></SelectTrigger>
              <SelectContent className="vl-topic-menu" align="end">
                {[["all", "Todos os assuntos"] as const, ...topics.map((name) => [name, name] as const)].map(([value, name]) => (
                  <SelectItem key={value} value={value}>
                    <span>{name}</span> <small>{value === "all" ? entries.length : entries.filter((entry) => (entry.topic || "Conteúdos") === value).length}</small>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <div ref={listRef} className="vl__list">
            {groups.map((group) => {
              const defaultOpen = groups.length <= 2 || (!!current && (current.topic || "Conteúdos") === group) || topicFilter === group;
              const groupKey = `${selected?.key}:${group}`;
              const expanded = groupOverrides[groupKey] ?? (defaultOpen || !!search);
              return (
              <details key={groupKey} className="vl__list-group vl2-group" open={expanded}>
                <summary onClick={(event) => {
                  event.preventDefault();
                  setGroupOverrides((previous) => ({ ...previous, [groupKey]: !expanded }));
                }}>
                  <span>{group}</span>
                  <em>{visible.filter((entry) => (entry.topic || "Conteúdos") === group && watched.has(entry.id)).length}/{visible.filter((entry) => (entry.topic || "Conteúdos") === group).length}</em>
                </summary>
                <ol>
                  {visible.filter((entry) => (entry.topic || "Conteúdos") === group).map((entry) => {
                    const active = current && entry.id === current.id && entry.topic === current.topic;
                    return (
                      <li key={`${entry.topic}:${entry.id}`}>
                        <button type="button" aria-current={active ? "true" : undefined} data-done={watched.has(entry.id) || undefined} onClick={() => selectFromQueue(entry)}>
                          <span className="vl__num">{watched.has(entry.id) ? <Check size={14} aria-hidden="true" /> : String(visible.indexOf(entry) + 1).padStart(2, "0")}</span>
                          <span className="vl__item-text">
                            <strong>{entry.title}</strong>
                            <small>{isPlaylistId(entry.id) ? "Playlist" : "Videoaula"}{entry.channel ? ` · ${entry.channel}` : ""}</small>
                          </span>
                          {active && <ChevronRight size={16} aria-hidden="true" />}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </details>
            ); })}
            {!visible.length && <p className="vl__empty-note">Nenhum resultado. Tente outro termo ou assunto.</p>}
          </div>
          {index > -1 && (
            <div className="vl__nav">
              <button type="button" disabled={index <= 0} onClick={() => select(visible[index - 1]!)}><ChevronLeft size={16} aria-hidden="true" /> Anterior</button>
              <button type="button" disabled={index >= visible.length - 1} onClick={() => select(visible[index + 1]!)}>Próxima <ChevronRight size={16} aria-hidden="true" /></button>
            </div>
          )}
        </aside>
      </div>
      <p className="vl__attribution">Aulas públicas de canais independentes, reproduzidas pelo player oficial do YouTube. Marque as aulas assistidas para acompanhar seu avanço.</p>
    </section>
  );
}
