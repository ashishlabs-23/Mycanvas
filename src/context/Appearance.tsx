import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

/** "system" follows the operating system; the other two are explicit choices. */
export type ThemeChoice = "dark" | "light" | "system";
export type PortraitValue = "dust" | "off";

interface Appearance {
  /** What the visitor picked. */
  themeChoice: ThemeChoice;
  /** What is actually on screen ("dark" or "light"). */
  theme: "dark" | "light";
  setThemeChoice: (value: ThemeChoice) => void;
  /** "dust" draws the point-cloud portrait; "off" leaves the hero clean. */
  portrait: PortraitValue;
  setPortrait: (value: PortraitValue) => void;
}

const AppearanceContext = createContext<Appearance>({
  themeChoice: "dark",
  theme: "dark",
  setThemeChoice: () => undefined,
  portrait: "dust",
  setPortrait: () => undefined,
});

const THEME_KEY = "ashish.theme";
const PORTRAIT_KEY = "ashish.portrait";

function read<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const stored = window.localStorage.getItem(key);
    return allowed.includes(stored as T) ? (stored as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* private mode — the choice still holds for this visit */
  }
}

function systemPrefersDark() {
  return typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
    : true;
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [themeChoice, setThemeChoiceState] = useState<ThemeChoice>(() =>
    read(THEME_KEY, ["dark", "light", "system"] as const, "dark"),
  );
  const [systemDark, setSystemDark] = useState(systemPrefersDark);
  const [portrait, setPortraitState] = useState<PortraitValue>(() =>
    read(PORTRAIT_KEY, ["dust", "off"] as const, "dust"),
  );

  // Keep following the OS while the choice is "system".
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const theme: "dark" | "light" =
    themeChoice === "system" ? (systemDark ? "dark" : "light") : themeChoice;

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      root.dataset.theme = theme;
      root.dataset.themeChoice = themeChoice;
      // Browser chrome, scrollbars and form controls follow the real theme.
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f2ede4" : "#0B0D10");
      const schemeMeta = document.querySelector('meta[name="color-scheme"]');
      if (schemeMeta) schemeMeta.setAttribute("content", theme === "light" ? "light" : "dark");
      write(THEME_KEY, themeChoice);
    };

    // Cross-fade the old and new document snapshots where supported. Older
    // browsers still receive the CSS color transition on the root/body.
    type ViewTransitionDocument = Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };
    const transitionDocument = document as ViewTransitionDocument;
    if (root.dataset.theme && root.dataset.theme !== theme && transitionDocument.startViewTransition) {
      try {
        transitionDocument.startViewTransition(applyTheme);
      } catch {
        applyTheme();
      }
    } else {
      applyTheme();
    }
  }, [theme, themeChoice]);

  useEffect(() => {
    document.documentElement.dataset.portrait = portrait;
    write(PORTRAIT_KEY, portrait);
  }, [portrait]);

  const setThemeChoice = useCallback((value: ThemeChoice) => setThemeChoiceState(value), []);
  const setPortrait = useCallback((value: PortraitValue) => setPortraitState(value), []);

  const value = useMemo(
    () => ({ themeChoice, theme, setThemeChoice, portrait, setPortrait }),
    [themeChoice, theme, setThemeChoice, portrait, setPortrait],
  );

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  return useContext(AppearanceContext);
}
