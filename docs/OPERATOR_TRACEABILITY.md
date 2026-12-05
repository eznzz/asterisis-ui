# Operator O01–O15 — second static traceability pass

Status: **READ-ONLY REFERENCE / STATIC EVIDENCE / NOT A VISUAL-DESIGN BLOCKER** Date: 2026-12-06.

## Evidence boundary

Review pin: VDMS `developerpiter/vdms` at `0561925a11c267ca79998bd8ea4aa6fc64cfa13c`. This is source-level evidence only. No tests, builds, live requests, SQL execution, migration, installed ACL inspection or deployment were performed. Public summary intentionally omits private endpoints, schema identifiers, credentials and source excerpts. Detailed owner evidence is maintained separately.

## Unit traceability summary

| ID | Client surface | Server/runtime boundary | Database/evidence boundary | Result |
|---|---|---|---|---|
| O01 | Local sign-in form | Dedicated session handler; bounded process-local session store; fresh password proof | Password verifier and in-memory token digests; no registry dependency for login | Source contract mapped; session tests declared, not run |
| O02 | Ten-section shell, polling, refresh, sign-out | Authenticated overview endpoint; independent TLS/mux/session boundary | Snapshot composed from bounded read projections | Duplicate full overview request on session restore |
| O03 | Overview and lifecycle badge | Read-only registry projection plus process inventory | Recorded company/database/provisioning fields and verified release metadata | Readiness helper has focused tests; unknown stage/status mapping still needs explicit fail-closed coverage |
| O04 | Company identity/status/revision | Same authenticated overview projection | Bound company and database identity | Read-only; no profile mutation |
| O05 | Database diagnostics | Separate diagnostics callback under read identity | Only control database and assigned company database; size gated by CONNECT privilege; nullable stats retained | Source boundary mapped; runtime grants not verified |
| O06 | Provisioning details and stage timeline | Read-only projection; no page action | Current job stage/sequence plus a separate bounded receipt projection | Timeline derives prior stages from current stage; not independent stage receipts |
| O07 | Services/process diagnostics | Local process monitor and fixed-target TCP probes | Private cgroup v2 and process-local runtime counters | TCP is not health; focused Go test declarations not run |
| O08 | Licenses | Deferred page | No licensing operation | No action |
| O09 | Backups | Deferred/informational page | No backup or restore API exposed to browser | Archive integrity is not restore verification |
| O10 | Updates | Deferred/informational page | Startup image/release inventory only | No update execution |
| O11 | Audit log | Optional history read callback | Bounded provisioning receipt projection, not a full security audit | Null conflates read errors/schema absence; request IDs omitted in UI |
| O12 | Settings | Informational server/session/certificate display | Runtime inventory metadata | No writable settings |
| O13 | Enable deletion protection | Authenticated POST, exact JSON, same-origin, fresh password, typed company code | Append-only protection operation under separate restricted writer; no ordinary unlock | HTTP test covers enable/denial/unlock absence; not run |
| O14 | Register deletion request | Authenticated POST, same-origin, fresh password, typed company code | Intent-only operation with current binding/revision and blocked/disabled prerequisites | No dedicated HTTP handler test found |
| O15 | Final deletion authorization | Authenticated POST, same-origin/TLS, fresh password, typed DELETE, unique IDs; returns accepted authorization | Narrow in-progress provisioning eligibility; backup, archive verification, drop and release are subsequent worker stages | Worker capability not included in UI readiness; no dedicated HTTP handler test found |

## Cross-cutting findings

### O15 executor capability

The read projection marks final execution available when the restricted writer exists and the backup destination passes its check. The automatic physical executor is separately optional and starts only when protected coordinator material is installed. Manual-mode installations can therefore expose the authorization action without proving an automatic executor is running. The accepted response is an authorization receipt, not physical deletion. Resolve by explicitly reporting executor mode/capability or gating the automated action; do not silently grant a broader capability.

