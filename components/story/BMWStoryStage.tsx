"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Preload } from "@react-three/drei";
import * as THREE from "three";
import { BMWTrack } from "@/components/motorsport/3d/BMWTrack";
import { BMWModel } from "@/components/motorsport/3d/BMWModel";
import { BMWErrorBoundary } from "@/components/motorsport/3d/BMWLoader";
import type { WheelMode } from "@/components/motorsport/config/sceneConfig";
import { useStoryScroll } from "./LenisProvider";
import { sampleStoryState, type InterpolatedStoryState } from "./scrollTimeline";

function StoryStageRig({
  wheelMode,
  onWheelModeChange,
}: {
  wheelMode: WheelMode;
  onWheelModeChange: (mode: WheelMode) => void;
}) {
  const { scrollProgressRef } = useStoryScroll();
  const { size } = useThree();

  const carWrapperRef = useRef<THREE.Group>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLeftRef = useRef<THREE.SpotLight>(null);
  const rimRightRef = useRef<THREE.SpotLight>(null);
  const headlightLeftRef = useRef<THREE.SpotLight>(null);
  const headlightRightRef = useRef<THREE.SpotLight>(null);
  const tailLightRef = useRef<THREE.PointLight>(null);

  const lastWheelModeRef = useRef<WheelMode>("stationary");
  const smoothProgressRef = useRef(0);

  const stateBuffer = useMemo<InterpolatedStoryState>(
    () => ({
      position: [-3.4, 0.62, 5.9],
      target: [0, 0.38, 0.2],
      fov: 38,
      carYaw: 0,
      ambient: 0.14,
      key: 0.9,
      rim: 24,
      headlights: 48,
      taillights: 2.8,
      wheelMode: "stationary",
    }),
    []
  );

  const leftTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0.85, 0.02, 11.5);
    return obj;
  }, []);

  const rightTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(-0.85, 0.02, 11.5);
    return obj;
  }, []);

  useEffect(() => {
    if (headlightLeftRef.current) headlightLeftRef.current.target = leftTarget;
    if (headlightRightRef.current) headlightRightRef.current.target = rightTarget;
  }, [leftTarget, rightTarget]);

  const distScale = size.width < 640 ? 1.42 : size.width < 1024 ? 1.18 : 1.0;

  useFrame((state, delta) => {
    // Smoothly damp scroll progress to keep 3D motion silky at 60fps
    const targetProgress = scrollProgressRef.current;
    smoothProgressRef.current = THREE.MathUtils.damp(
      smoothProgressRef.current,
      targetProgress,
      6.5,
      Math.min(delta, 0.05)
    );

    const s = sampleStoryState(smoothProgressRef.current, stateBuffer);

    state.camera.position.set(
      s.position[0] * distScale,
      s.position[1] * (s.position[1] > 4.5 ? distScale : 1),
      s.position[2] * distScale
    );
    state.camera.lookAt(s.target[0], s.target[1], s.target[2]);

    if (state.camera instanceof THREE.PerspectiveCamera) {
      if (Math.abs(state.camera.fov - s.fov) > 0.02) {
        state.camera.fov = s.fov;
        state.camera.updateProjectionMatrix();
      }
    }

    if (carWrapperRef.current) {
      carWrapperRef.current.rotation.y = s.carYaw;
    }

    if (ambientRef.current) ambientRef.current.intensity = s.ambient;
    if (keyLightRef.current) keyLightRef.current.intensity = s.key;
    if (rimLeftRef.current) rimLeftRef.current.intensity = s.rim;
    if (rimRightRef.current) rimRightRef.current.intensity = s.rim * 0.8;

    const micro = 1.0 + Math.sin(state.clock.elapsedTime * 2.2) * 0.025;
    if (headlightLeftRef.current) {
      headlightLeftRef.current.intensity = s.headlights * micro;
    }
    if (headlightRightRef.current) {
      headlightRightRef.current.intensity = s.headlights * micro;
    }
    if (tailLightRef.current) {
      tailLightRef.current.intensity = s.taillights * micro;
    }

    if (s.wheelMode !== lastWheelModeRef.current) {
      lastWheelModeRef.current = s.wheelMode;
      onWheelModeChange(s.wheelMode);
    }
  });

  return (
    <>
      <color attach="background" args={["#070C38"]} />
      <fog attach="fog" args={["#070C38", 11, 32]} />

      {/* Neutral white studio Lightformers preserve true BMW GLB paint & decals */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#ffffff"
          position={[0, 5.8, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[4.0, 9.0, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#ffffff"
          position={[4.5, 3.0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[8.0, 0.8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#ffffff"
          position={[-4.5, 3.0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8.0, 0.8, 1]}
        />
      </Environment>

      <ambientLight ref={ambientRef} intensity={0.22} color="#EAF2FF" />
      <directionalLight
        ref={keyLightRef}
        position={[4.5, 9.0, 4.0]}
        intensity={1.6}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
      />

      <spotLight
        ref={rimLeftRef}
        position={[-5.2, 3.6, -4.8]}
        intensity={22}
        angle={0.55}
        penumbra={0.9}
        distance={20}
        color="#6EBEFF"
      />
      <spotLight
        ref={rimRightRef}
        position={[5.2, 3.4, 4.6]}
        intensity={16}
        angle={0.55}
        penumbra={0.9}
        distance={20}
        color="#EAF2FF"
      />

      <primitive object={leftTarget} />
      <primitive object={rightTarget} />
      <spotLight
        ref={headlightLeftRef}
        position={[0.65, 0.48, 2.35]}
        intensity={48}
        angle={0.42}
        penumbra={0.85}
        distance={16}
        decay={1.4}
        color="#FFFFFF"
      />
      <spotLight
        ref={headlightRightRef}
        position={[-0.65, 0.48, 2.35]}
        intensity={48}
        angle={0.42}
        penumbra={0.85}
        distance={16}
        decay={1.4}
        color="#FFFFFF"
      />
      <pointLight
        ref={tailLightRef}
        position={[0, 0.65, -2.65]}
        intensity={2.8}
        distance={5.0}
        decay={2}
        color="#E2231A"
      />

      <group ref={carWrapperRef}>
        <BMWTrack />
        <BMWModel wheelMode={wheelMode} />
      </group>
    </>
  );
}

export function BMWStoryStage() {
  const [wheelMode, setWheelMode] = useState<WheelMode>("stationary");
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
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [-3.4, 0.62, 5.9], fov: 38, near: 0.1, far: 70 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <StoryStageRig
              wheelMode={wheelMode}
              onWheelModeChange={setWheelMode}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </BMWErrorBoundary>

      {/* Subtle NIGHT vignette for editorial legibility */}
      <span className="sr-only">{wheelMode}</span>
    </div>
  );
}
