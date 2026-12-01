const toggle = document.querySelector('.navbar-toggler');
const menu = document.getElementById(toggle.getAttribute('aria-controls'));
const services = document.querySelector('.dropdown-toggle');
const submenu = services.parentElement.querySelector('.dropdown-menu');
function expand(button, region, open) {
  button.setAttribute('aria-expanded', String(open));
  region.classList.toggle('show', open);
}
toggle.addEventListener('click', () => {
  const open = !menu.classList.contains('show');
  expand(toggle, menu, open);
  toggle.classList.toggle('collapsed', !open);
  if (!open) expand(services, submenu, false);
});
services.addEventListener('click', event => {
  event.preventDefault();
  expand(services, submenu, !submenu.classList.contains('show'));
});
services.addEventListener('keydown', event => {
  if (event.key === ' ') { event.preventDefault(); services.click(); }
});
document.addEventListener('click', event => {
  if (!services.parentElement.contains(event.target)) expand(services, submenu, false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (submenu.classList.contains('show')) {
    expand(services, submenu, false);
    services.focus();
  } else if (menu.classList.contains('show')) {
    expand(toggle, menu, false);
    toggle.classList.add('collapsed');
    toggle.focus();
  }
});
