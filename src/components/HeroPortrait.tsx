import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./HeroPortrait.module.css";

const SOURCE = "/images/portrait-cloud.jpg";

/**
 * The portrait is not drawn as a picture: it is sampled into a grid of points,
 * one per pixel above a luminance floor, and each point carries its own colour
 * and a pseudo-random seed. The vertex shader sizes every point by brightness,
 * lets it breathe on its own phase, and — as the hero scrolls away — pulls it
 * out into scattered dust.
 */
const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSeed;
  uniform float uTime;
  uniform float uProgress;
  uniform float uScale;
  uniform float uDpr;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float p = smoothstep(0.02, 0.8, uProgress);

    vec3 target = vec3(
      (aSeed - 0.5) * 2.5,
      sin(aSeed * 25.1327) * 0.055 + (floor(position.x * 4.0 + 2.0) - 2.0) * 0.18,
      sin(aSeed * 18.0) * 0.1
    );

    vec3 pos = mix(position, target, p);

    float edge = smoothstep(0.18, 0.5, abs(position.x));
    pos.x += sin(uTime * 0.3 + aSeed * 40.0) * 0.008 * (edge + p);
    pos.z += sin(aSeed * 64.0 + uTime * 0.2) * 0.015;

    vec4 mv = modelViewMatrix * vec4(pos * uScale, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.95 + dot(aColor, vec3(0.299, 0.587, 0.114)) * 0.75) * uDpr;

    vColor = mix(aColor, vec3(1.0, 0.44, 0.18), p * 0.55);
    vAlpha = (1.0 - p * 0.35) * smoothstep(0.5, 0.36, abs(position.y));
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.27, d) * vAlpha;
    if (alpha < 0.025) discard;
    gl_FragColor = vec4(vColor * 1.55, alpha);
  }
`;

type Progress = { current: number };

function Points({
  geometry,
  progress,
  onReady,
}: {
  geometry: THREE.BufferGeometry;
  progress: Progress;
  onReady: () => void;
}) {
  const points = useRef<THREE.Points>(null);
  const { gl, viewport, size } = useThree();
  const reduceMotion = useMotionReduced();
  const pointer = useThree((state) => state.pointer);
  const fired = useRef(false);
  const anchor = useRef({ height: 0, top: 0 });

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uScale: { value: 1 },
          uDpr: { value: 1 },
        },
      }),
    [],
  );

  // Measure the poster so the cloud sits exactly where the fallback image is.
  useEffect(() => {
    const measure = () => {
      const el = document.querySelector<HTMLElement>("[data-portrait-anchor]");
      const host = el?.closest<HTMLElement>("[data-portrait-stage]");
      if (!el || !host) return;
      const rect = el.getBoundingClientRect();
      const hostRect = host.getBoundingClientRect();
      anchor.current = { height: rect.height, top: rect.top - hostRect.top };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, delta) => {
    const node = points.current;
    if (!node) return;

    if (!fired.current) {
      fired.current = true;
      onReady();
    }

    const uniforms = material.uniforms;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uProgress.value = THREE.MathUtils.damp(
      uniforms.uProgress.value,
      reduceMotion ? 0 : progress.current,
      3,
      delta,
    );
    uniforms.uScale.value =
      (anchor.current.height * viewport.height) / Math.max(size.height, 1);
    uniforms.uDpr.value = gl.getPixelRatio();

    node.position.y =
      viewport.height / 2 -
      ((anchor.current.top + anchor.current.height / 2) * viewport.height) /
        Math.max(size.height, 1);

    node.rotation.y = THREE.MathUtils.damp(
      node.rotation.y,
      reduceMotion ? 0 : 0.015 * pointer.x,
      3,
      delta,
    );
  });

  return <points ref={points} geometry={geometry} material={material} />;
}

function Cloud({
  progress,
  onReady,
  onFailure,
}: {
  progress: Progress;
  onReady: () => void;
  onFailure: () => void;
}) {
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      try {
        const width = window.innerWidth < 700 ? 210 : 330;
        const height = Math.round((width * image.height) / image.width);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return onFailure();
        ctx.drawImage(image, 0, 0, width, height);
        const { data } = ctx.getImageData(0, 0, width, height);

        const positions: number[] = [];
        const colors: number[] = [];
        const seeds: number[] = [];
        const ratio = width / height;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            const luminance =
              (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
            if (luminance < 0.045) continue;
            positions.push(
              (x / width - 0.5) * ratio,
              0.5 - y / height,
              0.025 * luminance,
            );
            colors.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
            seeds.push(((127 * x + 311 * y) % 997) / 997);
          }
        }

        const buffer = new THREE.BufferGeometry();
        buffer.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        buffer.setAttribute("aColor", new THREE.Float32BufferAttribute(colors, 3));
        buffer.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));
        setGeometry(buffer);
      } catch {
        onFailure();
      }
    };
    image.onerror = onFailure;
    image.src = SOURCE;
    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [onFailure]);

  if (!geometry) return null;
  return <Points geometry={geometry} progress={progress} onReady={onReady} />;
}

export function HeroPortrait() {
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(true);
  const progress = useRef(0);
  const wrapRef = useRef<HTMLDivElement>(null);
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

  // Hero scroll drives the dissolve, exactly like the reference's narrative value.
  useEffect(() => {
    const onScroll = () => {
      const height = window.innerHeight || 1;
      progress.current = Math.min(1, Math.max(0, window.scrollY / height));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "160px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.stage} ref={wrapRef} data-portrait-stage aria-hidden="true">
      <div className={styles.poster} data-portrait-anchor>
        <img
          className={`${styles.posterImage} ${ready ? styles.posterHidden : ""}`}
          src={SOURCE}
          alt=""
          width={760}
          height={1148}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      {supported ? (
        <div className={`${styles.canvasWrap} ${ready ? styles.canvasReady : ""}`}>
          <Canvas
            camera={{ position: [0, 0, 3], fov: 45 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            frameloop={active ? "always" : "never"}
          >
            <Suspense fallback={null}>
              <Cloud progress={progress} onReady={onReady} onFailure={onFailure} />
            </Suspense>
          </Canvas>
        </div>
      ) : null}

      <div className={styles.scrim} />
      <div className={styles.grain} />
    </div>
  );
}
