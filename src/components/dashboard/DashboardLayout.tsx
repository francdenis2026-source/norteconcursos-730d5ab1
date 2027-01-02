import "@/styles/light-mode-fix.css";
import "@/styles/contrast-guard.css";
import "@/styles/student-areas-standard.css";
import "@/styles/dashboard-home-polish.css";
import "@/styles/evolution-compact.css";
import "@/styles/planner-flow.css";
import "@/styles/mobile-layout-balance.css";
// Folhas das telas do painel, na ordem que decide empates entre regras. Ficam aqui e não nos arquivos
// de rota: lá elas entram no pacote inicial e a homepage baixa o CSS do painel inteiro.
import "@/styles/student-topbar-pro.css";
import "@/styles/light-mode-pro.css";
import "@/styles/motion-fluid.css";
import "@/styles/student-home-lean.css";
import "@/styles/student-desk.css";
import "@/styles/student-home-premium.css";
import "@/styles/student-home-navigation-refinement.css";
import "@/styles/student-dashboard-premium.css";
import "@/styles/student-overview-card-refinement.css";
import "@/styles/student-dashboard-professional-refinement.css";
import "@/styles/student-home-astrix.css";
import "@/styles/student-home-compact.css";
import "@/styles/student-home-polish.css";
import "@/styles/student-home-charts-premium.css";
import "@/styles/nextvita-theme.css";
import "@/styles/student-home-reveal.css";
import "@/styles/student-hero-v3.css";
import "@/styles/student-hero-tech.css";
import "@/styles/student-image-clarity.css";
import "@/styles/student-dash-refine.css";
import "@/styles/student-home-tight.css";
import "@/styles/student-mobile-fix.css";
import "@/styles/student-home-v3.css";
import "@/styles/rhythm-insights.css";
import "@/styles/mobile-polish.css";
import "@/styles/student-hero-editorial.css";
import "@/styles/student-home-mobile-compact.css";
import "@/styles/evolution-panels.css";
import "@/styles/student-desktop-workspace.css";
import "@/styles/admin-students-professional.css";
import "@/styles/bateria-idecan-page.css";
import "@/styles/student-internal-workspace-system.css";
import "@/styles/student-planning-workspaces.css";
import "@/styles/student-study-areas-refinement.css";
import "@/styles/material-panel.css";
import "@/styles/study-area-compact.css";
import "@/styles/discipline-experience.css";
import "@/styles/material-reader-full.css";
import "@/styles/study-enem-fit.css";
import "@/styles/question-workspace.css";
import "@/styles/errors-refinement.css";
import "@/styles/question-practice-workspaces.css";
import "@/styles/exam-performance-workspaces.css";
import "@/styles/student-library-media-workspaces.css";
import "@/styles/learning-workspace-refinement.css";
import "@/styles/material-hub-tones.css";
import "@/styles/material-blocks.css";
import "@/styles/material-hub-v4.css";
import "@/styles/student-area-kit.css";
import "@/styles/material-hub-v2.css";
import "@/styles/material-hub-pro.css";
import "@/styles/material-hub-compact.css";
import "@/styles/material-hub-final.css";
import "@/styles/material-hub-v3.css";
import "@/styles/media-professional-refinement.css";
import "@/styles/simulator-polish.css";
import "@/styles/mock-exams-refinement.css";
import "@/styles/contest-objectives-showcase.css";
import "@/styles/pcac-edital-pro.css";
import "@/styles/pcac-edital.css";
import "@/styles/pcac-edital-photo.css";
import "@/styles/pcac-edital-v2.css";
import "@/styles/pcac-edital-compact.css";
import "@/styles/performance-refinement.css";
import "@/styles/performance-professional-refinement.css";
import "@/styles/student-workspace-unified.css";
import "@/styles/performance-redesign.css";
import "@/styles/question-bank-refinement.css";
import "@/styles/student-assessment-workspaces.css";
import "@/styles/question-codes-page.css";
import "@/styles/trainer-success-feedback.css";
import "@/styles/question-trainer-experience.css";
import "@/styles/question-filter-contrast.css";
import "@/styles/question-trainer-professional-refinement.css";
import "@/styles/question-trainer-wide.css";
import "@/styles/question-trainer-viewport.css";
import "@/styles/trainer-mobile-refine.css";
import "@/styles/trainer-paused.css";
import "@/styles/trainer-exam-focus.css";
import "@/styles/trainer-setup-compact.css";
import "@/styles/trainer-no-topbar.css";
import "@/styles/trainer-question-v2.css";
import "@/styles/student-professional-final.css";
import "@/styles/trainer-setup-pro.css";
import "@/styles/trainer-focus-v3.css";
import "@/styles/trainer-focus-v4.css";
import "@/styles/material-panel-v6.css";
import "@/styles/palette-final.css";
import "@/styles/topbar-pro.css";
import "@/styles/material-reader-v6.css";
import "@/styles/student-dashboard-v2.css";
import "@/styles/ranking-professional-refinement.css";
import "@/styles/ranking-arena.css";
import "@/styles/ranking-arena-v2.css";
import "@/styles/ranking-compact.css";
import "@/styles/resumos-visuais-page.css";
import "@/styles/student-exams-refinement.css";
import "@/styles/study-coach-refinement.css";
import "@/styles/material-pdf-page.css";
import "@/styles/edital-reader-lean.css";
import "@/styles/edital-pdf-refinement.css";
import "@/styles/edital-compact.css";
import "@/styles/edital-study.css";
import "@/styles/edital-pro.css";
import "@/styles/legal-course-compact.css";
import "@/styles/legal-course-professional-refinement.css";
import "@/styles/library-focus-tabs.css";
import "@/styles/library-layout.css";
import "@/styles/library-discipline-fit.css";
import "@/styles/library-laws-refinement.css";
import "@/styles/study-reader-polish.css";
import "@/styles/material-reader-v3.css";
import "@/styles/material-reader-v4.css";
import "@/styles/edital-topico.css";
import "@/styles/material-callouts.css";
import "@/styles/material-reader-v5.css";
import "@/styles/admin-lean.css";
import { STUDENT_GROUP_TONES as GROUP_HUE } from "@/lib/studentPalette";
import "@/styles/student-control-colors.css";
import "@/styles/study-experience.css";
import { studentGroupLabel } from "@/lib/studentNavigation";
import { QuestionHeaderProgress } from "./QuestionHeaderProgress";
import { useTopbarGlass } from "@/hooks/useTopbarGlass";
import { useQuestionCatalogRealtime } from "@/hooks/useQuestionCatalogRealtime";
import "@/styles/dashboard-glass.css";
import "@/styles/dashboard-light.css";
import "@/styles/student-canvas.css";
import "@/styles/dashboard-artwork.css";
import "@/styles/student-navigation.css";
import "@/styles/student-design-system.css";
import "@/styles/student-bottom-nav.css";
import "@/styles/student-light-mobile.css";
import "@/styles/workspace-banners.css";
import "@/styles/workspace-topbar.css";
import "@/styles/topbar-v3.css";
import "@/styles/nextvita-areas.css";
import "@/styles/workspace-fullscreen.css";
import "@/styles/tv-mode.css";
import "@/styles/student-mobile-menu.css";
import { useWorkspaceFullscreen } from "@/hooks/useWorkspaceFullscreen";
import { createAchievementMonitor } from "@/lib/achievementMonitor";
import { activeNavigation } from "@/lib/dashboardNavigation";
import React from "react";
import { useMobileAppShell } from "@/hooks/useMobileAppShell";
import { useHoldToConfirm } from "@/hooks/useHoldToConfirm";
import { PlatformBack } from "./PlatformBack";
import { ReadingSizeControl } from "@/components/accessibility/ReadingSizeControl";
import { PanelTextScale } from "./PanelTextScale";
import { TvButton, TvRemote } from "@/components/tv/TvRemote";
import { useTvMode } from "@/lib/tvMode";
import { useWakeLock } from "@/hooks/useWakeLock";
import { openTv } from "@/lib/tvLink";
import { showsReadingControl } from "@/lib/readingScale";
import { Link, useLocation, useNavigate, useRouter } from "@tanstack/react-router";
import { StudentTopNavigation } from "./StudentTopNavigation";
import "@/styles/student-top-navigation.css";
import "@/styles/student-top-navigation-astrix.css";
import "@/styles/student-workspace-refresh.css";
import "@/styles/workspace-width.css";
import "@/styles/student-saas-dashboard.css";
import "@/styles/student-home-premium.css";
import "@/styles/student-edital-premium.css";
import "@/styles/student-shell-premium.css";
import "@/styles/student-viewport-efficiency.css";
import "@/styles/student-pro.css";
import "@/styles/student-astryx-interactions.css";
import "@/styles/student-areas-polish.css";
import "@/styles/student-windows-polish.css";
import "@/styles/student-home-layout.css";
import "@/styles/student-calm.css";
import "@/styles/mobile-fit.css";
import "@/styles/student-topbar-redesign.css";
import "@/styles/student-hero-mobile.css";
import "@/styles/bottom-nav-contrast.css";
import "@/styles/student-home-mobile-final.css";
import "@/styles/student-home-app-mobile.css";
import "@/styles/student-home-web-fixes.css";
import "@/styles/mobile-theme-parity.css";
import "@/styles/student-light-final.css";
import "@/styles/topbar-v4.css";
import "@/styles/student-home-rowfit.css";
import "@/styles/student-home-tiles-rhythm.css";
import "@/styles/rhythm-v2.css";
import "@/styles/dashboard-v5.css";
import "@/styles/contest-bar-solid.css";
import "@/styles/rhythm-heat-pro.css";
import "@/styles/mobile-v6-fix.css";
import "@/styles/study-mobile-compact.css";
import "@/styles/student-professional-final.css";
import "@/styles/student-header-footer-polish.css";import "@/styles/student-mobile-app.css";
import "@/styles/light-contrast-study.css";
import "@/styles/student-topbar-mobile-v7.css";
import "@/styles/student-home-desktop-pro.css";
import "@/styles/topbar-spacing.css";
import "@/styles/student-hero-mobile-fix.css";
import "@/styles/mobile-pro-v8.css";
import "@/styles/tablet-fit.css";
import "@/styles/material-panel-v7.css";
import "@/styles/material-top-v2.css";
import "@/styles/light-hero-v2.css";
import "@/styles/library-focus-compact.css";
import "@/styles/icon-legibility.css";
import "@/styles/trainer-focus-v5.css";
import "@/styles/trainer-signature-interactions.css";
import "@/styles/trainer-focus-v6.css";
import "@/styles/student-light-accessibility.css";
import "@/styles/material-reading-final.css";
import "@/styles/indicators-note-compact.css";
import "@/styles/planner-topbar-guard.css";
import "@/styles/planner-compact-cfg.css";
import "@/styles/evolution-studio.css";
import "@/styles/resources-compact.css";
import "@/styles/trainer-studio.css";
import "@/styles/topic-theory-studio.css";
import "@/styles/topic-audio-toolbar.css";
import "@/styles/material-quiz-studio.css";
import "@/styles/visual-quick-access.css";
import "@/styles/student-topbar-tablet-overflow-fix.css";
import "@/styles/mobile-bars-dec22.css";
import {
  DashboardNavigation,
  navigationActive as isActive,
  type NavigationItem,
} from "./DashboardNavigation";
import { AI_ENABLED } from "@/lib/launch.config";
import { SUBSCRIPTION_PLANS } from "@/lib/subscriptions.config";
import {
  getActiveTheme,
  subscribeThemeChange,
  toggleTheme as toggleStoredTheme,
} from "@/lib/theme";
import {
  BookMarked,
  BookOpen,
  BookOpenCheck,
  CalendarClock,
  BrainCircuit,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  GraduationCap,
  ClipboardList,
  Clock,
  FileStack,
  Flag,
  Flame,
  History,
  FlaskConical,
  Layers,
  Library,
  LayoutDashboard,
  LogOut,
  MapPin,
  Maximize,
  Minimize,
  Menu,
  Moon,
  NotebookPen,
  FileText,
  Calculator,
  Image as ImageIcon,
  Hash,
  BarChart3,
  Landmark,
  PenLine,
  PlayCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Tv as TvIcon,
  MonitorPlay,
  Target,
  Timer,
  Trophy,
  User,
  Wallet,
  Medal,
  Radar,
  Gavel,
  Scale,
  BookA,
  Car,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { useAuthStatus } from "@/hooks/useDashboard";
import { startStudyStateSync } from "@/lib/studyStateSync";
import { hydrateStudyProgressFromAccount } from "@/lib/studyProgress";
import { StudySyncStatus } from "@/components/dashboard/StudySyncStatus";
import { supabase } from "@/integrations/supabase/client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Hint } from "@/components/ui/hint";
import { flushStudyClock, getStudyToday, stopStudyClock } from "@/lib/studyClock";
import { StudyActivityTracker } from "@/components/dashboard/StudyActivityTracker";
import { VideoActivityTracker } from "@/components/dashboard/VideoActivityTracker";
import { ActivityTracker } from "@/components/dashboard/ActivityTracker";
import { FocusReturnBar } from "@/components/dashboard/FocusReturnBar";
import { MockService } from "@/services/mockService";
import type { Achievement, UserStreak } from "@/types";
import { NorteBrand } from "@/components/brand/NorteBrand";
import { fastSignOut } from "@/lib/fastSignOut";
import { flushStudyAnswers, pendingStudyCount } from "@/lib/pcAcStudyBridge";

/* Passo 3 (performance do shell): componentes pesados fora do bundle inicial.
   - FloatingScheduleWidget: monta sempre, mas em chunk próprio (Suspense null).
   - NavigationCommand / FarewellDialog: só são baixados na primeira abertura
     (latch paletteMounted/farewellMounted) e depois ficam montados, para
     preservar animação de fechamento e restauração de foco do Dialog.
   - RenewPlanDialog: só é baixado/montado se houver plano expirado.
   Exports são nomeados, por isso o mapeamento para `default`. */
const FloatingScheduleWidget = React.lazy(() =>
  import("./FloatingScheduleWidget").then((m) => ({ default: m.FloatingScheduleWidget })),
);
const NavigationCommand = React.lazy(() =>
  import("./NavigationCommand").then((m) => ({ default: m.NavigationCommand })),
);
const FarewellDialog = React.lazy(() =>
  import("@/components/dashboard/FarewellDialog").then((m) => ({ default: m.FarewellDialog })),
);
const RenewPlanDialog = React.lazy(() =>
  import("@/components/dashboard/RenewPlanDialog").then((m) => ({ default: m.RenewPlanDialog })),
);

type MenuItem = NavigationItem;

type Hue = "gold" | "sky" | "violet" | "emerald" | "rose" | "orange" | "teal" | "indigo" | "slate";
const MOBILE_HUE: Record<string, Hue> = {
  "/dashboard": "gold",
  "/dashboard/question-trainer": "gold",
  "/dashboard/mock-exams": "gold",
  "/dashboard/performance": "gold",
  "/dashboard/profile": "gold",
  "/dashboard/study-coach": "gold",
  "/dashboard/cronograma": "gold",
  "/dashboard/study-room": "gold",
  "/dashboard/material": "gold",
  "/dashboard/admin-students": "gold",
  "/dashboard/admin-finance": "gold",
  "/dashboard/admin-metrics": "gold",
  "/dashboard/admin": "gold",
};

const MENU: MenuItem[] = [
  {
    group: "Administração",
    label: "Central de controle",
    icon: Radar,
    href: "/dashboard/admin-metrics",
    adminOnly: true,
    primary: true,
  },
  {
    group: "Administração",
    label: "Alunos, planos e IA",
    icon: User,
    href: "/dashboard/admin-students",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Atendimento",
    icon: FileStack,
    href: "/dashboard/admin-support",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Financeiro",
    icon: Wallet,
    href: "/dashboard/admin-finance",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Conteúdo da plataforma",
    icon: Settings,
    href: "/dashboard/admin",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Concursos — curadoria",
    icon: Search,
    href: "/dashboard/admin-contests",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Questões de bancas",
    icon: BookMarked,
    href: "/dashboard/admin-questions",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Questões reportadas",
    icon: Flag,
    href: "/dashboard/admin-question-reports",
    adminOnly: true,
  },
  {
    group: "Administração",
    label: "Central de mídia",
    icon: PlayCircle,
    href: "/dashboard/admin-media",
    adminOnly: true,
  },
  { group: "Minha Preparação", label: "Meu concurso", icon: Target, href: "/dashboard/my-contest" },
  { group: "Minha Preparação", label: "Estudar pelo edital", icon: ClipboardList, href: "/dashboard/edital" },
  { group: "Minha Preparação", label: "Concursos e editais", icon: FileText, href: "/dashboard/questions" },
  { group: "Planejamento", label: "Meu painel", icon: Radar, href: "/dashboard", primary: true },
  { group: "Planejamento", label: "Meu plano", icon: Sparkles, href: "/dashboard/study-coach" },
  { group: "Planejamento", label: "Agenda de estudos", icon: CalendarClock, href: "/dashboard/cronograma" },
  {
    group: "Planejamento",
    label: "Plano de estudo",
    icon: CalendarClock,
    href: "/dashboard/plano-estudo-pcac",
  },
  {
    group: "Mapa IDECAN",
    label: "Painel do Investigador",
    icon: Target,
    href: "/dashboard/painel-investigador",
    primary: true,
  },
  {
    group: "Mapa IDECAN",
    label: "Prova e banca",
    icon: Target,
    href: "/dashboard/mapa-idecan",
    primary: true,
  },
  { group: "Mapa IDECAN", label: "Edital e checklist PC-AC", icon: ClipboardList, href: "/dashboard/pc-acre-edital" },
  { group: "Mapa IDECAN", label: "O que a banca cobra", icon: BrainCircuit, href: "/dashboard/inteligencia-idecan" },
  { group: "Mapa IDECAN", label: "Provas de PC de 2026", icon: Layers, href: "/dashboard/cruzamento-provas-pc-2026" },
  {
    group: "Material didático",
    label: "Material didático",
    icon: Library,
    href: "/dashboard/material",
    primary: true,
  },
  { group: "Material didático", label: "Estudo visual", icon: ImageIcon, href: "/dashboard/flashcards" },
  {
    group: "Material didático",
    label: "Legislação e súmulas",
    icon: Scale,
    href: "/dashboard/library",
    search: { collection: "laws" },
  },
  {
    group: "Material didático",
    label: "Leis especiais",
    icon: Gavel,
    href: "/dashboard/leis",
  },
  {
    group: "Material didático",
    label: "Painel do CTB",
    icon: Car,
    href: "/dashboard/ctb",
  },
  {
    group: "Material didático",
    label: "Calculadora penal",
    icon: Calculator,
    href: "/dashboard/calculadora-penal",
  },
  {
    group: "Material didático",
    label: "Dicionário de estudo",
    icon: BookA,
    href: "/dashboard/dicionario",
  },
  {
    group: "Material didático",
    label: "Videoaulas e podcasts",
    icon: PlayCircle,
    href: "/dashboard/media",
  },
  { group: "Central de Estudos", label: "Disciplinas e sessão de foco", icon: BookOpenCheck, href: "/dashboard/disciplinas" },
  { group: "Central de Estudos", label: "Roteiros de estudo", icon: Layers, href: "/dashboard/trilhas" },
  {
    group: "Central de Estudos",
    label: "Redação para concursos",
    icon: PenLine,
    href: "/dashboard/essays",
    primary: true,
  },
  {
    group: "Questões",
    label: "Treinador de questões",
    icon: BrainCircuit,
    href: "/dashboard/question-trainer",
    primary: true,
  },
  { group: "Questões", label: "Caderno de erros e guardadas", icon: NotebookPen, href: "/dashboard/errors" },
  { group: "Questões", label: "Minhas coleções", icon: NotebookPen, href: "/dashboard/notebooks" },
  { group: "Questões", label: "Bateria IDECAN (PDF)", icon: FileText, href: "/dashboard/bateria-idecan" },
  { group: "Questões", label: "Códigos das questões", icon: Hash, href: "/dashboard/question-codes" },
  ...(AI_ENABLED
    ? [{ group: "Questões", label: "Resolver com IA", icon: Sparkles, href: "/dashboard/ai-solver" }]
    : []),
  {
    group: "Provas",
    label: "Provas da Polícia Civil",
    icon: FileText,
    href: "/dashboard/question-bank",
    search: { area: "policia-civil" },
    primary: true,
  },
  {
    group: "Provas",
    label: "Simulados",
    icon: Trophy,
    href: "/dashboard/mock-exams",
    primary: true,
  },
  { group: "Provas", label: "Histórico de provas realizadas", icon: History, href: "/dashboard/student-exams" },
  {
    group: "Desempenho",
    label: "Desempenho",
    icon: Layers,
    href: "/dashboard/performance",
  },
  { group: "Desempenho", label: "Ranking", icon: Trophy, href: "/dashboard/ranking" },
  { group: "Desempenho", label: "Medalhas", icon: Medal, href: "/dashboard/medals" },
  { group: "Conta", label: "Plano e assinatura", icon: Sparkles, href: "/dashboard/subscriptions" },
  { group: "Conta", label: "Perfil", icon: User, href: "/dashboard/profile" },
  { group: "ENEM", label: "ENEM", icon: GraduationCap, href: "/dashboard/enem", primary: true },
];

const ADMIN_MOBILE_NAV: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Controle", href: "/dashboard/admin-metrics", icon: Radar },
  { label: "Alunos", href: "/dashboard/admin-students", icon: User },
  { label: "Financeiro", href: "/dashboard/admin-finance", icon: Wallet },
  { label: "Conteúdo", href: "/dashboard/admin", icon: Settings },
  { label: "Perfil", href: "/dashboard/profile", icon: User },
];

