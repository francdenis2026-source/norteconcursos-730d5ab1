import { useEffect, useId, useRef } from "react";
import { platformNow } from "@/lib/platformClock";
import { backdropClockAngles, backdropClockTick } from "@/lib/backdropClock";

// O mostrador usa o centro da arte em coordenadas de 1926 × 816.
const cx = 948;
const cy = 388;
const clock = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Rio_Branco",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function HeroBackdropClock() {
  const id = useId();
  const frame = useRef<HTMLElement>(null);
  const artwork = useRef<HTMLImageElement>(null);
  const hands = useRef<SVGGElement>(null);
  const display = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    const image = artwork.current;
    const figure = frame.current;
    if (!image || !figure) return;
    let active = true;
    let timer = 0;
    let visible = true;
    const tick = () => {
      window.clearTimeout(timer);
      if (!visible || document.hidden) return;
      const now = platformNow();
      const angles = backdropClockAngles(now);
      const parts = hands.current?.children;
      hands.current?.removeAttribute("visibility");
      [angles.hour, angles.minute, backdropClockTick(now).angle].forEach((angle, i) =>
        parts?.[i]?.setAttribute("transform", `rotate(${angle})`),
      );
      if (display.current) display.current.textContent = clock.format(now);
      timer = window.setTimeout(tick, 1000 - (now % 1000));
    };
    // Só exibir a composição depois de decodificar a arte e posicionar os ponteiros.
    const reveal = async () => {
      try {
        await image.decode?.();
      } catch {
        // Alguns navegadores rejeitam decode() mesmo com a imagem disponível.
      }
      if (!active || !image.naturalWidth) return;
      tick();
      figure.dataset["clockReady"] = "true";
    };
    const failed = () => {
      figure.dataset["clockFailed"] = "true";
    };
    if (image.complete) {
      if (image.naturalWidth) void reveal();
      else failed();
    } else {
      image.addEventListener("load", reveal, { once: true });
      image.addEventListener("error", failed, { once: true });
    }
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = !!entry?.isIntersecting;
            tick();
          });
    if (frame.current) observer?.observe(frame.current);
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      active = false;
      image.removeEventListener("load", reveal);
      image.removeEventListener("error", failed);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", tick);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <figure ref={frame} className="north-clock">
      <div className="north-clock-face" aria-hidden="true">
        <img
          ref={artwork}
          alt=""
          src="/media/hero/relogio-norte.webp"
          width={1440}
          height={610}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <svg
          viewBox="0 0 1926 816"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            {/* Facetas: metade iluminada e metade em sombra, como ponteiros dauphine de relojoaria. */}
            <linearGradient id={`${id}-gold-lit`} x1="0" y1="1" x2="0" y2="0">
              <stop stopColor="#8a6424" />
              <stop offset=".55" stopColor="#e9cc84" />
              <stop offset="1" stopColor="#fff2cf" />
            </linearGradient>
            <linearGradient id={`${id}-gold-dim`} x1="0" y1="1" x2="0" y2="0">
              <stop stopColor="#4b360f" />
              <stop offset="1" stopColor="#a8802f" />
            </linearGradient>
            <linearGradient id={`${id}-steel-lit`} x1="0" y1="1" x2="0" y2="0">
              <stop stopColor="#6b7178" />
              <stop offset=".6" stopColor="#e4e7ea" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
            <linearGradient id={`${id}-steel-dim`} x1="0" y1="1" x2="0" y2="0">
              <stop stopColor="#24282d" />
              <stop offset="1" stopColor="#7c838b" />
            </linearGradient>
            <radialGradient id={`${id}-cap`} cx=".35" cy=".3" r=".75">
              <stop stopColor="#fff2cf" />
              <stop offset=".45" stopColor="#d4af57" />
              <stop offset="1" stopColor="#5a4214" />
            </radialGradient>
            <filter id={`${id}-shadow`} x="-50%" y="-20%" width="200%" height="140%">
              <feDropShadow dx="3" dy="5" stdDeviation="3.2" floodColor="#000" floodOpacity=".55" />
            </filter>
          </defs>
          <g transform={`translate(${cx} ${cy})`}>
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 30})`}
                d={i % 3 === 0 ? "M0 -214v20" : "M0 -213v12"}
                stroke="#d9b866"
                strokeWidth={i % 3 === 0 ? 4.5 : 2.6}
                strokeLinecap="round"
                opacity={i % 3 === 0 ? 0.95 : 0.7}
              />
            ))}
            <g visibility="hidden" ref={hands} filter={`url(#${id}-shadow)`}>
              {/* Horas: dauphine dourado, curto e largo. */}
              <g>
                <path d="M0 26 -10.5 -10 0 -124Z" fill={`url(#${id}-gold-lit)`} />
                <path d="M0 26 10.5 -10 0 -124Z" fill={`url(#${id}-gold-dim)`} />
                <path d="M0 26 -10.5 -10 0 -124 10.5 -10Z" fill="none" stroke="#2a1e08" strokeWidth="1.2" strokeLinejoin="round" />
              </g>
              {/* Minutos: dauphine em aço escovado, longo e fino. */}
              <g>
                <path d="M0 30 -7.5 -16 0 -194Z" fill={`url(#${id}-steel-lit)`} />
                <path d="M0 30 7.5 -16 0 -194Z" fill={`url(#${id}-steel-dim)`} />
                <path d="M0 30 -7.5 -16 0 -194 7.5 -16Z" fill="none" stroke="#111418" strokeWidth="1.1" strokeLinejoin="round" />
              </g>
              {/* Segundos: agulha dourada com contrapeso em losango. */}
              <g>
                <path d="M-.9 34 -.55 -200 0 -210 .55 -200 .9 34Z" fill="#d4af57" />
                <path d="M0 30 -6 46 0 62 6 46Z" fill="#d4af57" stroke="#3b2a0b" strokeWidth=".8" />
              </g>
            </g>
            <circle r="11.5" fill="#15181c" stroke="#d4af57" strokeWidth="1.6" />
            <circle r="6.5" fill={`url(#${id}-cap)`} />
            <circle r="1.8" fill="#15181c" />
          </g>
        </svg>
      </div>
      <figcaption>
        Horário do Acre <time ref={display}>--:--:--</time>
      </figcaption>
    </figure>
  );
}
