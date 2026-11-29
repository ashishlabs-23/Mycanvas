import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useMotionPaused } from "../context/MotionPreference";
import styles from "./HeroPhoto.module.css";

interface Particle {
  hx: number;
  hy: number;
  dx: number;
  dy: number;
  r: number;
  g: number;
  b: number;
  size: number;
  delay: number;
  reach: number;
  phase: number;
  spark: boolean;
}

const MAX_PARTICLES = 4600;
/** The canvas renders at half CSS resolution: dust is soft anyway and this keeps
 *  a full-bleed dissolve well inside a 16ms frame. */
const CANVAS_SCALE = 0.4;
/** Matches object-position of the photograph. */
const FOCUS_X = 0.62;
const FOCUS_Y = 0.16;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Paints the photograph into the sample buffer exactly where the browser paints
 * it: the visible part of the image inside its object-fit box, mapped from CSS
 * pixels into canvas pixels.
 */
function drawPlaced(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasRect: DOMRect,
  imageRect: DOMRect,
  width: number,
) {
  const scale = width / canvasRect.width;
  const boxWidth = imageRect.width * scale;
  const boxHeight = imageRect.height * scale;
  const ratio = image.naturalWidth / image.naturalHeight;
  let drawWidth: number;
  let drawHeight: number;
  if (boxWidth / boxHeight > ratio) {
    drawHeight = boxHeight;
    drawWidth = boxHeight * ratio;
  } else {
    drawWidth = boxWidth;
    drawHeight = boxWidth / ratio;
  }
  context.drawImage(
    image,
    (imageRect.left - canvasRect.left) * scale + (boxWidth - drawWidth) * FOCUS_X,
    (imageRect.top - canvasRect.top) * scale + (boxHeight - drawHeight) * FOCUS_Y,
    drawWidth,
    drawHeight,
  );
}

