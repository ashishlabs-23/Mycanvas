import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { useMotionReduced } from "../context/MotionPreference";
import { HeroPhoto } from "./HeroPhoto";
import styles from "./Hero.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useMotionReduced();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, delay, ease: EASE },
        };

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <HeroPhoto />

      <div className={`container ${styles.frame}`}>
        <div className={styles.topRow}>
          <motion.p className={styles.tag} {...rise(0.05)}>
            <span className={styles.tagDot} aria-hidden="true" />
            Computer science student
          </motion.p>
          <motion.p className={`${styles.tag} ${styles.tagRight}`} {...rise(0.1)}>
            Karnataka, India <span aria-hidden="true">·</span> Class of 2028
          </motion.p>
        </div>

        <motion.div className={styles.side} {...rise(0.3)} aria-hidden="true">
          <p className={styles.sideIndex}>
            <span>01</span> / Presence
          </p>
          <p className={styles.sidePlus}>+</p>
          <ul className={styles.sideList}>
            <li>Engineering</li>
            <li>Education</li>
            <li>Curiosity</li>
          </ul>
        </motion.div>

        <div className={styles.center}>
          <motion.p className={styles.kicker} {...rise(0.16)}>
            A human perspective on technology
          </motion.p>

          <motion.h1 id="hero-title" className={styles.name} {...rise(0.22)}>
            Ashish N<span className={styles.dot}>.</span>
          </motion.h1>

          <motion.p className={styles.lead} {...rise(0.34)}>
            Computer Science student exploring ideas and building useful things.
          </motion.p>

          <motion.div className={styles.actions} {...rise(0.4)}>
            <a className="btn btnPrimary" href="#work">
              Explore my work
              <ArrowDown size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <a className="btn btnGhost" href="#contact">
              Start a conversation
              <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div className={styles.bottomRow} {...rise(0.48)}>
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
            Scroll to discover
          </a>

          <p className={styles.since}>B.Tech CS · RNSIT · 2024—2028</p>
        </motion.div>
      </div>
    </section>
  );
}
