import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, LayoutDashboard, Map as MapIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { getActiveTheme, subscribeThemeChange, type Theme } from "@/lib/theme";

const SCREENS: {
  icon: LucideIcon;
  title: string;
  text: string;
  to: string;
  slug: string;
}[] = [
  {
    icon: LayoutDashboard,
    title: "Painel do aluno",
    text: "Taxa de acerto, tempo de estudo da semana e onde reforçar, tudo em um só lugar.",
    to: "/dashboard",
    slug: "painel",
  },
  {
    icon: CalendarDays,
    title: "Plano de estudo",
    text: "Cronograma do dia por disciplina, com revisão espaçada e calendário do mês.",
    to: "/dashboard/cronograma",
    slug: "plano",
  },
  {
    icon: MapIcon,
    title: "Mapa do edital",
    text: "Peso de cada disciplina e assunto por cargo, com o que já foi estudado.",
    to: "/dashboard/edital",
    slug: "mapa",
  },
];

export function HomeProductScreens() {
  // Mesmo padrão do ThemeToggle: "dark" é o default estável do SSR (src/lib/theme.ts).
  // Só uma imagem por tela é renderizada — antes as duas (clara e escura) eram baixadas
  // sempre, porque a oculta ficava só com display:none, não removida do DOM.
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const sync = () => setTheme(getActiveTheme());
    sync();
    return subscribeThemeChange(sync);
  }, []);
  return (
    <section className="nh-screens" aria-labelledby="product-screens-title">
      <header className="nh-screens__head">
        <h2 id="product-screens-title">Conheça a plataforma por dentro</h2>
        <p>Veja como fica o acompanhamento do seu estudo assim que você entra.</p>
      </header>
      <ul className="nh-screens__list">
        {SCREENS.map(({ icon: Icon, title, text, to, slug }) => (
          <li key={slug}>
            <Link to={to} className="nh-screens__card" aria-label={`${title}: ${text}`}>
              <span className="nh-screens__shot">
                <img
                  className="nh-screens__img"
                  src={`/media/product/${slug}-${theme}.webp`}
                  alt=""
                  width={1440}
                  height={700}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="nh-screens__copy">
                <strong>
                  <Icon aria-hidden="true" size={18} />
                  {title}
                </strong>
                <span>{text}</span>
                <em>
                  Ver tela <ArrowRight aria-hidden="true" size={14} />
                </em>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="nh-screens__note">
        Telas com dados ilustrativos, para mostrar como a plataforma organiza seu estudo.
      </p>
    </section>
  );
}
