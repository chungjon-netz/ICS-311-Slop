// ======================= GROUND-UP EXPLANATIONS: MIDTERMS 3–4 =======================
Object.assign(GROUND, {

t10a: {
 problem: `<p>Find the i-th smallest of n numbers: the minimum (i = 1), the median (i ≈ n/2), or any other rank. Sorting first works but costs Θ(n lg n). We only need one element, so we can do it in Θ(n).</p>`,
 words: [
  ['Order statistic', 'The i-th order statistic is the i-th smallest element.'],
  ['Median', 'The middle order statistic. For odd n it is rank (n + 1)/2. For even n there are two, the lower and upper median.'],
  ['Rank', 'An element\'s position in sorted order.'],
  ['Median of medians', 'Split into groups of 5, take each group\'s median, then recursively find the median of those medians. It is used as a pivot that is guaranteed to be reasonably central.'],
  ['SELECT', 'The deterministic worst-case Θ(n) algorithm built on median of medians.']
 ],
 idea: `<p>Partitioning tells us the pivot's exact rank. If the rank we want is smaller, look left; if larger, look right. We only ever recurse on one side, so if each round throws away a fixed fraction of the elements, the total work is a shrinking geometric series: n + 0.7n + 0.49n + … = O(n).</p><p>A random pivot throws away a good fraction on average (Topic 5B). Median of medians <i>guarantees</i> it: the pivot always has at least about 3n/10 elements on each side.</p>`,
 walk: `<p>Find the median (rank 8) of the 15 numbers 12, 3, 17, 8, 34, 25, 1, 9, 14, 20, 6, 30, 2, 11, 27.</p><ol><li>Groups of 5: [12, 3, 17, 8, 34], [25, 1, 9, 14, 20], [6, 30, 2, 11, 27].</li><li>Group medians: 12, 14, 11.</li><li>Median of the medians: 12. Use it as the pivot.</li><li>Partition: 7 elements are smaller (3, 8, 1, 9, 6, 2, 11), so 12 has rank 8.</li><li>We wanted rank 8, so the answer is 12. Check against sorted order: 1, 2, 3, 6, 8, 9, 11, <b>12</b>, 14, …</li></ol><p><b>Oil pipeline application.</b> An east-west pipeline should minimize the total north-south spur length to wells at y = 2, 5, 9, 12, 20. The best y is the median, 9: total 7 + 4 + 0 + 3 + 11 = 25. Moving to 10 gives 26.</p>`,
 why: `<p>At least half of the ⌈n/5⌉ group medians are ≥ the pivot x. Each such group (except x's own and a possibly short last group) has 3 elements ≥ x: its median and the two above it. So at least 3n/10 − 6 elements are ≥ x, and by symmetry at least that many are ≤ x. The recursive call is on at most 7n/10 + 6 elements, which gives T(n) ≤ T(⌈n/5⌉) + T(7n/10 + 6) + O(n). Since 1/5 + 7/10 = 9/10 &lt; 1, the work shrinks each level and T(n) = O(n).</p>`,
 cost: `<p>MIN or MAX: n − 1 comparisons. MIN and MAX together: about 3⌊n/2⌋ comparisons (compare pairs first). RANDOMIZED-SELECT: Θ(n) expected, Θ(n²) worst. SELECT (median of medians): Θ(n) worst case. Any selection algorithm needs Ω(n), because it must look at every element.</p>`,
 stuck: [
  'Thinking selection needs sorting. It is strictly easier: Θ(n) versus Θ(n lg n).',
  'Recursing on both sides. Only the side that contains the wanted rank matters.',
  'Forgetting to subtract the left side\'s size from i when recursing right.',
  'Why groups of 5? Groups of 3 give T(n/3) + T(2n/3) + O(n), whose fractions sum to 1, so the work does not shrink and the answer is Θ(n lg n).'
 ],
 check: [
  ['Where should the oil pipeline go if wells are at y = 1, 4, 6, 10?', 'Anywhere between the two middle values, 4 ≤ y ≤ 6. Every such y gives total 11.'],
  ['Why is Ω(n) a lower bound for selection?', 'An element you never look at could be the answer, so every element must be examined.'],
  ['The pivot has rank 10 and you want rank 4. What next?', 'Recurse on the left part (the 9 smaller elements), still looking for rank 4.'],
  ['Why does T(n) = T(n/5) + T(7n/10) + n solve to Θ(n)?', 'Each level of the recursion tree costs 9/10 of the level above, so the levels form a geometric series bounded by 10n.']
 ]
},

t10b: {
 problem: `<p>Merge sort, heapsort and quicksort all take Θ(n lg n). Is that a coincidence, or is it impossible to do better? For any algorithm that sorts <b>only by comparing</b> elements, Ω(n lg n) is a hard limit. Counting sort and radix sort beat it by using the keys as numbers instead of only comparing them.</p>`,
 words: [
  ['Comparison sort', 'A sort that learns about the input only by asking "is a ≤ b?".'],
  ['Decision tree', 'A binary tree of all the comparisons an algorithm might make. Each leaf is one final ordering.'],
  ['Stable sort', 'Equal keys keep their original relative order. Radix sort depends on this.'],
  ['Counting sort', 'Sorts integers in 0..k by counting how many times each value appears.'],
  ['Radix sort', 'Sorts d-digit numbers one digit at a time, least significant digit first, with a stable sort.'],
  ['Bucket sort', 'Spreads values in [0, 1) into n buckets, sorts each bucket, and concatenates.']
 ],
 idea: `<p>Every comparison has two outcomes. With h comparisons an algorithm can tell apart at most 2^h different inputs. To sort n distinct items it must tell apart all n! orderings, so 2^h ≥ n!, which means h ≥ lg(n!) = Ω(n lg n).</p><p>Counting sort never compares. It counts, then uses the counts as positions. That is outside the comparison model, so the lower bound does not apply.</p>`,
 walk: `<p><b>Counting sort</b> on A = [2, 5, 3, 0, 2, 3, 0, 3], k = 5.</p><ol><li>Count: C = [2, 0, 2, 3, 0, 1] for values 0..5.</li><li>Prefix sums: C = [2, 2, 4, 7, 7, 8]. C[v] is now the last output position for value v.</li><li>Scan A from right to left, placing each item at position C[value] and decrementing. The last 3 goes to position 7, the last 0 to position 2, and so on.</li><li>Output B = [0, 0, 2, 2, 3, 3, 3, 5]. Scanning right to left is what makes it stable.</li></ol><p><b>Radix sort</b> on 329, 457, 657, 839, 436, 720, 355:</p><ol><li>By ones digit: 720, 355, 436, 457, 657, 329, 839.</li><li>By tens digit: 720, 329, 436, 839, 355, 457, 657.</li><li>By hundreds digit: 329, 355, 436, 457, 657, 720, 839. Sorted.</li></ol>`,
 why: `<p>A binary tree of height h has at most 2^h leaves, and a correct comparison sort needs at least n! reachable leaves. Since n! ≥ (n/2)^(n/2), lg(n!) ≥ (n/2) lg(n/2) = Ω(n lg n). Radix sort is correct because after sorting on digit i, numbers are ordered by their last i digits. Sorting stably on the next digit orders by that digit and keeps ties in the order of the previous digits.</p>`,
 cost: `<p>Comparison sorts: Ω(n lg n) worst case. Counting sort: Θ(n + k), so Θ(n) when k = O(n). Radix sort: Θ(d(n + k)) for d digits in base k. Bucket sort: Θ(n) expected if inputs are uniform on [0, 1), and Θ(n²) worst case.</p>`,
 stuck: [
  'Thinking the lower bound applies to every sort. It only covers comparison sorts.',
  'Thinking counting sort is always fast. If k is huge (say k = n³), Θ(n + k) is worse than Θ(n lg n).',
  'Running radix sort from the most significant digit with a simple stable pass. LSD-first is the version that works with one stable pass per digit.',
  'Using an unstable sort inside radix sort. The earlier digits\' order is lost.'
 ],
 check: [
  ['How many leaves must a decision tree for sorting 4 items have?', 'At least 4! = 24, so its height is at least ⌈lg 24⌉ = 5.'],
  ['Why does counting sort scan A from right to left?', 'So equal keys are placed from the back forwards, preserving their original order (stability).'],
  ['Sort n integers in the range 0..n² − 1 in Θ(n). How?', 'Radix sort with 2 digits in base n: Θ(2(n + n)) = Θ(n).'],
  ['Is lg(n!) = Θ(n lg n)?', 'Yes. lg(n!) ≤ n lg n, and lg(n!) ≥ (n/2) lg(n/2).']
 ]
},

t12s: {
 problem: `<p>Many problems ask you to pick a combination: which items go in a subset, where each queen goes, which letter comes next. <b>Backtracking</b> builds the answer one decision at a time and abandons a partial answer the moment it can't be completed. It is careful brute force, and the starting point for dynamic programming.</p>`,
 words: [
  ['Decision sequence', 'A solution described as choices x₁, x₂, …, xₙ.'],
  ['Partial solution', 'The first few choices made so far.'],
  ['Recursion tree', 'One node per partial solution; each child adds one more choice.'],
  ['Pruning', 'Stopping a branch as soon as the partial solution breaks a rule.'],
  ['Undo', 'Reversing the last choice before trying the next option, so the state is clean.']
 ],
 idea: `<p>Write a recursive function that makes one decision and calls itself for the rest. The pattern is always: for each option, if it is allowed, choose it, recurse, then un-choose it. Base cases say "success" (a full valid solution) or "failure" (no options left).</p><p>Correctness is by induction: if the recursive call is correct for smaller inputs and you try every option for the current decision, you can't miss a solution.</p>`,
 walk: `<p><b>Subset sum</b>: is there a subset of X = [3, 5, 4] that adds up to T = 7? Decide the last element first.</p><ol><li>Include 4: now need 3 from [3, 5].</li><li>Include 5: need −2. Negative, so fail and undo.</li><li>Exclude 5: need 3 from [3].</li><li>Include 3: need 0. Success: {3, 4}.</li></ol><p><b>4-Queens</b>, one queen per row, trying columns left to right:</p><ol><li>Row 1 col 1. Row 2: col 3 is the first safe column. Row 3: every column is attacked. Back up.</li><li>Row 2 col 4. Row 3 col 2. Row 4: every column is attacked. Back up to row 1.</li><li>Row 1 col 2. Row 2 col 4. Row 3 col 1. Row 4 col 3. Solution: columns (2, 4, 1, 3).</li></ol>`,
 why: `<p>SUBSET-SUM is correct by induction on n. A subset of X[1..n] summing to T either uses X[n] (then the rest sums to T − X[n] from X[1..n − 1]) or doesn't (then it sums to T from X[1..n − 1]). The two recursive calls check exactly these two cases.</p>`,
 cost: `<p>Subset sum: T(n) = 2T(n − 1) + O(1) = O(2ⁿ). N-Queens: at most n choices in row 1, n − 1 in row 2, and so on, so O(n!) leaves. Pruning cuts the real numbers down a lot but doesn't change the worst-case class. When the same subproblem is solved many times, store answers (memoize) to get dynamic programming.</p>`,
 stuck: [
  'Forgetting to undo. The next option then runs on a corrupted state.',
  'Checking constraints only at the end. Checking each choice as it is made prunes whole subtrees early.',
  'Thinking backtracking is polynomial. Pruning helps in practice but the worst case is still exponential.',
  'Missing a base case, e.g. returning TRUE for T = 0 but forgetting n = 0 with T ≠ 0.'
 ],
 check: [
  ['What does each level of the subset-sum recursion tree decide?', 'Whether one element is in or out of the subset.'],
  ['Why does N-Queens place one queen per row?', 'Two queens in one row attack each other, so each row must hold exactly one. That cuts the choices from n² squares to n columns per row.'],
  ['What hint tells you to switch from backtracking to DP?', 'The recursion solves the same subproblem (same arguments) more than once.'],
  ['Solve T(n) = 2T(n − 1) + 1.', 'T(n) = 2ⁿ − 1 (with T(0) = 0), so Θ(2ⁿ).']
 ]
},

t12a: {
 problem: `<p>Some recursive solutions solve the same smaller problem again and again. Naive Fibonacci computes F(n − 2) twice, F(n − 3) three times, and so on, which is exponential. <b>Dynamic programming</b> solves each distinct subproblem once, stores the answer in a table, and looks it up instead of recomputing.</p>`,
 words: [
  ['Optimal substructure', 'An optimal solution is built from optimal solutions to smaller subproblems.'],
  ['Overlapping subproblems', 'The recursion asks about the same subproblem many times.'],
  ['Memoization (top-down)', 'Keep the recursive code, but save each answer the first time and return the saved one afterwards.'],
  ['Bottom-up', 'Fill the table from the smallest subproblems upward, so everything you need is already there.'],
  ['Recurrence', 'The formula that defines a table entry from smaller entries.'],
  ['Reconstruction', 'Recording which choice won at each entry so you can rebuild the actual solution, not just its value.']
 ],
 idea: `<p>Four steps. 1. Describe what an optimal solution looks like in terms of a first (or last) choice. 2. Write the value as a recurrence over that choice. 3. Compute the table in an order where dependencies come first. 4. Walk back through the stored choices to build the solution.</p><p>For rod cutting: the first piece has some length i, and the rest is a smaller rod that should be cut optimally. So r(n) = max over i of (p(i) + r(n − i)), with r(0) = 0.</p>`,
 walk: `<p>Rod cutting with prices p(1) = 1, p(2) = 5, p(3) = 8, p(4) = 9.</p><ol><li>r(1) = p(1) + r(0) = 1.</li><li>r(2) = max(p(1) + r(1), p(2) + r(0)) = max(2, 5) = 5.</li><li>r(3) = max(1 + 5, 5 + 1, 8 + 0) = 8.</li><li>r(4) = max(1 + 8, 5 + 5, 8 + 1, 9 + 0) = <b>10</b>. Best first piece: length 2.</li><li>Reconstruct: cut 2, leaving a rod of length 2, whose best first piece is 2. Two pieces of length 2, revenue 10, beats selling it whole for 9.</li></ol>`,
 why: `<p>The cut-and-paste argument. Suppose the optimal way to cut length n starts with a piece of length i, but the remaining n − i is not cut optimally. Replace that remainder with an optimal cutting. The revenue goes up, contradicting optimality. So an optimal solution always contains an optimal solution to the remaining subproblem, and the recurrence, which tries every first piece, finds it.</p>`,
 cost: `<p>Cost = (number of subproblems) × (work per subproblem). Rod cutting: n subproblems, each trying up to n first pieces, Θ(n²). The naive recursion explores all 2^(n−1) ways to cut, Θ(2ⁿ). Fibonacci with a table: Θ(n) instead of Θ(φⁿ).</p>`,
 stuck: [
  'Writing the table code before the recurrence. Get the recurrence right first; the code follows.',
  'Filling the table in the wrong order, so an entry is read before it is computed.',
  'Forgetting the base case (r(0) = 0) or setting it to −∞.',
  'Storing only values. If the question asks for the solution itself, also store the winning choice.'
 ],
 check: [
  ['What two properties make DP work?', 'Optimal substructure and overlapping subproblems.'],
  ['With p(1) = 3, p(2) = 5, what is r(2)?', 'max(3 + 3, 5) = 6: two pieces of length 1.'],
  ['Why is bottom-up rod cutting Θ(n²)?', 'For each j = 1..n it tries j first-piece lengths: Σ j = Θ(n²).'],
  ['Memoized and bottom-up DP have the same asymptotic time. When might memoized be faster?', 'When many subproblems are never actually needed; top-down only solves the reachable ones.']
 ]
},

t12b: {
 problem: `<p>Given two strings, find the longest sequence of characters that appears in both <b>in the same order</b>, though not necessarily side by side. This is the longest common subsequence (LCS). It underlies diff tools and DNA comparison. Trying every subsequence of one string is 2^m work; DP does it in Θ(mn).</p>`,
 words: [
  ['Subsequence', 'Delete zero or more characters and keep the rest in order. ACE is a subsequence of ABCDE; AEC is not.'],
  ['Substring', 'A contiguous piece. Do not confuse it with a subsequence.'],
  ['Prefix X_i', 'The first i characters of X.'],
  ['c[i, j]', 'The LCS length of X_i and Y_j.'],
  ['Traceback', 'Walking from c[m, n] back to c[0, 0] to recover the LCS itself.']
 ],
 idea: `<p>Look at the last characters of the two prefixes. If they match, that character can end the LCS, so c[i, j] = c[i − 1, j − 1] + 1. If they don't match, at least one of them is not in the LCS, so drop one and take the better result: c[i, j] = max(c[i − 1, j], c[i, j − 1]). Row 0 and column 0 are 0, because an empty string has no common subsequence.</p>`,
 walk: `<p>X = ABCB (rows), Y = BDCAB (columns).</p><table><tr><th></th><th>∅</th><th>B</th><th>D</th><th>C</th><th>A</th><th>B</th></tr><tr><th>∅</th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><th>A</th><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><th>B</th><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>2</td></tr><tr><th>C</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>2</td></tr><tr><th>B</th><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td></tr></table><p>Traceback from the bottom-right 3: B = B, a match, so take B and go diagonally to (C, A). No match, and the left neighbour (2) beats the one above (1), so go left to (C, C). Match: take C, go diagonally to (B, D). No match; left (1) beats above (0), go left to (B, B). Match: take B. Reading the matches backwards gives <b>BCB</b>, length 3.</p>`,
 why: `<p>Let Z be an LCS of X_i and Y_j. If x_i = y_j, Z must end with that character (otherwise you could add it and get a longer one), and the rest of Z is an LCS of X_{i−1} and Y_{j−1}. If x_i ≠ y_j, Z can't end with both, so Z is an LCS of X_{i−1} and Y_j or of X_i and Y_{j−1}. The recurrence covers every case.</p>`,
 cost: `<p>(m + 1)(n + 1) table entries, O(1) each: Θ(mn) time and space. Traceback: O(m + n). If you only need the length, you can keep just two rows: Θ(min(m, n)) space.</p>`,
 stuck: [
  'Mixing up subsequence and substring.',
  'On a match, taking max(…) + 1 of all three neighbours. A match uses only the diagonal: c[i − 1, j − 1] + 1.',
  'On a mismatch, adding 1. Mismatches add nothing.',
  'Indexing: c has an extra row and column for empty prefixes, so c[i, j] compares x_i and y_j, not x_{i+1}.'
 ],
 check: [
  ['LCS of ABC and ACB?', 'Length 2: AB or AC.'],
  ['What is c[i, 0], and why?', '0. One of the strings is empty, so nothing is common.'],
  ['Why is the brute force 2^m?', 'A string of length m has 2^m subsequences, and each one has to be checked against Y.'],
  ['During traceback at a mismatch where both neighbours are equal, which way do you go?', 'Either way. Both lead to an LCS of the same length, possibly a different one.']
 ]
},

t13: {
 problem: `<p>Some optimization problems can be solved by always taking the choice that looks best right now and never reconsidering. That is a <b>greedy algorithm</b>. It is fast and simple, but it is only correct when you can prove the greedy choice is always part of some optimal solution.</p>`,
 words: [
  ['Greedy-choice property', 'Some optimal solution starts with the greedy choice.'],
  ['Optimal substructure', 'After the greedy choice, what is left is a smaller instance of the same problem.'],
  ['Exchange argument', 'Take any optimal solution, swap one of its choices for the greedy choice, and show it is still optimal.'],
  ['Compatible activities', 'Activities whose time intervals do not overlap.'],
  ['Prefix code', 'No codeword is the start of another, so a bit string can be decoded left to right without separators.']
 ],
 idea: `<p><b>Activity selection:</b> pick the activity that finishes first, discard everything that overlaps it, repeat. Finishing early leaves the most room for the rest.</p><p><b>Huffman coding:</b> give frequent letters short codes. Repeatedly merge the two least frequent symbols into one node whose frequency is their sum. The rarest symbols end up deepest in the tree with the longest codes.</p>`,
 walk: `<p><b>Activities</b> (start, finish), sorted by finish: a1 (1, 4), a2 (3, 5), a3 (0, 6), a4 (5, 7), a5 (3, 9), a6 (5, 9), a7 (6, 10), a8 (8, 11), a9 (8, 12), a10 (2, 14), a11 (12, 16).</p><ol><li>Take a1 (ends 4). Skip anything starting before 4.</li><li>Take a4 (starts 5, ends 7). Then a8 (starts 8, ends 11). Then a11 (starts 12).</li><li>Answer: {a1, a4, a8, a11}, 4 activities.</li></ol><p><b>Huffman</b> with frequencies a 45, b 13, c 12, d 16, e 9, f 5:</p><ol><li>Merge f 5 + e 9 = 14.</li><li>Merge c 12 + b 13 = 25.</li><li>Merge 14 + d 16 = 30.</li><li>Merge 25 + 30 = 55.</li><li>Merge a 45 + 55 = 100. Done.</li></ol><p>Codes: a = 0, c = 100, b = 101, f = 1100, e = 1101, d = 111. Cost = 45·1 + 13·3 + 12·3 + 16·3 + 9·4 + 5·4 = 224 bits per 100 characters, versus 300 with a fixed 3-bit code.</p>`,
 why: `<p><b>Activity selection:</b> let A be any optimal schedule and a its earliest-finishing activity. The greedy pick g finishes no later than a, so swapping a for g creates no overlap. The new schedule is the same size, so it is also optimal and contains g.</p><p><b>Huffman:</b> in some optimal tree, the two least frequent symbols x and y are siblings at the deepest level. If a deeper leaf held a more frequent symbol, swapping it with x would not increase the cost. Merging x and y then leaves a smaller instance of the same problem.</p>`,
 cost: `<p>Activity selection: O(n lg n) to sort by finish time, then O(n) to scan. Huffman: n − 1 merges, each with two EXTRACT-MINs and one INSERT on a min-heap, O(n lg n).</p>`,
 stuck: [
  'Picking the shortest activity or the earliest start. Both can fail. For example, (0, 10), (1, 2), (3, 4): earliest start takes (0, 10) and gets 1 activity; the optimum is 2.',
  'Using greedy coin change with arbitrary coins. With coins {1, 3, 4} and amount 6, greedy gives 4 + 1 + 1 (3 coins); the optimum is 3 + 3 (2 coins).',
  'Merging the two largest frequencies in Huffman. Always merge the two smallest.',
  'Claiming greedy is correct without an exchange argument.'
 ],
 check: [
  ['Why sort activities by finish time and not start time?', 'The activity that finishes first leaves the most time for the rest; the exchange argument works for that choice.'],
  ['Huffman on a 1, b 1, c 2: what are the code lengths?', 'Merge a + b = 2, then 2 + c = 4. c gets 1 bit, a and b get 2 bits.'],
  ['Why must a Huffman code be a prefix code?', 'So decoding is unambiguous: when you have read a full codeword, no longer codeword could still match.'],
  ['What does an exchange argument prove?', 'That some optimal solution contains the greedy choice.']
 ]
},

t14a: {
 problem: `<p>A graph is a set of vertices (things) and edges (connections between pairs): roads between cities, links between pages, prerequisites between courses. Most graph algorithms start by <b>exploring</b> the graph systematically. BFS explores in rings of increasing distance. DFS goes as deep as possible before backing up.</p>`,
 words: [
  ['G = (V, E)', 'V is the vertex set and E the edge set. We write V and E for their sizes too.'],
  ['Adjacency list', 'For each vertex, a list of its neighbours. Θ(V + E) space, which is best for sparse graphs.'],
  ['Adjacency matrix', 'A V × V table with a 1 where an edge exists. Θ(V²) space, O(1) to test one edge.'],
  ['v.d (BFS)', 'The distance (number of edges) from the source to v.'],
  ['v.d / v.f (DFS)', 'The discovery and finish timestamps of v.'],
  ['White / gray / black', 'Undiscovered / discovered but not finished / finished.'],
  ['Edge types (DFS)', 'Tree (to a white vertex), back (to a gray ancestor), forward (to a black descendant), cross (everything else).']
 ],
 idea: `<p><b>BFS</b> uses a queue. Take a vertex off the front and put its undiscovered neighbours on the back. Everything at distance 1 is processed before anything at distance 2, so the first time BFS reaches a vertex is along a shortest path.</p><p><b>DFS</b> uses recursion (a stack). From a vertex, go to an undiscovered neighbour, and only come back when there is nowhere new to go. The discovery and finish times nest like parentheses, and that structure powers topological sort and SCCs.</p>`,
 walk: `<p><b>BFS</b> from s on the undirected graph with edges s–a, s–b, a–c, b–c, c–d:</p><ol><li>Queue [s], s.d = 0.</li><li>Dequeue s: discover a, b with d = 1. Queue [a, b].</li><li>Dequeue a: discover c with d = 2. Queue [b, c].</li><li>Dequeue b: c is already discovered. Queue [c].</li><li>Dequeue c: discover d with d = 3. Done.</li></ol><p><b>DFS</b> on the directed graph u→v, u→x, v→y, y→x, x→v, w→y, w→z, z→z:</p><ol><li>u 1, v 2, y 3, x 4. x→v hits gray v: back edge. x finishes at 5, y at 6, v at 7.</li><li>Back at u: u→x hits black x discovered after u: forward edge. u finishes at 8.</li><li>New tree from w at 9. w→y hits black y from an earlier tree: cross edge. z 10, z→z is a back edge, z finishes at 11, w at 12.</li></ol>`,
 why: `<p>BFS is correct because the queue holds vertices in non-decreasing order of d, and at most two distance values at a time (k and k + 1). A vertex at distance k + 1 is adjacent to some vertex at distance k, which is dequeued before any vertex at distance k + 1, so it is discovered with the right d.</p><p>DFS's parenthesis theorem: for any u and v, the intervals [u.d, u.f] and [v.d, v.f] are either disjoint or one contains the other. A graph has a cycle exactly when DFS finds a back edge.</p>`,
 cost: `<p>BFS and DFS: Θ(V + E) with adjacency lists, because each vertex is processed once and each adjacency list is scanned once. With a matrix, Θ(V²), because finding a vertex's neighbours scans a whole row.</p>`,
 stuck: [
  'Using a stack for BFS or a queue for DFS. The data structure is what makes the traversal.',
  'Thinking DFS finds shortest paths. It doesn\'t; only BFS does, and only for unweighted graphs.',
  'Classifying u→x as a back edge because x is black. Back edges go to <i>gray</i> vertices. To black: forward if x is u\'s descendant (u.d &lt; x.d), otherwise cross.',
  'Undirected graphs only have tree and back edges in DFS.'
 ],
 check: [
  ['Why is BFS Θ(V + E) and not Θ(V·E)?', 'Each vertex is enqueued at most once, and each adjacency list is scanned once when its vertex is dequeued. The total list length is Θ(E).'],
  ['In DFS, u.d = 3, u.f = 10, v.d = 5, v.f = 6. What is the relationship?', 'v is a descendant of u, because [5, 6] lies inside [3, 10].'],
  ['How do you detect a cycle in a directed graph?', 'Run DFS. There is a cycle exactly when some edge leads to a gray vertex (a back edge).'],
  ['When is an adjacency matrix the better choice?', 'For dense graphs (E close to V²) or when you need many O(1) "is there an edge u–v?" checks.']
 ]
},

t14b: {
 problem: `<p>Two questions about directed graphs. 1. If edges mean "must come before", in what order can we do the tasks? That is a <b>topological sort</b>. 2. Which groups of vertices can all reach each other? Those are <b>strongly connected components</b>. Both are answered with one or two runs of DFS.</p>`,
 words: [
  ['DAG', 'A directed acyclic graph: directed, with no cycles.'],
  ['Topological order', 'A listing of the vertices where every edge u→v has u before v. It exists only for DAGs.'],
  ['u ⇝ v', 'There is a path from u to v.'],
  ['SCC', 'A maximal set of vertices where every pair can reach each other.'],
  ['Gᵀ (transpose)', 'G with every edge reversed. It has exactly the same SCCs as G.'],
  ['Component graph', 'Shrink each SCC to a single vertex. The result is always a DAG.']
 ],
 idea: `<p><b>Topological sort:</b> run DFS and list vertices by decreasing finish time. A vertex finishes only after everything reachable from it has finished, so everything it points to finishes earlier and ends up later in the list.</p><p><b>SCCs (two-pass algorithm):</b> run DFS on G to get finish times. Then run DFS on Gᵀ, starting each new tree at the unvisited vertex with the largest finish time. Each tree in the second pass is one SCC.</p>`,
 walk: `<p><b>Topological sort</b> of a→b, a→c, b→d, c→d, e→c (visit in alphabetical order):</p><ol><li>a 1, b 2, d 3, d finishes at 4, b at 5. c 6, c→d is done, c finishes at 7, a at 8.</li><li>e 9, e→c is done, e finishes at 10.</li><li>Decreasing finish: <b>e, a, c, b, d</b>. Every edge goes left to right.</li></ol><p><b>SCCs</b> of a→b, b→c, c→a, b→d, d→e, e→d:</p><ol><li>Pass 1 on G from a: finish times c 4, e 7, d 8, b 9, a 10.</li><li>Gᵀ has b→a, c→b, a→c, d→b, e→d, d→e.</li><li>Pass 2, highest finish first: from a, Gᵀ reaches c then b. Tree {a, b, c}.</li><li>Next highest unvisited: d. d→b is already visited; d→e. Tree {d, e}. Two SCCs.</li></ol>`,
 why: `<p><b>Topological sort:</b> for any edge u→v in a DAG, v can't be gray when we look at the edge (that would be a back edge, which means a cycle). If v is white, it becomes u's descendant and finishes first. If v is black, it already finished. Either way v.f &lt; u.f.</p><p><b>SCCs:</b> the vertex with the largest finish time lies in a source component of G (no edges come in from other components). In Gᵀ every edge is reversed, so that component becomes a sink: DFS starting there in Gᵀ can't leave it and visits exactly that SCC. Removing it and repeating peels off the components one at a time.</p>`,
 cost: `<p>Topological sort: Θ(V + E), one DFS plus inserting each vertex at the front of a list as it finishes. SCCs: Θ(V + E), two DFS runs plus Θ(V + E) to build Gᵀ.</p>`,
 stuck: [
  'Sorting by increasing finish time. Topological order is decreasing finish time.',
  'In the SCC algorithm, running the second DFS on G instead of Gᵀ, or in arbitrary order instead of decreasing finish time.',
  'Thinking a topological order is unique. Usually several are valid.',
  'Confusing SCCs with connected components of the undirected version. a→b alone gives two SCCs, {a} and {b}.'
 ],
 check: [
  ['Why does a graph with a cycle have no topological order?', 'Around the cycle, each vertex would have to come before the next, so the first vertex would have to come before itself.'],
  ['Do G and Gᵀ have the same SCCs?', 'Yes. u and v reach each other in G exactly when they reach each other in Gᵀ.'],
  ['In pass 2, why start at the vertex with the largest finish time?', 'Its component is a sink in Gᵀ, so the DFS tree from it can\'t spill into any other component.'],
  ['Is the component graph of any directed graph acyclic?', 'Yes. A cycle between components would merge them into one SCC.']
 ]
},

ds: {
 problem: `<p>We have n items split into groups, and the groups keep merging. We need to answer, quickly and many times, "are x and y in the same group?". Kruskal's algorithm asks exactly this for every edge. A <b>disjoint-set forest</b> (Union-Find) answers in nearly constant time per operation.</p>`,
 words: [
  ['MAKE-SET(x)', 'Creates a group containing only x.'],
  ['FIND-SET(x)', 'Returns the representative (root) of x\'s group. Two items are in the same group exactly when their representatives are equal.'],
  ['UNION(x, y)', 'Merges the groups of x and y.'],
  ['Rank', 'An upper bound on a node\'s height, used to decide which root goes under which.'],
  ['Union by rank', 'Attach the root with smaller rank under the root with larger rank. On a tie, pick one and increase its rank by 1.'],
  ['Path compression', 'During FIND-SET, point every node on the path straight at the root.'],
  ['α(n)', 'The inverse Ackermann function. It is at most 4 for any n that fits in the universe.']
 ],
 idea: `<p>Each group is a tree, and the root names the group. FIND-SET walks up parent pointers to the root. UNION just makes one root point at the other, which is O(1) once the roots are known. The danger is tall trees, which make FIND slow. Union by rank keeps trees short (height ≤ lg n), and path compression flattens them further every time you search.</p>`,
 walk: `<p>MAKE-SET for 1..6, then:</p><ol><li>UNION(1, 2): both roots have rank 0. 1 goes under 2; rank(2) = 1.</li><li>UNION(3, 4): 3 goes under 4; rank(4) = 1.</li><li>UNION(1, 3): FIND(1) = 2 and FIND(3) = 4, both rank 1. 2 goes under 4; rank(4) = 2.</li><li>UNION(5, 6): 5 goes under 6; rank(6) = 1.</li><li>UNION(6, 1): roots 6 (rank 1) and 4 (rank 2). The smaller rank goes under: 6 under 4.</li><li>FIND(1) walks 1 → 2 → 4 and returns 4. Path compression sets 1's parent to 4 directly, so the next FIND(1) is one step.</li></ol>`,
 why: `<p>With union by rank, a root of rank r has at least 2^r nodes. A tie link of two rank r − 1 roots, each with at least 2^(r−1) nodes, gives at least 2^r. So rank, and therefore height, is at most lg n, and FIND is O(lg n) even without compression. Adding path compression brings the amortized cost down to O(α(n)). CLRS proves this with a potential function.</p>`,
 cost: `<p>Union by rank plus path compression: m operations on n elements cost O(m·α(n)), effectively O(m). Union by rank alone: O(m lg n). Linked-list representation with the shorter list appended to the longer: O(m + n lg n).</p>`,
 stuck: [
  'Calling UNION on non-roots. UNION(x, y) must first FIND both roots, then link the roots.',
  'Thinking rank equals height. Path compression can lower the height without changing the rank, so rank is only an upper bound.',
  'Increasing the rank on every union. Rank only goes up when two equal-rank roots are linked.',
  'Saying the cost is O(1). It is O(α(n)) amortized: tiny, but not a constant, and amortized rather than per operation.'
 ],
 check: [
  ['Why does union by rank give height ≤ lg n?', 'A root of rank r has at least 2^r nodes, so r ≤ lg n.'],
  ['How do you test whether x and y are in the same set?', 'Check whether FIND-SET(x) == FIND-SET(y).'],
  ['What does path compression change, and what does it leave alone?', 'It changes parent pointers on the find path to point at the root. It doesn\'t change any ranks.'],
  ['In Kruskal, how many FIND-SET and UNION calls are made?', 'Two FINDs per edge (2E) and exactly V − 1 successful UNIONs.']
 ]
},

mst: {
 problem: `<p>Connect every vertex of a weighted, connected, undirected graph using a set of edges of minimum total weight. Think of laying cable between buildings as cheaply as possible. The answer never has a cycle (dropping any edge of a cycle keeps everything connected and saves money), so it is a tree: a <b>minimum spanning tree</b>.</p>`,
 words: [
  ['Spanning tree', 'A tree that includes every vertex. It has exactly V − 1 edges.'],
  ['Cut (S, V − S)', 'A split of the vertices into two sides.'],
  ['Crossing edge', 'An edge with one endpoint on each side of the cut.'],
  ['Respects A', 'A cut respects an edge set A if no edge of A crosses it.'],
  ['Light edge', 'A crossing edge with minimum weight among all crossing edges.'],
  ['Safe edge', 'An edge that can be added to A while A still fits inside some MST.']
 ],
 idea: `<p>GENERIC-MST starts with A empty and adds safe edges until A has V − 1 edges. The safe-edge theorem says how to find one: choose any cut that respects A, and the light edge crossing it is safe. Kruskal and Prim are two different ways of choosing that cut.</p>`,
 walk: `<p>Graph: vertices a, b, c, d; edges ab = 1, cd = 2, ac = 3, bc = 4, ad = 5.</p><ol><li>A = {}. Cut ({a}, {b, c, d}): crossing edges ab 1, ac 3, ad 5. Light edge ab. Add it.</li><li>A = {ab}. Cut ({c}, {a, b, d}) respects A: crossing edges cd 2, ac 3, bc 4. Light edge cd. Add it.</li><li>A = {ab, cd}. Cut ({a, b}, {c, d}) respects A: crossing edges ac 3, bc 4, ad 5. Light edge ac. Add it.</li><li>3 = V − 1 edges: MST {ab, cd, ac}, weight 6.</li></ol>`,
 why: `<p>Let T be an MST containing A, and let (u, v) be the light edge across a cut that respects A. If T already contains (u, v), we're done. If not, adding (u, v) to T creates a cycle. That cycle has to cross the cut a second time, at some edge (x, y) of T. (x, y) is not in A (the cut respects A), and w(u, v) ≤ w(x, y) because (u, v) is light. Swapping (x, y) for (u, v) gives a spanning tree T′ with w(T′) ≤ w(T). So T′ is an MST containing A ∪ {(u, v)}, which means (u, v) is safe.</p>`,
 cost: `<p>The generic method is a framework, not an algorithm with one cost. Its implementations: Kruskal O(E lg V); Prim O(E lg V) with a binary heap, O(E + V lg V) with a Fibonacci heap.</p>`,
 stuck: [
  'Using a cut that some edge of A crosses. The theorem needs the cut to respect A.',
  'Thinking the light edge must be unique. Any light edge is safe; with ties, there can be several MSTs, all of the same total weight.',
  'Thinking the MST gives shortest paths. It minimizes total weight, not the distance between any particular pair.',
  'Forgetting that a spanning tree has exactly V − 1 edges.'
 ],
 check: [
  ['Why can\'t an MST contain a cycle (with positive weights)?', 'Removing any edge of the cycle keeps the graph connected and lowers the total weight.'],
  ['When is the MST unique?', 'When all edge weights are distinct (a sufficient condition).'],
  ['In the safe-edge proof, why is the removed edge (x, y) not in A?', '(x, y) crosses the cut, and the cut respects A, so no edge of A crosses it.'],
  ['Is the heaviest edge of a graph ever in the MST?', 'Yes, if it is a bridge (the only edge connecting part of the graph). It is never in the MST if it is the unique heaviest edge on some cycle.']
 ]
},

kruskal: {
 problem: `<p>Build an MST by looking at edges from cheapest to most expensive and keeping each edge that doesn't create a cycle. The only hard part is checking "would this create a cycle?" quickly. Union-Find does that.</p>`,
 words: [
  ['Forest', 'A set of trees. Kruskal\'s A is a forest that merges into one tree.'],
  ['Component', 'A tree in the current forest. Every vertex starts as its own component.'],
  ['Cycle test', 'Edge (u, v) closes a cycle exactly when FIND-SET(u) == FIND-SET(v).']
 ],
 idea: `<p>Sort the edges by weight. For each edge (u, v), if u and v are in different components, add the edge and UNION the components. Otherwise skip it. Stop after V − 1 edges.</p>`,
 walk: `<p>Same graph as the MST page: ab 1, cd 2, ac 3, bc 4, ad 5.</p><ol><li>ab 1: {a} ≠ {b}. Accept. Components {a, b}, {c}, {d}.</li><li>cd 2: {c} ≠ {d}. Accept. Components {a, b}, {c, d}.</li><li>ac 3: {a, b} ≠ {c, d}. Accept. One component.</li><li>bc 4: both in the same component. Reject (it would close a cycle b–a–c–b).</li><li>ad 5: reject for the same reason.</li></ol><p>MST {ab, cd, ac}, weight 6.</p>`,
 why: `<p>When Kruskal accepts (u, v), let C be u's component. The cut (C, V − C) respects A (no chosen edge leaves C). Any lighter crossing edge would already have been considered and accepted, since it joins two different components, so (u, v) is a light edge across that cut. By the safe-edge theorem it is safe.</p>`,
 cost: `<p>Sorting: O(E lg E). Union-Find: O(E) FINDs and V − 1 UNIONs, O(E·α(V)) total. Sorting dominates. Since E &lt; V², lg E &lt; 2 lg V, so the total is O(E lg V).</p>`,
 stuck: [
  'Checking for a cycle by looking only at whether u and v are directly connected. The test is about components, which can be far apart.',
  'Stopping at the first rejected edge. Keep going until V − 1 edges are accepted.',
  'Writing O(E lg E) and O(E lg V) as if they were different. They are the same, because lg E = Θ(lg V).',
  'Forgetting the sort. Without it the algorithm is wrong, not just slow.'
 ],
 check: [
  ['What does Kruskal produce on a disconnected graph?', 'A minimum spanning forest: one MST per connected component.'],
  ['Why is lg E = O(lg V)?', 'E ≤ V², so lg E ≤ 2 lg V.'],
  ['If the edges arrive already sorted, what is Kruskal\'s cost?', 'O(E·α(V)), just the Union-Find work.'],
  ['Is the forest A connected during Kruskal?', 'Not until the end. It is a forest of several trees that merge.']
 ]
},

prim: {
 problem: `<p>Build an MST by growing one tree outward from a starting vertex. At each step, add the cheapest edge that connects the tree to a vertex outside it. A min-priority queue finds that edge quickly.</p>`,
 words: [
  ['v.key', 'The weight of the cheapest edge from v to the tree so far (∞ if there is none).'],
  ['v.π', 'The tree vertex at the other end of that cheapest edge.'],
  ['Q', 'A min-priority queue of the vertices not yet in the tree, keyed by v.key.'],
  ['DECREASE-KEY', 'Lowers a vertex\'s key in Q when a cheaper connection is found.']
 ],
 idea: `<p>Set the root's key to 0 and every other key to ∞. Repeat: EXTRACT-MIN gives the outside vertex u closest to the tree, and u joins the tree via edge (u.π, u). Then for each neighbour v of u still in Q, if w(u, v) &lt; v.key, set v.key = w(u, v) and v.π = u.</p>`,
 walk: `<p>Same graph (ab 1, cd 2, ac 3, bc 4, ad 5), starting at a.</p><ol><li>Extract a (key 0). Update b = 1 (π a), c = 3 (π a), d = 5 (π a).</li><li>Extract b (key 1), adding edge ab. bc = 4 is not below c's key 3, so nothing changes.</li><li>Extract c (key 3), adding edge ac. cd = 2 &lt; 5, so d = 2 (π c).</li><li>Extract d (key 2), adding edge cd.</li></ol><p>Tree edges ab, ac, cd, weight 6, the same MST Kruskal found.</p>`,
 why: `<p>The cut is (tree, everything else). It respects A, because every chosen edge is inside the tree. Each outside vertex's key is its cheapest edge into the tree, so EXTRACT-MIN returns the endpoint of a light edge across the cut. By the safe-edge theorem that edge is safe.</p>`,
 cost: `<p>V EXTRACT-MINs and up to E DECREASE-KEYs. Binary heap: O(V lg V + E lg V) = O(E lg V). Fibonacci heap (DECREASE-KEY is O(1) amortized): O(E + V lg V). Unsorted array: O(V²), which is best for dense graphs.</p>`,
 stuck: [
  'Setting v.key to the path length from the root (that is Dijkstra). In Prim, key is just the weight of one edge into the tree.',
  'Updating keys of vertices already in the tree. Only update vertices still in Q.',
  'Forgetting π. Without it you know which vertices joined but not which edges form the tree.',
  'Expecting a spanning tree from a disconnected graph. Vertices in other components keep key ∞ and never get a real tree edge.'
 ],
 check: [
  ['How does Prim\'s key differ from Dijkstra\'s d?', 'Prim\'s key is w(u, v), one edge. Dijkstra\'s d is u.d + w(u, v), the whole path length.'],
  ['Why is Prim O(V²) with an array and when is that best?', 'Each of V extractions scans V entries. It is best for dense graphs, where E ≈ V².'],
  ['Which cut does Prim use?', '(vertices already in the tree, all other vertices).'],
  ['Does Prim\'s result depend on the start vertex?', 'The total weight doesn\'t. With ties, the exact edges might.']
 ]
},

fib: {
 problem: `<p>Dijkstra and Prim call DECREASE-KEY up to E times but EXTRACT-MIN only V times. With a binary heap both cost O(lg n). A <b>Fibonacci heap</b> makes DECREASE-KEY O(1) amortized while keeping EXTRACT-MIN O(lg n) amortized, which improves Prim and Dijkstra to O(E + V lg V).</p>`,
 words: [
  ['Root list', 'A circular list of heap-ordered trees. H.min points to the root with the smallest key.'],
  ['Degree', 'The number of children of a node. D(n) is the maximum possible degree in an n-node heap.'],
  ['Mark', 'A node is marked if it has lost a child since it last became a child of another node.'],
  ['Consolidate', 'During EXTRACT-MIN, link roots of equal degree (the larger key goes under the smaller) until all root degrees are different.'],
  ['Cut / cascading cut', 'Move a node to the root list. If its parent was already marked, cut the parent too, and keep going up.'],
  ['Potential Φ', 't(H) + 2m(H): the number of trees plus twice the number of marked nodes. Work is paid for out of this "savings".'],
  ['Amortized cost', 'The average cost per operation over any sequence, even if one operation is occasionally expensive.']
 ],
 idea: `<p>Be lazy and clean up later. INSERT just adds a one-node tree to the root list. DECREASE-KEY just cuts the node out and moves it to the root list. Only EXTRACT-MIN does real work: it consolidates the root list so no two roots have the same degree.</p><p>Marks prevent trees from becoming too thin. A node can lose one child; on its second loss it is cut too. That rule guarantees a node of degree k has at least F_{k+2} ≥ φ^k descendants, so degrees stay O(lg n).</p>`,
 walk: `<p>Insert 7, 3, 18, 23, 24, 17. The root list has six one-node trees, with min 3.</p><ol><li>EXTRACT-MIN removes 3. Consolidate the rest in order 7, 18, 23, 24, 17.</li><li>7 (degree 0) and 18 (degree 0) link: 7 with child 18 (degree 1).</li><li>23 and 24 link: 23 with child 24 (degree 1). Now 7 and 23 both have degree 1, so they link: 7 with children 18 and 23 (degree 2).</li><li>17 stays as a degree-0 root. Root list: 7, 17. New min 7.</li><li>DECREASE-KEY(24 → 5): 5 is smaller than its parent 23, so cut 24 into the root list and mark 23. New min 5.</li><li>Had 23 already been marked (it had lost a child before), it would have been cut into the root list too. That is a cascading cut, and it continues up to 7.</li></ol>`,
 why: `<p>Degree bound: when the i-th child of x was linked to x, both had the same degree, at least i − 1. Since then the child has lost at most one child (a second loss would have cut it), so its degree is at least i − 2. Let s_k be the minimum size of a degree-k subtree. Then s_k ≥ 2 + Σ_{i=2}^{k} s_{i−2}, which gives s_k ≥ F_{k+2} ≥ φ^k. So k ≤ log_φ n, which means D(n) = O(lg n).</p><p>Amortized DECREASE-KEY: c cascading cuts cost O(c) real work, but each one unmarks a node (−2 potential) and adds a tree (+1), so Φ drops by about c, paying for the work.</p>`,
 cost: `<table><tr><th>Operation</th><th>Binary heap</th><th>Fibonacci heap (amortized)</th></tr><tr><td>INSERT</td><td>O(lg n)</td><td>O(1)</td></tr><tr><td>MINIMUM</td><td>O(1)</td><td>O(1)</td></tr><tr><td>UNION</td><td>O(n)</td><td>O(1)</td></tr><tr><td>EXTRACT-MIN</td><td>O(lg n)</td><td>O(lg n)</td></tr><tr><td>DECREASE-KEY</td><td>O(lg n)</td><td>O(1)</td></tr><tr><td>DELETE</td><td>O(lg n)</td><td>O(lg n)</td></tr></table>`,
 stuck: [
  'Saying DECREASE-KEY is O(1) without "amortized". A single call can do many cascading cuts.',
  'Thinking the marked node itself is cut on its first loss. It is only cut on its second.',
  'Forgetting that a node\'s mark is cleared when it becomes a root or becomes a child again.',
  'Thinking the "Fibonacci" in the name refers to the tree shapes. It refers to the size bound s_k ≥ F_{k+2}.'
 ],
 check: [
  ['What is the minimum size of a degree-3 subtree?', 'F₅ = 5: the root plus children with degree at least 0, 0 and 1.'],
  ['Why is EXTRACT-MIN O(lg n) amortized and not O(1)?', 'Consolidation must leave at most D(n) + 1 roots with distinct degrees, and D(n) = O(lg n).'],
  ['When does a cascading cut stop?', 'At an unmarked parent (which then gets marked) or at a root.'],
  ['Why does Dijkstra get faster with a Fibonacci heap?', 'Its E DECREASE-KEYs drop from O(lg V) each to O(1) amortized, giving O(E + V lg V).']
 ]
},

t18: {
 problem: `<p>Edges have weights (distances, costs, times). From one source s, find the cheapest path to every other vertex. Which algorithm works depends on the weights: Dijkstra for non-negative weights, Bellman-Ford if some are negative, and a single pass in topological order if the graph is a DAG.</p>`,
 words: [
  ['δ(s, v)', 'The true shortest-path weight from s to v (∞ if v is unreachable).'],
  ['v.d', 'The algorithm\'s current estimate. It starts at ∞ (0 for s) and only goes down, never below δ(s, v).'],
  ['RELAX(u, v)', 'If u.d + w(u, v) &lt; v.d, set v.d = u.d + w(u, v) and v.π = u.'],
  ['Negative cycle', 'A cycle with negative total weight. If one is reachable from s, shortest paths through it are undefined (−∞).'],
  ['Settled set S', 'In Dijkstra, the vertices whose d is known to be final.']
 ],
 idea: `<p>Every shortest-path algorithm is relaxation applied in some order. <b>Bellman-Ford</b> relaxes every edge V − 1 times, which is slow but works with negative edges. <b>Dijkstra</b> picks the unsettled vertex with the smallest d, settles it, and relaxes its outgoing edges once each. That is greedy, and it is correct only when no edge is negative.</p>`,
 walk: `<p><b>Dijkstra</b> from s, with edges s→t 10, s→y 5, t→x 1, t→y 2, y→t 3, y→x 9, y→z 2, x→z 4, z→x 6, z→s 7.</p><ol><li>Extract s (0): t = 10, y = 5.</li><li>Extract y (5): t = min(10, 5 + 3) = 8, x = 14, z = 7.</li><li>Extract z (7): x = min(14, 7 + 6) = 13.</li><li>Extract t (8): x = min(13, 8 + 1) = 9.</li><li>Extract x (9): z is already settled at 7.</li></ol><p>Result: s 0, y 5, z 7, t 8, x 9.</p><p><b>Why Dijkstra fails with a negative edge:</b> s→a 2, s→b 5, b→a −4. Dijkstra settles a at 2 first, but the path s→b→a costs 1. Bellman-Ford's second pass would find it.</p>`,
 why: `<p><b>Dijkstra:</b> suppose u is the first vertex settled with u.d &gt; δ(s, u). Take a true shortest path to u, and let y be its first vertex outside S. Its predecessor is settled with the correct d, so y.d = δ(s, y) ≤ δ(s, u) &lt; u.d, because the rest of the path has non-negative weight. Then Dijkstra would have extracted y before u, a contradiction.</p><p><b>Bellman-Ford:</b> a shortest path has at most V − 1 edges. Pass i fixes the i-th edge of every shortest path, so after V − 1 passes every d is correct. If a V-th pass can still relax an edge, there is a negative cycle.</p>`,
 cost: `<p>Bellman-Ford: Θ(VE). DAG shortest paths (relax in topological order): Θ(V + E). Dijkstra: O(V²) with an array, O((V + E) lg V) with a binary heap, O(E + V lg V) with a Fibonacci heap. BFS (unweighted): Θ(V + E).</p>`,
 stuck: [
  'Using Dijkstra with negative edges. Even one negative edge can break it.',
  'Skipping Bellman-Ford\'s final check. V − 1 passes compute the distances; one more pass over the edges is what detects a negative cycle.',
  'Thinking "add a constant to every edge" fixes negative weights. It favours paths with fewer edges and changes the answer. Johnson\'s reweighting (Topic 19) is the correct fix.',
  'Confusing Dijkstra and Prim. They have the same structure, but Dijkstra keys on total path length.'
 ],
 check: [
  ['Why does Bellman-Ford need exactly V − 1 passes?', 'A shortest path without cycles has at most V − 1 edges, and each pass extends the correctly computed part by at least one edge.'],
  ['Shortest paths on a DAG with negative edges: which algorithm?', 'Relax edges in topological order: Θ(V + E), and negative edges are fine because a DAG has no cycles.'],
  ['What does it mean if Bellman-Ford can still relax an edge on pass V?', 'A negative-weight cycle is reachable from s.'],
  ['Dijkstra on a dense graph: array or binary heap?', 'Array: O(V²) beats O(E lg V) = O(V² lg V) when E ≈ V².']
 ]
},

t19: {
 problem: `<p>Find the shortest-path distance between <b>every</b> pair of vertices, for example to fill a mileage table between all cities. You could run a single-source algorithm from every vertex, but there are two dedicated methods. Floyd-Warshall is a short triple loop. Johnson's algorithm is faster on sparse graphs.</p>`,
 words: [
  ['D = (d_ij)', 'The V × V matrix of shortest-path distances.'],
  ['Intermediate vertex', 'Any vertex on a path other than its two endpoints.'],
  ['d_ij^(k)', 'The shortest i→j distance using only vertices 1..k as intermediates.'],
  ['Predecessor matrix Π', 'π_ij is the vertex just before j on a shortest i→j path. It is used to rebuild paths.'],
  ['Reweighting', 'Johnson\'s trick: w′(u, v) = w(u, v) + h(u) − h(v), which makes every weight non-negative without changing which paths are shortest.']
 ],
 idea: `<p><b>Floyd-Warshall:</b> allow intermediate vertices one at a time. When vertex k becomes allowed, a shortest i→j path either avoids k (keep d_ij) or goes through k once (d_ik + d_kj). So d_ij = min(d_ij, d_ik + d_kj), for k = 1..V in the outer loop.</p><p><b>Johnson:</b> Dijkstra is fast but needs non-negative weights. Add a new vertex q with 0-weight edges to every vertex, run Bellman-Ford from q to get h(v) = δ(q, v), reweight every edge, run Dijkstra from each vertex, then convert the answers back.</p>`,
 walk: `<p><b>Floyd-Warshall</b> on 1→2 (3), 1→3 (8), 2→3 (2), 3→1 (5).</p><ol><li>Start: d12 = 3, d13 = 8, d23 = 2, d31 = 5, and d21, d32 = ∞.</li><li>k = 1 (paths may pass through 1): d32 = min(∞, d31 + d12) = 5 + 3 = 8.</li><li>k = 2: d13 = min(8, d12 + d23) = 3 + 2 = 5.</li><li>k = 3: d21 = min(∞, d23 + d31) = 2 + 5 = 7.</li><li>Final: d12 = 3, d13 = 5, d21 = 7, d23 = 2, d31 = 5, d32 = 8.</li></ol><p><b>Johnson reweighting</b> on a→b 2, b→c −3, a→c 1. Bellman-Ford from q gives h(a) = 0, h(b) = 0, h(c) = −3. New weights: w′(a, b) = 2, w′(b, c) = −3 + 0 + 3 = 0, w′(a, c) = 1 + 0 + 3 = 4. All are ≥ 0. Path a→b→c has new weight 2 and original weight 2 − h(a) + h(c) = −1. It is still shorter than a→c (new 4, original 1).</p>`,
 why: `<p><b>Floyd-Warshall:</b> a shortest i→j path using intermediates from 1..k either doesn't use k (so it is d_ij^(k−1)) or uses k exactly once, splitting into an i→k part and a k→j part that each use only 1..k−1.</p><p><b>Johnson:</b> along any path v₀→…→v_k the h terms telescope: w′(p) = w(p) + h(v₀) − h(v_k). Every path between the same two endpoints shifts by the same amount, so the shortest one stays shortest. Non-negativity comes from the triangle inequality h(v) ≤ h(u) + w(u, v).</p>`,
 cost: `<p>Floyd-Warshall: Θ(V³) time, Θ(V²) space (one matrix updated in place). Johnson: one Bellman-Ford O(VE) plus V Dijkstras, O(V² lg V + VE) with a Fibonacci heap or O(VE lg V) with a binary heap. Johnson wins on sparse graphs; Floyd-Warshall is simpler and fine on dense ones. Repeated squaring of min-plus matrix products: Θ(V³ lg V).</p>`,
 stuck: [
  'Putting k in the inner loop. k must be the outermost loop, because all pairs must finish round k − 1 before round k starts.',
  'Adding a constant to all edges instead of using h. That changes which paths are shortest.',
  'Forgetting to convert Johnson\'s answers back: δ(u, v) = δ′(u, v) − h(u) + h(v).',
  'Ignoring negative cycles. Floyd-Warshall shows one as a negative entry on the diagonal (d_ii &lt; 0); Johnson detects it in its Bellman-Ford step.'
 ],
 check: [
  ['Why must k be the outer loop in Floyd-Warshall?', 'Round k uses d_ik and d_kj, which must already be correct for intermediates 1..k−1.'],
  ['How does Floyd-Warshall reveal a negative cycle?', 'Some diagonal entry d_ii becomes negative.'],
  ['Why does Johnson add a new vertex q?', 'So Bellman-Ford can reach every vertex from one source, giving each vertex a finite h(v).'],
  ['Sparse graph with E = Θ(V): Johnson or Floyd-Warshall?', 'Johnson: O(V² lg V) versus Θ(V³).']
 ]
}

});
