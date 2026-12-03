// ======================= GROUND-UP EXPLANATIONS: FINAL (POST-MT4) =======================
Object.assign(GROUND, {

t20: {
 problem: `<p>A network of pipes runs from a source s to a sink t, and each pipe has a capacity. How much can flow from s to t per second? This is <b>maximum flow</b>. The same model covers traffic, data networks, and matching problems such as assigning workers to jobs.</p>`,
 words: [
  ['Flow network', 'A directed graph with a capacity c(u, v) ≥ 0 on each edge, a source s and a sink t.'],
  ['Flow f', 'An amount f(u, v) on each edge with 0 ≤ f(u, v) ≤ c(u, v) (capacity constraint), and inflow = outflow at every vertex except s and t (conservation).'],
  ['|f|', 'The value of the flow: the net amount leaving s.'],
  ['Residual capacity', 'c_f(u, v) = c(u, v) − f(u, v) forward, and c_f(v, u) = f(u, v) backward (flow you could cancel).'],
  ['Residual network G_f', 'All edges with positive residual capacity.'],
  ['Augmenting path', 'An s→t path in G_f. Its bottleneck is the smallest residual capacity on it.'],
  ['Cut (S, T)', 'A split with s ∈ S and t ∈ T. Its capacity is the sum of c(u, v) over edges from S to T only.']
 ],
 idea: `<p><b>Ford-Fulkerson:</b> while there is an augmenting path in the residual network, push its bottleneck amount along it. When no path is left, the flow is maximum.</p><p>Backward edges are what make this work. They let a later path reroute flow that an earlier path sent the wrong way, so an early bad choice can always be undone. <b>Edmonds-Karp</b> is Ford-Fulkerson where each path is found by BFS (fewest edges).</p>`,
 walk: `<p>Network: s→a 1, s→b 1, a→b 1, a→t 1, b→t 1. Suppose the first path chosen is the bad one.</p><ol><li>Path s→a→b→t, bottleneck 1. |f| = 1. Now s→a, a→b and b→t are full.</li><li>Residual network: s→b 1, backward b→a 1 (from the flow on a→b), and a→t 1.</li><li>Path s→b→a→t, bottleneck 1. Pushing along b→a cancels the flow on a→b. |f| = 2.</li><li>Final flow: s→a→t and s→b→t, 1 each. a→b carries 0.</li><li>No path is left: from s, every edge is full. Cut S = {s}: capacity 1 + 1 = 2 = |f|. The flow is maximum.</li></ol><p>Without the backward edge, step 3 would be impossible and the algorithm would stop at 1.</p>`,
 why: `<p><b>Weak duality:</b> all flow from s to t must cross any cut, so |f| ≤ c(S, T) for every flow and every cut. <b>Max-flow min-cut theorem:</b> when G_f has no augmenting path, let S be the vertices reachable from s in G_f. Every edge from S to T is full (otherwise its endpoint would be reachable), and every edge from T to S carries 0 (otherwise its backward residual edge would make its tail reachable). So |f| = c(S, T), and by weak duality neither can be improved.</p>`,
 cost: `<p>Ford-Fulkerson with integer capacities: each augmentation adds at least 1, so at most |f*| augmentations of O(E) each, O(E·|f*|). That can be huge when capacities are large. Edmonds-Karp: O(VE) augmentations, each O(E) by BFS, O(VE²) regardless of capacities. Bipartite matching: add s and t with capacity-1 edges, O(VE).</p>`,
 stuck: [
  'Counting edges from T back to S in the cut capacity. Only S→T edges count.',
  'Leaving out backward edges. The algorithm can then get stuck below the maximum.',
  'Thinking the min cut is the cut with the fewest edges. It is the one with the smallest total capacity.',
  'Mixing up Ford-Fulkerson (the method, any path) and Edmonds-Karp (BFS paths, O(VE²)).'
 ],
 check: [
  ['What is the residual capacity of an edge with c = 7 and f = 3, in each direction?', '4 forward and 3 backward.'],
  ['After Ford-Fulkerson stops, how do you find the min cut?', 'S = everything reachable from s in the final residual network; T = the rest.'],
  ['Why can |f| never exceed any cut\'s capacity?', 'Every unit of flow from s to t has to cross from S to T, and the S→T edges can carry at most their capacities.'],
  ['How does bipartite matching become a flow problem?', 'Edge s→(each left vertex) with capacity 1, left→right edges with capacity 1, and (each right vertex)→t with capacity 1. An integer max flow is a maximum matching.']
 ]
},

t24: {
 problem: `<p>Some problems have fast algorithms (sorting, shortest paths, MST). For others, such as finding a Hamiltonian cycle, satisfying a Boolean formula, or packing a knapsack exactly, nobody has ever found one. <b>NP-completeness</b> shows that a whole family of these problems stand or fall together: a polynomial algorithm for any one of them would give one for all of them. Proving your problem is NP-complete is strong evidence you should stop looking for an exact fast algorithm.</p>`,
 words: [
  ['Decision problem', 'A yes/no question, such as "does G have a vertex cover of size ≤ k?". The theory is stated for these.'],
  ['P', 'Decision problems solvable in polynomial time, O(n^c).'],
  ['NP', 'Decision problems where a "yes" answer has a certificate that can be checked in polynomial time.'],
  ['Certificate', 'A proposed solution, such as the cycle itself or the truth assignment, that a verifier checks.'],
  ['Reduction A ≤_P B', 'A polynomial-time transformation f of A\'s instances into B\'s instances such that x is a yes for A exactly when f(x) is a yes for B.'],
  ['NP-hard', 'Every problem in NP reduces to it.'],
  ['NP-complete (NPC)', 'In NP and NP-hard.']
 ],
 idea: `<p>A reduction A ≤_P B says "A is no harder than B": if you can solve B fast, you can solve A fast by transforming and then calling B. So to show a new problem B is hard, reduce a <i>known</i> hard problem A <b>to</b> B. The direction is: known → new.</p><p>The recipe to prove B NP-complete. 1. Show B ∈ NP: describe the certificate and a polynomial verifier. 2. Pick a known NPC problem A. 3. Give a polynomial transformation f from A to B. 4. Prove x ∈ A ⇒ f(x) ∈ B. 5. Prove f(x) ∈ B ⇒ x ∈ A.</p>`,
 walk: `<p>Prove VERTEX-COVER is NP-complete, using CLIQUE.</p><ol><li><b>In NP:</b> the certificate is a set C. Check |C| ≤ k and that every edge has an endpoint in C: O(V + E).</li><li><b>Known NPC:</b> CLIQUE (does G have a clique of size k?).</li><li><b>Transform:</b> given (G, k), output (Ḡ, n − k), where Ḡ is the complement graph (an edge exactly where G has none). Building it takes O(V²).</li><li><b>Example:</b> G has vertices a, b, c, d and edges ab, bc, ca, ad. {a, b, c} is a 3-clique. Ḡ has edges bd and cd. {d}, of size 4 − 3 = 1, covers both.</li><li><b>Clique ⇒ cover:</b> the clique's vertices have no edges between them in Ḡ, so every edge of Ḡ touches a vertex outside the clique. Those n − k vertices form a cover.</li><li><b>Cover ⇒ clique:</b> if C covers Ḡ, no Ḡ edge lies within V − C, so every pair in V − C is joined in G. That is a clique of size n − |C| ≥ k.</li></ol>`,
 why: `<p>Reductions compose: if A ≤_P B by a transformation running in time p(n), then f(x) has size at most p(n). A polynomial algorithm for B then runs in time q(p(n)), which is still polynomial. So if any NP-complete problem were in P, every NP problem would be, and P = NP. The first NPC problem (CIRCUIT-SAT or SAT, by Cook-Levin) was proved directly; every later one is proved by a chain of reductions from it.</p>`,
 cost: `<p>No polynomial algorithm is known for any NPC problem. Brute force tries every certificate: 2ⁿ truth assignments, n! orderings for HAM-CYCLE, C(n, k) subsets for CLIQUE. Some, like SUBSET-SUM in O(n·t), are pseudo-polynomial: polynomial in the numeric value t, but exponential in the number of bits needed to write t.</p>`,
 stuck: [
  'Reducing in the wrong direction. Showing new ≤_P known proves nothing about the new problem\'s hardness.',
  'Thinking NP means "not polynomial". It means "a yes answer can be verified in polynomial time". Every problem in P is also in NP.',
  'Proving only one direction of the "iff". Both directions are needed.',
  'Forgetting the "in NP" part. Without it you have only shown NP-hard.'
 ],
 check: [
  ['To prove B is NP-hard, which reduction do you give: A ≤_P B or B ≤_P A (A known NPC)?', 'A ≤_P B: transform the known problem into the new one.'],
  ['What is a certificate for HAM-CYCLE, and how long does checking take?', 'The ordered list of vertices. Check that each vertex appears once and consecutive vertices (including last → first) are adjacent: polynomial time.'],
  ['Is SUBSET-SUM\'s O(n·t) algorithm a proof that P = NP?', 'No. t can be exponential in the input length (the number of bits), so O(n·t) is not polynomial in the input size.'],
  ['If someone found a polynomial algorithm for 3-SAT, what would follow?', 'P = NP, because every NP problem reduces to 3-SAT.']
 ]
},

t25: {
 problem: `<p>If a problem is NP-complete, we probably can't solve it exactly in polynomial time. But we can often find, quickly, an answer that is <b>provably close</b> to the best one, for example a vertex cover at most twice the smallest. Those are approximation algorithms.</p>`,
 words: [
  ['OPT (C*)', 'The cost of an optimal solution.'],
  ['Approximation ratio ρ(n)', 'For every input, max(C/C*, C*/C) ≤ ρ(n). For minimization this says C ≤ ρ·C*.'],
  ['ρ-approximation', 'A polynomial-time algorithm with ratio ρ.'],
  ['Maximal matching', 'A set of edges with no shared endpoints, to which no more edges can be added.'],
  ['Triangle inequality', 'c(u, w) ≤ c(u, v) + c(v, w): going direct is never longer. "Metric TSP" assumes this.'],
  ['Lower bound on OPT', 'Something we can compute that OPT can\'t beat. Every ratio proof compares the algorithm to one.']
 ],
 idea: `<p>We don't know OPT, so we can't compare against it directly. Instead, find a quantity L with L ≤ OPT, and show the algorithm's cost is at most ρ·L. Then cost ≤ ρ·L ≤ ρ·OPT.</p><p>Vertex cover: the edges the algorithm picks form a matching, and any cover needs a different vertex for each matching edge, so |M| ≤ OPT. Metric TSP: deleting one edge of the optimal tour leaves a spanning tree, so MST ≤ OPT.</p>`,
 walk: `<p><b>APPROX-VERTEX-COVER</b> on edges ab, bc, be, cd, de: pick any remaining edge, add both endpoints, remove every edge they touch.</p><ol><li>Pick ab. C = {a, b}. Remove ab, bc, be.</li><li>Remaining cd, de. Pick cd. C = {a, b, c, d}. Remove cd, de.</li><li>No edges left. |C| = 4.</li><li>OPT = {b, d}, size 2, covers ab, bc, be, cd, de. Ratio 4/2 = 2, exactly the bound.</li></ol><p><b>APPROX-TSP-TOUR</b> (metric): build an MST, walk it in preorder, and skip vertices already visited. The full walk around the tree costs 2·MST. Skipping (shortcutting) never adds cost because of the triangle inequality. So tour ≤ 2·MST ≤ 2·OPT.</p>`,
 why: `<p>Vertex cover: the picked edges M share no endpoints (both endpoints of each are removed once picked). The algorithm returns |C| = 2|M|. Any cover, including the optimal one, must contain at least one endpoint of each edge in M, and those endpoints are all different, so OPT ≥ |M|. Therefore |C| = 2|M| ≤ 2·OPT.</p>`,
 cost: `<p>APPROX-VERTEX-COVER: O(V + E), ratio 2. APPROX-TSP-TOUR: O(V²) (Prim on the complete graph), ratio 2 for metric TSP. Greedy set cover: ratio H(max set size) ≤ ln n + 1. Randomized MAX-3-CNF: expected 7/8 of clauses satisfied, an 8/7-approximation in expectation. General TSP without the triangle inequality: no constant-ratio approximation unless P = NP.</p>`,
 stuck: [
  'Adding just one endpoint per edge. On a star with n leaves, always taking the leaf gives n vertices while OPT = 1.',
  'Comparing against OPT directly in a proof. You don\'t know OPT; compare with a lower bound like |M| or the MST.',
  'Using the TSP doubling argument without the triangle inequality. Shortcuts can then make the tour longer.',
  'Thinking an approximation for one NPC problem transfers through a reduction to another. Reductions preserve yes/no answers, not solution costs.'
 ],
 check: [
  ['Why is |M| ≤ OPT in the vertex-cover proof?', 'The edges of M share no endpoints, and any cover needs at least one endpoint of each, so it needs |M| different vertices.'],
  ['Why is MST ≤ OPT for TSP?', 'Delete any edge of the optimal tour. What remains is a spanning tree, which costs at least the MST.'],
  ['A minimization algorithm returns 15 and you know OPT ≥ 6. What ratio can you claim for this instance?', '15/6 = 2.5.'],
  ['Does a ratio of 2 mean the algorithm always returns exactly twice OPT?', 'No. It is a worst-case upper bound; on many inputs it does much better.']
 ]
},

t22: {
 problem: `<p>Modern computers have many processors. How do we write algorithms that use them, and how do we measure how fast they will run on P processors? The fork-join model and two numbers, <b>work</b> and <b>span</b>, let us predict running time without knowing the exact machine.</p>`,
 words: [
  ['spawn', 'The called procedure <i>may</i> run in parallel with the caller.'],
  ['sync', 'Wait until all spawned children have finished.'],
  ['parallel for', 'All iterations may run in parallel.'],
  ['Serialization', 'The program with spawn, sync and parallel deleted. It is ordinary sequential code with the same result.'],
  ['Work T₁', 'Total time on one processor, i.e. the running time of the serialization.'],
  ['Span T∞', 'The length of the longest chain of steps that must happen one after another (the critical path). This is the time with unlimited processors.'],
  ['Parallelism T₁/T∞', 'The most speedup you can get, however many processors you have.'],
  ['Determinacy race', 'Two parallel strands touch the same memory location and at least one writes. The result can depend on timing.']
 ],
 idea: `<p>Two lower bounds hold for any schedule on P processors. <b>Work law:</b> T_P ≥ T₁/P (P processors can do at most P steps at a time). <b>Span law:</b> T_P ≥ T∞ (the critical path can't be shortened). A greedy scheduler, one that never leaves a processor idle when work is ready, achieves T_P ≤ T₁/P + T∞, within a factor of 2 of the best possible.</p><p>When combining pieces: work always adds. Span adds for pieces run one after another, and takes the max for pieces run in parallel.</p>`,
 walk: `<p><b>Parallel array sum</b> of A[1..n]: spawn the sum of the left half, compute the right half, sync, add.</p><ol><li>Work: T₁(n) = 2T₁(n/2) + Θ(1) = Θ(n). The same additions as the loop.</li><li>Span: T∞(n) = T∞(n/2) + Θ(1) = Θ(lg n). The halves run in parallel, so take the max of the two (equal) spans, plus one add.</li><li>Parallelism: Θ(n / lg n).</li><li>With n = 1024: about 1023 additions of work and about 10 levels of span. On P = 8 processors, the greedy bound gives T₈ ≤ 1023/8 + 10 ≈ 138 steps. The laws give T₈ ≥ max(128, 10) = 128.</li></ol><p><b>A race:</b> x = 0, then two parallel strands each do x = x + 1. Each strand reads x, adds 1 and writes. If both read 0 before either writes, both write 1, and the final x is 1 instead of 2.</p>`,
 why: `<p>Greedy bound: at each step, either all P processors are busy (a "complete" step) or some are idle (an "incomplete" step). There can be at most T₁/P complete steps, because each does P units of work. On every incomplete step, all ready strands run, so the remaining critical path gets one step shorter. That means at most T∞ incomplete steps. Total: T_P ≤ T₁/P + T∞.</p>`,
 cost: `<p>P-FIB(n): work Θ(φⁿ), span Θ(n). parallel for over n iterations: span Θ(lg n) for the loop control plus the largest iteration span. P-MAT-VEC: work Θ(n²), span Θ(n). Merge sort with a serial merge: work Θ(n lg n), span Θ(n), parallelism only Θ(lg n). With a parallel merge, the span drops to polylogarithmic (Θ(lg³ n) in CLRS).</p>`,
 stuck: [
  'Adding spans of parallel pieces. Parallel pieces take the max; only sequential pieces add.',
  'Thinking more processors always help. Beyond P ≈ T₁/T∞, the span law dominates and extra processors sit idle.',
  'Thinking spawn forces parallel execution. It only allows it; the scheduler decides.',
  'Forgetting that parallelism never changes the work. A Θ(n²) algorithm stays Θ(n²) work on any number of processors.'
 ],
 check: [
  ['T₁ = 1000, T∞ = 10, P = 4. Bound T₄ from above and below.', 'Below: max(1000/4, 10) = 250. Above (greedy): 250 + 10 = 260.'],
  ['What is the maximum useful number of processors here?', 'About the parallelism T₁/T∞ = 100.'],
  ['Why does a parallel for over n iterations have Θ(lg n) span even if each iteration is O(1)?', 'It is implemented by recursively splitting the range in half, which is a tree of depth lg n.'],
  ['How do you remove a race when each strand computes one output?', 'Give each strand its own output location (like y[i] in P-MAT-VEC), so no two strands write the same place.']
 ]
}

});
