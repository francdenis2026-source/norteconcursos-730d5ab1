/**
 * Palavra rotativa do hero público, inspirada no RotatingText do react-bits.
 * O valor inicial é a primeira palavra (SSR sem divergência), a palavra fica
 * no fim da frase para nada se deslocar depois dela, e com reduced-motion
 * vira lista estática.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function RotatingText({
  words,
  interval = 2600,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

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
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={words[index]}
            className="nh-rotator__word"
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-105%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.span
        aria-hidden="true"
        className="nh-rotator__line"
        key={`line-${index}`}
        initial={{ transform: "scaleX(0)" }}
        animate={{ transform: "scaleX(1)" }}
        transition={{ duration: interval / 1000, ease: "linear" }}
      />
    </span>
  );
}
