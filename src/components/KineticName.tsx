import { motion } from "motion/react";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./KineticName.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

interface KineticNameProps {
  /** Printed in roman, then the surname set in italic. */
  first: string;
  last: string;
  delay?: number;
}

/**
 * The name is set one letter at a time so it can rise out of its own line and
 * answer the pointer: each letter leans up as it is passed over, which makes
 * the headline feel like an object rather than a picture of one.
 */
export function KineticName({ first, last, delay = 0.2 }: KineticNameProps) {
  const reduceMotion = useMotionReduced();

  const letters = (text: string, offset: number, italic = false) =>
    Array.from(text).map((char, i) =>
      char === " " ? (
        <span key={`${text}-space-${i}`} className={styles.space} aria-hidden="true" />
      ) : (
        <span key={`${text}-${i}`} className={styles.mask} aria-hidden="true">
          <motion.span
            className={`${styles.letter} ${italic ? styles.italic : ""}`}
            initial={reduceMotion ? false : { y: "115%", rotate: 7 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{
              duration: 1.05,
              delay: delay + (offset + i) * 0.045,
              ease: EASE,
            }}
            whileHover={reduceMotion ? undefined : { y: "-0.075em", scale: 1.035 }}
          >
            {char}
          </motion.span>
        </span>
      ),
    );

  return (
    <span className={styles.name}>
      <span className={styles.srOnly}>
        {first} {last}
      </span>
      <span className={styles.word}>{letters(first, 0)}</span>
      <span className={styles.word}>{letters(last, first.length, true)}</span>
    </span>
  );
}
