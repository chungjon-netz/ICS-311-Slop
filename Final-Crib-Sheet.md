# ICS 311 · Final Exam Crib Sheet

**Exam:** Fri 12/18, 9:45–11:45am (finals week). **Covers:** cumulative — every topic taught, weeks 1–16: Topics 1–14, 16–20, 22, 24 & 25.
**New since MT4:** Topic 20 (Max Flow), Topic 24 (NP-Completeness), Topic 25 (Approximation), Topic 22 (Parallel Algorithms). Everything else is reviewed in the Midterm 1–4 crib sheets, which go deeper; this sheet is the one-page-per-area summary of the whole course.

> **CLRS 4th-edition chapter map for the whole course.** Ch 1–2 (algorithms, correctness, insertion sort, merge sort) · Ch 3 (asymptotics) + App. A (sums) · Ch 4 (recurrences: substitution, recursion tree, master, Akra-Bazzi) · Ch 5 (probabilistic analysis, indicator variables) · Ch 6 (heaps) · Ch 7 (quicksort) · Ch 8 (lower bounds, counting/radix/bucket) · Ch 9 (selection) · Ch 10 (elementary structures) · Ch 11 (hashing) · Ch 12 (BSTs) · Ch 13 (red-black) · Ch 14 (DP) · Ch 15 (greedy, Huffman) · Ch 19 (disjoint sets) · Ch 20 (BFS/DFS/topo/SCC) · Ch 21 (MST) · Ch 22 (SSSP) · Ch 23 (APSP) · Ch 24 (max flow) · Ch 26 (parallel algorithms) · Ch 34 (NP-completeness) · Ch 35 (approximation). Fibonacci heaps: 3e Ch 19 (online only in 4e). Erickson Ch 1–3 (recursion, backtracking, DP).

---

## 0. The 60-second master table (memorize this)

| Algorithm | Time | Notes |
|---|---|---|
| Insertion sort | Θ(n) best, Θ(n²) worst/avg | in place, stable; Θ(n + inversions) |
| Merge sort | Θ(n lg n) | stable, Θ(n) space, not in place |
| Heapsort | Θ(n lg n) | in place, not stable |
| BUILD-MAX-HEAP | **Θ(n)** | Σ h/2ʰ converges; heapify O(lg n) |
| Quicksort | Θ(n lg n) expected; Θ(n²) worst | in place, not stable |
| RANDOMIZED-SELECT | Θ(n) expected | quickselect |
| SELECT (median of medians) | Θ(n) worst | groups of 5 |
| Counting sort | Θ(n + k) | stable; keys ≤ k |
| Radix sort | Θ(d(n + k)) | d digits; needs a stable subroutine |
| Bucket sort | Θ(n) expected | uniform input |
| Comparison-sort lower bound | **Ω(n lg n)** | n! leaves ⇒ height ≥ lg(n!) |
| BST ops | O(h); Θ(lg n) balanced, Θ(n) degenerate | expected h = O(lg n) random build |
| Red-black ops | O(lg n) worst | h ≤ 2 lg(n + 1) |
| Hash table (chaining) | Θ(1 + α) expected search | α = n/m load factor |
| Open addressing | expected probes ≤ 1/(1 − α) | uniform hashing; α < 1 |
| Rod cutting / LCS / matrix-chain | Θ(n²) / Θ(mn) / Θ(n³) | canonical DPs |
| Activity selection | Θ(n) after sort | earliest finish time |
| Huffman | Θ(n lg n); Θ(n) presorted | prefix code; B(T) = Σ freq·depth |
| BFS / DFS | Θ(V + E) lists, Θ(V²) matrix | unweighted shortest paths; d/f times |
| Topological sort / SCC | Θ(V + E) | DAG only; Kosaraju = 2 DFS + Gᵀ |
| Union-Find | O(m α(n)) total | rank + path compression; amortized |
| Kruskal | O(E lg V) | sorting dominates |
| Prim | O(E lg V) heap · O(E + V lg V) Fib · Θ(V²) array | array version for dense |
| Bellman-Ford | Θ(VE) | negative edges; detects neg cycles |
| DAG shortest paths | Θ(V + E) | topo order + relax |
| Dijkstra | O((V + E) lg V) heap · O(V lg V + E) Fib | **w ≥ 0 only** |
| Floyd-Warshall | Θ(V³) time, Θ(V²) space | APSP; d[i,i] < 0 ⇒ neg cycle |
| Johnson | O(V² lg V + VE) Fib | reweight then V × Dijkstra; sparse + neg |
| Ford-Fulkerson | O(E · |f*|) integer caps | residual + augmenting paths |
| Edmonds-Karp | **O(VE²)** | BFS shortest augmenting path |
| Max bipartite matching | via max flow | super-source/sink, unit caps |
| APPROX-VERTEX-COVER | Θ(V + E), ratio **2** | both ends of a maximal matching |
| Metric TSP approx | ratio 2 | MST + preorder walk + shortcut |
| Greedy set cover | ratio H(d) = O(lg n) | pick set covering most uncovered |
| Work/span/scheduler | T_P ≤ T₁/P + T∞ | work law T_P ≥ T₁/P; span law T_P ≥ T∞ |

