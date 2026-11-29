import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useMotionPaused } from "../context/MotionPreference";

interface RevealProps {
  children: ReactNode;
  /** Seconds to wait before this element animates in. */
  delay?: number;
  className?: string;
  /** Distance in pixels the element travels upward. */
  distance?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className, distance = 26 }: RevealProps) {
  const reduceMotion = useReducedMotion() || useMotionPaused();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
