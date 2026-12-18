import "@/styles/acre-area-polish.css";
import * as React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Landmark,
  Leaf,
  Map,
  Newspaper,
  Scale,
  Shield,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { useStudyMaterialList, readSlugs } from "@/lib/studyMaterials";
import { libraryCollection, libraryDiscipline } from "@/lib/libraryOrganization";
import { sameDiscipline } from "@/lib/disciplineHub";
import { AcreGeographyStudy } from "@/components/dashboard/AcreGeographyStudy";
import { AcreVideoPanel } from "@/components/dashboard/AcreVideoPanel";
import { AcreTimeline } from "@/components/dashboard/AcreTimeline";
import { AcreStrategicFacts } from "@/components/dashboard/AcreStrategicFacts";
import { AcreResexMap } from "@/components/dashboard/AcreResexMap";
import { AcreIndigenousStudy } from "@/components/dashboard/AcreIndigenousStudy";
import { pcAcVerticalTopicGroups, type PcAcTopicGroup } from "@/lib/pcAcreTopicStructure";
import { ACRE_CONTENT_CHECKED_ON, ACRE_CURRENT_AFFAIRS, ACRE_STUDY_CONTENT } from "@/data/acreStudyContent";
import "@/styles/student-area-kit.css";

export const ACRE_DISCIPLINE = "Realidade do Acre";

const AXES = [
  {
    id: "historia",
    title: "História do Acre",
    icon: Landmark,
    tone: "oklch(0.78 0.15 70)",
    image: "landing-pcac",
    match: /hist[óo]ric|seringueir|chico mendes/i,
    groupTitles: ["Formação histórica do Acre", "Movimento dos seringueiros, Chico Mendes e criação das reservas extrativistas"],
    description: "Da ocupação do território e dos ciclos da borracha à Revolução Acreana, ao Tratado de Petrópolis e à formação do estado.",
  },
  {
    id: "geografia",
    title: "Geografia do Acre",
    icon: Map,
    tone: "oklch(0.76 0.16 150)",
    image: "norte-atmosphere",
    match: /geografia/i,
    groupTitles: ["Geografia"],
    description: "Localização, fronteiras, municípios, regionalização, rios, relevo, clima, vegetação e unidades de conservação.",
  },
  {
    id: "economia",
    title: "Economia e sociedade",
    icon: TrendingUp,
    tone: "oklch(0.74 0.14 200)",
    image: "field-map",
    match: /econ[ôo]mic/i,
    groupTitles: ["Aspectos sociais e econômicos"],
    description: "População, indicadores sociais, atividades produtivas, sustentabilidade, transportes e integração regional.",
  },
  {
    id: "cultura",
    title: "Povos e cultura",
    icon: Users,
    tone: "oklch(0.74 0.16 300)",
    image: "careers-team",
    match: /[ée]tnic|cultur/i,
    groupTitles: ["Aspectos étnicos e culturais"],
    description: "Povos indígenas, povos isolados, populações tradicionais, extrativismo e manifestações culturais.",
  },
  {
    id: "politica",
    title: "Política e Constituição estadual",
    icon: Scale,
    tone: "oklch(0.8 0.14 82)",
    image: "exam-hall",
    match: /pol[íi]ticos/i,
    groupTitles: ["Aspectos políticos"],
    description: "Constituição do Estado do Acre, organização dos Poderes e símbolos estaduais.",
  },
  {
    id: "seguranca",
    title: "Segurança pública e fronteira",
    icon: Shield,
    tone: "oklch(0.72 0.15 255)",
    image: "pcac-capa",
    match: /seguran[çc]a p[úu]blica/i,
    groupTitles: ["Segurança pública no Acre"],
    description: "Estrutura do sistema estadual de segurança pública e particularidades das regiões de fronteira.",
  },
] as const;

type AcreAxis = (typeof AXES)[number];

