"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  Preload,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import {
  CIRCUIT_CENTERLINE,
  RaceCircuit,
} from "@/components/showroom/RaceCircuit";
import { MorningSky } from "@/components/showroom/MorningSky";
import { sampleShowroomState, type ShowroomState } from "./showroomTimeline";
import {
  sampleIntroToCh02Camera,
  type IntroTransitionCameraState,
} from "./introTransition";
import DoorBrandDecals from "@/components/motorsport/3d/3d-car-gltfjsx/components/DoorBrandDecals";
import FrontCarbonShields from "@/components/motorsport/3d/3d-car-gltfjsx/components/FrontCarbonFascia";
import CarUnderglow from "@/components/motorsport/3d/3d-car-gltfjsx/components/CarUnderglow";

const BMW_GLB_URL = "/models/scene.glb";
const WHEEL_ROOT_NAMES = [
  "wheel_FL",
  "wheel_FR",
  "wheel_BL",
  "wheel_BR",
] as const;

// Exact end-to-end vector of CIRCUIT_CENTERLINE: P6(-13.5, 0, 58) - P0(14, 0, -58)
const TRACK_TILE_DX = -27.5;
const TRACK_TILE_DZ = 116.0;
const TRACK_TILE_LEN = Math.hypot(TRACK_TILE_DX, TRACK_TILE_DZ);

useGLTF.preload(BMW_GLB_URL);

/* ---------- Error Boundary for graceful WebGL/GLB failure handling ---------- */
interface SceneErrorBoundaryProps {
  children: ReactNode;
  onError: () => void;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  constructor(props: SceneErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/* ---------- Choreography Keyframes (Stages 01-04 + Stage 05 Approach) ---------- */
interface DriftKeyframe {
  camOffset: [number, number, number];
  targetOffset: [number, number, number];
  fov: number;
  carLateral: number;
  carYaw: number;
  carRoll: number;
  frontSteer: number;
  screenBias: number;
  speedMul: number;
}

const DRIFT_KEYFRAMES: readonly DriftKeyframe[] = [
  // Stage 01 (0%) — Starting Grid: BMW on RIGHT, near-symmetrical front view, spacious framing
  {
    camOffset: [-0.85, 1.06, -7.65],
    targetOffset: [0, 0.42, -0.1],
    fov: 38,
    carLateral: -1.15,
    carYaw: 0.06,
    carRoll: 0.0,
    frontSteer: 0.0,
    screenBias: 0.21,
    speedMul: 1.0,
  },
  // Stage 02 (27%) — Corner Drift Entry: BMW sweeps LEFT, 20-30 deg front 3/4 + cornering roll
  {
    camOffset: [1.95, 1.18, -7.85],
    targetOffset: [0, 0.42, 0.0],
    fov: 39,
    carLateral: 1.45,
    carYaw: -0.34,
    carRoll: 0.026,
    frontSteer: 0.26,
    screenBias: -0.21,
    speedMul: 1.32,
  },
  // Stage 03 (55%) — Apex Drift Exit: BMW counter-drifts RIGHT, opposite front 3/4 + acceleration
  {
    camOffset: [-2.1, 1.15, -7.65],
    targetOffset: [0, 0.42, 0.0],
    fov: 40,
    carLateral: -1.45,
    carYaw: 0.32,
    carRoll: -0.026,
    frontSteer: -0.24,
    screenBias: 0.21,
    speedMul: 1.65,
  },
  // Stage 04 (80%) — Poster Lock-In: BMW on RIGHT, dramatic low front 3/4 (~33 deg relative front angle)
  {
    camOffset: [-3.85, 1.08, -7.25],
    targetOffset: [0, 0.42, 0.0],
    fov: 37,
    carLateral: -1.3,
    carYaw: -0.09,
    carRoll: 0.008,
    frontSteer: 0.08,
    screenBias: 0.22,
    speedMul: 1.85,
  },
];

interface SampledDriftState {
  camOffset: [number, number, number];
  targetOffset: [number, number, number];
  fov: number;
  carLateral: number;
  carYaw: number;
  carRoll: number;
  frontSteer: number;
  screenBias: number;
  speedMul: number;
  driftIntensity: number;
}

function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function blendKeyframes(
  a: DriftKeyframe,
  b: DriftKeyframe,
  t: number,
  extraRoll: number,
  driftIntensity: number,
  out: SampledDriftState
): SampledDriftState {
  out.camOffset[0] = lerpNum(a.camOffset[0], b.camOffset[0], t);
  out.camOffset[1] = lerpNum(a.camOffset[1], b.camOffset[1], t);
  out.camOffset[2] = lerpNum(a.camOffset[2], b.camOffset[2], t);

  out.targetOffset[0] = lerpNum(a.targetOffset[0], b.targetOffset[0], t);
  out.targetOffset[1] = lerpNum(a.targetOffset[1], b.targetOffset[1], t);
  out.targetOffset[2] = lerpNum(a.targetOffset[2], b.targetOffset[2], t);

  out.fov = lerpNum(a.fov, b.fov, t);
  out.carLateral = lerpNum(a.carLateral, b.carLateral, t);
  out.carYaw = lerpNum(a.carYaw, b.carYaw, t);
  out.carRoll = lerpNum(a.carRoll, b.carRoll, t) + extraRoll;
  out.frontSteer = lerpNum(a.frontSteer, b.frontSteer, t);
  out.screenBias = lerpNum(a.screenBias, b.screenBias, t);
  out.speedMul = lerpNum(a.speedMul, b.speedMul, t);
  out.driftIntensity = driftIntensity;
  return out;
}

interface FenderApproachBounds {
  camPos: [number, number, number];
  targetPos: [number, number, number];
}

function sampleDriftState(
  progress: number,
  reducedMotion: boolean,
  fenderBounds: FenderApproachBounds,
  out: SampledDriftState
): SampledDriftState {
  const [k0, k1, k2, k3] = DRIFT_KEYFRAMES;

  if (reducedMotion) {
    return blendKeyframes(k0, k0, 0, 0, 0, out);
  }

  const p = Math.max(0, Math.min(1, progress));

  if (p <= 0.05) {
    return blendKeyframes(k0, k0, 0, 0, 0.12, out);
  }
  if (p < 0.23) {
    const raw = (p - 0.05) / (0.23 - 0.05);
    const t = easeInOutCubic(raw);
    const drift = 0.15 + Math.sin(raw * Math.PI) * 0.85;
    return blendKeyframes(k0, k1, t, Math.sin(raw * Math.PI) * 0.032, drift, out);
  }
  if (p <= 0.32) {
    return blendKeyframes(k1, k1, 0, 0, 0.65, out);
  }
  if (p < 0.51) {
    const raw = (p - 0.32) / (0.51 - 0.32);
    const t = easeInOutCubic(raw);
    const drift = 0.55 + Math.sin(raw * Math.PI) * 0.45;
    return blendKeyframes(k1, k2, t, -Math.sin(raw * Math.PI) * 0.032, drift, out);
  }
  if (p <= 0.6) {
    return blendKeyframes(k2, k2, 0, 0, 0.6, out);
  }
  if (p < 0.76) {
    const raw = (p - 0.6) / (0.76 - 0.6);
    const t = easeInOutCubic(raw);
    const drift = 0.45 - raw * 0.25;
    return blendKeyframes(k2, k3, t, Math.sin(raw * Math.PI) * 0.018, drift, out);
  }
  if (p <= 0.82) {
    return blendKeyframes(k3, k3, 0, 0, 0.2, out);
  }

  // Stage 05 (82% -> 95% zoom, 95% -> 100% hold): Collision-free arc around nose into ultra-close navy-blue side panel
  const approachT = easeInOutCubic(Math.min(1, (p - 0.82) / 0.13));
  const arcSwing = Math.sin(approachT * Math.PI);
  // Waypoint stays well outside the nose/width before diving alongside +X navy-blue door panel
  const midCamX = Math.max(1.85, fenderBounds.camPos[0] + 0.45);
  const midCamY = lerpNum(k3.camOffset[1], fenderBounds.camPos[1], 0.55);
  const midCamZ = -3.25;

  const u = approachT;
  const inv = 1 - u;
  out.camOffset[0] =
    inv * inv * k3.camOffset[0] +
    2 * inv * u * (midCamX + arcSwing * 0.25) +
    u * u * fenderBounds.camPos[0];
  out.camOffset[1] =
    inv * inv * k3.camOffset[1] +
    2 * inv * u * midCamY +
    u * u * fenderBounds.camPos[1];
  out.camOffset[2] =
    inv * inv * k3.camOffset[2] +
    2 * inv * u * midCamZ +
    u * u * fenderBounds.camPos[2];

  out.targetOffset[0] = lerpNum(
    k3.targetOffset[0],
    fenderBounds.targetPos[0],
    approachT
  );
  out.targetOffset[1] = lerpNum(
    k3.targetOffset[1],
    fenderBounds.targetPos[1],
    approachT
  );
  out.targetOffset[2] = lerpNum(
    k3.targetOffset[2],
    fenderBounds.targetPos[2],
    approachT
  );

  out.fov = lerpNum(k3.fov, 8.5, approachT);
  out.carLateral = k3.carLateral;
  out.carYaw = lerpNum(k3.carYaw, -0.02, approachT);
  out.carRoll = lerpNum(k3.carRoll, 0.0, approachT);
  out.frontSteer = lerpNum(k3.frontSteer, 0.0, approachT);
  out.screenBias = lerpNum(k3.screenBias, 0.0, approachT);
  out.speedMul = lerpNum(k3.speedMul, 1.15, approachT);
  out.driftIntensity = lerpNum(0.2, 0.04, approachT);
  return out;
}

/* ---------- Aerodynamic Slipstream & Tarmac Speed Streaks (InstancedMesh) ---------- */
const WIND_COUNT = 34;
const TARMAC_STREAK_COUNT = 44;

interface WindStreakData {
  x: number;
  y: number;
  z: number;
  speed: number;
  length: number;
  thick: number;
}

function createWindStreakSeeds(): WindStreakData[] {
  let s = 7109;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: WIND_COUNT }, () => {
    const side = rand() > 0.5 ? 1 : -1;
    return {
      // Keep streaks purely along outer aero flanks & upper peripheral edges — never cutting through the grille
      x: side * (1.72 + rand() * 3.8),
      y: 0.16 + rand() * 1.65,
      z: -11 + rand() * 22,
      speed: 26 + rand() * 20,
      length: 0.9 + rand() * 1.9,
      thick: 0.0065,
    };
  });
}

