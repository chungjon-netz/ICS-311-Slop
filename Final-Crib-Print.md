# ICS 311 · Final crib notebook
> Fri 12/18 9:45–11:45 · cumulative T1–14, 16–20, 22, 24, 25 · CLRS 4e

## 0 · Running times
### Know these cold
| Algorithm | Time |
|---|---|
| insertion | Θ(n) best, Θ(n²) worst; Θ(n + inversions) |
| merge / heap / quick | Θ(n lg n) / Θ(n lg n) / Θ(n lg n) exp, Θ(n²) worst |
| counting / radix / bucket | Θ(n+k) / Θ(d(n+k)) / Θ(n) expected |
| SELECT rand / median-of-medians | Θ(n) exp / Θ(n) worst |
| BUILD-HEAP / heapify / PQ ops | Θ(n) / O(lg n) / O(lg n) |
| BST / red-black | O(h) / O(lg n), ≤ 2 rotations insert |
| hash chain / open addr | Θ(1+α) / ≤ 1/(1−α) probes |
| BFS, DFS, topo, SCC | Θ(V+E) lists, Θ(V²) matrix |
| Union-Find (rank + compress) | O(m α(n)) amortized |
| Kruskal / Prim heap / Prim array | O(E lg V) / O(E lg V) / Θ(V²) |
| Prim / Dijkstra Fib heap | O(E + V lg V) |
| Bellman-Ford / DAG-SP / Dijkstra | Θ(VE) / Θ(V+E) / O((V+E) lg V) |
| Floyd-Warshall / Johnson | Θ(V³) / O(V² lg V + VE) |
| Ford-Fulkerson / Edmonds-Karp | O(E·f*) / O(VE²) |
| LCS / rod / knapsack / matrix chain | Θ(mn) / Θ(n²) / Θ(nW) / Θ(n³) |
| Huffman / activity select | O(n lg n) / Θ(n) after sort |

## 1 · Analysis
### Correctness and cost
- Correct = right output on EVERY instance. Testing never proves it.
- Loop invariant: **init** (true before loop) · **maintain** (one iteration keeps it) · **terminate** (gives the answer).
- Insertion sort: A[1..j−1] holds the original first j−1 items, sorted. PARTITION: A[p..i] ≤ x, A[i+1..j−1] > x.
- **Trace** insertion sort 5 2 4 6 1 3 → 2 5 · 2 4 5 · 2 4 5 6 · 1 2 4 5 6 · 1 2 3 4 5 6 (reverse order: Σ j = Θ(n²)).
- T(n) = Σ cᵢ·tᵢ; a loop test runs once more than its body. Worst case = guarantee; average needs a distribution.

### Asymptotics
- O ≤ (∃c, n₀), Ω ≥, Θ both, o strictly less (∀c), ω strictly more. Limit f/g: 0 ⇒ o, const > 0 ⇒ Θ, ∞ ⇒ ω.
- Ladder: 1 < lg* n < lg lg n < lg n < lgᵏ n < √n < n < n lg n < n² < n³ < 2ⁿ < 3ⁿ < n! < nⁿ.
- Log bases don't matter (constant factor); exponent bases do (4ⁿ ≠ O(2ⁿ)). lg(n!) = Θ(n lg n). n^(lg c) = c^(lg n).
- Prove 3n² + 10n = Θ(n²): 3n² ≤ f ≤ 13n² for n ≥ 1 (c₁ = 3, c₂ = 13).

### Recurrences: master theorem
T(n) = aT(n/b) + f(n); compare f with n^(log_b a) (the leaf count).

1. f = O(n^(log_b a − ε)) ⇒ Θ(n^(log_b a)) (leaves win).
2. f = Θ(n^(log_b a) lgᵏ n) ⇒ Θ(n^(log_b a) lg^(k+1) n) (every level equal).
3. f = Ω(n^(log_b a + ε)) and af(n/b) ≤ cf(n), c < 1 ⇒ Θ(f) (root wins).

- 2T(n/2)+n → n lg n · 8T(n/2)+n² → n³ · 7T(n/2)+n² → n^(lg 7) · T(n/2)+1 → lg n · 2T(n/2)+n² → n² · T(n/5)+T(7n/10)+n → n.
- Fails: 2T(n/2)+n/lg n (use a tree). Substitution: guess, prove same constant; subtract a lower term if stuck.

