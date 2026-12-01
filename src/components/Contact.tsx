import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import styles from "./Contact.module.css";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="section sectionRule" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className={styles.panel}>
            <p className="eyebrow">
              <span className="eyebrowIndex">07</span>
              Contact
            </p>

            <h2 id="contact-title" className={styles.title}>
              Let&rsquo;s build something{" "}
              <span className="accentText">worth keeping.</span>
            </h2>

            <p className={styles.lede}>
              Open to conversations about internships, collaborations, or simply a good problem.
              Email is the surest way to reach me.
            </p>

            <div className={styles.emailRow}>
              <a href={`mailto:${site.email}`} className={styles.email}>
                {site.email}
              </a>
              <button
                type="button"
                className={styles.copyButton}
                onClick={copyEmail}
                aria-label={`Copy email address ${site.email}`}
              >
                {copied ? (
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Copy size={16} strokeWidth={1.7} aria-hidden="true" />
                )}
                <span aria-hidden="true">{copied ? "Copied" : "Copy"}</span>
              </button>
              <span className="srOnly" aria-live="polite">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            <div className={styles.cards}>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.card}
              >
                <span className={styles.cardIcon} aria-hidden="true">
                  <GitHubIcon size={20} />
                </span>
                <span className={styles.cardCopy}>
                  <span className={styles.cardLabel}>GitHub</span>
                  <span className={styles.cardHandle}>@{site.githubHandle}</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} className={styles.arrow} aria-hidden="true" />
              </a>

              <a
                href={site.resume}
                download="Ashish-N-Resume.pdf"
                className={styles.card}
              >
                <span className={styles.cardIcon} aria-hidden="true">
                  <FileText size={20} strokeWidth={1.6} />
                </span>
                <span className={styles.cardCopy}>
                  <span className={styles.cardLabel}>Résumé</span>
                  <span className={styles.cardHandle}>One page · PDF</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} className={styles.arrow} aria-hidden="true" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className={styles.card}
              >
                <span className={styles.cardIcon} aria-hidden="true">
                  <LinkedInIcon size={20} />
                </span>
                <span className={styles.cardCopy}>
                  <span className={styles.cardLabel}>LinkedIn</span>
                  <span className={styles.cardHandle}>Ashish N</span>
                </span>
                <ArrowUpRight size={18} strokeWidth={1.6} className={styles.arrow} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
