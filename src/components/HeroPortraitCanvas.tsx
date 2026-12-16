import { useEffect, useRef } from "react";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Line,
  LineDashedMaterial,
  MathUtils,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  Vector2,
  WebGLRenderer,
} from "three";
import type { Line as LineObject, Points as PointsObject } from "three";
import { useMotionReduced } from "../context/MotionPreference";

const SOURCE = "/images/portrait-cloud.jpg";

/**
 * The portrait is drawn as a focused Three.js point cloud. It deliberately uses
 * the renderer directly instead of React Three Fiber: this scene has one camera,
 * one material, and one points object, so the extra reconciler is unnecessary.
 */
const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aFaceWeight;
  uniform float uTime;
  uniform float uProgress;
  uniform float uScale;
  uniform float uDpr;
  uniform float uLightMode;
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
    float sourceLuma = dot(aColor, vec3(0.299, 0.587, 0.114));
    float liftedLuma = pow(clamp(sourceLuma, 0.0, 1.0), 0.72);
    vec3 neutral = vec3(liftedLuma * 1.02);
    vec3 mutedSource = mix(vec3(liftedLuma), aColor, 0.18);
    vec3 dustWarm = vec3(sourceLuma * 1.0, sourceLuma * 0.84, sourceLuma * 0.64);
    vColor = mix(mix(neutral, mutedSource, 0.55), dustWarm, p * 0.08);
    // Light mode inverts the cloud into graphite. Lift the face source-side so
    // its features become a readable dark form after that inversion.
    // Lift facial midtones with a curve rather than a flat floor, preserving
    // the tonal differences that describe the glasses, nose, cheeks, and jaw.
    vec3 faceContrast = pow(clamp(vColor, 0.0, 1.0), vec3(0.52));
    vColor = mix(vColor, faceContrast, uLightMode * aFaceWeight * 0.82);
    float lightModeAlpha = mix(0.42, 1.0, aFaceWeight);
    vAlpha = (1.0 - p * 0.35) * mix(1.0, lightModeAlpha, uLightMode);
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

type CloudParts = {
  geometry: BufferGeometry;
  material: ShaderMaterial;
  points: PointsObject;
};

/* Normalized against portrait-cloud.jpg. This is a quiet contour, not a
   rectangular frame: it gives the face a readable boundary while leaving the
   halftone texture as the primary treatment. */
const FACE_CONTOUR = [
  [0.43, 0.145],
  [0.54, 0.13],
  [0.64, 0.16],
  [0.70, 0.23],
  [0.71, 0.32],
  [0.68, 0.40],
  [0.62, 0.47],
  [0.53, 0.505],
  [0.44, 0.49],
  [0.36, 0.43],
  [0.32, 0.34],
  [0.34, 0.24],
  [0.39, 0.17],
  [0.43, 0.145],
] as const;

function buildFaceContour(): LineObject {
  const ratio = 760 / 1218;
  const geometry = new BufferGeometry().setFromPoints(
    FACE_CONTOUR.map(([x, y]) => new Vector3((x - 0.5) * ratio, 0.5 - y, 0.04)),
  );
  const material = new LineDashedMaterial({
    color: 0xf3f0e9,
    dashSize: 0.022,
    gapSize: 0.018,
    transparent: true,
    opacity: 0.24,
    depthTest: false,
    depthWrite: false,
  });
  const contour = new Line(geometry, material);
  contour.computeLineDistances();
  contour.renderOrder = 3;
  return contour;
}