@sketch rectree | Recursion tree for 2T(n/2) + cn: every level sums to cn, lg n + 1 levels ⇒ Θ(n lg n).

### Probability
- Indicator I{A}: E[I] = Pr[A]. Linearity E[X+Y] = E[X]+E[Y] needs NO independence.
- Hiring: Pr[i-th hired] = 1/i ⇒ E = Hₙ = ln n + O(1). n = 3: orders give 11 hires / 6 = H₃.
- Quicksort: zᵢ, zⱼ compared iff one is the first pivot of zᵢ..zⱼ: Pr = 2/(j−i+1) ⇒ E ≈ 2n ln n.
- Randomized algorithm: expectation over its coins, so it holds for EVERY input. Average case assumes random input.

## 2 · Sorting and selection
### Heaps
- Array: PARENT ⌊i/2⌋, LEFT 2i, RIGHT 2i+1. Max-heap: parent ≥ children (not sorted). Leaves ⌊n/2⌋+1..n. Height ⌊lg n⌋.
- MAX-HEAPIFY(i): swap with the LARGER child, recurse down: O(lg n). BUILD: heapify i = ⌊n/2⌋ down to 1: Σ h·n/2^(h+1) = Θ(n).
- Heapsort: build, then n−1 × (swap root with last, shrink, heapify): Θ(n lg n), in place, not stable.
- PQ: INSERT (add last, float up), EXTRACT-MAX (last → root, heapify), INCREASE-KEY (float up): all O(lg n).

@sketch heap | BUILD-MAX-HEAP on ⟨4,1,3,2,16,9,10,14,8,7⟩ (heapify i = 5, 4, 3, 2, 1) gives this heap.

### Quicksort and PARTITION
```
PARTITION(A,p,r)  x = A[r]; i = p−1
  for j = p to r−1
    if A[j] ≤ x: i++; swap A[i],A[j]
  swap A[i+1],A[r]; return i+1
```
- Random pivot: swap a random element into A[r] first. Expected Θ(n lg n) for every input; worst Θ(n²) (sorted input, fixed pivot).
- Balanced split 1:9 still gives Θ(n lg n) (depth log_(10/9) n).
- Merge sort: split, sort halves, merge by repeatedly taking the smaller front item (≤ n−1 compares). Θ(n lg n) always, Θ(n) extra space, stable.

@sketch partition | PARTITION on ⟨2,8,7,1,3,5,6,4⟩: everything ≤ 4 moves left, pivot lands at q = 4.

### Lower bound and linear sorts
- Decision tree: n! leaves ⇒ height ≥ lg(n!) = Ω(n lg n) for ANY comparison sort.
- Counting sort (keys 0..k): count, prefix-sum, place from the RIGHT (stable). ⟨2,5,3,0,2,3,0,3⟩: C = [2,2,4,7,7,8] → ⟨0,0,2,2,3,3,3,5⟩.
- Radix: LSD first with a stable sort. 329 457 657 839 436 720 355 → ones → tens → hundreds = sorted. n numbers < n²: 2 digits base n ⇒ Θ(n).
- Bucket: n buckets on [0,1), expected Θ(n) if uniform; worst Θ(n²).

### Selection
- RANDOMIZED-SELECT: partition, pivot rank k = q−p+1; i = k done, i < k left, else right for i−k. Expected Θ(n).
- Median of medians: groups of 5, median of medians as pivot ⇒ ≥ 3n/10 − 6 on each side ⇒ T(n) ≤ T(n/5)+T(7n/10+6)+O(n) = Θ(n). Groups of 3 fail (1/3 + 2/3 = 1).
- Oil pipeline: minimize Σ distance ⇒ the median (even n: anywhere between the two middles).

