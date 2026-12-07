# Visual redesign plan — ASTERISIS-03

Status: **FIRST PILOT IMPLEMENTED / BROWSER EVIDENCE AND OWNER REVIEW PENDING**. Date: 2026-12-06.

## Objective

Modernize existing VDMS screens in Asterisis UI using the current VDMS interface as a read-only reference. Preserve visible information and existing user intent while improving layout, hierarchy, consistency, responsive behavior and use of pinned UMDS components.

## Repository boundary

- **Write target:** `eznzz/asterisis-ui` only.
- **Reference only:** `developerpiter/vdms`; inspect relevant source as needed, never modify it.
- No VDMS branches, commits, PRs, file writes, migrations, workflows, runtime mutations or deployments.
- Use synthetic data and generic public examples in Asterisis. Do not copy real data, credentials, private routes or sensitive source material.

## Why the workflow is changing

The project already has a working global shell, pinned UMDS foundation, component registry and a substantial read-only inventory of the existing product screens. A complete backend/SQL/grant/runtime audit before any visual work adds delay without being necessary to produce a faithful visual concept. Functional safety is preserved through bounded, per-screen contracts and focused verification rather than a full-system audit upfront.

## Screen-by-screen method

### 1. Choose a visual pilot

Choose one representative existing screen from the approved primary scope. Prefer a screen that exercises common layout patterns (page heading, navigation context, cards or data table, status display and at least one form/action) without making the first pilot depend on a destructive workflow. Record why it is representative.

### 2. Read the source screen

Inspect only the current screen, directly imported UI components/styles and client-side data/action types required to understand the visible interface. Use existing screenshots/reference assets if available. Do not expand into unrelated service, SQL, grants or deployment tracing.

### 3. Write a bounded screen contract

Record:

- screen purpose and navigation location;
- visible sections, labels and data fields;
- user actions and their current order/confirmation affordances;
- loading, empty, error, conflict, disabled and stale states that are visible or evidenced;
- permission/capability cues already exposed by the UI;
- language/localization requirements;
- responsive constraints, overflow and important keyboard/accessibility semantics;
- unknowns that cannot be established from the client source.

Do not infer that a visible button is authorized in every state. Do not invent missing server guarantees. If a concrete design decision depends on an unknown, pause only that decision and inspect the minimum relevant source.

### 4. Implement the visual concept in Asterisis

Use the pinned UMDS shell, components, tokens and interaction patterns. Keep business behavior, authorization, persistence and validation in the host application. Use synthetic fixtures and product adapters; do not create a competing design system or fake production backend.

### 5. Compare and review

Check the redesigned screen against the reference for:

- all visible information and field labels;
- action presence, ordering, intent and confirmation;
- status meaning and semantic tone;
- loading/empty/error/conflict/stale distinctions;
- language support and text expansion;
- responsive layout, overflow, focus and keyboard operation;
- Solid/Liquid and Light/Dark appearance where applicable.

Visual approval does not certify API behavior, server permissions, persistence or deployment. Record each result at screen scope.

### 6. Batch the remaining screens

After owner approval of the pilot direction, reuse accepted layout and component patterns across the remaining approved screens. Work in small batches by product family. Keep the alternative-mode queue separate and preserve all conditional legacy groups until a separate scope decision.

## Current scope retained

- 60 primary concept units.
- 10 alternative-mode units in a separate queue.
- Nine conditional legacy groups preserved.
- 79 working IDs and 171 scenario groups remain in the technical reference register; all current scenario results remain NOT RUN.
- Platform P01–P29 and Operator O01–O15 findings remain available as targeted references. Known discrepancies are not considered fixed by visual redesign.

## Acceptance levels

1. **Visual pilot acceptance:** the owner approves the visual direction and the screen-level comparison has no unexplained loss of visible information or user intent.
2. **Screen interaction acceptance:** implemented concept controls, local state and documented interactions behave as specified in Asterisis; this does not prove host integration.
3. **Functional parity acceptance:** strict S04 evidence, relevant API/server authorization, persistence and end-to-end scenarios are satisfied. This remains a separate, later gate.
4. **Integration acceptance:** only in an owner-controlled, separately authorized environment. This workflow does not modify VDMS.

## Immediate next action

Select the first representative screen, produce its concise screen contract, then implement its visual concept in Asterisis. Do not wait for closure of unrelated backend audit items.


Pilot selected: [Companies P04/P05](COMPANIES_PILOT.md). No full functional acceptance claimed.


Apply the [record activity and Notification Center contract](NOTIFICATION_CONTRACT.md) to each create/edit concept. Companies creation is the first integration target; editing is pending. This owner-directed extension is tracked separately from source parity.
