/* Shared navigation, motion and interactions for the AeroShield concept site. */
const iconPaths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  drop: '<path d="M12 2.5c-2.8 4.1-7 8.5-7 13a7 7 0 0 0 14 0c0-4.5-4.2-8.9-7-13Z"/><path d="M8 15.5a4 4 0 0 0 4 4"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>',
  shield: '<path d="m12 2 8 3.5v6.3c0 4.5-3.3 7.8-8 10.2-4.7-2.4-8-5.7-8-10.2V5.5L12 2Z"/><path d="m8.5 12 2.4 2.5 4.7-5"/>',
  battery: '<rect x="2" y="6" width="17" height="12" rx="2"/><path d="M22 10v4M6 10v4m4-4v4m4-4v4"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/><circle cx="12" cy="12" r="1"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>'
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ''}</svg>`;
}
const mark = `<svg viewBox="0 0 40 44" fill="none" aria-hidden="true">
  <path d="M20 2 37 8v13c0 9-7 15-17 21C10 36 3 30 3 21V8L20 2Z" stroke="currentColor" stroke-width="1.8"/>
  <path d="m9 28 10-17h3l9 17h-5l-5.5-11L14 28H9Z" fill="currentColor"/>
  <path d="m7 30 26-9" stroke="#48dce7" stroke-width="1.5"/>
