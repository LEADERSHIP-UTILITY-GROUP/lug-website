document.documentElement.classList.add('js');

// The top separator is visible only before the sticky header starts following the scroll.
const siteHeader = document.querySelector('header');
if (siteHeader) {
  const syncHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 0);
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('pageshow', syncHeader);
}

// Homepage-only animated headline. Other pages can share this script.
const phrase = document.getElementById('phrase');
if (phrase) {
  const phrases = ['yourself.', 'your profession.', 'your members.', 'your mission.'];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, cycleTimer, fadeTimer;
  function startCycle() {
    clearInterval(cycleTimer);
    clearTimeout(fadeTimer);
    phrase.classList.remove('fading');
    if (motion.matches) return;
    cycleTimer = setInterval(() => {
      phrase.classList.add('fading');
      fadeTimer = setTimeout(() => {
        index = (index + 1) % phrases.length;
        phrase.textContent = phrases[index];
        phrase.classList.remove('fading');
      }, 450);
    }, 4000);
  }
  motion.addEventListener('change', startCycle);
  startCycle();
}

// Placeholder links remain unchanged until their pages are ready.
const notice = document.getElementById('notice');
if (notice) {
  let timer;
  document.querySelectorAll('[data-future]').forEach(a => a.onclick = e => {
    e.preventDefault();
    notice.textContent = a.dataset.future + ' is planned for a subsequent page. This is a homepage-only preview.';
    notice.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { notice.hidden = true; }, 4500);
  });
}

// Compact mobile navigation; desktop links remain visible via CSS.
const navToggle = document.querySelector('.nav-toggle');
const links = document.querySelector('#site-links');
if (navToggle && links) {
  function setMenu(open) {
    links.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      navToggle.focus();
    }
  });
}
