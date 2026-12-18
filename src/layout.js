// ======================= TOPIC PAGE LAYOUT: STUDY-HUB TABS + CORNELL NOTES =======================
// topicShell (course.js) renders a header plus hidden .tp-src parts. On first visit mountTopic turns
// them into tabs. Learn and Notes use a Cornell layout: a cue column (terms, questions, outline) on
// the left, the notes on the right, and a summary strip underneath.
const TP_TABS = [
  ['learn', '🌱', 'Learn', 'Start from zero'],
  ['notes', '📝', 'Notes', 'Course notes'],
  ['lecture', '🎓', 'Lecture', "Professor's lecture"],
  ['explore', '🔬', 'Explore', 'Step-throughs and tools'],
  ['watch', '🎬', 'Watch', 'Screencasts'],
  ['practice', '🧠', 'Practice', 'Test yourself'],
  ['all', '📜', 'Everything', 'Every section on one page']
];
const tpSeen = (() => { try { return JSON.parse(localStorage.getItem('ics311-tp-seen') || '{}'); } catch (e) { return {}; } })();
const tpSaveSeen = () => { try { localStorage.setItem('ics311-tp-seen', JSON.stringify(tpSeen)); } catch (e) {} };
const tpLast = {};

// .cn-body holds the cue column and the notes, so the sticky cue column can only travel within the
// notes' height and stops at the summary strip.
const cornell = (cue, main, sum) => `<div class="cornell"><div class="cn-body"><aside class="cn-cue" aria-label="Cues and questions">${cue}</aside><div class="cn-main">${main}</div></div>${sum ? `<section class="cn-sum" aria-label="Summary"><h3 class="cn-sum-h">📌 Summary</h3>${sum}</section>` : ''}</div>`;
const cnQs = (title, qs, cls) => qs && qs.length ? `<h4>${title}</h4>${qs.map(([q, a]) => `<details class="${cls}"><summary>${q}</summary><div>${a}</div></details>`).join('')}` : '';

function learnPanel(id){
  const G = GROUND[id] || {}, L = LEARN[id] || {}, E = L.eli5 || {};
  const cue = (G.words && G.words.length ? `<h4>🔤 Key terms</h4><p class="cn-tip">Say what each one means, then tap to check.</p>${G.words.map(([w, d]) => `<details class="cn-term"><summary>${w}</summary><div>${d}</div></details>`).join('')}` : '') +
    cnQs('❓ Check yourself', G.check, 'cn-q');
  const main = (L.goal ? `${kidNote(E.goal)}<p class="learn-goal"><b>🎯 Goal:</b> ${L.goal}</p>` : '') + groundHTML(id, ['words', 'check']);
  const sum = L.key ? `<div class="grid g2"><div>${kidNote(E.key)}<h4>🔑 Key ideas to own</h4><ol class="keys">${L.key.map(k => `<li>${k}</li>`).join('')}</ol></div>
    <div>${kidNote(E.mistakes)}<h4>⚠️ Common mistakes</h4><ul class="clean">${(L.mistakes || []).map(m => `<li>${m}</li>`).join('')}</ul></div></div>
    <p class="habit">📌 <b>Study habit:</b> ${L.habit || 'Close the page, write the key ideas from memory, then compare. Re-test yourself tomorrow and again in 3 days.'}</p>` : '';
  return cornell(cue, main, sum);
}
function notesPanel(id, src, lead){
  const L = LEARN[id] || {}, E = L.eli5 || {}, base = (typeof BASE_EXAMPLES !== 'undefined' && BASE_EXAMPLES[id]) || '';
  const sum = `${lead ? `<p><b>In one breath:</b> ${lead}</p>` : ''}${base ? `<p><b>Base example:</b> ${base}</p>` : ''}<p class="stat-label">Cover the notes, answer the recall questions from the cues, then check yourself in <b>Practice</b>.</p>`;
  const wrap = document.createElement('div');
  wrap.innerHTML = cornell(`<h4>🧭 On this page</h4><ol class="cn-outline"></ol>${kidNote(E.prompts)}${cnQs('❓ Recall questions', L.prompts, 'cn-q')}`, '', sum);
  const main = wrap.querySelector('.cn-main');
  while (src.firstChild) main.appendChild(src.firstChild);
  let hs = [...main.querySelectorAll('h2')];
  if (hs.length < 2) hs = [...main.querySelectorAll('h2, h3')].filter(h => !h.closest('.card'));
  const ol = wrap.querySelector('.cn-outline');
  if (hs.length) hs.forEach((h, i) => { h.id = h.id || `${id}-sec${i}`; ol.insertAdjacentHTML('beforeend', `<li><a href="#${id}/notes" data-jump="${h.id}">${h.textContent.replace(/^\P{L}+/u, '')}</a></li>`); });
  else ol.previousElementSibling.remove(), ol.remove();
  return wrap.firstChild;
}

