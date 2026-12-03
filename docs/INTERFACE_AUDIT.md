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
