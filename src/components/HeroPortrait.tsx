import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { useAppearance } from "../context/Appearance";
import styles from "./HeroPortrait.module.css";

const SOURCE = "/images/portrait-cloud.jpg";

/* The portrait renderer is non-critical. The photograph paints immediately; the
   focused Three.js point-cloud module is fetched only once the browser is idle. */
const HeroPortraitCanvas = lazy(() => import("./HeroPortraitCanvas"));

export function HeroPortrait() {
  const { portrait } = useAppearance();
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(false);
  const [mounted, setMounted] = useState(false);
  const progress = useRef(0);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setSupported(false), []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setSupported(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setSupported(false);
    }
  }, []);

  // Wait for the first paint (and, where available, an idle slot) before pulling
  // in the WebGL chunk.
  useEffect(() => {
    if (!supported) return;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setMounted(true);
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1200 })
      : window.setTimeout(start, 400);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && typeof idle === "number") {
        window.cancelIdleCallback(idle);
      } else {
        window.clearTimeout(idle as number);
      }
    };
  }, [supported]);

  // Hero scroll drives the dissolve.
  useEffect(() => {
    const onScroll = () => {
      const height = window.innerHeight || 1;
      progress.current = Math.min(1, Math.max(0, window.scrollY / height));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (portrait === "off") return null;

  return (
    <div className={styles.stage} data-portrait-stage aria-hidden="true">
      {/* An empty box holds the exact footprint the photograph used to occupy, so
          the cloud is measured and placed precisely where it belongs. */}
      <div className={styles.poster} data-portrait-anchor>
        {!supported ? (
          <img
            className={styles.posterImage}
            src={SOURCE}
            alt=""
            width={760}
            height={1218}
            fetchPriority="high"
            decoding="async"
          />
        ) : null}
      </div>

      <div className={styles.glow} />

      {mounted ? (
        <div className={`${styles.canvasWrap} ${ready ? styles.canvasReady : ""}`}>
          <Suspense fallback={null}>
            <HeroPortraitCanvas progress={progress} onReady={onReady} onFailure={onFailure} />
          </Suspense>
        </div>
      ) : null}

      <div className={styles.scrim} />
      <div className={styles.grain} />
    </div>
  );
}
