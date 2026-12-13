import { useHomeSection } from "@/hooks/useHomeSection";
import { ContestShowcase } from "@/components/landing/ContestShowcase";
import { HomeRankingShowcase } from "@/components/landing/HomeRankingShowcase";
import { HomeLiveStats } from "@/components/landing/HomeLiveStats";
import { PublicAchievementSignal } from "@/components/landing/PublicAchievementSignal";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Compass,
  Home,
  Landmark,
  MapPin,
  Mail,
  MessageCircle,
  Menu,
  LogIn,
  ChevronRight,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "@/styles/home.css";
import "@/styles/home-operations.css";

import "@/styles/home-light.css";
import "@/styles/home-refinements.css";
import "@/styles/home-interactions.css";
import "@/styles/home-responsive.css";
import "@/styles/home-signals.css";

import "@/styles/home-touch.css";
import "@/styles/home-footer.css";
import "@/styles/nc-footer.css";
import "@/styles/home-footer-pro.css";
import "@/styles/home-micro.css";
import "@/styles/home-light-fix.css";
import "@/styles/home-mobile-pro.css";
import "@/styles/home-editorial.css";
import "@/styles/hero-x.css";
import "@/styles/home-layout-fixes.css";
import { FullscreenToggle } from "@/components/landing/FullscreenToggle";
import { BetaNotice } from "@/components/landing/BetaNotice";
import { NorteBrand } from "@/components/brand/NorteBrand";
import { PcacBanner } from "@/components/landing/PcacBanner";
import { HomeIntro } from "@/components/landing/HomeIntro";

import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { QuestionCodeLookup } from "@/components/questions/QuestionCodeLookup";
import "@/styles/home-refinement.css";
import "@/styles/home-recomposition.css";
import "@/styles/home-premium-system.css";
import "@/styles/home-v2.css";
import "@/styles/home-redesign.css";
import "@/styles/home-navigation-premium.css";
import "@/styles/home-color-neutralization.css";
import "@/styles/home-announcements-refined.css";
import "@/styles/home-hero-editorial.css";
import "@/styles/home-navigation-command.css";
import "@/styles/home-feature-rail.css";
import "@/styles/home-glass-fixed-header.css";
import "@/styles/home-daily-challenge-premium.css";
import "@/styles/home-desktop-pro.css";
import "@/styles/home-viewport-fit.css";
import "@/styles/home-showcase-redesign.css";
import "@/styles/home-showcase-band.css";
import "@/styles/home-contests-compact.css";
import "@/styles/home-hero-strategy.css";
import "@/styles/home-hero-fit-correction.css";
import "@/styles/home-agent-fixed-background.css";
import "@/styles/home-preparation-premium.css";
import "@/styles/home-mobile-compact.css";
import "@/styles/mobile-home-polish-nov10.css";
import "@/styles/home-professional-refinement.css";
import "@/styles/mobile-professional-system.css";
import "@/styles/home-codex-refinement.css";
import "@/styles/home-mobile-color.css";
import "@/styles/home-desktop-premium.css";
import "@/styles/home-pcac-banner-desktop.css";
import "@/styles/home-pcac-card.css";
import "@/styles/home-refine.css";
import "@/styles/home-final-polish.css";
import "@/styles/home-cards-refine.css";
import "@/styles/home-web-compact.css";
import "@/styles/home-navy-compact.css";
import "@/styles/home-v5.css";
import "@/styles/home-header-frosted.css";
import "@/styles/home-wide-stage.css";
import "@/styles/home-professional-final.css";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    title: "Norte Concursos | Preparação estratégica para carreiras policiais",
    meta: [
      {
        name: "description",
        content:
          "Plataforma de estudo para Polícia Federal, PRF, Polícias Civis, Penais e Militares, com questões, simulados e inteligência de desempenho.",
      },
      { property: "og:title", content: "Norte Concursos — Sua preparação tem direção" },
      {
        property: "og:description",
        content: "Treino orientado por dados para quem escolheu servir e proteger.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // A arte do hero é o maior elemento da primeira tela: começa a baixar junto com o HTML.
    links: [
      {
        rel: "preload",
        as: "image",
        href: "/media/hero/carreiras-background.webp",
        fetchPriority: "high",
      },
    ],
  }),
});

