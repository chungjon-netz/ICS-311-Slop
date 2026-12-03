# ICS 311 · Final Exam Crib Sheet
> **Fri 12/18, 9:45–11:45am** · Cumulative: Topics 1–14, 16–20, 22, 24 & 25. New since MT4: max flow (20), NP (24), approximation (25), parallel (22). CLRS 4e Ch 1–15, 19–24, 26, 34, 35.

## 0 · Master table

### Running times (know them all)
| Algorithm | Time |
|---|---|
| insertion / merge / heap / quick sort | n best·n² / n lg n / n lg n / n lg n expected |
| BUILD-MAX-HEAP | Θ(n); heapify O(lg n) |
| RANDOMIZED-SELECT / SELECT | Θ(n) expected / worst |
| counting / radix / bucket | Θ(n+k) / Θ(d(n+k)) / Θ(n) exp |
| BST ops / red-black | O(h) / O(lg n) |
| hash chaining / open addr | Θ(1+α) exp / probes ≤ 1/(1−α) |
| BFS / DFS / topo / SCC | Θ(V + E) lists |
| Union-Find | O(m α(n)) amortized |
| Kruskal / Prim | O(E lg V) / O(E lg V) heap, Θ(V²) array |
| Bellman-Ford / DAG-SP / Dijkstra | Θ(VE) / Θ(V+E) / O((V+E) lg V) |
| Floyd-Warshall / Johnson | Θ(V³) / O(V² lg V + VE) |
| Edmonds-Karp max flow | O(VE²) |
| approx VC / metric TSP / set cover | 2 / 2 / H(d) = O(lg n) |

