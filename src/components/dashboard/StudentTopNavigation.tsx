import "@/styles/top-menu.css";
import "@/styles/area-kit.css";
import "@/styles/light-tones.css";
import { useNavigate } from "@tanstack/react-router";
import * as React from "react";
import { activeNavigation, navigationKey } from "@/lib/dashboardNavigation";
import {
  House,
  ChartNoAxesCombined,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  BookOpenText,
  SlidersHorizontal,
  Sparkles,
  CalendarClock,
  Lock,
  Target,
  BookOpen,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { NavigationItem } from "./DashboardNavigation";
import { useStudentObjective } from "@/hooks/useStudentObjective";
import { AreaHint } from "@/components/ui/area-hint";
import { navigationDetails } from "@/lib/navigationSearch";
import { hasActiveEdital } from "@/lib/cronogramaGuard";
import { useAuthStatus } from "@/hooks/useDashboard";
import {
  ACTIVE_STUDY_EDITION_EVENT,
  readActiveStudyEdition,
  type ActiveStudyEdition,
} from "@/lib/activeStudyEdition";
import "@/styles/active-study-edition.css";
import "@/styles/student-home-navigation-refinement.css";

const sections: {
  groups: string[];
  label: string;
  icon: LucideIcon;
  description: string;
  tone: string;
}[] = [
  {
    groups: ["Mapa IDECAN"],
    label: "Mapa IDECAN",
    icon: Target,
    description: "Mapa da prova, edital por cargo e estatísticas da banca.",
    tone: "gold",
  },
  {
    groups: ["Central de Estudos", "Material didático"],
    label: "Estudos",
    icon: BookOpenText,
    description: "Disciplinas, leis, videoaulas, estudo visual e ferramentas.",
    tone: "gold",
  },
  {
    groups: ["Questões", "Provas"],
    label: "Treinos",
    icon: ClipboardList,
    description: "Questões, simulados e provas.",
    tone: "gold",
  },
  {
    groups: ["Desempenho"],
    label: "Desempenho",
    icon: ChartNoAxesCombined,
    description: "Evolução, histórico, ranking e medalhas.",
    tone: "gold",
  },
  {
    groups: ["ENEM"],
    label: "ENEM",
    icon: GraduationCap,
    description: "Questões e simulados do ENEM.",
    tone: "gold",
  },
  {
    groups: ["Conta"],
    label: "Conta",
    icon: SlidersHorizontal,
    description: "Perfil, preferências e assinatura.",
    tone: "gold",
  },
];

/**
 * Navega sem um <a href>: o navegador não mostra o endereço no canto inferior ao apontar o menu.
 * Teclado e leitores de tela seguem funcionando (botão com nome acessível; Enter/Espaço ativam).
 */
const NavButton = React.forwardRef<
  HTMLButtonElement,
  { to: string; search?: Record<string, unknown> } & Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "type"
  >
>(function NavButton({ to, search, onClick, ...rest }, ref) {
  const navigate = useNavigate();
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) void navigate({ to, search: search ?? {} } as never);
      }}
    />
  );
});

const describe = (item: NavigationItem) => navigationDetails(item).description;

