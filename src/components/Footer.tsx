import { ArrowUp, Pause, Play } from "lucide-react";
import { site } from "../data/site";
import { useMotionPreference } from "../context/MotionPreference";
import { Mark } from "./Mark";
import { Settings } from "./Settings";
import styles from "./Footer.module.css";

export function Footer() {
  const { reduced, toggle, preference, systemReduced } = useMotionPreference();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandBlock}>
          <a href="#top" className={styles.brand} aria-label={`${site.name} — back to top`}>
            <Mark size={28} className={styles.mark} />
            <span>{site.name}</span>
          </a>
          <p className={styles.line}>Still exploring. Still building.</p>
        </div>

        <div className={styles.meta}>
          <div className={styles.controls}>
            <Settings
              className={styles.displayTrigger}
              panelClassName={styles.displayPanel}
              label
              placement="up"
            />
            <button
            type="button"
            className={styles.motion}
            onClick={toggle}
            aria-pressed={reduced}
            title={
              reduced && systemReduced && preference === "auto"
                ? "Your device asks for reduced motion. Turn it on to see the scroll effects."
                : reduced
                  ? "Play the scroll animations again"
                  : "Stop the scroll animations"
            }
          >
            {reduced ? (
              <Play size={12} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Pause size={12} strokeWidth={2} aria-hidden="true" />
            )}
            {reduced ? "Turn motion on" : "Pause motion"}
            </button>
          </div>
          <p className={styles.copy}>© 2026 {site.name}. Built and maintained by me.</p>
          <a href={site.resume} className={styles.resume} download="Ashish-N-Resume.pdf">
            Résumé
          </a>
          <a href="#top" className={styles.top}>
            Back to top
            <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
