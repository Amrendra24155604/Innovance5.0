"use client";

import { useLayoutEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { BMWCar } from "@/components/motorsport/3d/3d-car-gltfjsx/generated/Car";
import { CarWheels } from "@/components/motorsport/3d/3d-car-gltfjsx/components/CarWheels";
import { CarLights } from "@/components/motorsport/3d/3d-car-gltfjsx/components/CarLights";
import CarUnderglow from "@/components/motorsport/3d/3d-car-gltfjsx/components/CarUnderglow";
import CarSmoke from "@/components/motorsport/3d/3d-car-gltfjsx/components/CarSmoke";
import { TyreTrails } from "@/components/motorsport/3d/3d-car-gltfjsx/components/TyreTrails";
import LightSweep from "@/components/motorsport/3d/3d-car-gltfjsx/components/LightSweep";

/**
 * Wraps the exact /bmw-preview car implementation:
 * BMWCar (with IOT LABS & INNOVANCE decals), CarWheels, CarLights,
 * CarUnderglow, CarSmoke, TyreTrails, and LightSweep.
 * Levels the car + wheels to y = 0.000 without altering geometry, materials, or textures.
 */
export function BMWPreviewCar() {
  const alignRef = useRef<THREE.Group>(null);
  const carMeasureRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const group = alignRef.current;
    const measure = carMeasureRef.current;
    if (!group || !measure) return;

    group.position.y = 0;
    group.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(measure);
    if (Number.isFinite(box.min.y)) {
      group.position.y = -box.min.y;
      group.updateMatrixWorld(true);
    }

    measure.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, []);

  return (
    <group ref={alignRef} name="innovance-bmw-preview-car">
      <group ref={carMeasureRef}>
        <BMWCar />
        <CarWheels />
        <CarLights />
      </group>
      <CarUnderglow />
      <CarSmoke />
      <TyreTrails />
      <LightSweep />
    </group>
  );
}

// Start fetching and caching the single shared BMW GLB immediately on module load
useGLTF.preload("/models/scene.glb");
