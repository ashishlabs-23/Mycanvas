import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { Mark } from "./Mark";
import { DisplayGroups, ThemeToggle } from "./Settings";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./Navigation.module.css";

const sectionIds = navItems.map((item) => item.id);

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const reduceMotion = useMotionReduced();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const overlay = document.getElementById("mobile-menu");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !overlay) return;

      const focusable = Array.from(
        overlay.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [open]);

  return (
    <header className={styles.header} data-open={open || undefined}>
      <motion.div
        className={styles.progress}
        style={{ scaleX: reduceMotion ? 0 : progress }}
        aria-hidden="true"
      />

      <div className={`${styles.bar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          <a href="#top" className={styles.brand} aria-label="Ashish N — back to top">
            <Mark size={30} className={styles.mark} />
            <span className={styles.brandName}>{site.name}</span>
          </a>

          <nav aria-label="Primary" className={styles.desktopNav}>
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={styles.navLink}
                    data-active={active === item.id || undefined}
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    <span className={styles.navIndex} aria-hidden="true">
                      {item.index}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <ThemeToggle className={styles.themeToggle} />
            <a className={styles.cta} href={`mailto:${site.email}`}>
              Say hello
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className={`container ${styles.overlayTop}`}>
              <a href="#top" className={styles.brand} onClick={() => setOpen(false)}>
                <Mark size={30} className={styles.mark} />
                <span className={styles.brandName}>{site.name}</span>
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.menuButton}
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X size={24} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className={`container ${styles.overlayNav}`}>
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduceMotion ? 0 : 0.08 + i * 0.05,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      className={styles.overlayLink}
                      onClick={() => setOpen(false)}
                    >
                      <span className={styles.overlayIndex}>{item.index}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className={`container ${styles.overlayFoot}`}>
              <div className={styles.overlayDisplay}>
                <p className={styles.overlayDisplayTitle}>Display</p>
                <DisplayGroups />
              </div>
              <a href={`mailto:${site.email}`} className={styles.overlayEmail}>
                {site.email}
              </a>
              <div className={styles.overlaySocials}>
                <a href={site.github} target="_blank" rel="noreferrer noopener">
                  GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={site.linkedin} target="_blank" rel="noreferrer noopener">
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={site.resume} download="Ashish-N-Resume.pdf">
                  Résumé <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
