# Version history

Asterisis uses project milestone versions (ASTERISIS-01.x), not SemVer releases. Iterative corrective commits and CI attempts are implementation history within a logical version, not new versions. Never rewrite published Git history to consolidate a milestone.

## ASTERISIS-01.8 — Notification Center Consolidated

- Baseline: [5d14881](https://github.com/eznzz/asterisis-ui/commit/5d14881e4cdc745570631a014afeef6f9d9fedd9).
- [CI #15](https://github.com/eznzz/asterisis-ui/actions/runs/47104704280): 27/27 passed (16.0 s); Pages deployment succeeded.
- [Evidence](https://github.com/eznzz/asterisis-ui/actions/runs/47104704280/artifacts/15716418477).
- Scope: original Notification Center integration (01.6), desktop/mobile/catalog, synthetic source events, independent seen/acknowledgement, Liquid border/rim removal, mobile action sizing, press feedback, reduced motion and regression tests.
- Separate catalog change: Dashboard icon spacing (01.7) was delivered alongside the first Notification correction; it is not a separate Notification version.
- No release tag or GitHub Release created; this is a documented milestone consolidation. Device visual acceptance remains open.

| Historical work label | Commit | CI | Result |
|---|---|---|---|
| 01.6 | 24abd68 | #8 | 16/16 |
| 01.7 (catalog) | 69c7d06 | #9 | 18/18 |
| 01.7.1 | b876986 | #10 | 18/19 |
| 01.7.2 | 5d845d4 | #11 | 19/19 |
| 01.7.3 | fd24a7e | #12 | 19/21 |
| 01.7.4 | dcafb44 | #13 | 23/25 |
| 01.7.5 | 64c5e3e | #14 | 25/25 |
| 01.7.6 | 5d14881 | #15 | 27/27 |

All original commit IDs and CI records remain unchanged.

## Historical corrective notes (archived verbatim)

## ASTERISIS-01.7.1 — Owner visual corrections
Run #9 (47100170551, 69c7d06) completed successfully. Owner requests Dashboard icon/label spacing and removal of Notification Center border in Liquid mode. Add one shared consumer stylesheet to preview and generated catalog; use canonical spacing token, remove decorative popup outline and rim only in active Liquid (retain elevation and functional borders/focus; Solid unchanged), remove full center outer border. Add regression for actual gap, catalog/preview popup borders, full center and Solid restoration. No changes to pinned UMDS or VDMS. New CI/Pages and visual confirmation pending.

## ASTERISIS-01.7.2 — Visual Regression Fix
Run #10 (47100812495, b876986) completed with 18/19 passing; Dashboard 8px spacing assertions passed, but the new Liquid notification scenario stopped at an ambiguous selector matching both glass and notification switches. Pages deployment skipped. Scope the locator to the label containing #umdsGlass in all catalog scenarios; retain actual pointer interaction and all visual assertions. No CSS or product behavior changes. New CI/Pages and owner visual confirmation pending. No external repo writes.

## ASTERISIS-01.7.3 — Notification Liquid outline refinement
Run #11 (47101679662, 5d845d4) completed successfully; owner confirms Dashboard spacing fixed but notification outline persists. Earlier checks covered popup border width only, not trigger border or inset shadows. Extend scoped Liquid overrides to desktop/mobile/catalog notification triggers, nested actions and catalog notification specimen wrapper; preserve focus outlines, Solid fallback and popup elevation. Add Light/Dark computed-style tests for transparent/zero borders and absence of inset shadows across desktop/mobile/catalog. New CI and owner confirmation pending; no upstream or VDMS writes.

## ASTERISIS-01.7.4 — Mobile event action sizing
Owner mobile screenshot shows Подтвердить breaking inside the word in source event grids. Give the action column intrinsic width and nowrap; keep event title flexible, retain native button, touch height and acknowledgement behavior. Scope styling to product source event grids, not canonical catalog or other controls. Add four mobile widths (320/375/390/430) with actual single-line text geometry, containment and acknowledgement assertions. Previous outline CI #12 was in progress at inspection; new CI/Pages and physical-device verification pending. No writes outside asterisis-ui.

## ASTERISIS-01.7.5 — Liquid CSS specificity fix
Run #12 (47102692543) 19/21; run #13 (47102949167, dcafb44) 23/25. All four mobile source-action widths passed; both Light/Dark outline tests failed on the desktop bell's computed inset shadow. Pages correctly skipped. Replace overlapping notification overrides with scoped material rules: neutralize rim tokens locally, explicitly prioritize decorative border/shadow declarations over upstream :is() specificity and ID rules, retain popup elevation, focus outlines, Solid behavior and functional borders. Keep all 25 scenarios; extend checks to catalog wrapper and mobile action menu. New push triggers full CI. Actual new results and device visual acceptance pending. No upstream or VDMS writes.

## ASTERISIS-01.7.6 — Notification press feedback
CI #14 (47104020867, 64c5e3e) passed 25/25 in 12.7s and Pages deployment succeeded. Owner requests missing press feedback on Notification Center. Restore visible active/expanded surface tint and canonical scale(.97) in Liquid, with motion token transition and reduced-motion fallback. No decorative rim restored; Solid unchanged. Add desktop and mobile press regression scenarios; new total 27. New CI/Pages and device acceptance pending. No writes outside asterisis-ui.
