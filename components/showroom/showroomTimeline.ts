import * as THREE from "three";

export interface ShowroomKeyframe {
  at: number;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  carYaw: number;
  screenBias: number;
  verticalBias: number;
  keyIntensity: number;
  redRimIntensity: number;
  blueRimIntensity: number;
}

export const SHOWROOM_KEYFRAMES: ShowroomKeyframe[] = [
  // 01 — Hero: Positioned towards RIGHT so left editorial typography has clean negative space
  {
    at: 0.0,
    position: [-3.9, 1.02, -5.6],
    target: [0.0, 0.42, 0.0],
    fov: 38,
    carYaw: 0.04,
    screenBias: 0.22,
    verticalBias: -0.02,
    keyIntensity: 2.4,
    redRimIntensity: 24,
    blueRimIntensity: 14,
  },
  // 02 — Identity: Content LEFT -> BMW RIGHT
  {
    at: 0.16,
    position: [-4.4, 1.22, -4.4],
    target: [0.0, 0.44, 0.0],
    fov: 38,
    carYaw: 0.08,
    screenBias: 0.26,
    verticalBias: 0.0,
    keyIntensity: 2.6,
    redRimIntensity: 26,
    blueRimIntensity: 16,
  },
  // 03 — Legacy: BMW LEFT -> Content RIGHT (IOT LABS / INNOVANCE side profile)
  {
    at: 0.33,
    position: [-6.1, 1.08, 0.35],
    target: [0.0, 0.46, 0.05],
    fov: 36,
    carYaw: 0.04,
    screenBias: -0.26,
    verticalBias: 0.0,
    keyIntensity: 2.8,
    redRimIntensity: 22,
    blueRimIntensity: 18,
  },
  // 04 — Performance: Content LEFT -> BMW RIGHT (smooth arc around rear-left to rear-right)
  {
    at: 0.50,
    position: [4.3, 1.05, 5.2],
    target: [0.0, 0.45, 0.0],
    fov: 39,
    carYaw: -0.14,
    screenBias: 0.26,
    verticalBias: 0.0,
    keyIntensity: 2.5,
    redRimIntensity: 32,
    blueRimIntensity: 12,
  },
  // 05 — Innovation (IoT Lab): BMW LEFT -> Content RIGHT (elevated 3/4)
  {
    at: 0.67,
    position: [-3.9, 3.6, -4.6],
    target: [0.0, 0.35, 0.0],
    fov: 38,
    carYaw: 0.18,
    screenBias: -0.26,
    verticalBias: 0.0,
    keyIntensity: 2.8,
    redRimIntensity: 18,
    blueRimIntensity: 24,
  },
  // 06 — Prizes & Tiers: Content LEFT -> BMW RIGHT
  {
    at: 0.84,
    position: [4.4, 0.96, -4.6],
    target: [0.0, 0.42, 0.0],
    fov: 37,
    carYaw: -0.06,
    screenBias: 0.26,
    verticalBias: 0.0,
    keyIntensity: 2.6,
    redRimIntensity: 26,
    blueRimIntensity: 16,
  },
  // 07 — Finale & Contact: BMW elevated cleanly above footer
  {
    at: 1.0,
    position: [-3.5, 1.08, -5.6],
    target: [0.0, 0.44, 0.0],
    fov: 38,
    carYaw: 0.0,
    screenBias: 0.0,
    verticalBias: -0.16,
    keyIntensity: 2.5,
    redRimIntensity: 26,
    blueRimIntensity: 16,
  },
];

// C1-continuous Catmull-Rom curves so the camera arcs smoothly around the car
// instead of cutting straight chords or stopping abruptly at section boundaries.
const POSITION_CURVE = new THREE.CatmullRomCurve3(
  SHOWROOM_KEYFRAMES.map((k) => new THREE.Vector3(...k.position)),
  false,
  "centripetal",
  0.5
);

const TARGET_CURVE = new THREE.CatmullRomCurve3(
  SHOWROOM_KEYFRAMES.map((k) => new THREE.Vector3(...k.target)),
  false,
  "centripetal",
  0.5
);

const _tmpVec = new THREE.Vector3();

function catmullRomScalar(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

export interface ShowroomState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  carYaw: number;
  screenBias: number;
  verticalBias: number;
  keyIntensity: number;
  redRimIntensity: number;
  blueRimIntensity: number;
}

export function sampleShowroomState(
  progress: number,
  out: ShowroomState
): ShowroomState {
  const p = Math.max(0, Math.min(1, progress));
  const frames = SHOWROOM_KEYFRAMES;
  const n = frames.length;

  // LenisProvider maps scrollProgressRef evenly across [0..1] per chapter,
  // so p maps directly to segment index + local t with zero drift.
  const scaled = p * (n - 1);
  const i = Math.min(n - 2, Math.floor(scaled));
  const localT = scaled - i;
  const u = p;

  POSITION_CURVE.getPointAt(u, _tmpVec);
  out.position[0] = _tmpVec.x;
  out.position[1] = _tmpVec.y;
  out.position[2] = _tmpVec.z;

  TARGET_CURVE.getPointAt(u, _tmpVec);
  out.target[0] = _tmpVec.x;
  out.target[1] = _tmpVec.y;
  out.target[2] = _tmpVec.z;

  const k0 = frames[Math.max(0, i - 1)];
  const k1 = frames[i];
  const k2 = frames[Math.min(n - 1, i + 1)];
  const k3 = frames[Math.min(n - 1, i + 2)];

  out.fov = catmullRomScalar(k0.fov, k1.fov, k2.fov, k3.fov, localT);
  out.carYaw = catmullRomScalar(
    k0.carYaw,
    k1.carYaw,
    k2.carYaw,
    k3.carYaw,
    localT
  );
  out.screenBias = catmullRomScalar(
    k0.screenBias,
    k1.screenBias,
    k2.screenBias,
    k3.screenBias,
    localT
  );
  out.verticalBias = catmullRomScalar(
    k0.verticalBias,
    k1.verticalBias,
    k2.verticalBias,
    k3.verticalBias,
    localT
  );
  out.keyIntensity = catmullRomScalar(
    k0.keyIntensity,
    k1.keyIntensity,
    k2.keyIntensity,
    k3.keyIntensity,
    localT
  );
  out.redRimIntensity = catmullRomScalar(
    k0.redRimIntensity,
    k1.redRimIntensity,
    k2.redRimIntensity,
    k3.redRimIntensity,
    localT
  );
  out.blueRimIntensity = catmullRomScalar(
    k0.blueRimIntensity,
    k1.blueRimIntensity,
    k2.blueRimIntensity,
    k3.blueRimIntensity,
    localT
  );

  return out;
}
