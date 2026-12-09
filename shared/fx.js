// 21st.dev-style micro-interactions in vanilla JS: scroll reveal, number ticker,
// spotlight card, magnetic button. All respect prefers-reduced-motion.
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

function initFx(root = document) {
  // Scroll reveal: [data-reveal] (optional data-delay in ms)
  const hidden = ['opacity-0', 'translate-y-6', 'blur-[2px]'];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.remove(...hidden);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  root.querySelectorAll('[data-reveal]').forEach((el) => {
    if (REDUCED) return;
    const d = +el.dataset.delay || 0;
    el.classList.add(...hidden, 'transition-all', 'duration-700', 'ease-out', d ? `delay-[${d}ms]` : 'delay-0');
    io.observe(el);
  });

  // Number ticker: [data-count] with data-prefix / data-suffix
  const tick = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      tick.unobserve(e.target);
      const el = e.target, to = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      if (REDUCED) { el.textContent = pre + to + suf; return; }
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 4);
        el.textContent = pre + Math.round(to * eased) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  root.querySelectorAll('[data-count]').forEach((el) => tick.observe(el));

  // Spotlight: [data-spot] sets --x/--y for a radial-gradient child
  root.querySelectorAll('[data-spot]').forEach((el) => {
    el.addEventListener('pointermove', (ev) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${ev.clientX - r.left}px`);
      el.style.setProperty('--y', `${ev.clientY - r.top}px`);
    });
  });

  // Magnetic: [data-magnet]
  if (!REDUCED && matchMedia('(pointer: fine)').matches) {
    root.querySelectorAll('[data-magnet]').forEach((el) => {
      el.classList.add('transition-transform', 'duration-200', 'ease-out');
      el.addEventListener('pointermove', (ev) => {
        const r = el.getBoundingClientRect();
        const x = (ev.clientX - r.left - r.width / 2) * 0.25, y = (ev.clientY - r.top - r.height / 2) * 0.35;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }
}
