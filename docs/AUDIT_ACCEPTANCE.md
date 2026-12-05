# ASTERISIS-02.8 — Owner decisions

Status: SCOPE APPROVED / FULL PARITY AUDIT OPEN / ASTERISIS-03 VISUAL REDESIGN AUTHORIZED.

Owner explicitly approved all five decisions, without remarks:

| ID | Decision | Disposition |
|---|---|---|
| S01 | 60 primary concept units | Approved: Platform, Operator, Local Tenant Application |
| S02 | 10 alternative-mode units | Approved as separate development queue |
| S03 | 9 conditional legacy groups | Preserve until a separate decision; no removal or migration authorization |
| S04 | Strict acceptance | Obtain original private records and reconcile inventory/manifest and outstanding mandatory contract coverage before opening 03; no limited transition |
| S05 | Quality and performance requirements | Approved; apply documented engineering targets, reference-device calibration and early performance baseline before broad implementation |

The 79 working IDs and 171 proposed scenario groups remain the working register. Scope approval is not proof of completeness, test success, server capability, or final audit acceptance. All tests remain NOT RUN. The original 66-unit inventory and full private owner manifest must be recovered and reconciled; exact field/action/permission coverage and residual static evidence gaps must be assessed and resolved before strict acceptance. Integrated runtime authorization, persistence, deployment-specific capabilities and integrated performance remain acceptance obligations for the later authorized integration stage, not established facts.

No change to the pinned upstream revisions or read-only external repository restrictions. No code change, execution of tests, or deployment authorized by this decision. The remaining strict audit work continues as a reference track and is required before claiming complete functional parity or proceeding with any separately authorized integration. It does not block ASTERISIS-03 visual concept work. Begin with a screen-level visual pilot and performance baseline.

## Reconstructed inventory checkpoint
The owner requested repeat inventory rather than supplying unavailable original files. Four candidate replacement records and a separate reconciliation/correction overlay were produced privately from targeted pinned source review and prior verified documents. Current 70 React IDs remain unchanged, nine conditional groups retained. Original historical IDs and full manifest were not recovered. Explicit approval of the reconstructed baseline and resolution of mandatory static evidence gaps are still required; no waiver of S04. Merge correction overlay into the parity register before presenting final strict gate evidence. No test execution or redesign authorization.

## Owner approval of reconstructed baseline
The owner explicitly approved the reconstructed Manifest and 70 React-unit register as the replacement audit baseline, preserved nine Legacy groups and reaffirmed strict S04. This supersedes the requirement to obtain unavailable historical originals as the normative baseline; historical 66-unit ID correspondence remains unknown and is not claimed. No relaxation of mandatory evidence coverage or final audit acceptance. Correction overlay merged into 20 unit contracts in private parity v1.1 Draft; eight contracts receive additional selected static server evidence. Exact remaining field/action/client-selector and static server contract coverage must be resolved before presenting the final gate. All scenarios remain NOT RUN; ASTERISIS-03 remains BLOCKED.

## Platform intermediate findings and administration/system checkpoint
The owner explicitly approved the prior P01–P19 intermediate findings with corrections. This does not constitute strict acceptance of Platform, approve the new P20–P29 overlay, or relax S04. Additional pinned client/server evidence for P20–P29 has been delivered privately; mandatory residual server-chain, SQL/grant lineage and selector dependency verification remain open for Platform. Do not equate targeted static coverage with contract completeness or installed capability. All 79 unit IDs and 171 NOT RUN scenario groups remain unchanged. ASTERISIS-02.8 OPEN; ASTERISIS-03 BLOCKED until mandatory evidence closure and explicit final owner acceptance.

## Platform residual static evidence pass — 2026-12-06
A second pinned static pass strengthened P01–P29 evidence across client/API, transaction services, route and IPC bindings, selected SQL migration/grant lineage, and source-level selector dependencies. Test declarations were inspected but not run. Important boundary: relevant remote C01 target/operation paths v73–v84 are disposable-database-only; deletion release/finalization v78–v80 is test-database-only. Static grants are not proof of installed ACLs. P18/P20/P23/P25/P27/P29 and external selector/test dependencies remain open. This pass is not strict Platform acceptance and does not relax S04. Preserve 79 IDs and 171 NOT RUN scenario groups. ASTERISIS-02.8 remains OPEN; ASTERISIS-03 remains BLOCKED pending all mandatory evidence closure and explicit final owner acceptance.


