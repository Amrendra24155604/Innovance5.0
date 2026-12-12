"use client";

/**
 * Compact transparent scroll runway connecting the end of OpeningDriftHero
 * directly to CH 02 (#identity) with zero black intermediate overlay.
 *
 * The full cinematic 3D camera transition runs inside ShowroomDriftScene via
 * `introTransitionRef` (0 -> 1) across this compressed scroll span.
 */
export function IntroTransitionRunway() {
  return (
    <div
      id="intro-transition"
      aria-hidden="true"
      className="pointer-events-none relative h-[42svh] w-full md:h-[58svh]"
    />
  );
}
