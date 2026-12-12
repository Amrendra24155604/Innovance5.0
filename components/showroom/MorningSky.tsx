"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vWorldDir;
  uniform float uTime;
  uniform vec3 uSunDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // 5-octave FBM with slight octave rotation to eliminate grid alignment
  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = ROT * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  float cloudDensity(vec2 uv, float time, float speedMul, float seedOffset) {
    vec2 wind = vec2(time * speedMul, time * speedMul * 0.28);
    vec2 morphWind = vec2(-time * speedMul * 0.32, time * speedMul * 0.18);
    float warp = fbm(uv * 0.58 + morphWind + vec2(seedOffset, -seedOffset * 0.7));
    float n = fbm(uv + wind + warp * 0.42);
    // Gentle organic density evolution over time (no hard loops)
    float breath = sin(time * 0.16 + uv.x * 0.35 + seedOffset) * 0.025;
    return smoothstep(0.45 + breath, 0.79, n);
  }

  void main() {
    vec3 rd = normalize(vWorldDir);
    vec3 sunDir = normalize(uSunDir);
    float elev = clamp(rd.y, 0.0, 1.0);

    // Deep cinematic morning Rayleigh sky gradient
    vec3 zenithColor = vec3(0.09, 0.30, 0.66);
    vec3 midSkyColor = vec3(0.26, 0.50, 0.78);
    vec3 horizonColor = vec3(0.57, 0.68, 0.80);

    vec3 sky = mix(horizonColor, midSkyColor, smoothstep(0.0, 0.28, elev));
    sky = mix(sky, zenithColor, smoothstep(0.22, 0.92, elev));

    // Restrained warm morning Mie scattering near the sun
    float sunDot = max(dot(rd, sunDir), 0.0);
    vec3 sunGlow = vec3(0.95, 0.89, 0.78) * pow(sunDot, 10.0) * 0.22;
    vec3 sunDisc = vec3(0.98, 0.95, 0.89) * smoothstep(0.9982, 0.9994, sunDot) * 0.85;
    sky += sunGlow + sunDisc;

    // Clouds only above horizon
    if (rd.y > 0.01) {
      // Layer 1: High-altitude wispy cirrus veil (slowest distant drift)
      vec2 cirrusUV = rd.xz / (rd.y + 0.28) * 1.35;
      float cirrus = fbm(cirrusUV * vec2(1.4, 0.55) + vec2(uTime * 0.014, uTime * 0.004));
      float cirrusMask = smoothstep(0.55, 0.83, cirrus) * smoothstep(0.04, 0.32, rd.y);
      sky = mix(sky, vec3(0.95, 0.97, 1.0), cirrusMask * 0.26);

      // Layer 2: Primary volumetric cumulus cloud deck (medium wind speed)
      vec2 cloudUV = rd.xz / (rd.y + 0.17) * 0.95;
      float dens = cloudDensity(cloudUV, uTime, 0.042, 4.2);

      if (dens > 0.002) {
        vec2 sunStep = sunDir.xz / max(sunDir.y + 0.25, 0.3) * 0.24;
        float shadowSample = cloudDensity(cloudUV + sunStep, uTime, 0.042, 4.2);
        float lightTrans = exp(-shadowSample * 2.15);

        vec3 cloudShadow = vec3(0.38, 0.47, 0.60);
        vec3 cloudLit = vec3(0.86, 0.87, 0.88);
        vec3 cloudCol = mix(cloudShadow, cloudLit, clamp(lightTrans * 1.12 + 0.12, 0.0, 1.0));

        float silverLining = pow(sunDot, 6.0) * (1.0 - dens * 0.55) * 0.42;
        cloudCol += vec3(1.0, 0.95, 0.86) * silverLining;

        float horizonFade = smoothstep(0.015, 0.19, rd.y);
        float alpha = clamp(dens * 0.94, 0.0, 0.95) * horizonFade;
        sky = mix(sky, cloudCol, alpha);
      }

      // Layer 3: Lower drifting foreground cumulus wisps (strongest parallax)
      vec2 lowUV = rd.xz / (rd.y + 0.12) * 0.78 + vec2(13.7, -7.3);
      float lowDens = cloudDensity(lowUV, uTime, 0.068, 19.6);
      if (lowDens > 0.002) {
        vec2 lowSunStep = sunDir.xz / max(sunDir.y + 0.25, 0.3) * 0.2;
        float lowShadow = cloudDensity(lowUV + lowSunStep, uTime, 0.068, 19.6);
        float lowLight = exp(-lowShadow * 1.9);
        vec3 lowCol = mix(vec3(0.46, 0.55, 0.68), vec3(0.86, 0.88, 0.90), clamp(lowLight + 0.12, 0.0, 1.0));
        float lowFade = smoothstep(0.03, 0.22, rd.y) * smoothstep(0.75, 0.22, rd.y);
        sky = mix(sky, lowCol, clamp(lowDens * 0.58, 0.0, 0.6) * lowFade);
      }
    }

    // Subtle below-horizon ground bounce so lower edges never flash dark
    if (rd.y < 0.0) {
      sky = mix(horizonColor, vec3(0.28, 0.35, 0.26), smoothstep(0.0, -0.35, rd.y));
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;

/**
 * Physical morning sky dome with multi-octave FBM volumetric cumulus clouds,
 * directional self-shadowing, silver lining near the sun, and dual-layer slow drift.
 * Uses 1 draw call and respects `prefers-reduced-motion`.
 */
export function MorningSky() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const reduceMotionRef = useRef(false);
  const tabVisibleRef = useRef(true);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 18.0 }, // Start at a balanced art-directed cloud composition
      uSunDir: { value: new THREE.Vector3(0.45, 0.52, -0.72).normalize() },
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
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useFrame((_, delta) => {
    if (!matRef.current || reduceMotionRef.current || !tabVisibleRef.current) {
      return;
    }
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <mesh name="innovance-morning-sky" scale={135}>
      <sphereGeometry args={[1, 48, 32]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={SKY_VERTEX_SHADER}
        fragmentShader={SKY_FRAGMENT_SHADER}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
      />
    </mesh>
  );
}
