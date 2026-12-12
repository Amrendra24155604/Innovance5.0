import * as THREE from "three";

export interface IntroTransitionCameraState {
  camX: number;
  camY: number;
  camZ: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  fov: number;
  screenBias: number;
  verticalBias: number;
}

export interface IntroTransitionEndpoint {
  /** World-space car center X */
  carX: number;
  /** World-space car center Z */
  carZ: number;
  /** Active car yaw cosine (cos of roadYaw) */
  cosY: number;
  /** Active car yaw sine (sin of roadYaw) */
  sinY: number;
  /** Exact intro final close-up camera offset in car-local coords */
  introCamLocal: [number, number, number];
  /** Exact intro final close-up target offset in car-local coords */
  introTargetLocal: [number, number, number];
  /** Exact CH 02 showroom camera world position (before bob) */
  ch02CamX: number;
  ch02CamY: number;
  ch02CamZ: number;
  /** Exact CH 02 showroom target world position */
  ch02TargetX: number;
  ch02TargetY: number;
  ch02TargetZ: number;
  /** Exact CH 02 showroom FOV */
  ch02Fov: number;
  /** Exact CH 02 showroom horizontal screen bias */
  ch02ScreenBias: number;
  /** Exact CH 02 showroom vertical screen bias */
  ch02VerticalBias: number;
  /** Narrow/mobile viewport multiplier so nose sweep stays wide & unclipped */
  viewportScale: number;
  /** Live subtle chase camera bob X/Y */
  camBobX: number;
  camBobY: number;
}

function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInOutQuart(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Evaluates a cubic Bezier scalar coordinate without allocating vectors.
 */
function cubicBezier(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number {
  const inv = 1 - t;
  const inv2 = inv * inv;
  const t2 = t * t;
  return (
    inv2 * inv * p0 +
    3 * inv2 * t * p1 +
    3 * inv * t2 * p2 +
    t2 * t * p3
  );
}

/**
 * Dedicated intro-to-CH02 camera transition curve.
 * Connects the exact final close-up endpoint of `OpeningDriftScene` (fenderBounds,
 * FOV 8.5, zero bias) to the exact original CH 02 endpoint of `showroomTimeline.ts`
 * without altering either endpoint.
 *
 * Choreography (collision-free around the right-front fender & nose):
 *  - 0.00 -> 0.35: Steadicam pullback off the navy-blue fender panel into clear space.
 *  - 0.35 -> 0.72: Low sweeping orbit across the front nose revealing headlights,
 *                  branding, rushing dark asphalt, kerbs, hills & morning sky.
 *  - 0.72 -> 1.00: Graceful deceleration into the exact CH 02 framing with screen bias.
 */
export function sampleIntroToCh02Camera(
  rawProgress: number,
  ep: IntroTransitionEndpoint,
  out: IntroTransitionCameraState
): IntroTransitionCameraState {
  const u = Math.max(0, Math.min(1, rawProgress));
  const { carX, carZ, cosY, sinY, viewportScale } = ep;

  // Endpoint 0: exact final intro close-up transformed into the moving car's frame
  const icx = ep.introCamLocal[0];
  const icy = ep.introCamLocal[1];
  const icz = ep.introCamLocal[2];
  const p0x = carX + icx * cosY + icz * sinY;
  const p0y = icy;
  const p0z = carZ - icx * sinY + icz * cosY;

  const itx = ep.introTargetLocal[0];
  const ity = ep.introTargetLocal[1];
  const itz = ep.introTargetLocal[2];
  const t0x = carX + itx * cosY + itz * sinY;
  const t0y = ity;
  const t0z = carZ - itx * sinY + itz * cosY;

  // Control Point 1: clear outward-and-forward pullback off the right-front fender
  const wp1LocalX = Math.max(2.45, icx + 1.15) * viewportScale;
  const wp1LocalY = 0.92;
  const wp1LocalZ = -3.75 * viewportScale;
  const p1x = carX + wp1LocalX * cosY + wp1LocalZ * sinY;
  const p1y = wp1LocalY;
  const p1z = carZ - wp1LocalX * sinY + wp1LocalZ * cosY;

  // Control Point 2: wide low hero apex across the BMW nose (clear of splitter & track)
  const wp2LocalX = -0.65 * viewportScale;
  const wp2LocalY = 1.34;
  const wp2LocalZ = -7.05 * viewportScale;
  const p2x = carX + wp2LocalX * cosY + wp2LocalZ * sinY;
  const p2y = wp2LocalY;
  const p2z = carZ - wp2LocalX * sinY + wp2LocalZ * cosY;

  // Endpoint 3: exact original CH 02 showroom camera position
  const p3x = ep.ch02CamX;
  const p3y = ep.ch02CamY;
  const p3z = ep.ch02CamZ;

  // Smooth non-linear easing for the physical arc (slow launch -> flowing sweep -> silk settle)
  const arcT = easeInOutQuart(u);
  const bobWeight = smoothstep(0.18, 0.85, u);

  out.camX =
    cubicBezier(p0x, p1x, p2x, p3x, arcT) + ep.camBobX * 0.35 * bobWeight;
  out.camY =
    Math.max(
      0.38,
      cubicBezier(p0y, p1y, p2y, p3y, arcT)
    ) +
    ep.camBobY * 0.35 * bobWeight;
  out.camZ = cubicBezier(p0z, p1z, p2z, p3z, arcT);

  // Target glides smoothly from the fender detail to the center of the BMW chassis
  const tgtT = easeInOutCubic(u);
  out.targetX = THREE.MathUtils.lerp(t0x, ep.ch02TargetX, tgtT);
  out.targetY = THREE.MathUtils.lerp(t0y, ep.ch02TargetY, tgtT);
  out.targetZ = THREE.MathUtils.lerp(t0z, ep.ch02TargetZ, tgtT);

  // Telephoto close-up (8.5°) -> slight wide cinematic reveal apex (+3.5°) -> exact CH 02 FOV
  const baseFov = THREE.MathUtils.lerp(8.5, ep.ch02Fov, easeInOutCubic(Math.min(1, u * 1.18)));
  const fovBreath = Math.sin(smoothstep(0.12, 0.96, u) * Math.PI) * 3.5;
  out.fov = baseFov + fovBreath;

  // Keep BMW centered through the dramatic reveal, then slide into CH 02's split framing
  const biasT = smoothstep(0.42, 1.0, u);
  out.screenBias = THREE.MathUtils.lerp(0, ep.ch02ScreenBias, biasT);
  out.verticalBias = THREE.MathUtils.lerp(0, ep.ch02VerticalBias, biasT);

  return out;
}