### O13–O15 one-shot recovery

The client sets a local one-shot guard before sending. Any non-accepted HTTP status or network failure follows the same generic catch path. The guard persists until the component remounts; an unchanged read-after-write snapshot does not provide an explicit re-arm. This is conservative against replay but does not complete the promised reconciliation UX. Design a status-specific flow: validation/auth/known conflict can be retried only after a fresh authoritative read; timeout/unknown commit remains blocked until server state resolves. Never retry a destructive write automatically.

### O11 history semantics

The server returns null for any history-read error. The client attributes null to the optional history schema specifically, which is not supported by the response contract. The source projection includes a request correlation ID, but the client renders only event and timestamp. Distinguish unsupported, unavailable and empty if the API can provide evidence; otherwise use a neutral unavailable message and expose the request ID.

### O14/O15 test coverage

The inspected HTTP test file exercises O13 only. No dedicated HTTP handler tests for O14 or O15 were found in the accessible HTTP API test set. The Operator web package has a readiness helper test and no component/browser tests. This is a coverage gap, not evidence that the operations fail. Required cases include exact and malformed payloads, duplicate/unknown fields, same-origin/TLS, session and fresh-password checks, conflict/unavailable/accepted outcomes, replay prevention and ambiguous commit reconciliation.

### O02/O06 secondary accuracy items

Session restoration fetches the full overview, then the Dashboard immediately fetches the same overview again. Reuse the initial snapshot or add a lightweight session probe. The provisioning timeline labels every prior stage "Recorded" based on the current stage index; explain that it is an inferred progression, not a separate durable receipt per stage.

## Selector and test inventory

All literal and dynamic class hooks inspected across Operator and shared shell/components resolve to definitions in the reviewed CSS. No missing class definition was identified. This does not establish visual parity, responsive correctness, focus order, keyboard behavior or screen-reader acceptance. The web build script includes readiness helper test, typecheck and bundling; no browser/component test command or suite was found in the accessible Operator tree. Test declarations were inspected but not executed.

## Next acceptance work

1. Add explicit automatic/manual executor capability to O15 and align action label/copy with actual execution mode.
2. Define safe O13–O15 reconciliation states and explicit user recovery without automatic replay.
3. Correct O11 unavailable-history semantics and show request correlation.
4. Add O14/O15 HTTP handler tests and Operator component/browser tests.
5. Cover unknown lifecycle stages and distinguish projection from receipts in O03/O06.
6. Remove duplicate overview fetch on O02 session restore.
7. Verify installed ACLs and deployment-specific runtime capability only in an authorized environment.

All 79 working IDs and 171 scenario groups remain unchanged and NOT RUN. S04 remains strict. ASTERISIS-02.8 is OPEN; ASTERISIS-03 is BLOCKED. No implementation or deployment is authorized by this audit checkpoint.


## Addendum — O13–O15 read/write capability predicate parity

A direct comparison of the UI-facing capability projections with the authoritative SQL mutation predicates found deterministic gaps:

| Unit | Read-side action flag | Additional write-side conditions not represented in the flag |
|---|---|---|
| O13 | Writer available and protection currently unlocked | No active physical, continuation or migration-recovery window |
| O14 | Unlocked, no current request, database disabled and maintenance blocked | No active physical, continuation or migration-recovery window |
| O15 | Requested, no authorization/claim, provisioning company/database state, broad stage/status and selected windows | Exact stage/report-sequence/schema-version pair; no first-admin authority; automatic executor availability is separately optional |

The authoritative mutations recheck their conditions and reject ineligible writes; no bypass was identified. This is a read/write affordance parity defect, not evidence that the server accepts an unsafe operation. Because the client one-shot guard remains set after a conflict, false-positive availability can become a stuck recovery experience.

