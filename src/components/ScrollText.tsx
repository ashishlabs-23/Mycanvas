import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useAppearance } from "../context/Appearance";
import { useMotionReduced } from "../context/MotionPreference";

interface ScrollTextProps {
  text: string;
  /** Words that carry emphasis and stay at full strength. */
  accent?: string;
  className?: string;
}

function Word({
  progress,
  range,
  accent,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
  children: string;
}) {
  const { theme } = useAppearance();
  // Paper needs more opaque ink than graphite needs opaque off-white. Accent
  // words stay fully readable on paper instead of fading to a pale gold.
  const floor = theme === "light" ? (accent ? 1 : 0.65) : (accent ? 0.7 : 0.5);
  const opacity = useTransform(progress, range, [floor, 1]);
  return (
    <motion.span
      className={accent ? "accentText" : undefined}
      style={{ opacity, display: "inline-block" }}
    >
      {children}
    </motion.span>
  );
}

/**
 * The paragraph lights up word by word as it crosses the viewport, so the eye
 * is pulled through the sentence at reading speed instead of meeting a block
 * of grey text. The words are always in the DOM for search engines and screen
 * readers; only their opacity changes.
 */
export function ScrollText({ text, accent, className }: ScrollTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useMotionReduced();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.45"],
  });

  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {reduceMotion
        ? text
        : words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <Word
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
                accent={Boolean(accent) && word.startsWith(accent as string)}
              >
                {word}
              </Word>
              {i < words.length - 1 ? " " : null}
            </Fragment>
          ))}
    </p>
  );
}
