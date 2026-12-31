document.documentElement.classList.add('js');
const t = document.querySelector('.nav__toggle'), menu = document.getElementById('menu');
const set = (o) => { menu.classList.toggle('open', o); t.setAttribute('aria-expanded', o); };
t.addEventListener('click', () => set(!menu.classList.contains('open')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); t.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) set(false); });
// the panda on the stage takes on the mood of whichever act fills the screen
const star = document.querySelector('.stage .panda');
if (star) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) star.dataset.mood = e.target.dataset.act; }), { rootMargin: '-50% 0px -49% 0px' }); document.querySelectorAll('[data-act]').forEach((a) => io.observe(a)); }
// and it looks at you
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const eyes = [...document.querySelectorAll('.stage .panda, .head__panda')]; let q = 0;
  addEventListener('pointermove', (e) => { if (q) return; q = requestAnimationFrame(() => { q = 0; eyes.forEach((p) => { const b = p.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height * 0.6, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 200) * 8; p.style.setProperty('--lx', (x / d * k).toFixed(1) + 'px'); p.style.setProperty('--ly', (y / d * k).toFixed(1) + 'px'); }); }); }, { passive: true });
}