## 3 · Data structures
### Stacks, queues, lists, hashing
- Stack LIFO, queue FIFO, circular array: head/tail indices mod n, O(1); n slots hold n−1 (full vs empty).
- Doubly linked delete given x: O(1). Search O(n). Left-child, right-sibling stores any tree with 2 pointers.
- Chaining: Θ(1+α), α = n/m. Open addressing (α < 1): unsuccessful ≤ 1/(1−α), successful ≤ (1/α) ln(1/(1−α)).
- Delete in open addressing writes DELETED, never NIL (NIL would cut off later probes). Linear probing clusters.
- **Trace** m = 7, h = k mod 7, insert 10 17 24 → all hash to 3 → linear probing slots 3, 4, 5. Delete 17 as NIL ⇒ search 24 stops at 4 (wrong); DELETED ⇒ skips to 5.
- h(k) = k mod m (m prime, not near 2ᵖ); multiplication ⌊m(kA mod 1)⌋, A ≈ 0.618.

### Binary search trees
- Left < key < right; inorder = sorted. Every op O(h); sorted inserts ⇒ chain, h = n−1.
- SUCCESSOR(x): right subtree ⇒ its minimum; else climb until you come up from a LEFT child.
- **Trace** insert 50 30 70 20 40 60 80; successor of 40 = 50 (40 is 30's right child, 30 is 50's left child).
- DELETE z: 0/1 child ⇒ TRANSPLANT child up. 2 children ⇒ y = successor (no left child), y replaces z.

@sketch bstdel | Deleting 50: successor 60 (leftmost of the right subtree) takes its place; 60's right child 65 moves up.

### Red-black and 2-3-4 trees
- RB rules: node red/black · root black · NIL black · red ⇒ black children · same black count on every root→NIL path.
- bh(x) nodes ≥ 2^(bh) − 1 and bh ≥ h/2 ⇒ h ≤ 2 lg(n+1).
- Insert as red, then fix: red uncle ⇒ recolor, move up 2; black uncle ⇒ rotate (triangle: 2 rotations, line: 1), recolor. ≤ 2 rotations. Delete ≤ 3.
- 2-3-4: 1–3 keys, all leaves same depth; split full nodes on the way down; grows only at the root. RB = 2-3-4 in binary (black node + red children).

@sketch rotate | Rotations change O(1) pointers and keep the BST order: α < x < β < y < γ.

@sketch split234 | Splitting a full 4-node pushes the middle key up; the same tree as a red-black tree.

## 4 · Design paradigms
### Backtracking
- Choose → recurse → un-choose; prune as early as possible. SUBSET-SUM: include X[n] (T − X[n]) or exclude: T(n) = 2T(n−1)+O(1) = O(2ⁿ).
- N-queens: one queen per row, try each safe column. 4-queens: (2, 4, 1, 3). Repeated subproblems ⇒ switch to DP.

### Dynamic programming
- Needs optimal substructure (cut-and-paste) AND overlapping subproblems. Steps: structure → recurrence → table in dependency order → reconstruct.
- Rod: r(n) = max over i of p(i) + r(n−i). p = 1,5,8,9 ⇒ r = 1,5,8,10 (cut 2+2). Θ(n²) vs 2^(n−1).
- 0-1 knapsack: K(i,w) = max(K(i−1,w), vᵢ + K(i−1, w−wᵢ)): Θ(nW), pseudo-polynomial.
- Matrix chain: m[i,j] = min over k of m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j): Θ(n³).
- LCS: match ⇒ c[i−1,j−1]+1; else max(up, left). Θ(mn); traceback diagonal on match.
```
LCS: for i=1..m, j=1..n
  if x[i]==y[j]: c[i,j]=c[i-1,j-1]+1  (↖)
  else c[i,j]=max(c[i-1,j], c[i,j-1]) (↑/←)
```

| LCS | ∅ | B | D | C | A | B |
|---|---|---|---|---|---|---|
| A | 0 | 0 | 0 | 0 | 1 | 1 |
| B | 0 | 1 | 1 | 1 | 1 | 2 |
| C | 0 | 1 | 1 | 2 | 2 | 2 |
| B | 0 | 1 | 1 | 2 | 2 | 3 |

**Apply:** X = ABCB, Y = BDCAB ⇒ LCS BCB, length 3 (row/column 0 are all 0).

