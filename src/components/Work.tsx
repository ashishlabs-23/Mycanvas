import { Flag } from "lucide-react";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { WorkIndex } from "./WorkIndex";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import styles from "./Work.module.css";

const featured = projects.filter((project) => project.featured);
const experiments = projects.filter((project) => !project.featured);

export function Work() {
  return (
    <section id="work" className="section sectionRule" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          index="03"
          label="Selected projects"
          title={<span id="work-title">Built to be used, not just shown.</span>}
          lede="Each project started with a real problem or a question I wanted answered. The status on every card is current — including the parts that are still open."
          aside="03 featured · 01 experiment"
        />

        <Reveal>
          <WorkIndex projects={projects} />
        </Reveal>
        <div className={styles.featured}>
          <Reveal>
            <div className={styles.expHead}>
              <h3 className={styles.expLabel}>Case notes</h3>
              <p className={styles.expNote}>The problem, the build, and where each one stands.</p>
            </div>
          </Reveal>
          {featured.map((project, index) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} flip={index % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <div className={styles.experiments}>
          <Reveal>
            <div className={styles.expHead}>
              <h3 className={styles.expLabel}>Experiments &amp; learning</h3>
              <p className={styles.expNote}>Smaller things made to learn, not to launch.</p>
            </div>
          </Reveal>
          {experiments.map((project) => (
            <Reveal key={project.id} delay={0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <aside className={styles.sih} aria-label="Smart India Hackathon update">
            <span className={styles.sihIcon} aria-hidden="true">
              <Flag size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className={styles.sihTitle}>Also this cycle — Smart India Hackathon</p>
              <p className={styles.sihBody}>
                A project has been submitted to the SIH portal. The results are still pending, and
                the details will be added here once they are confirmed.
              </p>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
