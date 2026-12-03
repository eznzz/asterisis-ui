const shell = document.querySelector('.aster-shell');
const toggle = document.querySelector('#rail-toggle');
const mobile = document.querySelector('#mobile-menu');
const opener = document.querySelector('#menu-open');
const theme = document.querySelector('#theme-toggle');
toggle.addEventListener('click', () => {
  const collapsed = shell.dataset.collapsed !== 'true';
  shell.dataset.collapsed = String(collapsed);
  toggle.setAttribute('aria-expanded', String(!collapsed));
});
opener.addEventListener('click', () => mobile.showModal());
mobile.addEventListener('close', () => {
  (matchMedia('(min-width:768px)').matches ? toggle : opener).focus();
});
matchMedia('(min-width:768px)').addEventListener('change', e => {
  if (e.matches && mobile.open) mobile.close();
});
theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  theme.setAttribute('aria-pressed', String(dark));
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
});