## Owner acceptance of next static-review sequence — 2026-12-06
Owner accepted all proposed next steps: disposition P18/P20/P23/P25/P27/P29, finish selector/test dependency verification, then continue Operator O01–O15. This acceptance authorizes the documentation/static-review sequence only. It does not authorize VDMS writes, implementation, tests, deployment or any change to S04. The six Platform issues are now explicit parity/acceptance requirements, not fixed source defects. Operator O01–O15 has a first static pass, not final acceptance. Preserve 79 IDs and 171 scenario groups, all NOT RUN. ASTERISIS-02.8 remains OPEN; ASTERISIS-03 remains BLOCKED until mandatory contract and evidence closure and explicit final acceptance.


## Operator O15 scope clarification — 2026-12-06
The first Operator server/SQL pass narrows O15: final deletion authorization applies only to a limited eligible in-progress provisioning state, not arbitrary active-company deletion. A successful UI response is authorization, not physical deletion; backup, verification, drop and release are later stages, and the automatic executor is optional/deployment-dependent. This is a source-derived scope correction, not runtime proof or final acceptance. S04 and all NOT RUN scenarios remain unchanged.


## Operator O01–O15 route/service/SQL traceability checkpoint — 2026-12-06
Second static pass maps all 15 units across client, API/HTTP, runtime and selected database contracts. New blockers: O15 capability projection does not establish that the optional physical executor is installed; O13–O15 need explicit safe reconciliation after one-shot submission; O11 conflates all history-read failures with missing schema19 and omits available request correlation IDs; O14/O15 lack dedicated HTTP handler tests in the accessible suite. Additional accuracy/performance items: O02 duplicates the full overview read on session restoration; O06 timeline infers earlier stages from the current stage and is not an individual receipt ledger. Operator/shared CSS class references all resolve to definitions in the reviewed stylesheets.

The web package's only test file covers readiness helper logic; no component/browser tests are present in the accessible Operator tree. Go test declarations were inspected, not run. No builds, tests, live requests, SQL execution, migrations, code changes or deployment. Preserve 79 IDs and 171 NOT RUN groups; S04 unchanged. Strict acceptance remains OPEN and ASTERISIS-03 BLOCKED. Next: resolve the executor-capability and one-shot reconciliation contracts, correct history semantics, then add focused O14/O15 HTTP and Operator component/browser tests under separately authorized implementation work.


## O13–O15 read/write capability predicate parity — 2026-12-06
A further static comparison found deterministic mismatches between UI-facing action flags and authoritative SQL mutation preconditions. O13 omits active execution-window prerequisites; O14 omits active physical/continuation/recovery windows; O15 omits exact stage/sequence/schema branches and the first-admin-authority exclusion. O15's flag also does not prove optional physical executor availability. SQL write paths remain authoritative and reject ineligible operations; no bypass was identified. The UI can nevertheless advertise actions that return conflict, interacting badly with the one-shot guard. Align read projections with deterministic prerequisites, represent transient locks and executor mode separately, and add parity tests. No implementation or tests performed.


## Owner direction — visual-first redesign and read-only VDMS boundary (2026-12-06)

The owner directed that Asterisis UI proceed to visual redesign using the existing VDMS screens and components as a read-only reference. A full backend, SQL, grants, worker, runtime or deployment audit is not required before visual concept work begins.

- Asterisis UI is the only repository in which this workflow creates or modifies files.
- VDMS may be inspected selectively for relevant screen/UI source only. No VDMS file modification, branch, commit, PR, migration, workflow, runtime mutation or deployment is permitted.
- Start ASTERISIS-03 with one representative screen. For each screen, inspect only what is needed to capture visible fields, actions, states, localization, permission cues and responsive behavior; implement the concept in Asterisis using synthetic data and pinned UMDS patterns.
- Preserve the 79 working IDs, 171 scenario groups, nine conditional legacy groups, alternative-mode queue and all previously recorded technical findings. No NOT RUN scenario becomes PASS.
- Strict S04 remains mandatory for complete functional-parity claims and later integration acceptance, but it is no longer a prerequisite for beginning visual concept work.
- Visual concept approval is separate from server/API, authorization, persistence, runtime and deployment acceptance. Unknowns must be labelled, not guessed.

This owner direction supersedes earlier sequencing notes that kept ASTERISIS-03 blocked until all static evidence was closed. ASTERISIS-03 is authorized to start; the full audit remains open as a non-blocking reference track.
