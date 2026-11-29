import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import type { Project } from "../data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./WorkIndex.module.css";

interface WorkIndexProps {
  projects: Project[];
}

/**
 * The project index behaves like a printed contents page that answers the
 * pointer: rows of oversized titles on hairline rules, with the hovered
 * project's artwork trailing the cursor on a spring.
 */
export function WorkIndex({ projects }: WorkIndexProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduceMotion = useMotionReduced();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.55 });
  const y = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.55 });
  const listRef = useRef<HTMLOListElement>(null);

  const active = projects.find((project) => project.id === activeId) ?? null;

  const track = (clientX: number, clientY: number) => {
    pointerX.set(clientX);
    pointerY.set(clientY);
  };

  const followRow = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    pointerX.jump(rect.right - rect.width * 0.22);
    pointerY.jump(rect.top + rect.height / 2);
  };

  return (
    <div
      className={styles.wrap}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") track(event.clientX, event.clientY);
      }}
      onPointerLeave={() => setActiveId(null)}
    >
      <div className={styles.captionRow} aria-hidden="true">
        <span>Index</span>
        <span>Status</span>
      </div>

      <ol className={styles.list} ref={listRef} data-active={activeId ?? undefined}>
        {projects.map((project) => {
          const isActive = project.id === activeId;
          return (
            <li key={project.id} className={styles.item} data-active={isActive || undefined}>
              <a
                href={`#project-${project.id}`}
                className={styles.row}
                onPointerEnter={() => setActiveId(project.id)}
                onFocus={(event) => {
                  setActiveId(project.id);
                  followRow(event.currentTarget);
                }}
                onBlur={() => setActiveId(null)}
              >
                <span className={styles.num}>{project.index}</span>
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

      <motion.div
        className={styles.preview}
        aria-hidden="true"
        style={{ x, y }}
        initial={false}
        animate={{
          opacity: active ? 1 : 0,
          scale: active ? 1 : 0.92,
          rotate: active ? (reduceMotion ? 0 : -3) : 0,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.previewArt}>
          {active ? <ProjectVisual kind={active.visual} /> : null}
        </div>
        <span className={styles.previewLabel}>
          {active ? active.name : ""}
        </span>
      </motion.div>
    </div>
  );
}
