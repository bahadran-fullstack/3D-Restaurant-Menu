"use client";

import { Suspense, useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  Preload,
} from "@react-three/drei";
import { easing } from "maath";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import Burger from "./Burger";
import type { BurgerConfig, IngredientId } from "@/types";

export type Quality = "high" | "lite";
export type ViewPreset = "default" | "top" | "side" | "close";

const VIEW_POSITIONS: Record<ViewPreset, [number, number, number]> = {
  default: [4.3, 2.5, 5.1],
  top: [0.5, 6.6, 1.9],
  side: [6.3, 1.5, 0.6],
  close: [3.1, 1.9, 3.5],
};

/* ------------------------------------------------------------------ */
/*  Camera rig — animates to a preset when `view` changes              */
/* ------------------------------------------------------------------ */

function CameraRig({ view }: { view: ViewPreset }) {
  const goal = useRef(new THREE.Vector3(...VIEW_POSITIONS[view]));
  const deadline = useRef(0);
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as unknown as OrbitControlsImpl | null;
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    goal.current.set(...VIEW_POSITIONS[view]);
    deadline.current = performance.now() + 1700;
  }, [view]);

  useEffect(() => {
    const stop = () => (deadline.current = 0);
    const el = gl.domElement;
    el.addEventListener("pointerdown", stop);
    return () => el.removeEventListener("pointerdown", stop);
  }, [gl]);

  useFrame((_, dt) => {
    if (!controls || performance.now() > deadline.current) return;
    easing.damp3(camera.position, goal.current, 0.4, dt);
    easing.damp3(controls.target, [0, 0.8, 0], 0.35, dt);
    controls.update();
  });
  return null;
}

/* ------------------------------------------------------------------ */
/*  Lights + studio environment + ground shadow                        */
/* ------------------------------------------------------------------ */

function Stage({ quality }: { quality: Quality }) {
  return (
    <>
      {/* neutral white studio lighting for the cool light theme */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 3]} intensity={1.05} color="#ffffff" />
      <directionalLight position={[-5, 3, -4]} intensity={0.5} color="#eef2f7" />
      <pointLight
        position={[0, 3.4, 2.6]}
        intensity={4.5}
        decay={2}
        distance={14}
        color="#ffffff"
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          position={[0, 5, 2]}
          rotation-x={Math.PI / 2}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#f0f4f8"
          position={[-5, 2, -3]}
          rotation-y={Math.PI / 2}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.0}
          color="#e8edf3"
          position={[5, 1.5, 3]}
          rotation-y={-Math.PI / 2}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="circle"
          intensity={1.8}
          color="#ffffff"
          position={[0, 1, 8]}
          scale={3}
        />
      </Environment>
      <ContactShadows
        position={[0, -0.13, 0]}
        opacity={0.28}
        scale={10}
        blur={3}
        far={4.5}
        resolution={quality === "high" ? 512 : 256}
        color="#5b6472"
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Canvas                                                             */
/* ------------------------------------------------------------------ */

export interface BurgerCanvasProps {
  config: BurgerConfig;
  explode?: number;
  spin?: number;
  scrollRef?: MutableRefObject<number>;
  selected?: IngredientId | null;
  onSelect?: (id: IngredientId) => void;
  view?: ViewPreset;
  quality?: Quality;
  /** slow idle rotation when `spin` is not provided */
  autoRotate?: boolean;
  showBoard?: boolean;
  floatBob?: boolean;
  /** when provided, the render loop pauses while out of view */
  inView?: boolean;
  className?: string;
}

export default function BurgerCanvas({
  config,
  explode = 0,
  spin,
  scrollRef,
  selected,
  onSelect,
  view = "default",
  quality = "high",
  autoRotate = false,
  showBoard = true,
  floatBob = true,
  inView,
  className,
}: BurgerCanvasProps) {
  const spinSpeed = spin ?? (autoRotate ? 0.22 : 0);
  const frameloop: "always" | "never" =
    inView === undefined || inView ? "always" : "never";

  return (
    <div className={className}>
      <Canvas
        frameloop={frameloop}
        dpr={quality === "high" ? [1, 2] : [1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: VIEW_POSITIONS.default, fov: 36, near: 0.1, far: 60 }}
        performance={{ min: 0.4 }}
      >
        <Suspense fallback={null}>
          <Burger
            config={config}
            explode={explode}
            spin={spinSpeed}
            scrollRef={scrollRef}
            selected={selected}
            onSelect={onSelect}
            showBoard={showBoard}
            floatBob={floatBob}
          />
          <Stage quality={quality} />
          <Preload all />
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          minDistance={3.2}
          maxDistance={9.5}
          minPolarAngle={0.25}
          maxPolarAngle={Math.PI / 2 + 0.15}
          target={[0, 0.8, 0]}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.9}
        />
        <CameraRig view={view} />
        <AdaptiveDpr pixelated={false} />
      </Canvas>
    </div>
  );
}