/** No menu, o texto de apoio cabe em uma linha; a descrição completa continua na busca. */
const MENU_TEXT: Record<string, string> = {
  "/dashboard/painel-investigador": "Disciplinas do cargo, aula e treino",
  "/dashboard/mapa-idecan": "O que mais cai e quanto vale",
  "/dashboard/pc-acre-edital": "Marque o que já estudou",
  "/dashboard/inteligencia-idecan": "Assuntos e pesos por banca",
  "/dashboard/cruzamento-provas-pc-2026": "Assuntos que se repetem",
  "/dashboard/material": "Aulas de todas as disciplinas",
  "/dashboard/library": "Leis artigo por artigo",
  "/dashboard/leis": "Ache a lei por número ou tema",
  "/dashboard/dicionario": "Termos técnicos explicados",
  "/dashboard/flashcards": "Peças do acervo e Laboratório",
  "/dashboard/media": "Aulas em vídeo e áudio",
  "/dashboard/ctb": "Multas, pontos e resoluções",
  "/dashboard/calculadora-penal": "Cálculo de pena e prazos",
  "/dashboard/disciplinas": "Matéria por matéria, com foco",
  "/dashboard/trilhas": "Aulas em sequência",
  "/dashboard/essays": "Temas, critérios e treino",
  "/dashboard/question-trainer": "Responda e aprenda na hora",
  "/dashboard/errors": "Reveja o que você errou",
  "/dashboard/notebooks": "Questões separadas por você",
  "/dashboard/bateria-idecan": "Lista de questões para imprimir",
  "/dashboard/question-codes": "Ache uma questão pelo código",
  "/dashboard/ai-solver": "Resolução passo a passo",
  "/dashboard/question-bank": "Provas oficiais para resolver",
  "/dashboard/mock-exams": "Tempo e ritmo de prova",
  "/dashboard/student-exams": "Provas que você já fez",
  "/dashboard/performance": "Resultados e evolução",
  "/dashboard/ranking": "Sua posição entre os alunos",
  "/dashboard/medals": "Conquistas por constância",
  "/dashboard/subscriptions": "Plano, uso e pagamento",
  "/dashboard/profile": "Seus dados e preferências",
  "/dashboard/study-coach": "Sua semana de estudo",
  "/dashboard/plano-estudo-pcac": "O edital dia a dia",
};
/** Material didático tem duas intenções: ler e usar. Separadas, cada coluna fica curta. */
const TO_READ = ["/dashboard/material", "/dashboard/library", "/dashboard/leis", "/dashboard/dicionario"];
const columnsOf = ([name, list]: [string, NavigationItem[]]): { name: string; tone: string; list: NavigationItem[] }[] =>
  name === "Material didático" && list.length > 5
    ? [
        { name: "Ler e consultar", tone: "read", list: list.filter((item) => TO_READ.includes(item.href)) },
        { name: "Ver e praticar", tone: "use", list: list.filter((item) => !TO_READ.includes(item.href)) },
      ]
    : [{ name, tone: { Questões: "use", Provas: "exam", "Central de Estudos": "study" }[name] ?? "main", list }];

/** Um menu: uma coluna por assunto, com linhas da mesma altura. */
function MenuPanel({ groups, currentKey }: { groups: [string, NavigationItem[]][]; currentKey?: string | undefined }) {
  const columns = groups.flatMap(columnsOf);
  return (
    <DropdownMenuContent align="start" sideOffset={6} collisionPadding={12} className="nc-menu" data-cols={columns.length}>
      {columns.map(({ name, tone, list }) => (
        <section key={name} aria-label={name} data-tone={tone}>
          {columns.length > 1 && <DropdownMenuLabel>{name}</DropdownMenuLabel>}
          {list.map((item) => {
            const selected = currentKey === navigationKey(item);
            return (
              <DropdownMenuItem key={navigationKey(item)} asChild data-current={selected || undefined}>
                <NavButton to={item.href} search={item.search ?? {}} aria-current={selected ? "page" : undefined}>
                  <i aria-hidden="true"><item.icon /></i>
                  <span>
                    <b>{item.label}</b>
                    <small>{MENU_TEXT[item.href] ?? describe(item)}</small>
                  </span>
                </NavButton>
              </DropdownMenuItem>
            );
          })}
        </section>
      ))}
    </DropdownMenuContent>
  );
}