function AcreAxisDetail({
  axis,
  groups,
  onBackToOverview,
}: {
  axis: AcreAxis;
  groups: PcAcTopicGroup[];
  onBackToOverview: () => void;
}) {
  const Icon = axis.icon;
  const subtopicCount = groups.reduce((total, group) => total + Math.max(group.subtopics.length, 1), 0);
  const practice = { area: ACRE_DISCIPLINE, subject: ACRE_DISCIPLINE, go: "1" } as never;

  return (
    <div className="ak-axis-detail space-y-3 pb-10" style={{ "--ak-tone": axis.tone } as React.CSSProperties} data-axis={axis.id}>
      <header className="ak-hero ak-axis-detail__hero">
        <img src={`/media/hero/${axis.image}.webp`} alt="" aria-hidden="true" decoding="async" />
        <button type="button" onClick={onBackToOverview} className="ak-hero__back">
          <ArrowLeft aria-hidden="true" size={14} /> Visão geral de Realidade do Acre
        </button>
        <div className="ak-hero__copy">
          <small><Icon aria-hidden="true" size={14} /> Área de estudo · PC-AC 2026</small>
          <h1>{axis.title}</h1>
          <p>{axis.description}</p>
        </div>
        <nav className="ak-quick" aria-label={`Ações de ${axis.title}`}>
          <Link to="/dashboard/question-trainer" search={practice}>
            <Target aria-hidden="true" /> Praticar questões
          </Link>
          <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" } as never}>
            <Scale aria-hidden="true" /> Consultar edital
          </Link>
        </nav>
      </header>

      {axis.id === "cultura" && <AcreIndigenousStudy />}
      {axis.id === "cultura" && <AcreResexMap />}
      {axis.id === "historia" && <AcreTimeline initial="history" />}
      {axis.id === "historia" && <AcreStrategicFacts groups={["questao", "imprensa"]} />}
      {axis.id === "politica" && <AcreStrategicFacts groups={["poder"]} />}
      {axis.id === "geografia" && <AcreTimeline initial="geography" />}
      <AcreVideoPanel axisId={axis.id} />
      {axis.id === "geografia" ? (
        <AcreGeographyStudy />
      ) : (
        <>
        <nav className="ak-jump" aria-label="Seções desta área">
          {ACRE_STUDY_CONTENT[axis.id]?.length ? <a href="#acre-fresh-title">Fatos e dados</a> : null}
          <a href="#acre-axis-content-title">Conteúdo programático</a>
        </nav>
        {ACRE_STUDY_CONTENT[axis.id]?.length ? (
          <section className="ak-fresh" aria-labelledby="acre-fresh-title">
            <header className="ak-fresh__head">
              <div>
                <span>Conteúdo para estudar</span>
                <h2 id="acre-fresh-title">Fatos e dados atualizados</h2>
                <p>Cada bloco traz a fonte e o ano de referência. Conferido em {fmtChecked(ACRE_CONTENT_CHECKED_ON)}.</p>
              </div>
            </header>
            <div className="ak-fresh__grid">
              {ACRE_STUDY_CONTENT[axis.id]!.map((card) => (
                <article className="ak-fresh__card" key={card.title}>
                  <header>
                    <h3>{card.title}</h3>
                    <span>{card.reference}</span>
                  </header>
                  <ul>{card.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  {card.caution && <p className="ak-fresh__caution">{card.caution}</p>}
                  <a href={card.source.url} target="_blank" rel="noopener noreferrer">
                    Fonte: {card.source.label} <ExternalLink aria-hidden="true" size={12} />
                  </a>
                  {card.alternatives?.length ? (
                    <details className="ak-fresh__alt">
                      <summary>Outras fontes ({card.alternatives.length})</summary>
                      <p>
                        {card.alternatives.map((alt) => (
                          <a key={alt.url} href={alt.url} target="_blank" rel="noopener noreferrer">
                            {alt.label} <ExternalLink aria-hidden="true" size={11} />
                          </a>
                        ))}
                      </p>
                    </details>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}
        <section className="ak-axis-detail__workspace" aria-labelledby="acre-axis-content-title">
          <header className="ak-axis-detail__section-head">
            <div>
              <span>Roteiro oficial de estudo</span>
              <h2 id="acre-axis-content-title">Conteúdo programático</h2>
              <p>Organizado a partir dos itens do Anexo III do edital, preservando o conteúdo previsto.</p>
            </div>
            <div className="ak-axis-detail__count" aria-label={`${groups.length} blocos e ${subtopicCount} tópicos`}>
              <strong>{subtopicCount}</strong>
              <span>{subtopicCount === 1 ? "tópico" : "tópicos"}</span>
            </div>
          </header>

          <div className="ak-axis-detail__groups">
            {groups.map((group, index) => (
              <article className="ak-axis-detail__group" key={group.title}>
                <header>
                  <span className="ak-axis-detail__index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.subtopics.length ? `${group.subtopics.length} pontos de estudo` : "Item do edital"}</p>
                  </div>
                  <BookOpen aria-hidden="true" size={18} />
                </header>
                {group.subtopics.length ? (
                  <ul>{group.subtopics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                ) : (
                  <p className="ak-axis-detail__single-topic">{group.title}</p>
                )}
              </article>
            ))}
          </div>

          <div className="ak-axis-detail__source-note">
            <BookOpen aria-hidden="true" size={16} />
            <p>Este roteiro organiza os assuntos do edital para facilitar a navegação. Use “Consultar edital” para conferir o texto integral e o cargo selecionado.</p>
            <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" } as never}>
              Abrir edital <ExternalLink aria-hidden="true" size={13} />
            </Link>
          </div>
        </section>
        </>
      )}
    </div>
  );
}

const fmtChecked = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

export function AcreRealityArea({
  axisId,
  onExit,
  onAxisChange,
}: {
  axisId?: string | undefined;
  onExit: () => void;
  onAxisChange: (axisId?: string) => void;
}) {
  const topics = React.useMemo(() => {
    for (const cargo of pcAcVerticalCargos)
      for (const block of cargo.blocks)
        for (const discipline of block.disciplines)
          if (discipline.id === "realidade-acre" && discipline.topics) return discipline.topics;
    return [] as string[];
  }, []);
  const groups = React.useMemo(() => pcAcVerticalTopicGroups({ id: "realidade-acre", topics }), [topics]);
  const selectedAxis = AXES.find((axis) => axis.id === axisId);

  if (selectedAxis) {
    const selectedGroups = groups.filter((group) => selectedAxis.groupTitles.some((title) => title === group.title));
    return (
      <AcreAxisDetail
        axis={selectedAxis}
        groups={selectedGroups}
        onBackToOverview={() => onAxisChange(undefined)}
      />
    );
  }

  const practice = { area: ACRE_DISCIPLINE, subject: ACRE_DISCIPLINE, go: "1" } as never;
  return <AcreOverview topics={topics} practice={practice} onExit={onExit} onAxisChange={onAxisChange} />;
}


/** Visão geral compacta: áreas à esquerda e, à direita, Radar, Atualidades e Vídeos em abas, na altura da janela. */
function AcreOverview({ topics, practice, onExit, onAxisChange }: { topics: string[]; practice: never; onExit: () => void; onAxisChange: (axisId?: string) => void }) {
  const [tab, setTab] = React.useState<"aulas" | "radar" | "atual" | "videos">("aulas");
  const { data: list, isLoading } = useStudyMaterialList(true);
  const lessons = React.useMemo(
    () => (list ?? []).filter((item) => libraryCollection(item) === "subjects" && sameDiscipline(libraryDiscipline(item), ACRE_DISCIPLINE)),
    [list],
  );
  const read = React.useMemo(() => readSlugs(), [list]);
  return (
    <div className="akx">
      <header className="akx-bar">
        <img src="/media/hero/landing-pcac.webp" alt="" aria-hidden="true" decoding="async" />
        <button type="button" onClick={onExit} className="akx-back"><ArrowLeft aria-hidden="true" size={14} /> Disciplinas</button>
        <div className="akx-title">
          <h1><Leaf aria-hidden="true" size={18} /> Realidade do Acre</h1>
          <p>História, geografia, economia, política e atualidades, pelos tópicos do edital PC-AC 2026.</p>
        </div>
        <nav className="akx-quick" aria-label="Acesso rápido">
          <Link to="/dashboard/material"><Leaf aria-hidden="true" /> Materiais de estudo</Link>
          <Link to="/dashboard/pc-acre-edital" search={{ cargo: "investigador" } as never}><Scale aria-hidden="true" /> Ver no edital</Link>
          <Link to="/dashboard/question-trainer" search={practice} className="akx-primary"><Target aria-hidden="true" /> Praticar questões</Link>
        </nav>
      </header>
      <div className="akx-body">
        <nav className="akx-areas" aria-label="Áreas da disciplina">
          <h2>Áreas de estudo</h2>
          <ul>
            {AXES.map((axis) => {
              const Icon = axis.icon;
              const n = topics.filter((topic) => axis.match.test(topic)).length;
              return (
                <li key={axis.id}>
                  <button type="button" onClick={() => onAxisChange(axis.id)} style={{ "--ak-tone": axis.tone } as React.CSSProperties} aria-label={`Abrir área: ${axis.title}`}>
                    <span className="akx-ico"><Icon aria-hidden="true" /></span>
                    <span className="akx-txt"><b>{axis.title}</b><small>{n ? `${n} ${n === 1 ? "tópico do edital" : "tópicos do edital"}` : "Conteúdo complementar"}</small></span>
                    <ChevronRight aria-hidden="true" size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <section className="akx-panel" aria-label="Revisão rápida">
          <div className="akx-tabs" role="tablist">
            <button type="button" role="tab" aria-selected={tab === "aulas"} onClick={() => setTab("aulas")}>Aulas <small>{lessons.length}</small></button>
            <button type="button" role="tab" aria-selected={tab === "radar"} onClick={() => setTab("radar")}>Radar de provas</button>
            <button type="button" role="tab" aria-selected={tab === "atual"} onClick={() => setTab("atual")}>Atualidades <small>{ACRE_CURRENT_AFFAIRS.length}</small></button>
            <button type="button" role="tab" aria-selected={tab === "videos"} onClick={() => setTab("videos")}>Vídeos</button>
          </div>
          <div className="akx-scroll" role="tabpanel">
            {tab === "aulas" && (
              <ol className="akx-lessons">
                {isLoading && <li className="akx-note">Carregando as aulas…</li>}
                {!isLoading && !lessons.length && <li className="akx-note">Nenhuma aula cadastrada para Realidade do Acre.</li>}
                {lessons.map((item, i) => (
                  <li key={item.slug} data-read={read.has(item.slug) || undefined}>
                    <Link to="/dashboard/library/$slug" params={{ slug: item.slug }}>
                      <b>{read.has(item.slug) ? "✓" : String(i + 1).padStart(2, "0")}</b>
                      <span><strong>{item.topic_label || item.title}</strong><small>{item.title}</small></span>
                      <ChevronRight aria-hidden="true" size={16} />
                    </Link>
                  </li>
                ))}
              </ol>
            )}
            {tab === "radar" && <AcreStrategicFacts />}
            {tab === "videos" && <AcreVideoPanel axisId="atualidades" title="Vídeos e atualidades do Acre" />}
            {tab === "atual" && (
              <section id="acre-atualidades" className="ak-fresh" aria-label="Atualidades do Acre">
                <p className="akx-note">Acontecimentos e dados recentes ligados aos temas do edital. Observe a data de referência. Conferido em {fmtChecked(ACRE_CONTENT_CHECKED_ON)}.</p>
                <ul className="ak-fresh__news">
                  {ACRE_CURRENT_AFFAIRS.map((item) => {
                    const axis = AXES.find((candidate) => candidate.id === item.axis);
                    return (
                      <li key={item.title} style={{ "--ak-tone": axis?.tone } as React.CSSProperties}>
                        <time>{item.date}</time>
                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.summary}</p>
                          <a href={item.source.url} target="_blank" rel="noopener noreferrer">{item.source.label} <ExternalLink aria-hidden="true" size={12} /></a>
                        </div>
                        {axis && <button type="button" onClick={() => onAxisChange(axis.id)} className="ak-fresh__axis">{axis.title}</button>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}


/** Abas extras da Realidade do Acre para o painel do Material didático (um só lugar para estudar a disciplina). */
export function AcreHubPanel({ tab, onAxis }: { tab: "areas" | "radar" | "atual" | "videos"; onAxis: (axisId: string) => void }) {
  const topics = React.useMemo(() => {
    for (const cargo of pcAcVerticalCargos)
      for (const block of cargo.blocks)
        for (const discipline of block.disciplines)
          if (discipline.id === "realidade-acre" && discipline.topics) return discipline.topics;
    return [] as string[];
  }, []);
  if (tab === "areas")
    return (
      <ul className="akx-hub-areas">
        {AXES.map((axis) => {
          const Icon = axis.icon;
          const n = topics.filter((topic) => axis.match.test(topic)).length;
          return (
            <li key={axis.id}>
              <button type="button" onClick={() => onAxis(axis.id)} style={{ "--ak-tone": axis.tone } as React.CSSProperties}>
                <span className="akx-ico"><Icon aria-hidden="true" /></span>
                <span className="akx-txt"><b>{axis.title}</b><small>{n ? `${n} ${n === 1 ? "tópico do edital" : "tópicos do edital"} · mapas, linha do tempo e fontes` : "Conteúdo complementar"}</small></span>
                <ChevronRight aria-hidden="true" size={16} />
              </button>
            </li>
          );
        })}
      </ul>
    );
  if (tab === "radar") return <div className="akx-hub-wrap"><AcreStrategicFacts /></div>;
  if (tab === "videos") return <div className="akx-hub-wrap"><AcreVideoPanel axisId="atualidades" title="Vídeos e atualidades do Acre" /></div>;
  return (
    <div className="akx-hub-wrap">
      <p className="akx-note">Acontecimentos e dados recentes ligados aos temas do edital. Observe a data de referência. Conferido em {fmtChecked(ACRE_CONTENT_CHECKED_ON)}.</p>
      <ul className="ak-fresh__news">
        {ACRE_CURRENT_AFFAIRS.map((item) => {
          const axis = AXES.find((candidate) => candidate.id === item.axis);
          return (
            <li key={item.title} style={{ "--ak-tone": axis?.tone } as React.CSSProperties}>
              <time>{item.date}</time>
              <div>
                <strong>{item.title}</strong>
                <p>{item.summary}</p>
                <a href={item.source.url} target="_blank" rel="noopener noreferrer">{item.source.label} <ExternalLink aria-hidden="true" size={12} /></a>
              </div>
              {axis && <button type="button" onClick={() => onAxis(axis.id)} className="ak-fresh__axis">{axis.title}</button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export const ACRE_NEWS_COUNT = ACRE_CURRENT_AFFAIRS.length;