function mountTopic(pg, want){
  if (!pg || !pg.querySelector(':scope > .tp-head')) return;
  const id = pg.id.slice(5);
  if (!pg.dataset.tp){
    pg.dataset.tp = 1;
    const src = k => pg.querySelector(`:scope > .tp-src[data-part="${k}"]`), has = el => el && el.textContent.trim() || (el && el.querySelector('.stepper,.tool,.qa,.video,table,img'));
    const lead = (pg.querySelector('.tp-head .lead') || {}).innerHTML || '';
    const body = {
      learn: GROUND[id] || LEARN[id] ? learnPanel(id) : null,
      notes: has(src('notes')) ? notesPanel(id, src('notes'), lead) : null,
      lecture: lectureBlock(id, true) || has(src('dive')) ? src('dive') : null,
      explore: has(src('explore')) ? src('explore') : null,
      watch: src('watch'), practice: src('practice')
    };
    const tabs = TP_TABS.filter(([k]) => k === 'all' || body[k]);
    const real = tabs.filter(([k]) => k !== 'all');
    pg.insertAdjacentHTML('beforeend', `<div class="tp-bar tts-skip"><div class="tp-tabs" role="tablist" aria-label="Topic sections">${tabs.map(([k, ic, l, d]) => `<button class="tp-tab" role="tab" id="tp-${id}-t-${k}" data-tab="${k}" aria-controls="tp-${id}-${k}" title="${d}"><span class="ic">${ic}</span>${l}<span class="ck" aria-hidden="true"></span></button>`).join('')}</div>
      <div class="tp-tools"><span class="tp-prog pill"></span><button class="btn sm primary tts-go" title="Read the open section aloud, word by word">🔊 Listen</button></div></div><div class="tp-panels"></div>`);
    const panels = pg.querySelector('.tp-panels');
    real.forEach(([k, ic, l, d], i) => {
      const p = document.createElement('div');
      p.className = 'tp-panel'; p.dataset.tab = k; p.id = `tp-${id}-${k}`; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', `tp-${id}-t-${k}`); p.hidden = true;
      p.innerHTML = `<h2 class="tp-ptitle">${ic} ${l} <span class="stat-label">· ${d}</span></h2>`;
      if (k === 'lecture') p.insertAdjacentHTML('beforeend', '<div class="tp-lec-slot"></div>');
      const b = body[k];
      if (typeof b === 'string') p.insertAdjacentHTML('beforeend', b);
      else if (b && b.classList.contains('tp-src')) while (b.firstChild) p.appendChild(b.firstChild);
      else if (b) p.appendChild(b);
      const nx = real[i + 1];
      p.insertAdjacentHTML('beforeend', `<div class="tp-next tts-skip">${i ? `<button class="btn sm ghost" data-go="${real[i - 1][0]}">← ${real[i - 1][1]} ${real[i - 1][2]}</button>` : '<span></span>'}${nx ? `<button class="btn primary" data-go="${nx[0]}">Next: ${nx[1]} ${nx[2]} →</button>` : '<a class="btn primary" href="#practice">🎯 Practice Arena →</a>'}</div>`);
      panels.appendChild(p);
    });
    pg.querySelectorAll(':scope > .tp-src').forEach(el => el.remove());
    const bar = pg.querySelector('.tp-tabs');
    bar.addEventListener('click', e => { const b = e.target.closest('.tp-tab'); if (b) tpShow(pg, b.dataset.tab, true); });
    bar.addEventListener('keydown', e => {
      const bs = [...bar.querySelectorAll('.tp-tab')], i = bs.indexOf(document.activeElement), d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
      if (i < 0 || !d) return; e.preventDefault(); const b = bs[(i + d + bs.length) % bs.length]; b.focus(); tpShow(pg, b.dataset.tab, true);
    });
    pg.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g){ tpShow(pg, g.dataset.go, true); return; }
      const j = e.target.closest('[data-jump]'); if (j){ e.preventDefault(); const h = document.getElementById(j.dataset.jump); h && h.scrollIntoView({behavior: 'smooth', block: 'start'}); }
    });
    pg.querySelector('.tts-go').addEventListener('click', () => TTS.start());
  }
  const ok = k => pg.querySelector(`.tp-tab[data-tab="${k}"]`);
  tpShow(pg, ok(want) ? want : ok(tpLast[id]) ? tpLast[id] : 'learn');
}
function tpShow(pg, tab, user){
  const id = pg.id.slice(5);
  pg.classList.toggle('tp-all', tab === 'all');
  pg.querySelectorAll('.tp-tab').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  pg.querySelectorAll('.tp-panel').forEach(p => p.hidden = tab !== 'all' && p.dataset.tab !== tab);
  tpLast[id] = tab;
  const tb = pg.querySelector('.tp-bar'); if (tb.offsetHeight) pg.style.setProperty('--tp-bar-h', tb.offsetHeight + 'px');
  if (tab !== 'all'){ (tpSeen[id] = tpSeen[id] || {})[tab] = 1; tpSaveSeen(); }
  const seen = tpSeen[id] || {}, tabs = [...pg.querySelectorAll('.tp-tab')].filter(b => b.dataset.tab !== 'all');
  tabs.forEach(b => { b.classList.toggle('seen', !!seen[b.dataset.tab]); b.querySelector('.ck').textContent = seen[b.dataset.tab] ? '✓' : ''; });
  const n = tabs.filter(b => seen[b.dataset.tab]).length;
  pg.querySelector('.tp-prog').textContent = n === tabs.length ? '✅ All sections visited' : `${n}/${tabs.length} sections visited`;
  MOTION.reveal(pg.querySelector('.tp-panels'));
  if (!user) return;
  TTS.stop();
  history.replaceState(null, '', `#${id}${tab === 'learn' ? '' : '/' + tab}`);
  const top = pg.querySelector('.tp-panels').getBoundingClientRect().top - pg.querySelector('.tp-bar').offsetHeight - 8;
  if (top < 0) window.scrollBy({top, behavior: 'smooth'});
}
