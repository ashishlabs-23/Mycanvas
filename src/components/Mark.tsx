interface MarkProps {
  size?: number;
  className?: string;
}

export function Mark({ size = 30, className }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.5" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
      <path
        d="M18.5 46.5 32 17.5 45.5 46.5"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24.4 36.2h15.2" stroke="currentColor" strokeWidth="4.4" strokeLinecap="round" />
    </svg>
  );
}
