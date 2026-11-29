import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import type { Variants } from "motion/react";
import { milestones } from "../data/journey";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./Journey.module.css";

const total = milestones.length;

/** Each milestone arrives as a whole, then its parts settle one after another. */
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 72, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 16,
      mass: 0.9,
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 180, damping: 20 },
  },
};

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const reduceMotion = useMotionReduced();
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 75%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  /*
   * The counter follows the entry that is actually being read, not a share of
   * the list's height: the last entry whose head has crossed the reading line
   * (42% down the viewport) is the current one. Entries differ in length, so a
   * percentage mapping drifts out of step with the description beside it.
   */
  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.42;
      let next = 0;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= line) next = i;
      });
      setIndex((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const current = milestones[index];

  return (
    <section id="journey" className="section sectionRule" aria-labelledby="journey-title">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.rail}>
            <div className={styles.sticky}>
              <p className="eyebrow">
                <span className="eyebrowIndex">02</span>
                Journey
              </p>
              <h2 id="journey-title" className={styles.title}>
                A path still unfolding.
              </h2>
              <p className={styles.lede}>
                From a computer at home to a third-year engineering student — the moments that
                shaped the direction, and the open end of the story.
              </p>

              <div className={styles.readout} aria-hidden="true">
                <p className={styles.counter}>
                  <motion.span
                    key={index}
                    className={styles.counterNow}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.span>
                  <span className={styles.counterTotal}>/ {String(total).padStart(2, "0")}</span>
                </p>
                <div className={styles.bar}>
                  <motion.span
                    className={styles.barFill}
                    style={{ scaleX: reduceMotion ? scrollYProgress : progress }}
                  />
                </div>
                <motion.p
                  key={current.id}
                  className={styles.currentMarker}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {current.marker}
                </motion.p>
              </div>
            </div>
          </div>

          <ol className={styles.list} ref={listRef}>
            <li className={styles.railLine} aria-hidden="true">
              <motion.span
                className={styles.railFill}
                style={{ scaleY: reduceMotion ? scrollYProgress : progress }}
              />
            </li>

            {milestones.map((milestone, i) => (
              <li
                key={milestone.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={[styles.item, milestone.open ? styles.open : ""]
                  .filter(Boolean)
                  .join(" ")}
                data-current={i === index || undefined}
              >
                <motion.div
                  className={styles.itemInner}
                  variants={reduceMotion ? undefined : itemVariants}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView={reduceMotion ? undefined : "show"}
                  viewport={{ once: false, amount: 0.3, margin: "0px 0px -6% 0px" }}
                >
                  <motion.div className={styles.itemHead} variants={childVariants}>
                    <span className={styles.marker}>{milestone.marker}</span>
                    <motion.span
                      className={styles.node}
                      aria-hidden="true"
                      animate={{ scale: i === index ? 1.45 : 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    />
                  </motion.div>
                  <motion.h3 className={styles.itemTitle} variants={childVariants}>
                    {milestone.title}
                  </motion.h3>
                  <motion.p className={styles.body} variants={childVariants}>
                    {milestone.body}
                  </motion.p>
                  {milestone.tags ? (
                    <motion.ul className={styles.tags} variants={childVariants}>
                      {milestone.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </motion.ul>
                  ) : null}
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
