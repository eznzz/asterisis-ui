# ASTERISIS-02 — Interface audit

## 02.1 — Entry-point inventory (source review)

Owner authorized transition on 2026-12-03. Foundation baseline remains ASTERISIS-01.8, CI #15 27/27 and successful Pages deployment; this is not a full accessibility or device certification.

The read-only source review identified three React application families (central administration, local administration, company workspace), a shared UI layer, and two additional HTML/JS surfaces requiring reachability and scope verification. The company application has two build-selected entry modes; do not assume every source file is deployed or every navigation item is implemented. Some administrative views are deferred or read-only. No live system or production deployment was inspected.

## Audit method and gates

1. Entry-point inventory: identify actual build modes and navigation groups, distinguish active, conditional, deferred and legacy surfaces.
2. Page-by-page private inventory: record screen purpose, entry/exit, fields, validation, UI states, classes/IDs, event handlers, permissions, dependencies and shared component usage. Keep detailed source-derived register outside this public repo.
3. Map each existing UI primitive and workflow to pinned UMDS canonical components; record gaps and justified exceptions, not invented business functionality.
4. Verify scope and functional parity matrix before ASTERISIS-03. Redesign only with synthetic fixtures, then proceed to separately approved UX evolution.

Public output contains aggregate scope and methodology only; no private source, internal routes, identifiers, schemas, credentials or real data. Source-only inventory is not runtime evidence. The complete audit is not yet accepted. No changes to VDMS or UMDS.

## 02.2 — Platform source inventory
Reviewed the central administration application's entry point, navigation, main workspace and feature modules. Private working register prepared outside this repository: 11 conditional navigation sections plus authentication and separate invitation acceptance; 26 audit units including nested workflows (not 26 deployed pages). Records fields, client validation, key selectors, UI states, client permission/feature gates, host calls and preliminary UMDS mappings. Existing third-language support must be preserved. Distinguish request, approval, execution, and committed outcome; keep server authorization, revision/duplicate protection and reconciliation unchanged. No source snippets, private identifiers, routes or data published here. Runtime build flags, complete dynamic selectors and server API contract verification remain open. Next: Operator inventory, then Application and shared/legacy reachability audit; full parity matrix before redesign.

## 02.3 — Operator source inventory
Reviewed the local administration entry point, authenticated workspace, shared layout/UI usage, client snapshot types, lifecycle projection, administrative forms and existing readiness tests. Private owner-delivered register covers 15 audit units: 10 navigation sections, authentication, shared session/shell and three nested administrative operations (not separate routes). Four sections are deferred or informational; preserve their current boundaries and do not fabricate operations. Distinguish recorded readiness from live service health, unavailable from zero, and authorization of a destructive operation from its completed execution. Preserve host gating, exact confirmation, duplicate protection, reconciliation, refresh and session expiry. Preliminary UMDS mappings are candidates only. No private source, identifiers, routes or real data published here. Source review only; existing tests read but not run, server contract and runtime checks remain open. Next: Application inventory, then shared/legacy scope and parity mapping.

## 02.4 — Application source inventory
Reviewed both build-selected company workspace modes, authentication and session lifecycle, client API and response validation, language handling, user/role/object access UI, hierarchical catalog CRUD subset and read-only history, shared controls and existing focused tests. Private owner-delivered register covers 25 audit units (15 local, 10 alternative; not separate deployed pages). Preserve build-mode boundaries, distinct permissions, complete-list/revision safeguards, authoritative hierarchy and translation validation, pending/dirty guards, reconciliation and independent history access. Do not infer working fleet modules, user history, archive actions or role management beyond the source evidence. Source audit only; tests read, not executed. Actual deployed modes, legacy reachability, full server contract and dynamic accessibility/selector verification remain open. Public documentation contains aggregate findings only. Next: shared UI and legacy scope, then UMDS mapping and parity matrix.
