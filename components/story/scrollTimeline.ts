import type { WheelMode } from "@/components/motorsport/config/sceneConfig";

export interface StoryKeyframe {
  /** Normalized document scroll progress in [0, 1] */
  at: number;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  carYaw: number;
  ambient: number;
  key: number;
  rim: number;
  headlights: number;
  taillights: number;
  wheelMode: WheelMode;
}

/**
 * 8-chapter cinematic camera & lighting timeline for Innovance 5.0.
 * All camera positions are authored in world space around the 5.0m car centered at (0, 0.42, 0).
 */
export const STORY_KEYFRAMES: StoryKeyframe[] = [
  // 01 — Cinematic Opening (emerge from NIGHT darkness, low front 3/4)
  {
    at: 0.0,
    position: [-3.4, 0.62, 5.9],
    target: [0.0, 0.38, 0.2],
    fov: 38,
    carYaw: 0.0,
    ambient: 0.14,
    key: 0.9,
    rim: 24,
    headlights: 48,
    taillights: 2.8,
    wheelMode: "stationary",
  },
  // 02 — Brand Identity (car glides right-offset, open negative space on left)
  {
    at: 0.14,
    position: [3.6, 1.32, 4.4],
    target: [-0.85, 0.44, 0.0],
    fov: 40,
    carYaw: 0.08,
    ambient: 0.36,
    key: 2.2,
    rim: 18,
    headlights: 38,
    taillights: 2.2,
    wheelMode: "idle",
  },
  // 03 — The Machine (scroll-scrubbed orbit around the car)
  {
    at: 0.28,
    position: [5.9, 0.95, 0.3],
    target: [0.0, 0.42, 0.0],
    fov: 38,
    carYaw: 0.45,
    ambient: 0.45,
    key: 2.7,
    rim: 16,
    headlights: 36,
    taillights: 2.4,
    wheelMode: "idle",
  },
  // 04a — Engineering & Details: Front Aero & Nose
  {
    at: 0.42,
    position: [0.85, 0.68, 4.3],
    target: [0.0, 0.32, 1.4],
    fov: 35,
    carYaw: 0.12,
    ambient: 0.48,
    key: 2.8,
    rim: 20,
    headlights: 44,
    taillights: 2.0,
    wheelMode: "stationary",
  },
  // 04b — Engineering & Details: Front Wheel, Suspension & Rear Wing
  {
    at: 0.52,
    position: [-2.4, 0.92, -4.9],
    target: [0.2, 0.45, -0.6],
    fov: 38,
    carYaw: 0.0,
    ambient: 0.46,
    key: 2.6,
    rim: 22,
    headlights: 28,
    taillights: 3.4,
    wheelMode: "stationary",
  },
  // 05 — Performance (low dynamic tracking shot, wheels driving, wider FOV)
  {
    at: 0.66,
    position: [3.6, 0.5, 3.1],
    target: [0.0, 0.4, 0.15],
    fov: 46,
    carYaw: -0.18,
    ambient: 0.38,
    key: 2.4,
    rim: 26,
    headlights: 54,
    taillights: 3.6,
    wheelMode: "driving",
  },
  // 06 — Technology (elevated top-down blueprint framing)
  {
    at: 0.79,
    position: [0.02, 6.4, 0.35],
    target: [0.0, 0.35, 0.0],
    fov: 38,
    carYaw: 0.0,
    ambient: 0.52,
    key: 2.8,
    rim: 14,
    headlights: 26,
    taillights: 2.0,
    wheelMode: "idle",
  },
  // 07 — Final Cinematic Experience (commanding hero 3/4 return)
  {
    at: 0.91,
    position: [-2.55, 0.78, 4.85],
    target: [0.0, 0.42, 0.0],
    fov: 39,
    carYaw: 0.04,
    ambient: 0.42,
    key: 2.6,
    rim: 22,
    headlights: 48,
    taillights: 2.8,
    wheelMode: "idle",
  },
  // 08 — Conclusion (gentle pull-back into NIGHT atmosphere)
  {
    at: 1.0,
    position: [-3.8, 1.1, 6.8],
    target: [0.0, 0.45, 0.0],
    fov: 40,
    carYaw: 0.0,
    ambient: 0.22,
    key: 1.4,
    rim: 20,
    headlights: 36,
    taillights: 3.2,
    wheelMode: "stationary",
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export interface InterpolatedStoryState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  carYaw: number;
  ambient: number;
  key: number;
  rim: number;
  headlights: number;
  taillights: number;
  wheelMode: WheelMode;
}

export function sampleStoryState(
  progress: number,
  out: InterpolatedStoryState
): InterpolatedStoryState {
  const p = Math.max(0, Math.min(1, progress));
  const frames = STORY_KEYFRAMES;

  let i = 0;
  while (i < frames.length - 2 && p > frames[i + 1].at) {
    i++;
  }

  const a = frames[i];
  const b = frames[i + 1];
  const span = Math.max(0.0001, b.at - a.at);
  const t = smoothstep((p - a.at) / span);

  out.position[0] = lerp(a.position[0], b.position[0], t);
  out.position[1] = lerp(a.position[1], b.position[1], t);
  out.position[2] = lerp(a.position[2], b.position[2], t);

  out.target[0] = lerp(a.target[0], b.target[0], t);
  out.target[1] = lerp(a.target[1], b.target[1], t);
  out.target[2] = lerp(a.target[2], b.target[2], t);

  out.fov = lerp(a.fov, b.fov, t);
  out.carYaw = lerp(a.carYaw, b.carYaw, t);
  out.ambient = lerp(a.ambient, b.ambient, t);
  out.key = lerp(a.key, b.key, t);
  out.rim = lerp(a.rim, b.rim, t);
  out.headlights = lerp(a.headlights, b.headlights, t);
  out.taillights = lerp(a.taillights, b.taillights, t);
  out.wheelMode = t < 0.5 ? a.wheelMode : b.wheelMode;

  return out;
}
