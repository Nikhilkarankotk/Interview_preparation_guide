# DSA Roadmap Coverage Matrix

Reviewed against [Striver's A2Z DSA Sheet](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet/) and the [NeetCode 150 Roadmap](https://neetcode.io/roadmap/). Current guide coverage: **30 categories and 155 lessons** (up from 122). This is a coverage comparison, not a claim that the guide reproduces either course's full problem set.

Status meanings: **Covered** means there is an instructional lesson. **Partial** means core examples exist, but canonical families remain only as links or are absent.

| Roadmap family | Current instructional coverage | Status |
| --- | --- | --- |
| Arrays | Traversal, Kadane, rotation, Next Permutation, Boyer-Moore Majority Element; prefix/product/XOR in Prefix Sum; 3Sum in Two Pointers; **Spiral Traversal, Leaders in Array** | Covered |
| Hashing | Complement lookup, frequency counting, anagram; **Group Anagrams** | Covered |
| Two Pointers | Opposite ends, read/write, Dutch flag, k-sum; Fast/Slow also taught separately | Covered |
| Sliding Window | Fixed, longest-valid, shortest-valid, monotonic deque; **Minimum Window Substring** | Covered |
| Stack | Brackets, Min Stack, RPN | Covered fundamentals; monotonic stack is separate |
| Monotonic Stack | Next greater, daily temperatures, histogram, Trapping Rain Water; **Circular Next Greater, Stock Span** | Covered |
| Binary Search | Exact, bounds, answer search, rotated arrays, peak, median of two arrays | Covered |
| Linked Lists | Reverse, merge sorted, remove Nth; cycle/middle/palindrome/reorder under Fast/Slow; **Add Two Numbers, Copy Random Pointer** | Covered |
| Fast/Slow Pointers | Cycle, middle, Nth from end, happy number, palindrome, reorder, circular loop | Covered |
| Trees / BST | Validate BST, LCA, diameter, kth-smallest BST, balanced tree; traversals/path sum in DFS, level order in BFS | Partial: construction/serialization |
| BFS | Level order, unweighted grid path, multi-source spread | Covered |
| DFS | Preorder, path sum, grid flood-fill/islands | Partial: graph component DFS finishing times |
| Heap / Priority Queue | Top-K, merge K lists, streaming median | Covered |
| Backtracking | Subsets, duplicate-aware subsets, permutations, combination sum, N-Queens; **Sudoku Solver** | Covered |
| Trie | Basic prefix trie, wildcard dictionary, bitwise maximum XOR | Covered |
| Graphs | Dijkstra, Bellman-Ford/Floyd-Warshall, Kruskal, Prim, bipartite | Partial: condensation DAG and max-flow families |
| Topological Sort | Kahn, DFS postorder, cycle detection, Alien Dictionary | Covered |
| Union Find | Optimized DSU, redundant edge, provinces | Covered |
| Dynamic Programming | Climbing stairs, House Robber, knapsack, coin change, LCS, LIS, grid paths/min-cost, two-transaction stock state machine; **Interval DP (Burst Balloons), K-Transaction Stocks** | Covered |
| Intervals | Merge, insert, erase overlaps; **Meeting Rooms II (min-heap sweep)** | Covered |
| Greedy | Jump Game, merge intervals, Gas Station; **Activity Selection, Job Sequencing** | Covered |
| Prefix Sum | Range sum, hashmap count, difference array, modulo, XOR, product, pivot, 2D sum | Covered |
| Bit Manipulation | Single number, popcount, counting bits; **Reverse Bits, Missing Number (XOR)** | Covered |
| Sorting | Merge, quick, cyclic, custom comparator; **Counting Sort, Radix Sort** | Covered |
| Recursion | Linear, branching Fibonacci, divide-and-conquer | Covered |
| Queue & Deque | FIFO, monotonic deque, circular queue | Covered |
| Strings | Palindrome, anagram, compression; **KMP Pattern Search, Rabin-Karp Rolling Hash** | Covered |
| Advanced Data Structures | Segment tree, Fenwick tree, LRU; **LFU Cache** | Covered |
| Math & Geometry | GCD/LCM, sieve/primality, binary exponentiation, 2D orientation; **Modular Inverse, Combinatorics** | Covered |
| Advanced Graphs | Kosaraju SCC, undirected bridges, articulation points | Partial: condensation DAG, Tarjan SCC, max flow |

## Implementation Completeness

Every lesson now guarantees all four code representations:
- **Pseudocode** — language-agnostic step-by-step logic
- **Python** — idiomatic Python 3
- **C++** — modern C++17 with STL
- **Java** — clean Java with standard library

The `attachImplementations` utility merges `javaCode` (legacy fallback) so every subpattern surfaces all four tabs in the UI.

## Known Integration/Correctness Items

- Some legacy subpattern IDs repeat across categories (`cycle-detection`, `merge-intervals`, and `monotonic-deque`). Routes and new progress entries use `patternId:lessonId`; legacy ID-only progress is still read for backward compatibility.
- BFS mutates open cells to `1` when visited; the visualizer must distinguish blocked cells from visited-open cells instead of coloring every `1` as a wall.
- `variable-shortest` must not imply it solves negative-number shortest-subarray problems with the standard positive-sum window. The Minimum Window Substring subpattern now covers the frequency-map approach correctly.
- The basic Trie implementation uses a fixed lowercase-English alphabet and must say so in its constraints.

## Remaining Notable Gaps

- Trees: construction from preorder/inorder, serialization/deserialization.
- Advanced graphs: condensation DAG, Tarjan SCC, max flow (Ford-Fulkerson/Dinic).
- DFS: graph component traversal and DFS finishing times for SCC.
- Graphs: condensation DAG and max-flow problem families.

## New Subpatterns Added (this session)

| File | New Subpatterns |
| --- | --- |
| Arrays.js | spiral-traversal, leaders-in-array |
| Hashing.js | grouped-anagrams |
| Strings.js | kmp-pattern-search, rabin-karp-rolling-hash |
| BitManipulation.js | reverse-bits, missing-number |
| MonotonicStack.js | circular-next-greater, stock-span |
| Backtracking.js | sudoku-solver |
| LinkedLists.js | add-two-numbers, copy-random-pointer |
| DynamicProgramming.js | interval-dp, k-transaction-stocks |
| Intervals.js | meeting-rooms-ii |
| SlidingWindow.js | minimum-window-substring |
| AdvancedDS.js | lfu-cache |
| Greedy.js | activity-selection, job-sequencing |
| Sorting.js | counting-sort, radix-sort |
| MathGeometry.js | modular-inverse, combinatorics |
