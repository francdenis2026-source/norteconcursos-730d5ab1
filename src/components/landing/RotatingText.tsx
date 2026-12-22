/**
 * Transição editorial por dissolução, sem movimento vertical.
 * O valor inicial é a primeira palavra (SSR sem divergência), a palavra fica
 * em uma área de largura estável, e com reduced-motion
 * vira lista estática.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function RotatingText({
  words,
  interval = 3400,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  // O servidor não conhece essa preferência: usá-la na primeira renderização fazia o React
  // descartar a página pronta e desenhar tudo de novo.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduced = mounted && prefersReduced;

  useEffect(() => {
    if (reduced || words.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, interval);
    return () => window.clearInterval(timer);
  }, [reduced, words.length, interval]);

  if (words.length < 2) return <span className={className}>{words[0]}</span>;

  if (reduced) return <span className={className}>{words.join(", ")}</span>;

  return (
    <span className={`nh-rotator ${className ?? ""}`} aria-label={words.join(", ")}>
      {/* Todas as palavras reservam a mesma largura: nada se desloca na troca. */}
      <span className="nh-rotator__slot" aria-hidden="true">
        {words.map((w) => (
          <span key={w} className="nh-rotator__ghost">{w}</span>
        ))}
        <AnimatePresence mode="sync" initial={false}>
          <motion.span
            key={words[index]}
            className="nh-rotator__word"
            initial={{ opacity: 0, filter: "blur(3px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(3px)" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
