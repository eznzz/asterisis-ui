// Canonical script.js owns rail, drawer, profile and preferences. Product-only fragment routing; composition.js owns the Liquid sheet and capability detection.
const root=document.querySelector('.aster-shell');
function active(){const hash=location.hash||'#overview';root.querySelectorAll('.sidebar__nav a').forEach(a=>{const selected=a.hash===hash;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
active();window.addEventListener('hashchange',active);
