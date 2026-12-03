# Architecture

Dependency direction: pinned UMDS foundations → reusable components → global modules → sections → templates → concepts/preview. Adapters bind host data and callbacks; no host logic inside theme. Concepts and fixtures never enter theme. React adapters must own lifecycle and not run imperative DOM handlers concurrently. Integration stays read-only with respect to VDMS.

Directories: upstream/ (lock and preparation), theme/foundations (base), theme/components (shared primitives), theme/modules (shell and behaviors), theme/sections (menu/content/footer), theme/templates (compositions), concepts (synthetic page redesigns), adapters (public generic contracts only), fixtures, tests, preview.

Geometry: centered shell min(viewport,3072px,max(1920px,80vw)); rail 112/56px; mobile drawer <768px. Content padding 16/24px; region padding 12/16/24px; 16px column/component gap; row gap 24/32px. Explicit Full/Half/Third rows, container thresholds 916/1382px. Intrinsic/Bounded/Fluid separate from region sizing. No masonry. Footer text-only. Preserve source order and local overflow. All states and appearance modes share geometry. The initial shell is a structural prototype, not a certified full UMDS implementation.
