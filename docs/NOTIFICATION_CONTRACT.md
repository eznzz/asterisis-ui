# Record activity and Notification Center contract

Status: owner-directed Asterisis product rule, compatible with the pinned UMDS Constitution; upstream UMDS remains read-only. Implementation and acceptance pending. This is an explicitly requested UX extension, not a claim about existing VDMS behavior.

## Mandatory trigger
Every successfully confirmed creation or substantive edit of a record (company, user, report or other entity) creates an ordinary activity event in the Notification Center and makes the affected record Unseen for authorized recipients, including the actor in the current synthetic concept. The host defines authorization and recipient scope. No event for opening, filtering, cancellation, failed validation, no-op save or unconfirmed outcome. A retry of the same committed operation must not duplicate its event; separate successful changes are separate events. Do not invent a host API.

## State and navigation
Use the canonical dot-only Data Grid marker and stable leading slot, independent of business Badge, selection and severity. Each event carries a stable event identity, authorized entity identity, module, create/update kind, committed revision or equivalent ordering identity, time, localized summary and destination. Keep event history; no secrets or sensitive payload in summaries. Newer committed changes make a previously seen record unseen again. Opening a record or its notification marks the successfully loaded revision seen, not a newer unseen revision. A notification opens the exact authorized record, using the existing Side Sheet or canonical destination; successful loading is required before marking it Seen. A failed or unauthorized destination remains unconfirmed; never reveal unauthorized data.

Proposed synchronization policy for this owner-directed extension: successful record viewing marks associated authorized record-activity events through the loaded revision Seen; direct notification opening also marks the opened event Seen, after successful target loading. Do not clear unrelated events or later changes. Mass Seen in Notification Center applies only to its authorized event snapshot as defined by UMDS; it is not proof that each entity was opened and must not silently mark entity revisions viewed. Hover, focus, scroll, general navigation and opening the center are not viewing.

## Notification Center
Use the existing recent feed, ordinary activity list and module/status/severity filters. Creation/update events default to informational, not attention-required. Per-module count counts unseen authorized events (not distinct entities). Global bell counts outstanding actionable alerts, not ordinary unseen events; retain existing UMDS zero/1–9/9+ behavior. Seen, acknowledged, resolved and business status are distinct. Acknowledgement does not imply viewing; viewing does not resolve actionable alerts. No extra bell, second center or independent visual style.

## Architecture and scope
Asterisis uses one shared synthetic activity adapter and record state, not one independent notification store per screen. Host integration must supply durable event identity, authorization, ordering and per-account viewing state. Demo state may reset on reload; no production persistence or actual host transport claimed. VDMS and pinned UMDS are read-only; this rule lives in Asterisis and is a candidate for future upstream adoption only by separately authorized owner action.

## Acceptance cases (not yet executed)
- Successful create: unseen record, one linked unseen informational event, module count increases, bell attention unchanged.
- Successful edit of a seen record: unseen again and one new event; prior history retained.
- Failed/aborted/no-op/unconfirmed save: no success event or false novelty; duplicate delivery does not duplicate event.
- Open from grid or feed: exact authorized target, loaded revision marked seen, related activity through that revision reconciled, unrelated/newer events unchanged.
- Failed destination: no false Seen; authorization respected.
- Filtering, pagination and navigation preserve session state; mass Seen does not mark unseen record revisions viewed.
- Desktop/mobile, Solid/Liquid and Light/Dark: canonical dot and notification UI; no business Badge changes.
- First implementation target Companies create; profile edit when available, then reuse across users/reports and other modules. No full functional parity or runtime acceptance claim.
