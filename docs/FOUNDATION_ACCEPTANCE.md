# ASTERISIS-01 — Foundation acceptance

Candidate: 1231faa8a748e44e8769a7ac5a2cf36ab7abdeca. CI [run #2](https://github.com/eznzz/asterisis-ui/actions/runs/47090378909): 13/13 passed. [Screenshot artifact](https://github.com/eznzz/asterisis-ui/actions/runs/47090378909/artifacts/15709983817). Upload confirmed; manual visual review pending.

## Review
- [ ] Desktop: centered shell, menu/content/footer separation, rail expanded and collapsed.
- [ ] Mobile: open/close drawer, visible controls and no clipped content.
- [ ] Light/Dark: legibility, hierarchy, consistent geometry.
- [ ] Full/Half/Third: intended row order and responsive stacking.
- [ ] Owner explicitly accepts structural foundation or records corrections.

For interactive review clone asterisis-ui, check out the candidate SHA, follow upstream/README.md to prepare the pinned UMDS assets, run python3 -m http.server 4173 from repository root and open http://localhost:4173/preview/. A GitHub Pages workflow is prepared; activation and deployed revision verification remain pending. See [Pages](PAGES.md).

Scope exclusions: full UMDS visual parity, Liquid Glass, Font Awesome parity, RU/EN, native zoom, cross-browser and accessibility certification are not accepted by the current tests. Track separately before final theme release. Do not claim production readiness. No VDMS or UMDS writes.
