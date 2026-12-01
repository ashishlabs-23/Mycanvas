import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./Cursor.module.css";

/**
 * A dot that tracks the pointer exactly, and a ring that trails it on a spring.
 * Anything carrying data-cursor="Label" grows the ring and prints the label,
 * so the cursor explains what a click will do before the click happens.
 * Pointer-fine devices only: touch users never see it.
 */
export function Cursor() {
  const reduceMotion = useMotionReduced();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });

  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = (event.target as Element | null)?.closest?.("[data-cursor]");
      // An empty attribute means "react, but print nothing" — used on buttons,
      // where a label would sit on top of the button's own words.
      const next = target ? target.getAttribute("data-cursor") ?? "" : null;
      setLabel((current) => (current === next ? current : next));
    };

    const leave = () => setLabel(null);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    document.addEventListener("pointerleave", leave);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const hovering = label !== null;
  const expanded = Boolean(label);

  return (
    <div className={styles.layer} aria-hidden="true">
      <motion.div
        className={styles.ring}
        style={{ x: reduceMotion ? x : ringX, y: reduceMotion ? y : ringY }}
        animate={{
          width: expanded ? 76 : hovering ? 52 : down ? 26 : 34,
          height: expanded ? 76 : hovering ? 52 : down ? 26 : 34,
          opacity: hovering ? 1 : 0.55,
          borderColor: hovering ? "rgba(232,199,154,0.95)" : "rgba(232,199,154,0.65)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        <motion.span
          className={styles.label}
          animate={{ opacity: expanded ? 1 : 0, scale: expanded ? 1 : 0.7 }}
          transition={{ duration: 0.18 }}
        >
          {label}
        </motion.span>
      </motion.div>

      <motion.div
        className={styles.dot}
        style={{ x, y }}
        animate={{ scale: expanded ? 0 : hovering ? 0.4 : down ? 0.6 : 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </div>
  );
}