function buildCloud(image: HTMLImageElement, width: number): CloudParts {
  const height = Math.round((width * image.height) / image.width);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Portrait canvas is unavailable");
  ctx.drawImage(image, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);

  const positions: number[] = [];
  const colors: number[] = [];
  const seeds: number[] = [];
  const faceWeights: number[] = [];
  const ratio = width / height;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      const luminance = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
      const normalizedX = x / width;
      const normalizedY = y / height;
      // The source has near-black facial midtones that disappear after the
      // light-theme inversion. Give only the face ellipse a quiet minimum
      // density; the surrounding background still keeps its natural threshold.
      const faceDistance =
        ((normalizedX - 0.515) / 0.205) ** 2 + ((normalizedY - 0.32) / 0.19) ** 2;
      const isFaceRegion = faceDistance < 1;
      const faceWeight = Math.max(0, Math.min(1, 1 - faceDistance));
      const sampledLuminance = isFaceRegion ? Math.max(luminance, 0.045) : luminance;
      if (sampledLuminance < 0.02) continue;

      const seed = ((127 * x + 311 * y) % 997) / 997;
      const seedY = ((211 * x + 97 * y) % 991) / 991;
      const jitterX = (seed - 0.5) * (ratio / width) * 0.7;
      const jitterY = (seedY - 0.5) * (1 / height) * 0.7;
      positions.push(
        (x / width - 0.5) * ratio + jitterX,
        0.5 - y / height + jitterY,
        0.025 * luminance,
      );
      const isLiftedFacePixel = isFaceRegion && luminance < 0.045;
      colors.push(
        isLiftedFacePixel ? sampledLuminance : data[i] / 255,
        isLiftedFacePixel ? sampledLuminance : data[i + 1] / 255,
        isLiftedFacePixel ? sampledLuminance : data[i + 2] / 255,
      );
      seeds.push(seed);
      faceWeights.push(faceWeight);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("aColor", new Float32BufferAttribute(colors, 3));
  geometry.setAttribute("aSeed", new Float32BufferAttribute(seeds, 1));
  geometry.setAttribute("aFaceWeight", new Float32BufferAttribute(faceWeights, 1));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uScale: { value: 1 },
      uDpr: { value: 1 },
      uLightMode: { value: document.documentElement.dataset.theme === "light" ? 1 : 0 },
      uPointer: { value: new Vector2(9, 9) },
      uPointerStrength: { value: 0 },
    },
  });

  return { geometry, material, points: new Points(geometry, material) };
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
  const hostRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useMotionReduced();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const canvas = document.createElement("canvas");
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    host.appendChild(canvas);

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onFailure();
      canvas.remove();
      return;
    }

    renderer.setClearColor(0x000000, 0);
    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 3;
    const pointer = new Vector2(9, 9);
    const anchor = { height: 0, top: 0 };
    const faceContour = buildFaceContour();
    scene.add(faceContour);
    let parts: CloudParts | null = null;
    let active = true;
    let hovering = false;
    let fired = false;
    let frame = 0;
    let previous = performance.now();

    const measure = () => {
      const anchorEl = document.querySelector<HTMLElement>("[data-portrait-anchor]");
      const hostEl = host.closest<HTMLElement>("[data-portrait-stage]");
      if (!anchorEl || !hostEl) return;
      const rect = anchorEl.getBoundingClientRect();
      const hostRect = hostEl.getBoundingClientRect();
      anchor.height = rect.height;
      anchor.top = rect.top - hostRect.top;
    };

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.left = -width / height;
      camera.right = width / height;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();
      measure();
    };

    const setPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        -(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1),
      );
      hovering = true;
    };
    const clearPointer = () => {
      hovering = false;
      pointer.set(9, 9);
    };

    canvas.addEventListener("pointerenter", setPointer);
    canvas.addEventListener("pointermove", setPointer);
    canvas.addEventListener("pointerleave", clearPointer);
    window.addEventListener("resize", resize);
    resize();

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
    }, { rootMargin: "160px" });
    observer.observe(host);

    const image = new Image();
    image.onload = () => {
      try {
        const cores = navigator.hardwareConcurrency ?? 8;
        const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
        const modest = cores <= 4 || memory <= 4;
        const phone = window.innerWidth < 700;
        // Keep the mobile first paint dependable: 320px preserves the halftone
        // character while avoiding a long CPU-bound image read on mid-range phones.
        const width = phone ? 320 : modest ? 520 : 760;
        parts = buildCloud(image, width);
        scene.add(parts.points);
        resize();
      } catch {
        onFailure();
      }
    };
    image.onerror = onFailure;
    image.src = SOURCE;

    const animate = (now: number) => {
      frame = window.requestAnimationFrame(animate);
      if (!active || !parts) return;

      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const uniforms = parts.material.uniforms;
      uniforms.uTime.value = now / 1000;
      uniforms.uLightMode.value = document.documentElement.dataset.theme === "light" ? 1 : 0;
      uniforms.uProgress.value = MathUtils.damp(
        uniforms.uProgress.value,
        reduceMotion ? 0 : progress.current,
        3,
        delta,
      );
      const scale = (anchor.height * 2) / Math.max(host.clientHeight, 1);
      uniforms.uScale.value = scale;
      uniforms.uDpr.value = Math.min(window.devicePixelRatio || 1, 1.75);
      parts.points.position.y = 1 - ((anchor.top + anchor.height / 2) * 2) / Math.max(host.clientHeight, 1);
      parts.points.rotation.y = MathUtils.damp(
        parts.points.rotation.y,
        reduceMotion ? 0 : 0.015 * pointer.x,
        3,
        delta,
      );
      faceContour.scale.setScalar(scale);
      faceContour.position.y = parts.points.position.y;
      faceContour.rotation.y = parts.points.rotation.y;
      (faceContour.material as LineDashedMaterial).opacity =
        0.24 * (1 - Math.min(1, uniforms.uProgress.value * 1.15));

      const worldX = pointer.x * (camera.right - camera.left) / 2;
      const worldY = pointer.y;
      uniforms.uPointer.value.set(
        (worldX - parts.points.position.x) / Math.max(scale, 0.001),
        (worldY - parts.points.position.y) / Math.max(scale, 0.001),
      );
      uniforms.uPointerStrength.value = MathUtils.damp(
        uniforms.uPointerStrength.value,
        reduceMotion || !hovering ? 0 : 1,
        4,
        delta,
      );

      renderer.render(scene, camera);
      if (!fired) {
        fired = true;
        onReady();
      }
    };
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerenter", setPointer);
      canvas.removeEventListener("pointermove", setPointer);
      canvas.removeEventListener("pointerleave", clearPointer);
      image.onload = null;
      image.onerror = null;
      if (parts) {
        parts.geometry.dispose();
        parts.material.dispose();
      }
      faceContour.geometry.dispose();
      (faceContour.material as LineDashedMaterial).dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [onFailure, onReady, progress, reduceMotion]);

  return <div ref={hostRef} style={{ position: "absolute", inset: 0 }} />;
}
