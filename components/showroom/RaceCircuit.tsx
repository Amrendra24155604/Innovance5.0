"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CircuitArchitecture } from "./CircuitArchitecture";

/**
 * Deterministic PRNG for repeatable procedural PBR textures and instanced scattering.
 */
function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Converts a greyscale height canvas into a tangent-space normal map CanvasTexture
 * using a fast 3×3 Sobel filter.
 */
function heightToNormalTexture(
  heightCanvas: HTMLCanvasElement,
  strength: number,
  repeatX: number,
  repeatY: number
): THREE.CanvasTexture {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const hCtx = heightCanvas.getContext("2d")!;
  const src = hCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = w;
  outCanvas.height = h;
  const oCtx = outCanvas.getContext("2d")!;
  const dst = oCtx.createImageData(w, h);
  const d = dst.data;

  const sample = (x: number, y: number): number => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const l = sample(x - 1, y);
      const bl = sample(x - 1, y + 1);
      const t = sample(x, y - 1);
      const b = sample(x, y + 1);
      const tr = sample(x + 1, y - 1);
      const r = sample(x + 1, y);
      const br = sample(x + 1, y + 1);

      const dX = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dY = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dZ = 1.0;
      const invLen = 1 / Math.sqrt(dX * dX + dY * dY + dZ * dZ);

      const idx = (y * w + x) * 4;
      d[idx] = Math.round((-dX * invLen * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round((-dY * invLen * 0.5 + 0.5) * 255);
      d[idx + 2] = Math.round((dZ * invLen * 0.5 + 0.5) * 255);
      d[idx + 3] = 255;
    }
  }

  oCtx.putImageData(dst, 0, 0);
  const tex = new THREE.CanvasTexture(outCanvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

function createAsphaltPBR() {
  const size = 512;
  const colorC = document.createElement("canvas");
  const roughC = document.createElement("canvas");
  const heightC = document.createElement("canvas");
  colorC.width = roughC.width = heightC.width = size;
  colorC.height = roughC.height = heightC.height = size;

  const cCtx = colorC.getContext("2d")!;
  const rCtx = roughC.getContext("2d")!;
  const hCtx = heightC.getContext("2d")!;

  cCtx.fillStyle = "#0e1013";
  cCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#f2f2f2";
  rCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = "#808080";
  hCtx.fillRect(0, 0, size, size);

  const rand = seededRandom(4219);

  // Macro tarmac tonal variation & subtle patch repairs
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 20 + rand() * 64;
    const shade = Math.floor(9 + rand() * 12);
    cCtx.fillStyle = `rgba(${shade}, ${shade + 1}, ${shade + 2}, 0.24)`;
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();

    const rv = Math.floor(228 + rand() * 26);
    rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.22)`;
    rCtx.beginPath();
    rCtx.arc(x, y, r, 0, Math.PI * 2);
    rCtx.fill();

    const hv = Math.floor(110 + rand() * 36);
    hCtx.fillStyle = `rgba(${hv}, ${hv}, ${hv}, 0.18)`;
    hCtx.beginPath();
    hCtx.arc(x, y, r, 0, Math.PI * 2);
    hCtx.fill();
  }

  // Fine mineral aggregate stone chips driving albedo, roughness & normal relief
  for (let i = 0; i < 24000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 0.8 + rand() * 1.5;
    const bright = rand() > 0.5;
    const v = bright ? 22 + Math.floor(rand() * 18) : 5 + Math.floor(rand() * 7);
    cCtx.fillStyle = `rgba(${v}, ${v + 1}, ${v + 2}, 0.46)`;
    cCtx.fillRect(x, y, s, s);

    const hv = bright ? 165 + Math.floor(rand() * 80) : 35 + Math.floor(rand() * 65);
    hCtx.fillStyle = `rgba(${hv}, ${hv}, ${hv}, 0.65)`;
    hCtx.fillRect(x, y, s, s);

    const rv = bright ? 250 : 220;
    rCtx.fillStyle = `rgba(${rv}, ${rv}, ${rv}, 0.35)`;
    rCtx.fillRect(x, y, s, s);
  }

  // Matte rubbered racing-line streaks (no glossy specular white glare)
  for (let i = 0; i < 22; i++) {
    const x = size * (0.24 + rand() * 0.52);
    const w = 5 + rand() * 14;
    cCtx.fillStyle = "rgba(4, 5, 6, 0.24)";
    cCtx.fillRect(x, 0, w, size);

    rCtx.fillStyle = "rgba(232, 232, 232, 0.28)";
    rCtx.fillRect(x, 0, w, size);
  }

  const repeatX = 3;
  const repeatY = 28;
  const map = new THREE.CanvasTexture(colorC);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughC);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = 4;

  const normalMap = heightToNormalTexture(heightC, 1.35, repeatX, repeatY);

  return { map, roughnessMap, normalMap };
}

function createGrassPBR() {
  const size = 512;
  const colorC = document.createElement("canvas");
  const heightC = document.createElement("canvas");
  colorC.width = heightC.width = size;
  colorC.height = heightC.height = size;

  const cCtx = colorC.getContext("2d")!;
  const hCtx = heightC.getContext("2d")!;

  // Fresh sunlit racing-circuit spring green (natural, never neon)
  cCtx.fillStyle = "#3d7529";
  cCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = "#707070";
  hCtx.fillRect(0, 0, size, size);

  // Subtle alternating mowed lawn stripes
  const stripeCount = 8;
  const stripeW = size / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    cCtx.fillStyle =
      i % 2 === 0 ? "rgba(104, 168, 62, 0.25)" : "rgba(42, 84, 28, 0.22)";
    cCtx.fillRect(i * stripeW, 0, stripeW, size);
  }

  const rand = seededRandom(8831);

  // Organic sunlit turf & subtle clover mottling
  for (let i = 0; i < 140; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 12 + rand() * 44;
    if (rand() > 0.88) {
      cCtx.fillStyle = "rgba(98, 92, 54, 0.16)";
    } else {
      const g = 92 + Math.floor(rand() * 52);
      cCtx.fillStyle = `rgba(${Math.floor(g * 0.56)}, ${g}, ${Math.floor(g * 0.36)}, 0.2)`;
    }
    cCtx.beginPath();
    cCtx.arc(x, y, r, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Dense directional grass blade texture & height relief
  for (let i = 0; i < 24000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 2 + rand() * 4.5;
    const g = 86 + Math.floor(rand() * 62);
    cCtx.fillStyle = `rgba(${Math.floor(g * 0.54)}, ${g}, ${Math.floor(g * 0.34)}, 0.44)`;
    cCtx.fillRect(x, y, 1.0, len);

    const hv = 90 + Math.floor(rand() * 145);
    hCtx.fillStyle = `rgba(${hv}, ${hv}, ${hv}, 0.55)`;
    hCtx.fillRect(x, y, 1.0, len);
  }

  const repeatX = 18;
  const repeatY = 18;
  const map = new THREE.CanvasTexture(colorC);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const normalMap = heightToNormalTexture(heightC, 1.65, repeatX, repeatY);

  return { map, normalMap };
}

function createGravelPBR() {
  const size = 256;
  const colorC = document.createElement("canvas");
  const heightC = document.createElement("canvas");
  colorC.width = heightC.width = size;
  colorC.height = heightC.height = size;

  const cCtx = colorC.getContext("2d")!;
  const hCtx = heightC.getContext("2d")!;

  cCtx.fillStyle = "#3a3630";
  cCtx.fillRect(0, 0, size, size);
  hCtx.fillStyle = "#787878";
  hCtx.fillRect(0, 0, size, size);

  const rand = seededRandom(5512);
  for (let i = 0; i < 9000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const s = 1 + rand() * 2.2;
    const v = 38 + Math.floor(rand() * 44);
    cCtx.fillStyle = `rgba(${v + 4}, ${v}, ${v - 5}, 0.65)`;
    cCtx.fillRect(x, y, s, s);

    const hv = 50 + Math.floor(rand() * 190);
    hCtx.fillStyle = `rgba(${hv}, ${hv}, ${hv}, 0.7)`;
    hCtx.fillRect(x, y, s, s);
  }

  const repeatX = 2;
  const repeatY = 30;
  const map = new THREE.CanvasTexture(colorC);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const normalMap = heightToNormalTexture(heightC, 1.8, repeatX, repeatY);
  return { map, normalMap };
}

function createKerbPBR() {
  const w = 128;
  const h = 512;
  const colorC = document.createElement("canvas");
  const heightC = document.createElement("canvas");
  colorC.width = heightC.width = w;
  colorC.height = heightC.height = h;

  const cCtx = colorC.getContext("2d")!;
  const hCtx = heightC.getContext("2d")!;

  const segs = 4;
  const segH = h / segs;
  const rand = seededRandom(1973);

  hCtx.fillStyle = "#909090";
  hCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < segs; i++) {
    cCtx.fillStyle = i % 2 === 0 ? "#ba221e" : "#e5e5e0";
    cCtx.fillRect(0, i * segH, w, segH);

    // Concrete block joint seam (visible in albedo + normal)
    cCtx.fillStyle = "rgba(18, 18, 20, 0.35)";
    cCtx.fillRect(0, i * segH, w, 3);
    hCtx.fillStyle = "#202020";
    hCtx.fillRect(0, i * segH, w, 4);

    // FIA rumble ridges across each kerb block
    for (let ry = 16; ry < segH - 12; ry += 18) {
      hCtx.fillStyle = "#dcdcdc";
      hCtx.fillRect(8, i * segH + ry, w - 16, 7);
    }
  }

  // Subtle tyre scuffing & weathered paint wear
  for (let i = 0; i < 2400; i++) {
    const x = rand() * w;
    const y = rand() * h;
    cCtx.fillStyle =
      rand() > 0.65 ? "rgba(16, 16, 18, 0.16)" : "rgba(255, 255, 255, 0.06)";
    cCtx.fillRect(x, y, 1.5, 2.5);
  }

  const map = new THREE.CanvasTexture(colorC);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 20);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const normalMap = heightToNormalTexture(heightC, 2.0, 1, 20);
  return { map, normalMap };
}

function createDistanceBoardTexture(label: string): THREE.CanvasTexture {
  const w = 256;
  const h = 160;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#e8e8e3";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#181b20";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);

  ctx.fillStyle = "#121417";
  ctx.font = "900 94px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, w / 2, h / 2 + 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Builds a flat ribbon BufferGeometry following a 3D centerline curve in XZ.
 * Uses `up × tan` so triangle winding faces +Y upward.
 */
function buildRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  samples: number,
  offsetLeft: number,
  offsetRight: number,
  y: number,
  uRepeat = 1,
  vRepeat = 1,
  tStart = 0,
  tEnd = 1
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const up = new THREE.Vector3(0, 1, 0);
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();

  for (let i = 0; i <= samples; i++) {
    const frac = i / samples;
    const t = tStart + (tEnd - tStart) * frac;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tan).normalize();
    right.crossVectors(up, tan).normalize();

    positions.push(
      pt.x + right.x * offsetLeft,
      y,
      pt.z + right.z * offsetLeft,
      pt.x + right.x * offsetRight,
      y,
      pt.z + right.z * offsetRight
    );
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, frac * vRepeat, uRepeat, frac * vRepeat);

    if (i < samples) {
      const base = i * 2;
      indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Sweeps an arbitrary 2D cross-section profile `[[lateralOffset, y], ...]` along the curve.
 * Used for genuine beveled 3D FIA kerbs and corrugated W-beam Armco safety rails.
 */
function buildProfileSweepGeometry(
  curve: THREE.CatmullRomCurve3,
  samples: number,
  profile: [number, number][],
  tStart = 0,
  tEnd = 1,
  uvVScale = 1
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const pCount = profile.length;

  const up = new THREE.Vector3(0, 1, 0);
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();

  for (let i = 0; i <= samples; i++) {
    const frac = i / samples;
    const t = tStart + (tEnd - tStart) * frac;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tan).normalize();
    right.crossVectors(up, tan).normalize();

    for (let j = 0; j < pCount; j++) {
      const [lat, y] = profile[j];
      positions.push(pt.x + right.x * lat, y, pt.z + right.z * lat);
      uvs.push(j / Math.max(1, pCount - 1), frac * uvVScale);
    }

    if (i < samples) {
      const row0 = i * pCount;
      const row1 = (i + 1) * pCount;
      for (let j = 0; j < pCount - 1; j++) {
        indices.push(
          row0 + j,
          row1 + j,
          row0 + j + 1,
          row0 + j + 1,
          row1 + j,
          row1 + j + 1
        );
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single continuous sculpted terrain mesh that sits smoothly under the shoulders
 * and rises gently into rolling natural hillsides beyond ±11m (never floating!).
 */
function buildSculptedTerrainGeometry(
  centerline: THREE.CatmullRomCurve3
): THREE.BufferGeometry {
  const segsX = 68;
  const segsZ = 68;
  const size = 150;
  const geo = new THREE.PlaneGeometry(size, size, segsX, segsZ);
  geo.rotateX(-Math.PI / 2);

  // Pre-sample centerline points for fast distance lookup
  const samples = centerline.getPoints(80);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    let minDist = Infinity;
    for (let j = 0; j < samples.length; j++) {
      const d = Math.hypot(x - samples[j].x, z - samples[j].z);
      if (d < minDist) minDist = d;
    }

    if (minDist < 10.5) {
      pos.setY(i, -0.025);
    } else {
      const bank = THREE.MathUtils.smoothstep(minDist, 10.5, 34);
      const undulation =
        Math.sin(x * 0.085) * Math.cos(z * 0.07) * 0.65 +
        Math.sin(z * 0.14 + x * 0.05) * 0.35;
      pos.setY(i, -0.025 + bank * (3.6 + undulation));
    }
  }

  geo.computeVertexNormals();
  return geo;
}

interface Placement {
  pos: [number, number, number];
  rotY: number;
}

function sampleCurvePlacements(
  curve: THREE.CatmullRomCurve3,
  tValues: number[],
  lateralOffset: number,
  y: number
): Placement[] {
  const up = new THREE.Vector3(0, 1, 0);
  const pt = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const right = new THREE.Vector3();

  return tValues.map((t) => {
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tan).normalize();
    right.crossVectors(up, tan).normalize();
    return {
      pos: [pt.x + right.x * lateralOffset, y, pt.z + right.z * lateralOffset],
      rotY: Math.atan2(tan.x, tan.z),
    };
  });
}

function InstancedPosts({
  placements,
  height,
  width,
  depth,
  color,
}: {
  placements: Placement[];
  height: number;
  width: number;
  depth: number;
  color: string;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    placements.forEach((p, idx) => {
      dummy.position.set(p.pos[0], p.pos[1] + height / 2, p.pos[2]);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [placements, height]);

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, placements.length]}
      castShadow
    >
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} metalness={0.68} roughness={0.48} />
    </instancedMesh>
  );
}

/**
 * Low-profile instanced grass tufts lining the natural gravel-to-turf edge
 * outside the track shoulders (1 draw call, natural muted greens).
 */
const GRASS_WIND_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uWindDir;
  varying vec3 vColor;
  varying float vTip;
  varying float vFogDepth;
  varying vec3 vWorldPos;

  void main() {
    vColor = color;
    #ifdef USE_INSTANCING_COLOR
      vColor *= instanceColor;
    #endif

    // World origin of this grass clump for travelling wind waves & distance attenuation
    vec4 instOrigin = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float tip = clamp(position.y / 0.21, 0.0, 1.0);
    float bend = pow(tip, 1.85);
    vTip = tip;

    // Coherent travelling breeze waves matching morning cloud direction
    float wavePhase = dot(instOrigin.xz, uWindDir) * 0.24 - uTime * 1.2;
    float gust = 0.5 + 0.5 * sin(wavePhase + sin(instOrigin.x * 0.11 - instOrigin.z * 0.08) * 1.4);
    float flutter = sin(uTime * 2.15 + dot(instOrigin.xz, vec2(1.73, 2.31))) * 0.35;
    float distFade = 1.0 - smoothstep(14.0, 52.0, length(instOrigin.xz));

    vec3 localPos = position;
    vec2 sway = uWindDir * (gust * 0.062 + flutter * 0.024) * bend * (0.45 + 0.55 * distFade);
    localPos.x += sway.x;
    localPos.z += sway.y;
    localPos.y -= (abs(sway.x) + abs(sway.y)) * 0.18;

    vec4 worldPos = modelMatrix * instanceMatrix * vec4(localPos, 1.0);
    vWorldPos = worldPos.xyz;
    vec4 mvPos = viewMatrix * worldPos;
    vFogDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const GRASS_WIND_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uSunDir;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec3 vColor;
  varying float vTip;
  varying float vFogDepth;
  varying vec3 vWorldPos;

  void main() {
    // Soft sunlit morning blade shading + subtle backlit warmth on tips
    vec3 sunDir = normalize(uSunDir);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float sunWrap = mix(0.58, 1.12, vTip);
    float backlit = pow(max(dot(-viewDir, sunDir), 0.0), 3.0) * vTip * 0.28;

    vec3 col = vColor * sunWrap;
    col += vec3(0.45, 0.62, 0.22) * backlit;

    // Seamless morning horizon fog blend
    float fogFactor = smoothstep(uFogNear, uFogFar, vFogDepth);
    col = mix(col, uFogColor, fogFactor);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function buildGrassClumpGeometry(): THREE.BufferGeometry {
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const rootCol = new THREE.Color("#234718");
  const tipCol = new THREE.Color("#73b848");

  const blades = 3;
  for (let b = 0; b < blades; b++) {
    const angle = (b / blades) * Math.PI + 0.22;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const w = 0.024;
    const h = 0.15 + (b === 1 ? 0.055 : b === 2 ? 0.025 : 0);
    const lean = (b % 2 === 0 ? 1 : -1) * 0.03;

    const baseIdx = b * 3;
    positions.push(
      -cos * w, 0.0, -sin * w,
      cos * w, 0.0, sin * w,
      lean * sin, h, -lean * cos
    );
    colors.push(
      rootCol.r, rootCol.g, rootCol.b,
      rootCol.r, rootCol.g, rootCol.b,
      tipCol.r, tipCol.g, tipCol.b
    );
    indices.push(baseIdx, baseIdx + 1, baseIdx + 2);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * 1,400 GPU wind-animated multi-blade grass clumps along the verges & embankment toes.
 * Roots stay locked at ground level while tips sway asynchronously in travelling gusts.
 */
function VergeGrassTufts({ curve }: { curve: THREE.CatmullRomCurve3 }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const reduceMotionRef = useRef(false);
  const tabVisibleRef = useRef(true);
  const { size } = useThree();
  const count = size.width < 768 ? 600 : 1400;

  const clumpGeo = useMemo(() => buildGrassClumpGeometry(), []);
  const windUniforms = useMemo(
    () => ({
      uTime: { value: 6.0 },
      uWindDir: { value: new THREE.Vector2(0.95, 0.28).normalize() },
      uSunDir: { value: new THREE.Vector3(0.45, 0.52, -0.72).normalize() },
      uFogColor: { value: new THREE.Color("#90abc8") },
      uFogNear: { value: 26.0 },
      uFogFar: { value: 96.0 },
    }),
    []
  );

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onVisibilityChange = () => {
      tabVisibleRef.current = document.visibilityState === "visible";
    };
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);

    const mesh = ref.current;
    if (!mesh) {
      return () => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    }

    const rand = seededRandom(3391);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const up = new THREE.Vector3(0, 1, 0);
    const pt = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const right = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      const t = 0.04 + rand() * 0.92;
      const side = rand() > 0.5 ? 1 : -1;
      // Denser clustering near gravel border (7.85–13.0m)
      const lat = side * (7.85 + Math.pow(rand(), 1.4) * 5.2);
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tan).normalize();
      right.crossVectors(up, tan).normalize();

      const scaleXZ = 0.75 + rand() * 1.15;
      const scaleY = 0.72 + rand() * 1.05;
      dummy.position.set(pt.x + right.x * lat, -0.025, pt.z + right.z * lat);
      dummy.rotation.set(
        (rand() - 0.5) * 0.1,
        rand() * Math.PI * 2,
        (rand() - 0.5) * 0.1
      );
      dummy.scale.set(scaleXZ, scaleY, scaleXZ);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // Modulates base vertex colors with subtle fresh spring-green variation
      color.setHSL(0.27 + (rand() - 0.5) * 0.05, 0.2 + rand() * 0.18, 0.8 + rand() * 0.28);
      mesh.setColorAt(i, color);
    }

    mesh.count = count;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      clumpGeo.dispose();
    };
  }, [curve, clumpGeo, count]);

  useFrame((_, delta) => {
    if (!matRef.current || reduceMotionRef.current || !tabVisibleRef.current) {
      return;
    }
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <instancedMesh ref={ref} args={[clumpGeo, undefined, count]}>
      <shaderMaterial
        ref={matRef}
        vertexShader={GRASS_WIND_VERT}
        fragmentShader={GRASS_WIND_FRAG}
        uniforms={windUniforms}
        vertexColors
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}

function FloodlightTower({
  position,
  rotY,
  lookInwardSign,
}: {
  position: [number, number, number];
  rotY: number;
  lookInwardSign: 1 | -1;
}) {
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[0.62, 0.5, 0.62]} />
        <meshStandardMaterial color="#45484d" roughness={0.92} metalness={0.05} />
      </mesh>
      <mesh position={[0, 4.2, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.145, 7.8, 10]} />
        <meshStandardMaterial color="#596068" metalness={0.78} roughness={0.38} />
      </mesh>
      <group
        position={[lookInwardSign * 0.42, 8.0, 0]}
        rotation={[0, 0, lookInwardSign * -0.48]}
      >
        <mesh>
          <boxGeometry args={[1.05, 0.12, 1.85]} />
          <meshStandardMaterial color="#252930" metalness={0.68} roughness={0.44} />
        </mesh>
        {/* Multi-module warm-white LED bank */}
        {[-0.55, 0, 0.55].map((zOff) => (
          <mesh key={zOff} position={[lookInwardSign * 0.02, -0.075, zOff]}>
            <boxGeometry args={[0.78, 0.04, 0.42]} />
            <meshStandardMaterial
              color="#fff8ea"
              emissive="#fff0cc"
              emissiveIntensity={1.45}
              roughness={0.28}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Single source of truth for both the circuit road geometry and the BMW's driving path.
 */
export const CIRCUIT_CENTERLINE = new THREE.CatmullRomCurve3([
  new THREE.Vector3(14, 0, -58),
  new THREE.Vector3(3.2, 0, -30),
  new THREE.Vector3(0.0, 0, -10),
  new THREE.Vector3(0.0, 0, 0),
  new THREE.Vector3(0.0, 0, 10),
  new THREE.Vector3(-2.6, 0, 28),
  new THREE.Vector3(-13.5, 0, 58),
]);

export const CIRCUIT_LENGTH = CIRCUIT_CENTERLINE.getLength();

/**
 * Photorealistic Motorsport Race Circuit Venue surrounding the untouched BMW at [0, 0, 0].
 * Uses tangent-space PBR normal & roughness maps, beveled 3D FIA kerbs, corrugated
 * W-beam Armco barriers, sculpted rolling grass terrain, instanced verge grass tufts,
 * braking distance boards, a minimalist steel-and-glass marshal canopy, and floodlight towers.
 */
export function RaceCircuit() {
  const asphaltNormalScale = useMemo(() => new THREE.Vector2(0.65, 0.65), []);

  const textures = useMemo(() => {
    return {
      asphalt: createAsphaltPBR(),
      grass: createGrassPBR(),
      gravel: createGravelPBR(),
      kerb: createKerbPBR(),
      board150: createDistanceBoardTexture("150"),
      board100: createDistanceBoardTexture("100"),
      board50: createDistanceBoardTexture("50"),
    };
  }, []);

  const sceneData = useMemo(() => {
    const centerline = CIRCUIT_CENTERLINE;

    const postTs: number[] = [];
    for (let i = 0; i <= 34; i++) postTs.push(i / 34);

    const fenceTs: number[] = [];
    for (let i = 0; i <= 18; i++) fenceTs.push(i / 18);

    // Beveled 3D FIA kerb cross-section profiles
    const kerbLeftProfile: [number, number][] = [
      [-6.2, -0.008],
      [-6.12, 0.042],
      [-5.4, 0.022],
      [-5.3, -0.002],
    ];
    const kerbRightProfile: [number, number][] = [
      [5.3, -0.002],
      [5.4, 0.022],
      [6.12, 0.042],
      [6.2, -0.008],
    ];

    // Corrugated W-beam Armco guardrail cross-section profiles
    const wBeamLeftProfile: [number, number][] = [
      [-8.34, 0.24],
      [-8.26, 0.31],
      [-8.34, 0.4],
      [-8.26, 0.49],
      [-8.34, 0.56],
      [-8.26, 0.65],
      [-8.34, 0.72],
    ];
    const wBeamRightProfile: [number, number][] = [
      [8.34, 0.24],
      [8.26, 0.31],
      [8.34, 0.4],
      [8.26, 0.49],
      [8.34, 0.56],
      [8.26, 0.65],
      [8.34, 0.72],
    ];

    return {
      centerline,
      terrain: buildSculptedTerrainGeometry(centerline),
      asphalt: buildRibbonGeometry(centerline, 120, -5.8, 5.8, -0.002, 1, 1),
      drainLeft: buildRibbonGeometry(centerline, 100, -6.36, -6.18, -0.006),
      drainRight: buildRibbonGeometry(centerline, 100, 6.18, 6.36, -0.006),
      shoulderLeft: buildRibbonGeometry(centerline, 100, -8.1, -5.8, -0.012),
      shoulderRight: buildRibbonGeometry(centerline, 100, 5.8, 8.1, -0.012),
      lineLeft: buildRibbonGeometry(centerline, 120, -5.26, -5.06, 0.001),
      lineRight: buildRibbonGeometry(centerline, 120, 5.06, 5.26, 0.001),
      tyreLeft: buildRibbonGeometry(centerline, 100, -1.25, -0.78, 0.0004),
      tyreRight: buildRibbonGeometry(centerline, 100, 0.78, 1.25, 0.0004),
      kerbLeft: buildProfileSweepGeometry(centerline, 64, kerbLeftProfile, 0.12, 0.58, 1),
      kerbRight: buildProfileSweepGeometry(centerline, 64, kerbRightProfile, 0.42, 0.88, 1),
      armcoLeft: buildProfileSweepGeometry(centerline, 96, wBeamLeftProfile, 0, 1, 1),
      armcoRight: buildProfileSweepGeometry(centerline, 96, wBeamRightProfile, 0, 1, 1),
      postsLeft: sampleCurvePlacements(centerline, postTs, -8.46, -0.02),
      postsRight: sampleCurvePlacements(centerline, postTs, 8.46, -0.02),
      fenceLeft: sampleCurvePlacements(centerline, fenceTs, -8.85, -0.02),
      fenceRight: sampleCurvePlacements(centerline, fenceTs, 8.85, -0.02),
      towersLeft: sampleCurvePlacements(centerline, [0.22, 0.48, 0.74], -10.8, -0.02),
      towersRight: sampleCurvePlacements(centerline, [0.3, 0.56, 0.82], 10.8, -0.02),
      boards: sampleCurvePlacements(centerline, [0.18, 0.25, 0.32], 7.45, 0.0),
      marshalLeft: sampleCurvePlacements(centerline, [0.64], -10.2, 0.0)[0],
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.asphalt.map.dispose();
      textures.asphalt.roughnessMap.dispose();
      textures.asphalt.normalMap.dispose();
      textures.grass.map.dispose();
      textures.grass.normalMap.dispose();
      textures.gravel.map.dispose();
      textures.gravel.normalMap.dispose();
      textures.kerb.map.dispose();
      textures.kerb.normalMap.dispose();
      textures.board150.dispose();
      textures.board100.dispose();
      textures.board50.dispose();
      Object.values(sceneData).forEach((val) => {
        if (val instanceof THREE.BufferGeometry) val.dispose();
      });
    };
  }, [textures, sceneData]);

  const boardTextures = [textures.board150, textures.board100, textures.board50];

  return (
    <group name="innovance-race-circuit">
      {/* Continuous sculpted natural grass terrain with rolling embankments */}
      <mesh geometry={sceneData.terrain} receiveShadow>
        <meshStandardMaterial
          map={textures.grass.map}
          normalMap={textures.grass.normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          roughness={0.96}
          metalness={0.0}
        />
      </mesh>

      {/* Crushed gravel / dirt run-off shoulders with normal relief */}
      <mesh geometry={sceneData.shoulderLeft} receiveShadow>
        <meshStandardMaterial
          map={textures.gravel.map}
          normalMap={textures.gravel.normalMap}
          normalScale={new THREE.Vector2(0.9, 0.9)}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>
      <mesh geometry={sceneData.shoulderRight} receiveShadow>
        <meshStandardMaterial
          map={textures.gravel.map}
          normalMap={textures.gravel.normalMap}
          normalScale={new THREE.Vector2(0.9, 0.9)}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* Low-profile instanced verge grass tufts */}
      <VergeGrassTufts curve={sceneData.centerline} />

      {/* Concrete drainage channels */}
      <mesh geometry={sceneData.drainLeft} receiveShadow>
        <meshStandardMaterial color="#272a2f" roughness={0.96} metalness={0.0} envMapIntensity={0.08} />
      </mesh>
      <mesh geometry={sceneData.drainRight} receiveShadow>
        <meshStandardMaterial color="#272a2f" roughness={0.96} metalness={0.0} envMapIntensity={0.08} />
      </mesh>

      {/* Matte PBR dark charcoal asphalt — eliminates glossy white reflections */}
      <mesh geometry={sceneData.asphalt} receiveShadow>
        <meshStandardMaterial
          map={textures.asphalt.map}
          roughnessMap={textures.asphalt.roughnessMap}
          normalMap={textures.asphalt.normalMap}
          normalScale={asphaltNormalScale}
          roughness={1.0}
          metalness={0.0}
          envMapIntensity={0.08}
        />
      </mesh>

      {/* Subtle matte rubbered-in racing-line wear */}
      <mesh geometry={sceneData.tyreLeft}>
        <meshStandardMaterial
          color="#0a0b0d"
          transparent
          opacity={0.28}
          roughness={0.98}
          metalness={0.0}
          envMapIntensity={0.05}
          depthWrite={false}
        />
      </mesh>
      <mesh geometry={sceneData.tyreRight}>
        <meshStandardMaterial
          color="#0a0b0d"
          transparent
          opacity={0.28}
          roughness={0.98}
          metalness={0.0}
          envMapIntensity={0.05}
          depthWrite={false}
        />
      </mesh>

      {/* Clean matte-white track boundary lines */}
      <mesh geometry={sceneData.lineLeft}>
        <meshStandardMaterial color="#e5e7ea" roughness={0.94} metalness={0.0} envMapIntensity={0.14} />
      </mesh>
      <mesh geometry={sceneData.lineRight}>
        <meshStandardMaterial color="#e5e7ea" roughness={0.94} metalness={0.0} envMapIntensity={0.14} />
      </mesh>

      {/* Timing / start reference bar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 7.6]}>
        <planeGeometry args={[10.1, 0.24]} />
        <meshStandardMaterial color="#e2e5e8" roughness={0.85} metalness={0.0} />
      </mesh>

      {/* Beveled 3D FIA red-and-white kerbs with rumble-ridge normal map */}
      <mesh geometry={sceneData.kerbLeft} castShadow receiveShadow>
        <meshStandardMaterial
          map={textures.kerb.map}
          normalMap={textures.kerb.normalMap}
          normalScale={new THREE.Vector2(1.0, 1.0)}
          roughness={0.84}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={sceneData.kerbRight} castShadow receiveShadow>
        <meshStandardMaterial
          map={textures.kerb.map}
          normalMap={textures.kerb.normalMap}
          normalScale={new THREE.Vector2(1.0, 1.0)}
          roughness={0.84}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Corrugated W-beam Armco galvanized steel barriers */}
      <mesh geometry={sceneData.armcoLeft} castShadow receiveShadow>
        <meshStandardMaterial
          color="#a4acb4"
          metalness={0.78}
          roughness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={sceneData.armcoRight} castShadow receiveShadow>
        <meshStandardMaterial
          color="#a4acb4"
          metalness={0.78}
          roughness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Instanced barrier posts & outer catch-fencing masts */}
      <InstancedPosts
        placements={sceneData.postsLeft}
        height={0.82}
        width={0.11}
        depth={0.09}
        color="#4e555e"
      />
      <InstancedPosts
        placements={sceneData.postsRight}
        height={0.82}
        width={0.11}
        depth={0.09}
        color="#4e555e"
      />
      <InstancedPosts
        placements={sceneData.fenceLeft}
        height={2.45}
        width={0.07}
        depth={0.07}
        color="#2d333b"
      />
      <InstancedPosts
        placements={sceneData.fenceRight}
        height={2.45}
        width={0.07}
        depth={0.07}
        color="#2d333b"
      />

      {/* Braking distance boards (150 / 100 / 50) */}
      {sceneData.boards.map((b, i) => (
        <group key={i} position={b.pos} rotation={[0, b.rotY, 0]}>
          <mesh position={[-0.36, 0.52, 0]}>
            <boxGeometry args={[0.05, 1.04, 0.05]} />
            <meshStandardMaterial color="#363c44" metalness={0.6} roughness={0.5} />
          </mesh>
          <mesh position={[0.36, 0.52, 0]}>
            <boxGeometry args={[0.05, 1.04, 0.05]} />
            <meshStandardMaterial color="#363c44" metalness={0.6} roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.02, 0]} castShadow>
            <boxGeometry args={[1.04, 0.64, 0.04]} />
            <meshStandardMaterial map={boardTextures[i]} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Minimalist steel-and-glass race control / marshal canopy */}
      <group
        position={sceneData.marshalLeft.pos}
        rotation={[0, sceneData.marshalLeft.rotY, 0]}
      >
        <mesh position={[0, 0.14, 0]} receiveShadow>
          <boxGeometry args={[2.2, 0.28, 2.8]} />
          <meshStandardMaterial color="#3b3f45" roughness={0.9} metalness={0.08} />
        </mesh>
        {[
          [-0.95, -1.2],
          [0.95, -1.2],
          [-0.95, 1.2],
          [0.95, 1.2],
        ].map(([px, pz], idx) => (
          <mesh key={idx} position={[px, 1.35, pz]} castShadow>
            <boxGeometry args={[0.09, 2.3, 0.09]} />
            <meshStandardMaterial color="#2a2f36" metalness={0.72} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, 2.52, 0]} castShadow>
          <boxGeometry args={[2.35, 0.12, 2.95]} />
          <meshStandardMaterial color="#cfd3d8" roughness={0.68} metalness={0.25} />
        </mesh>
        <mesh position={[0.92, 1.45, 0]}>
          <boxGeometry args={[0.04, 1.4, 2.2]} />
          <meshStandardMaterial color="#14181e" roughness={0.18} metalness={0.75} transparent opacity={0.72} />
        </mesh>
        <mesh position={[0.96, 2.42, 0]}>
          <boxGeometry args={[0.04, 0.08, 2.4]} />
          <meshStandardMaterial color="#c8231d" roughness={0.55} />
        </mesh>
      </group>

      {/* Floodlight towers & matched warm-white pools */}
      {sceneData.towersLeft.map((t, i) => (
        <FloodlightTower
          key={`fl-l-${i}`}
          position={t.pos}
          rotY={t.rotY}
          lookInwardSign={1}
        />
      ))}
      {sceneData.towersRight.map((t, i) => (
        <FloodlightTower
          key={`fl-r-${i}`}
          position={t.pos}
          rotY={t.rotY}
          lookInwardSign={-1}
        />
      ))}

      <pointLight
        position={[-9.5, 7.6, -10]}
        intensity={24}
        distance={28}
        decay={2}
        color="#fff3da"
      />
      <pointLight
        position={[9.5, 7.6, 12]}
        intensity={24}
        distance={28}
        decay={2}
        color="#fff3da"
      />

      {/* International motorsport venue architecture (gantry, grandstand, pit building) */}
      <CircuitArchitecture />
    </group>
  );
}
