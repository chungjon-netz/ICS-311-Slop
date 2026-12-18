# Changelog

Release notes for the ICS 311 Algorithms Study Hub. Entries are grouped by version and describe user-facing changes.

---

## v1.9.2 — Handwritten Final Crib Sheet (2026-12-17)

- **New final crib sheet PDF.** The 2-page Final Exam PDF is redone as a handwritten notebook, modelled on the pencil notebook from the PHYS 152 study site. It uses the Margin Pencil lettering in black on 5 mm graph paper, US Letter portrait, three columns per page.
- **Much more on the same two pages.** It now includes the running-time table, the master theorem cases, key pseudocode (PARTITION, LCS, Huffman, BFS, DFS, Kruskal, Prim/Dijkstra, Bellman-Ford, Floyd-Warshall), and worked traces (insertion sort, counting/radix, hashing with tombstones, BST successor, SCC, Johnson reweighting, Edmonds-Karp with its min cut, vertex cover).
- **15 process sketches.** Recursion tree; BUILD-MAX-HEAP; PARTITION; BST delete; rotation; 2-3-4 split with its red-black form; activity selection; Huffman tree; DFS edge types; Union-Find with path compression; Kruskal/Prim; Dijkstra's shortest-path tree; residual graph with a back edge; doubled-MST TSP tour; P-FIB work/span.
- **Fit-checked.** It's laid out at the largest size that fits exactly two pages (currently 6.8 pt, never below 6.5 pt). The build rejects any overflow, clipped table, sketch wider than its column, or leftover markup.

## v1.9.1 — Smoother Scrolling (2026-12-17)

Fixes the lag and leftover streaks introduced with the animations. Measured in Chrome traces of the same scripted scroll across five pages, compared with v1.9: paint work is down about 60%, raster tasks about 75% and layer rebuilds almost 90%. The home page and topic pages no longer have GPU stalls of 100 ms or more.

- **No more streaks on the tab bar.** Pages and tabs no longer slide in as one giant layer, and the sticky tab bar no longer blurs the page behind it. Together these caused the remnants and much of the scrolling cost.
- **Lighter effects.** The pointer-following card spotlight and the leaning buttons, which repainted on every mouse move, are replaced by a CSS hover glow. Large headers and the Topic of the Day card use flat tints instead of gradients (the first gradient caused a 100+ ms GPU stall). The home headline rises as one block instead of word by word.
- **Cheaper scroll reveals.** Groups of cards reveal together, tall blocks aren't animated at all, and each batch is cleaned up in one pass. Two page-wide `:has()` style rules that made every small change re-check the whole page were replaced with simple classes.
- **Marquee and progress bar.** The topic ticker only runs while it's on screen and no longer uses a mask, and the scroll-progress bar is driven by CSS instead of a scroll listener where supported.

## v1.9 — Motion & Showcase Refresh (2026-12-17)

A visual refresh inspired by current Awwwards sites: bold display type, a moving topic ticker and gentle motion throughout.

- **New home hero.** An oversized "Algorithms Study Hub." headline, a live countdown to the next exam (now the final, Fri Dec 18, 9:45 AM), and Awwwards-style section headings ("Topics, by week.").
- **Topic marquee.** Every topic scrolls past in a large ticker under the hero; hover to pause, click to open a topic.
- **Topic of the day.** A featured card picks one topic each day, shows your score on it, offers a quick self-check from its ground-up explanation, and links to Learn and Practice. "Another topic" shuffles.
- **Motion.** Cards and headings rise in as you scroll, page titles slide up word by word, pages and tabs fade in, stats count up, cards follow the pointer with a soft spotlight, primary buttons lean toward the cursor, and a thin bar at the top shows scroll progress. All of it turns off when your system asks for reduced motion, and printing shows everything.

## v1.8 — Study-Hub Layout & Read Aloud (2026-12-07)

Topic pages are reorganized so each part of studying has its own place, and any page can be read aloud.

- **Tabbed topic pages.** Each topic now opens with a header card and a sticky tab bar: Learn, Notes, Lecture, Explore (step-throughs, tools and the complexity table), Watch, Practice, and Everything (all sections on one page). Tabs show a ✓ once visited, the bar shows how many sections you've covered, and each tab ends with a "Next" button. Links can open a specific tab (for example `#t18/practice`), and the arrow keys move between tabs.
- **Cornell-style notes.** The Learn and Notes tabs use a Cornell layout: a cue column with key terms and recall questions (answers hidden until tapped) and an outline of the page, the notes beside it, and a summary strip underneath. Learn holds the ground-up explanation; its summary lists the key ideas, common mistakes and a study habit. On phones the notes come first, then the cues and summary.
- **Read aloud.** A 🔊 Listen button reads the open tab (or the current page) word for word, highlighting each word and following along as it scrolls. Click any paragraph to jump there; the player has play/pause, previous/next paragraph, stop and speed (0.75–2×). Symbols are spoken as words (Θ → "theta", ≤ → "at most", n² → "n squared"). Voices are free, need no account, and run on your own device, so nothing you read is sent anywhere:
  - *Natural voice* (default): Piper with the LJ Speech voice, trained on public-domain recordings. One-time 64 MB download.
  - *Studio voice*: Kokoro-82M (Apache-2.0, trained only on public-domain and permissively licensed audio), more lifelike but too slow for continuous reading on most computers. One-time 90 MB download.
  - *Browser voice*: the best voice your browser offers, instant; also the fallback if a model can't load.

