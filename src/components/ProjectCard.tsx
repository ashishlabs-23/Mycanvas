import { ArrowUpRight, Plus } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { Project } from "../data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { StatusChip } from "./StatusChip";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  /** Places the artwork on the right on wide screens. */
  flip?: boolean;
}

export function ProjectCard({ project, flip = false }: ProjectCardProps) {
  return (
    <article
      id={`project-${project.id}`}
      className={[
        styles.card,
        project.featured ? "" : styles.compact,
        flip ? styles.flip : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.visual} data-cursor={project.name}>
        <ProjectVisual kind={project.visual} />
        <span className={styles.visualIndex} aria-hidden="true">
          {project.index}
        </span>
      </div>

      <div className={styles.content}>
        <div className={styles.top}>
          <span className={styles.index}>Project {project.index}</span>
          <StatusChip status={project.status} />
        </div>

        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.summary}>{project.summary}</p>

        {project.note ? (
          <p className={styles.note}>
            <span className={styles.noteMark} aria-hidden="true" />
            {project.note}
          </p>
        ) : null}

        {project.details.length > 0 ? (
          <details className={styles.details}>
            <summary className={styles.summaryButton}>
              Inside the project
              <span className={styles.plus} aria-hidden="true">
                <Plus size={15} strokeWidth={1.6} />
              </span>
            </summary>
            <dl className={styles.detailList}>
              {project.details.map((detail) => (
                <div key={detail.label} className={styles.detailRow}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.text}</dd>
                </div>
              ))}
            </dl>
          </details>
        ) : null}

        <ul className={styles.tags} aria-label={`${project.name} technologies`}>
          {project.tech.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className={styles.links}>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className={link.kind === "demo" ? styles.primaryLink : styles.link}
              data-cursor={link.kind === "demo" ? "Open live" : "Open repo"}
            >
              {link.kind === "repo" ? (
                <GitHubIcon size={16} />
              ) : (
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              )}
              {link.label}
              <span className="srOnly"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
