import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import styles from "./Education.module.css";

interface LedgerEntry {
  title: string;
  description: string;
  status: string;
}

const ledger: LedgerEntry[] = [
  {
    title: "Workshop — Git & GitHub",
    description: "Version control, branching and the everyday workflow of sharing code.",
    status: "Attended",
  },
  {
    title: "Workshop — Generative AI",
    description: "How generative models work, and where they are useful in practice.",
    status: "Attended",
  },
  {
    title: "Samsung AI programme",
    description: "Model training, generative AI and machine-learning algorithms.",
    status: "Details to be added",
  },
  {
    title: "NPTEL — three courses",
    description: "Online coursework taken alongside the degree.",
    status: "Titles to be added",
  },
];

export function Education() {
  // Where "now" sits on the 2022 → 2028 axis.
  const axisStart = Date.UTC(2022, 5, 1);
  const axisEnd = Date.UTC(2028, 5, 1);
  const nowPercent = Math.min(
    100,
    Math.max(0, ((Date.now() - axisStart) / (axisEnd - axisStart)) * 100),
  );

  return (
    <section id="education" className="section sectionRule" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          index="05"
          label="Education & learning"
          title={<span id="education-title">Studying, and learning outside the syllabus.</span>}
          lede="The degree gives the structure. Workshops, online courses and projects do the rest."
        />

        <div className={styles.ruler} aria-hidden="true">
          <div className={styles.rulerLabels}>
            <span className={styles.puLabel}>PU · Srirangapatna Cambridge</span>
            <span className={styles.degreeLabel}>B.Tech · RNSIT · KCET</span>
          </div>
          <div className={styles.rulerTrack}>
            <span className={styles.rulerPu} />
            <span className={styles.rulerFill} />
            <span
              className={styles.rulerNow}
              // Positioned from the calendar rather than a hard-coded percentage,
              // so the marker stays truthful as the years pass.
              style={{ left: `${nowPercent}%` }}
            >
              <span className={styles.nowDot} />
              <span className={styles.nowLabel}>Now · fifth semester</span>
            </span>
          </div>
          <div className={styles.ticks}>
            {["2022", "2023", "2024", "2025", "2026", "2027", "2028"].map((year) => (
              <span key={year} className={styles.tick}>
                <span className={styles.tickMark} />
                {year}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          <Reveal>
            <div className={styles.degree}>
              <p className={styles.cardEyebrow}>Currently studying</p>
              <h3 className={styles.degreeTitle}>B.Tech in Computer Science</h3>
              <p className={styles.school}>RNS Institute of Technology</p>
              <p className={styles.degreeNote}>
                No fixed specialisation yet — the direction is still open, and that is deliberate.
              </p>

              <dl className={styles.stats}>
                <div className={styles.stat}>
                  <dt>Stage</dt>
                  <dd>Third year · Fifth semester</dd>
                </div>
                <div className={styles.stat}>
                  <dt>Expected graduation</dt>
                  <dd>2028</dd>
                </div>
                <div className={styles.stat}>
                  <dt>Admitted through</dt>
                  <dd>KCET</dd>
                </div>
                <div className={styles.stat}>
                  <dt>Direction</dt>
                  <dd>Still exploring</dd>
                </div>
              </dl>

              <span className={styles.ghostYear} aria-hidden="true">
                2028
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className={styles.ledger}>
              <p className={styles.ledgerLabel}>Learning ledger</p>
              <ul className={styles.ledgerList}>
                {ledger.map((entry) => (
                  <li key={entry.title} className={styles.ledgerItem}>
                    <div className={styles.ledgerCopy}>
                      <p className={styles.itemTitle}>{entry.title}</p>
                      <p className={styles.itemDesc}>{entry.description}</p>
                    </div>
                    <span
                      className={
                        entry.status === "Attended" ? styles.tagDone : styles.tagPending
                      }
                    >
                      {entry.status}
                    </span>
                  </li>
                ))}
              </ul>
              <p className={styles.ledgerNote}>
                Course titles, dates and certificate details will be added here once they are
                confirmed — no stand-ins.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
