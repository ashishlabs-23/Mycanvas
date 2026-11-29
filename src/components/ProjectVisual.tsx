import { useId } from "react";
import type { VisualKind } from "../data/projects";
import styles from "./ProjectVisual.module.css";

const ink = "rgba(243,240,233,0.42)";
const faint = "rgba(243,240,233,0.14)";
const accent = "#D6A56A";

function Grid({ id }: { id: string }) {
  return (
    <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0v40" fill="none" stroke="rgba(243,240,233,0.05)" strokeWidth="1" />
    </pattern>
  );
}

function SplitSpaceArt() {
  const nodes = [
    { x: 175, y: 250, label: "A" },
    { x: 320, y: 190, label: "R" },
    { x: 465, y: 250, label: "M" },
    { x: 320, y: 380, label: "S" },
  ];

  return (
    <>
      <circle cx="320" cy="285" r="158" fill="none" stroke={faint} strokeWidth="1" />
      <circle
        cx="320"
        cy="285"
        r="188"
        fill="none"
        stroke="rgba(214,165,106,0.22)"
        strokeWidth="1"
        strokeDasharray="2 8"
      />

      {nodes.map((n) => (
        <line
          key={`l-${n.label}`}
          x1={n.x}
          y1={n.y}
          x2="320"
          y2="285"
          stroke={faint}
          strokeWidth="1"
          strokeDasharray="3 5"
        />
      ))}

      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="30" fill="#14181E" stroke={ink} strokeWidth="1.2" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" className={styles.nodeText}>
            {n.label}
          </text>
        </g>
      ))}

      <circle cx="320" cy="285" r="42" fill="#101318" stroke={accent} strokeWidth="1.4" />
      <text x="320" y="296" textAnchor="middle" className={styles.symbol}>
        ÷
      </text>

      {/* Settlement ledger */}
      <g transform="translate(150 424)">
        <rect width="340" height="112" rx="10" fill="rgba(20,24,30,0.85)" stroke={faint} />
        {[0, 1, 2].map((row) => (
          <g key={row} transform={`translate(24 ${22 + row * 30})`}>
            <rect width="96" height="6" rx="3" fill={row === 1 ? accent : "rgba(243,240,233,0.28)"} />
            <rect x="200" width="52" height="6" rx="3" fill="rgba(243,240,233,0.18)" />
            <line x1="0" y1="18" x2="292" y2="18" stroke="rgba(243,240,233,0.07)" />
          </g>
        ))}
      </g>

      <text x="100" y="76" className={styles.label} letterSpacing="4">
        SPLITSPACE
      </text>
      <text x="540" y="596" textAnchor="end" className={styles.caption}>
        settle · evenly
      </text>
    </>
  );
}

function BtcognitiveArt({ uid }: { uid: string }) {
  const candles = [
    [70, 330, 22], [96, 352, 30], [122, 340, 26], [148, 368, 18], [174, 356, 24],
    [200, 380, 20], [226, 366, 28], [252, 392, 22], [278, 376, 26], [304, 400, 18],
    [330, 386, 24], [356, 412, 20], [382, 396, 28], [408, 420, 22], [434, 404, 26],
    [460, 430, 18], [486, 414, 24], [512, 438, 20], [538, 422, 28],
  ] as const;

  return (
    <>
      <defs>
        <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.16" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>

      {[140, 220, 300, 380, 460, 540].map((y) => (
        <line key={y} x1="48" y1={y} x2="592" y2={y} stroke="rgba(243,240,233,0.055)" strokeWidth="1" />
      ))}

      {candles.map(([x, y, h]) => (
        <g key={x}>
          <line x1={x} y1={y - 10} x2={x} y2={y + h + 10} stroke="rgba(243,240,233,0.2)" strokeWidth="1" />
          <rect x={x - 5} y={y} width="10" height={h} rx="1.5" fill="rgba(243,240,233,0.16)" />
        </g>
      ))}

      <path
        d="M70 300 L110 286 L150 306 L190 276 L230 290 L270 262 L310 274 L350 244 L390 258 L430 226 L470 238 L510 206 L550 218"
        fill="none"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M550 218 L580 196"
        stroke={accent}
        strokeWidth="1.4"
        strokeDasharray="4 5"
      />
      <circle cx="586" cy="192" r="9" fill="none" stroke={accent} strokeWidth="1.2" />
      <circle cx="586" cy="192" r="2.5" fill={accent} />

      <text x="100" y="76" className={styles.label} letterSpacing="4">
        BTC / USD
      </text>
      <text x="100" y="100" className={styles.caption}>
        event · movement · risk
      </text>
      <text x="540" y="596" textAnchor="end" className={styles.caption} letterSpacing="2">
        RESEARCH ONLY
      </text>
    </>
  );
}

