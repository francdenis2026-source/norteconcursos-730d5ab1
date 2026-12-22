import "@/styles/top-menu.css";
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
  DropdownMenuSeparator,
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
  const isCoachActive = isPlanningPage && pathname === "/dashboard/study-coach";
  const isScheduleActive = isPlanningPage && pathname === "/dashboard/cronograma";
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
                <DropdownMenuContent
                  align="start"
                  sideOffset={10}
                  className="student-top-navigation__menu"
                  data-tone="gold"
                >
                  <DropdownMenuLabel className="flex flex-col gap-1">
                    <span className="student-top-navigation__menu-title">Planejamento</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <AreaHint
                    side="right"
                    align="start"
                    description="Disponibilidade e distribuição da semana."
                  >
                    <DropdownMenuItem asChild data-current={isCoachActive}>
                      <NavButton
                        to="/dashboard/study-coach"
                        className="w-full text-left"
                        aria-current={isCoachActive ? "page" : undefined}
                      >
                        <Sparkles size={17} aria-hidden="true" />
                        <span>Meu plano</span>
                      </NavButton>
                    </DropdownMenuItem>
                  </AreaHint>
                  <AreaHint side="right" align="start" description="O edital dia a dia até a prova.">
                    <DropdownMenuItem asChild data-current={isScheduleActive}>
                      <NavButton
                        to="/dashboard/plano-estudo-pcac"
                        className="w-full text-left"
                        aria-current={isScheduleActive ? "page" : undefined}
                      >
                        <CalendarClock size={17} aria-hidden="true" />
                        <span>Plano de estudo</span>
                      </NavButton>
                    </DropdownMenuItem>
                  </AreaHint>
                </DropdownMenuContent>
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
                  <DropdownMenuContent
                    align="start"
                    sideOffset={10}
                    className="student-top-navigation__menu"
                    data-tone={candidate.tone}
                    data-cols={groupEntries.length >= 7 ? "2" : undefined}
                  >
                    <DropdownMenuLabel className="flex flex-col gap-1">
                      <span className="student-top-navigation__menu-title">{candidate.label}</span>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {candidate.groups.length > 1
                      ? candidate.groups.map((subGroup) => {
                          const subEntries = groupEntries.filter((item) => item.group === subGroup);
                          if (!subEntries.length) return null;
                          return (
                            <React.Fragment key={subGroup}>
                              <p className="student-top-navigation__menu-subhead">{subGroup}</p>
                              {subEntries.map((item) => (
                                <AreaHint
                                  key={navigationKey(item)}
                                  side="right"
                                  align="start"
                                  description={describe(item)}
                                >
                                  <DropdownMenuItem asChild>
                                    <NavButton
                                      to={item.href}
                                      search={item.search ?? {}}
                                      className="w-full text-left"
                                    >
                                      <item.icon size={17} aria-hidden="true" />
                                      <span>{item.label}</span>
                                    </NavButton>
                                  </DropdownMenuItem>
                                </AreaHint>
                              ))}
                            </React.Fragment>
                          );
                        })
                      : groupEntries.map((item) => (
                          <AreaHint
                            key={navigationKey(item)}
                            side="right"
                            align="start"
                            description={describe(item)}
                          >
                            <DropdownMenuItem asChild>
                              <NavButton
                                to={item.href}
                                search={item.search ?? {}}
                                className="w-full text-left"
                              >
                                <item.icon size={17} aria-hidden="true" />
                                <span>{item.label}</span>
                              </NavButton>
                            </DropdownMenuItem>
                          </AreaHint>
                        ))}
                  </DropdownMenuContent>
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
                  <DropdownMenuContent
                    align="start"
                    sideOffset={10}
                    className="student-top-navigation__menu"
                    data-tone={section?.tone}
                  >
                    <DropdownMenuLabel className="flex flex-col gap-1">
                      <span className="student-top-navigation__menu-title">{group}</span>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {groupEntries.map((item) => {
                      const selected = navigationKey(current!) === navigationKey(item);
                      return (
                        <AreaHint
                          key={navigationKey(item)}
                          side="right"
                          align="start"
                          description={describe(item)}
                        >
                          <DropdownMenuItem asChild data-current={selected}>
                            <NavButton
                              to={item.href}
                              search={item.search ?? {}}
                              className="w-full text-left"
                              aria-current={selected ? "page" : undefined}
                            >
                              <item.icon size={17} aria-hidden="true" />
                              <span>{item.label}</span>
                            </NavButton>
                          </DropdownMenuItem>
                        </AreaHint>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            })}
      </div>
    </nav>
  );
}