**The five running-time laws:** comparison sorts can't beat n lg n · selection is Θ(n) · graph traversals are Θ(V + E) · greedy + DP trade off on optimal substructure · NP-complete = in NP and NP-hard.

---

## 1. Topics 1–2 · Algorithms, Correctness & Cost Analysis

- A **problem** is an input/output relation; an **algorithm** must halt with the correct output on **every** instance. Correctness is a proof obligation, not a testing record.
- **RAM model:** each primitive step costs O(1); T(n) = Σ cᵢ · (times line i runs). Worst case is a guarantee; average needs a stated input distribution.
- **Loop invariants** prove correctness: Initialization (true before iteration 1), Maintenance (preserved each pass), Termination (invariant + exit condition ⇒ the answer). Canonical invariants: insertion sort "A[1..i−1] holds the original elements, sorted"; linear search "x ∉ A[1..i−1]"; MERGE "A[p..k−1] holds the k − p smallest"; PARTITION "A[p..i] ≤ x < A[i+1..j−1]".
- Insertion sort: Θ(n) already sorted, Θ(n²) reversed, Θ(n + #inversions) generally; in place and **stable**.
- Stacks LIFO / queues FIFO O(1); circular queue of n slots holds n − 1 (empty slot distinguishes full); doubly-linked list insert/delete given a pointer Θ(1), singly-linked delete Θ(n) (needs predecessor); left-child right-sibling stores any rooted tree in Θ(n).

## 2. Topic 3 · Growth of Functions

- **O** upper (∃c: f ≤ c·g), **Ω** lower (∃c: f ≥ c·g), **Θ** = O ∩ Ω, **o** strict upper (∀c: f < c·g), **ω** strict lower — all "for n ≥ n₀". Θ ⇔ O and Ω (Theorem 3.1). o ⇒ O, never conversely; f = g ⇒ O, Ω, Θ all hold and o, ω fail.
- **Limit test:** lim f/g = 0 ⇒ o; finite positive ⇒ Θ; ∞ ⇒ ω. Incomparable pairs exist (n vs n^(1+sin n)).
- **Ladder:** 1 < lg* n < lg lg n < lg n < lgᵏ n < n^ε < n < n lg n < n² < aⁿ < n! < nⁿ. Log bases don't matter, exponent bases do; 2^(2n) ≠ O(2ⁿ); lg(n!) = Θ(n lg n).
- **Sums:** Σi = n(n+1)/2; Σxᵏ geometric; Hₙ = ln n + O(1); Σ lg k = Θ(n lg n); Σᵢ₌₁ⁿ O(1) = O(n) — the constant can't absorb n.
- O describes a bound, not a case: "worst case O(n²)" is fine; "O(n²) means n²" is wrong — use Θ when both bounds hold.

## 3. Topic 7 · Divide & Conquer and Recurrences

- Split → recurse → combine. T(n) = aT(n/b) + f(n); three required methods:
  - **Substitution:** guess, prove by induction with the *same* constant; "T ≤ cn + n = O(n)" fails because cn + n ≰ cn.
  - **Recursion tree:** (nodes per level) × (cost per node), sum over levels. Equal levels → Θ(n lg n); geometrically shrinking → root wins; growing → leaves win.
  - **Master theorem:** compare f(n) with n^(log_b a). Case 1: f polynomially smaller ⇒ Θ(n^(log_b a)). Case 2: f = Θ(n^(log_b a) lgᵏ n) ⇒ Θ(n^(log_b a) lg^(k+1) n). Case 3: f polynomially larger **and** regularity af(n/b) ≤ cf(n) ⇒ Θ(f). Gaps exist (n lg n vs n: use the tree).
- Key examples: 2T(n/2)+Θ(n) = Θ(n lg n) merge sort · T(n/2)+Θ(1) = Θ(lg n) binary search · Strassen 7T(n/2)+Θ(n²) = Θ(n^2.81) · 3T(n/3)+Θ(n²) = Θ(n²) when combine dominates.

## 4. Topics 9, 10 & 5B · Sorting, Heaps & Selection

- **Heaps:** nearly-complete tree in A[1..n]; PARENT ⌊i/2⌋, LEFT 2i, RIGHT 2i+1; heap property parent ≥ children (not sorted!). MAX-HEAPIFY O(h) assumes subtrees are heaps; BUILD-MAX-HEAP is **Θ(n)** (most nodes are near leaves: Σ ⌈n/2^(h+1)⌉·h = O(n)); HEAPSORT Θ(n lg n) in place, not stable. Priority queue: MAXIMUM Θ(1), EXTRACT O(lg n), INCREASE-KEY O(lg n), INSERT O(lg n).
- **Quicksort:** PARTITION invariant A[p..i] ≤ x < A[i+1..j−1]; expected Θ(n lg n), worst Θ(n²) on sorted input; randomized pivot kills worst-case inputs; the expected-time proof uses indicator variables on pairs (Pr[zᵢ, zⱼ compared] = 2/(j − i + 1), sum → O(n lg n)).
- **Selection:** min alone needs n − 1 comparisons; RANDOMIZED-SELECT Θ(n) expected; SELECT (median of medians, groups of 5) Θ(n) worst case; k-th smallest in a balanced BST with subtree sizes O(lg n).
- **Lower bound:** any comparison sort is Ω(n lg n) — a decision tree with n! leaves has height ≥ lg(n!) = Θ(n lg n). Linear sorts escape it by not comparing: counting sort Θ(n + k) (stable, keys 0..k), radix Θ(d(n + k)) (needs a stable digit sort, least-significant digit first), bucket Θ(n) expected under uniformity. **Stability matters:** radix breaks if the digit sort isn't stable.

## 5. Topics 5A–5B · Probabilistic Analysis

- **Indicator random variables:** I{event} ∈ {0,1} with E[I] = Pr[event]; linearity of expectation E[ΣXᵢ] = ΣE[Xᵢ] needs **no independence**. Hire m candidates: E[hires] = Σ 1/i = ln m + O(1).
- Probabilistic analysis averages over the input distribution (needs an assumption); a **randomized** algorithm imposes its own randomness so the expectation holds for *every* input (randomized quicksort, RANDOMIZED-SELECT).
- Standard results: expected inversions in a random permutation = n(n−1)/4; expected height of a randomly built BST = O(lg n); expected dice-roll sum = n(s+1)/2 for n s-sided dice.

## 6. Topics 4 & 6 · Hashing & Elementary Structures

- **Chaining:** expected unsuccessful-search Θ(1 + α), α = n/m, under simple uniform hashing; all dictionary ops Θ(1 + α) expected (delete Θ(1) with doubly-linked lists and a pointer).
- **Hash functions:** division h(k) = k mod m with m prime away from powers of 2; multiplication h(k) = ⌊m(kA mod 1)⌋, A ≈ (√5 − 1)/2; **universal** families make any fixed input safe in expectation.
- **Open addressing:** probe sequences (linear = primary clustering, quadratic = secondary, double hashing best); expected probes ≤ 1/(1 − α) under uniform hashing; DELETE needs tombstones and keeps α high — prefer chaining when deletes are common.
- Hash tables beat BSTs at O(1) expected dictionary ops but lose ordering, successor, min/max — pick by required operations.

## 7. Topics 8 & 11 · Search Trees

- **BST:** inorder walk prints keys sorted Θ(n); SEARCH/MIN/MAX/SUCCESSOR/PREDECESSOR/INSERT/DELETE all O(h). SUCCESSOR: right subtree → its minimum; else climb until arriving from a left child. Successor of a two-child node has **no left child** — that's why delete is a TRANSPLANT, not a swap. Sorted inserts ⇒ height n.
- **2-3-4 trees:** 1–3 keys/node, all leaves same depth ⇒ Θ(lg n); insert splits full nodes top-down; delete transfers from a sibling or fuses.
- **Red-black:** binary encoding of 2-3-4 (black node + red children = one 2-3-4 node). Properties: every node red or black; root and leaves(NIL) black; no red node has a red child; equal black-height on all root-leaf paths ⇒ h ≤ 2 lg(n+1). Rotations O(1) preserve inorder; insert fixup uses recolor + ≤ 2 rotations.

## 8. Topic 12 · Backtracking & Dynamic Programming

- **Backtracking:** recursive case analysis — make a choice, recurse, unmake; prune dead branches early. Canonical: n-queens, subset sum, text segmentation. Exponential worst case; it becomes DP when subproblems **overlap**.
- **DP recipe:** (1) characterize optimal substructure, (2) recursive value definition, (3) bottom-up table (or memoized top-down), (4) reconstruct the solution from choices. Needs optimal substructure **and** overlapping subproblems.
- Canonical DPs and costs: rod cutting Θ(n²); 0-1 knapsack Θ(nW) pseudo-polynomial; matrix chain Θ(n³); LCS Θ(mn) with c[i,j] = c[i−1,j−1]+1 on match else max(c[i−1,j], c[i,j−1]); optimal BST Θ(n³); edit distance, LIS. Greedy vs DP: greedy commits before solving subproblems and needs the exchange proof; DP compares solved subproblems.

## 9. Topic 13 · Greedy Algorithms & Huffman

- Correct greedy needs **greedy-choice property** (some optimal contains the choice) **and** optimal substructure; the proof is an **exchange argument** (swap the choice into an optimal solution, feasibility and cost preserved, induct).
- Activity selection: earliest **finish** time, Θ(n) after sort; latest start also optimal (time reversal); shortest-duration and fewest-overlaps fail. Fractional knapsack greedy (value density); **0-1 knapsack needs DP**.
- Huffman: n − 1 merges of the two least frequent ⇒ optimal prefix code; tree is **full**; B(T) = Σ freq·depth; lemmas: the two rarest can be deepest siblings, and B(T) = B(T′) + x.freq + y.freq. Θ(n lg n) heap, Θ(n) presorted. Coin powers 1..cᵏ greedy (base-c argument); {1,3,4} at 6 is the counterexample.

## 10. Topic 14 · Graphs, BFS, DFS, Topological Sort & SCC

- Representations: adjacency list Θ(V + E) / matrix Θ(V²); edge query O(deg u) vs O(1); transpose O(V + E) rebuild vs O(V²) in-place swap. Handshake: Σ deg = 2|E|.
- **BFS:** FIFO, mark on **discovery**, u.d = δ(s,u) when dequeued; queue d-values non-decreasing, spread ≤ 1; unweighted shortest paths only. Bipartite = BFS 2-coloring (same-color edge ⇒ odd cycle).
- **DFS:** timestamps 1 ≤ d < f ≤ 2|V|; **parenthesis theorem** (intervals nest or are disjoint; nesting ⇔ descendant); **white-path theorem** (v descends from u ⇔ all-white u⇝v path at u's discovery). Edge types: tree / back (→ gray = **cycle**) / forward / cross; undirected graphs have only tree and back edges; DAG ⇔ no back edges.
- **Topological sort:** decreasing finish times; exists iff DAG (key lemma: DAG edge (u,v) has u.f > v.f). **Kahn:** in-degree queue; leftovers ⇒ cycle.
- **SCC (Kosaraju):** DFS(G) for finish times, build Gᵀ, DFS(Gᵀ) in decreasing f; each 2nd-pass tree is one SCC; G^SCC is always a DAG.

## 11. Topic 16 · Disjoint Sets (Union-Find)

- Forest representation: MAKE-SET O(1); FIND-SET with **path compression** (two passes: find root, repoint); UNION = LINK roots by **rank** (smaller under larger; on ties the second root becomes parent, rank +1). Rank is an upper bound on height; rank r ⇒ ≥ 2ʳ nodes ⇒ rank ≤ ⌊lg n⌋.
- m operations cost **O(m α(n)) amortized** — α(n) ≤ 4 for any realistic n (Lemmas 19.11–19.13, Theorem 19.14; state the result, not the proof). Linked-list alternative: naive union Θ(n) amortized; weighted union O(m + n lg n).
- Use for **dynamic** connectivity (Kruskal, online edge insertions); static components → DFS is simpler. Union-Find can't delete edges (no reverse-delete).

## 12. Topic 17 · MST & Fibonacci Heaps

- **Cut property:** if A ⊆ some MST, cut (S, V−S) respects A, and (u,v) is a light edge across it, then (u,v) is **safe**. Proof: swap (u,v) for the heavier crossing edge on T's u⇝v path; w(T′) ≤ w(T). Corollary: the lightest edge joining two components of A is safe — the engine of both algorithms.
- **Kruskal:** sort once, accept each edge unless same FIND-SET ⇒ O(E lg V); gives a spanning **forest** on disconnected input. **Prim:** grow one tree; key[v] = cheapest edge **to the tree** (not distance from r — that confuses it with Dijkstra); O(E lg V) heap, O(E + V lg V) Fibonacci, **Θ(V²) array** for dense input.
- Facts: distinct weights ⇒ unique MST (ties keep the same total weight); cycle property (heaviest cycle edge excluded); adding a constant or any strictly increasing transform preserves the MST; negative weights fine; MST path minimizes the **max** edge (minimax), not the sum.
- **Fibonacci heaps:** lazy consolidation in EXTRACT-MIN; cascading cuts on second child loss; Φ = t + 2m; i-th child degree ≥ i − 2 ⇒ size(x) ≥ F_(k+2) ≥ φᵏ ⇒ D(n) = O(lg n). INSERT/DECREASE-KEY O(1) **amortized** — that's Prim/Dijkstra's best bound.

## 13. Topic 18 · Single-Source Shortest Paths

- **RELAX(u,v,w):** if v.d > u.d + w(u,v), lower it and set v.π. Properties: triangle inequality; v.d ≥ δ(s,v) always (upper bound); convergence; path-relaxation (relax a shortest path's edges in order ⇒ correct d); optimal substructure. Neg cycles reachable from s ⇒ δ = −∞; no neg cycles ⇒ shortest paths are simple, ≤ V − 1 edges.
- **Bellman-Ford:** relax all edges, V − 1 passes, then one check pass ⇒ FALSE on a reachable negative cycle; Θ(VE); after pass i all ≤ i-edge bounds hold (induction).
- **DAG-SP:** topo sort then relax in that order, Θ(V + E), negative edges fine; longest path = negate weights.
- **Dijkstra:** EXTRACT-MIN on v.d, relax out-edges; invariant v.d = δ(s,v) at extraction, and **w ≥ 0 is used exactly in the contradiction proof** — it cannot be repaired by adding a constant (penalizes long paths). O((V + E) lg V) binary heap, O(V lg V + E) Fib, Θ(V²) array.

## 14. Topic 19 · All-Pairs Shortest Paths

- **Floyd-Warshall:** DP over allowed intermediates {1..k}: d⁽ᵏ⁾ᵢⱼ = min(d⁽ᵏ⁻¹⁾ᵢⱼ, d⁽ᵏ⁻¹⁾ᵢₖ + d⁽ᵏ⁻¹⁾ₖⱼ); **k outermost**; Θ(V³) time, Θ(V²) in place; d[i,i] < 0 ⇒ negative cycle; πᵢⱼ = πₖⱼ on update. Transitive closure = same with ∨/∧.
- **Johnson:** Bellman-Ford from a super-source gives h(v) = δ(s,v); reweight ŵ = w + h(u) − h(v) ≥ 0 (telescoping preserves path order); then V × Dijkstra; convert back δ = δ̂ − h(u) + h(v). Best for **sparse + negative edges**: O(V² lg V + VE) Fib.
- Choose: dense any-weights → FW; sparse non-neg → V × Dijkstra; sparse negative → Johnson; unweighted → V × BFS; repeated min-plus squaring Θ(V³ lg V) as trivia.

## 15. Topic 20 · Maximum Flow

- Flow: capacity constraint 0 ≤ f ≤ c, conservation everywhere except s,t; value |f| = net out of s. **Residual:** forward edge c − f (room), backward edge f (undo); augmenting path = s⇝t in G_f with bottleneck.
- **Ford-Fulkerson** O(E·|f*|) integer capacities; **Edmonds-Karp** (BFS shortest augmenting path) **O(VE²)**.
- **Max-flow min-cut theorem** (the whole exam answer): f max ⇔ no augmenting path in G_f ⇔ |f| = c(S,T) for some cut. To certify optimality, exhibit the cut — S = vertices reachable from s in the final G_f.
- Modeling: **bipartite matching** (s→L, unit caps, R→t); vertex capacities → split v into v_in→v_out; multiple sources/sinks → super-source/sink; edge-disjoint paths → unit capacities (Menger); min removal to disconnect → min cut.
- **Cut capacity vs net flow (the common slip):** capacity c(S,T) adds only S→T edges. Net flow adds S→T flow and *subtracts* T→S flow. The net flow across every cut equals |f|, so |f| ≤ every cut's capacity.
- **Why the reachable set S is a min cut:** every S→T edge is full (else its far end would be reachable) and every T→S edge carries 0 (else its backward residual edge would be usable), so |f| = c(S,T).
- **Search in G_f, update in G:** find the augmenting path in the residual graph, change the flow numbers in the original graph (forward edge: add; backward edge: subtract), then rebuild G_f.
- **CLRS trace (Edmonds-Karp):** s→v1→v3→t (+12), s→v2→v4→t (+4), s→v2→v4→v3→t (+7) gives |f| = 23. Min cut S = {s, v1, v2, v4}: 12 + 7 + 4 = 23.

## 16. Topic 24 · NP-Completeness

- **P:** solvable in poly time. **NP:** yes-instances verifiable in poly time with a certificate. **NP-hard:** everything in NP reduces to it. **NP-complete:** in NP **and** NP-hard. P ⊆ NP known; P = NP open.
- **A ≤ₚ B** = poly-time instance map preserving yes/no. To prove B is NPC: (1) B ∈ NP — name the certificate and verifier; (2) reduce a **known** NPC problem A **to** B — direction is everything, and the construction must itself be poly-time.
- **Cook-Levin:** CIRCUIT-SAT is the bootstrapped NPC problem. Chain: SAT → 3-CNF-SAT → CLIQUE → VERTEX-COVER (complement graph: k-clique ⇔ independent set k ⇔ cover n − k) → HAM-CYCLE → TSP; 3-CNF-SAT → SUBSET-SUM (weakly NPC — pseudo-poly DP exists).
- Pitfalls: "NP = not polynomial" is wrong; both halves of NPC required; exponential reduction proves nothing; NPC problems are decidable, not "unsolvable"; optimization versions inherit the hardness of their decision versions.
- **Direction memory aid:** A ≤ₚ B reads "B is at least as hard as A". Put the new problem on the big side: KNOWN ≤ₚ NEW. The proof starts "given any instance of KNOWN, build…". Reducing NEW to SAT proves nothing, since every NP problem reduces to SAT.
- **Why complement works:** clique vertices are pairwise joined in G, so none are joined in Ḡ; every Ḡ edge has an endpoint outside the clique, so the other n − k vertices cover Ḡ. **HAM-CYCLE → TSP:** cost 0 on G's edges, 1 on non-edges, ask for a tour of cost ≤ 0.
- **Pseudo-polynomial:** O(n·t) is polynomial in the *value* t but t takes only lg t bits, so it is exponential in input length. That's why SUBSET-SUM stays NPC.

## 17. Topic 25 · Approximation Algorithms

- Ratio ρ: max(C/C*, C*/C) ≤ ρ for all inputs; worst-case guarantee, ρ ≥ 1. Hierarchy: APX (constant) ⊃ PTAS (1+ε, poly in n) ⊃ FPTAS (poly in n and 1/ε).
- **Vertex cover, ratio 2:** take both endpoints of each edge of a maximal matching; |C| = 2|A| and |C*| ≥ |A| since every cover must cover the matching. The proof pattern: bound OPT below by a witness the algorithm builds.
- **Metric TSP, ratio 2:** MST (≤ OPT since a tour minus an edge is a spanning tree) → preorder DFS walk → shortcut repeats (triangle inequality bounds each shortcut). **General TSP has no constant-ratio poly algorithm unless P = NP** — it would solve HAM-CYCLE.
- **Set cover, ratio H(d) ≈ ln d:** greedy picks the set covering the most uncovered elements; the logarithmic tier between the constant-approximable and the inapproximable.
- **Ratio in numbers:** minimizing, OPT 10 and yours 15 gives 1.5; maximizing, OPT 10 and yours 8 gives 10/8 = 1.25. Always the bigger over the smaller, so ρ ≥ 1.
- **Both endpoints, not one:** picking one endpoint per uncovered edge can take every leaf of a star (ratio n). Tight case for the 2-approx: a single edge (C = 2, OPT = 1).
- **Why general TSP can't be approximated:** edges of G cost 1, non-edges cost ρ|V| + 1. A ρ-approx tour has cost ≤ ρ|V| iff G has a Hamiltonian cycle, so it would decide HAM-CYCLE.
- **Also on the reading (CLRS 35.4):** random assignment satisfies 7/8 of 3-CNF clauses in expectation (8/7-approx). Weighted vertex cover: solve the LP with 0 ≤ x ≤ 1, take x(v) ≥ ½; w(C) ≤ 2·LP ≤ 2·OPT.
- **Approximation doesn't transfer across reductions:** VC has a 2-approx, general TSP has none, though both are NPC.

## 18. Topic 22 · Parallel Algorithms

- **Fork-join model:** spawn (child may run concurrently), sync (wait for all spawned children), parallel for (Θ(lg n) span overhead via halving). Computation = DAG of strands; **determinacy race** = two parallel strands touching one location, ≥ 1 write.
- **Work T₁** = serial total; **span T∞** = critical-path length; **parallelism** = T₁/T∞ = max useful speedup. Serial composition: work and span both add. Parallel composition: work adds, spans take max.
- **Laws:** T_P ≥ T₁/P (work law) and T_P ≥ T∞ (span law); a **greedy scheduler** achieves T_P ≤ T₁/P + T∞ — near-optimal when T₁/T∞ ≫ P.
- P-FIB: T₁ = Θ(φⁿ), T∞ = Θ(n) ⇒ huge parallelism. Parallel merge sort with serial merge: work Θ(n lg n), span Θ(n) ⇒ parallelism only Θ(lg n). Write both recurrences, solve each, then divide.
- **Worked span:** spawn B (work 10, span 10); C (work 6, span 3); sync; D (work 4, span 4). Work = 20, span = max(10, 3) + 4 = 14, parallelism ≈ 1.4.
- **Bounds in numbers:** T₁ = 1000, T∞ = 10. P = 4: 250 ≤ T_P ≤ 260. P = 100: 10 ≤ T_P ≤ 20. More than 100 processors can't give more than 100× speedup.
- **Race in one line:** two parallel x = x + 1 can both read 0 and both write 1. Fix by giving each strand its own output cell (P-MAT-VEC's y[i]); that's also why its inner loop stays serial.
- Parallelism gains at most a factor of P. It never changes the complexity class. (The course notes print the greedy bound as T₁ + T∞; that's a typo for T₁/P + T∞.)

## 19. Every proof pattern on the final (index)

| Pattern | Where it appears |
|---|---|
| Loop invariant (init/maintain/terminate) | insertion sort, MERGE, PARTITION, BFS queue order, Kruskal/Prim ⊆ MST, Dijkstra's settled set, Bellman-Ford pass i |
| Exchange argument | activity selection, Huffman choice, Safe Edge Theorem, greedy coin powers, metric-TSP shortcut bound |
| Cut-and-paste (optimal substructure) | shortest-path subpaths, LCS, rod cutting |
| Indicator variables + linearity | hiring problem, quicksort expected Θ(n lg n), bucket sort |
| Aggregate / amortized | BUILD-MAX-HEAP Σh/2ʰ, UNION-FIND O(mα(n)), multipop stack, Fibonacci Φ = t + 2m |
| Decision-tree counting | Ω(n lg n) sort bound, Ω(n) min bound |
| Telescoping / potentials | Johnson's ŵ = w + h(u) − h(v) |
| Reduction (A ≤ₚ B) | all NP-completeness proofs; bipartite matching ≤ₚ max flow; longest-path, TSP inapproximability |
| Witness for OPT (charging) | vertex cover matching, TSP via MST, set-cover per-element charge |
| Work/span recurrences | P-FIB Θ(φⁿ)/Θ(n), parallel-for Θ(lg n) span |
| Contradiction on first failure | Dijkstra correctness, BFS distances |
| Induction on edges/passes | Bellman-Ford V − 1 lemma, Floyd-Warshall k |

## 20. Pathways: attack a problem you've never seen

### 20.1 Classify the problem first
1. **Input shape?** items/intervals → greedy or sort; pairwise relations/prerequisites/grid → **graph**; a matrix → dense graph; substrings/overlap → DP; "k-th smallest" → selection; "how many ways" → DP or DAG path counting; "largest feasible set of constraints" → may be NPC (reduce or approximate).
2. **Output?** order (topo/sort), edge set (MST/matching/flow), distances (BFS/SSSP/APSP), yes/no (decision — think NPC), count, or a schedule (parallel/greedy).
3. **Constraint signals:** "weights ≥ 0" → Dijkstra; "DAG" → topo + relax; "dense" → array Prim / FW; "all equal weights" → plain DFS tree; "powers of c" → greedy; "unit capacities" → bipartite-style flow; "polynomial certificate" → ∈ NP; "no efficient algorithm exists" → show NPC or pick an approximation.

### 20.2 The decision tree (whole course)
```
Not a graph?
├─ order the data ......... sort (n lg n unless small keys → counting/radix)
├─ find the k-th .......... SELECT Θ(n) / quickselect
├─ store & query .......... heap (order) / hash (dict) / BST (ordered) / RB (guaranteed)
├─ optimize a sequence .... DP (overlap) vs greedy (choice + exchange proof) vs backtracking (enumerate)
├─ assign/score in parallel work/span → T₁/T∞ bounds, greedy scheduler
└─ "impossible-feeling" .. prove NPC (reduce from known) or approximate (ratio + witness)

Graph?
├─ connect cheaply ........ MST (Kruskal sparse / array-Prim dense)
├─ reachability/order ..... BFS/DFS/topo; SCC for directed components
├─ cheapest path 1 src .... BFS unweighted / DAG relax / Dijkstra w≥0 / Bellman-Ford negatives
├─ cheapest all pairs ..... FW dense / Johnson sparse+neg
├─ push the most through .. max flow (Edmonds-Karp); matching, disjoint paths, min cut are reductions
└─ dynamic edge inserts ... Union-Find
```

### 20.3 Writing pseudocode the grader rewards (Correctness 40 / Modularity 30 / Efficiency 30)
- Define every required procedure by name; call ADT ops (MAKE-SET, FIND-SET, ENQUEUE, EXTRACT-MIN, DECREASE-KEY, RELAX, INITIALIZE-SINGLE-SOURCE) instead of inlining; helpers for repeated work; ≤ ~20 lines and ≤ 4 nesting per procedure; one comment with Θ or the invariant.
- Efficiency checklist: sort once outside loops · mark discovered at enqueue · adjacency lists, not G.V scans · Union-Find for Kruskal cycle tests · array-Prim on matrices · div/mod not repeated subtraction · no sort/heap on equal weights · memoize or table overlapping subproblems · poly-time construction in reductions.

## 21. Practice map

| Area | Where to drill |
|---|---|
| Weeks 1–6 (analysis, sorting, structures, hashing, trees) | MT1–MT3 topic pages, `learn` paths MT1–MT3, PS1–PS8 pseudocode sets |
| Weeks 7–11 (selection, DP, backtracking) | MT3 topic pages & path, PS7–PS8 |
| Weeks 12–14 (greedy, graphs, MST, SSSP, APSP) | MT4 topic pages & path, step-through visualizers (huff, bfsdfs, topo, mst, sssp, fw), PS9–PS11 |
| Max flow | Topic 20 page, `flow` visualizer, Final learning path unit 1 |
| NP / approximation | Topics 24–25 pages, `sat2clique` & `avc` visualizers, Final path units 2–3 |
| Parallel | Topic 22 page, `sched` visualizer, Final path unit 4 |
| Everything | Practice Arena → "the whole course" session; missed-question review on results |

## 22. Last-minute recall list (write these from memory before the exam)

1. The §0 master table — every algorithm, its bound, and the one assumption it needs.
2. Master theorem three cases + regularity; the n lg n-vs-n gap.
3. Loop-invariant skeleton and the canonical invariants (insertion sort, PARTITION, MERGE, BFS, Kruskal, Dijkstra).
4. Indicator-variable argument: hiring E = ln n; quicksort pair-comparison probability 2/(j − i + 1).
5. BUILD-MAX-HEAP Θ(n) geometric argument; BST successor/delete cases; red-black height ≤ 2 lg(n+1).
6. DP recipe and the LCS/knapsack/rod recurrences; when greedy fails (exchange or counterexample).
7. DFS edge types + parenthesis/white-path theorems; topo lemma u.f > v.f; Kosaraju's three steps.
8. Safe Edge Theorem proof (cut → path edge → swap → w(T′) ≤ w(T)); Union-Find O(mα(n)) and the CLRS tie rule; Fibonacci degree lemmas ⇒ D(n) = O(lg n).
9. SSSP property list (triangle, upper bound, convergence, path relaxation); Bellman-Ford V − 1; why Dijkstra needs w ≥ 0; Johnson telescoping; FW recurrence + k outermost.
10. Max-flow min-cut equivalence and how to exhibit the cut; Edmonds-Karp O(VE²); the bipartite-matching construction.
11. The NP-completeness proof recipe (∈ NP + reduce from known NPC, right direction, poly construction); the reduction chain.
12. Approximation ratios: VC 2, metric TSP 2, set cover H(d); the witness-bounds-OPT pattern.
13. Work T₁ vs span T∞: composition rules, work law, span law, greedy bound T₁/P + T∞.