### Greedy
- Needs the greedy-choice property (exchange argument: swap OPT's first pick for the greedy one) + optimal substructure.
- Activity selection: sort by finish, take each compatible: earliest-start and shortest both FAIL.
- Fractional knapsack: greedy by value/weight. 0-1 knapsack: DP. Coins {1,3,4}, 6: greedy 4+1+1, optimal 3+3.

@sketch activity | CLRS activities sorted by finish time: greedy keeps a1, a4, a8, a11 (4 = optimal).

### Huffman codes
- Min-heap of frequencies; n−1 times merge the two SMALLEST into one node. O(n lg n). Prefix code, B(T) = Σ freq·depth.
```
HUFFMAN(C): Q = min-heap of C
  repeat n-1: x=EXTRACT-MIN(Q); y=EXTRACT-MIN(Q)
    z = node(x,y), z.freq=x.freq+y.freq; INSERT(Q,z)
```
- Exchange proof: the two rarest symbols can be deepest siblings in some optimal tree.

@sketch huffman | a45 b13 c12 d16 e9 f5: merges 14, 25, 30, 55, 100. Codes a 0, c 100, b 101, d 111, f 1100, e 1101; 224 bits vs 300 fixed.

## 5 · Graphs
### BFS and DFS
- Adjacency lists Θ(V+E) space; matrix Θ(V²), O(1) edge test (dense graphs).
- BFS: queue, mark on discovery; v.d = δ(s,v) in unweighted graphs; π gives a shortest-path tree. 2-color BFS ⇒ bipartite test.
- DFS: timestamps 1..2V; intervals nest or are disjoint (parenthesis); white-path theorem.
- Edges: tree (to white), back (to gray ⇔ cycle), forward (to black descendant, u.d < v.d), cross (other). Undirected: tree + back only.

@sketch dfs | CLRS DFS with d/f times: bold tree edges, B back (x→v, z→z), F forward (u→x), C cross (w→y).

### Core graph pseudocode
```
BFS(G,s): all d=∞; s.d=0; Q={s}
  while Q≠∅: u=DEQUEUE(Q)
    for v in Adj[u]: if v.d==∞
      v.d=u.d+1; v.π=u; ENQUEUE(Q,v)
DFS-VISIT(u): time++; u.d=time; u=gray
  for v in Adj[u]: if v white: v.π=u; DFS-VISIT(v)
  u=black; time++; u.f=time
KRUSKAL: A=∅; MAKE-SET(v) all v; sort E by w
  for (u,v) in order: if FIND(u)≠FIND(v)
    A=A+(u,v); UNION(u,v)
PRIM / DIJKSTRA: all key=∞, r.key=0; Q=V
  while Q≠∅: u=EXTRACT-MIN(Q)
    for v in Adj[u]:
      Prim: if v∈Q and w(u,v)<v.key: v.key=w(u,v)
      Dijkstra: RELAX(u,v)   (both set v.π=u)
BELLMAN-FORD: repeat V-1: RELAX every edge
  for (u,v) in E: if v.d>u.d+w(u,v): return FALSE
FLOYD-WARSHALL: for k: for i: for j:
  d[i][j]=min(d[i][j], d[i][k]+d[k][j])
```

### Topological sort and SCC
- Topo: DFS, list by DECREASING finish (prepend on finish). DAG ⇔ no back edge. a→b, a→c, b→d, c→d, e→c ⇒ e a c b d.
- SCC: DFS(G) for finish times; DFS(Gᵀ) in decreasing finish; each tree is an SCC. Component graph is a DAG.
- Why: max-finish vertex lies in a source SCC of G = a sink of Gᵀ, so the second DFS can't leave it.
- **Trace** a→b→c→a, b→d, d→e→d: finish c 4, e 7, d 8, b 9, a 10. In Gᵀ from a: {a, c, b}; then d: {d, e}.

### Union-Find
- MAKE-SET, FIND (path compression), UNION = LINK(FIND x, FIND y) by rank: lower rank under higher; tie ⇒ pick one, rank+1.
- Root of rank r has ≥ 2^r nodes ⇒ rank ≤ lg n. Rank ≥ height (compression doesn't update it).
- Linked lists + weighted union: O(m + n lg n). Uses: Kruskal, dynamic connectivity.

@sketch unionfind | UNION(1,2), (3,4), (1,3), (5,6), (6,1); then FIND(1) points 1 straight at the root.

### MST
- Cut respecting A; the light crossing edge is SAFE. Proof: T lacks (u,v) ⇒ path u⇝v crosses the cut at (x,y) ∉ A; T − (x,y) + (u,v) weighs ≤ w(T).
- Kruskal: sort edges, add if FIND(u) ≠ FIND(v). Prim: key[v] = cheapest edge to the TREE, EXTRACT-MIN, DECREASE-KEY.
- Distinct weights ⇒ unique MST. +c to every weight keeps the MST (not shortest paths). MST ≠ shortest-path tree.

@sketch mst | Edges ab 1, cd 2, ac 3, bc 4, ad 5: Kruskal and Prim both find {ab, cd, ac} = 6.

### Fibonacci heaps
- Lazy root list; EXTRACT-MIN consolidates equal degrees. Mark a node on its first lost child; cut it on the second (cascading cut).
- Φ = trees + 2·marks. INSERT, UNION, DECREASE-KEY O(1) amortized; EXTRACT-MIN O(lg n).
- i-th child degree ≥ i−2 ⇒ size(degree k) ≥ F(k+2) ≥ φᵏ ⇒ D(n) = O(lg n).

### Single-source shortest paths
```
RELAX(u,v): if v.d > u.d + w(u,v)
              v.d = u.d + w(u,v); v.π = u
```
- Bellman-Ford: V−1 passes relaxing every edge, then one more pass: any change ⇒ negative cycle. Θ(VE).
- DAG: relax in topological order, Θ(V+E), negative edges fine. Dijkstra: EXTRACT-MIN, relax out-edges; needs w ≥ 0.
- s→a 2, s→b 5, b→a −4: Dijkstra settles a = 2, truth is 1. Adding a constant to all weights does NOT fix negatives.

@sketch dijkstra | CLRS graph from s: extract s(0), y(5), z(7), t(8), x(9); bold = shortest-path tree.

### All-pairs shortest paths
- Floyd-Warshall: d[i][j] = min(d[i][j], d[i][k] + d[k][j]) for k = 1..V OUTERMOST. Θ(V³) time, Θ(V²) space. d[i][i] < 0 ⇒ negative cycle.
- Johnson: add q (0-edges), Bellman-Ford h(v) = δ(q,v); ŵ = w + h(u) − h(v) ≥ 0; V × Dijkstra; δ = δ̂ − h(u) + h(v). Telescoping keeps the same shortest paths.
- **Trace** a→b 2, b→c −3, a→c 1: h = (0, 0, −3); ŵ(a,b) 2, ŵ(b,c) 0, ŵ(a,c) 4; a→b→c still wins (2 vs 4).

| FW | init | k=1 | k=2 | k=3 |
|---|---|---|---|---|
| 1→3 | 8 | 8 | 5 (1→2→3) | 5 |
| 3→2 | ∞ | 8 (3→1→2) | 8 | 8 |
| 2→1 | ∞ | ∞ | ∞ | 7 (2→3→1) |

**Apply:** edges 1→2 3, 1→3 8, 2→3 2, 3→1 5.

## 6 · Flow, hardness, parallel
### Maximum flow
- Flow: 0 ≤ f ≤ c, conservation at every vertex but s, t. Residual: forward c − f, backward f (undo).
- Ford-Fulkerson: while an s⇝t path in G_f exists, push its bottleneck. Edmonds-Karp = BFS paths: O(VE²).
- Max-flow min-cut: max ⇔ no augmenting path ⇔ val(f) = c(S,T). S = reachable from s in the final G_f. Cut counts S→T edges only.
- Bipartite matching: s→L, L→R, R→t all capacity 1. Vertex capacities: split v into v_in → v_out.
- **Trace** CLRS s→v1 16, s→v2 13, v1→v3 12, v2→v1 4, v2→v4 14, v3→v2 9, v3→t 20, v4→v3 7, v4→t 4. BFS paths: s v1 v3 t (12), s v2 v4 t (4), s v2 v4 v3 t (7) ⇒ 23. Min cut S = {s, v1, v2, v4}: 12 + 7 + 4 = 23.

@sketch residual | Unit network s→a, s→b, a→b, a→t, b→t: after the bad path s→a→b→t, the back edge b→a lets s→b→a→t reroute.

### NP-completeness
- P: solvable in polynomial time. NP: a yes-certificate checkable in polynomial time (P ⊆ NP). NP-hard: every NP problem ≤ₚ it. NPC: NP and NP-hard.
- Prove B NPC: (1) B ∈ NP (certificate + verifier). (2) Known NPC A ≤ₚ B: poly map f, x ∈ A ⇔ f(x) ∈ B (both directions).
- Direction: KNOWN → NEW. Reducing new → known proves nothing.
- Chain: CIRCUIT-SAT (Cook-Levin) → SAT → 3-CNF → CLIQUE → VERTEX-COVER → HAM-CYCLE → TSP; SUBSET-SUM.
- CLIQUE k in G ⇔ VC of size n−k in the complement. G: ab bc ca ad ⇒ complement bd, cd ⇒ cover {d}.
- SUBSET-SUM O(n·t) is pseudo-polynomial (t is exponential in its bit length).

### Approximation
- Ratio ρ: max(C/C*, C*/C) ≤ ρ on every input. Compare with a lower bound on OPT, never OPT itself.
- VC: take an edge, add BOTH endpoints, delete touched edges. Picked edges form a matching M; OPT ≥ M ⇒ C = 2M ≤ 2·OPT. One endpoint fails (star).
- **Trace** ab bc be cd de: pick ab ⇒ {a,b}; pick cd ⇒ {a,b,c,d} = 4; OPT {b,d} = 2 ⇒ exactly ratio 2.
- Metric TSP: MST, preorder walk, shortcut. MST ≤ OPT (drop a tour edge); shortcuts don't hurt (triangle inequality). General TSP: no constant ratio unless P = NP.
- Set cover greedy: H(max set) ≤ ln n + 1. MAX-3-CNF random: 7/8 of clauses expected (8/7-approx).

@sketch tsp | Doubled-MST tour: walk the MST in preorder (a b d e c a), skipping repeats.

### Parallel (fork-join)
- Work T₁ (serial time), span T∞ (critical path), parallelism T₁/T∞. Sequence: both add; parallel: work adds, span = max.
- Work law T_P ≥ T₁/P; span law T_P ≥ T∞. Greedy scheduler: T_P ≤ T₁/P + T∞ (within 2×).
- T₁ = 1000, T∞ = 10, P = 4 ⇒ 250 ≤ T₄ ≤ 260. Useful P up to about T₁/T∞ = 100.
- parallel for over n: span Θ(lg n) + max iteration. Sum by halves: T₁ Θ(n), T∞ Θ(lg n). Merge sort, serial merge: T∞ Θ(n), parallelism Θ(lg n).
- Race: parallel strands, same location, one writes. x++ twice can give 1. Give each strand its own output.

@sketch pfib | P-FIB(4) call tree: the two calls run in parallel, so span follows the longest root-to-leaf path.

## 7 · Proofs and attack plan
### Proof patterns
| Pattern | Used for |
|---|---|
| loop invariant | insertion, partition, BFS, Kruskal, Prim, Dijkstra |
| exchange | greedy, Huffman, cut property |
| cut-and-paste | DP optimal substructure |
| indicators | hiring, quicksort, bucket |
| potential / amortized | build-heap, union-find, Fib heap |
| decision tree | Ω(n lg n) comparison sorting |
| reduction | NPC, matching → flow |
| lower bound on OPT | VC matching, TSP MST |

### Which algorithm?
- Intervals or items → sort + greedy; overlapping subproblems → DP; enumerate all → backtrack.
- Connect all cheaply → MST. Order with prerequisites → topo. One source: unweighted BFS, DAG relax, w ≥ 0 Dijkstra, negatives Bellman-Ford. All pairs: dense FW, sparse Johnson.
- Throughput, matching, disjoint paths → max flow. Merge groups → union-find. Yes/no and hard → NPC proof or approximation.
- Pseudocode graded: correctness 40, modularity 30, efficiency 30. Name procedures, call ADT ops, sort once, adjacency lists.
