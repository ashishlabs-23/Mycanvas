import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

/**
 * auto — follow the operating system / browser preference
 * on   — animate regardless (the visitor asked for it)
 * off  — stay still regardless
 */
export type MotionPreferenceValue = "auto" | "on" | "off";

interface MotionPreference {
  preference: MotionPreferenceValue;
  /** True when animation should be suppressed right now. */
  reduced: boolean;
  /** True when the system asks for reduced motion, whatever the visitor chose. */
  systemReduced: boolean;
  setPreference: (value: MotionPreferenceValue) => void;
  /** Flips between on and off; from auto it turns motion on. */
  toggle: () => void;
}

const MotionPreferenceContext = createContext<MotionPreference>({
  preference: "auto",
  reduced: false,
  systemReduced: false,
  setPreference: () => undefined,
  toggle: () => undefined,
});

const STORAGE_KEY = "ashish.motion";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function readStoredPreference(): MotionPreferenceValue {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "paused" || stored === "off") return "off";
    if (stored === "on") return "on";
    return "auto";
  } catch {
    return "auto";
  }
}

function systemPrefersReduced() {
  try {
    return window.matchMedia(REDUCE_QUERY).matches;
  } catch {
    return false;
  }
}

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<MotionPreferenceValue>(readStoredPreference);
  const [systemReduced, setSystemReduced] = useState(systemPrefersReduced);

  useEffect(() => {
    let query: MediaQueryList;
    try {
      query = window.matchMedia(REDUCE_QUERY);
    } catch {
      return;
    }
    const update = () => setSystemReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const reduced = preference === "off" || (preference === "auto" && systemReduced);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "paused" : "active";
    document.documentElement.dataset.motionChoice = preference;
    try {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      /* Storage can be unavailable in private modes; the choice still works for this visit. */
    }
  }, [reduced, preference]);

  const setPreference = useCallback((value: MotionPreferenceValue) => setPreferenceState(value), []);
  const toggle = useCallback(() => {
    setPreferenceState((value) => {
      if (value === "off") return "on";
      if (value === "on") return "off";
      // From auto: if the system asked for calm, the visitor is asking for motion.
      return systemReduced ? "on" : "off";
    });
  }, [systemReduced]);

  const value = useMemo(
    () => ({ preference, reduced, systemReduced, setPreference, toggle }),
    [preference, reduced, systemReduced, setPreference, toggle],
  );

  return <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>;
}

/** True when animations should be suppressed: system preference or the visitor's choice. */
export function useMotionPaused() {
  return useContext(MotionPreferenceContext).reduced;
}

/** The single source of truth for motion inside components. */
export function useMotionReduced() {
  return useContext(MotionPreferenceContext).reduced;
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
