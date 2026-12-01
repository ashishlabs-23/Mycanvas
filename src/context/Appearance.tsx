import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type ThemeValue = "dark" | "light";
export type PortraitValue = "dust" | "off";

interface Appearance {
  theme: ThemeValue;
  setTheme: (value: ThemeValue) => void;
  /** "dust" draws the point-cloud portrait; "off" leaves the hero clean. */
  portrait: PortraitValue;
  setPortrait: (value: PortraitValue) => void;
}

const AppearanceContext = createContext<Appearance>({
  theme: "dark",
  setTheme: () => undefined,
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

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeValue>(() =>
    read(THEME_KEY, ["dark", "light"] as const, "dark"),
  );
  const [portrait, setPortraitState] = useState<PortraitValue>(() =>
    read(PORTRAIT_KEY, ["dust", "off"] as const, "dust"),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    // Keep the browser chrome in step with the page.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f2ede4" : "#0B0D10");
    write(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.portrait = portrait;
    write(PORTRAIT_KEY, portrait);
  }, [portrait]);

  const setTheme = useCallback((value: ThemeValue) => setThemeState(value), []);
  const setPortrait = useCallback((value: PortraitValue) => setPortraitState(value), []);

  const value = useMemo(
    () => ({ theme, setTheme, portrait, setPortrait }),
    [theme, setTheme, portrait, setPortrait],
  );

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  return useContext(AppearanceContext);
}
