import styles from "./Marquee.module.css";

interface MarqueeProps {
  items: string[];
  /** Seconds for one full pass. Slower reads as more confident. */
  speed?: number;
  reverse?: boolean;
}

/**
 * A single line that never stops moving. The list is printed twice and the
 * track travels exactly half its width, so the loop has no seam; hovering
 * holds it still so the words can actually be read.
 */
export function Marquee({ items, speed = 46, reverse = false }: MarqueeProps) {
  const row = (
    <ul className={styles.row}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className={styles.item}>
          <span className={styles.word}>{item}</span>
          <span className={styles.sep} aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.wrap} aria-hidden="true">
      <div
        className={styles.track}
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {row}
        {row}
      </div>
    </div>
  );
}
