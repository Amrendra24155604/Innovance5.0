"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { AeroCoreMaterials } from "./Materials";

const FASTENER_POSITIONS: [number, number, number][] = [
  [-1.65, -0.012, -3.2],
  [1.45, -0.012, -3.35],
  [-1.8, -0.012, -1.2],
  [1.82, -0.012, -1.2],
  [-1.82, -0.012, 1.2],
  [1.78, -0.012, 1.2],
  [-1.35, -0.012, 3.25],
  [1.65, -0.012, 3.1],
];

/**
 * Component E: Precision Engineering Details
 * Instanced brushed-steel fasteners, mechanical base-plate struts,
 * and yellow engineering datum blocks visible at website camera distance.
 */
export function StructuralDetails({ mats }: { mats: AeroCoreMaterials }) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const fastenerGeo = useMemo(
    () => new THREE.CylinderGeometry(0.042, 0.042, 0.024, 12),
    []
  );

  useEffect(() => {
    return () => fastenerGeo.dispose();
  }, [fastenerGeo]);

  useLayoutEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    FASTENER_POSITIONS.forEach((pos, i) => {
      dummy.position.set(pos[0], pos[1], pos[2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group name="aero-core-structural-details">
      {/* Instanced Brushed-Steel Perimeter Fasteners */}
      <instancedMesh
        ref={instancedRef}
        args={[fastenerGeo, mats.brushedSteel, FASTENER_POSITIONS.length]}
      />

      {/* Mechanical Tension Struts Under Base Corners */}
      {[
        [-2.05, -0.06, -2.2],
        [2.05, -0.06, -2.2],
        [-2.05, -0.06, 2.2],
        [2.05, -0.06, 2.2],
      ].map((pos, idx) => (
        <mesh
          key={idx}
          position={[pos[0], pos[1], pos[2]]}
          rotation={[0, 0, idx % 2 === 0 ? 0.35 : -0.35]}
          material={mats.brushedSteel}
        >
          <cylinderGeometry args={[0.028, 0.028, 0.14, 10]} />
        </mesh>
      ))}

      {/* Yellow Engineering Datum Markers */}
      <mesh position={[-1.72, -0.012, -2.65]} material={mats.yellowMarker}>
        <boxGeometry args={[0.24, 0.018, 0.06]} />
      </mesh>
      <mesh position={[1.76, -0.012, 2.65]} material={mats.yellowMarker}>
        <boxGeometry args={[0.24, 0.018, 0.06]} />
      </mesh>
    </group>
  );
}
