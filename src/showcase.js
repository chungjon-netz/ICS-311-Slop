// ======================= HOME SHOWCASE =======================
// The home page's editorial pieces: a live countdown to the next exam, a scrolling marquee of every
// topic, and a "Topic of the day" card (one topic per calendar day, with a quick self-check from its
// ground-up explanation). renderShowcase runs from renderHome, so scores stay current.
const EXAMS_AT = [['Midterm 1', 'mt1', [8, 9, 9, 0], 50], ['Midterm 2', 'mt2', [9, 7, 9, 0], 50], ['Midterm 3', 'mt3', [9, 28, 9, 0], 50], ['Midterm 4', 'mt4', [10, 25, 9, 0], 50], ['Final exam', 'final', [11, 18, 9, 45], 120]]
  .map(([name, id, [m, d, h, mi], len]) => ({name, id, at: new Date(YEAR, m, d, h, mi), len}));
let totdShift = 0;
function countdownText(){
  const now = new Date(), next = EXAMS_AT.find(e => now < new Date(+e.at + e.len * 6e4));
  if (!next) return ['🎉 All exams done', 'final'];
  const ms = next.at - now, when = next.at.toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'}) + ', ' + next.at.toLocaleTimeString('en-US', {hour: 'numeric', minute: '2-digit'});
  if (ms <= 0) return [`✍️ ${next.name} in progress · good luck!`, next.id];
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
  return [`⏳ ${next.name} in <b>${d ? d + 'd ' : ''}${h}h ${String(m).padStart(2, '0')}m</b> · ${when}`, next.id];
}
function renderCountdown(){
  const el = document.getElementById('final-count'); if (!el) return;
  const [html, id] = countdownText(); el.innerHTML = html; el.href = '#' + id;
}
function renderShowcase(){
  renderCountdown();
  const ids = GROUPS.flatMap(g => g.topics);
  const mq = document.getElementById('topic-marquee');
  if (mq && !mq.firstChild){
    const items = ids.map(id => { const t = TMETA[id]; return `<a class="mq-item" href="#${id}"><span class="n" style="color:${t.color}">${t.num}</span>${t.short}</a><span class="mq-sep" aria-hidden="true">✦</span>`; }).join('');
    mq.innerHTML = `<div class="mq-track"><div class="mq-set">${items}</div><div class="mq-set" aria-hidden="true">${items.replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
  }
  const box = document.getElementById('totd'); if (!box) return;
  const day = Math.floor((new Date() - new Date(YEAR, 0, 1)) / 864e5), id = ids[((day + totdShift) % ids.length + ids.length) % ids.length];
  const t = TMETA[id], s = store.byTopic[id], g = GROUND[id] || {}, q = (g.check || [])[day % Math.max(1, (g.check || []).length)];
  box.innerHTML = `<div class="totd card" style="--tc:${t.color}">
    <div class="totd-meta"><span>${totdShift ? 'Random pick' : 'Topic of the day'}</span><span class="pill">${new Date().toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}</span><span>${s && s.a ? `Your score <b>${Math.round(100 * s.c / s.a)}%</b> of ${s.a}` : 'Not practiced yet'}</span></div>
    <h2 class="totd-title"><span class="totd-num" style="color:${t.color}">${t.icon} ${t.num}</span>${t.short}</h2>
    <p class="lead">${t.blurb}</p>
    ${q ? `<details class="totd-q"><summary>⚡ Quick check: ${q[0]}</summary><div>${q[1]}</div></details>` : ''}
    <div class="row"><a class="btn primary" href="#${id}">Learn it →</a><a class="btn" href="#${id}/practice">🧠 Practice</a><button class="btn ghost" data-totd="1">🎲 Another topic</button></div></div>`;
  box.querySelector('[data-totd]').onclick = () => { totdShift = 1 + Math.floor(Math.random() * (ids.length - 1)) + totdShift; renderShowcase(); };
}
setInterval(renderCountdown, 30000);
