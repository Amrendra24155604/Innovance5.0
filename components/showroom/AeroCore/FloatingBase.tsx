"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { AeroCoreMaterials } from "./Materials";

/**
 * Component C: Asymmetric Floating Base
 * Angular segmented plates and stepped structural sub-frames strictly below y = 0.000.
 * Never circular, never intersects tyres or bodywork.
 */
export function FloatingBase({ mats }: { mats: AeroCoreMaterials }) {
  const { upperDeckGeo, lowerDeckGeo, sideWingGeo } = useMemo(() => {
    // Asymmetric chamfered upper deck
    const upper = new THREE.Shape();
    upper.moveTo(-1.75, -3.45);
    upper.lineTo(1.55, -3.65);
    upper.lineTo(2.05, -2.6);
    upper.lineTo(1.85, 3.35);
    upper.lineTo(-1.45, 3.55);
    upper.lineTo(-2.0, 2.4);
    upper.closePath();

    const upperGeo = new THREE.ExtrudeGeometry(upper, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.018,
      bevelSegments: 2,
    });
    upperGeo.rotateX(Math.PI / 2);

    // Offset stepped lower sub-frame
    const lower = new THREE.Shape();
    lower.moveTo(-2.35, -3.1);
    lower.lineTo(2.2, -3.35);
    lower.lineTo(2.55, 2.9);
    lower.lineTo(-2.15, 3.2);
    lower.closePath();

    const lowerGeo = new THREE.ExtrudeGeometry(lower, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    lowerGeo.rotateX(Math.PI / 2);

    // Side cantilevered aero skirt plate
    const wing = new THREE.Shape();
    wing.moveTo(0, -2.4);
    wing.lineTo(0.75, -1.9);
    wing.lineTo(0.75, 2.1);
    wing.lineTo(0, 2.5);
    wing.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wing, {
      depth: 0.035,
      bevelEnabled: false,
    });
    wingGeo.rotateX(Math.PI / 2);

    return {
      upperDeckGeo: upperGeo,
      lowerDeckGeo: lowerGeo,
      sideWingGeo: wingGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      upperDeckGeo.dispose();
      lowerDeckGeo.dispose();
      sideWingGeo.dispose();
    };
  }, [upperDeckGeo, lowerDeckGeo, sideWingGeo]);

  return (
    <group name="aero-core-floating-base">
      {/* Main dark metallic upper deck recessed cleanly below tyre plane y = 0 */}
      <mesh
        geometry={upperDeckGeo}
        material={mats.carbonRib}
        position={[0, -0.015, 0]}
        receiveShadow
      />

      {/* Stepped offset navy alloy sub-frame */}
      <mesh
        geometry={lowerDeckGeo}
        material={mats.navyAlloy}
        position={[0.12, -0.095, 0.08]}
        receiveShadow
      />

      {/* Asymmetric cantilevered side plates */}
      <mesh
        geometry={sideWingGeo}
        material={mats.darkHull}
        position={[1.95, -0.055, 0.1]}
        receiveShadow
      />
      <mesh
        geometry={sideWingGeo}
        material={mats.darkHull}
        position={[-1.95, -0.055, -0.1]}
        rotation={[0, Math.PI, 0]}
        receiveShadow
      />

      {/* Linear Electric-Blue & Red recessed edge channels */}
      <mesh position={[-1.98, -0.02, 0.05]} material={mats.redPanel}>
        <boxGeometry args={[0.045, 0.025, 5.2]} />
      </mesh>
      <mesh position={[2.02, -0.02, -0.05]} material={mats.electricInset}>
        <boxGeometry args={[0.045, 0.025, 5.2]} />
      </mesh>

      {/* Subtle White datum thresholds */}
      <mesh position={[-0.1, -0.018, -3.56]} material={mats.whiteLight}>
        <boxGeometry args={[2.6, 0.018, 0.03]} />
      </mesh>
      <mesh position={[0.15, -0.018, 3.46]} material={mats.royalAccent}>
        <boxGeometry args={[2.8, 0.022, 0.04]} />
      </mesh>
    </group>
  );
}
