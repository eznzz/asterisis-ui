# Roadmap

- ASTERISIS-01: foundation, pin, shell prototype and acceptance plan.
- ASTERISIS-02: inventory all relevant VDMS web surfaces; classify pages, fields, IDs/classes, events, states, permissions, dependencies, UMDS mapping. Detailed private source inventory must remain outside this public repository unless explicitly authorized; public register is sanitized.
- ASTERISIS-03: parity redesign of all inventoried surfaces, with synthetic fixtures, shared modules and visual/interaction checks.
- ASTERISIS-04: individually approved UX evolution, additional screens and section decomposition.

No changes to external repositories at any stage.

## Future delivery direction

- ASTERISIS-05: prepare an integration archive from the approved concept, with reusable implementation code, pinned dependencies, compatibility manifest, integration and rollback instructions, and parity test plan. Keep private materials outside the public repository.
- ASTERISIS-06: integration and acceptance in a separately authorized VDMS branch, build verification, functional parity, permissions and capability verification, accessibility and rollback checks. This is a future gate, not authorization to modify external repositories. Existing read-only restrictions remain in force until explicitly changed by the owner. No deployment is authorized.

## Performance gates
See [Performance acceptance](PERFORMANCE_ACCEPTANCE.md). Baseline scroll profiling at the beginning of 03 before broad page implementation; regression profiling before concept acceptance; repeat on the integrated build in 06. Static review and proposed budgets do not constitute a measured pass.