const MOBILE_NAV: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Painel", href: "/dashboard", icon: LayoutDashboard },
  { label: "Treinar", href: "/dashboard/question-trainer", icon: BrainCircuit },
  { label: "Estudos", href: "/dashboard/material", icon: BookOpenCheck },
  { label: "Plano", href: "/dashboard/plano-estudo-pcac", icon: CalendarClock },
];

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

// O tema muda só a classe do <html>. O estado do ícone vive em componentes pequenos para que a
// troca não re-renderize o painel inteiro (isso fazia a troca demorar e animar fora de hora).
function useIsDarkTheme() {
  const [dark, setDark] = React.useState(true);
  React.useEffect(() => {
    const sync = () => setDark(getActiveTheme() === "dark");
    sync();
    return subscribeThemeChange(sync);
  }, []);
  return dark;
}

const ThemeMenuLabel = React.memo(function ThemeMenuLabel() {
  const dark = useIsDarkTheme();
  return (
    <>
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {dark ? "Tema claro" : "Tema escuro"}
    </>
  );
});

const ThemeSwitchButton = React.memo(function ThemeSwitchButton({
  variant,
}: {
  variant: "top" | "focus";
}) {
  const dark = useIsDarkTheme();
  const label = dark ? "Ativar tema claro" : "Ativar tema escuro";
  const icon = dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />;
  if (variant === "top") {
    return (
      <button
        type="button"
        className="app-top-btn app-theme-toggle"
        onClick={() => toggleStoredTheme()}
        aria-label={label}
      >
        {icon}
      </button>
    );
  }
  return (
    <Hint content={label}>
      <button type="button" onClick={() => toggleStoredTheme()} aria-label={label}>
        {icon}
      </button>
    </Hint>
  );
});

