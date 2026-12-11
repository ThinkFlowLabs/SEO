const nav = document.querySelector('nav.navbar');
const toggle = nav.querySelector('.navbar-toggler');
const panel = document.getElementById(toggle.getAttribute('aria-controls'));
const services = nav.querySelector('.dropdown-toggle');
const menu = document.getElementById(services.getAttribute('aria-controls'));

function showServices(open) {
  services.setAttribute('aria-expanded', String(open));
  services.classList.toggle('show', open);
  services.parentElement.classList.toggle('show', open);
  menu.classList.toggle('show', open);
}

function showNavigation(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.classList.toggle('collapsed', !open);
  panel.classList.toggle('show', open);
  if (!open) showServices(false);
}

toggle.addEventListener('click', () => showNavigation(!panel.classList.contains('show')));
services.addEventListener('click', event => {
  event.preventDefault();
  showServices(!menu.classList.contains('show'));
});
services.addEventListener('keydown', event => {
  if (event.key === ' ' || event.key === 'ArrowDown') {
    event.preventDefault();
    showServices(true);
    if (event.key === 'ArrowDown') menu.querySelector('a').focus();
  }
});
document.addEventListener('click', event => {
  if (!services.parentElement.contains(event.target)) showServices(false);
  if (!nav.contains(event.target)) showNavigation(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (menu.classList.contains('show')) {
    showServices(false);
    services.focus();
  } else if (panel.classList.contains('show')) {
    showNavigation(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 992px)').addEventListener('change', () => showNavigation(false));