function createTarmacStreakSeeds(): WindStreakData[] {
  let s = 9421;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: TARMAC_STREAK_COUNT }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    // Cluster tightly around front tyre channels & wide asphalt shoulders for fast ground-level optical flow
    const laneOffset = i < 20 ? 0.85 + rand() * 0.55 : 1.45 + rand() * 3.4;
    return {
      x: side * laneOffset,
      y: 0.018 + rand() * 0.09,
      z: -14 + rand() * 22,
      speed: 22 + rand() * 10,
      length: 0.35 + rand() * 0.95,
      thick: 0.011 + rand() * 0.012,
    };
  });
}

function WindAirStreaks({
  speedMulRef,
  portalRef,
  reducedMotion,
}: {
  speedMulRef: MutableRefObject<number>;
  portalRef: MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const tarmacRef = useRef<THREE.InstancedMesh>(null);
  const tarmacMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const seeds = useMemo(() => createWindStreakSeeds(), []);
  const tarmacSeeds = useMemo(() => createTarmacStreakSeeds(), []);

  const zPosRef = useRef<Float32Array>(
    Float32Array.from(seeds.map((d) => d.z))
  );
  const tarmacZRef = useRef<Float32Array>(
    Float32Array.from(tarmacSeeds.map((d) => d.z))
  );
  const dummyRef = useRef<THREE.Object3D>(new THREE.Object3D());

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    const tarmac = tarmacRef.current;
    const tarmacMat = tarmacMatRef.current;
    if (!mesh || !mat || !tarmac || !tarmacMat || reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const speedFactor = speedMulRef.current;
    const portalFade = 1 - portalRef.current;
    const dummy = dummyRef.current;

    mat.opacity =
      THREE.MathUtils.clamp(0.06 + speedFactor * 0.06, 0.06, 0.17) *
      portalFade;
    const zArr = zPosRef.current;
    for (let i = 0; i < WIND_COUNT; i++) {
      const d = seeds[i];
      let z = zArr[i] + dt * d.speed * (0.8 + speedFactor * 0.72);
      if (z > 9.5) z -= 22;
      zArr[i] = z;

      dummy.position.set(d.x, d.y, z);
      dummy.scale.set(
        d.thick,
        d.thick,
        d.length * (0.65 + speedFactor * 0.55)
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;

    tarmacMat.opacity =
      THREE.MathUtils.clamp(0.11 + speedFactor * 0.08, 0.1, 0.24) *
      portalFade;
    const tzArr = tarmacZRef.current;
    for (let i = 0; i < TARMAC_STREAK_COUNT; i++) {
      const d = tarmacSeeds[i];
      let z = tzArr[i] + dt * d.speed * (0.85 + speedFactor * 0.65);
      if (z > 7.0) z -= 22;
      tzArr[i] = z;

      dummy.position.set(d.x, d.y, z);
      dummy.scale.set(
        d.thick,
        0.004,
        d.length * (0.75 + speedFactor * 0.7)
      );
      dummy.updateMatrix();
      tarmac.setMatrixAt(i, dummy.matrix);
    }
    tarmac.instanceMatrix.needsUpdate = true;
  });

  if (reducedMotion) return null;

  return (
    <>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, WIND_COUNT]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial
          ref={matRef}
          color="#c6e2ff"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </instancedMesh>
      <instancedMesh
        ref={tarmacRef}
        args={[undefined, undefined, TARMAC_STREAK_COUNT]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial
          ref={tarmacMatRef}
          color="#b2c6dc"
          transparent
          opacity={0.18}
          depthWrite={false}
          toneMapped={false}
        />
      </instancedMesh>
    </>
  );
}

/* ---------- Rear Wheel Drift Smoke (Dynamic with Drift & Speed) ---------- */
const SMOKE_PUFFS_PER_WHEEL = 18;

interface SmokePuffSeed {
  phase: number;
  speed: number;
  size: number;
  driftX: number;
  driftZ: number;
  riseY: number;
  rot: number;
}

function createSmokeSeeds(seedNum: number): SmokePuffSeed[] {
  let s = seedNum;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: SMOKE_PUFFS_PER_WHEEL }, (_, i) => ({
    phase: i / SMOKE_PUFFS_PER_WHEEL,
    speed: 0.75 + rand() * 0.55,
    size: 0.32 + rand() * 0.42,
    driftX: (rand() - 0.5) * 0.65,
    driftZ: 1.2 + rand() * 2.1,
    riseY: 0.35 + rand() * 0.55,
    rot: rand() * Math.PI * 2,
  }));
}

