import { useHomeSection } from "@/hooks/useHomeSection";
import { ContestShowcase } from "@/components/landing/ContestShowcase";
import { HomeRankingShowcase } from "@/components/landing/HomeRankingShowcase";
import { HomeLiveStats } from "@/components/landing/HomeLiveStats";
import { PublicAchievementSignal } from "@/components/landing/PublicAchievementSignal";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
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

import { FullscreenToggle } from "@/components/landing/FullscreenToggle";
import { NorteBrand } from "@/components/brand/NorteBrand";
import { OpeningReplay } from "@/components/brand/NorthOpening";
import { PcacBanner } from "@/components/landing/PcacBanner";
import { HomeIntro } from "@/components/landing/HomeIntro";
import { HomeProductScreens } from "@/components/landing/HomeProductScreens";

import { PublicTabBar } from "@/components/landing/PublicTabBar";
import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { QuestionCodeLookup } from "@/components/questions/QuestionCodeLookup";

import "@/styles/home-landing.css";
import "@/styles/home-copy-polish.css";
import "@/styles/home-motion-pro.css";
import "@/styles/home-editorial-v2.css";
import "@/styles/home-product-screens.css";
import "@/styles/home-mobile-polish-dec22.css";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    title: "Norte Concursos | Editais, questões e simulados para carreiras policiais",
    meta: [
      {
        name: "description",
        content:
          "Estude para Polícia Federal, PRF, Polícias Civis, Penais e Militares pelo edital: questões comentadas, simulados e acompanhamento de desempenho.",
      },
      { property: "og:title", content: "Norte Concursos | Estude para carreiras policiais" },
      {
        property: "og:description",
        content: "Estude pelo edital, treine com provas anteriores e acompanhe seu desempenho.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // A arte do hero é o maior elemento da primeira tela: começa a baixar junto com o HTML.
    links: [
      {
        rel: "preload",
        as: "image",
        href: "/media/hero/field-map.webp",
        fetchPriority: "high",
      },
    ],
  }),
});

const NAV_LINKS: [string, string][] = [
  ["Início", "inicio"],
  ["Plataforma", "plataforma"],
  ["Concursos", "concursos"],
  ["Ranking", "ranking-destaque"],
];
const HOME_SECTION_IDS = ["inicio", "plataforma", "concursos", "ranking-destaque"] as const;

const INSTITUTIONAL_LINKS: [string, string][] = [
  ["A plataforma", "/plataforma"],
  ["Concursos", "/concursos"],
  ["Desafio diário", "/desafio-diario"],
  ["Nossa história", "/sobre"],
  ["Privacidade", "/privacy"],
  ["Termos de uso", "/terms"],
  ["Central de suporte", "/suporte"],
];

/** Destinos que já estão na barra inferior do celular. */
const TAB_PATHS = new Set(["/plataforma", "/concursos", "/desafio-diario"]);
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Rua+Joel+Fereira+de+Sousa%2C+Bela+Vista%2C+Feij%C3%B3%2C+Acre";
const MENU_TILES: [string, string, LucideIcon][] = [
  ["Início", "inicio", Home],
  ["A plataforma", "plataforma", Compass],
  ["Concursos", "concursos", Landmark],
  ["Ranking geral", "ranking-destaque", Trophy],
  ["Desafio diário", "/desafio-diario", CalendarCheck],
  ["Central de suporte", "/suporte", MessageCircle],
];