const HOME_SECTION_IDS = ["inicio", "plataforma", "concursos", "ranking-destaque"] as const;

const EXPLORE_LINKS: [string, string][] = [
  ["A plataforma", "#plataforma"],
  ["Concursos", "#concursos"],
  ["Desafio diário", "/desafio-diario"],
];
const INSTITUTIONAL_LINKS: [string, string][] = [
  ["Nossa história", "/sobre"],
  ["Privacidade", "/privacy"],
  ["Termos de uso", "/terms"],
  ["Central de suporte", "/suporte"],
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua+Joel+Fereira+de+Sousa%2C+Bela+Vista%2C+Feij%C3%B3%2C+Acre";
const MENU_TILES: [string, string, LucideIcon][] = [
  ["Início", "inicio", Home],
  ["Ferramentas de estudo", "plataforma", Compass],
  ["Concursos em foco", "concursos", Landmark],
  ["Ranking geral", "ranking-destaque", Trophy],
  ["Desafio diário", "/desafio-diario", CalendarCheck],
  ["Central de suporte", "/suporte", MessageCircle],
];

function Index() {
  const activeSection = useHomeSection(HOME_SECTION_IDS);

  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="home home-recomposition hr-canvas">
      <PublicAchievementSignal />
      <a href="#conteudo" className="home-skip">
        Pular para o conteúdo
      </a>

      <header className="home-header hr-header" data-scrolled={headerScrolled || undefined}>
        <div className="home-container home-header__inner">
          <div className="home-brand-lockup">
            <Link to="/" aria-label="Norte Concursos — início">
              <NorteBrand />
            </Link>
            <HomeLiveStats />
          </div>
          <nav className="home-nav hr-nav" aria-label="Navegação principal">
            <a href="#inicio" aria-current={activeSection === "inicio" ? "location" : undefined}>
              <Home aria-hidden="true" className="home-nav__icon" />
              <span>Início</span>
            </a>
            <a
              href="#plataforma"
              aria-current={activeSection === "plataforma" ? "location" : undefined}
            >
              <BookOpen aria-hidden="true" className="home-nav__icon" />
              <span>Plataforma</span>
            </a>
            <a
              href="#concursos"
              aria-current={activeSection === "concursos" ? "location" : undefined}
            >
              <Landmark aria-hidden="true" className="home-nav__icon" />
              <span>Concursos</span>
            </a>
            <a
              href="#ranking-destaque"
              aria-current={activeSection === "ranking-destaque" ? "location" : undefined}
            >
              <Trophy aria-hidden="true" className="home-nav__icon" />
              <span>Ranking</span>
            </a>
            <Link to="/desafio-diario" className="home-nav__route-link">
              <CalendarCheck aria-hidden="true" className="home-nav__icon" />
              <span>Desafio diário</span>
            </Link>
          </nav>
          <div className="home-header__actions">
            <Link
              to="/auth"
              search={{ mode: undefined }}
              className="home-button home-button--primary home-header__register"
            >
              <LogIn /> Entrar
            </Link>
            <FullscreenToggle />
            <ThemeToggle />
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button type="button" className="home-menu-trigger" aria-label="Abrir menu">
                  <Menu aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent
                className="north-drawer"
                side="right"
                overlayClassName="north-shade"
                closeLabel="Fechar menu"
              >
                <SheetHeader className="north-drawer-head">
                  <SheetTitle>
                    <NorteBrand />
                  </SheetTitle>
                  <SheetDescription>Menu de navegação</SheetDescription>
                </SheetHeader>
                <nav aria-label="Conta" className="north-account">
                  <SheetClose asChild>
                    <Link to="/auth" search={{ mode: undefined }}>
                      <LogIn size={17} /> Entrar
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/auth" search={{ mode: "register" }}>
                      Criar conta grátis
                    </Link>
                  </SheetClose>
                </nav>
                <nav aria-label="Seções do site" className="north-sections">
                  {MENU_TILES.map(([label, target, Icon]) => {
                    const content = (
                      <>
                        <Icon size={19} aria-hidden="true" />
                        {label}
                        <ChevronRight size={16} aria-hidden="true" />
                      </>
                    );
                    return target.startsWith("/") ? (
                      <SheetClose asChild key={target}>
                        <Link to={target}>{content}</Link>
                      </SheetClose>
                    ) : (
                      <SheetClose asChild key={target}>
                        <a
                          href={`#${target}`}
                          aria-current={activeSection === target ? "location" : undefined}
                        >
                          {content}
                        </a>
                      </SheetClose>
                    );
                  })}
                </nav>
                <footer>
                  <nav aria-label="Institucional">
                    {INSTITUTIONAL_LINKS.slice(0, 3).map(([label, href]) => (
                      <SheetClose asChild key={href}>
                        <Link to={href}>{label}</Link>
                      </SheetClose>
                    ))}
                  </nav>
                  <nav aria-label="Contato">
                    <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                      <MapPin size={16} /> Feijó, AC
                    </a>
                    <a href="mailto:francdenis2026@gmail.com">
                      <Mail size={16} /> E-mail
                    </a>
                    <a href="https://wa.me/5568992031340" target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={16} /> WhatsApp
                    </a>
                  </nav>
                </footer>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="conteudo" className="north-page" tabIndex={-1}>
        <HomeIntro />
        <section className="north-wrap north-catalog" aria-label="Consulta, concursos e ranking">
          <QuestionCodeLookup />

          <section id="concursos" className="scroll-mt-24" aria-label="Concursos em foco">
            <PcacBanner />
            <ContestShowcase />
          </section>

          <HomeRankingShowcase anchorId="ranking-destaque" />
        </section>
      </main>

      <section className="north-close north-wrap">
        <div>
          <h2>Pronto para a próxima questão?</h2>
          <p>Salve seu histórico e acompanhe cada treino.</p>
        </div>
        <Link to="/auth" search={{ mode: "register" }} className="north-start">
          Criar conta grátis <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
      <footer className="nf" aria-label="Rodapé">
        <div className="home-container">
          <div className="nf__grid">
            <div className="nf__brand">
              <NorteBrand />
              <p>Preparação para carreiras policiais.</p>
              <address className="nf__contact">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" />
                  <span>Rua Joel Fereira de Sousa, Bela Vista · Feijó, AC · CEP 69960-000</span>
                </a>
                <a
                  href="mailto:francdenis2026@gmail.com"
                  aria-label="Enviar e-mail para francdenis2026@gmail.com"
                >
                  <Mail aria-hidden="true" />
                  <span>francdenis2026@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/5568992031340"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Conversar pelo WhatsApp: (68) 99203-1340 (abre em nova aba)"
                >
                  <MessageCircle aria-hidden="true" />
                  <span>(68) 99203-1340</span>
                </a>
              </address>
            </div>
            <nav className="nf__col" aria-label="Explore">
              <h2>Explore</h2>
              {EXPLORE_LINKS.map(([label, href]) => (
                <Link key={label} to={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <nav className="nf__col" aria-label="Institucional">
              <h2>Institucional</h2>
              {INSTITUTIONAL_LINKS.map(([label, href]) => (
                <Link key={label} to={href}>
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              className="nf__app"
              to="/"
              aria-label="Abrir a plataforma Norte Concursos. Aponte a câmera do celular para o QR Code."
            >
              <h2>Continue no celular</h2>
              <img
                src="/media/brand/platform-qr.svg"
                width={72}
                height={72}
                loading="lazy"
                alt="QR Code para https://norteconcursos.xyz/"
              />
              <span>
                norteconcursos.xyz <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          </div>
          <div className="nf__bar">
            <span>© 2026 Norte Concursos</span>
            <span className="nf__sign">
              Desenvolvido por <strong>Franc D'nis</strong> · Feijó-AC, Brasil
            </span>
          </div>
        </div>
      </footer>
      <BetaNotice />
    </div>
  );
}