## v1.7 — Deeper Explanations Across the Course (2026-12-02)

A clarity pass on the material students find hardest, aimed at readers who are struggling with the notation or the proofs.

- **Ground-up explanations on every topic page.** All 29 topic pages now open their Professor's lecture with a "Start here" card written for students starting from zero. Each card covers the problem in plain terms, the vocabulary needed, the core idea, a slow hand-checked worked example (insertion sort, PARTITION, a 2-3-4 insertion sequence, counting and radix sort, a full LCS table, Huffman merges, DFS edge classification, both SCC passes, Union-Find with ranks, Fibonacci-heap consolidation, Dijkstra, Floyd-Warshall and Johnson reweighting, a backward-edge max-flow example, and others), why it works, where the running time comes from, common sticking points, and self-check questions with hidden answers. The same explanations open the matching unit of each learning path (Midterms 1–4 and the Final).
- **MT4 crib sheet.** A notation key (Θ/O, δ vs. v.d, π, ⇝, Gᵀ, amortized, α(n), invariants, exchange arguments) now opens the sheet. The running-time table explains the three patterns behind its rows. Plain-language explanations were added to the hardest proofs and mechanisms: greedy correctness, Huffman merges, the base-c coin argument, BFS layers, DFS parenthesis and white-path theorems, edge classification, topological order, the two-pass SCC algorithm (with a worked example), Union-Find, cuts and the safe-edge proof, Fibonacci-heap degree bounds, relaxation, Bellman-Ford's V − 1 passes, Dijkstra's proof, Floyd-Warshall rounds, Johnson's telescoping and min-plus products. Concrete counterexamples were added for the activity-selection rules, and the knapsack example is now labelled as 0-1 and contrasted with the fractional version. The printable PDF is unchanged.
- **Final Exam learning path (Topics 20, 24, 25, 22).**
  - *Max flow:* a complete Edmonds-Karp trace with its min cut, a 5-edge example of why backward residual edges are needed, a cut capacity vs. net flow explanation, the three-step max-flow min-cut proof, where O(E·|f*|) and O(VE²) come from, and a bipartite-matching example that reroutes a match.
  - *NP-completeness:* certificate examples, pseudo-polynomial time, a memory aid for reduction direction, Cook-Levin in plain words, mini examples of the CLIQUE and VERTEX-COVER reductions, HAM-CYCLE → TSP, and a full model answer proving INDEPENDENT-SET NP-complete.
  - *Approximation:* worked ratio arithmetic, why approximation doesn't transfer across reductions, why both endpoints are taken, the impossibility argument for general TSP, a worked doubled-tree walk, and a set-cover example where greedy loses. A new lesson covers randomized MAX-3-CNF and LP rounding (CLRS 35.4).
  - *Parallel algorithms:* logical parallelism and serialization, a step-by-step race, a worked work/span computation, why `parallel for` adds Θ(lg n), speedup and slackness, the greedy-scheduler bound in numbers, P-MAT-VEC, and merge-sort span recurrences.
- **Final topic pages and crib sheet.** The professor's lecture cards for Topics 20, 24, 25 and 22 gained the real CLRS max-flow trace, the reasoning behind the complement-graph reduction, clean tight examples for vertex cover, and correct textbook chapter references. Matching explanations were added to the Final crib sheet's sections 15–18.
- **Content corrections.** The vertex-cover base example said to add one endpoint per edge (it must be both). The parallel base example misstated the scheduling bound as T₁ ≤ W/P + O(S). The Fibonacci-heap base example listed child degrees ≥ 0, 1, 1 instead of 0, 0, 1. The vertex-cover lecture card's garbled tight example was rewritten, a lesson's incorrect description of determinism was replaced, and a lesson bullet that called min cut "not a flow problem" was corrected. The rod-cutting lecture example said r₄ = 9 with prices 1, 5, 8, 9 (it is 10: two pieces of length 2). The Huffman lecture example was garbled mid-sentence and now gives the full merge order and the 224-bit cost. The Floyd-Warshall lecture said Θ(V³) space; one in-place matrix needs only Θ(V²).

## v1.6 — Final Exam Review Section (2026-11-30)

A dedicated, cumulative review section for the final exam.

- **Final Exam learning path.** A four-unit guided path covering the post-MT4 topics — max flow & min cut, NP-completeness, approximation algorithms, and parallel algorithms — with screencast links and generated unit tests (all model solutions verified to grade 100/A).
- **Cumulative crib sheet.** A new Final Exam crib sheet spanning every major topic from weeks 1–16 — ADTs, growth & recurrences, divide & conquer, heaps, BSTs/red-black, hashing, sorting & selection, backtracking, dynamic programming, greedy, graph algorithms, union-find, MSTs, shortest paths, max flow, NP-completeness, approximation, and parallelism — organized as a master table, per-topic cards, exam pathways, curveballs, and a rapid-recall list, with a printable two-page PDF.

