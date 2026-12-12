"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface AeroCoreMaterials {
  darkHull: THREE.MeshStandardMaterial;
  navyAlloy: THREE.MeshStandardMaterial;
  carbonRib: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshStandardMaterial;
  royalAccent: THREE.MeshStandardMaterial;
  electricInset: THREE.MeshStandardMaterial;
  redPanel: THREE.MeshStandardMaterial;
  yellowMarker: THREE.MeshStandardMaterial;
  whiteLight: THREE.MeshStandardMaterial;
}

/**
 * Approved Innovance 5.0 metallic & restrained emissive materials for Aero Core.
 * Automatically disposes all GPU materials on unmount.
 */
export function useAeroCoreMaterials(): AeroCoreMaterials {
  const mats = useMemo<AeroCoreMaterials>(() => {
    return {
      darkHull: new THREE.MeshStandardMaterial({
        color: "#070C38",
        metalness: 0.86,
        roughness: 0.28,
      }),
      navyAlloy: new THREE.MeshStandardMaterial({
        color: "#0A1550",
        metalness: 0.78,
        roughness: 0.32,
      }),
      carbonRib: new THREE.MeshStandardMaterial({
        color: "#070C38",
        metalness: 0.48,
        roughness: 0.56,
      }),
      brushedSteel: new THREE.MeshStandardMaterial({
        color: "#EAF2FF",
        metalness: 0.92,
        roughness: 0.22,
      }),
      royalAccent: new THREE.MeshStandardMaterial({
        color: "#1E46E6",
        metalness: 0.58,
        roughness: 0.34,
      }),
      electricInset: new THREE.MeshStandardMaterial({
        color: "#0096FF",
        emissive: "#0096FF",
        emissiveIntensity: 0.85,
        roughness: 0.25,
        metalness: 0.2,
      }),
      redPanel: new THREE.MeshStandardMaterial({
        color: "#E2231A",
        emissive: "#E2231A",
        emissiveIntensity: 0.22,
        metalness: 0.45,
        roughness: 0.34,
      }),
      yellowMarker: new THREE.MeshStandardMaterial({
        color: "#FFCD00",
        emissive: "#FFCD00",
        emissiveIntensity: 0.4,
        metalness: 0.3,
        roughness: 0.32,
      }),
      whiteLight: new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        emissive: "#FFFFFF",
        emissiveIntensity: 1.05,
        roughness: 0.2,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  return mats;
}
