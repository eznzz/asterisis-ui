# Development rules

Write exclusively to eznzz/asterisis-ui. UMDS-kit and VDMS are read-only references. Never publish private VDMS source, screenshots, internal routes, schemas, credentials or real data without explicit permission. Use synthetic fixtures. Preserve LICENSE. No forced history updates or production deployment.

Work in order: 01 Foundation & Architecture; 02 VDMS reference inventory (deep audit non-blocking for visual concepts); 03 visual-first parity redesign of every in-scope page; 04 individually approved UX evolution. Do not invent existing functionality. Shared components are canonical; no page-local token forks. Pin upstream revisions, no automatic sync. After every task update root CURRENT.md with scope, evidence, limitations and next task. Do not label untested or unaccepted work complete. See docs/MANIFEST.md.

For every screen implementing successful record creation or editing, follow [record activity and Notification Center contract](docs/NOTIFICATION_CONTRACT.md). Use shared activity state and canonical UMDS components; do not modify upstream UMDS or VDMS.
