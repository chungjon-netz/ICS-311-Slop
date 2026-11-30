// ======================= FINAL EXAM LEARNING PATH: GENERATED UNIT TESTS =======================
// Same format as learn-mt4-gen.js / learn-mt123-gen.js; merged into LEARN_GEN. Each
// generated problem modifies an algorithm from its unit (early exit, extra memory,
// a reduction or witness output) and is graded by gradeCode like the Practice Arena.
Object.assign(LEARN_GEN, {
 maxflow: [
  () => { const ctx = lgPick(['a power grid', 'a warehouse shipping network', 'a campus water system']);
   return {id: 'learn-mincut-extract', topic: 't20', title: 'Extract the min cut after Ford-Fulkerson',
    prompt: `<b>${ctx[0].toUpperCase() + ctx.slice(1)}</b> team ran Ford-Fulkerson and now wants the <b>minimum cut itself</b>, not just the flow value. Modify the algorithm: after the last augmentation, run a reachability search in the residual network G<sub>f</sub> from s over edges with c<sub>f</sub> > 0; the reachable set S gives the cut (S, V − S) whose capacity equals |f|. Write <code>FORD-FULKERSON-CUT(G, s, t)</code> and <code>REACHABLE-IN-RESIDUAL(G, f, s)</code>.`,
    starter: 'FORD-FULKERSON-CUT(G, s, t)\n    \n\nREACHABLE-IN-RESIDUAL(G, f, s)\n    \n', define: ['fordfulkersoncut', 'reachableinresidual'], call: ['reachable-in-residual', 'enqueue', 'dequeue'], maxLoop: 3,
    correctness: [
     {label: 'Initializes every edge flow to 0', w: 1, test: lgIn('fordfulkersoncut', /\.f\s*=\s*0|f\s*\[\s*u\s*,\s*v\s*\]\s*=\s*0/), hint: '(u, v).f = 0 for each edge'},
     {label: 'Augments along a residual path by the bottleneck', w: 3, test: lgIn('fordfulkersoncut', /while[^\n]*(path|reachable|augment)/), hint: 'while a path p exists in G_f: push min residual capacity along it'},
     {label: 'Updates forward flows and cancels backward ones', w: 2, test: (t, P) => { const b = P.body('fordfulkersoncut'); return /\.f\s*\+=|\.f\s*=\s*[^=\n]*\.f\s*\+/.test(b) && /\.f\s*-=|\.f\s*=\s*[^=\n]*-\s*c|f\s*=\s*f\s*-/.test(b); }, hint: '(u,v).f += bottleneck on forward edges, (v,u).f −= on backward edges'},
     {label: 'REACHABILITY uses only edges with residual capacity > 0', w: 3, test: lgIn('reachableinresidual', /c_f|residual|cf\s*[>\(]|>\s*0/), hint: 'traverse only edges whose residual capacity is positive'},
     {label: 'Runs BFS/DFS from s marking reachable vertices', w: 2, test: lgIn('reachableinresidual', /enqueue|push|visited/), hint: 'BFS from s in G_f'},
     {label: 'Returns the cut (S, V − S)', w: 1, test: lgIn('fordfulkersoncut', /return[^\n]*(s|cut|reachable)/), hint: 'return (S, V − S) where S = reachable set'}],
    efficiency: [
     {label: 'Reachability is one BFS/DFS: Θ(V + E)', w: 5, test: (t, P) => (P.fn('reachableinresidual') || {maxLoop: 9}).maxLoop <= 2 && lgIn('reachableinresidual', /adj|edge/)(t, P), hint: 'One traversal, not a scan per vertex.'},
     {label: 'No recomputation of the flow inside the cut extraction', w: 5, test: lgNoSelfCall('reachableinresidual', 'ford-?fulkerson'), hint: 'The flow is already maximum — just read the residual.'}],
    model: `FORD-FULKERSON-CUT(G, s, t)       // flow + the certifying min cut
    for each edge (u, v) in G.E
        (u, v).f = 0
    while a path p from s to t exists in G_f
        cf(p) = min{cf(u, v) : (u, v) in p}
        for each edge (u, v) in p
            if (u, v) in G.E
                (u, v).f = (u, v).f + cf(p)
            else (v, u).f = (v, u).f - cf(p)    // undo on a backward edge
    S = REACHABLE-IN-RESIDUAL(G, f, s)
    return (f, (S, G.V - S))               // |f| = c(S, V - S)

REACHABLE-IN-RESIDUAL(G, f, s)    // BFS over positive residual edges; Θ(V + E)
    for each vertex u in G.V
        u.visited = false
    s.visited = true
    Q = empty queue
    ENQUEUE(Q, s)
    while Q is not empty
        u = DEQUEUE(Q)
        for each residual edge (u, v) with cf(u, v) > 0
            if not v.visited
                v.visited = true
                ENQUEUE(Q, v)
    return the set of visited vertices`}; },
  () => { const [ctx, l, r] = lgPick([['a hiring platform', 'candidates', 'jobs'], ['a tutoring center', 'students', 'tutors'], ['a ride-sharing service', 'drivers', 'riders']]);
   return {id: 'learn-bipartite-flow', topic: 't20', title: 'Bipartite matching via a constructed flow network',
    prompt: `<b>${ctx[0].toUpperCase() + ctx.slice(1)}</b> matches ${l} to ${r}: every allowed pair is an edge, and each side may be used at most once. Reduce it to max flow: build a network with a super-source s → each ${l.slice(0, -1)} node, each allowed pair as a unit-capacity edge, and each ${r.slice(0, -1)} node → super-sink t; then read the matching off the saturated middle edges. Write <code>BIPARTITE-MATCHING(L, R, E)</code> (build + solve + extract).`,
    starter: 'BIPARTITE-MATCHING(L, R, E)\n    \n', define: ['bipartitematching'], call: ['ford-fulkerson|edmonds-karp|maxflow|max-flow'], maxLoop: 4,
    correctness: [
     {label: 'Adds a super-source s with unit-capacity edges to every L vertex', w: 2, test: lgRx(/s\s*→|source|supersource|new\s+vertex\s+s/), hint: 'for each l in L: add edge (s, l) with capacity 1'},
     {label: 'Gives every pair edge capacity 1', w: 2, test: lgRx(/c\s*\([^)]*\)\s*=\s*1|capacity\s*=\s*1|\bc\s*=\s*1|cap[^\n]*1/), hint: 'each (l, r) in E gets capacity 1 — integrality makes the flow a matching'},
     {label: 'Adds a super-sink t with unit-capacity edges from every R vertex', w: 2, test: lgRx(/sink|supersink|→\s*t/), hint: 'for each r in R: add edge (r, t) with capacity 1'},
     {label: 'Runs Ford-Fulkerson / Edmonds-Karp on the built network', w: 2, test: lgRx(/ford-?fulkerson|edmonds-?karp|augment|max-?flow/), hint: 'solve max flow on the constructed G′'},
     {label: 'Returns exactly the saturated middle edges', w: 2, test: lgRx(/f\s*\([^)]*\)\s*==\s*1|\.f\s*==\s*1|flow\s*==\s*1/), hint: 'matching = {(l, r) : f(l, r) = 1}'}],
    efficiency: [
     {label: 'Unit capacities ⇒ O(VE) or O(VE²), not exponential', w: 5, test: lgRx(/ford-?fulkerson|edmonds-?karp|bfs/), hint: 'Standard max flow on a unit network.'},
     {label: 'Builds the network in Θ(V + E) — no all-pairs scan', w: 5, test: (t, P) => P.maxLoop <= 4, hint: 'Loop L, E and R once each.'}],
    model: `BIPARTITE-MATCHING(L, R, E)       // reduce to integral max flow
    G' = empty flow network
    add vertices s and t                  // super-source, super-sink
    for each l in L
        add edge (s, l) with c = 1
    for each (l, r) in E
        add edge (l, r) with c = 1
    for each r in R
        add edge (r, t) with c = 1
    f = FORD-FULKERSON(G', s, t)          // |f| = matching size
    M = empty set
    for each (l, r) in E
        if f(l, r) == 1                   // saturated middle edge
            M = M ∪ {(l, r)}
    return M`}; }
 ],
 npc: [
  () => { const ctx = lgPick(['a compiler backend that needs a register-clique', 'a security team hunting colluding accounts', 'a chip-layout tool checking co-placeable components']);
   return {id: 'learn-clique-to-vc', topic: 't24', title: 'The CLIQUE ≤_p VERTEX-COVER reduction',
    prompt: `<b>${ctx[0].toUpperCase() + ctx.slice(1)}</b> already owns a fast VERTEX-COVER solver. Prove (in pseudocode) that it also solves CLIQUE: given (G, k), build the <b>complement graph</b> Ḡ in polynomial time and ask the solver for a cover of size |V| − k. Write <code>CLIQUE-VIA-VC(G, k)</code> plus a comment line arguing the iff (k-clique in G ⇔ independent set of k in Ḡ ⇔ cover of n − k in Ḡ).`,
    starter: 'CLIQUE-VIA-VC(G, k)\n    \n', define: ['cliqueviavc'], call: ['vertex-cover'], maxLoop: 3,
    correctness: [
     {label: 'Builds the complement graph Ḡ (edge ⇔ no edge in G)', w: 3, test: lgRx(/complement|not[^\n]*edge|no[^\n]*edge|ḡ|g'|gbar/), hint: 'for each pair (u, v): (u, v) ∈ Ḡ.E iff (u, v) ∉ G.E'},
     {label: 'Asks the VC solver for a cover of size |V| − k', w: 3, test: lgRx(/n\s*-\s*k|\|\s*v\s*\|\s*-\s*k|-\s*k/), hint: 'vertex cover of size n − k in Ḡ ⇔ clique of size k in G'},
     {label: 'Returns the solver\'s yes/no answer unchanged', w: 2, test: lgRx(/return[^\n]*(vertex-?cover|vc|answer|yes|no)/), hint: 'return VERTEX-COVER(Ḡ, n − k) — same answer'},
     {label: 'States the complement/iff argument in a comment', w: 2, test: lgRx(/\/\/[^\n]*(clique|cover|independent|complement)/), hint: '// k-clique in G ⇔ independent set of k in Ḡ ⇔ cover n − k'}],
    efficiency: [
     {label: 'Construction is polynomial: O(V²) pair scan', w: 6, test: (t, P) => P.maxLoop <= 3 && !/exponential|subset|permut/.test(t), hint: 'Check every pair of vertices once.'},
     {label: 'No enumeration of k-subsets (that is exponential, not a reduction)', w: 4, test: t => !/all\s+(k-)?subsets|choose|combinations/.test(t), hint: 'The transformation builds one instance; it never guesses.'}],
    model: `CLIQUE-VIA-VC(G, k)               // CLIQUE ≤p VERTEX-COVER, O(V^2) construction
    Ḡ = (G.V, ∅)
    for each pair of distinct vertices (u, v)
        if (u, v) not in G.E
            add (u, v) to Ḡ.E             // complement adjacency
    // iff: a k-clique in G is an independent set of k in Ḡ,
    // whose complement V - I is a vertex cover of size n - k
    return VERTEX-COVER(Ḡ, |G.V| - k)     // answer-equivalent`}; },
  () => { const [prob, cert] = lgPick([['CLIQUE', 'a set of k vertices'], ['VERTEX-COVER', 'a set of ≤ k vertices'], ['HAM-CYCLE', 'a permutation of the vertices'], ['3-CNF-SAT', 'a truth assignment to the variables']]);
   return {id: 'learn-verifier', topic: 't24', title: `Membership in NP: a verifier for ${prob}`,
    prompt: `The NP half of an NP-completeness proof needs a <b>polynomial-time verifier</b>. Write <code>VERIFY-${prob.replace(/-/g, '')}(instance, certificate)</code>: given the ${prob} instance and a certificate (${cert}), return TRUE iff the certificate proves a yes-answer. State its running time in a comment — it must be polynomial in the instance size.`,
    starter: `VERIFY-${prob.replace(/-/g, '')}(instance, certificate)\n    \n`, define: ['verify' + prob.toLowerCase().replace(/-/g, '')], call: [], maxLoop: 3,
    correctness: [
     {label: 'Checks the certificate against every constraint of the instance', w: 3, test: lgRx(/for\s+each|forall|every/), hint: 'e.g., every edge in the clique / every clause satisfied / every edge covered'},
     {label: 'Rejects a malformed or short certificate', w: 2, test: lgRx(/==\s*k|<=\s*k|length|size|\|\s*c/), hint: 'the certificate must have the claimed size/form'},
     {label: 'Returns TRUE/FALSE explicitly', w: 2, test: lgRx(/return\s+(true|false)/), hint: 'return TRUE if all checks pass, FALSE otherwise'}],
    efficiency: [
     {label: 'Polynomial in the instance size (at most nested pair/clause scans)', w: 8, test: (t, P) => P.maxLoop <= 3 && !/subset|permut|all\s+assignments|2\^/.test(t), hint: 'Verification never enumerates candidates — that is the solver\'s job.'}],
    model: `VERIFY-${prob.replace(/-/g, '')}(instance, certificate)
    // polynomial verifier: O(size of certificate x size of instance)
    if certificate is malformed or wrong size
        return FALSE
    for each requirement of the instance
        if certificate fails to satisfy it
            return FALSE
    return TRUE                         // every requirement verified`}; }
 ],
 approx: [
  () => { const ctx = lgPick(['a museum placing guards in its halls', 'a network admin covering links with monitors', 'a transit agency covering routes with inspectors']);
   return {id: 'learn-avc-witness', topic: 't25', title: 'APPROX-VERTEX-COVER that returns its own witness',
    prompt: `<b>${ctx[0].toUpperCase() + ctx.slice(1)}</b> wants not just the cover but the <b>proof of the ratio</b>: modify APPROX-VERTEX-COVER to also return the matching A it built, so anyone can verify |C| = 2|A| ≤ 2·OPT without knowing OPT. Write <code>APPROX-VC-WITNESS(G)</code> returning (C, A).`,
    starter: 'APPROX-VC-WITNESS(G)\n    \n', define: ['approxvcwitness'], call: [], maxLoop: 2,
    correctness: [
     {label: 'Picks an arbitrary remaining edge each round', w: 2, test: lgRx(/any\s+edge|let\s+\(\s*u\s*,\s*v\s*\)|pick|arbitrary/), hint: 'let (u, v) be any edge of E′'},
     {label: 'Adds BOTH endpoints to the cover', w: 3, test: lgRx(/c\s*=\s*c\s*(∪|cup|\||union|\+)[^\n]*u[^\n]*v|add[^\n]*u[^\n]*v[^\n]*c/i), hint: 'C = C ∪ {u, v}'},
     {label: 'Records (u, v) in the matching A', w: 2, test: lgRx(/a\s*=\s*a\s*∪|a\.add|add[^\n]*\(u,\s*v\)|a[^\n]*\(u,\s*v\)/), hint: 'A = A ∪ {(u, v)}'},
     {label: 'Removes all edges incident on u or v from E′', w: 2, test: lgRx(/remove|delete|e'|e′|incident/), hint: 'remove from E′ every edge touching u or v'},
     {label: 'Returns both C and A', w: 1, test: lgRx(/return[^\n]*a|return[^\n]*\(\s*c\s*,/), hint: 'return (C, A)'}],
    efficiency: [
     {label: 'Linear pass Θ(V + E): no re-scan per vertex', w: 6, test: (t, P) => P.maxLoop <= 2, hint: 'One loop over remaining edges.'},
     {label: 'No sort / no optimum computation (that defeats the point)', w: 4, test: t => !/sort|opt|minimum-?cover/.test(t), hint: 'The witness bounds OPT; computing OPT is NP-hard.'}],
    model: `APPROX-VC-WITNESS(G)               // 2-approximation + the matching witness
    C = ∅
    A = ∅                                 // the matching; |C*| >= |A|
    E' = G.E
    while E' ≠ ∅
        let (u, v) be any edge of E'
        C = C ∪ {u, v}                    // both endpoints
        A = A ∪ {(u, v)}                  // matching: edges never share endpoints
        remove from E' every edge incident on u or v
    return (C, A)                         // |C| = 2|A| <= 2|C*|`}; },
  () => ({id: 'learn-metric-tsp', topic: 't25', title: 'Metric TSP: MST, preorder walk, shortcut',
   prompt: `A delivery company needs a route through all depots where road distances obey the <b>triangle inequality</b>. Write the 2-approximation <code>MST-TOUR(G, w)</code>: compute an MST, walk it in preorder (DFS visiting order), and shortcut repeated vertices. Return the tour; a comment should note C ≤ 2·w(MST) ≤ 2·OPT.`,
   starter: 'MST-TOUR(G, w)\n    \n', define: ['msttour'], call: ['mstprim|prim|kruskal', 'preorder'], maxLoop: 2,
   correctness: [
    {label: 'Computes an MST first', w: 3, test: lgRx(/mst|prim|kruskal/), hint: 'T = MST-PRIM(G, w) or Kruskal'},
    {label: 'Walks the tree in preorder (first visit order)', w: 3, test: lgRx(/preorder|dfs|first\s+visit|visit.*order/i), hint: 'DFS(T): append each vertex when first discovered'},
    {label: 'Shortcuts repeats: each vertex appears once, then back to the root', w: 2, test: lgRx(/append|add[^\n]*once|visited|tour[^\n]*root|return.*root|close/), hint: 'append v on discovery only; finish the tour at the start vertex'},
    {label: 'Returns the tour', w: 1, test: lgRx(/return[^\n]*tour/), hint: 'return tour'}],
   efficiency: [
    {label: 'MST + one DFS: O(E lg V) + Θ(V), no all-pairs work', w: 6, test: (t, P) => P.maxLoop <= 2 && !/floyd|all\s+pairs/.test(t), hint: 'The preorder DFS is linear in the tree.'},
    {label: 'No tour enumeration / no exponential search', w: 4, test: t => !/permut|all\s+tours|n!/.test(t), hint: 'Approximation exists precisely because exact TSP is NP-hard.'}],
   model: `MST-TOUR(G, w)                     // 2-approx under the triangle inequality
    T = MST-PRIM(G, w, r)                  // w(T) <= OPT (tour minus an edge is a tree)
    tour = empty list
    DFS-PREORDER(T, r):                   // append each vertex on first discovery
        append u to tour
        for each child v: DFS-PREORDER(T, v)
    append r to tour                      // close the loop; shortcuts cost <= by Δ-inequality
    // C <= 2*w(T) <= 2*OPT
    return tour`})
 ],
 parallel: [
  () => { const ctx = lgPick(['a sensor array\'s readings', 'an order book\'s daily trades', 'a telescope\'s pixel values']);
   return {id: 'learn-parallel-sum', topic: 't22', title: 'Parallel array sum with spawn/sync',
    prompt: `Sum <b>${ctx}</b> stored in A[lo..hi] on P processors. Write <code>P-SUM(A, lo, hi)</code> that halves the range, <b>spawn</b>s one half, computes the other itself, <b>sync</b>s and adds — with a serial cutoff below which it just loops. Then a comment gives the recurrences: work T₁(n) = 2T₁(n/2) + Θ(1) = Θ(n); span T∞(n) = T∞(n/2) + Θ(1) = Θ(lg n).`,
    starter: 'P-SUM(A, lo, hi)\n    \n', define: ['psum'], call: ['p-sum'], maxLoop: 1,
    correctness: [
     {label: 'Serial base case at a cutoff', w: 2, test: lgRx(/if[^\n]*(hi\s*-\s*lo|<=\s*(cutoff|threshold|1|k))/), hint: 'if hi − lo ≤ CUTOFF: loop and return the sum'},
     {label: 'Splits the range at a midpoint', w: 2, test: lgRx(/mid\s*=/), hint: 'mid = ⌊(lo + hi) / 2⌋'},
     {label: 'spawn on one half, direct call on the other', w: 3, test: lgRx(/spawn[^\n]*p-?sum|p-?sum[^\n]*spawn/), hint: 'x = spawn P-SUM(A, lo, mid); y = P-SUM(A, mid+1, hi)'},
     {label: 'sync before combining', w: 3, test: lgRx(/sync[\s\S]{0,160}(x\s*\+\s*y|return)/), hint: 'sync; return x + y — never read the spawned result early'},
     {label: 'Adds the two halves', w: 2, test: lgRx(/x\s*\+\s*y|sum[^\n]*\+/), hint: 'return x + y'}],
    efficiency: [
     {label: 'Only ONE child is spawned — two spawns would still be correct here but serial code between them is the lesson', w: 4, test: (t, P) => (P.body('psum').match(/\bspawn\b/g) || []).length === 1, hint: 'x = spawn …; y = P-SUM(…) — one spawned, one inline.'},
     {label: 'span Θ(lg n): recursion halves, not decrements', w: 6, test: lgRx(/mid|\/\s*2|half/), hint: 'Halving gives depth lg n; n−1 splitting gives depth n.'}],
    model: `P-SUM(A, lo, hi)                   // work Θ(n), span Θ(lg n)
    if hi - lo <= CUTOFF                  // serial cutoff
        s = 0
        for i = lo to hi
            s = s + A[i]
        return s
    mid = floor((lo + hi) / 2)
    x = spawn P-SUM(A, lo, mid)
    y = P-SUM(A, mid + 1, hi)             // parent does half the work itself
    sync                                  // wait for the spawned child
    return x + y
    // T1(n) = 2*T1(n/2) + O(1) = O(n);  Tinf(n) = Tinf(n/2) + O(1) = O(lg n)`}; },
  () => ({id: 'learn-pmatvec', topic: 't22', title: 'P-MAT-VEC without a determinacy race',
   prompt: `A physics sim multiplies an n×n matrix A by a vector x every step. Write <code>P-MAT-VEC(A, x, n)</code> computing y[i] = Σⱼ A[i,j]·x[j] with a <b>parallel for</b> over rows, and state in comments why it is race-free (each iteration writes only its own y[i]) and its work/span: T₁ = Θ(n²), T∞ = Θ(lg n) + Θ(n) = Θ(n).`,
   starter: 'P-MAT-VEC(A, x, n)\n    \n', define: ['pmatvec'], call: [], maxLoop: 2,
   correctness: [
    {label: 'Uses a parallel for over the rows', w: 3, test: lgRx(/parallel\s+for|par\s+for|spawn/), hint: 'parallel for i = 1 to n'},
    {label: 'Each row dot-products against x', w: 3, test: lgRx(/y\s*\[\s*i\s*\][^\n]*(\+|\+=|sum)|a\s*\[\s*i|a\.row/), hint: 'y[i] = Σ_j A[i,j] * x[j]'},
    {label: 'Writes only y[i] inside iteration i (race-free)', w: 3, test: lgRx(/y\s*\[\s*i\s*\]\s*=/), hint: 'no shared accumulator — each strand owns its y[i]'}],
   efficiency: [
    {label: 'Θ(n²) work: no redundant recomputation', w: 5, test: (t, P) => P.maxLoop <= 2, hint: 'One inner serial loop per row.'},
    {label: 'No locks/atomics needed (private output per strand)', w: 5, test: t => !/lock|atomic|mutex/.test(t), hint: 'Disjoint y[i] writes need no synchronization.'}],
   model: `P-MAT-VEC(A, x, n)                 // race-free: iteration i writes only y[i]
    parallel for i = 1 to n               // span: lg n halving + one row's work
        y[i] = 0
        for j = 1 to n
            y[i] = y[i] + A[i, j] * x[j]
    return y
    // T1 = O(n^2);  Tinf = O(lg n) + O(n) = O(n);  parallelism = O(n)`})
 ]
});
