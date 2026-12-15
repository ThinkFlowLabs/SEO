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
  const email = document.getElementById('waitlist-link');
  const coverage = document.getElementById('coverage');
  const label = document.getElementById('area-name');
  const links = {
    boston: 'private-chef-boston',
    virginia: 'private-chef-washington-dc',
    'washington-dc': 'private-chef-washington-dc'
  };
  function selectArea(){
    const params = new URLSearchParams(location.search);
    const slug = params.get('city');
    const match = [...area.options].find(o => o.value && o.value === slug);
    area.value = match ? slug : '';
    const city = match ? match.text : 'your area';
    label.textContent = city;
    document.getElementById('waitlist-disabled').hidden = !!match;
    email.hidden = !match;
    email.removeAttribute('href');
    coverage.hidden = true;
    coverage.removeAttribute('href');
    if (!match) return;
    const subject = 'Chefpost waitlist request for ' + city;
    const body = 'Hi Chefpost,\r\n\r\nPlease add me to the waitlist for ' + city + ' and let me know when a personal chef is available in my area.\r\n\r\nThank you!';
    email.href = 'mailto:contact@chefpost.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    if (links[slug]) {
      coverage.href = 'https://chefpost.com/' + links[slug];
      coverage.textContent = 'Explore chef services in ' + city + ' →';
      coverage.hidden = false;
    }
  }
  area.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('city',area.value);
    history.replaceState(null,'',url);
    selectArea();
  });
  selectArea();
  window.addEventListener('pageshow', selectArea);
}
