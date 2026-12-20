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
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden="true"
          className="nh-rotator__word"
          initial={{ opacity: 0.5, y: 14, filter: "blur(3px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0.5, y: -14, filter: "blur(3px)" }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
      <motion.span
        aria-hidden="true"
        className="nh-rotator__line"
        key={`line-${index}`}
        initial={{ transform: "scaleX(0)" }}
        animate={{ transform: "scaleX(1)" }}
        transition={{ duration: 0.3, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
      />
    </span>
  );
}
