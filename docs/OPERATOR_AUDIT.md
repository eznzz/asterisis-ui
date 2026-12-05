# Operator O01–O15 — sanitized first static pass

Status: **REFERENCE REGISTER / STATIC REVIEW ONLY / NOT A BLOCKER FOR VISUAL REDESIGN**. Date: 2026-12-06.

This is a sanitized public summary of the first source-review pass. It contains no internal routes, private schemas, credentials, source excerpts or real data. VDMS remains read-only. No tests, builds, live requests, migrations or deployment were run.

## Scope

Fifteen approved working surfaces: sign-in; local shell/session; overview; company; databases; provisioning; services; licenses; backups; updates; audit log; settings; enable deletion protection; register deletion request; authorize deletion execution.

## Unit contracts

| ID | Surface | Preserved contract and boundary |
|---|---|---|
| O01 | Sign in | Existing local username/password flow, checking/error states and Show/Hide. Preserve current session behavior and throttling; do not introduce new MFA. |
| O02 | Shell/session | Ten existing navigation sections, initial Overview, bounded read polling, manual refresh, expiry and sign-out. Unavailable data must not be presented as a fresh snapshot. |
| O03 | Overview | Recorded PostgreSQL, registry, company and provisioning facts plus explicit lifecycle readiness. READY requires the recorded release/schema and database conditions; it is not proof of live ACL, login or health. |
| O04 | Company | Read-only company identity, status, revision and matching deletion-protection context. No profile-edit action is present in this surface. |
| O05 | Databases | Distinguish database scopes, absent vs zero, unlimited vs numeric limits, nullable statistics and cumulative counters. |
| O06 | Provisioning | Show actual request, status, stage, sequence, transition and error evidence. Do not invent actions or treat the stage projection as a separate receipt ledger. |
| O07 | Services | Preserve process/resource diagnostics and TCP observations. TCP reachability does not prove TLS identity, database readiness or successful login. |
| O08 | Licenses | Deferred informational content only; no licensing action. |
| O09 | Backups | Informational only; no backup/restore control. Archive integrity is not a restore test. |
| O10 | Updates | Build and verified release metadata are informational; no update execution action. |
| O11 | Audit log | Provisioning receipts only. Keep unavailable distinct from empty; do not claim a complete security audit. |
| O12 | Settings | Informational server/session/certificate observations; no writable settings. |
| O13 | Enable deletion protection | Independent one-shot protected operation with exact typed confirmation and fresh local password proof. No ordinary UI unlock/clear. |
| O14 | Register deletion request | Separate intent-only action. A successful request does not delete company or database. |
| O15 | Authorize deletion execution | Only for an eligible in-progress provisioning window, not general deletion of an already active company. An accepted response is not physical deletion; backup verification, physical drop and release are subsequent operations. |

## Cross-cutting server boundaries

- Local sign-in/session is separate from machine identity. Session tokens are process-local and restart invalidates them.
- Read-only diagnostics use a separate restricted identity; privileged deletion operations use a distinct optional write identity.
- Overview sub-projections are bounded and can degrade independently. Missing optional data is not zero or success.
- Protection, deletion request and final execution remain separate operations with independent checks.
- Physical deletion requires a later protected backup/verification and execution sequence; release is a separate later result. Final authorization is restricted to a narrow provisioning-stage eligibility window. The physical executor is optional and depends on trusted coordinator configuration; an authorization receipt alone does not prove that the worker is running or that deletion completed.
- Candidate migration grants and source registration do not establish installed database permissions or deployed capability.

## Evidence limitations and next work

Selected client, server, SQL migration and test-declaration sources were reviewed. Existing Go test declarations and the existing readiness helper test were not executed. The accessible web tree contains no Platform browser/component test suite. Exact per-unit field/action/dynamic-selector coverage, complete route-to-service-to-SQL/grant lineage, installed ACLs, deployment configuration, cookie/TLS behavior and actual destructive-operation outcomes remain unverified.

All 79 working IDs and 171 scenario groups remain unchanged and NOT RUN. S04 remains strict. ASTERISIS-02.8 is OPEN; ASTERISIS-03 is BLOCKED. Next: route-by-route Operator service/SQL/grant lineage and exact field/action/selector crosswalk.


## Second static pass — route/service/SQL traceability
**Status: SECOND STATIC PASS / STRICT GATE OPEN / NOT ACCEPTED.** The pinned review mapped all 15 units through their observable UI, API/HTTP boundary, runtime callback and database projection/operation. It remains source evidence only: no tests, builds, live requests, SQL execution, migrations or deployment.

### New findings

