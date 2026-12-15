document.querySelectorAll('[role="tablist"]').forEach(group => {
  const tabs = [...group.querySelectorAll('[role="tab"]')];
  const directory = tabs[0].id.startsWith('directory-');
  const key = tab => '#' + tab.id.replace(/^(directory|footer)-tab-/, '');
  function openTab(tab, updateURL) {
    tabs.forEach(t => {
      t.setAttribute('aria-selected', String(t === tab));
      t.tabIndex = t === tab ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = t !== tab;
    });
    if (directory && updateURL) history.replaceState(null, '', key(tab));
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => openTab(tab, true));
    tab.addEventListener('keydown', e => {
      const next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      openTab(tabs[next], true);
      tabs[next].focus();
    });
  });
  if (directory) {
    const restore = () => openTab(tabs.find(t => key(t) === location.hash) || tabs[0], false);
    restore();
    window.addEventListener('hashchange', restore);
    window.addEventListener('pageshow', restore);
  }
});

const area = document.getElementById('waitlist-area');
if (area) {
  const lead = document.getElementById('waitlist-heading').nextElementSibling;
  const content = document.getElementById('area-content');
  const states = new Map([...document.querySelectorAll('template[data-area]')].map(t => [t.dataset.area, t]));
  function show() {
    const query = new URL(location.href).searchParams.getAll('city');
    const slug = query.length === 1 && states.has(query[0]) ? query[0] : '';
    const selected = states.get(slug);
    area.value = slug;
    lead.textContent = selected.dataset.lead;
    content.replaceChildren(selected.content.cloneNode(true));
  }
  area.addEventListener('change', () => {
    const next = new URL(location.href);
    next.searchParams.set('city', area.value);
    history.replaceState(null, '', next);
    show();
  });
  window.addEventListener('pageshow', show);
  window.addEventListener('popstate', show);
  show();
}
