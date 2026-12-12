<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project guide

Read [`agent.md`](./agent.md) before changing the site. It covers the project's
architecture, content model in `lib/site.ts`, design system, conventions and the
verification checklist.

<!-- BEGIN: Innovance 5.0 permanent project rules -->

## Innovance 5.0 — permanent design and development rules

These rules apply to future work. Preserve existing functionality and user work,
reuse the current architecture where practical, and avoid unnecessary rewrites
and dependencies.

### Audit and safety

- Before substantial changes, inspect the routes, architecture, package scripts
  and dependencies, CSS, component structure, animations, responsiveness, and
  Git state. Read `agent.md` before changing the site.
- Verify tools and APIs from this repository. For unfamiliar Next.js APIs, read
  the relevant guide under `node_modules/next/dist/docs/` before coding.
- Identify existing components to reuse, animation conflicts, scroll/layout
  faults, visual inconsistencies and performance costs before broad changes.
- Before edits, inspect `git status`, branch, recent history and remotes. Identify
  and protect user modifications. Never delete user work, use destructive reset
  commands, overwrite a file without inspecting it, expose credentials, or
  commit/push without explicit permission. Do not install dependencies without
  need.

### Brand and typography

- Use only Night `#070C38`, Navy `#0A1550`, Royal Blue `#1E46E6`, Electric Blue
  `#0096FF`, Sky Blue `#6EBEFF`, Yellow `#FFCD00`, Red `#E2231A`, White `#FFFFFF`,
  and Ice `#EAF2FF`.
- Across the site, aim approximately for 55% blue family, 30% red, 10% yellow,
  and 5% white/ice. These are overall visual-area targets. Give red and yellow
  meaningful presence; do not make every section blue.
- Use solid colors only: no linear, radial, conic or mesh gradients, gradient
  text, borders or overlays, blended backgrounds, or gradient-based UI lighting.
  Audit CSS, Tailwind, inline styles, pseudo-elements, cards, buttons, overlays,
  loading states and navigation. Use the approved palette without unapproved
  colors and maintain strong contrast.
- Use Barlow Condensed for display/headings and Montserrat for body copy, labels
  and general UI. Keep a clear readable type hierarchy; avoid excessive scale,
  weight and letter spacing.

### BMW preservation

- Use the exact BMW implementation referenced by `/bmw-preview`; never recreate
  or replace the existing GLB/model.
- Do not alter geometry, body shape, wheels or their positioning, materials,
  textures, paint, carbon details, headlights, decals, IoT Labs/Innovance
  branding, or existing model-specific animations. Never recolor, simplify or
  remove its details.
- Camera, framing, reasonable overall placement/scale, scene layout and lighting
  may change only when they do not alter the car's established appearance.
  `/bmw-preview` remains the reference. Prefer one persistent BMW visual instance
  for scroll storytelling.

### Story layout and scrolling

- On desktop, alternate the split: left content places the BMW on the right, and
  right content places it on the left. Aim for 40–45% content, 45–50% car, with
  breathing room. Keep the car prominent and clear of copy.
- Smoothly reframe/reposition the BMW for the active chapter. Full-screen
  typography, statistics, announcements and major compositions may use the whole
  viewport; reduce or move the BMW out of their content area.
- On tablet and mobile, stack content and car intelligently rather than shrinking
  the desktop split. Preserve readability and prevent horizontal overflow.
- Keep scroll behavior predictable in both directions. Diagnose ScrollTrigger
  measurements, starts/ends, pins, refreshes, Lenis sync, sticky/overflow and
  transformed parents, nested scrollers, dynamic heights, font/asset shifts and
  component cleanup. Fix causes rather than adding arbitrary offsets/transforms.
  Avoid broken pinning, jumps, overlaps, blank space and excessive scroll locks.
- Use one coherent animation system per page. Reuse GSAP, ScrollTrigger and
  Lenis where appropriate. Keep motion purposeful and restrained; respect reduced
  motion and clean up triggers/subscriptions. Avoid constant movement, excessive
  particles, blur, bounce and spin.

### Quality and performance

- Consider desktops, laptops, tablets and phones. Review overflow, clipped text,
  overlapping cards, BMW framing/proportions and accessible navigation.
- Preserve functionality and car quality. Optimize asset loading and Three.js
  work without reducing the BMW's visual quality before investigating alternatives.
  Avoid console errors, broken routes, unnecessary renders/DOM changes and leaks.
- Follow current component/data conventions, use `lib/site.ts` for shared content,
  and avoid unnecessary dependencies. Run verification when requested by the user
  or task instructions; otherwise do not add/run tests or checks.
- For an initial audit-only request, do not change application files. When
  explicitly asked for permanent project rules in that first pass, updating this
  `AGENTS.md` is allowed.

<!-- END: Innovance 5.0 permanent project rules -->