function ExcerptArt() {
  const frames = [72, 232, 392];

  return (
    <>
      {frames.map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="218"
            width="140"
            height="112"
            rx="6"
            fill="#14181E"
            stroke={i === 1 ? accent : faint}
            strokeWidth={i === 1 ? 1.6 : 1}
          />
          <path
            d={`M${x + 52} 258 L${x + 84} 274 L${x + 52} 290 Z`}
            fill={i === 1 ? accent : "rgba(243,240,233,0.25)"}
          />
        </g>
      ))}

      {/* film perforations */}
      {Array.from({ length: 18 }).map((_, i) => (
        <rect
          key={`p-${i}`}
          x={56 + i * 30}
          y="196"
          width="12"
          height="6"
          rx="2"
          fill="rgba(243,240,233,0.12)"
        />
      ))}
      {Array.from({ length: 18 }).map((_, i) => (
        <rect
          key={`q-${i}`}
          x={56 + i * 30}
          y="344"
          width="12"
          height="6"
          rx="2"
          fill="rgba(243,240,233,0.12)"
        />
      ))}

      {/* cut line */}
      <line x1="472" y1="180" x2="472" y2="380" stroke={accent} strokeWidth="1.2" strokeDasharray="5 6" />
      <circle cx="472" cy="180" r="3" fill={accent} />
      <circle cx="472" cy="380" r="3" fill={accent} />

      {/* timeline */}
      <g transform="translate(72 448)">
        <line x1="0" y1="14" x2="440" y2="14" stroke="rgba(243,240,233,0.16)" strokeWidth="1" />
        <rect x="0" y="6" width="440" height="16" rx="8" fill="rgba(243,240,233,0.03)" stroke={faint} />
        <rect x="96" y="6" width="196" height="16" rx="8" fill="rgba(214,165,106,0.16)" stroke={accent} strokeOpacity="0.6" />
        <line x1="96" y1="0" x2="96" y2="28" stroke={accent} strokeWidth="1.4" />
        <line x1="292" y1="0" x2="292" y2="28" stroke={accent} strokeWidth="1.4" />
      </g>

      <text x="100" y="76" className={styles.label} letterSpacing="4">
        EXCERPT
      </text>
      <text x="100" y="100" className={styles.caption}>
        clip · keep · cut
      </text>
      <text x="540" y="596" textAnchor="end" className={styles.caption} letterSpacing="1.5">
        00:00:12 → 00:00:27
      </text>
    </>
  );
}

function ForesightArt() {
  return (
    <>
      <ellipse cx="320" cy="300" rx="210" ry="104" fill="none" stroke="rgba(214,165,106,0.25)" strokeWidth="1" strokeDasharray="2 7" transform="rotate(-14 320 300)" />
      <ellipse cx="320" cy="300" rx="120" ry="58" fill="none" stroke={faint} strokeWidth="1" transform="rotate(-14 320 300)" />
      <circle cx="466" cy="256" r="7" fill={accent} />
      <circle cx="320" cy="300" r="34" fill="#101318" stroke={ink} />
      <path d="M304 300 h32 M320 284 v32" stroke={accent} strokeWidth="1.4" />
      <path
        d="M96 470 L156 448 L206 462 L256 430 L306 444 L356 412 L406 424 L456 396 L516 408"
        fill="none"
        stroke="rgba(243,240,233,0.35)"
        strokeWidth="1.4"
      />
      <text x="100" y="76" className={styles.label} letterSpacing="4">
        FORESIGHT
      </text>
      <text x="100" y="100" className={styles.caption}>
        models · algorithms · curiosity
      </text>
    </>
  );
}

export function ProjectVisual({ kind }: { kind: VisualKind }) {
  const uid = useId().replace(/:/g, "");
  const gridId = `grid-${uid}`;

  return (
    <svg
      viewBox="0 0 640 640"
      preserveAspectRatio="xMidYMid slice"
      className={styles.art}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <defs>
        <Grid id={gridId} />
      </defs>
      <rect width="640" height="640" fill="#101318" />
      <rect width="640" height="640" fill={`url(#${gridId})`} />
      {kind === "splitspace" ? <SplitSpaceArt /> : null}
      {kind === "btcognitive" ? <BtcognitiveArt uid={uid} /> : null}
      {kind === "excerpt" ? <ExcerptArt /> : null}
      {kind === "foresight" ? <ForesightArt /> : null}
    </svg>
  );
}
