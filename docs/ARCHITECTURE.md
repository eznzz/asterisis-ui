# Architecture

Dependency direction: pinned UMDS foundations → reusable components → global modules → sections → templates → concepts/preview. Adapters bind host data and callbacks; no host logic inside theme. Concepts and fixtures never enter theme. React adapters must own lifecycle and not run imperative DOM handlers concurrently. Integration stays read-only with respect to VDMS.

Directories: upstream/ (lock and preparation), theme/foundations (base), theme/components (shared primitives), theme/modules (shell and behaviors), theme/sections (menu/content/footer), theme/templates (compositions), concepts (synthetic page redesigns), adapters (public generic contracts only), fixtures, tests, preview.

Geometry: centered shell min(viewport,3072px,max(1920px,80vw)); rail 112/56px; mobile drawer <768px. Content padding 16/24px; region padding 12/16/24px; 16px column/component gap; row gap 24/32px. Explicit Full/Half/Third rows, container thresholds 916/1382px. Intrinsic/Bounded/Fluid separate from region sizing. No masonry. Footer text-only. Preserve source order and local overflow. All states and appearance modes share geometry. The initial shell is a structural prototype, not a certified full UMDS implementation.


## Visual-first VDMS reference workflow

VDMS is a read-only reference, not a development target. Inspect only the screen and directly related client-side files needed for the current redesign task. Create and modify concepts, adapters, fixtures, styles and documentation only in Asterisis UI. No VDMS branch, commit, PR, file write, migration, workflow, runtime mutation or deployment is part of this workflow.

For each screen, define a bounded screen contract (visible fields, actions, states, localization, permission cues and responsive constraints), then compose the visual in Asterisis with synthetic data. Preserve existing behavior and do not move host authorization, validation, persistence or business rules into the theme. Unknown server behavior is recorded as unknown and investigated only if it blocks a specific parity decision. A complete backend/SQL audit is not a prerequisite for visual concept work.

Visual acceptance is incremental and screen-scoped. It checks content coverage, hierarchy, control meaning, status semantics, loading/empty/error/conflict states and responsive behavior. It does not by itself certify API, server authorization, persistence, deployment or end-to-end functional parity. Strict S04 remains required for full parity/integration claims, not for beginning the visual redesign.


Record mutation and activity integration use a shared host adapter as specified in [Notification contract](NOTIFICATION_CONTRACT.md); no per-screen independent notification store or host business logic in theme.

## React/TypeScript delivery (owner approved)
Use one reusable TSX screen for preview and eventual host integration. Keep pinned UMDS CSS and lifecycle controllers, destroy bindings on unmount. Public adapters are generic and synthetic; host-specific mapping stays private. The pilot synchronous adapter is a migration boundary only; asynchronous host operations, permissions, errors and revision reconciliation require explicit acceptance before integration.

## Coherent interface scope
Preserve VDMS section hierarchy and workflow relationships across Platform, Operator and Application within the approved inventory, rather than isolated demo screens. React/TypeScript screens are reusable presentation implementations with explicit adapter boundaries. Keep routing and host-specific contracts separate from public synthetic preview; no claim of drop-in compatibility without host acceptance.

## Owner-approved reusable layouts
Separate AuthLayout and WorkspaceLayout from pages. Workspace shell owns stable Sidebar, Content, Footer, profile, appearance and notification slots; centralized typed navigation and branding configuration is the target, with host permissions determining availability. Do not duplicate shell per page. Existing preview shell remains imperative pending lifecycle-safe extraction. Auth adapter is asynchronous; public demo session is in memory, not security or host authentication. Existing ungated foundation preview is an independent component showcase.

## ASTERISIS-03.3 — staged React workspace composition
The preview shell markup is rendered once by workspace-entry.tsx (deferred before pinned scripts), with WorkspaceLayout, Sidebar, Content, Footer and WorkspaceControls. The original outer shell remains a stable mount to preserve direct-child geometry. Platform preview navigation is typed and centralized; existing routes/labels/disabled placeholder only, no new host permissions or modules. Branding shared with AuthLayout. Existing Foundation content resides in WorkspacePreview. UMDS and synthetic notification controller own their DOM islands after synchronous initial mount; no React rerender of these nodes, no concurrent handlers. Companies remains separately mounted and owns its own subtree. This is a bounded preview migration, not yet a reusable dynamic host lifecycle; teardown, permission updates, true routing, Operator/Application configs and unified bundling remain later tasks. No new screens or changes to canonical UMDS.

## Platform overview
The opt-in demo renders the Dashboard as a separate content island under stable WorkspaceLayout. Foundation specimens remain independent; the demo overview menu routes to the new content island. Directory-loaded subset flows via a callback from the existing Companies component; no second synthetic adapter. Provisioning action requires a supplied permitted callback, absent in current preview. Existing synthetic auth landing differs from actual host role-based routing.
