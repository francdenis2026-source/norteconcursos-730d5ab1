import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Troca apenas a opacidade, reservando a largura de todos os cargos. */
export function RotatingText({
  words,
  interval = 4000,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced || !visible || words.length < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % words.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [reduced, visible, words.length, interval]);

  if (words.length < 2) return <span className={className}>{words[0]}</span>;
  if (reduced) return <span className={className}>{words.join(", ")}</span>;

  return (
    <span className={className} aria-label={words.join(", ")} ref={ref}>
      <span className="nh-role-stack" aria-hidden="true">
        {words.map((word, i) => (
          <span key={word} data-current={i === index % words.length || undefined}>{word}</span>
        ))}
      </span>
    </span>
  );
}
