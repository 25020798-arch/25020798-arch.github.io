/* The Gu of the interface: side bar icons, the spider theme switch and the Spring Autumn Cicada. */
const Skin = (() => {
  const GU = {
  home:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/>',
  tam:'<path d="M4 16c0-3 2-4 4-4 0-3 2-4.5 4-4.5S16 9 16 12c2.5 0 4 1.5 4 4"/><path d="M4 16h16M8 12v4M12 8v8M16 12v4"/><path d="M19 8l1.5-2M17 7l.3-2.5"/>',
  giap:'<path d="M12 7c4 0 6 3 6 7s-2.5 7-6 7-6-3-6-7 2-7 6-7z"/><path d="M12 7v14M9 8c0-2 1-3 3-3s3 1 3 3M10 5L8 3M14 5l2-2M6 12l-3-2M6 16H3M18 12l3-2M18 16h3"/>',
  bocap:'<path d="M9 13c0-2 1.3-3 3-3s3 1 3 3v3c0 2-1.300 3-3 3s-3-1-3-3z"/><path d="M12 19c0 2 3 3 5 1.500s2-4 0-5M9 12L6 10V6M15 12l3-2V6M4.500 6L6 4l1.5 2M16.5 6L18 4l1.500 2M9 15l-4 1M9 17l-3 3"/>',
  ret:'<path d="M7 19c-2-3 0-5 3-6s5-3 4-6"/><circle cx="14.500" cy="5.500" r="2"/><path d="M13 3.500L11.500 2M16 3.500L17.500 2M13 10l3 1M11.500 12l3 2M8 14l-3-1M6.500 16.500l-3 .5M9 14l1 3M7 18l1 3M14 8.500l-3-1"/>',
  nga:'<path d="M12 8v12M12 10C9 4 2 4 3 10c.5 3 4 4 9 2M12 10c3-6 10-6 9 0-.5 3-4 4-9 2M12 13c-4 0-7 3-5 6 1.500 1.500 4 0 5-4M12 13c4 0 7 3 5 6-1.500 1.500-4 0-5-4M10.500 6L9 3M13.500 6L15 3"/>',
  boss:'<path d="M12 9v12M9.500 8c0-1.500 1-2.500 2.500-2.500s2.500 1 2.500 2.500L12 10z"/><path d="M9.500 7C6 7 4 5 4 3M14.500 7C18 7 20 5 20 3M4 3l3 2M20 3l-3 2M12 13l-5 1-2 5M12 13l5 1 2 5M12 17l-3 4M12 17l3 4"/>',
  kien:'<circle cx="12" cy="5" r="2"/><circle cx="12" cy="11" r="2.200"/><ellipse cx="12" cy="17.500" rx="3.500" ry="4"/><path d="M11 3.500L8.500 2M13 3.500L15.500 2M10 10L6 8 4 9M14 10l4-2 2 1M10 12l-4 1-2 3M14 12l4 1 2 3M10 13l-2 5-3 3M14 13l2 5 3 3"/>',
  ong:'<ellipse cx="12" cy="14" rx="4.500" ry="6.500"/><path d="M8 12h8M7.800 16h8.400M12 20.500V23M10 8L8 4M14 8l2-4M9 10C5 6 2 8 3 11s4 2 5 1M15 10c4-4 7-2 6 1s-4 2-5 1"/>'
};
  const gu = k => `<svg class="guico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GU[k] || GU.home}</svg>`;

  /* a circle opening from the pressed point */
  function reveal(el, change) {
    if (!document.startViewTransition || document.hidden || matchMedia('(prefers-reduced-motion:reduce)').matches) { change(); return; }
    const b = el.getBoundingClientRect(), r = document.documentElement;
    r.style.setProperty('--vx', b.left + b.width / 2 + 'px');
    r.style.setProperty('--vy', b.top + b.height / 2 + 'px');
    document.startViewTransition(change);
  }

  /* spider: middle = follow the system, drag to the white end = light, the black end = dark */
  const MODES = ['light', 'system', 'dark'];
  const el = document.getElementById('theme'), bug = el.querySelector('.bug'), system = matchMedia('(prefers-color-scheme: dark)');
  const NAME = { light: ['Sáng', 'Light', '浅色'], system: ['Theo máy', 'System', '跟随系统'], dark: ['Tối', 'Dark', '深色'] };
  let cur = 'system', label = () => {}, x0 = null, moved = 0, stop;
  try { const s = localStorage.getItem('cvk-theme'); if (NAME[s]) cur = s; } catch (e) {}
  const apply = () => { document.documentElement.dataset.theme = cur === 'system' ? (system.matches ? 'dark' : 'light') : cur; };
  function paint() {
    el.dataset.mode = cur;
    el.setAttribute('aria-valuenow', MODES.indexOf(cur));
    label(NAME[cur]);
  }
  function walk() {
    el.classList.add('walking');
    clearTimeout(stop);
    stop = setTimeout(() => el.classList.remove('walking'), 900);
  }
  function set(m) {
    walk();
    if (m === cur) { paint(); return; }
    reveal(el, () => { cur = m; apply(); paint(); });
    try { if (m === 'system') localStorage.removeItem('cvk-theme'); else localStorage.setItem('cvk-theme', m); } catch (e) {}
  }
  const release = () => { x0 = null; el.classList.remove('drag'); bug.style.translate = ''; bug.style.rotate = ''; };
  el.addEventListener('pointerdown', e => { x0 = e.clientX; moved = 0; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
  el.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const d = e.clientX - x0, at = Math.max(-34, Math.min(34, (MODES.indexOf(cur) - 1) * 34 + d));
    moved = Math.max(moved, Math.abs(d));
    bug.style.translate = at + 'px 0';
    bug.style.rotate = (at / 34 * 90) + 'deg';
    el.dataset.mode = at < -17 ? 'light' : at > 17 ? 'dark' : 'system';
    walk();
  });
  el.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const b = el.getBoundingClientRect(), at = (MODES.indexOf(cur) - 1) * 34 + e.clientX - x0;
    const p = (e.clientX - b.left) / b.width;
    const m = moved < 5 ? (p < .34 ? 'light' : p > .66 ? 'dark' : 'system') : (at < -17 ? 'light' : at > 17 ? 'dark' : 'system');
    release();
    set(m);
  });
  el.addEventListener('pointercancel', () => { release(); paint(); });
  el.addEventListener('keydown', e => {
    const i = MODES.indexOf(cur);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') set(MODES[Math.max(0, i - 1)]);
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') set(MODES[Math.min(2, i + 1)]);
    else if (e.key === 'Home') set('system');
    else return;
    e.preventDefault();
  });
  system.addEventListener('change', apply);
  apply();

  return { gu, reveal, labels(fn) { label = fn; paint(); } };
})();
