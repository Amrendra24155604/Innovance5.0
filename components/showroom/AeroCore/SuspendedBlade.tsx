"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStoryScroll } from "@/components/story/LenisProvider";
import type { AeroCoreMaterials } from "./Materials";

/**
 * Component B: Suspended Aero Blade
 * Monumental cantilevered airfoil beam suspended above and behind the BMW.
 * Layered metallic camber, electric-blue leading edge, red wingtip endplates,
 * and subtle white under-illumination.
 */
export function SuspendedBlade({ mats }: { mats: AeroCoreMaterials }) {
  const { scrollProgressRef } = useStoryScroll();
  const bladeGroupRef = useRef<THREE.Group>(null);
  const smoothScrollRef = useRef(0);

  const { mainWingGeo, flapGeo, endplateGeo } = useMemo(() => {
    // Cambered architectural airfoil cross-section extruded along X
    const chord = new THREE.Shape();
    chord.moveTo(-0.85, 0.02);
    chord.bezierCurveTo(-0.35, 0.24, 0.35, 0.2, 0.88, -0.02);
    chord.bezierCurveTo(0.3, 0.04, -0.3, 0.01, -0.85, 0.02);
    chord.closePath();

    const mainGeo = new THREE.ExtrudeGeometry(chord, {
      depth: 10.6,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    mainGeo.rotateY(Math.PI / 2);
    mainGeo.center();

    // Secondary upper architectural slat
    const slat = new THREE.Shape();
    slat.moveTo(-0.42, 0);
    slat.bezierCurveTo(-0.15, 0.12, 0.18, 0.1, 0.45, -0.02);
    slat.lineTo(-0.42, 0);
    slat.closePath();

    const fGeo = new THREE.ExtrudeGeometry(slat, {
      depth: 7.4,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    fGeo.rotateY(Math.PI / 2);
    fGeo.center();

    // Angular wingtip endplate
    const ep = new THREE.Shape();
    ep.moveTo(-1.05, -0.38);
    ep.lineTo(1.0, -0.25);
    ep.lineTo(0.8, 0.42);
    ep.lineTo(-0.85, 0.28);
    ep.closePath();

    const epGeo = new THREE.ExtrudeGeometry(ep, {
      depth: 0.06,
      bevelEnabled: false,
    });
    epGeo.rotateY(Math.PI / 2);
    epGeo.center();

    return {
      mainWingGeo: mainGeo,
      flapGeo: fGeo,
      endplateGeo: epGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      mainWingGeo.dispose();
      flapGeo.dispose();
      endplateGeo.dispose();
    };
  }, [mainWingGeo, flapGeo, endplateGeo]);

  useFrame((_, delta) => {
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      scrollProgressRef.current,
      5.5,
      Math.min(delta, 0.05)
    );
    if (bladeGroupRef.current) {
      // Extremely subtle architectural breathing coordinated with scroll
      bladeGroupRef.current.position.y =
        4.35 + (smoothScrollRef.current - 0.5) * 0.35;
      bladeGroupRef.current.rotation.x =
        -0.1 + (smoothScrollRef.current - 0.5) * 0.06;
    }
  });

  return (
    <group
      ref={bladeGroupRef}
      name="aero-core-suspended-blade"
      position={[0, 4.35, 3.15]}
      rotation={[-0.1, 0, 0]}
    >
      {/* Main cambered metallic blade */}
      <mesh geometry={mainWingGeo} material={mats.darkHull} castShadow />

      {/* Secondary upper navy alloy slat */}
      <mesh
        geometry={flapGeo}
        material={mats.navyAlloy}
        position={[0, 0.24, 0.32]}
      />

      {/* Electric-blue leading edge detail */}
      <mesh position={[0, 0.03, -0.86]} material={mats.electricInset}>
        <boxGeometry args={[9.8, 0.035, 0.035]} />
      </mesh>

      {/* Subtle white under-illumination spine */}
      <mesh position={[0, -0.05, 0.1]} material={mats.whiteLight}>
        <boxGeometry args={[6.2, 0.02, 0.06]} />
      </mesh>

      {/* Red architectural endplates */}
      <mesh
        geometry={endplateGeo}
        material={mats.redPanel}
        position={[-5.35, 0, 0]}
      />
      <mesh
        geometry={endplateGeo}
        material={mats.redPanel}
        position={[5.35, 0, 0]}
      />
    </group>
  );
}
