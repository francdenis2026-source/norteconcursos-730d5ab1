/**
 * Palavra rotativa do hero público, adaptada do RotatingText do react-bits
 * (MIT). O valor inicial é sempre a primeira palavra (SSR sem divergência),
 * a palavra rotacionada fica no fim da linha para nada se deslocar depois
 * dela, e com reduced-motion vira uma lista estática.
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
    <span className={className} aria-label={words.join(", ")}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden="true"
          className="nh-hero__roles-word"
          initial={{ opacity: 0.6, y: "60%", filter: "blur(2px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0.6, y: "-60%", filter: "blur(2px)" }}
          transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
          style={{ display: "inline-block" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
