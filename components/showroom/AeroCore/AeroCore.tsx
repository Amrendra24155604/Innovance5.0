"use client";

import { useAeroCoreMaterials } from "./Materials";
import { FloatingBase } from "./FloatingBase";
import { AerodynamicPylons } from "./AerodynamicPylons";
import { SuspendedBlade } from "./SuspendedBlade";
import { LightBlades } from "./LightBlades";
import { StructuralDetails } from "./StructuralDetails";

/**
 * AERO CORE — Futuristic Motorsport Architecture
 * Replaces the circular ring/platform with an asymmetric aerodynamic exhibition installation
 * designed around the exact BMW M Hybrid V8 bounding box and camera orbit envelope.
 */
export function AeroCore() {
  const mats = useAeroCoreMaterials();

  return (
    <group name="innovance-aero-core">
      {/* Deep NIGHT exhibition floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.14, 0]}
        receiveShadow
        material={mats.darkHull}
      >
        <planeGeometry args={[90, 90]} />
      </mesh>

      <FloatingBase mats={mats} />
      <StructuralDetails mats={mats} />
      <AerodynamicPylons mats={mats} />
      <SuspendedBlade mats={mats} />
      <LightBlades mats={mats} />
    </group>
  );
}
