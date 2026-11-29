import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
}

export function SectionHeading({ index, label, title, lede, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className={styles.heading}>
        <p className="eyebrow">
          <span className="eyebrowIndex">{index}</span>
          {label}
        </p>
        <div className={styles.row}>
          <h2 className={styles.title}>{title}</h2>
          {aside ? <div className={styles.aside}>{aside}</div> : null}
        </div>
        {lede ? <p className={styles.lede}>{lede}</p> : null}
      </div>
    </Reveal>
  );
}
