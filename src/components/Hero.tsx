import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useMotionReduced } from "../context/MotionPreference";
import { HeroPortrait } from "./HeroPortrait";
import styles from "./Hero.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useMotionReduced();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.05, delay, ease: EASE },
        };

  const mask = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { y: "110%" },
          animate: { y: "0%" },
          transition: { duration: 1.15, delay, ease: EASE },
        };

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <HeroPortrait />
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.fade} aria-hidden="true" />

      <div className={styles.frame}>
        <motion.div className={styles.topline} {...rise(0.1)}>
          <span>
            <i className={styles.liveDot} aria-hidden="true" />
            Third-year Computer Science
          </span>
          <span>RNSIT, Bengaluru · Class of 2028</span>
        </motion.div>

        <motion.div className={styles.side} {...rise(0.35)} aria-hidden="true">
          <span className={styles.sideIndex}>01 / Presence</span>
          <span className={styles.sideList}>
            Engineering
            <br />
            Education
            <br />
            Curiosity
          </span>
        </motion.div>

        <div className={styles.content}>
          <motion.span className={styles.kicker} {...rise(0.3)}>
            B.Tech Computer Science · 2024—2028
          </motion.span>

          <h1 id="hero-title" className={styles.name}>
            <span className={styles.nameMask}>
              <motion.span className={styles.nameLine} {...mask(0.18)}>
                Ashish <em>N.</em>
              </motion.span>
            </span>
          </h1>

          <motion.div className={styles.description} {...rise(0.5)}>
            <p>
              I build small, useful things for the web.
              <br />
              Still working out what comes next.
            </p>

            <div className={styles.actions}>
              <a className={styles.pill} href="#work">
                Explore my work
                <ArrowDown size={16} strokeWidth={1.9} aria-hidden="true" />
              </a>
              <a className={styles.textLink} href="#contact">
                Start a conversation
                <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div className={styles.bottom} {...rise(0.6)}>
          <a href="#about" className={styles.scroll}>
            <span className={styles.scrollLine} aria-hidden="true" />
            Scroll to discover
            <ArrowDown size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <span className={styles.bottomMid}>Kollegal → Bengaluru</span>
          <span className={styles.edition}>An ongoing exploration ↗</span>
        </motion.div>
      </div>
    </section>
  );
}