export function StudentTopNavigation({
  items,
  pathname,
  search,
}: {
  items: NavigationItem[];
  pathname: string;
  search: Record<string, unknown>;
}) {
  const { user } = useAuthStatus();
  const [studyEdition, setStudyEdition] = React.useState<ActiveStudyEdition | null>(null);
  React.useEffect(() => {
    const sync = () => setStudyEdition(readActiveStudyEdition(user?.id));
    sync();
    window.addEventListener(ACTIVE_STUDY_EDITION_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ACTIVE_STUDY_EDITION_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [user?.id]);
  const current = activeNavigation(items, pathname, search);
  const isHome = pathname === "/dashboard" || pathname === "/dashboard/";
  const isPlanningPage =
    pathname === "/dashboard/study-coach" || pathname === "/dashboard/cronograma";
  const section = sections.find((candidate) => current && candidate.groups.includes(current.group));
  const activeEdital = hasActiveEdital(useStudentObjective(user?.id, isHome).data);
  // Na home, as categorias abrem os seus submenus. Dentro das páginas, apenas
  // os links do grupo atual permanecem visíveis, sem misturar outras áreas.
  const entries =
    !isHome && section
      ? items.filter(
          (item) =>
            section.groups.includes(item.group) &&
            item.href !== "/dashboard" &&
            // Dentro do material didático e do estudo visual, a redação fica fora da barra.
            !(current?.group === "Material didático" && item.href === "/dashboard/essays"),
        )
      : [];

  return (
    <nav
      className="student-top-navigation no-print"
      aria-label={isHome ? "Áreas da plataforma" : "Submenus da área atual"}
    >
      <NavButton
        to="/dashboard"
        className="student-top-navigation__brand"
        aria-label="Voltar à área principal do aluno"
      >
        <img
          className="student-top-navigation__brand-emblem"
          src="/media/brand/norte-mark.svg"
          width={64}
          height={64}
          alt=""
          aria-hidden="true"
          decoding="async"
        />
        <span className="student-top-navigation__brand-word">
          NORTE <strong>CONCURSOS</strong>
        </span>
      </NavButton>
      <div className="student-top-navigation__links" data-contextual={!isHome}>
        {studyEdition && (
          <AreaHint
            title="Edital ativo"
            description={
              studyEdition.contestName + " · " + studyEdition.roleName + ". Abrir o programa."
            }
          >
            <NavButton
              to="/dashboard/edital"
              search={{ edition: studyEdition.id }}
              className="student-top-navigation__active-edition"
              aria-label={
                "Edital ativo: " +
                studyEdition.contestName +
                ", " +
                studyEdition.roleName +
                ". Abrir programa."
              }
            >
              <span className="student-top-navigation__active-edition-dot" aria-hidden="true" />
              <span className="student-top-navigation__active-edition-copy">
                <span>Edital ativo</span>
                <strong>
                  {studyEdition.contestName} · {studyEdition.roleName}
                </strong>
              </span>
            </NavButton>
          </AreaHint>
        )}
        {!isHome && (
          <AreaHint title="Área principal" description="Painel com o resumo da preparação.">
            <NavButton
              to="/dashboard"
              className="student-top-navigation__trigger student-top-navigation__home"
              data-tone="gold"
              aria-label="Voltar à área principal"
            >
              <span className="student-top-navigation__icon-wrap" aria-hidden="true">
                <House size={18} />
              </span>
              <span className="student-top-navigation__label">Painel</span>
            </NavButton>
          </AreaHint>
        )}
        {isHome && (
          <>
            {activeEdital ? (
              <button
                type="button"
                className="student-top-navigation__trigger student-top-navigation__trigger--locked"
                data-tone="gold"
                disabled
                aria-label="Meu plano bloqueado enquanto há um edital ativo"
                title="O Meu plano fica bloqueado enquanto um edital ativo estiver em foco."
              >
                <span className="student-top-navigation__icon-wrap" aria-hidden="true">
                  <Lock size={16} />
                </span>
                <span className="student-top-navigation__label">Meu plano</span>
              </button>
            ) : (
              <DropdownMenu modal={false}>
                <AreaHint
                  title="Planejamento"
                  description="Seu plano personalizado e a agenda de estudo até a prova."
                >
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="student-top-navigation__trigger"
                      data-tone="gold"
                      data-active={isPlanningPage}
                      aria-current={isPlanningPage ? "page" : undefined}
                      aria-label="Planejamento"
                    >
                      <span className="student-top-navigation__icon-wrap" aria-hidden="true">
                        <BookOpen size={18} />
                      </span>
                      <span className="student-top-navigation__label">Planejamento</span>
                      <ChevronDown
                        size={14}
                        strokeWidth={2.2}
                        aria-hidden="true"
                        className="student-top-navigation__chevron"
                      />
                    </button>
                  </DropdownMenuTrigger>
                </AreaHint>
                <MenuPanel
                  groups={[["Planejamento", [
                    { group: "Planejamento", label: "Meu plano", icon: Sparkles, href: "/dashboard/study-coach" },
                    { group: "Planejamento", label: "Plano de estudo", icon: CalendarClock, href: "/dashboard/plano-estudo-pcac" },
                  ]]]}
                  currentKey={current ? navigationKey(current) : undefined}
                />
              </DropdownMenu>
            )}
          </>
        )}
        {isHome || (!section && !isPlanningPage)
          ? sections.map((candidate) => {
              const groupEntries = items.filter(
                (item) => candidate.groups.includes(item.group) && item.href !== "/dashboard",
              );
              if (!groupEntries.length) return null;
              const Icon = candidate.icon;
              return (
                <DropdownMenu key={candidate.label} modal={false}>
                  <AreaHint title={candidate.label} description={candidate.description}>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="student-top-navigation__trigger"
                        data-tone={candidate.tone}
                        aria-label={candidate.label}
                      >
                        <span className="student-top-navigation__icon-wrap" aria-hidden="true">
                          <Icon size={18} strokeWidth={2.15} absoluteStrokeWidth />
                        </span>
                        <span className="student-top-navigation__label">{candidate.label}</span>
                        <ChevronDown
                          size={14}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="student-top-navigation__chevron"
                        />
                      </button>
                    </DropdownMenuTrigger>
                  </AreaHint>
                  <MenuPanel
                    groups={candidate.groups.flatMap((name): [string, NavigationItem[]][] => {
                      const list = groupEntries.filter((item) => item.group === name);
                      return list.length ? [[name, list]] : [];
                    })}
                  />
                </DropdownMenu>
              );
            })
          : [...new Set(entries.map((item) => item.group))].map((group) => {
              const groupEntries = entries.filter((item) => item.group === group);
              // A single destination opens directly; it needs no menu around it.
              if (groupEntries.length === 1) {
                const item = groupEntries[0];
                if (!item) return null;
                const selected = navigationKey(current!) === navigationKey(item);
                return (
                  <AreaHint key={group} title={item.label} description={describe(item)}>
                    <NavButton
                      to={item.href}
                      search={item.search ?? {}}
                      className="student-top-navigation__trigger student-top-navigation__submenu"
                      data-tone={section?.tone}
                      data-active={selected}
                      aria-current={selected ? "page" : undefined}
                    >
                      <span className="student-top-navigation__icon-wrap" aria-hidden="true">
                        <item.icon size={17} strokeWidth={2.1} />
                      </span>
                      <span className="student-top-navigation__label">{item.label}</span>
                    </NavButton>
                  </AreaHint>
                );
              }
              const groupActive = groupEntries.some(
                (item) => navigationKey(current!) === navigationKey(item),
              );
              const GroupIcon = groupEntries[0]?.icon;
              if (!GroupIcon) return null;
              return (
                <DropdownMenu key={group} modal={false}>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="student-top-navigation__trigger student-top-navigation__submenu"
                        data-tone={section?.tone}
                        data-active={groupActive}
                        aria-label={group}
                      >
                        <span className="student-top-navigation__icon-wrap" aria-hidden="true">
                          <GroupIcon size={17} strokeWidth={2.1} />
                        </span>
                        <span className="student-top-navigation__label">{group}</span>
                        <ChevronDown
                          size={14}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="student-top-navigation__chevron"
                        />
                      </button>
                    </DropdownMenuTrigger>
                  <MenuPanel groups={[[group, groupEntries]]} currentKey={current ? navigationKey(current) : undefined} />
                </DropdownMenu>
              );
            })}
      </div>
    </nav>
  );
}
