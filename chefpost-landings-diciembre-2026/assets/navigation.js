(() => {
  const nav = document.querySelector('nav.navbar');
  if (!nav) return;
  const mobile = nav.querySelector('.navbar-toggler');
  const panel = document.getElementById(mobile.getAttribute('aria-controls'));
  const trigger = nav.querySelector('.dropdown-toggle');
  const menu = document.getElementById(trigger.getAttribute('aria-controls'));
  function showMenu(open) {
    trigger.setAttribute('aria-expanded', String(open));
    trigger.closest('.dropdown').classList.toggle('show', open);
    menu.classList.toggle('show', open);
  }
  function expand(open) {
    mobile.setAttribute('aria-expanded', String(open));
    mobile.classList.toggle('collapsed', !open);
    panel.classList.toggle('show', open);
    if (!open) showMenu(false);
  }
  mobile.addEventListener('click', () => expand(!panel.classList.contains('show')));
  trigger.addEventListener('click', e => {
    e.preventDefault();
    showMenu(!menu.classList.contains('show'));
  });
  trigger.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      showMenu(true);
      menu.querySelector('a')?.focus();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (menu.classList.contains('show')) {
      showMenu(false);
      trigger.focus();
    } else if (panel.classList.contains('show')) {
      expand(false);
      mobile.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) expand(false);
    if (!trigger.closest('.dropdown').contains(e.target)) showMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!trigger.closest('.dropdown').contains(e.target)) showMenu(false);
    if (!nav.contains(e.target)) expand(false);
  });
})();
