# CURRENT — 2026-12-03

## ASTERISIS-01.2 — CI environment correction
Run #1 (47089318253, 84f8508) failed before tests: ubuntu-latest resolved to Ubuntu 26.04, unsupported by pinned Playwright 1.51.1. Pinned UMDS checkout and Node setup passed. Pin runner to Ubuntu 24.04; retain all browser assertions and Playwright version. New push triggers regression; result not yet verified. No tests were executed in run #1.

Foundation source remains pinned to UMDS 068f9d21f3e0346ec831be66931f8998220a2e44 (v1.0.0 RC). ASTERISIS-01.1 corrected canvas token, body.dark and mobile focus. Manual visual acceptance, native zoom, RU/EN, Liquid Glass, Font Awesome parity and full accessibility remain open. No stable release claim. No external repository changes. Next: inspect new CI result, resolve failures, obtain owner visual acceptance, then ASTERISIS-02. Update CURRENT.md after each task.
