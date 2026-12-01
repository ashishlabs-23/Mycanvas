import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { Reveal } from "./Reveal";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
}

export function SectionHeading({ index, label, title, lede, aside }: SectionHeadingProps) {
  const reduceMotion = useMotionReduced();
  // The heading is what gets watched, not the clipped line inside it: a line
  // translated fully outside its mask has no intersection area of its own, so
  // it would never report itself visible and the title would stay hidden.
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: "0px 0px -12% 0px" });

  return (
    <Reveal>
      <div className={styles.heading}>
        <p className="eyebrow">
          <span className="eyebrowIndex">{index}</span>
          {label}
        </p>
        <div className={styles.row}>
          <h2 ref={titleRef} className={styles.title}>
            <span className={styles.titleMask}>
              <motion.span
                className={styles.titleLine}
                initial={reduceMotion ? false : { y: "108%" }}
                animate={{ y: titleInView || reduceMotion ? "0%" : "108%" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                {title}
              </motion.span>
            </span>
          </h2>
          {aside ? <div className={styles.aside}>{aside}</div> : null}
        </div>
        {lede ? <p className={styles.lede}>{lede}</p> : null}
      </div>
    </Reveal>
  );
}
