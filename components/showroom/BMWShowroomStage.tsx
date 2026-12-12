"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useStoryScroll } from "@/components/story/LenisProvider";

const ShowroomDriftScene = dynamic(() => import("./ShowroomDriftScene"), {
  ssr: false,
});

/**
 * Persistent full-website 3D motorsport stage reusing the exact OpeningDriftScene
 * architecture (ClonedBMWVehicle, DoorBrandDecals, FrontCarbonShields, CarUnderglow,
 * WheelDriftSmoke, WindAirStreaks, 3-tile infinite RaceCircuit treadmill, MorningSky,
 * floodlight sweep bands, rims, and ACESFilmic lighting).
 */
export function BMWShowroomStage() {
  const {
    scrollProgressRef,
    introProgressRef,
    introTransitionRef,
    setIntroSceneReady,
  } = useStoryScroll();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070C20]"
    >
      <ShowroomDriftScene
        progressRef={scrollProgressRef}
        introProgressRef={introProgressRef}
        introTransitionRef={introTransitionRef}
        active
        reducedMotion={reducedMotion}
        onReady={() => setIntroSceneReady(true)}
      />
    </div>
  );
}
