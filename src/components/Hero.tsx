import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, FileDown } from "lucide-react";
import { useMotionReduced } from "../context/MotionPreference";
import { HeroPortrait } from "./HeroPortrait";
import { KineticName } from "./KineticName";
import { Magnetic } from "./Magnetic";
import { Clock } from "./Clock";
import { site } from "../data/site";
import styles from "./Hero.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useMotionReduced();
  const heroRef = useRef<HTMLElement>(null);

  // The type block drifts up and softens as the portrait dissolves behind it.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.1]);
  // The footer line must not surface above the nav pill as the hero leaves.
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.06, 0.14], [1, 0.5, 0]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.05, delay, ease: EASE },
        };

  return (
    <section id="top" ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <HeroPortrait />
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.fade} aria-hidden="true" />

      <motion.div
        className={styles.frame}
        style={reduceMotion ? undefined : { y: frameY }}
      >
        <motion.div className={styles.topline} {...rise(0.1)}>
          <a href="#contact" className={styles.available} data-cursor="">
            <i className={styles.liveDot} aria-hidden="true" />
            Open to internship conversations
            <ArrowUpRight size={11} strokeWidth={2} aria-hidden="true" />
          </a>
          <span className={styles.topRight}>
            <Clock />
            <span className={styles.topSep} aria-hidden="true" />
            RNSIT, Bengaluru · Class of 2028
          </span>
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

        <motion.div
          className={styles.content}
          style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <h1 id="hero-title" className={styles.name}>
            <KineticName first="Ashish" last="N" delay={0.22} />
          </h1>

          <motion.div className={styles.description} {...rise(0.62)}>
            <p>
              Third-year computer science student at RNSIT, Bengaluru. I am curious by nature,
              enjoy connecting with people, and like travelling to see new places.
            </p>

            <div className={styles.actions}>
              <Magnetic strength={7}>
                <a className={styles.pill} href="#work" data-cursor="">
                  Explore my work
                  <ArrowDown size={16} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={5}>
                <a className={styles.textLink} href="#contact" data-cursor="">
                  Start a conversation
                  <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </Magnetic>
              <a
                className={styles.textLink}
                href={site.resume}
                download="Ashish-N-Resume.pdf"
                data-cursor=""
              >
                Résumé
                <FileDown size={14} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.bottom}
          {...rise(0.72)}
          style={reduceMotion ? undefined : { opacity: bottomOpacity }}
        >
          <a href="#about" className={styles.scroll} data-cursor="">
            <span className={styles.scrollLine} aria-hidden="true" />
            Scroll to discover
            <ArrowDown size={13} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <span className={styles.bottomMid}>Kollegal → Bengaluru</span>
          <span className={styles.edition}>An ongoing exploration ↗</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
