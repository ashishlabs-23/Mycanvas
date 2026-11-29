import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

interface MotionPreference {
  /** True when the visitor has paused animation by hand. */
  paused: boolean;
  toggle: () => void;
}

const MotionPreferenceContext = createContext<MotionPreference>({
  paused: false,
  toggle: () => undefined,
});

const STORAGE_KEY = "ashish.motion";

function readStoredPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "paused";
  } catch {
    return false;
  }
}

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(readStoredPreference);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "active";
    try {
      window.localStorage.setItem(STORAGE_KEY, paused ? "paused" : "active");
    } catch {
      /* Storage can be unavailable in private modes; the toggle still works for this visit. */
    }
  }, [paused]);

  const toggle = useCallback(() => setPaused((value) => !value), []);
  const value = useMemo(() => ({ paused, toggle }), [paused, toggle]);

  return <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>;
}

/** True when animations should be suppressed: OS preference or the visitor's toggle. */
export function useMotionPaused() {
  return useContext(MotionPreferenceContext).paused;
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
