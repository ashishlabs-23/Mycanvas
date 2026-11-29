import { Component, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useMotionReduced } from "../context/MotionPreference";
import styles from "./HeroFigure.module.css";

const MODEL_URL = "/models/hero-figure.glb";

/** The bust is normalised to this height so lighting and framing stay stable
 *  whatever units the generated model comes in. */
const FIGURE_HEIGHT = 2.15;

/** The generated mesh faces +X; turn it to face the camera. */
const FIGURE_YAW = -Math.PI / 2;

/** Vertical placement of the bust inside the stage. */
const FIGURE_Y = 0.2;

function Figure({ onReady }: { onReady: () => void }) {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<THREE.Group>(null);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const narrow = height > width * 1.05;
  const fit = narrow ? 0.58 : 1;
  const reduceMotion = useMotionReduced();
  const pointer = useThree((state) => state.pointer);

  const model = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = FIGURE_HEIGHT / Math.max(size.y, 0.001);
    clone.position.set(-center.x * scale, -center.y * scale + FIGURE_Y, -center.z * scale);
    clone.scale.setScalar(scale);
    clone.rotation.y = FIGURE_YAW;
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = false;
        child.receiveShadow = false;
        const material = child.material as THREE.MeshStandardMaterial;
        if (material) {
          material.roughness = Math.min(1, (material.roughness ?? 0.7) * 1.05);
          material.envMapIntensity = 0.55;
        }
      }
    });
    return clone;
  }, [scene]);

  useEffect(() => {
    onReady();
  }, [onReady]);

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;
    const t = state.clock.elapsedTime;
    const idle = reduceMotion ? 0 : Math.sin(t * 0.32) * 0.045;
    const targetY = reduceMotion ? 0 : pointer.x * 0.26 + idle;
    const targetX = reduceMotion ? 0 : -pointer.y * 0.08;
    const damp = 1 - Math.pow(0.001, delta);
    node.rotation.y += (targetY - node.rotation.y) * damp;
    node.rotation.x += (targetX - node.rotation.x) * damp;

    // Scroll: the figure rises a little and turns away as the hero leaves.
    const scroll = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
    node.position.y = scroll * 0.55;
    node.rotation.z = scroll * -0.06;
  });

  return (
    <group ref={group} scale={fit}>
      <primitive object={model} />
    </group>
  );
}

/** If the model cannot load, the poster stays and the canvas is dropped. */
class StageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Rig({ reduceMotion }: { reduceMotion: boolean }) {
  const { camera } = useThree();
  const pointer = useThree((state) => state.pointer);

  useFrame((_, delta) => {
    if (reduceMotion) return;
    const damp = 1 - Math.pow(0.002, delta);
    camera.position.x += (pointer.x * 0.35 - camera.position.x) * damp;
    camera.position.y += (0.2 + pointer.y * 0.12 - camera.position.y) * damp;
    camera.lookAt(0, 0.12, 0);
  });

  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.32} color="#c9d2e4" />
      <directionalLight position={[2.2, 3.2, 3.0]} intensity={2.6} color="#ffcf9e" />
      <directionalLight position={[-2.6, 1.6, -3.2]} intensity={0.9} color="#9fb4ff" />
      <directionalLight position={[0, -2.4, 2.2]} intensity={0.3} color="#d6a56a" />
    </>
  );
}

export function HeroFigure() {
  const reduceMotion = useMotionReduced();
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);
  const [hasModel, setHasModel] = useState(false);
  const [active, setActive] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    let cancelled = false;
    fetch(MODEL_URL, { method: "HEAD" })
      .then((response) => {
        if (!cancelled) setHasModel(response.ok);
      })
      .catch(() => {
        if (!cancelled) setHasModel(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setSupported(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setSupported(false);
    }
  }, []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "120px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.stage} ref={wrapRef} aria-hidden="true">
      <div
        className={`${styles.poster} ${ready ? styles.posterHidden : ""}`}
        aria-hidden="true"
      />

      {supported && hasModel ? (
        <div className={`${styles.canvasWrap} ${ready ? styles.canvasReady : ""}`}>
          <StageBoundary>
          <Canvas
            camera={{ position: [0, 0.2, 4.7], fov: 30 }}
            dpr={[1, 1.75]}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            frameloop={active ? "always" : "never"}
          >
            <Lights />
            <Suspense fallback={null}>
              <Figure onReady={onReady} />
            </Suspense>
            <Rig reduceMotion={reduceMotion} />
          </Canvas>
          </StageBoundary>
        </div>
      ) : null}

      <div className={styles.scan} />
      <div className={styles.scrim} />
      <div className={styles.grain} />
    </div>
  );
}
