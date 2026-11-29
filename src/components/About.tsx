import { ArrowUpRight } from "lucide-react";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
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
          <Reveal className={styles.figureWrap}>
            <figure className={styles.figure}>
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Ashish N"
                width={720}
                height={1280}
                loading="lazy"
                decoding="async"
              />
              <figcaption className={styles.caption}>
                <span>Fig. 02</span>
                <span>Ashish N</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className={styles.copy}>
            <Reveal>
              <p className={styles.statement}>
                There was a computer at home for as long as I can remember. My mother was a
                computer instructor, so the machine was never really a mystery — more a thing I
                wanted to open up and understand. That is still roughly how I approach software.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className={styles.columns}>
                <p>
                  School in Kollegal was mathematics first — my favourite subject — with drawing,
                  cricket at the ground nearby and free-style dance classes filling the rest. Then
                  came two years in the hostel at Srirangapatna Cambridge PU College, working
                  towards a medical seat, with most of those activities falling away and badminton
                  taking their place. The medical seat did not come; KCET brought me to RNSIT for
                  Computer Science instead.
                </p>
                <p>
                  Now I am in my third year at RNS Institute of Technology, in the fifth semester,
                  building projects to find out how software behaves outside a classroom. I like
                  problems that take a while, and I would rather ship something{" "}
                  <strong className="accentText">honest</strong> than something that only looks
                  impressive.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <dl className={styles.glance} aria-label="At a glance">
            {glance.map((item) => (
              <div key={item.label} className={styles.glanceItem}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <div className={styles.glanceLink}>
              <a href={site.github} target="_blank" rel="noreferrer noopener">
                GitHub
                <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