- **O15 — executor capability is not part of the advertised readiness gate.** The read projection checks the scoped writer and backup destination, while automatic execution is separately optional and starts only when its protected coordinator material is present. In manual-mode installations the UI can still offer final authorization and receive an accepted authorization response. Do not equate that response with a running worker or physical completion. Require an explicit executor-capability state or label the path as manual authorization with a controlled runbook.
- **O13–O15 — one-shot UI reconciliation has no explicit completion control.** The component sets a local one-shot guard before sending and retains it after every non-success response. A later refresh with the same component identity does not reset that guard. This correctly prevents blind replay after uncertainty but can leave a safely rejected or unresolved action unavailable until the component is remounted. Define a status-specific, authoritative reconciliation flow; never auto-replay an uncertain write.
- **O11 — unavailable history is over-attributed.** The server collapses every history-read error into a null projection, while the UI explains null specifically as missing schema19. The history view also omits the request ID that the source projection supplies. Keep missing schema, read failure and known-empty distinct where evidence permits; show correlation IDs.
- **O14/O15 — HTTP contract test gap.** The accessible HTTP test suite exercises protection enable/denial/unlock absence (O13), but no dedicated handler tests for deletion-request or final-execution routes were found. Add exact payload, duplicate/unknown field, origin, re-authentication, conflict, unavailable, accepted-response and uncertain-outcome tests.
- **O02 — duplicate authenticated overview read.** Session restoration fetches the complete overview, discards it, then Dashboard immediately fetches it again. Consider reusing the first snapshot or adding a lightweight session check.
- **O06 — stage timeline wording.** Prior stages are inferred from the current stage index and should not be presented as independent durable receipts. Keep the explicit distinction from the separate receipt projection.

### Confirmed source-level observations

- O01 session design uses a separate bounded process-local session store; tokens are stored as digests, with a secure HttpOnly SameSite cookie and fresh password proof for destructive operations.
- O03/O05/O07 are bounded read-only projections: assigned registry/company database diagnostics, process/cgroup measurements and fixed-target TCP observations. TCP reachability is not application health.
- O08/O09/O10/O12 remain deferred or informational; no licensing, backup/restore, update or settings mutation is exposed by these pages.
- O13/O14/O15 are distinct: append-only protection, intent-only request, then narrow final authorization. The final SQL eligibility predicate covers a limited in-progress provisioning window, not arbitrary active-company deletion. Backup verification, physical drop and release remain later stages.
- All literal and dynamic Operator/shared UI class hooks inspected have corresponding stylesheet definitions. This is not visual, responsive, keyboard or screen-reader acceptance.
- The Operator web package contains a readiness helper test, not a component/browser suite. Existing Go test declarations were reviewed only; none were run.

All 79 working IDs and 171 scenario groups remain unchanged and NOT RUN. S04 remains strict. Installed grants, deployment-specific executor availability, browser behavior and actual destructive outcomes remain unverified. ASTERISIS-02.8 remains OPEN; ASTERISIS-03 remains BLOCKED.


### O13–O15 — read/write capability predicate parity
A third targeted comparison of the read-side capability projections against the authoritative SQL write predicates identified deterministic false-positive action availability:

- O13's displayed `can_enable` checks only writer availability and unlocked protection. The mutation also rejects active physical, continuation and migration-recovery windows.
- O14's `can_request` projection checks unlocked/no prior request/disabled/blocked state. The request mutation additionally rejects active physical, continuation and migration-recovery windows.
- O15's `can_execute` projection checks a broad allowed stage/status and several windows, but omits the exact sequence/schema branches and the first-admin-authority exclusion required by final authorization. It also does not establish that the optional physical coordinator is installed.

The server-side mutation predicates remain authoritative; these projection gaps do not establish an authorization bypass. They can make the UI advertise an action that the server safely rejects, usually as conflict. Combined with the local one-shot guard, this can leave the action unavailable until remount/reload. Align deterministic read predicates with write prerequisites, report transient lock/worker capability separately, and add projection-versus-mutation parity tests. Do not remove any server-side guard.


### Field, action and semantic selector crosswalk — O01–O15
A targeted client inventory now records the visible fields, inputs, actions, status/empty/error copy and semantic selector hooks for all fifteen Operator units. It distinguishes informational/deferred sections from actual mutations and records the exact deletion confirmation inputs. The sign-in controls have stable username/password IDs and accessible labels; the shell exposes a labelled navigation with current-page semantics; alerts and operation results use status/alert roles. Operator and shared CSS class hooks all resolve to definitions. The crosswalk does not claim browser, keyboard, screen-reader or responsive acceptance. No component/browser test selectors or suite were found; no tests were run. See the sanitized traceability table in docs/OPERATOR_TRACEABILITY.md. Strict gate remains open.


## Visual-first status clarification — 2026-12-06

This Operator audit is a source-derived reference for screen redesign, not a release gate for visual concept work. Use the existing screen and this register to preserve visible fields, actions and states. Investigate deeper server details only when a concrete screen-level decision depends on them. Outstanding O11/O13–O15 findings remain visible and must not be silently represented as fixed; they do not prevent redesign of unrelated Operator screens. No VDMS writes are permitted.
