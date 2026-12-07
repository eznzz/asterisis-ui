# Roadmap

## Current direction — visual-first, functionality-preserving redesign

Asterisis UI will modernize the existing VDMS screens using the already available source visuals and UI implementation as a **read-only reference**. A complete backend, SQL, grant, operator-runtime or deployment audit is not a prerequisite for starting visual concept work.

The working rule is **inspect only what the current screen requires, design in Asterisis, verify its visible contract, then move to the next screen**. Preserve existing behavior and do not invent business capabilities.

## Milestones

- **ASTERISIS-01 — Foundation and global shell:** completed baseline at ASTERISIS-01.8. The pinned UMDS foundation, global shell, appearance modes, notification center and component showcase remain the design foundation. Existing CI evidence applies only to its recorded revision and scope.
- **ASTERISIS-02 — VDMS reference inventory:** sufficient working inventory exists to begin screen redesign. Keep the 79 working IDs, 171 scenario groups, Platform P01–P29 and Operator O01–O15 findings as a technical reference register. The remaining deep static audit is **non-blocking for visual concept work**. Continue targeted read-only inspection when a specific screen or interaction needs clarification.
- **ASTERISIS-03 — Visual redesign (ACTIVE / next implementation milestone):**
  1. Select one representative existing VDMS screen as the visual pilot.
  2. Capture its current layout, visible fields, actions, states, responsive behavior and component dependencies from source/reference screenshots where available.
  3. Build the redesigned screen in Asterisis using pinned UMDS components, product adapters and synthetic data.
  4. Compare the old and new screen for information hierarchy, field coverage, action placement, status meaning, loading/empty/error states and responsive layout.
  5. Owner reviews and approves the pilot visual direction; then apply the accepted patterns to the remaining screens in small batches.
  6. Run focused visual, interaction, accessibility and performance checks as each screen is completed. Mark unknown server behavior explicitly instead of blocking unrelated visual work.
- **ASTERISIS-04 — UX evolution:** only after the parity redesign of the relevant existing screen is accepted; add new screens, navigation decomposition or workflow changes as separately approved enhancements.
- **ASTERISIS-05 — Integration package:** prepare reusable implementation, pinned dependency/compatibility manifest, synthetic fixtures, integration notes, rollback instructions and focused parity checks.
- **ASTERISIS-06 — Owner-controlled integration and acceptance:** any integration into VDMS is outside the Asterisis visual-design work and must be performed by the owner in a separately authorized environment. The assistant's VDMS access remains read-only; no VDMS branch, commit, PR, migration, workflow, deployment or file modification is performed.

## Screen-level workflow

1. **Read:** inspect only the relevant VDMS screen and directly connected client components/styles/API types needed to understand what is visible. Do not expand into unrelated backend or SQL investigation.
2. **Contract:** record a concise screen contract: fields, user actions, visible states, permissions/capability cues already represented by the UI, localization, and responsive constraints. Mark unknowns and do not infer server guarantees.
3. **Design:** implement the visual concept only in Asterisis, using synthetic data and canonical UMDS patterns. Keep host/business behavior outside the theme.
4. **Compare:** check all visible information and interactions against the source screen; preserve labels/meaning, action order, confirmation steps and state distinctions.
5. **Accept:** review the pilot and then batch the remaining screens. Deep technical investigation is opened only for a concrete parity question that cannot be answered from the screen-level contract.

## Scope and safeguards

- Primary concept scope remains 60 units; the 10 alternative-mode units remain a separate queue; all nine conditional legacy groups are preserved. No scope removal is implied.
- Keep existing multilingual behavior (RU/EN/EL where present), semantic status meaning, authorization boundaries, revision/duplicate guards and destructive confirmation flows.
- Use synthetic public examples only. Do not copy real VDMS data, credentials, private routes or sensitive source details into this repository.
- **VDMS is read-only, without exception in this workflow.** Asterisis UI is the only repository where this work creates or edits files.
- Do not claim functional parity from a visual match alone. Distinguish visual concept approval from runtime, server authorization, persistence and deployment acceptance.

## Audit and acceptance gates

The strict S04 evidence register remains in force for any claim of complete functional parity or later integration acceptance. It is **not a gate for starting the visual redesign or producing the first concept screen**. Keep the 79 IDs and 171 scenario groups unchanged; their current NOT RUN state is not converted into PASS by this roadmap change. Existing Platform/Operator findings are retained as targeted review notes, not an instruction to complete every backend investigation before design.

## Performance gates

See [Performance acceptance](PERFORMANCE_ACCEPTANCE.md). Establish the visual pilot's Solid and Liquid baseline before broad screen implementation; measure regressions as screen batches are added; repeat on the integrated build only during a separately authorized integration stage. Static review and proposed budgets are not measured passes.

## Owner-approved journey-first sequence (after Companies pilot)
Owner accepted current Companies visual pilot and reusable shell architecture. Continue with reusable Sidebar/Content/Footer and configurable navigation, Platform authentication, session and navigation, actual Platform landing screen, shared activity adapter, then remaining Companies and Platform workflows; Operator and Application follow. Auth candidate may be developed in isolation while shell extraction and private reference recovery proceed. Preserve the accepted pilot and verify actual VDMS journey before claiming parity. No guessed host routes or credentials.