## v1.5 — Lecture Notes, Crib Sheets & Learning Paths (2026-11-25)

A major content expansion covering Midterms 1–4 and the cumulative final.

- **Professor's lecture on every topic page.** Collapsible lecture-style cards — intuition, CLRS 4e textbook grounding, a worked example, and exam strategy — now appear before the practice Q&A on all 29 topic pages. Professor's Corner deep dives were folded into this section, and all 10 MT4 topics received expanded deep dives.
- **Exercise-inspired practice.** Weeks 1–6 gained 37 multiple-choice and 12 pseudocode problems; weeks 7–11 gained 40 multiple-choice and 7 pseudocode problems with professor notes. Pseudocode rubrics were fixed so every model solution grades 100/A.
- **Dummy mode notes.** Kid-level ("ELI5") explanations now sit above learn/review boxes, and deep-dive content was rewritten in plainer language.
- **Crib sheets.** Printable two-page crib sheets for Midterms 1–4 with inline math styling, a modular card layout, an MT4 crib-sheet guide with dummy notes, and PDF export.
- **Learning paths.** Guided study paths for the final exam's post-MT4 topics (sectioned screencasts plus generated unit tests) and for Midterms 1–3.
- **Performance & fixes.** Page widgets lazy-mount and off-screen blocks render lazily, eliminating scroll jank; a mobile layout regression was fixed; step-through visualizers and deep dives were restored after being lost in a rebuild; the Master Theorem 4e statement was corrected; a malformed bold tag in the NP-completeness lecture was fixed.

## v1.4 — Practice Feedback & Review (2026-11-09)

The practice experience now provides instructional feedback on every attempt.

- **Richer incorrect-answer feedback.** Multiple-choice misses now display the correct answer, an explanation of why it is correct, a "how to get there" strategy tip, a worked base example for the topic, and a step-by-step process of deduction (define the question, test each option, eliminate detail-level distractors, sanity-check on a small case).
- **Reinforcement for correct answers.** Rotating study-habit messages encourage retrieval practice and self-explanation.
- **Automatic references.** Every response links to the relevant topic page and lecture notes for follow-up review.
- **Missed-question review on results.** The Practice Arena results screen includes a toggle that lists all missed or skipped questions with deeper explanations — including full grading feedback and model answers for pseudocode — and a retest button that re-serves the question inline.
- **Problem-set parity.** Each problem set page now includes a Q&A section covering all question types (multiple choice, generated, and pseudocode) for its topics, plus a review panel listing problems below 90% with model answers and one-click retest links. Reviews refresh automatically after each submission.
- **Green theme contrast fix.** Incorrect-answer indicators (feedback boxes, wrong options, grading marks) now use a stronger red treatment so they are unambiguous against the green color scheme.

## v1.3 — Problem Set Practice

Instantly graded pseudocode practice drawn from the course problem sets.

- **11 problem sets** covering roughly 20 pseudocode problems, each mapped to the topics it assesses.
- **Automated rubric grading** weighted at Correctness 40%, Modularity 30%, and Efficiency 30%, with per-item feedback and hints.
- **Best-score tracking** per problem and a "random unaced problem" button for targeted review.
- **Heuristic pseudocode parser** accepting CLRS-style, Python-like, and C-like syntax, including common operator variants.

## v1.2 — Practice Arena

A randomized quiz mode for drill sessions.

- **Configurable sessions**: topic selection (by midterm group or individual topic), question type (mixed, multiple choice, or pseudocode), and session length.
- **Generated questions**: randomized graphs for Kruskal/Prim traces, Union-Find simulations, and Fibonacci heap degree bounds produce a different quiz each session.
- **Shuffled answer options** and per-topic score breakdowns on the results screen.
- **Progress persistence** via browser local storage.

## v1.1 — Visualizations & Accessibility

- **Step-through visualizers** for Kruskal's and Prim's algorithms, showing accepted/rejected edges, disjoint-set state, and priority-queue keys.
- **SVG diagrams** on topic pages illustrating stacks, queues, heaps, trees, and graph cuts.
- **"Dummy mode" toggle**: adds grade-school-level explanations to every page.
- **Three color themes**: dark, light, and green.

## v1.0 — Initial Release

- Interactive topic notes for the full course, organized by midterm (Midterms 1–4 and the cumulative final).
- Embedded course screencasts, lazy-loaded and grouped by exam.
- Topic-level Q&A widgets with multiple-choice and pseudocode questions.
- Coverage of Disjoint Sets (Union-Find), Minimum Spanning Trees, Kruskal's and Prim's algorithms, and Fibonacci heap degree bounds, including the safe-edge theorem and its proof.

---

*Convention going forward: each release lists what changed, why it matters, and where to find it. Bug fixes and content corrections are noted under the version they ship in.*
