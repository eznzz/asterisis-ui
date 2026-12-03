# CURRENT — 2026-12-03

## ASTERISIS-01.4 — Global Shell Conformity
Canonical pinned UMDS Compact Shell markup, CSS and controller replace the initial structural shell. Product navigation, synthetic profile, Light/Dark/Auto, Solid/Liquid, wallpaper and typography preferences, local Inter/Font Awesome and text footer integrated. Explicit semantic regions preserve Dec 3 spacing. No demo notification backend, private VDMS source or real data. Expanded Pages asset staging and browser checks. New revision CI/deployment and manual visual acceptance pending; not certified.

Previous Pages deployment run 47091949394 initially failed 404, then rerun deploy succeeded; user confirmed page visible but appearance unsatisfactory. Previous foundation 13/13 passed at 1231faa. UMDS remains pinned 068f9d21f3e0346ec831be66931f8998220a2e44 (RC). No external repo changes. Next: verify exact new CI/Pages revision, inspect screenshots and obtain owner visual acceptance before ASTERISIS-02.

## ASTERISIS-01.4.1 — Appearance Validation Fix
Run #5 (47094252058, c1d2854): 13/14 passed; appearance scenario timed out because the canonical .umds-track intercepted pointer events targeting #umdsGlass. Pages deployment correctly skipped. Test now clicks the visible track, asserts checked and appearance states, exercises Space on the focused native switch in both directions, and verifies Liquid persistence after reload. Wallpaper and typography assertions retained. No forced clicks or product/UMDS CSS changes. New CI and Pages verification pending; visual acceptance remains open. No writes outside asterisis-ui.

## ASTERISIS-01.5 — Liquid content surface correction
Run #6 (47096978087, c978f18) completed successfully. Owner accepts Sidebar/Content/Footer placement; appearance now closer, but Liquid content substrate missing. Root cause: canonical composition.js was not loaded; it inserts .umds-liquid-sheet and owns capability detection. Load original pinned script and stage it in Pages; remove duplicate product capability listener. Add regression for sheet presence, hidden Solid state, painted full-size Liquid surface and persistence. Preserve accepted geometry. New CI/Pages and owner visual confirmation pending. No VDMS or UMDS writes.

## ASTERISIS-01.6 — Global Notification Center
Previous Liquid fix CI/Pages run #7 (47098146228) success; owner reports appearance close to reference, requests missing Notification Center. Added canonical desktop/mobile triggers, popup and full center using pinned interaction.js, product-only synthetic event host, independent attention/seen/acknowledgement, module badges, source rows, filters and mark all. Added two browser scenarios and stage canonical JS in Pages. No backend, real data or external repository writes. New CI/deployment and visual review pending; ASTERISIS-02 remains gated on acceptance.

## ASTERISIS-01.7 — Component Registry & Showcase
Run #8 (47098794684, 24abd68) completed successfully; owner reports visual shell including Notification Center matches. Owner approval recorded for global shell visual scope, not catalog or full accessibility. Added generated canonical technical catalog with 33 sections, shared appearance preferences, footer link, machine-readable registry, build and Pages staging, two additional browser scenarios. No duplicate component implementation; catalog demo controllers are not production runtime. Detailed per-component API mapping remains for audit/redesign. New CI/Pages and catalog visual acceptance pending. No external repo writes. Next: verify CI and deployed catalog, then ASTERISIS-02.

## ASTERISIS-01.8 — Notification Center Consolidated

**Current logical version:** ASTERISIS-01.8. Accepted automated baseline: `5d14881e4cdc745570631a014afeef6f9d9fedd9` (CI #15, 27/27 passed in 16.0s; Pages deployment succeeded). Owner confirms tests passed; final device visual acceptance remains separate.

Consolidates the Notification Center feature introduced in ASTERISIS-01.6 and its subsequent corrective iterations (formerly 01.7.1–01.7.6) into a single version, including Liquid outline removal, CSS cascade and test locator fixes, mobile source-event action sizing, active/expanded press feedback and reduced-motion handling. Dashboard icon spacing belongs to ASTERISIS-01.7 (catalog), although it shipped in the same historical commit as the first Notification correction. No feature code, upstream pin, test or Git history changes in this consolidation. Historical work labels are retained for traceability only, not independent releases.

See [version history](docs/VERSION_HISTORY.md) for mapping and CI evidence. ASTERISIS-02 remains gated on owner visual acceptance.

## ASTERISIS-02 — VDMS Interface Audit / 02.1
Owner explicitly approved progression following separate manifest delivery. Read-only review of current VDMS source tree and application entry points identifies three React families, two build-selected company modes, shared UI and two additional HTML/JS surfaces with reachability unverified. Public aggregate scope and audit method recorded in docs/INTERFACE_AUDIT.md; exact private inventory remains outside public repo. No feature/UI code changes, no runtime inspection or production actions. Next 02.2: verify active/conditional/deferred/legacy surfaces and build private field/state/permission/component inventory before parity mapping. Foundation 27/27 evidence remains valid for its tested revision; manual device/accessibility limitations remain. No external repo writes.

## ASTERISIS-02.2 — Platform interface audit
Read-only source audit of central administration completed at initial register level. Private owner-delivered Markdown register covers 26 audit units, 11 conditional navigation sections plus authentication/invitation entry, field constraints, states, representative classes/IDs, permission gates, client API dependencies and preliminary UMDS mapping. Existing EN/RU/EL retained as parity requirement. Not runtime evidence; full server contract/dynamic selector and deployed feature-flag validation pending. Public documentation records aggregates only. No UI code or external repo writes. Next: ASTERISIS-02.3 Operator inventory, followed by Application and shared/legacy scope verification.