### Facts worth a point each
- Comparison sorts: Ω(n lg n) (n! leaves). Linear sorts escape by not comparing; radix needs a stable digit sort.
- Distinct weights ⇒ unique MST; +c to all weights keeps the MST but changes shortest paths.
- Dijkstra needs w ≥ 0; adding a constant does NOT fix negatives (use Johnson's h).
- FW: k is the outermost loop; d[i,i] < 0 ⇒ negative cycle.
- Max flow = min cut: exhibit the cut (reachable in G_f) to certify.
- NP-complete = in NP AND NP-hard; reduce a known NPC problem TO yours.

## 1 · Analysis & recurrences (T1–3, 5, 7)

### Correctness + cost
- Algorithm correct ⇔ right output on EVERY instance; test ≠ proof.
- Loop invariant: init / maintenance / termination. Know: insertion sort "A[1..i−1] sorted", PARTITION "A[p..i] ≤ x < A[i+1..j−1]", BFS queue in non-decreasing d.
- RAM model: T(n) = Σ cᵢ·tᵢ. Worst = guarantee; average needs a distribution.
- Insertion sort Θ(n+#inversions); stable, in place.

### Asymptotics
- O ∃c upper · Ω ∃c lower · Θ both · o ∀c strict · ω. Θ ⇔ O∩Ω. f=g ⇒ O,Ω,Θ and o,ω fail.
- Limit test: 0 ⇒ o, finite ⇒ Θ, ∞ ⇒ ω.
- Ladder: lg* < lg lg < lg < lgᵏ < n^ε < n < n lg n < n² < aⁿ < n! < nⁿ. lg(n!) = Θ(n lg n); Σ 1..n O(1) = O(n).

### Recurrences
- Substitution: same-constant induction; recursion tree: nodes×cost per level; master: compare f to n^(log_b a); case 3 needs regularity af(n/b) ≤ cf(n).
- 2T(n/2)+Θ(n) = Θ(n lg n); T(n/2)+Θ(1) = Θ(lg n); combine-dominant ⇒ Θ(f).

### Probabilistic
- Indicator I{event}: E = Pr. Linearity needs no independence.
- Hiring: E = ln n + O(1). Quicksort pair-compared: Pr = 2/(j−i+1) ⇒ Θ(n lg n). Randomized algo ⇒ bound holds for every input.

## 2 · Data structures (T4, 6, 8, 9, 11)

### Elementary + hashing
- Stack O(1) LIFO; circular queue of n holds n−1; doubly-linked delete given ptr Θ(1), singly Θ(n); left-child right-sibling Θ(n) space.
- Chaining: Θ(1+α) expected; division m prime; multiplication A ≈ (√5−1)/2; open addr needs tombstones, α < 1, probes 1/(1−α).

### Heaps
- Indices: ⌊i/2⌋, 2i, 2i+1; parent ≥ children only (not sorted). BUILD Θ(n) via Σ h/2ʰ. Heapsort in place, not stable. PQ: max Θ(1), extract/increase/insert O(lg n).

### BST + balanced
- All ops O(h); inorder prints sorted; successor = min of right subtree else climb-from-left; 2-child successor has no left child (TRANSPLANT works); sorted inserts ⇒ h = n.
- 2-3-4: 1–3 keys, leaves same depth; split on the way down.
- Red-black: root/leaves black, no red-red, equal black-height ⇒ h ≤ 2 lg(n+1); ≤ 2 rotations per insert.

## 3 · Design paradigms (T12, 13)

### Backtracking & DP
- Backtrack: choose → recurse → unmake; prune early; exponential. DP when subproblems overlap.
- DP: optimal substructure + overlapping subproblems; rod Θ(n²), 0-1 knapsack Θ(nW) pseudo-poly, matrix chain Θ(n³), LCS Θ(mn) (match: diag+1 else max(up,left)).

### Greedy
- Needs greedy-choice + optimal substructure; prove by exchange. Activity selection: earliest finish (latest start also optimal). Fractional knapsack greedy, 0-1 DP. Huffman: n−1 merges of two rarest; B(T)=Σfreq·depth; coins 1..cᵏ OK, {1,3,4} fails.

## 4 · Graphs I: traversal, MST, disjoint sets (T14, 16, 17)

### BFS/DFS/topo/SCC
- BFS: mark on discovery; u.d = δ(s,u); unweighted only. Bipartite = 2-color BFS.
- DFS: d/f ∈ [1, 2V]; parenthesis (nest ⇔ descendant); white-path; back edge ⇔ cycle; undirected ⇒ tree+back only.
- Topo = decreasing f; DAG edge has u.f > v.f. Kahn: in-degree queue, leftovers = cycle.
- SCC: DFS(G), Gᵀ, DFS(Gᵀ) in decreasing f; G^SCC is a DAG.

### Union-Find
- MAKE-SET/FIND-SET(compress)/LINK by rank/UNION roots; tie → 2nd root parents, rank+1. Rank ≤ ⌊lg n⌋. O(m α(n)) amortized. No edge deletion.

### MST
- Cut property: light edge across an A-respecting cut is safe (proof: swap heavier path edge, w(T′) ≤ w(T)).
- Kruskal O(E lg V), forest on disconnected; Prim key = cheapest edge TO THE TREE (≠ Dijkstra's distance); Θ(V²) array for dense.
- Fib heap: insert/decrease-key O(1) amortized; Φ = t+2m; size ≥ F_(k+2) ≥ φᵏ ⇒ D(n) = O(lg n).

## 5 · Graphs II: shortest paths, flow (T18, 19, 20)

### SSSP / APSP
- RELAX: v.d > u.d + w ⇒ update; v.d ≥ δ always; subpaths shortest.
- Bellman-Ford Θ(VE), V−1 passes + check ⇒ neg-cycle flag; DAG-SP Θ(V+E); Dijkstra: settled = final iff w ≥ 0.
- FW: d⁽ᵏ⁾ = min(d⁽ᵏ⁻¹⁾, dᵢₖ + dₖⱼ), k outermost, Θ(V³)/Θ(V²). Johnson: h = BF from super-source, ŵ = w + h(u) − h(v) ≥ 0, then V × Dijkstra.

### Max flow
- Residual: fwd c−f, bwd f (undo); augment by bottleneck.
- Max-flow min-cut: f max ⇔ no aug path ⇔ val(f) = c(S,T); S = reachable in G_f. FF O(E·f*), EK O(VE²).
- Bipartite matching: s→L unit, pairs unit, R→t; vertex caps → split v_in→v_out; disjoint paths → unit caps.

## 6 · Hardness & beyond (T24, 25, 22)

### NP-completeness
- P solvable poly; NP verifiable poly w/ certificate; NP-hard everything ≤ₚ it; NPC = both.
- Prove B is NPC: (1) B ∈ NP (certificate + poly verifier); (2) known A ≤ₚ B, poly construction, iff both ways.
- Chain: CIRCUIT-SAT(Cook-Levin) → SAT → 3-CNF → CLIQUE → VC (complement: k-clique ⇔ IS k ⇔ cover n−k) → HAM → TSP; SUBSET-SUM weakly NPC.

### Approximation
- ρ: max(C/C*, C*/C) ≤ ρ worst-case. APX ⊃ PTAS ⊃ FPTAS.
- VC 2: matching witness C = 2·A ≤ 2·OPT (A = matching). Metric TSP 2: MST + preorder + shortcut (Δ-inequality). General TSP: nothing unless P=NP. Set cover H(d) ≈ ln d.

### Parallel
- spawn/sync; strands + precedence DAG; race = shared write.
- Work T₁ serial; span T∞ critical path; parallelism T₁/T∞. Serial: both add; parallel: work adds, span maxes. Laws: T_P ≥ T₁/P, ≥ T∞; greedy T_P ≤ T₁/P + T∞.
- P-FIB: T₁ Θ(φⁿ), T∞ Θ(n). Merge sort w/ serial merge: span Θ(n) ⇒ parallelism Θ(lg n).

## 7 · Proof patterns & pathways

### Proof index
| Pattern | Used for |
|---|---|
| loop invariant | sorts, BFS, Kruskal/Prim, Dijkstra, BF |
| exchange | greedy, Huffman, cut property, TSP shortcut |
| indicators + linearity | hiring, quicksort, bucket |
| amortized/potential | build-heap, union-find, Fib Φ = t+2m |
| decision tree | Ω(n lg n) sort bound |
| telescoping | Johnson reweight |
| reduction | NPC proofs, matching→flow, inapproximability |
| witness vs OPT | VC matching, TSP MST, set-cover charge |
| work/span recurrence | P-FIB, parallel-for |

### Attack order
- Items/intervals → sort+greedy; overlap → DP; enumerate → backtrack; pairwise/grid/matrix → graph; yes/no hard → NPC or approximate; concurrent → work/span.
- Graph: connect→MST; order→topo; path 1src→BFS/DAG/Dijkstra/BF; all pairs→FW/Johnson; throughput→max flow; dynamic edges→union-find.
- Pseudocode: name procedures, call ADT ops, sort once, mark on discovery, adjacency lists, div/mod, memoize — Correctness 40 / Modularity 30 / Efficiency 30.
