// ======================= MOTION =======================
// Light, compositor-friendly motion (opacity/transform only, no per-frame JS while scrolling or
// moving the mouse):
//  - scroll reveals: small cards and headings rise in once as they enter the viewport. Tall blocks
//    (notes panels, long cards) are left alone, since animating a huge layer is what causes jank
//    and leftover paint. Content is only hidden while an IntersectionObserver is watching it, and the
//    classes are removed after the reveal so nothing stays on its own layer;
//  - page titles slide up word by word, then the original markup is restored;
//  - stat numbers count up;
//  - the scroll-progress bar is a CSS scroll-driven animation where supported (no scroll listener);
//  - the home marquee only runs while it is on screen.
// Hover effects are pure CSS. Everything is skipped when the reader asks for reduced motion.
const MOTION = (() => {
  const ok = !!window.IntersectionObserver && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (ok) document.documentElement.classList.add('motion');
  // A grid is revealed as one block (one animating element instead of one per card); cards inside
  // a revealed grid are skipped. Tall grids fall through to their cards.
  const RV = ':is(.grid, .card, .chain-step, .vcard, .callout, .sec-head, .hero > :not(h1)):not([data-rv])';
  // Each observer callback reveals its batch in one style pass and cleans it up in one more.
  const io = ok && new IntersectionObserver(es => {
    const els = es.filter(e => e.isIntersecting).map(e => e.target); if (!els.length) return;
    els.forEach((el, i) => { io.unobserve(el); el.style.transitionDelay = Math.min(i, 5) * 60 + 'ms'; el.classList.add('in'); });
    setTimeout(() => els.forEach(el => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }), 1000);
  }, {rootMargin: '0px 0px -5% 0px', threshold: 0});
  function reveal(root){
    if (!ok || !root) return;
    const max = innerHeight * 0.9, batch = [];
    root.querySelectorAll(RV).forEach(el => {
      el.dataset.rv = 1;
      if (el.parentElement.closest('.rv, .qa, .tts-bar, .cornell')) return;
      batch.push(el);
    });
    // Measure first, then write, so the scan costs one layout instead of one per element.
    const h = batch.map(el => el.offsetHeight), chosen = new Set();
    batch.forEach((el, i) => {
      if (!h[i]){ delete el.dataset.rv; return; }
      if (h[i] > max) return;
      for (let p = el.parentElement; p && p !== root; p = p.parentElement) if (chosen.has(p)) return;
      chosen.add(el); el.classList.add('rv'); io.observe(el);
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
    clearTimeout(h._t); h._t = setTimeout(() => { h.innerHTML = h._orig; h.classList.remove('split-go'); }, 1000 + i * 50);
  }
  function countUp(root){
    if (!ok || !root) return;
    root.querySelectorAll('.stat').forEach(el => {
      const m = el.textContent.match(/^(\d+)(.*)$/); if (!m || +m[1] === 0) return;
      const to = +m[1], rest = m[2], t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 800); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + rest; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  function page(pg){
    if (!ok || !pg) return;
    // The giant home headline rises as one block: splitting it puts each huge gradient word on its
    // own GPU layer, which measured as a 100+ ms GPU stall. Normal-size titles keep the word reveal.
    const h = pg.querySelector('h1');
    if (h && h.classList.contains('display')){ h.classList.remove('rise'); void h.offsetWidth; h.classList.add('rise'); setTimeout(() => h.classList.remove('rise'), 1000); }
    else splitTitle(h);
    reveal(pg); countUp(pg);
  }
  // Scroll progress: CSS scroll-timeline when available, otherwise one passive rAF-throttled listener.
  document.body.insertAdjacentHTML('afterbegin', '<div class="scroll-prog" aria-hidden="true"></div>');
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'))){
    const bar = document.querySelector('.scroll-prog'); let sraf = 0;
    addEventListener('scroll', () => { if (!sraf) sraf = requestAnimationFrame(() => { sraf = 0; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }); }, {passive: true});
  }
  // The marquee animates only while visible, so it never costs frames on other parts of the page.
  if (window.IntersectionObserver){
    const mio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('mq-on', e.isIntersecting)));
    const watch = () => document.querySelectorAll('.marquee:not([data-mq])').forEach(m => { m.dataset.mq = 1; mio.observe(m); });
    watch(); addEventListener('hashchange', watch);
  }
  return {page, reveal, ok};
})();
