// Canonical script.js owns rail, drawer, profile and preferences. Product-only fragment routing and capability detection.
const root=document.querySelector('.aster-shell');
const reduced=matchMedia('(prefers-reduced-transparency: reduce)');
function capability(){document.body.dataset.liquidCapable=String(CSS.supports('background-color','color-mix(in srgb,white 70%,transparent)')&&!reduced.matches)}
capability();reduced.addEventListener('change',capability);
function active(){const hash=location.hash||'#overview';root.querySelectorAll('.sidebar__nav a').forEach(a=>{const selected=a.hash===hash;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
active();window.addEventListener('hashchange',active);