export function HeroPhoto() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const colorRef = useRef<HTMLImageElement>(null);
  const reduceMotion = useReducedMotion();
  const paused = useMotionPaused();
  const still = Boolean(reduceMotion) || paused;

  // Spotlight: written straight to CSS variables, so the pointer never
  // triggers a React render.
  useEffect(() => {
    const stage = stageRef.current;
    const color = colorRef.current;
    if (!stage || !color || still) return;

    let raf = 0;
    let targetX = 50;
    let targetY = 40;
    let currentX = 50;
    let currentY = 40;

    const render = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      color.style.setProperty("--mx", `${currentX}%`);
      color.style.setProperty("--my", `${currentY}%`);
      raf = requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = stage.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 100;
      targetY = ((event.clientY - rect.top) / rect.height) * 100;
    };

    const onLeave = () => {
      targetX = 50;
      targetY = 40;
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [still]);

  // Scroll dissolve: the photograph is sampled into coloured particles that
  // lift away as the page scrolls, then settle back when you scroll up.
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!stage || !canvas || !image) return;

    const color = colorRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    if (still) {
      canvas.style.opacity = "0";
      image.style.opacity = "1";
      if (color) color.style.opacity = "";
      return;
    }

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let progress = 0;
    let target = 0;
    let last = performance.now();
    let visible = true;
    let sampled = false;
    let imageData: ImageData | null = null;
    // Style writes are expensive on a full-bleed layer, so only push a new
    // value when it has actually moved.
    const lastStyle = { image: -1, color: -1, canvas: -1 };
    let drawn = -1;
    let lastDraw = 0;
    let pixels: Uint8ClampedArray | null = null;

    const sample = () => {
      if (!image.complete || image.naturalWidth === 0) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width * CANVAS_SCALE));
      height = Math.max(1, Math.round(rect.height * CANVAS_SCALE));
      canvas.width = width;
      canvas.height = height;
      imageData = context.createImageData(width, height);
      pixels = imageData.data;

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const offContext = off.getContext("2d", { willReadFrequently: true });
      if (!offContext) return;
      drawPlaced(
        offContext,
        image,
        rect,
        image.getBoundingClientRect(),
        width,
      );

      let data: Uint8ClampedArray;
      try {
        data = offContext.getImageData(0, 0, width, height).data;
      } catch {
        return;
      }

      // Coarse grid; widen it if the photograph yields too many points.
      let step = 5;
      let points: Particle[] = [];
      for (let attempt = 0; attempt < 5; attempt += 1) {
        points = [];
        for (let y = 0; y < height; y += step) {
          for (let x = 0; x < width; x += step) {
            const i = (y * width + x) * 4;
            const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            // Dark areas are the page itself: only lit parts of the photograph
            // become dust, which keeps the cloud readable.
            if (luma < 46) continue;
            const nx = x / width - FOCUS_X;
            const ny = y / height - 0.55;
            const length = Math.hypot(nx, ny) || 1;
            const jitter = 0.4 + Math.random() * 0.7;
            const spark = Math.random() < 0.02;
            points.push({
              hx: x + (Math.random() - 0.5) * step,
              hy: y + (Math.random() - 0.5) * step,
              dx: (nx / length) * jitter + (Math.random() - 0.5) * 0.6,
              dy: (ny / length) * jitter + (Math.random() - 0.5) * 0.5 - 0.4,
              r: spark ? 232 : data[i],
              g: spark ? 190 : data[i + 1],
              b: spark ? 130 : data[i + 2],
              size: 0.9 + Math.random() * 1.5,
              delay: clamp((1 - y / height) * 0.35 + Math.random() * 0.25, 0, 0.6),
              reach: 0.55 + Math.random() * 0.95,
              phase: Math.random() * Math.PI * 2,
              spark,
            });
          }
        }
        if (points.length <= MAX_PARTICLES) break;
        step += 2;
      }
      particles = points;
      sampled = true;
    };

    const draw = (now: number) => {
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      const time = now / 1000;

      progress += (target - progress) * Math.min(1, dt * 9);
      if (Math.abs(target - progress) < 0.0005) progress = target;

      if (progress < 0.002) {
        if (lastStyle.canvas !== 0) {
          canvas.style.opacity = "0";
          image.style.opacity = "1";
          if (color) color.style.opacity = "";
          lastStyle.canvas = 0;
          lastStyle.image = 1;
          lastStyle.color = -1;
        }
        return;
      }

      if (progress > 0.998) {
        if (lastStyle.canvas !== 0 || lastStyle.image !== 0) {
          canvas.style.opacity = "0";
          image.style.opacity = "0";
          lastStyle.canvas = 0;
          lastStyle.image = 0;
        }
        return;
      }

      const imageOpacity = 1 - smoothstep(0.08, 0.5, progress);
      if (Math.abs(imageOpacity - lastStyle.image) > 0.01) {
        image.style.opacity = String(imageOpacity);
        lastStyle.image = imageOpacity;
      }
      // The colour copy shares the frame: it fades with the photograph so the
      // spotlight never lingers over a ghost.
      const colorOpacity = 0.92 * (1 - smoothstep(0.04, 0.4, progress));
      if (color && Math.abs(colorOpacity - lastStyle.color) > 0.01) {
        color.style.opacity = String(colorOpacity);
        lastStyle.color = colorOpacity;
      }
      if (lastStyle.canvas !== 1) {
        canvas.style.opacity = "1";
        lastStyle.canvas = 1;
      }

      // Once the scroll has settled, the last frame is still valid: hold it
      // instead of re-rasterising a full-screen layer every 16ms.
      if (Math.abs(progress - drawn) < 0.0015 && Math.abs(target - progress) < 0.0015) return;
      // Dust is a soft cloud: 30 rasterised frames a second read as smooth while
      // leaving the rest of the page's scroll budget intact.
      if (now - lastDraw < 30) return;
      lastDraw = now;
      drawn = progress;

      if (!sampled) sample();
      if (particles.length === 0 || !pixels || !imageData) return;

      const appear = smoothstep(0.005, 0.1, progress);
      const data = pixels;
      data.fill(0);

      for (const p of particles) {
        const local = clamp((progress * 1.2 - p.delay) / 0.8, 0, 1);
        const e = easeOutCubic(local);
        const travel = e * p.reach;

        const x = p.hx + p.dx * travel * 220 + Math.sin(time * 0.9 + p.phase) * 6 * e;
        const y = p.hy + p.dy * travel * 190 - travel * travel * 60;

        const alpha = Math.pow(1 - e, 0.45) * appear;
        if (alpha <= 0.02) continue;

        const size = Math.max(1, Math.round(p.size * (1 - e * 0.2)));
        const left = Math.round(x);
        const top = Math.round(y);
        const a = alpha * 255;
        const cr = (p.r * a) / 255;
        const cg = (p.g * a) / 255;
        const cb = (p.b * a) / 255;

        for (let dy = 0; dy < size; dy += 1) {
          const row = top + dy;
          if (row < 0 || row >= height) continue;
          for (let dx = 0; dx < size; dx += 1) {
            const col = left + dx;
            if (col < 0 || col >= width) continue;
            const idx = (row * width + col) * 4;
            data[idx] += cr;
            data[idx + 1] += cg;
            data[idx + 2] += cb;
            data[idx + 3] += a;
          }
        }
      }

      context.putImageData(imageData, 0, 0);
    };

    let dissolveStart = 0;
    let dissolveRange = 500;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const vh = window.innerHeight;
      const compact = window.innerWidth < 900;
      // On phones the photograph leaves the top of the screen quickly, so the
      // dissolve starts a little later and runs slightly slower.
      dissolveStart = Math.max(0, top - vh * 0.25) + (compact ? vh * 0.12 : 0);
      dissolveRange = Math.max(380, Math.min(rect.height, vh) * (compact ? 0.95 : 0.9));
    };

    const loop = (now: number) => {
      target = clamp((window.scrollY - dissolveStart) / dissolveRange, 0, 1);
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || !visible) return;
      measure();
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "80px" },
    );

    const onResize = () => {
      measure();
      sampled = false;
      particles = [];
      sample();
    };

    if (image.complete) sample();
    else image.addEventListener("load", sample, { once: true });

    observer.observe(stage);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    start();

    return () => {
      stop();
      observer.disconnect();
      image.removeEventListener("load", sample);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      canvas.style.opacity = "0";
      image.style.opacity = "1";
      if (color) color.style.opacity = "";
    };
  }, [still]);

  return (
    <div className={styles.stage} ref={stageRef} aria-hidden="true">
      <img
        ref={imageRef}
        className={styles.photo}
        src="/images/portrait.jpg"
        alt=""
        width={720}
        height={1280}
        fetchPriority="high"
        decoding="async"
      />
      <img
        ref={colorRef}
        className={styles.color}
        src="/images/portrait.jpg"
        alt=""
        width={720}
        height={1280}
        decoding="async"
      />
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.grain} />
      <div className={styles.scrim} />
    </div>
  );
}
