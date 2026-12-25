(() => {
  const root = document.documentElement;
  const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const set = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const theme = document.querySelector('#theme-toggle');
  const motion = document.querySelector('#motion-toggle');
  const motionState = document.querySelector('#motion-state');
  const terminal = document.querySelector('#terminal');
  const hero = document.querySelector('#hero-visual');
  const nav = document.querySelector('#site-nav');
  const menu = document.querySelector('#menu-toggle');
  const progress = document.querySelector('.scroll-progress');
  const links = [...nav.querySelectorAll('a')];
  const setTheme = (value) => {
    root.dataset.theme = value;
    theme.textContent = value === 'light' ? '☾' : '☀';
    theme.setAttribute('aria-label', value === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    document.querySelector('meta[name="theme-color"]').content = value === 'light' ? '#f7f7f9' : '#101117';
  };
  const resetTilt = () => { terminal.style.removeProperty('--rx'); terminal.style.removeProperty('--ry'); };
  const setMotion = (value) => {
    const on = value === 'on' && !reduced.matches;
    root.dataset.motion = on ? 'on' : 'off';
    motionState.textContent = on ? 'on' : 'off';
    motion.setAttribute('aria-label', on ? 'Turn animations off' : 'Turn animations on');
    motion.setAttribute('aria-pressed', String(!on));
    motion.disabled = reduced.matches;
    motion.title = reduced.matches ? 'Animations are disabled by your system accessibility preference' : '';
    if (!on) resetTilt();
  };
  setTheme(get('ta-theme') === 'light' ? 'light' : 'dark');
  setMotion(get('ta-motion') === 'off' ? 'off' : 'on');
  theme.addEventListener('click', () => {
    const value = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(value); set('ta-theme', value);
  });
  motion.addEventListener('click', () => {
    if (reduced.matches) return;
    const value = root.dataset.motion === 'on' ? 'off' : 'on';
    setMotion(value); set('ta-motion', value);
  });
  reduced.addEventListener('change', () => setMotion(get('ta-motion') === 'off' ? 'off' : 'on'));
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(isOpen));
  });
  links.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  hero.addEventListener('pointermove', event => {
    if (root.dataset.motion !== 'on' || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    terminal.style.setProperty('--ry', (Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1)) * 7).toFixed(2) + 'deg');
    terminal.style.setProperty('--rx', (-Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1)) * 5).toFixed(2) + 'deg');
  });
  hero.addEventListener('pointerleave', resetTilt);
  let queued = false;
  const updateScroll = () => {
    queued = false;
    const max = root.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0) + ')';
    if (root.dataset.motion === 'on' && innerWidth <= 760) {
      const r = hero.getBoundingClientRect();
      const amount = Math.max(-1, Math.min(1, (innerHeight * .5 - r.top - r.height * .5) / innerHeight));
      terminal.style.setProperty('--rx', (amount * -6).toFixed(2) + 'deg');
      terminal.style.setProperty('--ry', (amount * 5).toFixed(2) + 'deg');
    }
    let current = links[0];
    for (const link of links) {
      const target = document.querySelector(link.hash);
      if (target && target.getBoundingClientRect().top <= 120) current = link;
    }
    links.forEach(link => {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(updateScroll); } }, { passive: true });
  addEventListener('resize', updateScroll, { passive: true });
  updateScroll();
  const filters = [...document.querySelectorAll('.filter')];
  const projects = [...document.querySelectorAll('.project')];
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
    projects.forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
    updateScroll();
  }));
  const form = document.querySelector('.contact-form');
  const status = document.querySelector('#form-status');
  const submit = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
      const responsePath = new URL(response.url).pathname;
      if (!response.ok || responsePath !== '/success') throw new Error('not confirmed');
      form.reset(); status.textContent = 'Message sent successfully. Thank you!';
    } catch {
      status.textContent = 'Your message could not be sent. Please try again or reach out via LinkedIn.';
    } finally { submit.disabled = false; }
  });
  document.querySelector('#year').textContent = String(new Date().getFullYear());
})();
