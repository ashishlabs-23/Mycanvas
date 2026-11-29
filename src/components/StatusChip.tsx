import type { ProjectStatus } from "../data/projects";
import styles from "./StatusChip.module.css";

const toneByStatus: Record<ProjectStatus, string> = {
  Completed: styles.done,
  "Ongoing research": styles.live,
  "In progress": styles.live,
  Experimental: styles.quiet,
};

export function StatusChip({ status }: { status: ProjectStatus }) {
  return (
    <span className={`${styles.chip} ${toneByStatus[status]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {status}
    </span>
  );
}
