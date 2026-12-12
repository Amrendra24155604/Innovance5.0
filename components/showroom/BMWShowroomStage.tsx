"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  Preload,
} from "@react-three/drei";
import * as THREE from "three";
import { BMWErrorBoundary } from "@/components/motorsport/3d/BMWLoader";
import { useStoryScroll } from "@/components/story/LenisProvider";
import { BMWPreviewCar } from "./BMWPreviewCar";
import { CIRCUIT_CENTERLINE, RaceCircuit } from "./RaceCircuit";
import { MorningSky } from "./MorningSky";
import { sampleShowroomState, type ShowroomState } from "./showroomTimeline";

function ShowroomRig() {
  const { scrollProgressRef } = useStoryScroll();
  const { size } = useThree();

  const carGroupRef = useRef<THREE.Group>(null);
  const contactShadowRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const redRimRef = useRef<THREE.SpotLight>(null);
  const blueRimRef = useRef<THREE.SpotLight>(null);

  const smoothProgressRef = useRef(0);
  const lastSmoothRef = useRef(-1);
  const lastProjRef = useRef({ fov: 38, x: 0, y: 0 });
  const lastCarPosRef = useRef({ x: 999, z: 999 });

  // Precompute a 256-sample O(1) lookup table along CIRCUIT_CENTERLINE [0.62 -> 0.24]
  // to eliminate repeated arc-length binary searches during the CH 02 -> CH 03 transition.
  const driveLut = useMemo(() => {
    const steps = 256;
    const x = new Float32Array(steps + 1);
    const z = new Float32Array(steps + 1);
    const yaw = new Float32Array(steps + 1);
    const roll = new Float32Array(steps + 1);
    const pt = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const tanAhead = new THREE.Vector3();

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const curveU = THREE.MathUtils.lerp(0.62, 0.24, t);
      CIRCUIT_CENTERLINE.getPointAt(curveU, pt);
      CIRCUIT_CENTERLINE.getTangentAt(curveU, tan).normalize();
      CIRCUIT_CENTERLINE.getTangentAt(Math.max(0.02, curveU - 0.04), tanAhead).normalize();

      const trackYaw = Math.atan2(tan.x, tan.z);
      const yawAhead = Math.atan2(tanAhead.x, tanAhead.z);

      x[i] = pt.x;
      z[i] = pt.z;
      yaw[i] = trackYaw;
      roll[i] =
        THREE.MathUtils.clamp((yawAhead - trackYaw) * 0.3, -0.018, 0.018) *
        Math.sin(t * Math.PI);
    }

    return { steps, x, z, yaw, roll };
  }, []);

  const stateBuf = useMemo<ShowroomState>(
    () => ({
      position: [-3.6, 0.96, -5.4],
      target: [0, 0.42, 0],
      fov: 38,
      carYaw: 0,
      screenBias: 0,
      verticalBias: -0.08,
      keyIntensity: 2.4,
      redRimIntensity: 24,
      blueRimIntensity: 14,
    }),
    []
  );

  const isMobileViewport = size.width < 768;
  const allowSplit = size.width >= 1024;
  const baseScale = isMobileViewport ? 1.12 : size.width < 1024 ? 1.24 : 1.0;
  const initialCarScale = isMobileViewport ? 0.86 : size.width < 1024 ? 0.84 : 0.78;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const nextSmooth = THREE.MathUtils.damp(
      smoothProgressRef.current,
      scrollProgressRef.current,
      18.0,
      dt
    );
    if (
      lastSmoothRef.current >= 0 &&
      Math.abs(nextSmooth - lastSmoothRef.current) < 0.00005 &&
      Math.abs(scrollProgressRef.current - nextSmooth) < 0.00005
    ) {
      return;
    }
    smoothProgressRef.current = nextSmooth;
    lastSmoothRef.current = nextSmooth;

    const s = sampleShowroomState(smoothProgressRef.current, stateBuf);
    const activeBias = allowSplit ? s.screenBias : 0;
    const activeVBias = allowSplit ? s.verticalBias : -0.14;
    const splitPullback = 1 + Math.abs(activeBias) * 0.52;

    // On mobile portrait screens (<768px), compensate camera distance and FOV
    // smoothly as the car rotates broadside so it stays dominant without clipping.
    let responsiveScale = baseScale * splitPullback;
    let activeFov = s.fov;

    if (isMobileViewport) {
      const camLenXZ = Math.hypot(s.position[0], s.position[2]) || 1;
      const dirX = s.position[0] / camLenXZ;
      const dirZ = s.position[2] / camLenXZ;
      const sideFactor = Math.abs(
        dirX * Math.cos(s.carYaw) - dirZ * Math.sin(s.carYaw)
      );
      const aspect = size.width / Math.max(size.height, 1);
      const narrowComp = THREE.MathUtils.clamp(0.46 / Math.max(aspect, 0.34), 0.96, 1.24);
      responsiveScale = THREE.MathUtils.lerp(1.06, 1.3, sideFactor) * narrowComp;
      activeFov = s.fov + THREE.MathUtils.lerp(6, 13, sideFactor);
    }

    // Smoothly scale the BMW from slightly smaller hero framing to full 1.0 scale
    // over the first ~25–30% of the hero section's scroll progression (p: 0 -> 0.05).
    const approachT = THREE.MathUtils.smoothstep(
      smoothProgressRef.current,
      0.0,
      0.05
    );
    const carScale = THREE.MathUtils.lerp(initialCarScale, 1.0, approachT);

    // O(1) interpolated lookup along the precomputed circuit centerline LUT.
    const driveT = smoothProgressRef.current;
    const fIdx = Math.max(0, Math.min(driveLut.steps - 0.0001, driveT * driveLut.steps));
    const idx0 = Math.floor(fIdx);
    const frac = fIdx - idx0;

    const carX = THREE.MathUtils.lerp(driveLut.x[idx0], driveLut.x[idx0 + 1], frac);
    const carZ = THREE.MathUtils.lerp(driveLut.z[idx0], driveLut.z[idx0 + 1], frac);
    const trackYaw = THREE.MathUtils.lerp(driveLut.yaw[idx0], driveLut.yaw[idx0 + 1], frac);
    const cornerRoll = THREE.MathUtils.lerp(driveLut.roll[idx0], driveLut.roll[idx0 + 1], frac);
    const blendedYaw = trackYaw + s.carYaw * 0.15;

    state.camera.position.set(
      carX + s.position[0] * responsiveScale,
      s.position[1] * (s.position[1] > 3.0 ? responsiveScale : 1),
      carZ + s.position[2] * responsiveScale
    );
    state.camera.lookAt(carX + s.target[0], s.target[1], carZ + s.target[2]);

    if (state.camera instanceof THREE.PerspectiveCamera) {
      const xOffset = -activeBias * size.width;
      const yOffset = -activeVBias * size.height;
      const prev = lastProjRef.current;
      const changed =
        Math.abs(activeFov - prev.fov) > 0.02 ||
        Math.abs(xOffset - prev.x) > 0.85 ||
        Math.abs(yOffset - prev.y) > 0.85;

      if (changed) {
        state.camera.fov = activeFov;
        if (Math.abs(activeBias) > 0.001 || Math.abs(activeVBias) > 0.001) {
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
        prev.fov = activeFov;
        prev.x = xOffset;
        prev.y = yOffset;
      }
    }

    if (carGroupRef.current) {
      carGroupRef.current.position.set(carX, 0, carZ);
      carGroupRef.current.rotation.y = blendedYaw;
      carGroupRef.current.rotation.z = cornerRoll;
      carGroupRef.current.scale.setScalar(carScale);
    }

    if (contactShadowRef.current) {
      contactShadowRef.current.position.set(carX, 0.002, carZ);
      contactShadowRef.current.rotation.y = blendedYaw;
    }

    // Chapter-aware key & rim balance: hero/finale carry more drama,
    // card-heavy mid-chapters stay calm and composed without flat overlays.
    const p = smoothProgressRef.current;
    const midCalm =
      1.0 - Math.sin(Math.min(1, Math.max(0, (p - 0.06) / 0.88)) * Math.PI) * 0.16;

    if (keyLightRef.current) {
      keyLightRef.current.intensity = s.keyIntensity * 0.94 * midCalm;
      if (
        Math.abs(carX - lastCarPosRef.current.x) > 0.01 ||
        Math.abs(carZ - lastCarPosRef.current.z) > 0.01
      ) {
        keyLightRef.current.position.set(carX + 12.0, 16.0, carZ - 18.0);
        keyLightRef.current.target.position.set(carX, 0, carZ);
        keyLightRef.current.target.updateMatrixWorld();
        lastCarPosRef.current.x = carX;
        lastCarPosRef.current.z = carZ;
      }
    }
    if (redRimRef.current) redRimRef.current.intensity = s.redRimIntensity * 0.16 * midCalm;
    if (blueRimRef.current) blueRimRef.current.intensity = s.blueRimIntensity * 0.14 * midCalm;
  });

  return (
    <>
      <color attach="background" args={["#7e9bb9"]} />
      <fog attach="fog" args={["#90abc8", 26, 96]} />

      <MorningSky />

      {/* Cool morning sky dome above + rich natural turf bounce below */}
      <hemisphereLight args={["#91b6df", "#2d4c24", 0.74]} />

      {/* Cinema split-tone Lightformers: lower cubemap res on mobile for faster init */}
      <Environment resolution={isMobileViewport ? 128 : 256}>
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

      <ambientLight intensity={0.22} color="#b6cae6" />
      <directionalLight
        ref={keyLightRef}
        position={[12.0, 16.0, -18.0]}
        intensity={2.35}
        color="#ffeccf"
        castShadow
        shadow-mapSize={isMobileViewport ? [512, 512] : [1024, 1024]}
        shadow-camera-near={2}
        shadow-camera-far={55}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
      />

      <spotLight
        ref={redRimRef}
        position={[-5.4, 3.2, -4.5]}
        intensity={24}
        angle={0.55}
        penumbra={0.9}
        distance={20}
        color="#E2231A"
      />
      <spotLight
        ref={blueRimRef}
        position={[5.4, 3.0, 4.5]}
        intensity={14}
        angle={0.55}
        penumbra={0.9}
        distance={20}
        color="#0096FF"
      />

      <RaceCircuit />

      <group ref={contactShadowRef} position={[0, 0.002, 0]}>
        <ContactShadows
          frames={1}
          resolution={isMobileViewport ? 128 : 256}
          opacity={0.62}
          scale={10}
          blur={2.1}
          far={3.5}
          color="#070C38"
        />
      </group>

      <group ref={carGroupRef}>
        <BMWPreviewCar />
      </group>
    </>
  );
}

export function BMWShowroomStage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-night"
    >
      <BMWErrorBoundary>
        <Canvas
          shadows="percentage"
          dpr={isMobile ? [1, 1] : [1, 1.35]}
          camera={{ position: [-3.4, 0.92, -5.2], fov: 38, near: 0.1, far: 185 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.82,
          }}
        >
          <Suspense fallback={null}>
            <ShowroomRig />
            <Preload all />
          </Suspense>
        </Canvas>
      </BMWErrorBoundary>
    </div>
  );
}
