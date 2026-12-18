// ======================= MOTION =======================
// Awwwards-style motion, kept cheap (transform/opacity only) and fail-safe:
//  - scroll reveals: cards and headings rise in as they enter the viewport. Content is only hidden
//    once an IntersectionObserver is watching it, and the classes are removed after the reveal so
//    hover effects and later re-renders are untouched;
//  - page titles slide up word by word, then the original markup is restored;
//  - page and tab changes fade in, stat numbers count up, cards follow the pointer with a soft
//    spotlight, primary buttons lean toward the cursor, and a thin bar shows scroll progress.
// Everything is skipped when the reader asks for reduced motion.
const MOTION = (() => {
  const ok = !!window.IntersectionObserver && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const fine = !!(window.matchMedia && matchMedia('(pointer: fine)').matches);
  if (ok) document.documentElement.classList.add('motion');
  const RV = ':is(.card, .tp-head, .chain-step, .vcard, .callout, .wk-head, .sec-head, .marquee, .cornell, .hero > :not(h1)):not([data-rv])';
  const done = el => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); };
  const io = ok && new IntersectionObserver(es => {
    let i = 0;
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; io.unobserve(el);
      el.style.setProperty('--d', Math.min(i++, 6) * 70 + 'ms'); el.classList.add('in');
      el.addEventListener('transitionend', () => done(el), {once: true}); setTimeout(() => done(el), 1600);
    });
  }, {rootMargin: '0px 0px -6% 0px', threshold: 0});
  function reveal(root){
    if (!ok || !root) return;
    root.querySelectorAll(RV).forEach(el => {
      el.dataset.rv = 1;
      if (el.parentElement.closest('.rv, .qa, .tts-bar')) return;
      el.classList.add('rv'); io.observe(el);
    });
  }
  // Wrap each word (and each word of a gradient phrase) so it can slide up out of a clipping box.
  function splitTitle(h){
    if (!ok || !h) return;
    if (h._orig == null) h._orig = h.innerHTML;
    h.innerHTML = h._orig;
    let i = 0;
    const word = (w, cls) => { const o = document.createElement('span'), s = document.createElement('span'); o.className = 'sw'; s.className = cls || ''; s.textContent = w; s.style.setProperty('--i', i++); o.append(s); return o; };
    const words = (text, cls) => { const f = document.createDocumentFragment(); text.split(/(\s+)/).forEach(p => p && f.append(/^\s+$/.test(p) ? p : word(p, cls))); return f; };
    [...h.childNodes].forEach(n => {
      if (n.nodeType === 3) n.replaceWith(words(n.data));
      else if (n.nodeType === 1 && n.tagName !== 'BR'){ const t = n.textContent; n.textContent = ''; n.append(words(t, n.classList.contains('grad') ? 'gw' : '')); }
    });
    h.classList.remove('split-go'); void h.offsetWidth; h.classList.add('split-go');
    clearTimeout(h._t); h._t = setTimeout(() => { h.innerHTML = h._orig; h.classList.remove('split-go'); }, 1100 + i * 55);
  }
  function countUp(root){
    if (!ok || !root) return;
    root.querySelectorAll('.stat').forEach(el => {
      const m = el.textContent.match(/^(\d+)(.*)$/); if (!m || +m[1] === 0) return;
      const to = +m[1], rest = m[2], t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + rest; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function page(pg){
    if (!ok || !pg) return;
    pg.classList.remove('pg-in'); void pg.offsetWidth; pg.classList.add('pg-in');
    splitTitle(pg.querySelector('h1')); reveal(pg); countUp(pg);
  }
  if (ok){
    // Pointer spotlight on cards and the magnetic lean on primary buttons (mouse only).
    let raf = 0, ev = null;
    if (fine) document.addEventListener('pointermove', e => { ev = e; if (!raf) raf = requestAnimationFrame(() => {
      raf = 0; const t = ev.target.closest ? ev.target : null; if (!t) return;
      const c = t.closest('.topic-card, .totd, .tp-head, .hero');
      if (c){ const r = c.getBoundingClientRect(); c.style.setProperty('--mx', ev.clientX - r.left + 'px'); c.style.setProperty('--my', ev.clientY - r.top + 'px'); }
      const b = t.closest('.btn.primary');
      if (b){ const r = b.getBoundingClientRect(); b.style.translate = `${((ev.clientX - r.left) / r.width - 0.5) * 8}px ${((ev.clientY - r.top) / r.height - 0.5) * 6}px`; }
    }); }, {passive: true});
    document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn.primary'); if (b && !b.contains(e.relatedTarget)) b.style.translate = ''; });
    // Scroll progress bar.
    document.body.insertAdjacentHTML('afterbegin', '<div class="scroll-prog" aria-hidden="true"></div>');
    const bar = document.querySelector('.scroll-prog'); let sraf = 0;
    addEventListener('scroll', () => { if (!sraf) sraf = requestAnimationFrame(() => { sraf = 0; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }); }, {passive: true});
  }
  return {page, reveal, ok};
})();
