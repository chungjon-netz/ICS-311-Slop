// ======================= GROUND-UP EXPLANATIONS: MIDTERMS 1–2 =======================
Object.assign(GROUND, {

t01: {
 problem: `<p>Every program stores data and asks questions about it: "what was the last thing I did?", "who is next in line?", "is this name in my list?". An <b>algorithm</b> is a step-by-step procedure that answers such a question correctly for <i>every</i> possible input. A <b>data structure</b> is the way we lay the data out in memory so the questions we ask most often are cheap.</p>`,
 words: [
  ['Problem / instance', 'A problem says what output each input should produce (e.g. "sort a list"). An instance is one specific input (e.g. the list 3, 1, 2).'],
  ['Correct algorithm', 'One that halts with the right output on every instance, not just on the examples you tried.'],
  ['ADT (abstract data type)', 'A promise about operations: "a stack has PUSH and POP, and POP returns the most recent PUSH". It says nothing about memory.'],
  ['Data structure', 'A concrete layout that keeps an ADT\'s promise, such as an array with a top index or a chain of linked nodes. This is where the costs come from.'],
  ['Stack (LIFO)', 'Last in, first out. Like a pile of plates: you only touch the top.'],
  ['Queue (FIFO)', 'First in, first out. Like a checkout line: join at the tail, leave from the head.'],
  ['Linked list', 'Nodes holding a key and a pointer to the next (and in a doubly linked list, the previous) node. Inserting next to a node you already hold is O(1); finding a key is O(n).'],
  ['Rooted tree', 'Nodes with a parent pointer and child pointers. The left-child, right-sibling form stores any number of children using two pointers per node.']
 ],
 idea: `<p>Pick the structure by the operations you need. If you only ever touch one end, use a stack. If you add at one end and remove at the other, use a queue. If you need to splice items in and out of the middle, use a linked list. Then each operation only touches a constant number of memory cells, so it costs O(1).</p><p>The cost belongs to the <i>structure</i>, not to the ADT. A queue built from an array that shifts every element on DEQUEUE costs O(n) per dequeue. The same queue built with head and tail indices that wrap around costs O(1).</p>`,
 walk: `<p>A circular array queue Q[1..5] with head h and tail t (t is the next free slot). Start empty: h = t = 1.</p><ol><li>ENQUEUE 7, 3, 9: they go to Q[1], Q[2], Q[3]. Now h = 1, t = 4.</li><li>DEQUEUE returns Q[h] = 7 and sets h = 2. Nothing moves in memory.</li><li>ENQUEUE 4, 8: Q[4] = 4, Q[5] = 8, and t wraps from 6 back to 1.</li><li>DEQUEUE twice returns 3 then 9, so h = 4. The queue now holds 4, 8.</li></ol><p>Every step changed one array cell and one index. That is why each operation is O(1).</p>`,
 why: `<p>The stack is correct because PUSH and POP both use the same top index. The last write is always the next read. The queue is correct because items leave from h in the order they were written at t, and the wraparound (index mod n) only reuses slots that have already been dequeued.</p>`,
 cost: `<table><tr><th>Structure</th><th>Cheap</th><th>Expensive</th></tr><tr><td>Stack (array)</td><td>PUSH, POP O(1)</td><td>search O(n)</td></tr><tr><td>Queue (circular array)</td><td>ENQUEUE, DEQUEUE O(1)</td><td>search O(n)</td></tr><tr><td>Doubly linked list</td><td>insert/delete at a known node O(1)</td><td>LIST-SEARCH O(n)</td></tr><tr><td>Unsorted array</td><td>access by index O(1)</td><td>search O(n), insert in middle O(n)</td></tr></table>`,
 stuck: [
  'Mixing up the ADT and the data structure. "Queue" is a promise; "circular array" is how you keep it. Exams ask for the cost of a specific implementation.',
  'Forgetting the empty and full cases. POP on an empty stack is an underflow; a circular queue with h = t could mean empty or full unless you track a count or leave one slot unused.',
  'Deleting from a singly linked list needs the <i>previous</i> node. Doubly linked lists exist so deletion at a known node stays O(1).',
  'Saying "correct" after testing a few inputs. Correct means every instance, including the empty input and inputs with duplicates.'
 ],
 check: [
  ['Why is DEQUEUE O(1) on a circular array but O(n) on a naive array?', 'The circular version only moves the head index. The naive version shifts every remaining element one place left.'],
  ['You need "undo the last action" repeatedly. Which ADT?', 'A stack: the most recent action is the first one undone (LIFO).'],
  ['Given a pointer to node x in a doubly linked list, what does LIST-DELETE(x) cost, and why?', 'O(1). Set x.prev.next = x.next and x.next.prev = x.prev. No searching is needed because you already hold x.'],
  ['How does the left-child, right-sibling representation store a node with 5 children?', 'The node points to its first child. Each child points to the next sibling, forming a linked list of 5 children.']
 ]
},

t03: {
 problem: `<p>We want to compare algorithms without running them on a particular computer. Running time depends on the machine, the language and the input size n. Asymptotic notation throws away the machine-dependent parts (constant factors and small terms) and keeps the part that decides who wins as n gets large.</p>`,
 words: [
  ['f(n) = O(g(n))', 'Upper bound: there are constants c &gt; 0 and n₀ with f(n) ≤ c·g(n) for all n ≥ n₀. "f grows no faster than g."'],
  ['f(n) = Ω(g(n))', 'Lower bound: f(n) ≥ c·g(n) for all n ≥ n₀. "f grows at least as fast as g."'],
  ['f(n) = Θ(g(n))', 'Both: c₁·g(n) ≤ f(n) ≤ c₂·g(n) for large n. "f and g grow at the same rate."'],
  ['o and ω', 'Strict versions: f = o(g) means f/g → 0 (f is eventually negligible next to g); f = ω(g) means f/g → ∞.'],
  ['n₀', 'The point after which the inequality must hold. Small inputs are allowed to misbehave.'],
  ['Polylogarithmic', 'A power of a log, such as lg² n. Every polylog grows slower than every polynomial n^ε with ε &gt; 0.']
 ],
 idea: `<p>Only the fastest-growing term matters, and its constant does not. 3n² + 10n + 5 behaves like n² once n is large, because 10n + 5 becomes a tiny fraction of 3n². Θ says "same growth rate", O says "no faster than", and Ω says "no slower than".</p><p>A quick test is the limit of f(n)/g(n) as n → ∞. If it is a positive constant, f = Θ(g). If it is 0, f = o(g), which also means f = O(g). If it is ∞, f = ω(g), which also means f = Ω(g).</p>`,
 walk: `<p>Prove 3n² + 10n = Θ(n²) by finding the constants.</p><ol><li><b>Lower bound.</b> 3n² + 10n ≥ 3n² for every n ≥ 1. So c₁ = 3, n₀ = 1.</li><li><b>Upper bound.</b> For n ≥ 1, 10n ≤ 10n². So 3n² + 10n ≤ 13n². So c₂ = 13, n₀ = 1.</li><li>Both hold for n ≥ 1, so 3n² ≤ 3n² + 10n ≤ 13n², which is Θ(n²).</li></ol><p>Now show n² ≠ O(n). Suppose n² ≤ c·n for all n ≥ n₀. Dividing by n gives n ≤ c, which fails as soon as n &gt; c. No constant works.</p>`,
 why: `<p>Constants are dropped because they depend on the machine. A computer twice as fast halves every constant but does not change n² into n. Lower-order terms are dropped because their share of the total shrinks to zero: (10n)/(3n²) = 10/(3n) → 0.</p>`,
 cost: `<p>The growth ladder, slowest first: 1 &lt; lg lg n &lt; lg n &lt; lg² n &lt; √n &lt; n &lt; n lg n &lt; n² &lt; n³ &lt; 2ⁿ &lt; 3ⁿ &lt; n! &lt; nⁿ. Useful facts: log bases don't matter (log_a n = log_b n / log_b a, a constant factor), but exponent bases do (3ⁿ/2ⁿ = 1.5ⁿ → ∞). lg(n!) = Θ(n lg n).</p>`,
 stuck: [
  'Treating O as "exactly". n = O(n²) is true. Use Θ when you mean the tight rate.',
  'Thinking 2ⁿ⁺¹ and 2²ⁿ are alike. 2ⁿ⁺¹ = 2·2ⁿ = Θ(2ⁿ), but 2²ⁿ = 4ⁿ, which is not O(2ⁿ).',
  'Picking constants that depend on n. c and n₀ must be fixed numbers; "c = n" is not allowed.',
  'Forgetting that a polynomial beats any polylog: lg¹⁰⁰ n = o(n^0.01), even though the left side looks bigger for every n you could write down.'
 ],
 check: [
  ['Is 5n³ + n² = O(n⁴)? Is it Θ(n⁴)?', 'O(n⁴): yes, since an upper bound may be loose. Θ(n⁴): no, because 5n³/n⁴ → 0, so it is o(n⁴).'],
  ['Rank lg n, √n, n/lg n.', 'lg n &lt; √n &lt; n/lg n. Any polynomial beats a log, and n/lg n = n^(1−o(1)) is bigger than n^(1/2).'],
  ['Why does log₂ n = Θ(log₁₀ n)?', 'log₂ n = log₁₀ n / log₁₀ 2 ≈ 3.32·log₁₀ n. They differ by a constant factor.'],
  ['Give c and n₀ showing 2n + 7 = O(n).', 'c = 3, n₀ = 7: for n ≥ 7, 2n + 7 ≤ 2n + n = 3n.']
 ]
},

t02: {
 problem: `<p>Two questions about every algorithm: does it always give the right answer, and how many steps does it take? For loops, the correctness tool is the <b>loop invariant</b>. For cost, we count how many times each line runs.</p>`,
 words: [
  ['Loop invariant', 'A statement about the variables that is true every time the loop test is about to run.'],
  ['Initialization', 'Show the invariant is true before the first iteration.'],
  ['Maintenance', 'Show that if it is true before an iteration, it is still true before the next one.'],
  ['Termination', 'When the loop stops, the invariant plus the reason it stopped gives the result you want.'],
  ['Worst / best case', 'The largest / smallest running time over all inputs of size n.'],
  ['t_j', 'How many times the inner loop test runs on iteration j of the outer loop. It depends on the input.']
 ],
 idea: `<p>A loop invariant works like induction. You prove a base case (initialization), then a step (maintenance), and at the end you read off the answer (termination). For insertion sort, the invariant is "A[1..j−1] holds the original first j−1 elements, in sorted order". When the loop ends, j = n + 1, so the whole array is sorted.</p><p>For cost, write T(n) = Σ (cost of line) × (times it runs). Then plug in the best and worst inputs.</p>`,
 walk: `<p>Insertion sort on A = [5, 2, 4, 6, 1, 3]. Each step inserts A[j] (the key) into the sorted prefix to its left.</p><ol><li>j = 2, key 2: shift 5 right, place 2. [2, 5 | 4, 6, 1, 3]</li><li>j = 3, key 4: shift 5, place 4. [2, 4, 5 | 6, 1, 3]</li><li>j = 4, key 6: nothing shifts. [2, 4, 5, 6 | 1, 3]</li><li>j = 5, key 1: shift 6, 5, 4, 2, place 1. [1, 2, 4, 5, 6 | 3]</li><li>j = 6, key 3: shift 6, 5, 4, place 3. [1, 2, 3, 4, 5, 6]</li></ol><p>Before every step, the part left of the bar is sorted. That is the invariant you can watch hold.</p>`,
 why: `<p><b>Initialization:</b> before j = 2, A[1..1] is a single element, which is sorted. <b>Maintenance:</b> the inner loop moves every element larger than key one slot right and drops key into the gap, so A[1..j] is sorted. <b>Termination:</b> the loop stops at j = n + 1, so A[1..n] is sorted.</p>`,
 cost: `<p>The inner test runs t_j times for each j. Best case (already sorted): t_j = 1, so T(n) = an + b = Θ(n). Worst case (reverse sorted): t_j = j, so Σ_{j=2}^{n} j = n(n+1)/2 − 1, giving T(n) = Θ(n²). The average case is also Θ(n²), because on average key moves halfway.</p>`,
 stuck: [
  'Writing an invariant that is true but useless, like "j ≤ n + 1". Ask: at termination, does this give me the answer?',
  'Skipping termination. It is the step that connects the invariant to the goal.',
  'Off-by-one in counts: a <code>while</code> or <code>for</code> test runs one more time than its body (the last test is the one that fails).',
  'Reporting the best case as the running time. Unless asked otherwise, give the worst case.'
 ],
 check: [
  ['State a loop invariant for linear search for x in A[1..n].', 'Before iteration i, x does not appear in A[1..i−1]. At termination, either A[i] = x or i = n + 1 and x is nowhere in A.'],
  ['Which input makes insertion sort fastest, and what does it cost?', 'An already sorted array: each key is compared once, Θ(n).'],
  ['Why is Σ_{j=2}^{n} j = Θ(n²)?', 'It equals n(n+1)/2 − 1, whose leading term is n²/2.'],
  ['What is the difference between maintenance and termination?', 'Maintenance shows the invariant survives one iteration. Termination uses the invariant plus the exit condition to prove the final result.']
 ]
},

t07: {
 problem: `<p>Some problems are easier to solve on smaller pieces. <b>Divide and conquer</b> splits the input, solves each piece recursively, and combines the answers. To find the running time we write a <b>recurrence</b>, an equation that defines T(n) in terms of T on smaller inputs, and then solve it.</p>`,
 words: [
  ['Divide / conquer / combine', 'Split into a subproblems of size n/b, solve them recursively, then merge the results.'],
  ['Recurrence', 'An equation like T(n) = 2T(n/2) + Θ(n). The first part is the recursive work; the last part is the divide-and-combine cost f(n).'],
  ['Recursion tree', 'A picture with one node per recursive call, labelled with that call\'s own work. Add up each level, then add the levels.'],
  ['Substitution method', 'Guess the answer, then prove it by induction.'],
  ['Master theorem', 'A shortcut for T(n) = aT(n/b) + f(n): compare f(n) with n^(log_b a).'],
  ['Watershed function', 'n^(log_b a). It counts the leaves of the recursion tree.']
 ],
 idea: `<p>Merge sort splits the array in half, sorts each half, then merges two sorted lists by repeatedly taking the smaller front item. Merging costs Θ(n). So T(n) = 2T(n/2) + Θ(n).</p><p>To solve it, picture the recursion tree. Level 0 does cn work. Level 1 has two calls of size n/2, each doing cn/2, so again cn. Every level does cn, and there are lg n + 1 levels. Total: cn(lg n + 1) = Θ(n lg n).</p>`,
 walk: `<p>Merge sort on [5, 2, 4, 7, 1, 3, 2, 6]:</p><ol><li>Split down to single items: [5] [2] [4] [7] [1] [3] [2] [6].</li><li>Merge pairs: [2, 5] [4, 7] [1, 3] [2, 6].</li><li>Merge again: [2, 4, 5, 7] [1, 2, 3, 6].</li><li>Final merge: compare fronts 2 vs 1 → 1; 2 vs 2 → 2; 4 vs 2 → 2; 4 vs 3 → 3; 4 vs 6 → 4; 5 → 5; 7 vs 6 → 6; then 7. Result [1, 2, 2, 3, 4, 5, 6, 7].</li></ol><p>Master theorem on three recurrences:</p><ul class="clean"><li>T(n) = 2T(n/2) + n: n^(log₂2) = n equals f(n). Case 2 gives Θ(n lg n).</li><li>T(n) = 8T(n/2) + n²: n^(log₂8) = n³ beats n². Case 1 gives Θ(n³).</li><li>T(n) = 2T(n/2) + n²: n beats nothing; f = n² dominates n polynomially and 2(n/2)² = n²/2 ≤ ½·n² (regularity). Case 3 gives Θ(n²).</li></ul>`,
 why: `<p>The Master theorem is the recursion tree in summary. The root does f(n) work, and the leaves number n^(log_b a). If the leaves dominate (case 1), the answer is the leaf count. If every level costs about the same (case 2), multiply by the lg n levels. If the root dominates (case 3), the answer is f(n). The regularity condition a·f(n/b) ≤ c·f(n) for some c &lt; 1 makes sure the level sums really shrink going down.</p>`,
 cost: `<p>Merge sort: Θ(n lg n) in every case, with Θ(n) extra space for merging. Binary search: T(n) = T(n/2) + Θ(1) = Θ(lg n). Strassen: T(n) = 7T(n/2) + Θ(n²) = Θ(n^(lg 7)) ≈ Θ(n^2.81).</p>`,
 stuck: [
  'Comparing f(n) with n instead of with n^(log_b a). Always compute log_b a first.',
  'Using the Master theorem when f(n) is not polynomially bigger or smaller, like 2T(n/2) + n/lg n. Use a recursion tree instead.',
  'Forgetting the regularity check in case 3.',
  'In substitution, proving T(n) ≤ cn + 1 when you needed T(n) ≤ cn. The inductive step must give back exactly the hypothesis. Subtract a lower-order term from the guess if needed.'
 ],
 check: [
  ['Solve T(n) = 4T(n/2) + n.', 'n^(log₂4) = n² dominates n. Case 1: Θ(n²).'],
  ['Solve T(n) = T(n/2) + 1.', 'n^(log₂1) = n⁰ = 1 equals f(n). Case 2: Θ(lg n).'],
  ['How many levels does the merge sort recursion tree have, and what does each cost?', 'lg n + 1 levels, each costing cn.'],
  ['Why does merging two sorted lists of total length n cost Θ(n)?', 'Each comparison outputs one element, so there are at most n − 1 comparisons and n copies.']
 ]
},

t09: {
 problem: `<p>We often need "give me the largest (or smallest) item, then remove it" again and again while new items arrive. Sorting each time is too slow. A <b>heap</b> keeps just enough order to answer this in O(lg n).</p>`,
 words: [
  ['Max-heap property', 'Every node\'s key is ≥ its children\'s keys. So the maximum is at the root.'],
  ['Nearly complete binary tree', 'Every level is full except possibly the last, which fills left to right. This lets us store the tree in an array with no pointers.'],
  ['Array indexing', 'For node i: PARENT = ⌊i/2⌋, LEFT = 2i, RIGHT = 2i + 1.'],
  ['MAX-HEAPIFY(A, i)', 'Assumes both subtrees of i are heaps. Swaps A[i] down with its larger child until the property holds. O(lg n).'],
  ['BUILD-MAX-HEAP', 'Calls MAX-HEAPIFY on i = ⌊n/2⌋ down to 1. Total O(n).'],
  ['Priority queue', 'An ADT with INSERT, MAXIMUM, EXTRACT-MAX and INCREASE-KEY. A heap implements each in O(lg n) or better.']
 ],
 idea: `<p>A heap is not sorted. It only guarantees each parent beats its children. That weak rule is cheap to repair. If one node is too small, sink it down one path (MAX-HEAPIFY). If one node is too big, float it up one path (INCREASE-KEY or INSERT). Either path has length at most the height, which is ⌊lg n⌋.</p>`,
 walk: `<p>A = [16, 4, 10, 14, 7, 9, 3, 2, 8, 1]. Node 2 (key 4) violates the property; MAX-HEAPIFY(A, 2):</p><ol><li>Children of 2 are A[4] = 14 and A[5] = 7. The largest is 14. Swap: A = [16, 14, 10, 4, 7, 9, 3, 2, 8, 1].</li><li>Now at node 4 (key 4). Children A[8] = 2 and A[9] = 8. Swap with 8: A = [16, 14, 10, 8, 7, 9, 3, 2, 4, 1].</li><li>Node 9 is a leaf. Stop. The array is a max-heap.</li></ol><p>EXTRACT-MAX now returns 16, moves the last item (1) to the root, shrinks the heap to 9 items and calls MAX-HEAPIFY(A, 1).</p>`,
 why: `<p>MAX-HEAPIFY is correct because after the swap, the larger child is now the parent, so it beats both children. Only the subtree we swapped into might be broken, and we fix it the same way. BUILD-MAX-HEAP works bottom-up: by the time we heapify node i, both of its subtrees have already been made heaps.</p>`,
 cost: `<p>MAX-HEAPIFY: O(h) = O(lg n). BUILD-MAX-HEAP: there are at most ⌈n/2^(h+1)⌉ nodes at height h, each costing O(h), so the total is O(n · Σ h/2^h) = O(n), because Σ h/2^h = 2. Heapsort: build O(n), then n − 1 extractions of O(lg n) each, Θ(n lg n) total, in place.</p>`,
 stuck: [
  'Thinking a heap is sorted. [10, 9, 3, 8, 7] is a max-heap but not sorted.',
  'Calling BUILD-MAX-HEAP O(n lg n). That bound is true but loose; the tight bound is O(n), because most nodes are near the bottom.',
  'Starting BUILD-MAX-HEAP at i = n. Nodes ⌊n/2⌋ + 1 to n are leaves and are already heaps.',
  'Swapping with the first child instead of the larger child. Swapping with the smaller one leaves the new parent smaller than its other child.'
 ],
 check: [
  ['In an array heap, where are the children of node 5?', 'Nodes 10 and 11.'],
  ['Why is MAX-HEAPIFY O(lg n)?', 'It moves down one level per swap, and a nearly complete tree with n nodes has height ⌊lg n⌋.'],
  ['Where can the minimum of a max-heap be?', 'Only at a leaf, which is one of positions ⌊n/2⌋ + 1 to n.'],
  ['Why is heapsort Θ(n lg n) even though BUILD-MAX-HEAP is O(n)?', 'The n − 1 EXTRACT-MAX calls each cost O(lg n), and that phase dominates.']
 ]
},

t08: {
 problem: `<p>We want a dictionary that also understands order: find a key, but also find the minimum, the maximum, and the next key after x. A sorted array searches fast but inserts slowly. A linked list inserts fast but searches slowly. A <b>binary search tree</b> does all of these in time proportional to its height.</p>`,
 words: [
  ['BST property', 'For every node x: keys in x\'s left subtree are ≤ x.key, keys in its right subtree are ≥ x.key.'],
  ['Height h', 'The number of edges on the longest root-to-leaf path. Every BST operation costs O(h).'],
  ['Inorder traversal', 'Visit left subtree, then the node, then the right subtree. On a BST this prints the keys in sorted order.'],
  ['Successor', 'The node with the smallest key greater than x.key.'],
  ['TRANSPLANT(T, u, v)', 'Replaces the subtree rooted at u with the subtree rooted at v by fixing the parent\'s pointer and v.parent.']
 ],
 idea: `<p>Searching is binary search on a tree. At each node, the key tells you which side the target must be on, so you discard the other side. Insert searches for the key, falls off the tree at a NIL, and puts the new node there.</p><p>Successor has two cases. If x has a right subtree, the successor is the leftmost node in it. If not, climb up until you move up from a left child; that parent is the successor.</p>`,
 walk: `<p>Insert 50, 30, 70, 20, 40, 60, 80 in that order. 50 is the root; 30 and 70 are its children; 20 and 40 sit under 30; 60 and 80 sit under 70.</p><ol><li><b>Search 60:</b> 60 &gt; 50, go right; 60 &lt; 70, go left; found. Three nodes checked.</li><li><b>Successor of 40:</b> 40 has no right child. Climb: 40 is the right child of 30, keep going; 30 is the left child of 50, stop. Successor = 50.</li><li><b>Delete 50</b> (two children): its successor is the leftmost node of the right subtree, 60. Because 60 is leftmost, it has no left child. Splice 60 out (its right child, here NIL, takes its place) and put 60 where 50 was. Inorder is still 20, 30, 40, 60, 70, 80.</li></ol><p>Now insert 1, 2, 3, 4, 5 into an empty tree. Each new key is larger, so it goes right every time. The tree is a chain of height 4, and search costs Θ(n).</p>`,
 why: `<p>The BST property means each comparison rules out a whole subtree, so a search can never skip the target. For delete, the successor y of a two-child node z is the next key in sorted order, so putting y in z's place keeps everything on the left smaller and everything on the right larger. y has no left child (otherwise that child would be a smaller key still greater than z), so removing y from its old spot is the easy one-child case.</p>`,
 cost: `<p>SEARCH, MIN, MAX, SUCCESSOR, PREDECESSOR, INSERT and DELETE all cost O(h). A balanced tree has h = Θ(lg n). A tree built from sorted input has h = n − 1. A randomly built BST has expected height O(lg n). Inorder traversal is Θ(n).</p>`,
 stuck: [
  'Saying BST operations are O(lg n). They are O(h). Only balanced trees (Topic 11) guarantee O(lg n).',
  'Successor without a right subtree: you climb until you arrive from a <i>left</i> child, not to the first parent.',
  'Deleting a two-child node by replacing it with its left child. That breaks the property when the left child has its own right subtree.',
  'Forgetting to update parent pointers in TRANSPLANT.'
 ],
 check: [
  ['Where is the minimum of a BST?', 'Follow left pointers from the root until there is no left child.'],
  ['Why does the successor of a two-child node have no left child?', 'The successor is the leftmost node of the right subtree; if it had a left child, that child would be smaller and still in the right subtree.'],
  ['What insertion order produces the worst BST?', 'Sorted (or reverse sorted) order. It produces a chain of height n − 1.'],
  ['What does inorder traversal of a BST print?', 'The keys in sorted order, in Θ(n) time.']
 ]
},

t11: {
 problem: `<p>A plain BST can become a chain, and then every operation is Θ(n). We want trees that stay short no matter what order keys arrive in. 2-3-4 trees and red-black trees both guarantee height O(lg n), so every operation is O(lg n) in the worst case.</p>`,
 words: [
  ['2-node, 3-node, 4-node', 'A node with 1, 2 or 3 keys and 2, 3 or 4 children.'],
  ['Perfect balance', 'In a 2-3-4 tree, every leaf is at the same depth.'],
  ['Split', 'A full 4-node [a b c] sends its middle key b up to the parent and becomes two 2-nodes [a] and [c].'],
  ['Red-black tree', 'A BST where each node is red or black. 1. Every node is red or black. 2. The root is black. 3. Every leaf (NIL) is black. 4. A red node has black children. 5. Every path from a node down to a NIL has the same number of black nodes.'],
  ['Black-height bh(x)', 'The number of black nodes on any path from x down to a leaf, not counting x.'],
  ['Rotation', 'A local O(1) pointer change that moves one node up and one down while keeping the BST order.']
 ],
 idea: `<p>A 2-3-4 tree never grows downward. New keys go into existing leaves. When a node is full, it splits and pushes its middle key up. The tree only gets taller when the root splits, and then every leaf moves down one level together, so all leaves stay at the same depth.</p><p>A red-black tree is the same tree written in binary. Each 2-3-4 node becomes one black node with 0, 1 or 2 red children. "No red node has a red child" means no 2-3-4 node holds more than 3 keys. "Same number of black nodes on every path" means all 2-3-4 leaves are at the same depth.</p>`,
 walk: `<p>Insert 10, 20, 30, 40, 50, 60 into an empty 2-3-4 tree, splitting full nodes on the way down.</p><ol><li>10, 20, 30 fill one node: [10 20 30].</li><li>Insert 40: the root is full, so split it first. 20 becomes the new root with children [10] and [30]. 40 joins [30], giving [30 40].</li><li>Insert 50: it goes into [30 40], giving [30 40 50].</li><li>Insert 60: on the way down, [30 40 50] is full. Split it: 40 moves up, so the root is [20 40] with children [10], [30], [50]. 60 joins [50], giving [50 60].</li></ol><p>As a red-black tree: the root [20 40] becomes black 20 with a red right child 40 (or black 40 with a red left child 20). [50 60] becomes black 50 with red child 60. Every path has the same number of black nodes.</p>`,
 why: `<p>The height bound comes from black-height. A subtree rooted at x has at least 2^(bh(x)) − 1 internal nodes (prove by induction). Since red nodes can't have red children, at least half the nodes on any root-to-leaf path are black, so bh(root) ≥ h/2. Then n ≥ 2^(h/2) − 1, which gives h ≤ 2 lg(n + 1).</p>`,
 cost: `<p>Search O(lg n), because the height is O(lg n). Insert and delete O(lg n): a walk down, then a fix-up that walks back up recolouring, with at most 2 rotations for insert and at most 3 for delete. A 2-3-4 tree with n keys has height between log₄ n and log₂ n.</p>`,
 stuck: [
  'Counting black-height by counting every black node in the tree. It is counted along a single path to a leaf.',
  'Thinking red-black trees are perfectly balanced. Their longest path can be twice the shortest; the 2-3-4 tree they encode is the perfectly balanced one.',
  'Letting the 2-3-4 tree grow at the bottom. New levels are only ever created by splitting the root.',
  'Mixing up recolouring and rotation in RB-INSERT-FIXUP: a red uncle means recolour and move up; a black uncle means rotate (once or twice) and stop.'
 ],
 check: [
  ['Why can\'t a red-black tree have two reds in a row?', 'That would correspond to a 2-3-4 node with more than 3 keys. It is also what forces at least half of every path to be black.'],
  ['What is the maximum height of a red-black tree with n internal nodes?', '2 lg(n + 1).'],
  ['When does a 2-3-4 tree get taller?', 'Only when the root splits. Then every leaf moves down one level at once.'],
  ['Does a rotation change the inorder sequence?', 'No. It only rearranges pointers locally; the BST order is unchanged.']
 ]
},

t05a: {
 problem: `<p>Some algorithms behave very differently on different inputs. Instead of only asking about the worst input, we can ask what happens <i>on average</i> when inputs (or the algorithm's own coin flips) are random. That needs the <b>expected value</b> of the running time.</p>`,
 words: [
  ['Random variable X', 'A number that depends on a random outcome, such as the total of two dice.'],
  ['Expected value E[X]', 'The probability-weighted average: Σ x · Pr[X = x].'],
  ['Indicator variable I{A}', 'Equals 1 if event A happens and 0 if not. Its expectation is Pr[A].'],
  ['Linearity of expectation', 'E[X + Y] = E[X] + E[Y], always, even when X and Y depend on each other.'],
  ['Uniform random permutation', 'Each of the n! orderings is equally likely.'],
  ['Harmonic number H_n', '1 + 1/2 + … + 1/n = ln n + O(1).']
 ],
 idea: `<p>Counting complicated things directly is hard. The trick is to break the count into a sum of yes/no questions. Give each question an indicator variable, find the probability that the answer is yes, and add the probabilities. Linearity of expectation says the expected total is the sum of the expected parts, with no independence required.</p>`,
 walk: `<p><b>Hiring problem.</b> Candidates arrive in random order. You hire each one who is better than everyone seen so far. How many hires do you expect?</p><ol><li>Let Xᵢ = I{candidate i is hired}. Total hires X = X₁ + … + Xₙ.</li><li>Candidate i is hired exactly when they are the best of the first i. In a random order, each of the first i is equally likely to be the best, so Pr = 1/i.</li><li>E[X] = Σ 1/i = H_n ≈ ln n.</li></ol><p>Check on n = 3 by brute force (3 = best). The six orders and their hires: 123 → 3, 132 → 2, 213 → 2, 231 → 2, 312 → 1, 321 → 1. Total 11 hires over 6 orders, average 11/6. And H₃ = 1 + 1/2 + 1/3 = 11/6.</p>`,
 why: `<p>Linearity works because expectation is a weighted sum, and sums can be rearranged: E[X + Y] = Σ (x + y)·Pr = Σ x·Pr + Σ y·Pr. Nothing in that step needs independence. Independence matters for products, like E[XY] = E[X]E[Y], not for sums.</p>`,
 cost: `<p>Hiring: expected hiring cost Θ(c_h ln n), versus Θ(c_h n) in the worst case (candidates arriving in increasing order). Rolling n fair s-sided dice: expected total n(s + 1)/2. Searching a random permutation for a present key: expected (n + 1)/2 positions examined.</p>`,
 stuck: [
  'Believing linearity needs independence. It never does.',
  'Confusing average case with expected case. Average-case analysis assumes a distribution on inputs; a randomized algorithm makes its own random choices, so its expectation holds for every input.',
  'Defining indicators that overlap or miss outcomes. Make sure the sum of indicators really equals the quantity you are counting.',
  'Computing E[X] as "the most likely value". Expectation is a weighted average and may not be a possible value at all (e.g. 3.5 for one die).'
 ],
 check: [
  ['What is E[I{A}]?', 'Pr[A]: the indicator is 1 with probability Pr[A] and 0 otherwise.'],
  ['Expected number of heads in 10 fair coin flips?', '5: ten indicators, each with expectation 1/2.'],
  ['Why is Pr[candidate i is hired] = 1/i?', 'Among the first i candidates, each is equally likely to be the best, and i is hired exactly when it is.'],
  ['Does linearity hold for E[X₁ + X₂] when X₂ = X₁?', 'Yes. E[2X₁] = 2E[X₁]. Linearity holds with any dependence.']
 ]
},

t05b: {
 problem: `<p>Quicksort is fast in practice but can be Θ(n²) on an unlucky input, such as already sorted data with the last element as pivot. If the algorithm picks the pivot <b>at random</b>, no single input is always bad, and the expected running time is Θ(n lg n) for every input. The same partitioning idea finds the k-th smallest element in expected Θ(n).</p>`,
 words: [
  ['Pivot', 'The element PARTITION compares everything against.'],
  ['PARTITION(A, p, r)', 'Rearranges A[p..r] so items ≤ pivot come first, then the pivot, then items &gt; pivot. Returns the pivot\'s final index q. Θ(n).'],
  ['RANDOMIZED-PARTITION', 'Swaps a uniformly random element into position r, then calls PARTITION.'],
  ['Rank', 'The position an element would have in sorted order. The pivot at index q has rank k = q − p + 1 within A[p..r].'],
  ['RANDOMIZED-SELECT', 'Partition once, then recurse only into the side that contains the wanted rank.']
 ],
 idea: `<p>Quicksort does its work <i>before</i> recursing: after PARTITION, the pivot is in its final place, and the two sides can be sorted separately with nothing to merge. A good pivot splits the array roughly in half. A random pivot is "good enough" (somewhere in the middle half) half the time, which is enough for Θ(n lg n) on average.</p><p>Selection is quicksort with one side thrown away. After partitioning, you know the pivot's rank k. If you want rank i = k, you're done; if i &lt; k, look left; otherwise look right for rank i − k.</p>`,
 walk: `<p>PARTITION on A = [2, 8, 7, 1, 3, 5, 6, 4] with pivot 4 (the last element):</p><ol><li>Scan left to right, keeping items ≤ 4 at the front. 2 stays. 8 and 7 are big. 1 swaps forward: [2, 1, 7, 8, 3, 5, 6, 4]. 3 swaps forward: [2, 1, 3, 8, 7, 5, 6, 4]. 5 and 6 are big.</li><li>Swap the pivot just after the small group: [2, 1, 3, 4, 7, 5, 6, 8]. Return q = 4.</li></ol><p>SELECT the 6th smallest: the pivot has rank 4, and 6 &gt; 4, so recurse right on [7, 5, 6, 8] looking for rank 6 − 4 = 2. The answer is 6, and the left side was never touched.</p>`,
 why: `<p>For quicksort, count comparisons. Let z₁ &lt; … &lt; zₙ be the sorted values. zᵢ and zⱼ are compared only if one of them is the first pivot chosen from {zᵢ, …, zⱼ}. Any other pivot from that range separates them forever. So Pr[compared] = 2/(j − i + 1). Summing over all pairs gives about 2n ln n = O(n lg n).</p><p>For select, a random pivot leaves at most 3n/4 elements on the wanted side at least half the time. The sizes shrink geometrically, so the expected work is O(n + 3n/4 + (3/4)²n + …) = O(n).</p>`,
 cost: `<p>Randomized quicksort: expected Θ(n lg n) for every input, worst case Θ(n²) (very unlikely), in place. RANDOMIZED-SELECT: expected Θ(n), worst case Θ(n²). Deterministic SELECT (median of medians, Topic 10A) is worst-case Θ(n).</p>`,
 stuck: [
  'Saying randomized quicksort\'s worst case is O(n lg n). The <i>expected</i> time is; the worst case is still Θ(n²).',
  'Thinking the expectation is over inputs. It is over the algorithm\'s random pivot choices, and it holds for every input, even an adversarial one.',
  'Recursing on both sides in SELECT. That is just quicksort and costs Θ(n lg n).',
  'Forgetting to adjust the rank when recursing right: you want rank i − k in the right part, not i.'
 ],
 check: [
  ['Why does a random pivot help when the input is already sorted?', 'The pivot no longer depends on input order, so a sorted array is no more likely than any other to give bad splits.'],
  ['After PARTITION returns q, which element is guaranteed in its final sorted position?', 'The pivot A[q].'],
  ['You want rank 3 and the pivot has rank 5. Where do you recurse?', 'The left side A[p..q − 1], still looking for rank 3.'],
  ['Pr[z₁ and zₙ are ever compared]?', '2/n: only if the first pivot chosen from the whole array is z₁ or zₙ.']
 ]
},

t06: {
 problem: `<p>We want INSERT, SEARCH and DELETE on a set of keys in O(1) time on average. Using the key as an array index works only if keys are small integers. A <b>hash table</b> uses a hash function to turn any key into a slot number in a table of size m, and deals with the times two keys land in the same slot.</p>`,
 words: [
  ['Hash function h', 'Maps a key to a slot 0..m − 1, e.g. h(k) = k mod m.'],
  ['Collision', 'Two different keys hash to the same slot.'],
  ['Chaining', 'Each slot holds a linked list of all keys that hash there.'],
  ['Open addressing', 'All keys live in the array itself. On a collision, follow a probe sequence h(k, 0), h(k, 1), … until a free slot appears.'],
  ['Linear probing', 'h(k, i) = (h′(k) + i) mod m: try the next slot, then the next.'],
  ['Load factor α', 'n/m, the average number of keys per slot.'],
  ['Tombstone (DELETED)', 'A marker left in an open-addressing slot after a delete, so later searches keep probing past it.']
 ],
 idea: `<p>If the hash function spreads keys evenly, each slot gets about α keys, so a search only looks at about α + 1 items. Keep α bounded (by growing the table when it fills) and every operation is O(1) on average.</p><p>In open addressing, a search stops at an empty slot because the key would have been placed there. That is why a delete can't just empty its slot: a key that was placed <i>after</i> it in the probe sequence would become unreachable.</p>`,
 walk: `<p>m = 7, h(k) = k mod 7. Insert 10, 17, 24: all three hash to slot 3.</p><ol><li><b>Chaining:</b> slot 3 holds the list 24 → 17 → 10 (insert at the head). Search 10 walks three nodes.</li><li><b>Linear probing:</b> 10 goes in slot 3. 17 finds 3 full and goes to 4. 24 finds 3 and 4 full and goes to 5.</li><li>Delete 17 by writing NIL in slot 4. Now search 24 probes 3 (10, not it), then 4 (empty), and stops, wrongly reporting "not found".</li><li>Delete 17 by writing DELETED in slot 4 instead. Search 24 probes 3, skips the tombstone at 4, and finds 24 at 5.</li></ol>`,
 why: `<p>Chaining: if each key is equally likely to hash to any slot, a list has expected length α, so an unsuccessful search costs Θ(1 + α). Open addressing with uniform hashing: each probe hits an occupied slot with probability at most α, so the expected number of probes in an unsuccessful search is at most 1 + α + α² + … = 1/(1 − α).</p>`,
 cost: `<p>Chaining: insert O(1); search and delete Θ(1 + α) expected (delete is O(1) given the node in a doubly linked list). Open addressing (uniform hashing): unsuccessful search ≤ 1/(1 − α), successful search ≤ (1/α) ln(1/(1 − α)). At α = 0.5 that is at most 2 and about 1.39 probes. Worst case for any scheme: Θ(n) when every key collides. With tombstones, searches pass over deleted slots too, so their cost depends on how full the table has ever been, up to Θ(m).</p>`,
 stuck: [
  'Saying hash tables are O(1). They are O(1) <i>expected</i>, assuming a good hash function and bounded α. The worst case is Θ(n).',
  'Writing NIL on delete in open addressing. It breaks the probe chain for later keys.',
  'Letting INSERT reuse a tombstone without first checking whether the key already exists further along the probe sequence. That can store duplicates.',
  'Linear probing causes primary clustering: long runs of full slots get longer, because any key that lands in a run extends it.'
 ],
 check: [
  ['With chaining, n = 1000 and m = 250. What is the expected search cost?', 'α = 4, so Θ(1 + 4) list nodes on average.'],
  ['Why can\'t open addressing have α &gt; 1?', 'Every key needs its own slot in the array, so n ≤ m.'],
  ['What goes wrong if delete writes NIL in an open-addressing table?', 'Searches for keys placed later in the same probe sequence stop at the NIL and report "not found".'],
  ['Expected probes for an unsuccessful search at α = 0.9 (uniform hashing)?', 'At most 1/(1 − 0.9) = 10.']
 ]
}

});
