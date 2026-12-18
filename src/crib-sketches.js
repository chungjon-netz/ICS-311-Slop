// ======================= CRIB SHEET SKETCHES =======================
// Pencil-style SVG drawings for the printable notebook crib sheet. In the markdown, a line
//   @sketch name | caption
// becomes a figure. Binary trees are laid out from nested data ([label, left, right, opts]) with
// one column per in-order position, so every drawing comes straight from the worked example.
const SK = (() => {
  const R = 7.5, F = 8.6;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || F}" text-anchor="${o.anchor || 'middle'}" stroke="none" fill="${o.fill || 'currentColor'}"${o.bold ? ' font-weight="700"' : ''}>${esc(s)}</text>`;
  const node = (x, y, s, o = {}) => (o.box ? `<rect x="${x - o.box / 2}" y="${y - 6.5}" width="${o.box}" height="13" rx="3"${o.dark ? ' fill="currentColor"' : ''}/>` : `<circle cx="${x}" cy="${y}" r="${o.r || R}"${o.dark ? ' fill="currentColor"' : ''}/>`) +
    txt(x, y + 3, s, {size: o.size || F, fill: o.dark ? '#fff' : null});
  // line between two node centres, trimmed to the node edges
  const link = (a, b, o = {}) => {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, ra = a.r || R, rb = b.r || R;
    const x1 = a.x + dx * ra / L, y1 = a.y + dy * ra / L, x2 = b.x - dx * rb / L, y2 = b.y - dy * rb / L;
    let s = `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"${o.w ? ` stroke-width="${o.w}"` : ''}${o.dash ? ' stroke-dasharray="3 2.5"' : ''}/>`;
    if (o.arrow){ const ux = dx / L, uy = dy / L, hx = x2 - ux * 5, hy = y2 - uy * 5; s += `<path d="M${(hx - uy * 3).toFixed(1)} ${(hy + ux * 3).toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${(hx + uy * 3).toFixed(1)} ${(hy - ux * 3).toFixed(1)}"/>`; }
    if (o.label != null){ const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, off = o.off ?? 6; s += txt(mx - uyN(dx, dy, L) * off, my + uxN(dx, L) * off + 3, o.label, {size: 7.6}); }
    return s;
  };
  const uyN = (dx, dy, L) => dy / L, uxN = (dx, L) => dx / L;
  // binary tree from [label, left, right, opts]; returns {svg, nodes}
  function btree(t, x0, w, y0, dy, o = {}){
    const list = [];
    (function walk(n, d){ if (!n) return; walk(n[1], d + 1); list.push({n, d}); walk(n[2], d + 1); })(t, 0);
    const step = w / list.length, pos = new Map();
    list.forEach((e, i) => pos.set(e.n, {x: x0 + step * (i + 0.5), y: y0 + e.d * dy, r: (e.n[3] || {}).box ? 7 : R}));
    let svg = '';
    (function edges(n){ if (!n) return; [n[1], n[2]].forEach((c, k) => { if (!c) return; const lab = o.edgeLabels ? String(k) : null; svg += link(pos.get(n), pos.get(c), {label: lab, off: k ? -6 : 6, w: (c[3] || {}).bold ? 2.2 : null}); edges(c); }); })(t);
    list.forEach(({n}) => { const p = pos.get(n), q = n[3] || {}; svg += q.tri ? `<path d="M${p.x} ${p.y - 6}l-7 12h14z"/>${txt(p.x, p.y + 4.5, n[0], {size: 7})}` : node(p.x, p.y, n[0], q); });
    return svg;
  }
  const arrowR = (x, y, w = 16) => `<path d="M${x} ${y}h${w}m-4 -3 4 3-4 3"/>`;
  const cells = (x, y, vals, cw = 15, o = {}) => vals.map((v, i) => `<rect x="${x + i * cw}" y="${y}" width="${cw}" height="12"${(o.shade || []).includes(i) ? ' fill="#00000014"' : ''}/>` + txt(x + i * cw + cw / 2, y + 9, v, {size: 8})).join('');

  const S = {
    // BUILD-MAX-HEAP result of CLRS A = ⟨4,1,3,2,16,9,10,14,8,7⟩, drawn by array index
    heap(){
      const v = [16, 14, 10, 8, 7, 9, 3, 2, 4, 1], P = i => { const d = Math.floor(Math.log2(i)), j = i - 2 ** d; return {x: (j + 0.5) * 240 / 2 ** d, y: 9 + d * 19}; };
      let s = ''; for (let i = 2; i <= v.length; i++) s += link(P(Math.floor(i / 2)), P(i));
      v.forEach((x, k) => s += node(P(k + 1).x, P(k + 1).y, x));
      return [s + txt(2, 99, 'A:', {anchor: 'start', size: 8}) + cells(14, 90, v, 22) + v.map((_, i) => txt(25 + i * 22, 110, i + 1, {size: 6.5})).join(''), 112];
    },
    partition(){
      return [txt(0, 9, 'pivot x = 4', {anchor: 'start', size: 8}) + cells(0, 13, [2, 8, 7, 1, 3, 5, 6, 4], 18) + arrowR(150, 19, 14) + txt(205, 9, 'q = 4', {size: 8}) +
        `<g transform="translate(0,22)">${cells(0, 13, [2, 1, 3, 4, 7, 5, 6, 8], 18, {shade: [3]})}</g>` + `<path d="M1 51h52M73 51h70" stroke-width="1"/>` + txt(27, 60, '≤ x', {size: 7.5}) + txt(108, 60, '> x', {size: 7.5}) +
        txt(170, 46, 'swap A[i+1]↔A[r]', {anchor: 'start', size: 7}), 62];
    },
    // delete 50 (two children): successor 60 has no left child; its right child 65 moves up
    bstdel(){
      const before = ['50', ['30', ['20'], ['40']], ['70', ['60', null, ['65']], ['80']], {bold: false}];
      const after = ['60', ['30', ['20'], ['40']], ['70', ['65'], ['80']]];
      return [btree(before, 0, 112, 9, 17) + arrowR(113, 30) + btree(after, 132, 108, 9, 17) + txt(56, 70, 'delete 50', {size: 7.5}) + txt(186, 70, 'succ 60 replaces it', {size: 7.5}), 72];
    },
    rotate(){
      const L = ['x', ['α', null, null, {tri: 1}], ['y', ['β', null, null, {tri: 1}], ['γ', null, null, {tri: 1}]]];
      const Rt = ['y', ['x', ['α', null, null, {tri: 1}], ['β', null, null, {tri: 1}]], ['γ', null, null, {tri: 1}]];
      return [btree(L, 0, 100, 9, 18) + txt(120, 22, 'LEFT-ROTATE(x)', {size: 7.2}) + arrowR(104, 32, 32) + txt(120, 64, 'O(1); inorder order kept', {size: 7}) + btree(Rt, 140, 100, 9, 18), 68];
    },
    split234(){
      const box = (x, y, ks) => `<rect x="${x}" y="${y}" width="${ks.length * 15}" height="13" rx="2"/>` + ks.map((k, i) => (i ? `<path d="M${x + i * 15} ${y}v13"/>` : '') + txt(x + i * 15 + 7.5, y + 9.5, k, {size: 7.6})).join('');
      return [box(4, 14, [10, 20, 30]) + txt(26, 9, 'full 4-node', {size: 7}) + arrowR(56, 20, 18) + txt(65, 36, 'insert 40', {size: 7}) +
        box(108, 2, [20]) + `<path d="M110 15 93 26M121 15l13 11"/>` + box(85, 26, [10]) + box(124, 26, [30, 40]) + txt(118, 50, 'middle key goes up', {size: 7}) +
        arrowR(158, 20, 12) + link({x: 199, y: 9}, {x: 182, y: 32}) + link({x: 199, y: 9}, {x: 216, y: 32}) + link({x: 216, y: 32}, {x: 229, y: 52}) + node(199, 9, '20', {dark: 1}) + node(182, 32, '10', {dark: 1}) + node(216, 32, '30', {dark: 1}) +
        `<circle cx="229" cy="52" r="7.5" stroke-dasharray="2 1.6"/>` + txt(229, 55, '40') + txt(190, 58, 'as RB', {size: 7}), 62];
    },
    // CLRS Huffman: a45 b13 c12 d16 e9 f5 → cost 224
    huffman(){
      const lf = (s) => [s, null, null, {box: 22, size: 7.4}];
      const t = ['100', lf('a:45'), ['55', ['25', lf('c:12'), lf('b:13')], ['30', ['14', lf('f:5'), lf('e:9')], lf('d:16')]]];
      return [btree(t, 0, 240, 9, 17, {edgeLabels: true}), 86];
    },
    // union by rank, then FIND(1) compresses 1 → 4
    unionfind(){
      const P = {4: [52, 10], 2: [20, 36], 3: [52, 36], 6: [84, 36], 1: [20, 62], 5: [84, 62]};
      const up = (c, p, o) => link({x: P[c][0], y: P[c][1]}, {x: P[p][0], y: P[p][1]}, Object.assign({arrow: 1}, o));
      let s = up(2, 4) + up(3, 4) + up(6, 4) + up(1, 2) + up(5, 6);
      Object.keys(P).forEach(k => s += node(P[k][0], P[k][1], k));
      const Q = {4: [190, 10], 2: [145, 40], 1: [172, 40], 3: [199, 40], 6: [228, 40], 5: [228, 66]};
      const up2 = (c, p) => link({x: Q[c][0], y: Q[c][1]}, {x: Q[p][0], y: Q[p][1]}, {arrow: 1});
      s += arrowR(104, 36, 18) + txt(113, 30, 'FIND(1)', {size: 7}) + up2(2, 4) + up2(1, 4) + up2(3, 4) + up2(6, 4) + up2(5, 6);
      Object.keys(Q).forEach(k => s += node(Q[k][0], Q[k][1], k));
      return [s + txt(52, 80, 'rank: 4→2, 2→1, 6→1', {size: 7}) + txt(170, 80, 'path compressed', {size: 7}), 82];
    },
    // T(n) = 2T(n/2) + cn
    rectree(){
      const n = (x, y, s) => txt(x, y, s, {size: 7.8});
      let s = n(100, 9, 'cn') + `<path d="M93 12 56 24M107 12l37 12"/>` + n(50, 32, 'cn/2') + n(150, 32, 'cn/2') +
        `<path d="M42 35 25 47M58 35l16 12M142 35l-17 12M158 35l17 12"/>` + [20, 80, 120, 180].map(x => n(x, 55, 'cn/4')).join('') + n(100, 72, '⋮   lg n + 1 levels   ⋮') +
        n(100, 88, 'Θ(1) Θ(1) … Θ(1)   (n leaves)');
      return [s + txt(240, 9, '= cn', {anchor: 'end', size: 7.8}) + txt(240, 32, '= cn', {anchor: 'end', size: 7.8}) + txt(240, 55, '= cn', {anchor: 'end', size: 7.8}) + txt(240, 88, '= Θ(n)', {anchor: 'end', size: 7.8}), 92];
    },
    // CLRS DFS: u 1/8 v 2/7 y 3/6 x 4/5 w 9/12 z 10/11
    dfs(){
      const P = {u: [20, 20], v: [95, 20], w: [175, 20], x: [20, 66], y: [95, 66], z: [175, 66]}, D = {u: '1/8', v: '2/7', w: '9/12', x: '4/5', y: '3/6', z: '10/11'};
      const p = k => ({x: P[k][0], y: P[k][1]});
      let s = link(p('u'), p('v'), {arrow: 1, w: 2}) + link(p('v'), p('y'), {arrow: 1, w: 2}) + link(p('y'), p('x'), {arrow: 1, w: 2}) + link(p('w'), p('z'), {arrow: 1, w: 2}) +
        link(p('u'), p('x'), {arrow: 1, label: 'F', off: 7}) + link(p('w'), p('y'), {arrow: 1, label: 'C', off: -7}) +
        link(p('x'), p('v'), {arrow: 1, label: 'B', off: -7}) +
        `<path d="M182 61a8 8 0 1 1 0 10"/><path d="M186 73l-4-2 3.5-3"/>` + txt(203, 68, 'B', {size: 7.6});
      Object.keys(P).forEach(k => s += node(P[k][0], P[k][1], k) + txt(P[k][0], P[k][1] + (P[k][1] < 40 ? -10 : 18), D[k], {size: 7}));
      return [s, 88];
    },
    // Kruskal / Prim on ab1 cd2 ac3 bc4 ad5: MST {ab, cd, ac} = 6
    mst(){
      const P = {a: [20, 12], b: [110, 12], c: [110, 66], d: [20, 66]}, p = k => ({x: P[k][0], y: P[k][1]});
      let s = link(p('a'), p('b'), {label: '1', w: 2.4}) + link(p('c'), p('d'), {label: '2', w: 2.4}) + link(p('a'), p('c'), {label: '3', w: 2.4, off: -7}) + link(p('b'), p('c'), {label: '4', dash: 1, off: -7}) + link(p('a'), p('d'), {label: '5', dash: 1, off: 7});
      Object.keys(P).forEach(k => s += node(P[k][0], P[k][1], k));
      return [s + txt(135, 14, 'Kruskal: 1✓ 2✓ 3✓ 4✗ 5✗', {anchor: 'start', size: 7.4}) + txt(135, 30, '(4, 5 close cycles)', {anchor: 'start', size: 7.2}) + txt(135, 48, 'Prim from a: b(1) c(3) d(2)', {anchor: 'start', size: 7.4}) + txt(135, 64, 'MST weight 6, both ways', {anchor: 'start', size: 7.4}), 78];
    },
    // CLRS Dijkstra from s: shortest-path tree
    dijkstra(){
      const P = {s: [14, 46], t: [80, 20], x: [160, 20], y: [80, 72], z: [160, 72]}, p = k => ({x: P[k][0], y: P[k][1]}), d = {s: 0, t: 8, x: 9, y: 5, z: 7};
      let s = link(p('s'), p('y'), {arrow: 1, w: 2.2, label: '5', off: 7}) + link(p('y'), p('t'), {arrow: 1, w: 2.2, label: '3', off: -7}) + link(p('t'), p('x'), {arrow: 1, w: 2.2, label: '1'}) + link(p('y'), p('z'), {arrow: 1, w: 2.2, label: '2', off: -7}) +
        link(p('s'), p('t'), {arrow: 1, dash: 1, label: '10'}) + link(p('y'), p('x'), {arrow: 1, dash: 1, label: '9', off: 6}) + link(p('x'), p('z'), {arrow: 1, dash: 1, label: '4', off: -7});
      Object.keys(P).forEach(k => s += node(P[k][0], P[k][1], k) + txt(P[k][0], P[k][1] + (k === 's' ? -11 : P[k][1] < 40 ? -10 : 18), 'd=' + d[k], {size: 7}));
      return [s + txt(240, 40, 'extract: s y z t x', {anchor: 'end', size: 7.2}) + txt(240, 54, 'bold = π tree', {anchor: 'end', size: 7.2}), 94];
    },
    // residual after a bad first path s→a→b→t; augmenting path s→b→a→t uses back edge b→a
    residual(){
      const P = {s: [14, 38], a: [80, 10], b: [80, 66], t: [146, 38]}, p = k => ({x: P[k][0], y: P[k][1]});
      let s = link(p('s'), p('b'), {arrow: 1, w: 2.2, label: '1', off: -7}) + link(p('b'), p('a'), {arrow: 1, w: 2.2, label: '1 (back)', off: 16}) + link(p('a'), p('t'), {arrow: 1, w: 2.2, label: '1'}) +
        link(p('a'), p('s'), {arrow: 1, dash: 1, label: '1', off: 7}) + link(p('t'), p('b'), {arrow: 1, dash: 1, label: '1', off: -7});
      Object.keys(P).forEach(k => s += node(P[k][0], P[k][1], k));
      return [s + txt(240, 20, 'Gf after s→a→b→t', {anchor: 'end', size: 7.2}) + txt(240, 36, 'bold: aug. path, +1', {anchor: 'end', size: 7.2}) + txt(240, 52, 'dashed: undo edges', {anchor: 'end', size: 7.2}) + txt(240, 68, '|f| = 2 = c({s},·)', {anchor: 'end', size: 7.2}), 76];
    },
    // metric TSP: MST, preorder a b d e c, shortcut tour
    tsp(){
      const P = {a: [60, 10], b: [26, 40], c: [100, 40], d: [10, 70], e: [46, 70]}, p = k => ({x: P[k][0], y: P[k][1]});
      let s = ['ab', 'ac', 'bd', 'be'].map(e => link(p(e[0]), p(e[1]), {w: 2})).join('') + ['de', 'ec', 'ca'].map(e => link(p(e[0]), p(e[1]), {dash: 1, arrow: 1})).join('') + link(p('a'), p('b'), {dash: 1, arrow: 1}) + link(p('b'), p('d'), {dash: 1, arrow: 1});
      Object.keys(P).forEach(k => s += node(P[k][0], P[k][1], k));
      return [s + txt(122, 18, 'solid = MST T', {anchor: 'start', size: 7.4}) + txt(122, 34, 'walk W = 2·c(T)', {anchor: 'start', size: 7.4}) + txt(122, 50, 'preorder a b d e c a', {anchor: 'start', size: 7.4}) + txt(122, 66, 'H ≤ 2c(T) ≤ 2·OPT', {anchor: 'start', size: 7.4}), 80];
    },
    // CLRS activities; earliest finish picks a1 a4 a8 a11
    activity(){
      const A = [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]], pick = [0, 3, 7, 10], X = t => 4 + t * 14.5;
      let s = A.map(([a, b], i) => `<path d="M${X(a)} ${6 + i * 5.2}H${X(b)}"${pick.includes(i) ? ' stroke-width="2.6"' : ' stroke-width="0.9"'}/>`).join('');
      s += `<path d="M4 66H236" stroke-width=".8"/>` + [0, 4, 8, 12, 16].map(t => txt(X(t), 75, t, {size: 6.8})).join('');
      return [s + txt(236, 10, 'bold: a1 a4 a8 a11', {anchor: 'end', size: 7}), 77];
    },
    // P-FIB(4) fork-join: work vs span
    pfib(){
      const t = ['4', ['3', ['2', ['1'], ['0']], ['1']], ['2', ['1'], ['0']]];
      return [btree(t, 0, 150, 9, 17) + txt(158, 16, 'spawn left, call right', {anchor: 'start', size: 7}) + txt(158, 32, 'T₁(n)=T₁(n−1)+T₁(n−2)', {anchor: 'start', size: 7}) + txt(158, 46, '  = Θ(φⁿ) work', {anchor: 'start', size: 7}) + txt(158, 60, 'T∞(n)=T∞(n−1)+1 = Θ(n)', {anchor: 'start', size: 7}), 66];
    }
  };
  function figure(name, cap){
    const f = S[name]; if (!f) return `<p>[missing sketch ${esc(name)}]</p>`;
    const [body, h] = f();
    const label = String(cap).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');
    return `<figure class="sk"><svg viewBox="0 0 240 ${h}" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">${body}</svg>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  }
  return {figure, names: Object.keys(S)};
})();
