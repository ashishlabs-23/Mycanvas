import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMotionReduced } from "../context/MotionPreference";

const SOURCE = "/images/portrait-cloud.jpg";

/**
 * The portrait is not drawn as a picture: it is sampled into a grid of points,
 * one per pixel above a luminance floor, and each point carries its own colour
 * and a pseudo-random seed. The vertex shader sizes every point by brightness,
 * lets it breathe on its own phase, pushes points away from the pointer, and —
 * as the hero scrolls away — pulls the whole cloud out into scattered dust.
 */
const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSeed;
  uniform float uTime;
  uniform float uProgress;
  uniform float uScale;
  uniform float uDpr;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlow;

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

    // The dust steps aside where the pointer passes, then settles back.
    vec2 delta = pos.xy - uPointer;
    float dist = length(delta);
    float push = smoothstep(0.16, 0.0, dist) * uPointerStrength;
    pos.xy += normalize(delta + 0.0001) * push * 0.05;
    pos.z += push * 0.09;

    vec4 mv = modelViewMatrix * vec4(pos * uScale, 1.0);
    gl_Position = projectionMatrix * mv;

    float lum = dot(aColor, vec3(0.299, 0.587, 0.114));
    gl_PointSize = (0.85 + lum * 0.35 + push * 1.6) * uDpr;

    vGlow = push;
    // The reference treatment is a restrained halftone, not a warm colour
    // photograph. Keep the source luminance for facial detail, then bring back
    // a small amount of desaturated source colour so skin and cloth separate.
    float sourceLuma = dot(aColor, vec3(0.299, 0.587, 0.114));
    // Lift shadows and facial midtones so the eyes, nose and mouth remain
    // readable instead of sinking into the charcoal background.
    float liftedLuma = pow(clamp(sourceLuma, 0.0, 1.0), 0.72);
    vec3 neutral = vec3(liftedLuma * 1.02);
    vec3 mutedSource = mix(vec3(liftedLuma), aColor, 0.18);
    vec3 dustWarm = vec3(sourceLuma * 1.0, sourceLuma * 0.84, sourceLuma * 0.64);
    vColor = mix(mix(neutral, mutedSource, 0.55), dustWarm, p * 0.08);
    // No fade anywhere: the face has to survive the trip to the screen.
    vAlpha = 1.0 - p * 0.35;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.27, d) * vAlpha;
    if (alpha < 0.025) discard;
    vec3 tint = mix(vColor * 1.15, vec3(1.0, 0.76, 0.5) * 1.12, vGlow * 0.24);
    gl_FragColor = vec4(tint, alpha);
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
  const hovering = useRef(false);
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
          uPointer: { value: new THREE.Vector2(9, 9) },
          uPointerStrength: { value: 0 },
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
  // The glow follows the cursor only while it is actually over the canvas;
  // otherwise it froze at the last hovered point and burned a gold patch
  // into the hair whenever the pointer moved off to the nav.
  useEffect(() => {
    const el = gl.domElement;
    const enter = () => (hovering.current = true);
    const leave = () => (hovering.current = false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", enter);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("pointerout", (event) => {
      if (!event.relatedTarget) hovering.current = false;
    });
    return () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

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
    const scale = (anchor.current.height * viewport.height) / Math.max(size.height, 1);
    uniforms.uScale.value = scale;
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

    // Pointer in the cloud's own units, so the push lands under the cursor.
    const worldX = (pointer.x * viewport.width) / 2;
    const worldY = (pointer.y * viewport.height) / 2;
    uniforms.uPointer.value.set(
      (worldX - node.position.x) / scale,
      (worldY - node.position.y) / scale,
    );
    uniforms.uPointerStrength.value = THREE.MathUtils.damp(
      uniforms.uPointerStrength.value,
      reduceMotion || !hovering.current ? 0 : 1,
      4,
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
        // One sample per source pixel on capable hardware; on a low-core or
        // low-memory device we halve the sample so the cloud stays smooth.
        const cores = navigator.hardwareConcurrency ?? 8;
        const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
        const modest = cores <= 4 || memory <= 4;
        const phone = window.innerWidth < 700;
        const width = phone ? (modest ? 300 : 440) : modest ? 520 : 760;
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
            if (luminance < 0.02) continue;
            // A sub-pixel jitter breaks the regular sampling grid, which would
            // otherwise interfere with the screen's pixel grid and print a moiré.
            const seed = ((127 * x + 311 * y) % 997) / 997;
            const seedY = ((211 * x + 97 * y) % 991) / 991;
            const jitterX = (seed - 0.5) * (ratio / width) * 0.7;
            const jitterY = (seedY - 0.5) * (1 / height) * 0.7;
            positions.push(
              (x / width - 0.5) * ratio + jitterX,
              0.5 - y / height + jitterY,
              0.025 * luminance,
            );
            colors.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
            seeds.push(seed);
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

export default function HeroPortraitCanvas({
  progress,
  onReady,
  onFailure,
}: {
  progress: Progress;
  onReady: () => void;
  onFailure: () => void;
}) {
  const [active, setActive] = useState(true);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "160px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const fail = useCallback(() => onFailure(), [onFailure]);

  return (
    <div ref={hostRef} style={{ position: "absolute", inset: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 3], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={active ? "always" : "never"}
      >
        <Suspense fallback={null}>
          <Cloud progress={progress} onReady={onReady} onFailure={fail} />
        </Suspense>
      </Canvas>
    </div>
  );
}
