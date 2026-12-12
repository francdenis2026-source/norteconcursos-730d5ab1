import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FEATURES } from "@/components/landing/HomeIntro";
import { MobileHero } from "@/components/landing/MobileHero";
import { PcacBanner } from "@/components/landing/PcacBanner";
import "@/styles/mobile-home-v3.css";
import "@/styles/home-mobile-compact-pro.css";
import { ContestShowcase } from "@/components/landing/ContestShowcase";
import { HomeRankingShowcase } from "@/components/landing/HomeRankingShowcase";
import { QuestionCodeLookup } from "@/components/questions/QuestionCodeLookup";

export function MobileHomepage() {
  return (
    <main className="mobile-homepage mobile-homepage--recomposed mhx" id="conteudo-mobile" tabIndex={-1} aria-label="Norte Concursos para celular">
      <MobileHero />
      <PcacBanner mobile />
      <section id="mobile-recursos" className="mhx-section mhx-features" aria-labelledby="mhx-feat-title">
        <header className="mhx-sec-head">
          <span>A plataforma</span>
          <h2 id="mhx-feat-title">Do edital à prova, em um só lugar.</h2>
        </header>
        <ul id="mobile-ferramentas" className="mhx-grid">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className="mhx-grid__icon">
                <Icon aria-hidden="true" />
              </span>
              <strong>{title}</strong>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <Link to="/auth" search={{ mode: "register" }} className="mhx-btn mhx-btn--ghost mhx-wide">
          Experimentar grátis <ArrowRight aria-hidden="true" />
        </Link>
      </section>
      <section id="mobile-concursos" className="sx-section" aria-label="Concursos em foco">
        <ContestShowcase mobile />
      </section>
      <QuestionCodeLookup />
      <HomeRankingShowcase anchorId="ranking-destaque-mobile" />
    </main>
  );
}