function Index() {
  const activeSection = useHomeSection(HOME_SECTION_IDS);

  const [menuOpen, setMenuOpen] = useState(false);
  // O clique marca a seção na hora: o observador de rolagem demora a se assentar
  // e, em seções curtas, pode escolher a vizinha — o clique tem prioridade.
  const pendingTimer = useRef<number | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const markPending = (id: string) => {
    setPending(id);
    if (pendingTimer.current !== null) window.clearTimeout(pendingTimer.current);
    pendingTimer.current = window.setTimeout(() => setPending(null), 1600);
  };
  return (
    <div className="nh nh--polished">
      <PublicAchievementSignal />
      <a href="#conteudo" className="nh-skip">
        Pular para o conteúdo
      </a>

      <header className="nh-top" data-scrolled="true">
        <Link to="/" className="nh-top__brand" aria-label="Norte Concursos — início">
          <NorteBrand />
        </Link>
        <nav className="nh-top__nav" aria-label="Navegação principal">
          {NAV_LINKS.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={pending === id || (pending === null && activeSection === id) ? "location" : undefined}
              onClick={() => markPending(id)}
            >
              {label}
            </a>
          ))}
          <Link to="/desafio-diario">Desafio diário</Link>
        </nav>
        <div className="nh-top__actions">
          <HomeLiveStats />
          <FullscreenToggle />
          <ThemeToggle />
          <Link to="/auth" search={{ mode: undefined }} className="nh-btn nh-btn--gold">
            Entrar
          </Link>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button type="button" className="nh-top__menu" aria-label="Abrir menu">
                <Menu aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              className="nh-drawer nh-drawer--home"
              side="right"
              overlayClassName="nh-shade nh-shade--home"
              closeLabel="Fechar menu"
            >
              <SheetHeader className="nh-drawer__head">
                <SheetTitle>
                  <NorteBrand />
                </SheetTitle>
                <SheetDescription>Menu de navegação</SheetDescription>
              </SheetHeader>
              <nav aria-label="Conta" className="nh-drawer__account">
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
              <nav aria-label="Seções do site" className="nh-drawer__sections">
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
              <SheetClose asChild>
                <Link to="/desafio-diario" className="nh-drawer__promo" aria-label="Treinar grátis com o desafio diário">
                  <img src="/media/hero/study-desk.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                  <span className="nh-drawer__promo-copy">
                    <small>Norte Concursos</small>
                    <strong>Desafio diário</strong>
                    <span>10 questões grátis por dia, com comentário de cada uma.</span>
                    <em>Treinar grátis <ChevronRight size={15} aria-hidden="true" /></em>
                  </span>
                </Link>
              </SheetClose>
              <footer>
                <nav aria-label="Institucional">
                  {INSTITUTIONAL_LINKS.slice(3, 6).map(([label, href]) => (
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
      </header>

      {/* "north-page" também desliga as faixas globais de assinatura (dev-strip.css). */}
      <main id="conteudo" className="nh-main north-page" tabIndex={-1}>
        <HomeIntro />
        <HomeProductScreens />
        <section id="concursos" className="nh-contests" aria-label="Concursos em foco">
          <PcacBanner />
          <ContestShowcase />
        </section>
        <HomeRankingShowcase anchorId="ranking-destaque" />
        <section className="nh-code" aria-labelledby="code-title">
          <div>
            <h2 id="code-title">Buscar questão por código</h2>
            <p>Digite o código para ver o enunciado e as alternativas sem entrar na conta.</p>
          </div>
          <QuestionCodeLookup />
        </section>
      </main>

      <footer className="nh-foot" aria-label="Rodapé">
        <div className="nh-foot__main">
          <NorteBrand light />
          <address>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" /> <span>Rua Joel Ferreira de Sousa, Bela Vista, Feijó, AC</span>
            </a>
            <a href="mailto:francdenis2026@gmail.com">
              <Mail aria-hidden="true" /> <span>francdenis2026@gmail.com</span>
            </a>
            <a
              href="https://wa.me/5568992031340"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar pelo WhatsApp: (68) 99203-1340 (abre em nova aba)"
            >
              <MessageCircle aria-hidden="true" /> <span>(68) 99203-1340</span>
            </a>
          </address>
          <nav aria-label="Institucional">
            {INSTITUTIONAL_LINKS.map(([label, href]) => (
              <Link key={href} to={href} data-tab={TAB_PATHS.has(href) || undefined}>
                {label}
              </Link>
            ))}
            <OpeningReplay />
          </nav>
          <img
            src="/media/brand/platform-qr.svg"
            width={72}
            height={72}
            loading="lazy"
            alt="QR Code para abrir norteconcursos.xyz no celular"
          />
        </div>
        <div className="nh-foot__bar">
          <span>© {new Date().getFullYear()} Norte Concursos</span>
          <span>Versão beta: a plataforma ainda está em desenvolvimento e algumas funções podem falhar.</span>
          <span>
            Desenvolvido por <strong>Franc D'nis</strong>, Feijó-AC
          </span>
        </div>
      </footer>
      <PublicTabBar current="/" />
    </div>
  );
}
