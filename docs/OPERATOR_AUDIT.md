# Operator O01–O15 — sanitized first static pass

Status: **FIRST STATIC PASS / STRICT GATE OPEN / NOT ACCEPTED**. Date: 2026-12-06.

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
