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

## ASTERISIS-01.7.1 — Owner visual corrections
Run #9 (47100170551, 69c7d06) completed successfully. Owner requests Dashboard icon/label spacing and removal of Notification Center border in Liquid mode. Add one shared consumer stylesheet to preview and generated catalog; use canonical spacing token, remove decorative popup outline and rim only in active Liquid (retain elevation and functional borders/focus; Solid unchanged), remove full center outer border. Add regression for actual gap, catalog/preview popup borders, full center and Solid restoration. No changes to pinned UMDS or VDMS. New CI/Pages and visual confirmation pending.

## ASTERISIS-01.7.2 — Visual Regression Fix
Run #10 (47100812495, b876986) completed with 18/19 passing; Dashboard 8px spacing assertions passed, but the new Liquid notification scenario stopped at an ambiguous selector matching both glass and notification switches. Pages deployment skipped. Scope the locator to the label containing #umdsGlass in all catalog scenarios; retain actual pointer interaction and all visual assertions. No CSS or product behavior changes. New CI/Pages and owner visual confirmation pending. No external repo writes.
