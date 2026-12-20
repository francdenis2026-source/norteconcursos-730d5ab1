/**
 * Contagem animada nos números do painel, adaptada do CountUp do react-bits
 * (MIT — reference/react-bits/src/ts-tailwind/TextAnimations/CountUp).
 * Modo "count" apenas: o valor final é sempre o texto renderizado (SSR sem
 * flash, leitor de tela lê o valor real) e a animação é puramente visual.
 */
import { animate, useInView, useReducedMotion } from "motion/react";
import * as React from "react";

const nf = new Intl.NumberFormat("pt-BR");

export function CountUp({
  to,
  suffix,
  decimals = 0,
  duration = 1.1,
  className,
}: {
  to: number;
  suffix?: string | undefined;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-24px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = React.useState(() => nf.format(to));

  React.useEffect(() => {
    const staticText = `${nf.format(Number(to.toFixed(decimals)))}${suffix ?? ""}`;
    if (reduced || !inView || !Number.isFinite(to)) {
      setShown(staticText);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (value) => {
        setShown(`${nf.format(Number(value.toFixed(decimals)))}${suffix ?? ""}`);
      },
      onComplete: () => setShown(staticText),
    });
    return () => controls.stop();
  }, [to, suffix, decimals, duration, inView, reduced]);

  return (
    <span ref={ref} className={className} aria-label={`${nf.format(Number(to.toFixed(decimals)))}${suffix ?? ""}`}>
      <span aria-hidden="true" className="tabular-nums">{shown}</span>
    </span>
  );
}
