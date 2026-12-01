import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import type { Project } from "../data/projects";
import styles from "./WorkIndex.module.css";
interface WorkIndexProps {
  projects: Project[];
}
/**
 * The project index behaves like a printed contents page that answers the
 * pointer: rows of oversized titles on hairline rules, each carrying a small
 * plate of its own artwork, with the hovered row lifting and its siblings
 * receding. The plate replaces the old cursor-following preview so phones and
 * keyboard users get the same visual.
 */
export function WorkIndex({ projects }: WorkIndexProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  return (
    <div className={styles.wrap} onPointerLeave={() => setActiveId(null)}>
      <div className={styles.captionRow} aria-hidden="true">
        <span>Index</span>
        <span>Status</span>
      </div>
      <ol className={styles.list} data-active={activeId ?? undefined}>
        {projects.map((project) => {
          const isActive = project.id === activeId;
          return (
            <li key={project.id} className={styles.item} data-active={isActive || undefined}>
              <a
                href={`#project-${project.id}`}
                className={styles.row}
                onPointerEnter={() => setActiveId(project.id)}
                onFocus={() => setActiveId(project.id)}
                onBlur={() => setActiveId(null)}
              >
                <span className={styles.num}>{project.index}</span>
                <span className={styles.thumb} aria-hidden="true">
                  <span className={styles.monogram}>{project.name.slice(0, 1)}</span>
                </span>
                <span className={styles.name}>{project.name}</span>
                <span className={styles.meta}>{project.summary.split(".")[0]}.</span>
                <span className={styles.status}>
                  <span className={styles.dot} aria-hidden="true" />
                  {project.status}
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  <ArrowDownRight size={20} strokeWidth={1.6} />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
