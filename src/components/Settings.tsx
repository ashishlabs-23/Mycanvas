import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Moon, SlidersHorizontal, Sun, X } from "lucide-react";
import { useAppearance } from "../context/Appearance";
import type { ThemeChoice } from "../context/Appearance";
import { useMotionPreference } from "../context/MotionPreference";
import styles from "./Settings.module.css";

interface Group {
  label: string;
  options: { value: string; label: string }[];
  current: string;
  onSelect: (value: string) => void;
}

function useGroups(): Group[] {
  const { themeChoice, setThemeChoice, portrait, setPortrait } = useAppearance();
  const { preference, setPreference } = useMotionPreference();
  return [
    {
      label: "Theme",
      options: [
        { value: "dark", label: "Ink" },
        { value: "light", label: "Paper" },
        { value: "system", label: "System" },
      ],
      current: themeChoice,
      onSelect: (value: string) => setThemeChoice(value as ThemeChoice),
    },
    {
      label: "Motion",
      options: [
        { value: "auto", label: "Auto" },
        { value: "on", label: "Full" },
        { value: "off", label: "Calm" },
      ],
      current: preference,
      onSelect: (value: string) => setPreference(value as "auto" | "on" | "off"),
    },
    {
      label: "Portrait",
      options: [
        { value: "dust", label: "Dust" },
        { value: "off", label: "Hidden" },
      ],
      current: portrait,
      onSelect: (value: string) => setPortrait(value as "dust" | "off"),
    },
  ];
}

/** The three groups of choices, shared by the popover and the mobile menu. */
export function DisplayGroups({ className }: { className?: string }) {
  const groups = useGroups();
  return (
    <div className={className}>
      {groups.map((group) => (
        <fieldset key={group.label} className={styles.group}>
          <legend className={styles.legend}>{group.label}</legend>
          <div className={styles.options}>
            {group.options.map((option) => {
              const active = option.value === group.current;
              return (
                <button
                  key={option.value}
                  type="button"
                  className={styles.option}
                  data-active={active || undefined}
                  aria-pressed={active}
                  onClick={() => group.onSelect(option.value)}
                >
                  {active ? <Check size={11} strokeWidth={2.4} aria-hidden="true" /> : null}
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <p className={styles.note}>Saved on this device.</p>
    </div>
  );
}

/** A fast, always-understandable switch between the two explicit themes. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setThemeChoice } = useAppearance();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      className={`${styles.themeToggle} ${className ?? ""}`}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      onClick={() => setThemeChoice(nextTheme)}
    >
      <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
      <span className={styles.themeToggleLabel}>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}

/**
 * The Display control, which lives in the footer next to the motion pause: a
 * small panel for the things a visitor might reasonably want to change —
 * theme, motion, and whether the portrait is drawn at all. It opens upward
 * there, since the footer is the bottom of the page.
 */
export function Settings({
  className,
  panelClassName,
  label = false,
  placement = "down",
}: {
  className?: string;
  panelClassName?: string;
  /** Keep the word "Display" next to the icon, even on phones. */
  label?: boolean;
  placement?: "down" | "up";
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={`${styles.trigger} ${label ? styles.labelled : ""} ${className ?? ""}`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Display settings"
        data-cursor=""
        onClick={() => setOpen((value) => !value)}
      >
        <SlidersHorizontal size={15} strokeWidth={1.7} aria-hidden="true" />
        <span className={styles.triggerLabel}>Display</span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={panelId}
            className={`${styles.panel} ${placement === "up" ? styles.panelUp : ""} ${panelClassName ?? ""}`}
            role="dialog"
            aria-label="Display settings"
            initial={{ opacity: 0, y: placement === "up" ? 8 : -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "up" ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.head}>
              <span className={styles.title}>Display</span>
              <button
                type="button"
                className={styles.close}
                aria-label="Close settings"
                onClick={() => setOpen(false)}
              >
                <X size={15} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
            <DisplayGroups />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
