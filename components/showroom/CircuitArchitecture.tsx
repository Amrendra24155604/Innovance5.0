"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

function createGantryBannerTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 160;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#070C38";
  ctx.fillRect(0, 0, w, h);

  // Clean motorsport red & yellow left/right accent bars (solid colours, no gradients)
  ctx.fillStyle = "#E2231A";
  ctx.fillRect(0, 0, 28, h);
  ctx.fillRect(w - 28, 0, 28, h);
  ctx.fillStyle = "#FFCD00";
  ctx.fillRect(28, 0, 10, h);
  ctx.fillRect(w - 38, 0, 10, h);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "italic 900 72px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("INNOVANCE 5.0  ·  IOT LAB KIIT", w / 2, h / 2 + 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSeatingTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#484d54";
  ctx.fillRect(0, 0, w, h);

  const rows = 10;
  const rowH = h / rows;
  const rowColors = ["#1c2f5c", "#1e3c78", "#24334d", "#b52520", "#1c2f5c"];

  for (let r = 0; r < rows; r++) {
    ctx.fillStyle = "#34383e";
    ctx.fillRect(0, r * rowH, w, 4);
    ctx.fillStyle = rowColors[r % rowColors.length];
    ctx.fillRect(0, r * rowH + 5, w, rowH - 8);
  }

  // Vertical concrete stair aisles
  ctx.fillStyle = "#62676f";
  [96, 256, 416].forEach((ax) => {
    ctx.fillRect(ax - 12, 0, 24, h);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Architectural Start/Finish Timing Gantry spanning across the circuit at z = 7.6.
 */
function StartGantry({ bannerTex }: { bannerTex: THREE.CanvasTexture }) {
  return (
    <group name="circuit-start-gantry" position={[0, 0, 7.6]}>
      {/* Left & Right concrete footings + dark-steel vertical piers */}
      {[-9.1, 9.1].map((px) => (
        <group key={px} position={[px, 0, 0]}>
          <mesh position={[0, 0.25, 0]} receiveShadow>
            <boxGeometry args={[0.9, 0.5, 1.1]} />
            <meshStandardMaterial color="#4a4e54" roughness={0.92} metalness={0.04} />
          </mesh>
          <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 6.2, 0.56]} />
            <meshStandardMaterial color="#2a2f36" metalness={0.72} roughness={0.42} />
          </mesh>
        </group>
      ))}

      {/* Main horizontal steel bridge deck */}
      <mesh position={[0, 6.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[18.8, 1.05, 0.72]} />
        <meshStandardMaterial color="#23272e" metalness={0.72} roughness={0.45} />
      </mesh>

      {/* Branded timing gantry faces (front & rear) */}
      <mesh position={[0, 6.1, -0.38]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[15.8, 0.88]} />
        <meshStandardMaterial map={bannerTex} roughness={0.62} metalness={0.08} />
      </mesh>
      <mesh position={[0, 6.1, 0.38]}>
        <planeGeometry args={[15.8, 0.88]} />
        <meshStandardMaterial map={bannerTex} roughness={0.62} metalness={0.08} />
      </mesh>

      {/* 5-pod FIA starting light bar suspended beneath the gantry */}
      {[-3.2, -1.6, 0, 1.6, 3.2].map((lx) => (
        <group key={lx} position={[lx, 5.25, -0.22]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.62, 0.28]} />
            <meshStandardMaterial color="#181b20" metalness={0.65} roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.1, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.04, 12]} />
            <meshStandardMaterial color="#8f1c18" roughness={0.35} metalness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Covered international-circuit grandstand positioned along the right embankment.
 */
function CircuitGrandstand({ seatingTex }: { seatingTex: THREE.CanvasTexture }) {
  return (
    <group
      name="circuit-grandstand"
      position={[20.2, 0.15, -10.5]}
      rotation={[0, -0.08, 0]}
    >
      {/* Concrete base plinth */}
      <mesh position={[0, 0.45, 0]} receiveShadow castShadow>
        <boxGeometry args={[8.5, 0.9, 26]} />
        <meshStandardMaterial color="#4e5258" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Sloped seating bowl */}
      <mesh position={[-0.2, 3.05, 0]} rotation={[0, 0, 0.42]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 0.55, 25.2]} />
        <meshStandardMaterial map={seatingTex} roughness={0.86} metalness={0.04} />
      </mesh>

      {/* Rear windbreak wall */}
      <mesh position={[3.8, 3.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 5.6, 25.8]} />
        <meshStandardMaterial color="#343940" roughness={0.78} metalness={0.28} />
      </mesh>

      {/* Structural roof columns */}
      {[-11.5, -5.8, 0, 5.8, 11.5].map((cz) => (
        <mesh key={cz} position={[3.2, 5.8, cz]} castShadow>
          <boxGeometry args={[0.38, 4.8, 0.38]} />
          <meshStandardMaterial color="#252930" metalness={0.76} roughness={0.38} />
        </mesh>
      ))}

      {/* Cantilevered architectural canopy roof */}
      <mesh position={[0.2, 8.2, 0]} rotation={[0, 0, -0.08]} castShadow receiveShadow>
        <boxGeometry args={[9.8, 0.32, 26.8]} />
        <meshStandardMaterial color="#cfd5dc" roughness={0.55} metalness={0.32} />
      </mesh>

      {/* Subtle brand fascia strip along canopy edge */}
      <mesh position={[-4.65, 8.58, 0]}>
        <boxGeometry args={[0.12, 0.22, 26.8]} />
        <meshStandardMaterial color="#0A1550" roughness={0.6} metalness={0.15} />
      </mesh>
      <mesh position={[-4.68, 8.4, 0]}>
        <boxGeometry args={[0.12, 0.08, 26.8]} />
        <meshStandardMaterial color="#E2231A" roughness={0.5} />
      </mesh>
    </group>
  );
}

/**
 * Minimalist Pit Building / Paddock Garage Block tucked behind the left service road.
 */
function PitBuilding() {
  return (
    <group
      name="circuit-pit-building"
      position={[-18.8, -0.02, 2.0]}
      rotation={[0, 0.02, 0]}
    >
      {/* Ground-level concrete garage structure */}
      <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[8.2, 4.2, 28]} />
        <meshStandardMaterial color="#3c4148" roughness={0.82} metalness={0.18} />
      </mesh>

      {/* Five recessed dark garage bays facing the track */}
      {[-10.4, -5.2, 0, 5.2, 10.4].map((bz) => (
        <mesh key={bz} position={[4.12, 1.55, bz]}>
          <boxGeometry args={[0.08, 3.0, 3.8]} />
          <meshStandardMaterial color="#14171c" roughness={0.5} metalness={0.45} />
        </mesh>
      ))}

      {/* Upper hospitality / race-control floor with dark tinted glass */}
      <mesh position={[-0.2, 5.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[7.4, 2.8, 27.2]} />
        <meshStandardMaterial color="#2a2f36" roughness={0.65} metalness={0.35} />
      </mesh>
      <mesh position={[3.52, 5.6, 0]}>
        <boxGeometry args={[0.06, 1.65, 25.4]} />
        <meshStandardMaterial color="#101a28" roughness={0.18} metalness={0.82} />
      </mesh>

      {/* Cantilevered roof deck & motorsport red fascia trim */}
      <mesh position={[0.4, 7.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.2, 0.28, 28.8]} />
        <meshStandardMaterial color="#d2d7dd" roughness={0.58} metalness={0.3} />
      </mesh>
      <mesh position={[5.0, 7.05, 0]}>
        <boxGeometry args={[0.1, 0.14, 28.8]} />
        <meshStandardMaterial color="#E2231A" roughness={0.5} />
      </mesh>
    </group>
  );
}

/**
 * International motorsport venue architecture (start gantry, grandstand, pit building).
 */
export function CircuitArchitecture() {
  const { bannerTex, seatingTex } = useMemo(
    () => ({
      bannerTex: createGantryBannerTexture(),
      seatingTex: createSeatingTexture(),
    }),
    []
  );

  useEffect(() => {
    return () => {
      bannerTex.dispose();
      seatingTex.dispose();
    };
  }, [bannerTex, seatingTex]);

  return (
    <group name="innovance-circuit-architecture">
      <StartGantry bannerTex={bannerTex} />
      <CircuitGrandstand seatingTex={seatingTex} />
      <PitBuilding />
    </group>
  );
}
