# Asterisis manifesto

UMDS Constitution and Continuous Workspace are authoritative for visual and interaction rules. Asterisis is a product composition layer, not a competing design system. VDMS owns business behavior, access, validation and persistence. Redesign preserves functional parity; later UX evolution is explicitly separate. Menu, content and footer are global sections; no global topbar. Use Inter, canonical semantic tokens, Light/Dark, Solid/Liquid, accessible native controls and RU/EN. No independent palette, global packing or hardcoded business data. Use canonical Side Sheet lifecycle, Data Grid and width policy. Only synthetic public examples. Source: https://github.com/eznzz/UMDS-kit/tree/068f9d21f3e0346ec831be66931f8998220a2e44 (RC, not stable).


## VDMS reference boundary and redesign method

Existing VDMS screens are used only as read-only visual/behavior references. Asterisis UI is the sole implementation repository. Redesign is screen-by-screen: inspect the minimum relevant client surface, capture a bounded field/action/state contract, implement with synthetic fixtures and pinned UMDS components, then compare and review. Do not require exhaustive backend/SQL/grant/runtime audit before visual concept work. Do not invent capabilities or change business behavior. Visual approval and complete functional/integration acceptance remain separate.


## Record activity
Successful record creation or substantive editing must mark the record Unseen and emit a linked informational Notification Center event under the [record activity contract](NOTIFICATION_CONTRACT.md). Preserve UMDS attention/Seen/acknowledgement distinctions. This owner-directed product extension is not a claim about existing VDMS behavior.

## Confirmed target
Asterisis is a coherent modernization of the in-scope VDMS web interface, preserving section hierarchy, navigation, screen inventory, workflows and semantic behavior while applying pinned UMDS visual rules. Every new screen uses a single reusable React/TypeScript implementation for preview and future host integration. Preserve host-owned business rules, permissions and persistence; no private source copying or upstream writes. Functional equivalence requires separate evidence.
