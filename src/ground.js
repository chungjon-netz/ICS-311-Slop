// ======================= GROUND-UP EXPLANATIONS =======================
// GROUND[topicId] = a from-zero explanation written for students who are
// struggling: the problem, the vocabulary, the idea in plain words, a slow
// worked example, why it works, why it costs what it costs, the usual
// sticking points, and self-check questions with hidden answers.
// One source, two places: the Learn tab of each topic page (layout.js, which
// moves the words and self-checks into the Cornell cue column) and the top of
// the matching learning-path unit (course-learn-path.js). Content lives in
// ground-mt12.js, ground-mt34.js and ground-final.js.
const GROUND = {};
function groundHTML(id, skip = []){
  let g = GROUND[id]; if (!g) return '';
  g = Object.fromEntries(Object.entries(g).filter(([k]) => !skip.includes(k)));
  const sec = (t, b) => b ? `<h4>${t}</h4>${b.replace(/<table>/g, '<table class="tbl">')}` : '';
  const list = (t, xs, f) => xs && xs.length ? `<h4>${t}</h4><ul class="clean gr-list">${xs.map(f).join('')}</ul>` : '';
  return `<div class="ground">
    ${sec('What problem are we solving?', g.problem)}
    ${list('Words you need first', g.words, ([w, d]) => `<li><b>${w}:</b> ${d}</li>`)}
    ${sec('The idea in plain words', g.idea)}
    ${sec('Walk through it slowly', g.walk)}
    ${sec('Why it works', g.why)}
    ${sec('How fast, and why', g.cost)}
    ${list('Where students get stuck', g.stuck, s => `<li>${s}</li>`)}
    ${g.check && g.check.length ? `<h4>Check yourself</h4><p class="stat-label">Answer each one out loud before opening it. If you can't, reread the section above it.</p>${g.check.map(([q, a]) => `<details class="gr-q"><summary>${q}</summary><div>${a}</div></details>`).join('')}` : ''}
  </div>`;
}
