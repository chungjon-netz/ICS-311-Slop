// ======================= READ ALOUD (TTS) =======================
// Reads the visible content (the open topic tab, or the current page) word for word and highlights
// each word as it is spoken. Every engine is free, needs no account or key, and keeps the text on
// the student's device:
//  - piper (default, "Natural voice"): Piper VITS (MIT) via vits-web (MIT) with the en_US LJ Speech
//    voice, trained on the public-domain LJ Speech recordings. ~64 MB once; ~2.5x faster than real time.
//  - kokoro ("Studio voice"): Kokoro-82M (Apache-2.0 weights, trained only on public-domain and
//    permissively licensed audio) via kokoro-js (Apache-2.0). More lifelike but CPU-heavy: about 2x
//    slower than real time per worker. ~90 MB once.
//  - web: the browser's built-in speechSynthesis voices. Instant, and the fallback if a model fails.
// Downloads come from jsDelivr and Hugging Face and are cached by the browser for next time.
const TTS = (() => {
  const KOKORO_JS = 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js', KOKORO_MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX';
  const PIPER_JS = 'https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm', PIPER_VOICE = 'en_US-ljspeech-medium';
  const KVOICES = [['af_heart', 'Heart · US female (best)'], ['af_bella', 'Bella · US female'], ['af_nicole', 'Nicole · US female, soft'], ['af_sarah', 'Sarah · US female'], ['am_michael', 'Michael · US male'],
    ['am_fenrir', 'Fenrir · US male'], ['am_puck', 'Puck · US male'], ['bf_emma', 'Emma · UK female'], ['bm_george', 'George · UK male'], ['bm_fable', 'Fable · UK male']];
  const NAMES = {piper: 'Natural voice', kokoro: 'Studio voice', web: 'Browser voice'}, SIZE = {piper: 'about 64 MB', kokoro: 'about 90 MB'};
  const get = k => { try { return localStorage.getItem('ics311-tts-' + k) || ''; } catch (e) { return ''; } };
  const put = (k, v) => { try { v ? localStorage.setItem('ics311-tts-' + k, v) : localStorage.removeItem('ics311-tts-' + k); } catch (e) {} };
  const cfg = {kvoice: get('kvoice') || 'af_heart', engine: get('engine') || 'piper', bvoice: get('bvoice'), rate: +get('rate') || 1};
  if (!NAMES[cfg.engine]) cfg.engine = cfg.engine === 'browser' ? 'web' : 'piper';
  const WEB = 'speechSynthesis' in window, HL = !!(window.CSS && CSS.highlights && window.Highlight), CAN_N = !!(window.Worker && window.WebAssembly);
  const down = {piper: '', kokoro: ''};   // why an engine was switched off for this session
  const engine = () => { let e = cfg.engine; if (e === 'kokoro' && (!CAN_N || down.kokoro)) e = 'piper'; if (e === 'piper' && (!CAN_N || down.piper)) e = 'web'; return e; };

  // ---------- 1. collect the words that are on screen ----------
  const SKIP = 'script,style,svg,button,select,input,textarea,iframe,canvas,noscript,.video,.tts-skip';
  const shown = el => {
    if (el.checkVisibility ? !el.checkVisibility() : !el.getClientRects().length) return false;
    for (let d = el.parentElement && el.parentElement.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')){
      const s = d.querySelector(':scope > summary');
      if (!d.open && !(s && s.contains(el))) return false;
    }
    return true;
  };
  const blockOf = (n, root, memo) => {
    for (let el = n.parentElement; el && el !== root; el = el.parentElement){
      if (!memo.has(el)) memo.set(el, !getComputedStyle(el).display.startsWith('inline'));
      if (memo.get(el)) return el;
    }
    return root;
  };
  function collect(root){
    const blocks = [], memo = new Map(); let cur = null, last = null;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode: n => n.nodeType === 1
      ? (n.matches(SKIP) || !shown(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP)
      : (/\S/.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP)});
    for (let n; (n = tw.nextNode());){
      const b = blockOf(n, root, memo);
      if (!cur || cur.el !== b){ blocks.push(cur = {el: b, words: [], pre: !!b.closest('pre')}); last = null; }
      const re = /\S+/g, d = n.data; let m, end = 0;
      while ((m = re.exec(d))){
        const gap = m.index ? d.slice(end, m.index) : last ? last.data.match(/\s*$/)[0] : ' ';
        cur.words.push({node: n, s: m.index, e: m.index + m[0].length, raw: m[0], glue: !gap && cur.words.length > 0, brk: cur.pre && gap.includes('\n')});
        end = m.index + m[0].length;
      }
      last = n;
    }
    // Cornell layouts: read the notes and summary first, then the cue column's prompts.
    const out = blocks.filter(b => b.words.length), cue = b => b.el.closest('.cn-cue');
    root.querySelectorAll('.cornell').forEach(cn => {
      const cues = out.filter(b => cn.contains(b.el) && cue(b)); if (!cues.length) return;
      out.splice(0, out.length, ...out.filter(b => !cues.includes(b)));
      let at = -1; out.forEach((b, i) => { if (cn.contains(b.el)) at = i; });
      out.splice(at + 1, 0, ...cues);
    });
    return out;
  }

  // ---------- 2. turn symbols into words a voice can say ----------
  const SAY = {'Θ': ' theta ', 'θ': ' theta ', 'Ω': ' omega ', 'ω': ' omega ', 'α': ' alpha ', 'β': ' beta ', 'δ': ' delta ', 'Δ': ' delta ', 'φ': ' phi ', 'π': ' pi ', 'λ': ' lambda ', 'ε': ' epsilon ',
    'Σ': ' sum ', '∑': ' sum ', '√': ' square root of ', '∞': ' infinity ', '≤': ' at most ', '≥': ' at least ', '≠': ' not equal to ', '≈': ' approximately ', '→': ' to ', '←': ' gets ', '⇒': ' implies ',
    '⇝': ' reaches ', '∈': ' in ', '∉': ' not in ', '∪': ' union ', '∩': ' intersect ', '∅': ' empty set ', '×': ' times ', '·': ' times ', '−': ' minus ', '–': ' to ', '—': ', ', '…': '... ',
    '⌊': ' floor of ', '⌈': ' ceiling of ', '²': ' squared ', '³': ' cubed ', 'ⁿ': ' to the n ', 'ᵀ': ' transpose ', '′': ' prime ', '=': ' equals ', '<': ' less than ', '>': ' greater than ', '+': ' plus ', '^': ' to the ', '_': ' sub '};
  '₀₁₂₃₄₅₆₇₈₉'.split('').forEach((c, i) => SAY[c] = String(i));
  const SYM = new RegExp('[' + Object.keys(SAY).join('').replace(/[\]\\^-]/g, '\\$&') + '⌋⌉✓✗↗⟨⟩∎|•]', 'g');
  const say = raw => /^[·|—–•]$/.test(raw) ? ',' : raw.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, '').replace(SYM, c => SAY[c] || ' ').replace(/\s+/g, ' ').trim();

  // ---------- 3. group words into requests ----------
  function chunkify(blocks, from, eng){
    const out = []; let c = null;
    const lim = () => eng === 'kokoro' ? (out.length > 1 ? 200 : 90) : eng === 'piper' ? (out.length > 1 ? 320 : 140) : 240;
    const open = () => out.push(c = {text: '', words: [], starts: []});
    for (let bi = from; bi < blocks.length; bi++){
      if (!c || c.text.length >= lim()) open();
      blocks[bi].words.forEach(w => {
        const sp = say(w.raw); if (!sp) return;
        if (c.text.length > lim() * 2.5 || (c.text.length > lim() * 1.5 && /[.;:!?,]$/.test(c.text))) open();
        c.text += !c.text ? '' : w.brk ? '. ' : w.glue ? '' : ' ';
        c.words.push({...w, bi}); c.starts.push(c.text.length); c.text += sp;
      });
      if (c.text && !/[.!?:;,]$/.test(c.text)) c.text += '.';
    }
    return out.filter(x => x.words.length);
  }
  const firstAfter = (a, t) => { let lo = 0, hi = a.length; while (lo < hi){ const m = (lo + hi) >> 1; if (a[m] <= t) lo = m + 1; else hi = m; } return lo; };

  // ---------- 4. play ----------
  let root = null, blocks = [], chunks = [], gen = 0, state = 'idle', ctx = null, src = null, raf = 0, wake = null, curBi = -1, lastW = null, userScroll = 0, eng = 'web';
  // The neural voices run in module workers so synthesis never freezes the page. Each worker handles
  // its requests one at a time; 'cancel' makes it skip anything queued before the reader jumped.
  // Piper's speed setting is applied by a pitch-preserving time stretch (WSOLA); Kokoro has its own.
  // Kokoro is CPU-bound (single-threaded WASM on GitHub Pages), so on bigger machines a few Kokoro
  // workers synthesise the next sentences in parallel once the first one has cached the model.
  // (Kokoro's WebGPU builds were tried: 163–326 MB, and they produced corrupt audio in Chrome.)
  const WORKER = `let kok, pip, cur = 0, q = Promise.resolve();
const progress = files => p => { if (!p.total) return; files[p.file || p.url] = [p.loaded, p.total];
  const v = Object.values(files); postMessage({type: 'progress', pct: 100 * v.reduce((s, x) => s + x[0], 0) / v.reduce((s, x) => s + x[1], 0)}); };
const loadKokoro = async () => {
  if (kok) return kok;
  const {KokoroTTS} = await import(${JSON.stringify(KOKORO_JS)}), on = progress({});
  kok = await KokoroTTS.from_pretrained(${JSON.stringify(KOKORO_MODEL)}, {dtype: 'q8', device: 'wasm', progress_callback: p => p.status === 'progress' && on(p)});
  postMessage({type: 'ready'}); return kok;
};
const loadPiper = async () => {
  if (pip) return pip;
  const lib = await import(${JSON.stringify(PIPER_JS)});
  if (!(await lib.stored()).includes(${JSON.stringify(PIPER_VOICE)})) await lib.download(${JSON.stringify(PIPER_VOICE)}, progress({}));
  pip = lib; postMessage({type: 'ready'}); return pip;
};
const stretch = (x, rate) => {
  const N = 1024, H = 512, tol = 256, win = new Float32Array(N), y = new Float32Array(Math.ceil(x.length / rate) + N);
  for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
  let nat = 0, out = 0;
  for (let k = 0; ; k++, out += H){
    const c = Math.round(k * H * rate); if (c + N + tol >= x.length || out + N > y.length) break;
    let best = 0;
    if (k){ let bc = -Infinity; for (let d = -tol; d <= tol; d += 4){ const s = c + d; if (s < 0) continue; let v = 0; for (let i = 0; i < N / 2; i += 4) v += x[s + i] * x[nat + i]; if (v > bc){ bc = v; best = d; } } }
    const s = Math.max(0, c + best);
    for (let i = 0; i < N; i++) y[out + i] += x[s + i] * win[i];
    nat = s + H;
  }
  return y.slice(0, out + N);
};
const speak = async m => {
  if (m.engine === 'kokoro'){ const a = await (await loadKokoro()).generate(m.text, {voice: m.voice, speed: m.speed}); return [a.audio.slice(), a.sampling_rate]; }
  const buf = await (await (await loadPiper()).predict({text: m.text, voiceId: ${JSON.stringify(PIPER_VOICE)}})).arrayBuffer(), dv = new DataView(buf), n = (buf.byteLength - 44) >> 1;
  let pcm = new Float32Array(n); for (let i = 0; i < n; i++) pcm[i] = dv.getInt16(44 + 2 * i, true) / 32768;
  if (Math.abs(m.speed - 1) > 0.01) pcm = stretch(pcm, m.speed);
  return [pcm, dv.getUint32(24, true)];
};
onmessage = ({data: m}) => {
  if (m.type === 'cancel'){ cur = m.gen; return; }
  if (m.type === 'warm'){ q = q.then(() => (m.engine === 'kokoro' ? loadKokoro() : loadPiper()).catch(e => postMessage({type: 'error', message: String((e && e.message) || e)}))); return; }
  q = q.then(async () => {
    if (m.gen < cur) return postMessage({type: 'skipped', id: m.id});
    try { const t0 = performance.now(), [pcm, sr] = await speak(m); postMessage({type: 'audio', id: m.id, pcm, sr, ms: performance.now() - t0}, [pcm.buffer]); }
    catch (e){ postMessage({type: 'error', id: m.id, message: String((e && e.message) || e)}); }
  });
};`;
  const WURL = URL.createObjectURL(new Blob([WORKER], {type: 'text/javascript'}));
  const POOL = {piper: 1, kokoro: Math.max(1, Math.min(3, Math.floor((navigator.hardwareConcurrency || 4) / 4), (navigator.deviceMemory || 8) >= 8 ? 3 : 1))};
  const pools = {piper: [], kokoro: []}, ready = {piper: false, kokoro: false}, pend = new Map(), cache = new Map(), speed = [];
  let wid = 0, slowWarned = false;
  function spawn(e){
    const o = {e, w: new Worker(WURL, {type: 'module'}), busy: 0, ready: false};
    o.w.onmessage = ({data: m}) => {
      if (m.type === 'progress'){ if (!ready[e] && state !== 'idle' && eng === e) status(m.pct < 100 ? `Downloading the ${NAMES[e].toLowerCase()}: ${Math.floor(m.pct)}% (one time, ${SIZE[e]})` : `Preparing the ${NAMES[e].toLowerCase()}…`); return; }
      if (m.type === 'ready'){ o.ready = true; if (!ready[e]){ ready[e] = true; while (pools[e].length < POOL[e]) spawn(e).w.postMessage({type: 'warm', engine: e}); } return; }
      const p = pend.get(m.id); if (!p) return; pend.delete(m.id); o.busy--;
      if (m.type !== 'audio') return p.rej(Object.assign(new Error(m.type === 'skipped' ? 'skipped' : m.message), {skipped: m.type === 'skipped'}));
      const dur = m.pcm.length / m.sr;
      if (e === 'kokoro'){
        speed.push(m.ms / 1000 / dur);
        if (!slowWarned && speed.length >= 4 && speed.slice(-4).reduce((a, b) => a + b, 0) / 4 / pools.kokoro.filter(x => x.ready).length > 1.3){
          slowWarned = true; toast('The studio voice is too slow on this device to read without pauses. For smooth reading, choose the natural voice in ⚙.');
        }
      }
      p.res({pcm: m.pcm, sr: m.sr, dur});
    };
    o.w.onerror = ev => {
      ev.preventDefault(); pools[e] = pools[e].filter(x => x !== o);
      const err = new Error(ev.message || 'the voice worker could not start');
      pend.forEach((p, id) => { if (p.o === o){ pend.delete(id); p.rej(err); } });
    };
    pools[e].push(o); return o;
  }
  const pick = e => { const P = pools[e], r = P.filter(o => o.ready); return (r.length ? r : P.length ? P : [spawn(e)]).reduce((a, b) => a.busy <= b.busy ? a : b); };
  const nKey = c => [eng, eng === 'kokoro' ? cfg.kvoice : '', cfg.rate, c.text].join('|');
  function nSpeech(c){
    const k = nKey(c), e = eng; let x = cache.get(k);
    if (!x){
      x = {done: false};
      x.p = new Promise((res, rej) => { const id = ++wid, o = pick(e); o.busy++; pend.set(id, {res, rej, o}); o.w.postMessage({type: 'speak', engine: e, id, gen, text: c.text, voice: cfg.kvoice, speed: cfg.rate}); })
        .then(r => { x.done = true; return r; }, err => { if (cache.get(k) === x) cache.delete(k); throw err; });
      cache.set(k, x);
    }
    return x.p;
  }
  // Neither model reports word timings, so spread each chunk's duration over its words by spoken
  // length, with extra weight for the pauses at commas and full stops.
  function kTimes(c, dur){
    const w = c.starts.map((s, j) => { const t = c.text.slice(s, c.starts[j + 1] ?? c.text.length); return t.length + (/[.!?:]\s*$/.test(t) ? 7 : /[,;]\s*$/.test(t) ? 3 : 0); });
    const total = w.reduce((a, b) => a + b, 0) || 1, lead = Math.min(0.15, dur * 0.05); let acc = 0;
    return w.map(x => { const t = lead + (dur - lead) * acc / total; acc += x; return t; });
  }
  // Web Audio, not an <audio> element: the context is unlocked once inside the click that starts
  // reading, so later chunks can play after the (asynchronous) synthesis without autoplay blocks.
  const unlock = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume(); };
  async function playN(c, i, my){
    if (!(cache.get(nKey(c)) || {}).done) status(ready[eng] ? 'Generating speech…' : `Loading the ${NAMES[eng].toLowerCase()}…`);
    const r = await nSpeech(c);
    for (let d = 1; d <= POOL[eng] + 1; d++) if (chunks[i + d]) nSpeech(chunks[i + d]).catch(() => {});
    if (my !== gen) return;
    const times = kTimes(c, r.dur), buf = ctx.createBuffer(1, r.pcm.length, r.sr);
    buf.copyToChannel(r.pcm, 0);
    src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
    status();
    await new Promise(res => {
      const t0 = ctx.currentTime + 0.03;
      wake = res; src.onended = res;
      const tick = () => { if (my !== gen) return; const j = firstAfter(times, ctx.currentTime - t0 + 0.04) - 1; if (j >= 0) mark(c, j); raf = requestAnimationFrame(tick); };
      src.start(t0); raf = requestAnimationFrame(tick);
    });
    cancelAnimationFrame(raf);
  }
  // Rank the browser's English voices by how natural they usually sound: Edge's "Natural" neural
  // voices, then Apple's Premium/Enhanced ones, then Google's, then whatever the OS has.
  const vScore = v => !/^en/i.test(v.lang) ? -1 : (/natural/i.test(v.name) ? 40 : /premium|enhanced|neural/i.test(v.name) ? 30 : /google/i.test(v.name) ? 15 : /online/i.test(v.name) ? 10 : 0) + (/^en[-_]US/i.test(v.lang) ? 3 : 0) + (v.default ? 1 : 0);
  const webVoices = () => speechSynthesis.getVoices().filter(v => vScore(v) >= 0).sort((a, b) => vScore(b) - vScore(a));
  const webVoice = () => { const vs = webVoices(); return vs.find(v => v.voiceURI === cfg.bvoice) || vs[0]; };
  function playWeb(c, my){
    return new Promise(res => {
      wake = res;
      const u = new SpeechSynthesisUtterance(c.text), v = webVoice();
      u.rate = cfg.rate; if (v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      // Some voices (e.g. Chrome's online Google voices) never report word boundaries; until one
      // arrives, move the highlight on an estimated timeline (~14.5 characters per second).
      let bounds = false, t0 = 0;
      const est = kTimes(c, c.text.length / (14.5 * cfg.rate));
      const tick = () => { if (my !== gen || bounds) return; if (t0){ const j = firstAfter(est, (performance.now() - t0) / 1000) - 1; if (j >= 0) mark(c, j); } raf = requestAnimationFrame(tick); };
      u.onstart = () => { t0 = performance.now(); };
      u.onboundary = e => { if (my !== gen || (e.name && e.name !== 'word')) return; bounds = true; const j = firstAfter(c.starts, e.charIndex) - 1; if (j >= 0) mark(c, j); };
      u.onend = u.onerror = () => { cancelAnimationFrame(raf); res(); };
      mark(c, 0); raf = requestAnimationFrame(tick);
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    });
  }
  async function run(my){
    for (let i = 0; i < chunks.length; i++){
      if (my !== gen) return;
      try { await (eng === 'web' ? playWeb(chunks[i], my) : playN(chunks[i], i, my)); }
      catch (e){
        if (my !== gen || e.skipped) return;
        if (eng !== 'web'){
          const was = eng; down[was] = `The ${NAMES[was].toLowerCase()} could not load (${e.message})`;
          const next = engine(); toast(`⚠️ ${down[was]}. Switching to the ${NAMES[next].toLowerCase()}.`);
          if (next !== 'web' || WEB) return begin(chunks[i].words[0].bi);
        }
        toast('⚠️ Read aloud stopped: ' + e.message); return stop();
      }
    }
    if (my === gen) stop();
  }
  function begin(bi){
    halt(); const my = ++gen; eng = engine();
    [...pools.piper, ...pools.kokoro].forEach(o => o.w.postMessage({type: 'cancel', gen: my})); cache.forEach((e, k) => { if (!e.done) cache.delete(k); });
    if (eng === 'web' && !WEB){ toast('This browser has no built-in voice and the neural voices could not load.'); return stop(); }
    if (eng !== 'web') unlock();
    curBi = -1; lastW = null; chunks = chunkify(blocks, Math.max(0, Math.min(bi, blocks.length - 1)), eng);
    setState('playing'); run(my);
  }
  function halt(){
    gen++; cancelAnimationFrame(raf);
    if (src){ src.onended = null; try { src.stop(); } catch (e) {} src = null; }
    if (WEB) speechSynthesis.cancel();
    if (wake){ const w = wake; wake = null; w(); }
  }

  // ---------- 5. highlight and follow ----------
  function mark(c, j){
    const w = c.words[j]; if (!w || w === lastW) return; lastW = w;
    if (w.bi !== curBi){ curBi = w.bi; document.querySelectorAll('.tts-cur').forEach(x => x.classList.remove('tts-cur')); blocks[w.bi].el.classList.add('tts-cur'); status(); }
    let target = blocks[w.bi].el;
    if (HL) try { const r = document.createRange(); r.setStart(w.node, w.s); r.setEnd(w.node, w.e); CSS.highlights.set('tts-word', new Highlight(r)); target = r; } catch (e) {}
    if (Date.now() - userScroll < 4000) return;
    const b = target.getBoundingClientRect();
    if (b.top < 90 || b.bottom > innerHeight - 110) window.scrollBy({top: b.top - innerHeight * 0.35, behavior: 'smooth'});
  }
  const unmark = () => { document.querySelectorAll('.tts-cur').forEach(x => x.classList.remove('tts-cur')); if (HL) CSS.highlights.delete('tts-word'); };
  ['wheel', 'touchmove'].forEach(t => addEventListener(t, () => userScroll = Date.now(), {passive: true}));
  addEventListener('keydown', e => { if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(e.key) && !e.target.closest('input,textarea,select')) userScroll = Date.now(); });

  // ---------- 6. controls ----------
  function readRoot(){
    const pg = document.querySelector('main > .page:not(.hidden)'); if (!pg) return document.querySelector('main');
    return pg.classList.contains('tp-all') ? pg.querySelector('.tp-panels') : pg.querySelector('.tp-panel:not([hidden])') || pg;
  }
  function start(from){
    halt(); root = readRoot(); blocks = collect(root);
    if (!blocks.length){ toast('Nothing to read on this part of the page.'); return stop(); }
    bar.hidden = false; fab.hidden = true; document.body.classList.add('tts-open'); begin(from || 0);
  }
  function stop(){ halt(); unmark(); setState('idle'); bar.hidden = true; fab.hidden = false; panel.hidden = true; root = null; document.body.classList.remove('tts-open'); }
  function toggle(){
    if (state === 'idle') return start();
    if (state === 'playing'){ if (eng !== 'web' && src && wake) ctx.suspend(); else halt(); setState('paused'); return; }
    if (eng !== 'web' && src && wake){ ctx.resume(); setState('playing'); } else begin(Math.max(0, curBi));
  }
  const step = d => { if (state !== 'idle') begin(Math.max(0, curBi) + d); };
  document.addEventListener('click', e => {
    if (state === 'idle' || !root || !root.contains(e.target) || e.target.closest('a,button,summary,input,select,textarea,label,.tts-bar')) return;
    let best = -1; blocks.forEach((b, i) => { if (b.el.contains(e.target) && (best < 0 || blocks[best].el.contains(b.el))) best = i; });
    if (best >= 0) begin(best);
  });

  // ---------- 7. UI ----------
  document.body.insertAdjacentHTML('beforeend', `<button class="tts-fab tts-skip" title="Read this page aloud, word by word">🔊 Listen</button>
  <div class="tts-bar tts-skip" role="region" aria-label="Read aloud" hidden>
    <button data-a="prev" title="Previous paragraph" aria-label="Previous paragraph">⏮</button><button data-a="toggle" class="tts-main" aria-label="Pause">⏸</button><button data-a="next" title="Next paragraph" aria-label="Next paragraph">⏭</button><button data-a="stop" title="Stop" aria-label="Stop">⏹</button>
    <select data-s="rate" aria-label="Speed">${[0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2].map(r => `<option value="${r}">${r}×</option>`).join('')}</select>
    <span class="tts-status" aria-live="polite"></span><button data-a="settings" title="Voice settings" aria-label="Voice settings">⚙</button>
    <div class="tts-set" hidden>
      <h4>🔊 Voice</h4>
      <label>Engine <select data-s="engine"><option value="piper">Natural voice (recommended)</option><option value="kokoro">Studio voice (most lifelike, needs a fast computer)</option><option value="web">Browser voice (instant)</option></select></label>
      <p class="tts-msg stat-label"></p>
      <label>Studio voice <select data-s="kvoice">${KVOICES.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>
      <label>Browser voice <select data-s="bvoice"><option value="">Best available (automatic)</option></select></label>
      <p class="stat-label">Every option is free, needs no account and sends nothing you read anywhere; the voices run on your own computer. <b>Natural voice:</b> Piper (MIT license) with the LJ Speech voice, trained on public-domain recordings; downloads about 64 MB once. <b>Studio voice:</b> Kokoro-82M (Apache-2.0, trained only on public-domain and permissively licensed audio); downloads about 90 MB once and may pause between sentences on slower computers. Tip: click any paragraph while reading to jump to it.</p>
    </div>
  </div>`);
  const bar = document.querySelector('.tts-bar'), fab = document.querySelector('.tts-fab'), panel = bar.querySelector('.tts-set'), $ = s => bar.querySelector(s);
  const status = msg => { $('.tts-status').textContent = msg || `${NAMES[eng]} · ¶ ${Math.max(1, curBi + 1)}/${blocks.length}`; };
  const setState = s => { state = s; $('.tts-main').textContent = s === 'playing' ? '⏸' : '▶'; $('.tts-main').setAttribute('aria-label', s === 'playing' ? 'Pause' : 'Play'); if (s !== 'idle') status(); };
  const engMsg = () => { const e = engine(), v = WEB && webVoice();
    $('.tts-msg').textContent = (down[cfg.engine] ? down[cfg.engine] + '. ' : !CAN_N && cfg.engine !== 'web' ? 'This browser cannot run the neural voices. ' : '') +
      (e === 'web' ? `Using the browser voice${v ? ` (${v.name})` : ''}.` : `Using the ${NAMES[e].toLowerCase()}${ready[e] ? ', loaded and ready.' : `. It downloads (${SIZE[e]}, one time) when you press Listen.`}`); };
  function fillBrowserVoices(){
    if (!WEB) return; const sel = $('[data-s=bvoice]');
    sel.innerHTML = '<option value="">Best available (automatic)</option>' + webVoices().map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} · ${v.lang}</option>`).join(''); sel.value = cfg.bvoice;
  }
  if (WEB) speechSynthesis.addEventListener('voiceschanged', fillBrowserVoices);
  $('[data-s=rate]').value = String(cfg.rate); $('[data-s=engine]').value = cfg.engine; $('[data-s=kvoice]').value = cfg.kvoice;
  fab.addEventListener('click', () => start());
  bar.addEventListener('click', e => {
    const a = (e.target.closest('button[data-a]') || {}).dataset; if (!a || !a.a) return;
    if (a.a === 'toggle') toggle(); else if (a.a === 'stop') stop(); else if (a.a === 'prev') step(-1); else if (a.a === 'next') step(1);
    else if (a.a === 'settings'){ panel.hidden = !panel.hidden; if (!panel.hidden){ engMsg(); fillBrowserVoices(); } }
  });
  bar.addEventListener('change', e => {
    const s = e.target.dataset.s; if (!s) return;
    cfg[s] = s === 'rate' ? +e.target.value : e.target.value; put(s, String(cfg[s]));
    if (s === 'engine'){ down.piper = down.kokoro = ''; engMsg(); }
    if (state !== 'idle') begin(Math.max(0, curBi));
  });
  return {start, stop, toggle, get state(){ return state; }, _collect: collect, _chunk: chunkify, _say: say};
})();
