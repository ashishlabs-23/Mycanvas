import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { ScrollText } from "./ScrollText";
import { SectionHeading } from "./SectionHeading";
import styles from "./About.module.css";

const glance = [
  { label: "Degree", value: "B.Tech, Computer Science" },
  { label: "Institution", value: "RNS Institute of Technology" },
  { label: "Stage", value: "Third year · Fifth semester" },
  { label: "Graduating", value: "2028" },
  { label: "Direction", value: "Still exploring" },
];

export function About() {
  return (
    <section id="about" className="section sectionRule" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          label="The person behind the code"
          title={<span id="about-title">Curiosity came before code.</span>}
          aside="2012 → now"
        />

        <div className={styles.grid}>

          <div className={styles.copy}>
            <div className={styles.professionalSummary}>
              <span className={styles.summaryLabel}>Summary</span>
              <p>
                Ashish N is a third-year, fifth-semester B.Tech Computer Science student at RNS
                Institute of Technology, graduating in 2028. He is building web applications and
                experimenting with research-oriented projects, including SplitSpace, BTCognitive,
                and Excerpt.
              </p>
            </div>
            <ScrollText
              className={styles.statement}
              accent="understand"
              text="There was a computer at home for as long as I can remember. My mother was a computer instructor, so the machine was never really a mystery — it was an invitation to look closer, take things apart and understand how they worked. That instinct still shapes the way I build software today."
            />
            <Reveal delay={0.08}>
              <div className={styles.columns}>
                <p>
                  School in Kollegal gave me an early mix of mathematics, drawing, cricket and
                  freestyle dance. Two years in the hostel at Srirangapatna Cambridge PU College
                  taught me something different: how to stay focused, adapt when plans change and
                  keep moving forward. I had been working towards a medical seat; when that path
                  changed, KCET brought me to RNSIT and Computer Science — a direction that fits
                  the way I naturally think: curious, analytical and eager to build.
                </p>
                <p>
                  Now, in my third year and fifth semester at RNS Institute of Technology, I am
                  turning that curiosity into working projects and learning how software behaves
                  beyond the classroom. I like problems that take a while, ideas that reward
                  patience and products that are useful to real people. I would rather ship
                  something{" "}
                  <strong className="accentText">honest</strong> than something that only looks
                  impressive — and every project is a chance to make the next one sharper.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <ul className={styles.glance} aria-label="At a glance">
            {glance.map((item) => (
              <li key={item.label} className={styles.glanceItem}>
                <span className={styles.glanceLabel}>{item.label}</span>
                <span className={styles.glanceValue}>{item.value}</span>
              </li>
            ))}
          </ul>
          <div className={styles.glanceLink}>
            <a href={site.github} target="_blank" rel="noreferrer noopener">
              GitHub
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