</svg>`;
const brand = `<a class="brand" href="#.html" aria-label="AeroShield home"><span class="brand-mark">${mark}</span><span class="brand-name">Aero<em>Shield</em></span></a>`;
const pages = [
  ['overview', 'Overview', '#.html'],
  ['technology', 'Technology', 'technology.html'],
  ['lineup', 'Lineup', 'lineup.html'],
  ['roadmap', 'Roadmap', 'roadmap.html']
];
const currentPage = document.body.dataset.page;
document.querySelector('#site-header').innerHTML = `<header class="site-header">
  <div class="header-inner shell">
    ${brand}
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      ${pages.map(([id, label, href]) => `<a href="${href}" ${id === currentPage ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
    <a class="header-action" href="lineup.html">Explore lineup <span data-icon="diagonal"></span></a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav"><span data-icon="menu"></span></button>
  </div>
</header>`;
document.querySelector('#site-footer').innerHTML = `<footer class="site-footer">
  <div class="footer-inner shell">
    ${brand}
    <span class="footer-note">AEROSHIELD / STUDENT PRODUCT CONCEPT</span>
    <div class="footer-links"><button class="cursor-toggle" type="button" hidden>Cursor effects: on</button><a href="roadmap.html">Roadmap</a></div>
  </div>
</footer>`;
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menuButton.querySelector('[data-icon]').innerHTML = icon(open ? 'close' : 'menu');
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
document.addEventListener('click', e => { if (!e.target.closest('.site-header')) setMenu(false); });

const conditions = {
  dry: ['Dry weather', 'Umbrella on standby', 'Sensors monitor conditions. The umbrella stays on standby.'],
  rain: ['Rain detected', 'Deployment requested', 'Moisture is detected. With safe movement and wind conditions, the umbrella can open.'],
  moving: ['Moving vehicle', 'Deployment paused', 'Motion checks identify vehicle travel. Automatic opening is paused for safety.'],
  wind: ['High wind', 'Deployment paused', 'Strong wind can make opening unsafe. The concept keeps the umbrella on standby.']
};
document.querySelectorAll('.condition').forEach(button => {
  button.addEventListener('click', () => {
    const state = button.dataset.condition;
    const [condition, system, response] = conditions[state];
    document.querySelectorAll('.condition').forEach(other => {
      const selected = other === button;
      other.classList.toggle('active', selected);
      other.setAttribute('aria-pressed', String(selected));
    });
    document.querySelector('#sim-screen').dataset.state = state;
    document.querySelector('#condition-readout').textContent = condition;
    document.querySelector('#system-readout').textContent = system;
    document.querySelector('#response-text').textContent = response;
  });
});

// Clicking a module triggers a pop and a one-minute rain scene.
const stormAnnouncement = document.createElement('div');
stormAnnouncement.className = 'sr-only';
stormAnnouncement.setAttribute('role', 'status');
document.body.append(stormAnnouncement);
let stormTimer;
const popTimers = new WeakMap();
document.querySelectorAll('.umbrella-trigger, .hero-product').forEach(button => {
  button.title = 'Click for rain effect';
  button.addEventListener('click', () => {
    clearTimeout(stormTimer);
    clearTimeout(popTimers.get(button));
    button.classList.remove('is-popping');
    void button.offsetWidth;
    button.classList.add('is-popping');
    popTimers.set(button, setTimeout(() => button.classList.remove('is-popping'), 850));
    document.body.classList.add('storm-mode');
    stormAnnouncement.textContent = 'Rain effect activated for one minute.';
    stormTimer = setTimeout(() => {
      document.body.classList.remove('storm-mode');
      stormAnnouncement.textContent = 'Rain effect ended.';
    }, 60000);
  });
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.documentElement.classList.add('motion-ready');
}

// The pointer enhancement is limited to devices with a fine pointer.
const finePointer = window.matchMedia('(pointer: fine)');
const cursorToggle = document.querySelector('.cursor-toggle');
let cursorEnabled = false;
let cursorPreference = true;
try { cursorPreference = localStorage.getItem('aero-cursor') !== 'off'; } catch {}
const core = document.createElement('div');
core.className = 'cursor-core';
core.setAttribute('aria-hidden', 'true');
document.body.append(core);
const trails = Array.from({ length: 7 }, () => {
  const el = document.createElement('div');
  el.className = 'cursor-trail';
  el.setAttribute('aria-hidden', 'true');
  document.body.append(el);
  return { el, x: 0, y: 0 };
});
let pointerX = 0, pointerY = 0, pointerVisible = false, frame = 0;
function renderCursor() {
  frame = 0;
  if (!cursorEnabled || !pointerVisible) return;
  core.style.left = pointerX + 'px';
  core.style.top = pointerY + 'px';
  core.style.transform = 'translate(-50%, -50%)';
  core.style.opacity = '1';
  let x = pointerX, y = pointerY;
  trails.forEach((trail, index) => {
    trail.x += (x - trail.x) * 0.42;
    trail.y += (y - trail.y) * 0.42;
    trail.el.style.left = trail.x + 'px';
    trail.el.style.top = trail.y + 'px';
    trail.el.style.opacity = String((1 - index / trails.length) * 0.52);
    trail.el.style.transform = `translate(-50%, -50%) scale(${1 - index / 9})`;
    x = trail.x; y = trail.y;
  });
  frame = requestAnimationFrame(renderCursor);
}
function hideCursor() {
  pointerVisible = false;
  core.style.opacity = '0';
  trails.forEach(t => { t.el.style.opacity = '0'; });
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}
function updateCursorMode() {
  cursorEnabled = finePointer.matches && !reducedMotion.matches && cursorPreference;
  document.body.classList.toggle('custom-cursor', cursorEnabled);
  cursorToggle.hidden = !finePointer.matches || reducedMotion.matches;
  cursorToggle.textContent = 'Cursor effects: ' + (cursorEnabled ? 'on' : 'off');
  if (!cursorEnabled) hideCursor();
}
document.addEventListener('pointermove', e => {
  if (!cursorEnabled || e.pointerType === 'touch') return;
  pointerX = e.clientX; pointerY = e.clientY;
  if (!pointerVisible) trails.forEach(t => { t.x = pointerX; t.y = pointerY; });
  pointerVisible = true;
  core.classList.toggle('is-hover', !!e.target.closest('a, button, summary'));
  if (!frame) frame = requestAnimationFrame(renderCursor);
});
document.documentElement.addEventListener('pointerleave', hideCursor);
window.addEventListener('blur', hideCursor);
cursorToggle.addEventListener('click', () => {
  cursorPreference = !cursorPreference;
  try { localStorage.setItem('aero-cursor', cursorPreference ? 'on' : 'off'); } catch {}
  updateCursorMode();
});
finePointer.addEventListener('change', updateCursorMode);
reducedMotion.addEventListener('change', updateCursorMode);
updateCursorMode();