**Acceptance requirement:** deterministic prerequisites shared by read and write predicates must have one source of truth or be kept in exact parity. Transient locks and worker installation state must be represented separately. Keep the final SQL checks even after the read projection is corrected. Add tests that construct each missing prerequisite and assert both the read flag and the write outcome.


## Field, action and semantic selector inventory

| ID | Visible fields / data | User actions | State and semantic hooks |
|---|---|---|---|
| O01 | Username; password | Show/Hide password; sign in; sign out | Required inputs, length caps, busy/checking state, labelled inputs and accessible toggle name; error alert |
| O02 | Ten navigation sections; API/database status; last observation | Select tab; refresh now; sign out | Labelled navigation, current-page state, disabled refresh while busy, periodic read status |
| O03 | PostgreSQL, registry, company and provisioning summary; lifecycle state and recorded prerequisites | No write action | Semantic status chip; UNKNOWN/UNASSIGNED/PROVISIONING/READY/FAILED/RECONCILE/INCONSISTENT/awaiting-first-admin states |
| O04 | Company name, code, ID, status and revision | No profile edit; contains the separate deletion-protection panel | Read-only details; no edit control |
| O05 | Database name/ID/existence/connection state/schema/maintenance/route; connection limit and counters | No write action | Null/unavailable values preserved; unlimited limit distinguished from numeric |
| O06 | Request ID, status, stage, sequence, last transition, error code and stage timeline | No write action | Timeline derived from current stage; not independent receipt proof |
| O07 | API/registry/TCP status; process uptime/runtime/goroutines/memory; cgroup CPU/memory; root filesystem | No write action | TCP reachable/unavailable/not measured; missing counters remain unavailable |
| O08 | Deferred informational content | None | Explicitly deferred |
| O09 | Backup inventory/company backup/restore-test statements | None | Not connected/not performed; no backup or restore action |
| O10 | Build version, revision, binary digest, bootstrap/current release metadata and recorded schema | None | Verified/unavailable inventory; no update action |
| O11 | Receipt event and timestamp; current provisioning status | No write action | Empty and unavailable are separate, but unavailable reason is currently over-attributed; request ID is not rendered |
| O12 | Server ID, access/authentication label, certificate digest/expiry and observation time | None | Informational settings only |
| O13 | Protection state and last change; company code and operator password in confirmation | Enable protection once | Typed company code, fresh password, one-shot submission; no ordinary unlock |
| O14 | Deletion request ID/time and execution status; company code and operator password | Register intent once | Typed company code, fresh password, one-shot submission; request does not delete data |
| O15 | Execution status; request/deletion IDs, event and revision; typed DELETE confirmation and operator password | Authorize narrow final execution once | Typed `DELETE CODE`, fresh password, one-shot submission; 202 is authorization, not physical completion |

### Selector and accessibility crosswalk

- Stable login IDs: `operator-user` and `operator-password`; both inputs have associated labels. Password visibility toggle has a changing accessible name.
- Navigation has an accessible label and marks the active item with current-page semantics.
- Error alerts use alert semantics; login checking and deletion result use status semantics; last observation is within an aria-live footer.
- Shared shell, button, card, details, alert and status classes and Operator-specific classes have matching stylesheet definitions in the inspected source.
- No `data-testid` hooks or browser/component test selectors were found in the accessible Operator UI source. No browser/component test suite is present.
- Static selector matching does not prove focus management on tab changes, keyboard flow, screen-reader output, responsive layout or visual parity.

This crosswalk records current source behavior, not desired redesign behavior. O11 correlation, O13–O15 capability parity and safe reconciliation remain open. No code or test changes.


## Use during visual redesign

This traceability document is a selective technical reference. It is not a prerequisite to finish every backend/SQL/test item before creating a visual concept. For a given screen, consult only its relevant row and findings; keep visible behavior and uncertainty intact. Deepen investigation only for a concrete parity question. The NOT RUN status of test scenarios remains unchanged, and this document does not establish runtime or full functional acceptance. VDMS remains strictly read-only.
