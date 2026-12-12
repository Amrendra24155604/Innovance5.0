"use client";

import type { AeroCoreMaterials } from "./Materials";

interface BladeSpec {
  id: string;
  pos: [number, number, number];
  height: number;
  rotY: number;
  rotZ: number;
  accent: "electric" | "red" | "white";
}

const LIGHT_BLADES: BladeSpec[] = [
  {
    id: "lb-1",
    pos: [-4.2, 2.3, 7.6],
    height: 4.6,
    rotY: 0.12,
    rotZ: 0.04,
    accent: "electric",
  },
  {
    id: "lb-2",
    pos: [-1.8, 2.8, 8.2],
    height: 5.6,
    rotY: 0.05,
    rotZ: -0.03,
    accent: "white",
  },
  {
    id: "lb-3",
    pos: [0.6, 2.1, 8.5],
    height: 4.2,
    rotY: -0.04,
    rotZ: 0.02,
    accent: "red",
  },
  {
    id: "lb-4",
    pos: [2.9, 2.65, 7.9],
    height: 5.3,
    rotY: -0.1,
    rotZ: -0.05,
    accent: "electric",
  },
  {
    id: "lb-5",
    pos: [4.8, 1.9, 7.2],
    height: 3.8,
    rotY: -0.18,
    rotZ: 0.06,
    accent: "white",
  },
];

/**
 * Component D: Vertical Light Blades
 * Tall, narrow architectural blades positioned behind the BMW to establish depth
 * without ever obstructing front, side, or 3/4 views.
 */
export function LightBlades({ mats }: { mats: AeroCoreMaterials }) {
  return (
    <group name="aero-core-light-blades">
      {LIGHT_BLADES.map((b) => {
        const edgeMat =
          b.accent === "red"
            ? mats.redPanel
            : b.accent === "white"
            ? mats.whiteLight
            : mats.electricInset;

        return (
          <group
            key={b.id}
            position={b.pos}
            rotation={[0, b.rotY, b.rotZ]}
          >
            {/* Dark metallic architectural spine */}
            <mesh material={mats.navyAlloy}>
              <boxGeometry args={[0.14, b.height, 0.42]} />
            </mesh>
            {/* Front-facing illuminated vertical edge */}
            <mesh position={[0, 0, -0.22]} material={edgeMat}>
              <boxGeometry args={[0.045, b.height * 0.92, 0.03]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
