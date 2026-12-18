// Progressive enhancement: all capability content is present without JavaScript.
(() => {
  const selector = document.querySelector('[data-capability-selector]');
  if (!selector) return;
  const rail = selector.querySelector('.module-rail');
  const tabs = [...rail.querySelectorAll('.module-tab')];
  const sections = [...selector.querySelectorAll('.capability-panel')];
  const keys = sections.map(s => s.id);
  const bodies = sections.map(s => s.querySelector('.panel-content'));
  const accordions = sections.map(s => s.querySelector('.accordion-toggle'));
  const media = matchMedia('(max-width: 820px)');
  const fromHash = () => keys.includes(location.hash.slice(1)) ? location.hash.slice(1) : null;
  let active = fromHash() || keys[0];
  const sync = () => {
    const mobile = media.matches;
    if (!mobile && !active) active = keys[0];
    if (mobile) { rail.removeAttribute('role'); rail.removeAttribute('aria-orientation'); }
    else { rail.setAttribute('role', 'tablist'); rail.setAttribute('aria-orientation', 'vertical'); }
    sections.forEach((section, i) => {
      const current = active === keys[i];
      const tab = tabs[i], toggle = accordions[i], body = bodies[i];
      section.hidden = !mobile && !current;
      body.hidden = !current;
      toggle.hidden = !mobile;
      toggle.setAttribute('aria-expanded', String(current));
      if (mobile) {
        tab.removeAttribute('role');
        tab.removeAttribute('aria-selected');
        tab.removeAttribute('aria-controls');
        tab.removeAttribute('tabindex');
        body.setAttribute('role', 'region');
        body.setAttribute('aria-labelledby', toggle.id);
        body.removeAttribute('tabindex');
      } else {
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-selected', String(current));
        tab.setAttribute('aria-controls', body.id);
        tab.tabIndex = current ? 0 : -1;
        body.setAttribute('role', 'tabpanel');
        body.setAttribute('aria-labelledby', tab.id);
        body.tabIndex = current ? 0 : -1;
      }
    });
  };
  const select = (key, updateAddress = true) => {
    active = key;
    sync();
    if (updateAddress) {
      const hash = key ? '#' + key : '';
      try {
        if (location.hash !== hash) history.pushState(null, '', hash || location.pathname + location.search);
      } catch (_) { /* Local-file preview may restrict history; selection still works. */ }
    }
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', e => { e.preventDefault(); select(keys[i]); });
    tab.addEventListener('keydown', e => {
      if (media.matches) return;
      let next = i;
      if (e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowUp') next = (i + tabs.length - 1) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else if (e.key === ' ') { e.preventDefault(); select(keys[i]); return; }
      else return;
      e.preventDefault();
      select(keys[next]); tabs[next].focus();
    });
    accordions[i].addEventListener('click', () => select(active === keys[i] ? null : keys[i]));
  });
  const syncHash = () => { if (location.hash === '' || fromHash()) { active = fromHash() || keys[0]; sync(); } };
  window.addEventListener('hashchange', syncHash);
  window.addEventListener('popstate', syncHash);
  media.addEventListener('change', sync);
  selector.classList.add('is-enhanced');
  sync();
})();