function createDriftSmokeTexture(): THREE.CanvasTexture {
  const size = 192;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    4,
    size / 2,
    size / 2,
    size / 2 - 4
  );
  grad.addColorStop(0, "rgba(235, 242, 250, 0.78)");
  grad.addColorStop(0.32, "rgba(215, 228, 242, 0.44)");
  grad.addColorStop(0.68, "rgba(195, 212, 232, 0.14)");
  grad.addColorStop(1, "rgba(195, 212, 232, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function WheelSmokeCluster({
  position,
  seedNum,
  texture,
  driftRef,
  speedMulRef,
  biasX,
}: {
  position: [number, number, number];
  seedNum: number;
  texture: THREE.CanvasTexture;
  driftRef: MutableRefObject<number>;
  speedMulRef: MutableRefObject<number>;
  biasX: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const seeds = useMemo(() => createSmokeSeeds(seedNum), [seedNum]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;
    const drift = driftRef.current;
    const speedFactor = speedMulRef.current;
    const baseOpacity = THREE.MathUtils.clamp(0.08 + drift * 0.28, 0.07, 0.36);

    for (let i = 0; i < seeds.length; i++) {
      const sprite = group.children[i] as THREE.Sprite | undefined;
      if (!sprite) continue;
      const seed = seeds[i];
      const life =
        (seed.phase + t * seed.speed * (0.7 + speedFactor * 0.45)) % 1;

      const expand = 0.6 + life * 1.9;
      sprite.position.set(
        (seed.driftX + biasX) * life,
        seed.riseY * life,
        seed.driftZ * life * (0.8 + speedFactor * 0.35)
      );
      sprite.scale.set(seed.size * expand * 1.45, seed.size * expand, 1);

      const fadeIn = THREE.MathUtils.smoothstep(life, 0, 0.18);
      const fadeOut = 1 - THREE.MathUtils.smoothstep(life, 0.48, 1);
      const spriteMat = sprite.material as THREE.SpriteMaterial;
      spriteMat.rotation = seed.rot + life * 0.6;
      spriteMat.opacity = baseOpacity * fadeIn * fadeOut;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {seeds.map((_, idx) => (
        <sprite key={idx}>
          <spriteMaterial
            map={texture}
            color="#d4e2f2"
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </sprite>
      ))}
    </group>
  );
}

function WheelDriftSmoke({
  driftRef,
  speedMulRef,
  reducedMotion,
}: {
  driftRef: MutableRefObject<number>;
  speedMulRef: MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const texture = useMemo(() => createDriftSmokeTexture(), []);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  if (reducedMotion) return null;

  return (
    <group name="opening-wheel-smoke">
      <WheelSmokeCluster
        position={[-0.92, 0.14, 1.55]}
        seedNum={3107}
        texture={texture}
        driftRef={driftRef}
        speedMulRef={speedMulRef}
        biasX={-0.35}
      />
      <WheelSmokeCluster
        position={[0.92, 0.14, 1.55]}
        seedNum={5281}
        texture={texture}
        driftRef={driftRef}
        speedMulRef={speedMulRef}
        biasX={0.35}
      />
    </group>
  );
}

/* ---------- Isolated Cloned BMW M Hybrid V8 + Wheel Pivots + Spin Blur + Lights ---------- */
function createWheelBlurTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Subtle dark radial spoke motion smudge
  for (let i = 0; i < 24; i++) {
    const a0 = (i / 24) * Math.PI * 2;
    const a1 = a0 + 0.14;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, size * 0.45, a0, a1);
    ctx.closePath();
    ctx.fillStyle =
      i % 2 === 0
        ? "rgba(215, 228, 245, 0.24)"
        : "rgba(30, 42, 68, 0.34)";
    ctx.fill();
  }

  // Concentric high-speed alloy rim rings
  const ringGrad = ctx.createRadialGradient(
    cx,
    cy,
    size * 0.1,
    cx,
    cy,
    size * 0.49
  );
  ringGrad.addColorStop(0.0, "rgba(180, 195, 215, 0.1)");
  ringGrad.addColorStop(0.38, "rgba(220, 232, 248, 0.32)");
  ringGrad.addColorStop(0.68, "rgba(165, 185, 210, 0.28)");
  ringGrad.addColorStop(0.84, "rgba(230, 242, 255, 0.48)");
  ringGrad.addColorStop(0.92, "rgba(226, 35, 26, 0.3)");
  ringGrad.addColorStop(1.0, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = ringGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface WheelRigEntry {
  spinPivot: THREE.Group;
  steerPivot: THREE.Group | null;
  blurDisc: THREE.Mesh;
  blurMat: THREE.MeshBasicMaterial;
  radius: number;
}

interface ClonedBMWProps {
  wheelSpeedRef: MutableRefObject<number>;
  frontSteerRef: MutableRefObject<number>;
  reducedMotion: boolean;
  onModelReady: (fenderBounds: FenderApproachBounds) => void;
}

function ClonedBMWVehicle({
  wheelSpeedRef,
  frontSteerRef,
  reducedMotion,
  onModelReady,
}: ClonedBMWProps) {
  const { scene } = useGLTF(BMW_GLB_URL);

  const alignRef = useRef<THREE.Group>(null);
  const bodyMeshRef = useRef<THREE.Mesh | null>(null);
  const doorLeftMeshRef = useRef<THREE.Mesh | null>(null);
  const doorRightMeshRef = useRef<THREE.Mesh | null>(null);
  const frontBumperMeshRef = useRef<THREE.Mesh | null>(null);
  const frontBumperMiscMeshRef = useRef<THREE.Mesh | null>(null);
  const wheelsRef = useRef<WheelRigEntry[]>([]);
  const wheelBlurGeoRef = useRef<THREE.CircleGeometry | null>(null);
  const wheelBlurTex = useMemo(() => createWheelBlurTexture(), []);
  const [decalsReady, setDecalsReady] = useState(false);

  // Clone the cached GLTF hierarchy and exterior paint material so shared resources are never mutated.
  const clonedAsset = useMemo(() => {
    const clone = scene.clone(true);
    let clonedPaintMat = null as THREE.MeshPhysicalMaterial | null;

    clone.traverse((obj) => {
      if (obj.name === "DAMAGE" || obj.name.includes("_DAMAGE_")) {
        obj.visible = false;
      }

      if (obj instanceof THREE.Mesh) {
        const mat = obj.material;
        if (
          mat instanceof THREE.MeshPhysicalMaterial &&
          mat.name.includes("Vehicle_Exterior_mm_ext")
        ) {
          if (!clonedPaintMat) {
            clonedPaintMat = mat.clone();
            clonedPaintMat.color.multiplyScalar(0.5);
          }
          obj.material = clonedPaintMat;
        }
      }
    });

    return { clone, clonedPaintMat };
  }, [scene]);

  useEffect(() => {
    return () => {
      clonedAsset.clonedPaintMat?.dispose();
      wheelBlurTex.dispose();
      wheelBlurGeoRef.current?.dispose();
      for (const entry of wheelsRef.current) {
        entry.blurMat.dispose();
      }
    };
  }, [clonedAsset, wheelBlurTex]);

  // Normalize scale via actual bounding box, ground all 4 tyres at y = 0, and wire axle pivots.
  useLayoutEffect(() => {
    const align = alignRef.current;
    const root = clonedAsset.clone;
    if (!align) return;

    align.position.set(0, 0, 0);
    align.rotation.set(0, 0, 0);
    align.scale.set(1, 1, 1);
    root.updateMatrixWorld(true);

    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      if (obj.name.startsWith("LOD_A_BODY_mm_ext_")) bodyMeshRef.current = obj;
      else if (obj.name.startsWith("LOD_A_DOOR_LEFT_mm_ext_"))
        doorLeftMeshRef.current = obj;
      else if (obj.name.startsWith("LOD_A_DOOR_RIGHT_mm_ext_"))
        doorRightMeshRef.current = obj;
      else if (obj.name.startsWith("LOD_A_FRONTBUMPER_mm_ext_"))
        frontBumperMeshRef.current = obj;
      else if (obj.name.startsWith("LOD_A_FRONTBUMPER_mm_misc_"))
        frontBumperMiscMeshRef.current = obj;
    });

    const rawBox = new THREE.Box3();
    align.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.visible) {
        let curr: THREE.Object3D | null = obj;
        let visible = true;
        while (curr) {
          if (!curr.visible) {
            visible = false;
            break;
          }
          curr = curr.parent;
        }
        if (visible) rawBox.expandByObject(obj);
      }
    });

    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);
    const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z);
    if (maxDim > 0) {
      align.scale.setScalar(5.0 / maxDim);
      align.updateMatrixWorld(true);
    }

    const getTyreBottomAndZ = (wheelName: string) => {
      const wg = root.getObjectByName(wheelName);
      if (!wg) return null;
      let tyre: THREE.Mesh | null = null;
      wg.traverse((c) => {
        if (c instanceof THREE.Mesh && c.name.includes("_TYRE_")) {
          tyre = c;
        }
      });
      if (!tyre) return null;
      const b = new THREE.Box3().setFromObject(tyre);
      const center = new THREE.Vector3();
      b.getCenter(center);
      return { minY: b.min.y, z: center.z };
    };

    const flInfo = getTyreBottomAndZ("wheel_FL");
    const blInfo = getTyreBottomAndZ("wheel_BL");
    if (flInfo && blInfo && blInfo.z - flInfo.z > 0.1) {
      const rakeAngle = Math.atan2(
        blInfo.minY - flInfo.minY,
        blInfo.z - flInfo.z
      );
      if (Math.abs(rakeAngle) < 0.12) {
        align.rotation.x = rakeAngle;
        align.updateMatrixWorld(true);
      }
    }

    let tyreMinY = Infinity;
    for (const wName of WHEEL_ROOT_NAMES) {
      const info = getTyreBottomAndZ(wName);
      if (info && info.minY < tyreMinY) tyreMinY = info.minY;
    }

    const scaledBox = new THREE.Box3();
    align.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.visible) {
        let curr: THREE.Object3D | null = obj;
        let visible = true;
        while (curr) {
          if (!curr.visible) {
            visible = false;
            break;
          }
          curr = curr.parent;
        }
        if (visible) scaledBox.expandByObject(obj);
      }
    });

    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    const groundY = Number.isFinite(tyreMinY) ? tyreMinY : scaledBox.min.y;
    align.position.set(-center.x, -groundY, -center.z);
    align.updateMatrixWorld(true);

    const finalBox = new THREE.Box3();
    align.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.visible) {
        let curr: THREE.Object3D | null = obj;
        let visible = true;
        while (curr) {
          if (!curr.visible) {
            visible = false;
            break;
          }
          curr = curr.parent;
        }
        if (visible) finalBox.expandByObject(obj);
      }
    });

    const centerZ = (finalBox.min.z + finalBox.max.z) * 0.5;
    onModelReady({
      camPos: [
        finalBox.max.x * 1.36,
        finalBox.max.y * 0.44,
        centerZ - 0.95,
      ],
      targetPos: [
        finalBox.max.x * 0.88,
        finalBox.max.y * 0.4,
        centerZ - 0.18,
      ],
    });

    const wheelEntries: WheelRigEntry[] = [];
    const tmpTyreBox = new THREE.Box3();
    const tmpWorldCenter = new THREE.Vector3();
    const tmpTyreSize = new THREE.Vector3();
    const alignScale = align.scale.x || 1;

    if (!wheelBlurGeoRef.current) {
      wheelBlurGeoRef.current = new THREE.CircleGeometry(1, 32);
    }

    const ensureWheelBlurDisc = (
      wName: string,
      spinPivot: THREE.Group,
      radius: number,
      tyreWidth: number,
      outerSign: number
    ) => {
      const existingDisc = spinPivot.getObjectByName(`${wName}_BlurDisc`);
      if (
        existingDisc instanceof THREE.Mesh &&
        existingDisc.material instanceof THREE.MeshBasicMaterial
      ) {
        return { blurDisc: existingDisc, blurMat: existingDisc.material };
      }

      const blurMat = new THREE.MeshBasicMaterial({
        map: wheelBlurTex,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
      });
      const blurDisc = new THREE.Mesh(wheelBlurGeoRef.current!, blurMat);
      blurDisc.name = `${wName}_BlurDisc`;
      blurDisc.rotation.y = Math.PI / 2;
      blurDisc.scale.setScalar((radius * 0.67) / alignScale);
      blurDisc.position.set((outerSign * tyreWidth * 0.43) / alignScale, 0, 0);
      spinPivot.add(blurDisc);
      return { blurDisc, blurMat };
    };

    for (const wName of WHEEL_ROOT_NAMES) {
      const wheelGroup = root.getObjectByName(wName);
      if (!wheelGroup) continue;

      const existingSteer = wheelGroup.getObjectByName(`${wName}_SteerPivot`);
      const existingSpin = wheelGroup.getObjectByName(`${wName}_SpinPivot`);
      if (existingSpin instanceof THREE.Group) {
        tmpTyreBox.setFromObject(existingSpin);
        tmpTyreBox.getCenter(tmpWorldCenter);
        tmpTyreBox.getSize(tmpTyreSize);
        const radius = Math.max(0.2, tmpTyreSize.y * 0.5);
        const outerSign = tmpWorldCenter.x >= 0 ? 1 : -1;
        const { blurDisc, blurMat } = ensureWheelBlurDisc(
          wName,
          existingSpin,
          radius,
          tmpTyreSize.x || 0.34,
          outerSign
        );
        wheelEntries.push({
          spinPivot: existingSpin,
          steerPivot: existingSteer instanceof THREE.Group ? existingSteer : null,
          blurDisc,
          blurMat,
          radius,
        });
        continue;
      }

      let tyreMesh: THREE.Mesh | null = null;
      const spinningParts: THREE.Object3D[] = [];
      wheelGroup.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        if (child.name.includes("_TYRE_")) {
          tyreMesh = child;
          spinningParts.push(child);
        } else if (
          child.name.includes("_WHEEL_") ||
          child.name.includes("_ROTOR_")
        ) {
          spinningParts.push(child);
        }
      });

      if (!tyreMesh || spinningParts.length === 0) continue;

      tmpTyreBox.setFromObject(tyreMesh);
      tmpTyreBox.getCenter(tmpWorldCenter);
      tmpTyreBox.getSize(tmpTyreSize);
      const radius = Math.max(0.2, tmpTyreSize.y * 0.5);
      const localCenter = wheelGroup.worldToLocal(tmpWorldCenter.clone());
      const outerSign = tmpWorldCenter.x >= 0 ? 1 : -1;

      const isFront = wName === "wheel_FL" || wName === "wheel_FR";
      const steerPivot = isFront ? new THREE.Group() : null;
      const spinPivot = new THREE.Group();
      spinPivot.name = `${wName}_SpinPivot`;

      if (steerPivot) {
        steerPivot.name = `${wName}_SteerPivot`;
        steerPivot.position.copy(localCenter);
        wheelGroup.add(steerPivot);
        steerPivot.add(spinPivot);
      } else {
        spinPivot.position.copy(localCenter);
        wheelGroup.add(spinPivot);
      }

      for (const part of spinningParts) {
        spinPivot.attach(part);
      }

      const { blurDisc, blurMat } = ensureWheelBlurDisc(
        wName,
        spinPivot,
        radius,
        tmpTyreSize.x || 0.34,
        outerSign
      );

      wheelEntries.push({
        spinPivot,
        steerPivot,
        blurDisc,
        blurMat,
        radius,
      });
    }

    wheelsRef.current = wheelEntries;
    setDecalsReady(true);
  }, [clonedAsset, onModelReady, wheelBlurTex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 0 : wheelSpeedRef.current;
    const steer = reducedMotion ? 0 : frontSteerRef.current;
    const blurOpacity = reducedMotion
      ? 0
      : THREE.MathUtils.clamp((speed - 8) / 28, 0, 0.72);

    const entries = wheelsRef.current;
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (!reducedMotion) {
        const angularVelocity = speed / Math.max(0.2, entry.radius);
        entry.spinPivot.rotation.x -= dt * angularVelocity;
        // Async texture rotation prevents stroboscopic wagon-wheel spoke freeze
        entry.blurDisc.rotation.z -= dt * 13.7;
      }
      entry.blurMat.opacity = blurOpacity;
      if (entry.steerPivot && !reducedMotion) {
        entry.steerPivot.rotation.y = THREE.MathUtils.damp(
          entry.steerPivot.rotation.y,
          steer,
          10,
          dt
        );
      }
    }
  });

  return (
    <group name="opening-bmw-vehicle">
      <group ref={alignRef}>
        <primitive object={clonedAsset.clone} />
        {decalsReady && (
          <>
            <DoorBrandDecals
              bodyRef={bodyMeshRef}
              doorLeftRef={doorLeftMeshRef}
              doorRightRef={doorRightMeshRef}
            />
            <FrontCarbonShields
              frontBumperRef={frontBumperMeshRef}
              frontBumperMiscRef={frontBumperMiscMeshRef}
            />
          </>
        )}
      </group>

      {/* Balanced White LED Headlight Lenses & Red Rear Taillight Glows */}
      <mesh position={[-0.83, 0.39, -2.15]}>
        <sphereGeometry args={[0.085, 14, 14]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh position={[0.845, 0.39, -2.15]}>
        <sphereGeometry args={[0.085, 14, 14]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <pointLight
        position={[-0.83, 0.42, -2.28]}
        color="#d9efff"
        intensity={9.5}
        distance={8}
        decay={2}
      />
      <pointLight
        position={[0.845, 0.42, -2.28]}
        color="#d9efff"
        intensity={9.5}
        distance={8}
        decay={2}
      />

      <mesh position={[-0.75, 0.74, 2.43]}>
        <boxGeometry args={[0.38, 0.045, 0.025]} />
        <meshBasicMaterial color="#ff001e" toneMapped={false} />
      </mesh>
      <mesh position={[0.75, 0.74, 2.43]}>
        <boxGeometry args={[0.38, 0.045, 0.025]} />
        <meshBasicMaterial color="#ff001e" toneMapped={false} />
      </mesh>

      <CarUnderglow />
    </group>
  );
}

/* ---------- Main Isolated Scene Rig (3-Tile Infinite Moving Track) ---------- */
interface DriftRigProps {
  progressRef: MutableRefObject<number>;
  introProgressRef: MutableRefObject<number>;
  introTransitionRef: MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
  onReady: () => void;
}

function OpeningDriftRig({
  progressRef,
  introProgressRef,
  introTransitionRef,
  reducedMotion,
  isMobile,
  onReady,
}: DriftRigProps) {
  const { size } = useThree();

  const carGroupRef = useRef<THREE.Group>(null);
  const skyGroupRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const sweepLightARef = useRef<THREE.PointLight>(null);
  const sweepLightBRef = useRef<THREE.PointLight>(null);

  // 3 tiled copies of Bhaiya's exact RaceCircuit sharing 1x generated geometries & materials
  const tileMasterRef = useRef<THREE.Group>(null);
  const tileAheadRef = useRef<THREE.Group>(null);
  const tileBehindRef = useRef<THREE.Group>(null);
  const clonedTilesRef = useRef<THREE.Object3D[]>([]);

  const smoothProgressRef = useRef(0);
  const smoothIntroProgressRef = useRef(0);
  const smoothTransitionRef = useRef(0);
  const prevProgressRef = useRef(0);
  const prevIntroProgressRef = useRef(0);
  const scrollBoostRef = useRef(0);
  const phaseRef = useRef(0);
  const portalRef = useRef(0);
  const elapsedRef = useRef(0);
  const wheelSpeedRef = useRef(reducedMotion ? 0 : 18.0);
  const speedMulRef = useRef(1.0);
  const driftIntensityRef = useRef(0.15);
  const frontSteerRef = useRef(0);
  const smoothRoadYawRef = useRef(0);
  const camChaseXRef = useRef(0);
  const camChaseZRef = useRef(0);
  const camChaseYawRef = useRef(0);
  const camInitRef = useRef(false);
  const carPitchRef = useRef(0);
  const firstFrameFiredRef = useRef(false);
  const modelReadyRef = useRef(false);

  const lastProjRef = useRef({ fov: 38, x: 0, y: 0 });
  const lastSizeRef = useRef({ w: 0, h: 0 });
  const fenderBoundsRef = useRef<FenderApproachBounds>({
    camPos: [1.36, 0.52, -0.9],
    targetPos: [0.88, 0.47, -0.13],
  });

  // Precomputed 256-sample LUT mapping treadmill phase [0..1) -> active road (x, yaw) at z_world = 0
  const phaseLut = useMemo(() => {
    const steps = 256;
    const roadX = new Float32Array(steps + 1);
    const roadYaw = new Float32Array(steps + 1);
    const pt = new THREE.Vector3();
    const tan = new THREE.Vector3();

    const findUForLocalZ = (
      targetZ: number,
      uMin: number,
      uMax: number
    ): number => {
      let lo = uMin;
      let hi = uMax;
      for (let iter = 0; iter < 16; iter++) {
        const mid = (lo + hi) * 0.5;
        CIRCUIT_CENTERLINE.getPointAt(mid, pt);
        if (pt.z < targetZ) lo = mid;
        else hi = mid;
      }
      return (lo + hi) * 0.5;
    };

    for (let i = 0; i <= steps; i++) {
      const phase = i / steps;
      if (phase <= 0.5) {
        const localZ = -phase * TRACK_TILE_DZ;
        const u = findUForLocalZ(localZ, 0.0, 0.52);
        CIRCUIT_CENTERLINE.getPointAt(u, pt);
        CIRCUIT_CENTERLINE.getTangentAt(u, tan).normalize();
        roadX[i] = pt.x + phase * TRACK_TILE_DX;
        roadYaw[i] = Math.atan2(tan.x, tan.z);
      } else {
        const localZ = (1 - phase) * TRACK_TILE_DZ;
        const u = findUForLocalZ(localZ, 0.48, 1.0);
        CIRCUIT_CENTERLINE.getPointAt(u, pt);
        CIRCUIT_CENTERLINE.getTangentAt(u, tan).normalize();
        roadX[i] = pt.x + (phase - 1) * TRACK_TILE_DX;
        roadYaw[i] = Math.atan2(tan.x, tan.z);
      }
    }

    return { steps, roadX, roadYaw };
  }, []);

  const stateBuf = useMemo<SampledDriftState>(
    () => ({
      camOffset: [-0.85, 1.06, -7.65],
      targetOffset: [0, 0.42, -0.1],
      fov: 38,
      carLateral: -1.15,
      carYaw: 0.06,
      carRoll: 0,
      frontSteer: 0,
      screenBias: 0.21,
      speedMul: 1.0,
      driftIntensity: 0.15,
    }),
    []
  );

  // Exact original post-intro camera choreography buffer (showroomTimeline.ts)
  const showroomBuf = useMemo<ShowroomState>(
    () => ({
      position: [-3.9, 1.02, -5.6],
      target: [0, 0.42, 0],
      fov: 38,
      carYaw: 0.04,
      screenBias: 0.22,
      verticalBias: -0.02,
      keyIntensity: 2.4,
      redRimIntensity: 24,
      blueRimIntensity: 14,
    }),
    []
  );

  // Zero-allocation buffer for the dedicated intro -> CH 02 camera transition
  const transitionBuf = useMemo<IntroTransitionCameraState>(
    () => ({
      camX: 0,
      camY: 0,
      camZ: 0,
      targetX: 0,
      targetY: 0,
      targetZ: 0,
      fov: 38,
      screenBias: 0,
      verticalBias: 0,
    }),
    []
  );

  // Replace terrain geometry with a seam-free 3-tile-aware sheared corridor and clone into ahead/behind tiles
  useEffect(() => {
    const master = tileMasterRef.current;
    const ahead = tileAheadRef.current;
    const behind = tileBehindRef.current;
    if (!master || !ahead || !behind) return;

    const source = master.children[0];
    if (!source) return;

    let seamlessTerrainGeo: THREE.BufferGeometry | null = null;
    let terrainMesh: THREE.Mesh | null = null;
    let origTerrainGeo: THREE.BufferGeometry | null = null;

    source.traverse((obj) => {
      if (
        !terrainMesh &&
        obj instanceof THREE.Mesh &&
        obj.geometry instanceof THREE.PlaneGeometry &&
        obj.position.y === 0
      ) {
        terrainMesh = obj;
      }
    });

    if (terrainMesh) {
      const meshRef = terrainMesh as THREE.Mesh;
      origTerrainGeo = meshRef.geometry;
      seamlessTerrainGeo = origTerrainGeo.clone();

      // Build extended 3-tile centerline samples so terrain stays flat under every tile's road & shoulders
      const basePts = CIRCUIT_CENTERLINE.getPoints(72);
      const extPts: THREE.Vector3[] = [];
      for (const tileIdx of [-1, 0, 1]) {
        const ox = tileIdx * TRACK_TILE_DX;
        const oz = tileIdx * TRACK_TILE_DZ;
        for (let j = 0; j < basePts.length; j++) {
          extPts.push(new THREE.Vector3(basePts[j].x + ox, 0, basePts[j].z + oz));
        }
      }

      const pos = seamlessTerrainGeo.attributes.position as THREE.BufferAttribute;
      const uv = seamlessTerrainGeo.attributes.uv as THREE.BufferAttribute;

      for (let i = 0; i < pos.count; i++) {
        const x0 = pos.getX(i);
        const z0 = pos.getZ(i);
        // Map [-75, +75] -> [-58, +58] and shear laterally along tile vector so adjacent tiles never overlap
        const z = z0 * (58 / 75);
        const x = x0 + (z / TRACK_TILE_DZ) * TRACK_TILE_DX;

        let minDist = Infinity;
        for (let j = 0; j < extPts.length; j++) {
          const d = Math.hypot(x - extPts[j].x, z - extPts[j].z);
          if (d < minDist) minDist = d;
        }

        let y = -0.028;
        if (minDist >= 10.6) {
          const bank = THREE.MathUtils.smoothstep(minDist, 10.6, 34);
          // Taper undulation smoothly to 0 at z = ±58 so neighboring tile hill seams match seamlessly
          const seamTaper = 1 - THREE.MathUtils.smoothstep(Math.abs(z), 42, 58);
          const undulation =
            (Math.sin(x * 0.085) * Math.cos(z * 0.07) * 0.65 +
              Math.sin(z * 0.14 + x * 0.05) * 0.35) *
            seamTaper;
          y = -0.028 + bank * (3.6 + undulation);
        }

        pos.setXYZ(i, x, y, z);
        if (uv) {
          uv.setXY(i, x0 / 150 + 0.5, z / TRACK_TILE_DZ + 0.5);
        }
      }

      pos.needsUpdate = true;
      if (uv) uv.needsUpdate = true;
      seamlessTerrainGeo.computeVertexNormals();
      meshRef.geometry = seamlessTerrainGeo;
    }

    const cloneA = source.clone(true);
    const cloneB = source.clone(true);
    ahead.add(cloneA);
    behind.add(cloneB);
    clonedTilesRef.current = [cloneA, cloneB];

    return () => {
      ahead.remove(cloneA);
      behind.remove(cloneB);
      clonedTilesRef.current = [];
      if (terrainMesh && origTerrainGeo) {
        (terrainMesh as THREE.Mesh).geometry = origTerrainGeo;
      }
      seamlessTerrainGeo?.dispose();
    };
  }, []);

  const handleModelReady = useMemo(
    () => (bounds: FenderApproachBounds) => {
      fenderBoundsRef.current = bounds;
      modelReadyRef.current = true;
    },
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetIntroP = introProgressRef.current;
    const inPortalStage = targetIntroP >= 0.8;
    const introDamp = reducedMotion ? 100 : inPortalStage ? 26.0 : 18.0;
    smoothIntroProgressRef.current = THREE.MathUtils.damp(
      smoothIntroProgressRef.current,
      targetIntroP,
      introDamp,
      dt
    );

    const dampFactor = reducedMotion ? 100 : 18.0;
    smoothProgressRef.current = THREE.MathUtils.damp(
      smoothProgressRef.current,
      progressRef.current,
      dampFactor,
      dt
    );

    const targetTrans = reducedMotion ? 1 : introTransitionRef.current;
    smoothTransitionRef.current = reducedMotion
      ? 1
      : THREE.MathUtils.damp(smoothTransitionRef.current, targetTrans, 10.5, dt);
    const transT = smoothTransitionRef.current;
    const inIntroMode = targetTrans <= 0.001 && transT <= 0.002;
    const poseBlend = easeInOutCubic(Math.max(0, Math.min(1, transT)));

    // Measure live scroll velocity to surge speed up as user scrolls
    const introScrollDelta = Math.abs(
      smoothIntroProgressRef.current - prevIntroProgressRef.current
    );
    prevIntroProgressRef.current = smoothIntroProgressRef.current;
    const scrollDelta = Math.abs(
      smoothProgressRef.current - prevProgressRef.current
    );
    prevProgressRef.current = smoothProgressRef.current;
    const activeScrollDelta = inIntroMode ? introScrollDelta : scrollDelta;
    const instantScrollRate = Math.min(
      1.4,
      (activeScrollDelta / Math.max(dt, 0.008)) * 1.1
    );
    scrollBoostRef.current = THREE.MathUtils.damp(
      scrollBoostRef.current,
      instantScrollRate,
      5.0,
      dt
    );

    // Phase A (Intro) uses full 0..1 including Stage 05 fender close-up.
    // Phase B/C (CH 02 -> CH 07) clamps drift cycle to 0..0.78 (no close-up portal).
    const driftSampleProgress = inIntroMode
      ? smoothIntroProgressRef.current
      : Math.max(0, Math.min(0.78, smoothProgressRef.current * 0.78));
    const s = sampleDriftState(
      driftSampleProgress,
      reducedMotion,
      fenderBoundsRef.current,
      stateBuf
    );

    // Prevent a 1-frame snap in speedMul/driftIntensity at the exact Phase A -> B boundary.
    const activeSpeedMul = inIntroMode
      ? s.speedMul
      : lerpNum(1.15, s.speedMul, poseBlend);
    const activeDriftIntensity = inIntroMode
      ? s.driftIntensity
      : lerpNum(0.04, s.driftIntensity, poseBlend);

    const totalSpeedMul = activeSpeedMul + scrollBoostRef.current;
    speedMulRef.current = totalSpeedMul;
    driftIntensityRef.current = activeDriftIntensity;

    // Single persistent infinite 3-tile track treadmill & wheel speed (never stops)
    if (!reducedMotion) {
      const worldSpeedMps = 22.0 * totalSpeedMul; // ~80 km/h -> 160+ km/h with scroll
      wheelSpeedRef.current = worldSpeedMps * 0.85;
      frontSteerRef.current = s.frontSteer;

      phaseRef.current =
        (phaseRef.current + (worldSpeedMps * dt) / TRACK_TILE_LEN) % 1;
    } else {
      wheelSpeedRef.current = 0;
      frontSteerRef.current = 0;
    }

    const phase = phaseRef.current;

    // Position the 3 tiled track copies in world space (Tile -1 -> Tile 0 -> Tile +1)
    if (tileAheadRef.current) {
      tileAheadRef.current.position.set(
        (-1 + phase) * TRACK_TILE_DX,
        0,
        (-1 + phase) * TRACK_TILE_DZ
      );
    }
    if (tileMasterRef.current) {
      tileMasterRef.current.position.set(
        phase * TRACK_TILE_DX,
        0,
        phase * TRACK_TILE_DZ
      );
    }
    if (tileBehindRef.current) {
      tileBehindRef.current.position.set(
        (1 + phase) * TRACK_TILE_DX,
        0,
        (1 + phase) * TRACK_TILE_DZ
      );
    }

    // Sample road centerline under z_world = 0 and smooth yaw across tile wrap
    const fIdx = Math.max(
      0,
      Math.min(phaseLut.steps - 0.0001, phase * phaseLut.steps)
    );
    const idx0 = Math.floor(fIdx);
    const frac = fIdx - idx0;
    const roadX = lerpNum(phaseLut.roadX[idx0], phaseLut.roadX[idx0 + 1], frac);
    const targetRoadYaw = lerpNum(
      phaseLut.roadYaw[idx0],
      phaseLut.roadYaw[idx0 + 1],
      frac
    );
    smoothRoadYawRef.current = THREE.MathUtils.damp(
      smoothRoadYawRef.current,
      targetRoadYaw,
      14,
      dt
    );
    const rYaw = smoothRoadYawRef.current;
    const cosY = Math.cos(rYaw);
    const sinY = Math.sin(rYaw);

    const isMobileViewport = size.width < 768;
    const isTabletViewport = size.width >= 768 && size.width < 1024;
    const sizeChanged =
      size.width !== lastSizeRef.current.w ||
      size.height !== lastSizeRef.current.h;
    lastSizeRef.current.w = size.width;
    lastSizeRef.current.h = size.height;

    const lateralWeight = isMobileViewport ? 0.35 : 1.0;
    const splitWeight = isMobileViewport ? 0 : isTabletViewport ? 0.78 : 1.0;
    const activeBias = s.screenBias * splitWeight;

    const portalT = inIntroMode
      ? THREE.MathUtils.smoothstep(smoothIntroProgressRef.current, 0.82, 0.95)
      : 0;
    // Fade wind-streak portal factor smoothly across the handoff (zero 1-frame pop).
    portalRef.current = inIntroMode
      ? portalT
      : 1 - THREE.MathUtils.smoothstep(transT, 0.0, 0.28);
    // Phase A uses exact intro motionAlive (1 - portalT); Phase B/C ramps smoothly 0 -> 1.
    const motionAlive = inIntroMode
      ? 1 - portalT
      : THREE.MathUtils.smoothstep(transT, 0.12, 0.85);
    elapsedRef.current += dt;
    const tSec = elapsedRef.current;

    const activeVBias = isMobileViewport
      ? THREE.MathUtils.lerp(-0.21, 0.0, portalT)
      : lerpNum(-0.02, 0.0, portalT);

    let camScale = isMobileViewport
      ? 1.32
      : isTabletViewport
        ? lerpNum(1.16, 1.0, portalT)
        : 1.0;
    let activeFov =
      s.fov + Math.min(5.0, scrollBoostRef.current * 3.1) * motionAlive;

    if (isMobileViewport) {
      const aspect = size.width / Math.max(size.height, 1);
      const narrowComp = THREE.MathUtils.clamp(
        0.46 / Math.max(aspect, 0.36),
        1.08,
        1.32
      );
      camScale = THREE.MathUtils.lerp(1.48 * narrowComp, 1.0, portalT);
      activeFov = s.fov + 6 * motionAlive;
    } else {
      camScale *= 1 + Math.abs(activeBias) * 0.3;
    }

    // Organic micro-lane weave + matching counter-steer so the car hunts the racing line at speed
    const microLane = reducedMotion
      ? 0
      : (Math.sin(tSec * 1.05) * 0.11 + Math.sin(tSec * 2.15) * 0.038) *
        lateralWeight *
        motionAlive;
    const microYaw = reducedMotion
      ? 0
      : (Math.cos(tSec * 1.05) * 0.022 + Math.cos(tSec * 2.15) * 0.01) *
        motionAlive;
    // Phase A uses exact intro pose; Phase B blends smoothly from Stage 05 into CH 02.
    const activeFrontSteer = inIntroMode
      ? s.frontSteer
      : lerpNum(0.0, s.frontSteer, poseBlend);
    const activeCarLateral = inIntroMode
      ? s.carLateral
      : lerpNum(-1.3, s.carLateral, poseBlend);
    const activeCarYaw = inIntroMode
      ? s.carYaw
      : lerpNum(-0.02, s.carYaw, poseBlend);
    const activeCarRoll = inIntroMode
      ? s.carRoll
      : lerpNum(0.0, s.carRoll, poseBlend);

    frontSteerRef.current = reducedMotion
      ? 0
      : activeFrontSteer - microYaw * 0.85;

    // Place car onto active road centerline + lateral drift + live lane weave
    const lat = activeCarLateral * lateralWeight + microLane;
    const carX = roadX + lat * cosY;
    const carZ = -lat * sinY;
    const blendedYaw = rYaw + activeCarYaw + microYaw;

    // Decoupled chase-camera lag: camera trails slightly behind lateral/curve shifts, then converges in Stage 05
    if (!camInitRef.current || reducedMotion) {
      camChaseXRef.current = carX;
      camChaseZRef.current = carZ;
      camChaseYawRef.current = rYaw;
      camInitRef.current = true;
    } else {
      const chaseLambda = THREE.MathUtils.lerp(5.2, 24.0, portalT);
      camChaseXRef.current = THREE.MathUtils.damp(
        camChaseXRef.current,
        carX,
        chaseLambda,
        dt
      );
      camChaseZRef.current = THREE.MathUtils.damp(
        camChaseZRef.current,
        carZ,
        chaseLambda,
        dt
      );
      camChaseYawRef.current = THREE.MathUtils.damp(
        camChaseYawRef.current,
        rYaw,
        chaseLambda,
        dt
      );
    }

    const chaseX = camChaseXRef.current;
    const chaseZ = camChaseZRef.current;
    const chaseCosY = Math.cos(camChaseYawRef.current);
    const chaseSinY = Math.sin(camChaseYawRef.current);

    // Out-of-phase camera-car suspension vibration + longitudinal throttle distance surge
    const camBobX = reducedMotion
      ? 0
      : (Math.sin(tSec * 6.8) * 0.014 + Math.cos(tSec * 14.3) * 0.005) *
        totalSpeedMul *
        motionAlive;
    const camBobY = reducedMotion
      ? 0
      : (Math.cos(tSec * 9.4) * 0.012 + Math.sin(tSec * 17.1) * 0.004) *
        totalSpeedMul *
        motionAlive;
    const surgePushZ = reducedMotion
      ? 0
      : -scrollBoostRef.current * 0.34 * motionAlive;

    let finalCamX: number;
    let finalCamY: number;
    let finalCamZ: number;
    let finalTargetX: number;
    let finalTargetY: number;
    let finalTargetZ: number;
    let finalFov: number;
    let finalBias: number;
    let finalVBias: number;

    if (inIntroMode) {
      // Phase A: 100% verbatim original OpeningDriftScene camera choreography
      const mobileCamXFactor = lerpNum(0.42, 1.0, portalT);
      const camLocalX =
        s.camOffset[0] * (isMobileViewport ? mobileCamXFactor : 1.0) * camScale +
        camBobX;
      const camLocalZ = s.camOffset[2] * camScale + surgePushZ;
      finalCamX = chaseX + camLocalX * chaseCosY + camLocalZ * chaseSinY;
      finalCamY = s.camOffset[1] + camBobY;
      finalCamZ = chaseZ - camLocalX * chaseSinY + camLocalZ * chaseCosY;

      const tgtX = lerpNum(chaseX, carX, 0.78);
      const tgtZ = lerpNum(chaseZ, carZ, 0.78);
      const tgtLocalX = s.targetOffset[0];
      const tgtLocalZ = s.targetOffset[2];
      finalTargetX = tgtX + tgtLocalX * cosY + tgtLocalZ * sinY;
      finalTargetY = s.targetOffset[1];
      finalTargetZ = tgtZ - tgtLocalX * sinY + tgtLocalZ * cosY;
      finalFov = activeFov;
      finalBias = activeBias;
      finalVBias = activeVBias;
    } else {
      // Phase C: Exact original CH 02 -> CH 07 camera angles (showroomTimeline.ts)
      const sh = sampleShowroomState(smoothProgressRef.current, showroomBuf);
      const allowShowroomSplit = size.width >= 1024;
      const shBias = allowShowroomSplit ? sh.screenBias : 0;
      const shVBias = allowShowroomSplit ? sh.verticalBias : -0.14;
      const shBaseScale = isMobileViewport ? 1.12 : isTabletViewport ? 1.24 : 1.0;
      let shScale = shBaseScale * (1 + Math.abs(shBias) * 0.58);
      let shFov = sh.fov;

      if (isMobileViewport) {
        const camLenXZ = Math.hypot(sh.position[0], sh.position[2]) || 1;
        const dirX = sh.position[0] / camLenXZ;
        const dirZ = sh.position[2] / camLenXZ;
        const sideFactor = Math.abs(
          dirX * Math.cos(sh.carYaw) - dirZ * Math.sin(sh.carYaw)
        );
        const aspect = size.width / Math.max(size.height, 1);
        const narrowComp = THREE.MathUtils.clamp(
          0.46 / Math.max(aspect, 0.34),
          0.96,
          1.24
        );
        shScale = THREE.MathUtils.lerp(1.06, 1.3, sideFactor) * narrowComp;
        shFov = sh.fov + THREE.MathUtils.lerp(6, 13, sideFactor);
      }

      const ch02CamX = carX + sh.position[0] * shScale;
      const ch02CamY = sh.position[1] * (sh.position[1] > 3.0 ? shScale : 1);
      const ch02CamZ = carZ + sh.position[2] * shScale;
      const ch02TargetX = carX + sh.target[0];
      const ch02TargetY = sh.target[1];
      const ch02TargetZ = carZ + sh.target[2];

      finalCamX = ch02CamX + camBobX * 0.35;
      finalCamY = ch02CamY + camBobY * 0.35;
      finalCamZ = ch02CamZ;
      finalTargetX = ch02TargetX;
      finalTargetY = ch02TargetY;
      finalTargetZ = ch02TargetZ;
      finalFov = shFov;
      finalBias = shBias;
      finalVBias = shVBias;

      if (transT < 0.9999) {
        // Phase B: Cinematic collision-free cubic Bezier arc from intro close-up -> CH 02.
        // Blend chase-camera origin -> car origin over the first 10% so the exact handoff
        // frame has zero sub-centimeter jump even under telephoto 8.5° FOV.
        const originBlend = THREE.MathUtils.smoothstep(transT, 0.0, 0.1);
        const handoffCarX = lerpNum(chaseX, carX, originBlend);
        const handoffCarZ = lerpNum(chaseZ, carZ, originBlend);
        const handoffCosY = lerpNum(chaseCosY, cosY, originBlend);
        const handoffSinY = lerpNum(chaseSinY, sinY, originBlend);

        const fb = fenderBoundsRef.current;
        const tr = sampleIntroToCh02Camera(
          transT,
          {
            carX: handoffCarX,
            carZ: handoffCarZ,
            cosY: handoffCosY,
            sinY: handoffSinY,
            introCamLocal: fb.camPos,
            introTargetLocal: fb.targetPos,
            ch02CamX,
            ch02CamY,
            ch02CamZ,
            ch02TargetX,
            ch02TargetY,
            ch02TargetZ,
            ch02Fov: shFov,
            ch02ScreenBias: shBias,
            ch02VerticalBias: shVBias,
            viewportScale: isMobileViewport ? 1.18 : isTabletViewport ? 1.1 : 1.0,
            camBobX,
            camBobY,
          },
          transitionBuf
        );
        finalCamX = tr.camX;
        finalCamY = tr.camY;
        finalCamZ = tr.camZ;
        finalTargetX = tr.targetX;
        finalTargetY = tr.targetY;
        finalTargetZ = tr.targetZ;
        finalFov = tr.fov;
        finalBias = tr.screenBias;
        finalVBias = tr.verticalBias;
      }
    }

    state.camera.position.set(finalCamX, finalCamY, finalCamZ);
    state.camera.lookAt(finalTargetX, finalTargetY, finalTargetZ);

    if (skyGroupRef.current) {
      skyGroupRef.current.position.copy(state.camera.position);
    }

    if (state.camera instanceof THREE.PerspectiveCamera) {
      const xOffset = -finalBias * size.width;
      const yOffset = -finalVBias * size.height;
      const prev = lastProjRef.current;

      if (
        sizeChanged ||
        Math.abs(finalFov - prev.fov) > 0.02 ||
        Math.abs(xOffset - prev.x) > 0.6 ||
        Math.abs(yOffset - prev.y) > 0.6
      ) {
        state.camera.fov = finalFov;
        if (Math.abs(finalBias) > 0.001 || Math.abs(finalVBias) > 0.001) {
          state.camera.setViewOffset(
            size.width,
            size.height,
            xOffset,
            yOffset,
            size.width,
            size.height
          );
        } else {
          state.camera.clearViewOffset();
        }
        state.camera.updateProjectionMatrix();
        prev.fov = finalFov;
        prev.x = xOffset;
        prev.y = yOffset;
      }
    }

    if (carGroupRef.current && modelReadyRef.current) {
      const aeroHeave = reducedMotion
        ? 0
        : (Math.sin(tSec * 13.0) * 0.0075 + Math.cos(tSec * 23.0) * 0.0022) *
          totalSpeedMul *
          motionAlive;
      const aeroRoll = reducedMotion
        ? 0
        : Math.cos(tSec * 8.5) * 0.0042 * totalSpeedMul * motionAlive;
      const targetSquat = reducedMotion
        ? 0
        : (scrollBoostRef.current * 0.015 +
            Math.sin(tSec * 15.5) * 0.0038 * totalSpeedMul) *
          motionAlive;
      carPitchRef.current = THREE.MathUtils.damp(
        carPitchRef.current,
        targetSquat,
        8.5,
        dt
      );
      carGroupRef.current.position.set(carX, aeroHeave, carZ);
      carGroupRef.current.rotation.x = carPitchRef.current;
      carGroupRef.current.rotation.y = blendedYaw;
      carGroupRef.current.rotation.z = activeCarRoll * motionAlive + aeroRoll;
    }

    if (keyLightRef.current) {
      keyLightRef.current.position.set(carX + 10.0, 15.0, carZ - 16.0);
      keyLightRef.current.target.position.set(carX, 0, carZ);
      keyLightRef.current.target.updateMatrixWorld();
    }

    // Sweeping overhead floodlight reflections synced continuously with tile phase (3 passes/tile)
    if (sweepLightARef.current) {
      const normA = (phase * 3) % 1;
      const localZA = lerpNum(-15, 15, normA);
      const localXA = 1.6;
      sweepLightARef.current.position.set(
        carX + localXA * cosY + localZA * sinY,
        2.55,
        carZ - localXA * sinY + localZA * cosY
      );
      sweepLightARef.current.intensity = reducedMotion
        ? 0
        : 22 * Math.sin(normA * Math.PI) * motionAlive;
    }
    if (sweepLightBRef.current) {
      const normB = (phase * 3 + 0.5) % 1;
      const localZB = lerpNum(-15, 15, normB);
      const localXB = -1.6;
      sweepLightBRef.current.position.set(
        carX + localXB * cosY + localZB * sinY,
        2.45,
        carZ - localXB * sinY + localZB * cosY
      );
      sweepLightBRef.current.intensity = reducedMotion
        ? 0
        : 16 * Math.sin(normB * Math.PI) * motionAlive;
    }

    if (modelReadyRef.current && !firstFrameFiredRef.current) {
      firstFrameFiredRef.current = true;
      onReady();
    }
  });

  return (
    <>
      <color attach="background" args={["#7e9bb9"]} />
      <fog attach="fog" args={["#90abc8", 26, 96]} />

      <group ref={skyGroupRef}>
        <MorningSky />
      </group>

      {/* Natural sky dome + turf bounce + motorsport rim lighting */}
      <hemisphereLight args={["#91b6df", "#2d4c24", 0.78]} />
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={1.65}
          color="#e8eff8"
          position={[0, 6.0, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[4.5, 10.0, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#fff2dc"
          position={[4.8, 3.0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[9.0, 0.9, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.05}
          color="#c8dcf2"
          position={[-4.8, 3.0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[9.0, 0.9, 1]}
        />
      </Environment>

      <ambientLight intensity={0.24} color="#b6cae6" />
      <directionalLight
        ref={keyLightRef}
        position={[10.0, 15.0, -16.0]}
        intensity={2.45}
        color="#ffeccf"
      />
      <spotLight
        position={[-5.4, 3.2, -4.5]}
        intensity={18}
        angle={0.55}
        penumbra={0.9}
        distance={22}
        color="#E2231A"
      />
      <spotLight
        position={[5.4, 3.0, 4.5]}
        intensity={14}
        angle={0.55}
        penumbra={0.9}
        distance={22}
        color="#0096FF"
      />
      {/* Moving overhead floodlight bands casting live highlights across the glossy hood & bodywork */}
      <pointLight
        ref={sweepLightARef}
        position={[1.6, 2.55, -8]}
        intensity={0}
        distance={16}
        decay={1.8}
        color="#e8f4ff"
      />
      <pointLight
        ref={sweepLightBRef}
        position={[-1.6, 2.45, 4]}
        intensity={0}
        distance={16}
        decay={1.8}
        color="#fff0d6"
      />

      {/* Infinite 3-tile RaceCircuit treadmill (1 master + 2 shared-resource clones) */}
      <group ref={tileAheadRef} name="opening-track-tile-ahead" />
      <group ref={tileMasterRef} name="opening-track-tile-master">
        <RaceCircuit />
      </group>
      <group ref={tileBehindRef} name="opening-track-tile-behind" />

      <group ref={carGroupRef}>
        <ClonedBMWVehicle
          wheelSpeedRef={wheelSpeedRef}
          frontSteerRef={frontSteerRef}
          reducedMotion={reducedMotion}
          onModelReady={handleModelReady}
        />
        <WheelDriftSmoke
          driftRef={driftIntensityRef}
          speedMulRef={speedMulRef}
          reducedMotion={reducedMotion}
        />
        <WindAirStreaks
          speedMulRef={speedMulRef}
          portalRef={portalRef}
          reducedMotion={reducedMotion}
        />
        <ContactShadows
          position={[0, 0.002, 0]}
          frames={1}
          resolution={isMobile ? 128 : 256}
          opacity={0.62}
          scale={10}
          blur={2.1}
          far={3.5}
          color="#070C38"
        />
      </group>
    </>
  );
}

export interface ShowroomDriftSceneProps {
  progressRef: MutableRefObject<number>;
  introProgressRef: MutableRefObject<number>;
  introTransitionRef: MutableRefObject<number>;
  active: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
  onFallback?: () => void;
}

const NOOP = () => {};

export default function ShowroomDriftScene({
  progressRef,
  introProgressRef,
  introTransitionRef,
  active,
  reducedMotion,
  onReady = NOOP,
  onFallback = NOOP,
}: ShowroomDriftSceneProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [webglLost, setWebglLost] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);

    const onVisibility = () =>
      setTabVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    if (
      typeof window !== "undefined" &&
      !("WebGLRenderingContext" in window)
    ) {
      onFallback();
    }

    return () => {
      window.removeEventListener("resize", checkViewport);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [onFallback]);

  if (webglLost) return null;

  const shouldRender = active && tabVisible;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <SceneErrorBoundary onError={onFallback}>
        <Canvas
          frameloop={shouldRender ? "always" : "never"}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [-0.85, 1.06, -7.65], fov: 38, near: 0.1, far: 185 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.84,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setWebglLost(true);
              onFallback();
            };
            canvas.addEventListener("webglcontextlost", handleLost, false);
          }}
        >
          <Suspense fallback={null}>
            <OpeningDriftRig
              progressRef={progressRef}
              introProgressRef={introProgressRef}
              introTransitionRef={introTransitionRef}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              onReady={onReady}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
