# Scroll and interaction performance acceptance

Status: proposed engineering budgets, not measured results. Applies to concept and subsequent integration. Baseline Asterisis 6053213fb5c2634b36d645a96a17936856e9df55; UMDS RC 068f9d21f3e0346ec831be66931f8998220a2e44.

## Static checkpoint
Reviewed local theme entry, shell, base, visual corrections, sections and notification preview controller, and selected pinned upstream CSS (style, liquid-motion, compact-shell, desktop-rail, tokens). Direct vendored CSS fetch returned 404; upstream pin reviewed instead, delivered preview assets not verified. Local shell controller uses hashchange rather than an observed scroll listener. Notification preview render is event-driven in the reviewed module, not an observed per-scroll render. Compact Shell removes card animation and shadow; base panel shadow token is none. Sticky/fixed chrome, floating layers, theme/layout selectors, paint area, table DOM and scroll boundaries remain profiling candidates, not proven causes. No actual browser profiling, computed-style inspection or runtime tests performed.

## Test protocol
At start of ASTERISIS-03 (before scaling page implementation), profile current foundation preview and representative synthetic long page and Data Grid. Compare identical content and viewport in Solid and Liquid, Light and Dark, desktop and mobile, collapsed/expanded rail, applicable local scrolling and open/closed overlays. Include 100 and 1000 synthetic rows where representative, without changing server pagination contract. Record exact commit, browser/version, device/OS, refresh rate, GPU acceleration, viewport, fixture size, actual computed appearance and capture settings. Warm up, then record three comparable 10-second scroll traces in each direction; test normal hardware and a documented constrained device profile. Use browser Performance trace, frame intervals, main-thread long tasks, layout/paint/compositing, memory and React Profiler where React is in use. Verify no active backdrop blur on Solid surfaces; do not infer absence from toggle alone.

## Proposed acceptance budgets (reference 60 Hz device)
- Solid: target p95 frame interval <= 20 ms, missed-frame ratio <= 5%, no scroll-attributable main-thread tasks over 50 ms during the steady-state trace.
- Liquid: target same budgets; additionally no more than 5 percentage points increase in missed-frame ratio over matched Solid trace. Document any failure and investigate; do not silently reduce canonical effects.
- Report median/p95 frame intervals and missed frames with measurement definition (missed refresh opportunities / total expected opportunities). At other refresh rates normalize to actual refresh interval; thresholds require confirmation against reference hardware.
- No recurrent visible hitching, scroll-position jumps, lost focus, inaccessible table content or broken keyboard navigation. Verify reduced-motion behavior.
- These targets are proposed, not universal hardware guarantees or current PASS claims.

## Remediation and gates
Identify measured bottleneck first; avoid scroll-driven state updates, forced synchronous layout, blanket will-change and unnecessary layer promotion. Keep canonical tokens and behavior, local Data Grid scrolling and host pagination. Consider windowing only after measurement and parity/accessibility review. Any upstream correction requires separate approval; do not modify UMDS or VDMS in this stage. Stop expansion if reference Solid baseline fails and investigate. Repeat on each representative concept family before concept acceptance, and repeat with actual integrated build in ASTERISIS-06. Record trace evidence and before/after comparison. No performance claim until measured.

## Owner decision S05
The owner approved the quality and performance criteria at ASTERISIS-02.8. The proposed engineering budgets are adopted as acceptance targets subject to reference-device calibration; they are not measured results. S04 remains required for full parity/integration claims, not for opening visual concept work in 03. Perform the baseline at the start of authorized 03 before broad implementation; repeat at concept and integrated acceptance.
