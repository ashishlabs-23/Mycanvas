import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useMotionPaused } from "../context/MotionPreference";
import { HeroPhoto } from "./HeroPhoto";
import styles from "./Hero.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion() || useMotionPaused();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay, ease: EASE },
        };

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <HeroPhoto />

      <div className={`container ${styles.top}`}>
        <motion.p className={`eyebrow ${styles.eyebrow}`} {...rise(0.05)}>
          Portfolio — 2026
        </motion.p>
        <motion.p className={styles.topMeta} {...rise(0.1)}>
          B.Tech Computer Science <span aria-hidden="true">/</span> RNSIT{" "}
          <span aria-hidden="true">/</span> Class of 2028
        </motion.p>
      </div>

      <div className={`container ${styles.content}`}>
        <motion.h1 id="hero-title" className={styles.name} {...rise(0.16)}>
          Ashish N<span className={styles.dot}>.</span>
        </motion.h1>

        <div className={styles.row}>
          <motion.p className={styles.lead} {...rise(0.28)}>
            Computer Science student exploring ideas and building useful things.
          </motion.p>

          <motion.div className={styles.actions} {...rise(0.34)}>
            <a className="btn btnPrimary" href="#work">
              Explore my work
              <ArrowDown size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <a className="btn btnGhost" href="#contact">
              Get in touch
              <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div className={styles.metaRow} {...rise(0.42)}>
          <div className={styles.socials}>
            <a href={site.github} target="_blank" rel="noreferrer noopener">
              <GitHubIcon size={15} />
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer noopener">
              <LinkedInIcon size={15} />
              LinkedIn
            </a>
          </div>

          <a href="#about" className={styles.scroll}>
            <span className={styles.scrollLine} aria-hidden="true" />
            Scroll to explore
          </a>
        </motion.div>
      </div>
    </section>
  );
}
