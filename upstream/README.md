# Pinned assets

From repository root run `git clone https://github.com/eznzz/UMDS-kit.git upstream/umds` then `git -C upstream/umds checkout --detach 068f9d21f3e0346ec831be66931f8998220a2e44`. Verify HEAD equals lock. The preview loads canonical tokens directly from this local checkout, preserving relative font paths; no CDN or duplicate tokens. The checkout is ignored. Review upstream licensing before redistribution. Do not modify upstream or auto-update. Serve repository root via any local static HTTP server; open /preview/.

After preparing the pinned checkout, run `python3 scripts/build_catalog.py` before serving the preview; it also exports the canonical Button stylesheet into the theme.