function initials(name?: string) {
  if (!name) return "NC";
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")
  ).toUpperCase();
}

interface DashboardLayoutProps {
  children: React.ReactNode;
}

/* Variantes da identidade visual; demais áreas de concursos usam azul. ENEM e administração têm identidade própria.
   "blue" = imagem azul-marinho; "gold" = imagem preto e dourado (planos e premiação). */
const BRAND_BG_ROUTES: Record<string, "blue" | "gold"> = {
  "/dashboard": "blue",
  "/dashboard/my-contest": "blue",
  "/dashboard/careers": "blue",
  "/dashboard/cronograma": "blue",
  "/dashboard/trilhas": "blue",
  "/dashboard/study-room": "blue",
  "/dashboard/timer": "blue",
  "/dashboard/profile": "blue",
  "/dashboard/performance": "blue",
  "/dashboard/subscriptions": "gold",
  "/dashboard/medals": "gold",
  "/dashboard/ranking": "gold",
};

export function DashboardLayout({ children }: DashboardLayoutProps) {
  useMobileAppShell();
  // No computador (≥1101 px) a faixa fixa já assina a página; a assinatura do fim da página só aparece em telas menores.
  const [wideScreen, setWideScreen] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1101px)");
    const sync = () => setWideScreen(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  // Pré-carrega as áreas da barra inferior assim que o painel fica ocioso: o toque abre na hora (no celular não há "passar o mouse").
  const navRouter = useRouter();
  React.useEffect(() => {
    // Só onde existe a barra inferior (celular e tablet) e sem economia de dados ou rede lenta; no computador o "passar o mouse" já basta.
    const link = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(min-width: 1101px)").matches || link?.saveData || /(^|-)2g$/.test(link?.effectiveType ?? "")) return;
    const run = () => {
      for (const item of MOBILE_NAV) void navRouter.preloadRoute({ to: item.href as never }).catch(() => undefined);
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(run, { timeout: 2500 }) : window.setTimeout(run, 1200);
    return () => { if (!w.requestIdleCallback) window.clearTimeout(id); };
  }, [navRouter]);
  const topbar = useTopbarGlass();
  // Em qualquer aparelho: se a barra do topo cobrir o começo da página, empurra o conteúdo na medida exata.
  React.useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".app-topbar");
    const box = document.getElementById("dashboard-content");
    if (!bar || !box) return;
    const fit = () => {
      // Altura real da barra (inclui a área do relógio do iPhone): o conteúdo começa sempre abaixo dela.
      document.documentElement.style.setProperty("--app-topbar-real", `${Math.ceil(bar.getBoundingClientRect().bottom)}px`);
      const first = box.querySelector<HTMLElement>(".app-content__inner > :first-child");
      const cur = parseFloat(box.style.getPropertyValue("--topbar-overlap")) || 0;
      const barBottom = bar.getBoundingClientRect().bottom;
      const top = Math.max(box.getBoundingClientRect().top, first && box.scrollTop <= 1 ? first.getBoundingClientRect().top : 0);
      // Nunca empurra mais que a altura da própria barra (evita faixa vazia no topo no iPhone).
      const over = Math.min(Math.ceil(bar.offsetHeight), Math.max(0, Math.ceil(barBottom - (top - cur))));
      if (over !== cur) box.style.setProperty("--topbar-overlap", `${over}px`);
    };
    fit();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    ro?.observe(bar);
    ro?.observe(box);
    window.addEventListener("resize", fit);
    const t = window.setTimeout(fit, 400);
    return () => {
      window.clearTimeout(t);
      ro?.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStatus();
  React.useEffect(() => (user?.id && user.id !== "demo-user" ? startStudyStateSync(user.id) : undefined), [user?.id]);
  // Traz da conta, uma vez por sessão, o "já estudei a teoria" marcado em outro aparelho
  // (nunca sobrescreve o que já foi decidido neste navegador — ver mergeAccountProgress).
  React.useEffect(() => {
    if (user?.id && user.id !== "demo-user") void hydrateStudyProgressFromAccount(user.id);
  }, [user?.id]);
  // Mantém em sincronia, em tempo real, todas as contagens de questões (Treinador, Acervo,
  // painel administrativo): qualquer tela do dashboard reflete na hora uma questão cadastrada,
  // editada ou removida, sem depender do cache de cada tela expirar por conta própria.
  useQuestionCatalogRealtime(!!user && user.id !== "demo-user");
  // Study documents and workspace code load on navigation, never through a background sweep.
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const fullscreen = useWorkspaceFullscreen();
  const tvMode = useTvMode();
  const tvWakeLock = useWakeLock();
  // Centralizado aqui (não na própria tela do Modo TV) pra não soltar a tela sempre acesa quando
  // o aluno navega pro Treinador ou pra Videoteca a partir do Modo TV.
  React.useEffect(() => {
    if (tvMode.active) void tvWakeLock.request();
    else tvWakeLock.release();
  }, [tvMode.active, tvWakeLock.request, tvWakeLock.release]);
  const isQuestionTrainerArea =
    location.pathname.replace(/[/]+$/, "") === "/dashboard/question-trainer";

  // O Treinador precisa manter a navegação principal disponível na tela de configuração.
  // Se a sessão anterior deixou o modo imersivo ativo, restaura o shell ao entrar nessa área.
  // Só ao ENTRAR na área: se rodasse a cada mudança de `active`, desfaria o clique em "Tela cheia"
  // do próprio treinador (o modo foco ligava e era desligado na hora).
  const exitFocusRef = React.useRef(fullscreen.exit);
  exitFocusRef.current = fullscreen.exit;
  React.useEffect(() => {
    if (isQuestionTrainerArea) exitFocusRef.current();
  }, [isQuestionTrainerArea]);

  // Respostas da área de estudo guardadas neste aparelho (sem rede, app fechado na hora) seguem para o banco em qualquer tela,
  // não só quando a área de estudo está aberta; assim aparecem nos outros aparelhos e no desempenho.
  React.useEffect(() => {
    const send = () => {
      if (pendingStudyCount() > 0) void flushStudyAnswers();
    };
    send();
    const id = window.setInterval(send, 30_000);
    window.addEventListener("online", send);
    document.addEventListener("visibilitychange", send);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("online", send);
      document.removeEventListener("visibilitychange", send);
    };
  }, []);

  const compactSidebar = !isQuestionTrainerArea && (isCollapsed || fullscreen.active);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [paletteMounted, setPaletteMounted] = React.useState(false);
  React.useEffect(() => {
    if (paletteOpen) setPaletteMounted(true);
  }, [paletteOpen]);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  // O contexto vale só para a página que o anunciou; sem isso o nome da lei lida
  // continuava no topo depois de abrir outra área (ex.: Ranking).
  const [announcedContext, setStudyContext] = React.useState<{
    discipline: string;
    topic: string;
    path: string;
  } | null>(null);
  const studyContext = announcedContext?.path === location.pathname ? announcedContext : null;
  React.useEffect(() => {
    const onContext = (event: Event) => {
      const detail = (event as CustomEvent<{ discipline?: string; topic?: string }>).detail;
      if (detail?.discipline)
        setStudyContext({
          discipline: detail.discipline,
          topic: detail.topic ?? "",
          path: window.location.pathname,
        });
    };
    window.addEventListener("norte:study-context", onContext);
    return () => window.removeEventListener("norte:study-context", onContext);
  }, []);
  const [streak, setStreak] = React.useState<UserStreak | null>(null);
  const [achievements, setAchievements] = React.useState<Achievement[]>([]);
  const [avatarUrl, setAvatarUrl] = React.useState<string | null>(null);
  React.useEffect(() => setAvatarUrl(user?.avatar_url ?? null), [user?.avatar_url]);
  React.useEffect(() => {
    const on = (e: Event) => setAvatarUrl((e as CustomEvent<string | null>).detail);
    window.addEventListener("norte:avatar-changed", on);
    return () => window.removeEventListener("norte:avatar-changed", on);
  }, []);

  const isAdmin = user?.role === "admin";
  const brandPath = location.pathname.replace(/\/+$/, "") || "/";
  const isStudyReading =
    !isAdmin &&
    (location.pathname.startsWith("/dashboard/library/") ||
      location.pathname.startsWith("/dashboard/legal-course/") ||
      location.pathname.startsWith("/dashboard/trilhas"));
  const brandBg =
    isAdmin || brandPath === "/dashboard/enem" || brandPath.startsWith("/dashboard/enem/")
      ? undefined
      : (BRAND_BG_ROUTES[brandPath] ?? "blue");
  // Administrador vê só a administração (e o próprio perfil); aluno vê só a área de estudo.
  const items = React.useMemo(
    () =>
      isAdmin
        ? [
            ...MENU.filter((item) => item.adminOnly),
            ...MENU.filter((item) => item.href === "/dashboard/profile"),
          ]
        : MENU.filter((item) => !item.adminOnly && !item.soon),
    [isAdmin],
  );

  React.useEffect(() => {
    if (!isAdmin) return;
    const path = normalize(location.pathname);
    if (path.startsWith("/dashboard/admin") || path === "/dashboard/profile") return;
    navigate({ to: "/dashboard/admin-metrics", replace: true });
  }, [isAdmin, location.pathname, navigate]);
  const activeItem = activeNavigation(items, location.pathname, location.search);
  const current =
    location.pathname === "/dashboard/study-tools" &&
    location.search["context"] === "enem" &&
    activeItem?.group === "ENEM"
      ? { ...activeItem, label: "Sessão de foco ENEM" }
      : activeItem;

  React.useEffect(() => {
    try {
      setIsCollapsed(localStorage.getItem("norte_sidebar_collapsed") === "1");
    } catch {
      /* storage unavailable */
    }
  }, []);

  React.useEffect(() => {
    setStreak(null);
    setAchievements([]);
    // Each account owns its monitor; administrators do not earn study awards.
    if (isAdmin || !user?.id || user.id === "demo-user") return;
    let cancelled = false;
    const monitor = createAchievementMonitor({
      award: () => MockService.awardAchievements({ strict: true }),
      load: () => MockService.getAchievements({ strict: true }),
      onSnapshot: setAchievements,
      onEarned: (achievement) => {
        void supabase.channel("norte-achievements-public-v1").send({
          type: "broadcast",
          event: "achievement",
          payload: { id: achievement.id, name: achievement.name },
        });
        void import("@/components/dashboard/AchievementNotification")
          .then(({ showAchievementNotification }) => {
            if (!cancelled) showAchievementNotification(achievement);
          })
          .catch(() => {
            /* The saved achievement remains available in the collection. */
          });
      },
    });
    void MockService.registerStudyVisit()
      .then((v) => v ?? MockService.getUserStreak())
      .then((s) => {
        if (!cancelled) setStreak(s);
      })
      .catch(() => {});
    const refresh = () => {
      if (document.visibilityState === "hidden" || !navigator.onLine) return;
      // Retain the last confirmed snapshot on failure; retry without overlapping requests.
      void monitor.refresh().catch(() => {});
    };
    refresh();
    const interval = window.setInterval(refresh, 30000);
    return () => {
      cancelled = true;
      monitor.stop();
      window.clearInterval(interval);
    };
  }, [isAdmin, user?.id]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Teclas de rolagem (setas, PageUp/PageDown, Home/End, Espaço) rolam o painel mesmo com o foco fora dele:
  // a rolagem fica num contêiner interno, e o navegador só a aciona pelo teclado com o foco dentro dele.
  React.useEffect(() => {
    const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (!SCROLL_KEYS.has(event.key)) return;
      const target = event.target as HTMLElement | null;
      const scroller = document.getElementById("dashboard-content");
      if (!scroller || !target) return;
      // Dentro do painel o navegador já rola sozinho; campos, menus e caixas de diálogo ficam intocados.
      if (scroller.contains(target) && target !== scroller) {
        // Só deixa o navegador rolar se houver um painel rolável interno sob o foco; senão rolamos o conteúdo.
        let el: HTMLElement | null = target;
        while (el && el !== scroller) {
          const oy = getComputedStyle(el).overflowY;
          if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) return;
          el = el.parentElement;
        }
      }
      if (
        target.closest(
          "input, textarea, select, [contenteditable='true'], [role='dialog'], [role='menu'], [role='listbox'], [role='slider'], [role='tablist'], iframe, video, audio",
        )
      )
        return;
      if (event.key === " " && target !== document.body && target !== scroller) return;
      const page = scroller.clientHeight * 0.9;
      const step =
        event.key === "ArrowDown"
          ? 60
          : event.key === "ArrowUp"
            ? -60
            : event.key === "PageDown" || (event.key === " " && !event.shiftKey)
              ? page
              : event.key === "PageUp" || event.key === " "
                ? -page
                : 0;
      event.preventDefault();
      if (event.key === "Home") scroller.scrollTo({ top: 0 });
      else if (event.key === "End") scroller.scrollTo({ top: scroller.scrollHeight });
      else scroller.scrollBy({ top: step });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [location.href]);

  const toggleCollapsed = () => {
    setIsCollapsed((value) => {
      try {
        localStorage.setItem("norte_sidebar_collapsed", value ? "0" : "1");
      } catch {
        /* storage unavailable */
      }
      return !value;
    });
  };

  const toggleTheme = () => {
    toggleStoredTheme();
  };

  const [farewell, setFarewell] = React.useState<{ spent: number } | null>(null);
  const [farewellMounted, setFarewellMounted] = React.useState(false);
  React.useEffect(() => {
    if (farewell) setFarewellMounted(true);
  }, [farewell]);
  // Baixa a janela de despedida em segundo plano, para o Sair abrir na hora.
  React.useEffect(() => {
    const t = window.setTimeout(() => void import("@/components/dashboard/FarewellDialog"), 4000);
    return () => window.clearTimeout(t);
  }, []);
  const reallySignOut = () => fastSignOut(() => navigate({ to: "/", replace: true }));
  const signOut = async () => {
    void flushStudyClock();
    if (isAdmin) await reallySignOut();
    else setFarewell({ spent: getStudyToday() });
  };
  // Admin sai sem a janela de despedida (que já funciona como confirmação pro aluno), então
  // exige segurar o botão em vez de um único clique instantâneo.
  const holdSignOut = useHoldToConfirm(() => {
    void flushStudyClock();
    void reallySignOut();
  });

  const go = (item: MenuItem) => {
    setPaletteOpen(false);
    navigate({ to: item.href, search: item.search ?? {} });
  };

  const tier = user?.subscription_tier ? String(user.subscription_tier) : "free";
  const displayName = user?.full_name || (isAdmin ? "Administrador" : "Estudante");
  const planName = SUBSCRIPTION_PLANS.find((p) => p.id === tier)?.name ?? tier;
  const planLabel = isAdmin ? "Administrador" : `Plano ${planName}`;

  const nav = (collapsed: boolean, mobileDrawer = false) => (
    <DashboardNavigation
      items={items}
      pathname={location.pathname}
      search={location.search}
      collapsed={collapsed}
      hues={GROUP_HUE}
      appearance={isAdmin ? "default" : "student"}
      mobileDrawer={mobileDrawer}
      onNavigate={() => setMobileOpen(false)}
    />
  );

  const userMenu = (collapsed: boolean) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" className="app-user" aria-label="Menu da conta">
          <span className="app-avatar">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt=""
                className="h-full w-full rounded-[inherit] object-cover"
              />
            ) : (
              initials(user?.full_name)
            )}
          </span>
          {!collapsed && (
            <>
              <span className="app-user__meta">
                <strong>{displayName}</strong>
                <span>{planLabel}</span>
              </span>
              <ChevronsUpDown aria-hidden="true" />
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <span className="block text-sm font-semibold">{displayName}</span>
          <span className="block text-xs text-muted-foreground">{planLabel}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer gap-2">
          <Link to="/dashboard/profile">
            <User className="h-4 w-4" /> Meu perfil
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer gap-2" onClick={toggleTheme}>
          <ThemeMenuLabel />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer gap-2 text-destructive" onClick={signOut}>
          <LogOut className="h-4 w-4" /> Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <TooltipProvider delayDuration={150}>
      <div
        className="app-shell navigation-v2"
        data-area={isAdmin ? "admin" : "student"}
        data-focus-mode={fullscreen.active && !isQuestionTrainerArea}
        data-brand-bg={brandBg ?? "off"}
      >
        {user && user.id !== "demo-user" && <ActivityTracker />}
        {!isAdmin && user && user.id !== "demo-user" && <StudyActivityTracker userId={user.id} />}
        {!isAdmin && user && user.id !== "demo-user" && <VideoActivityTracker userId={user.id} />}
        <FocusReturnBar />
        <aside
          className={`app-sidebar no-print${isAdmin ? "" : " student-navigation"}`}
          data-collapsed={compactSidebar}
        >
          <div className="app-sidebar__head">
            <Link
              to="/dashboard"
              activeOptions={{ exact: true, includeSearch: false }}
              aria-label="Norte Concurso — visão geral"
            >
              <NorteBrand light compact={compactSidebar} />
            </Link>
            {!compactSidebar && (
              <button
                type="button"
                className="app-icon-btn"
                onClick={toggleCollapsed}
                aria-label="Recolher menu lateral"
              >
                <ChevronsLeft />
              </button>
            )}
          </div>

          <button
            type="button"
            className="app-sidebar__search"
            onClick={() => (isStudyReading ? fullscreen.enter() : setPaletteOpen(true))}
            aria-label={
              isStudyReading ? "Iniciar estudo cronometrado" : "Buscar área da plataforma"
            }
          >
            {isStudyReading ? <Timer aria-hidden="true" /> : <Search aria-hidden="true" />}
            {!compactSidebar && (
              <>
                <span>{isStudyReading ? "Estudo cronometrado" : "Buscar área"}</span>
                {!isStudyReading && <span className="kbd">Ctrl K</span>}
              </>
            )}
          </button>

          {nav(compactSidebar)}

          <div className="app-sidebar__foot">
            {isCollapsed && !fullscreen.active && (
              <button
                type="button"
                className="app-sidebar__expand"
                onClick={toggleCollapsed}
                aria-label="Expandir menu lateral"
              >
                <ChevronsRight />
              </button>
            )}
            {userMenu(compactSidebar)}
          </div>
        </aside>

        {!isAdmin && user?.expired_plan ? (
          <React.Suspense fallback={null}>
            <RenewPlanDialog user={user} enabled={!isAdmin} />
          </React.Suspense>
        ) : null}

        {!isAdmin && <TvRemote />}
        <div className="app-main">
          <header ref={topbar} className="app-topbar no-print" aria-label="Navegação da área atual">
            <PlatformBack />
            <div className="app-mobile-bar min-w-0 gap-2">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <button type="button" className="app-top-btn" aria-label="Abrir menu">
                    <Menu />
                  </button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  menuMotion="drawer"
                  className={`app-sheet${isAdmin ? "" : " student-navigation"}`}
                >
                  <SheetTitle className="sr-only">Menu principal</SheetTitle>
                  <div className="app-sidebar__head">
                    <NorteBrand light />
                  </div>
                  <div className="app-sheet__tools">
                    <button
                      type="button"
                      className="app-sidebar__search"
                      onClick={() => {
                        setMobileOpen(false);
                        setPaletteOpen(true);
                      }}
                    >
                      <Search aria-hidden="true" />
                      <span>Buscar área da plataforma</span>
                    </button>
                    {!isAdmin && (
                      <Link
                        to="/dashboard/modo-tv"
                        className="workspace-focus-entry"
                        aria-label="Modo TV"
                        onClick={() => setMobileOpen(false)}
                      >
                        <MonitorPlay aria-hidden="true" />
                        <span>Modo TV</span>
                      </Link>
                    )}
                    {!isAdmin && (
                      <button
                        type="button"
                        className="workspace-focus-entry"
                        aria-label="Ver na TV"
                        onClick={() => {
                          setMobileOpen(false);
                          openTv();
                        }}
                      >
                        <TvIcon aria-hidden="true" />
                        <span>Ver na TV</span>
                      </button>
                    )}
                    {!isAdmin && (
                      <button
                        type="button"
                        className="workspace-focus-entry"
                        aria-label={
                          fullscreen.active
                            ? "Restaurar visualização"
                            : "Expandir área de estudo em tela cheia"
                        }
                        onClick={() => {
                          setMobileOpen(false);
                          if (fullscreen.active) fullscreen.exit();
                          else fullscreen.enter();
                        }}
                      >
                        {fullscreen.active ? (
                          <Minimize aria-hidden="true" />
                        ) : (
                          <Maximize aria-hidden="true" />
                        )}
                        <span>{fullscreen.active ? "Restaurar visualização" : "Tela cheia"}</span>
                      </button>
                    )}
                  </div>
                  {nav(false, true)}
                  <div className="app-sidebar__foot">{userMenu(false)}</div>
                </SheetContent>
              </Sheet>
            </div>

            <div className="app-location">
              <div className="app-location__context">
                <span className="app-location__area">
                  {isAdmin ? "Administração" : "Área do aluno"}
                </span>{" "}
                {current?.group && (!isAdmin || current.group !== "Administração") && (
                  <span className="app-location__group">
                    {studyContext
                      ? `${studyContext.discipline}${studyContext.topic ? ` · ${studyContext.topic}` : ""}`
                      : isAdmin
                        ? current.group
                        : current.group === "Questões"
                          ? "Questões"
                          : studentGroupLabel(current.group)}
                  </span>
                )}
              </div>
            </div>

            {!isAdmin && current?.group === "Questões" && (
              <QuestionHeaderProgress userId={user?.id} />
            )}

            {location.pathname === "/dashboard/question-trainer" && (
              <div
                className="trainer-setup-top-context"
                aria-label="Contexto da configuração do Treinador"
              >
                <span className="trainer-setup-top-context__indicator" aria-hidden="true" />
                <span className="trainer-setup-top-context__title">Treinador</span>
                <span className="trainer-setup-top-context__separator">·</span>
                <span className="trainer-setup-top-context__subtitle">Configuração da sessão</span>
                <span className="trainer-setup-top-context__hint">
                  Escolha os filtros e comece a praticar
                </span>
              </div>
            )}

            {!isAdmin && (
              <StudentTopNavigation
                items={items}
                pathname={location.pathname}
                search={location.search}
              />
            )}

            <div id="app-topbar-slot" className="app-topbar__slot" />
            <div className="app-topbar__actions">
              <PanelTextScale />
              {!isAdmin && <TvButton />}
              {!isAdmin && (
                <Hint content="Modo TV: tela cheia, letras grandes e tela sempre acesa para espelhar no televisor">
                  <Link
                    to="/dashboard/modo-tv"
                    className="app-top-btn"
                    aria-label="Modo TV"
                    data-active={tvMode.active || undefined}
                  >
                    <MonitorPlay aria-hidden="true" />
                  </Link>
                </Hint>
              )}
              {!isAdmin && (
                <Hint content={fullscreen.active ? "Restaurar visualização (Esc)" : "Maximizar painel"}>
                  <button
                    type="button"
                    className="app-top-btn workspace-fullscreen-trigger dashboard-fullscreen-trigger"
                    aria-label={fullscreen.active ? "Restaurar visualização" : "Maximizar painel"}
                    aria-pressed={fullscreen.active}
                    title={fullscreen.active ? "Restaurar visualização (Esc)" : "Maximizar painel"}
                    onClick={(event) => fullscreen.active ? fullscreen.exit(event.nativeEvent) : fullscreen.enter()}
                  >
                    {fullscreen.active ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
                  </button>
                </Hint>
              )}
              <button
                type="button"
                className="app-top-search"
                onClick={() => setPaletteOpen(true)}
                aria-label="Buscar área (Ctrl+K)"
              >
                <Search />
                <span className="sr-only">Ir para…</span>
              </button>
              <div className="app-chips">
                {!isAdmin && (
                  <Hint content="Dias seguidos de estudo">
                    <span className="app-streak">
                      <Flame aria-hidden="true" />
                      <span className="tabular">{streak?.currentStreak ?? 0}</span>
                      <span className="sr-only">dias seguidos de estudo</span>
                    </span>
                  </Hint>
                )}
              </div>
              <ThemeSwitchButton variant="top" />
              <Hint content={isAdmin ? "Mantenha pressionado para sair" : "Sair da plataforma"}>
                <button
                  type="button"
                  className="app-top-btn app-logout-btn"
                  onClick={isAdmin ? undefined : signOut}
                  data-holding={isAdmin && holdSignOut.holding ? "true" : undefined}
                  aria-label={isAdmin ? "Mantenha pressionado para sair" : "Sair da plataforma"}
                  {...(isAdmin ? holdSignOut.handlers : {})}
                >
                  <LogOut aria-hidden="true" />
                  {isAdmin && <span className="hold-fill" aria-hidden="true" />}
                </button>
              </Hint>
            </div>
          </header>

          {fullscreen.active && !isQuestionTrainerArea && (
            <div
              className="workspace-focus-controls no-print"
              role="toolbar"
              aria-label="Controles da tela cheia"
            >
              <ThemeSwitchButton variant="focus" />
              {showsReadingControl(location.pathname) && <ReadingSizeControl />}
              {tvMode.active && (
                <Hint content="Sair do Modo TV">
                  <button type="button" onClick={tvMode.exit} aria-label="Sair do Modo TV">
                    <MonitorPlay aria-hidden="true" />
                  </button>
                </Hint>
              )}
              <Hint content="Restaurar visualização (Esc)">
                <button
                  type="button"
                  onClick={(event) => {
                    fullscreen.exit(event.nativeEvent);
                    tvMode.exit();
                  }}
                  aria-label="Restaurar visualização"
                >
                  <Minimize aria-hidden="true" />
                </button>
              </Hint>
            </div>
          )}

          {tvMode.active && !fullscreen.active && (
            <div className="tv-mode-controls no-print" role="toolbar" aria-label="Controles do Modo TV">
              <Hint content="Sair do Modo TV">
                <button type="button" onClick={tvMode.exit} aria-label="Sair do Modo TV">
                  <MonitorPlay aria-hidden="true" />
                  <span>Sair do Modo TV</span>
                </button>
              </Hint>
            </div>
          )}

          <main
            id="dashboard-content"
            data-header-style={brandPath === "/dashboard" ? "original" : "glass"}
            data-section-art={current?.group ?? "Planejamento"}
            data-scroll-restoration-id="dashboard-content"
            tabIndex={-1}
            className="app-content"
            data-hue={GROUP_HUE[current?.group ?? "Planejamento"] ?? "gold"}
          >
            <div className="app-content__inner">
              {children}
              {!isAdmin && !location.pathname.includes("/admin") && location.pathname.replace(/\/$/, "") !== "/dashboard" && (
                <div className="app-filler" aria-hidden="true" />
              )}
            </div>
            {!wideScreen && <div className="app-signature no-print" role="contentinfo">
              <span className="app-signature__brand">
                © {new Date().getFullYear()} Norte Concursos
              </span>
              <span className="app-signature__dev">
                Desenvolvido por <strong>Franc D'nis</strong>, Feijó, Acre
              </span>
            </div>}
          </main>

          <nav className="app-bottom-nav mobile-nav-glass no-print" aria-label="Navegação rápida">
            {(isAdmin ? ADMIN_MOBILE_NAV : MOBILE_NAV).slice(0, 4).map((item) => (
              <Link
                key={item.href}
                to={item.href}
                preload="intent"
                activeOptions={{ exact: true, includeSearch: false }}
                data-active={isActive(location.pathname, item.href)}
                aria-current={isActive(location.pathname, item.href) ? "page" : undefined}
              >
                <span className="app-ico" data-hue={MOBILE_HUE[item.href] ?? "gold"}>
                  <item.icon aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu completo"
              aria-expanded={mobileOpen}
            >
              <span className="app-ico" data-hue="gold">
                <Menu aria-hidden="true" />
              </span>
              <span>Menu</span>
            </button>
          </nav>

          <React.Suspense fallback={null}>
            <FloatingScheduleWidget hidden={fullscreen.active} />
          </React.Suspense>
        </div>

        <StudySyncStatus />

        {farewellMounted ? (
          <React.Suspense fallback={null}>
            <FarewellDialog
              open={!!farewell}
              name={displayName}
              spent={farewell?.spent ?? 0}
              streak={streak?.currentStreak ?? 0}
              streakLastDay={streak?.lastActivityDate}
              medals={achievements.length}
              onStay={() => setFarewell(null)}
              onLeave={() => void reallySignOut()}
            />
          </React.Suspense>
        ) : null}

        {paletteMounted ? (
          <React.Suspense fallback={null}>
            <NavigationCommand
              open={paletteOpen}
              onOpenChange={setPaletteOpen}
              items={items}
              userId={user?.id ?? "anonymous"}
              pathname={location.pathname}
              search={location.search}
              onNavigate={go}
            />
          </React.Suspense>
        ) : null}
      </div>
    </TooltipProvider>
  );
}
