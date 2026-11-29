import { skillFootnote, skillGroups } from "../data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import styles from "./Skills.module.css";

const stack = skillGroups.flatMap((group) =>
  group.skills.map((skill) => ({ ...skill, group: group.label })),
);

export function Skills() {
  return (
    <section id="skills" className="section sectionRule" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          index="04"
          label="Skills"
          title={<span id="skills-title">What I work with today.</span>}
          lede="A deliberately short list. These are the languages and fundamentals I actually use in coursework and projects, described in plain terms."
          aside="Self-reported levels"
        />

        <Reveal>
          <div className={styles.ledger} role="list" aria-label="Skills and current levels">
            <div className={styles.head} aria-hidden="true">
              <span>No.</span>
              <span>Tool</span>
              <span>Level</span>
            </div>
            {skillGroups.map((group) => (
              <div key={group.id} className={styles.groupBlock}>
                <p className={styles.groupLabel}>
                  {group.label}
                  <span className={styles.groupCaption}>{group.caption}</span>
                </p>
                {group.skills.map((skill) => {
                  const position = stack.findIndex(
                    (entry) => entry.name === skill.name && entry.group === group.label,
                  );
                  return (
                    <div
                      key={skill.name}
                      role="listitem"
                      className={styles.row}
                      data-level={skill.level}
                    >
                      <span className={styles.num}>{String(position + 1).padStart(2, "0")}</span>
                      <span className={styles.name}>{skill.name}</span>
                      <span className={styles.level}>
                        <span className={styles.levelDot} aria-hidden="true" />
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <div className={styles.set} key={copy}>
              {stack.map((skill) => (
                <span className={styles.word} key={`${copy}-${skill.name}`}>
                  {skill.name}
                  <span className={styles.sep}>·</span>
                </span>
              ))}
              <span className={styles.word}>
                still learning
                <span className={styles.sep}>·</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <Reveal>
          <p className={styles.footnote}>{skillFootnote}</p>
        </Reveal>
      </div>
    </section>
  );
}
