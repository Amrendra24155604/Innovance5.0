"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { AeroCoreMaterials } from "./Materials";

/**
 * Component A: Twin Aerodynamic Pylons
 * Two asymmetric sculpted pylons framing the rear-flank envelope of the BMW:
 * - Port Pylon: taller, near-vertical aerodynamic fin with red intake strake.
 * - Starboard Pylon: aggressively angled inward with layered royal/electric spars.
 */
export function AerodynamicPylons({ mats }: { mats: AeroCoreMaterials }) {
  const { portPylonGeo, starboardPylonGeo, intakeFinGeo } = useMemo(() => {
    // Tall vertical-swept port pylon silhouette
    const portShape = new THREE.Shape();
    portShape.moveTo(0, 0);
    portShape.lineTo(1.75, 0);
    portShape.bezierCurveTo(1.55, 2.2, 1.15, 4.4, 0.72, 6.1);
    portShape.lineTo(0.18, 5.85);
    portShape.bezierCurveTo(0.05, 3.8, -0.05, 1.8, 0, 0);
    portShape.closePath();

    const portGeo = new THREE.ExtrudeGeometry(portShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 2,
    });
    portGeo.center();

    // Aggressively canted starboard pylon silhouette
    const starShape = new THREE.Shape();
    starShape.moveTo(0, 0);
    starShape.lineTo(1.9, 0);
    starShape.bezierCurveTo(1.3, 1.6, 0.65, 3.4, 0.05, 5.15);
    starShape.lineTo(-0.55, 4.9);
    starShape.bezierCurveTo(-0.2, 3.1, 0.05, 1.5, 0, 0);
    starShape.closePath();

    const starGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.38,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    starGeo.center();

    // Secondary aero strake fin
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(0.55, 0);
    finShape.lineTo(0.32, 3.8);
    finShape.lineTo(0.06, 3.7);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    finGeo.center();

    return {
      portPylonGeo: portGeo,
      starboardPylonGeo: starGeo,
      intakeFinGeo: finGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      portPylonGeo.dispose();
      starboardPylonGeo.dispose();
      intakeFinGeo.dispose();
    };
  }, [portPylonGeo, starboardPylonGeo, intakeFinGeo]);

  return (
    <group name="aero-core-pylons">
      {/* Port Pylon (Tall, near-vertical, behind left rear) */}
      <group position={[-5.4, 3.0, 5.5]} rotation={[0, 0.38, 0.04]}>
        <mesh
          geometry={portPylonGeo}
          material={mats.navyAlloy}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={intakeFinGeo}
          material={mats.darkHull}
          position={[0.52, -0.5, 0.22]}
          castShadow
        />
        {/* Red aerodynamic intake accent */}
        <mesh position={[-0.45, 0.25, 0.23]} material={mats.redPanel}>
          <boxGeometry args={[0.08, 3.6, 0.06]} />
        </mesh>
        {/* Electric-blue trailing edge strip */}
        <mesh position={[0.52, 0.6, -0.23]} material={mats.electricInset}>
          <boxGeometry args={[0.04, 3.9, 0.04]} />
        </mesh>
      </group>

      {/* Starboard Pylon (Aggressively angled inward, behind right rear) */}
      <group position={[5.6, 2.55, 4.7]} rotation={[0, -0.45, 0.16]}>
        <mesh
          geometry={starboardPylonGeo}
          material={mats.darkHull}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={intakeFinGeo}
          material={mats.royalAccent}
          position={[-0.48, -0.3, 0.2]}
        />
        {/* Yellow engineering datum block */}
        <mesh position={[0.15, -1.65, 0.22]} material={mats.yellowMarker}>
          <boxGeometry args={[0.48, 0.12, 0.06]} />
        </mesh>
        {/* Electric-blue leading spar */}
        <mesh position={[-0.58, 0.3, 0.21]} material={mats.electricInset}>
          <boxGeometry args={[0.05, 3.4, 0.05]} />
        </mesh>
      </group>
    </group>
  );
}
