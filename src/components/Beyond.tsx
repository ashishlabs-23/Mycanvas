import { useState } from "react";
import { Footprints, MapPin, PencilLine, Sigma } from "lucide-react";
import { beyondCode, type BeyondIcon as BeyondIconName } from "../data/beyond";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import styles from "./Beyond.module.css";

function CricketBall() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="13" cy="13" r="9.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M13 3.75c-2.6 5.2-2.6 13.3 0 18.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M9.6 9.5l1.2.6M9.2 13l1.2.6M9.6 16.5l1.2-.6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Shuttlecock() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M13 17.4 6.6 5.6M13 17.4V4M13 17.4 19.4 5.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M6.6 5.6Q13 2.8 19.4 5.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8.4 10.6Q13 9.3 17.6 10.6"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="13" cy="19.6" r="3.1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function BeyondIcon({ kind }: { kind: BeyondIconName }) {
  const common = { size: 26, strokeWidth: 1.4 } as const;
  switch (kind) {
    case "dance":
      return <Footprints {...common} aria-hidden="true" />;
    case "cricket":
      return <CricketBall />;
    case "badminton":
      return <Shuttlecock />;
    case "drawing":
      return <PencilLine {...common} aria-hidden="true" />;
    case "mathematics":
      return <Sigma {...common} aria-hidden="true" />;
    case "travel":
      return <MapPin {...common} aria-hidden="true" />;
  }
}

export function Beyond() {
  const [active, setActive] = useState(0);

  return (
    <section id="beyond" className="section sectionRule" aria-labelledby="beyond-title">
      <div className="container">
        <SectionHeading
          index="06"
          label="Beyond code"
          title={<span id="beyond-title">The rest of the day.</span>}
          lede="Not everything happens at a keyboard. These are the things that kept me curious long before Computer Science did."
          aside="Travel · Cricket · Badminton · Drawing · Mathematics · Dance"
        />
      </div>

      <div className="container">
        <Reveal>
          <div className={styles.strip}>
            {beyondCode.map((item, index) => {
              const isActive = index === active;
              return (
                <article
                  key={item.id}
                  className={styles.panel}
                  data-active={isActive || undefined}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActive(index);
                  }}
                >
                  <h3 className={styles.heading}>
                    <button
                      type="button"
                      className={styles.trigger}
                      aria-expanded={isActive}
                      aria-controls={`beyond-${item.id}`}
                      onClick={() => setActive(index)}
                      onFocus={() => setActive(index)}
                    >
                      <span className={styles.index}>0{index + 1}</span>
                      <span className={styles.icon}>
                        <BeyondIcon kind={item.id} />
                      </span>
                      <span className={styles.toggle} aria-hidden="true">
                        <i />
                      </span>
                      <span className={styles.vTitle}>{item.title}</span>
                      <span className={styles.hTitle} aria-hidden="true">
                        {item.title}
                      </span>
                    </button>
                  </h3>
                  <div className={styles.body} id={`beyond-${item.id}`}>
                    <p>{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
