// neetcode.js
// NeetCode 250 — 18 categories, 250 curated problems.
// Each problem links to LeetCode. `patternId` references the user's
// pattern library where applicable (null otherwise).

export const neetcodeCategories = [
  // ──────────────────────────────────────────────────────────
  // 1. ARRAYS & HASHING (22)
  // ──────────────────────────────────────────────────────────
  {
    id: 'arrays-and-hashing',
    title: 'Arrays & Hashing',
    subtitle: '22 problems',
    description: 'Foundational array problems — hashing, frequency maps, prefix tricks, in-place manipulation.',
    problems: [
      { id: 'concatenation-of-array', title: 'Concatenation of Array', number: 1929, difficulty: 'Easy', url: 'https://leetcode.com/problems/concatenation-of-array/', approach: 'Array double', patternId: null },
      { id: 'contains-duplicate', title: 'Contains Duplicate', number: 217, difficulty: 'Easy', url: 'https://leetcode.com/problems/contains-duplicate/', approach: 'Hash set dedup', patternId: null },
      { id: 'valid-anagram', title: 'Valid Anagram', number: 242, difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-anagram/', approach: 'Frequency count', patternId: null },
      { id: 'two-sum', title: 'Two Sum', number: 1, difficulty: 'Easy', url: 'https://leetcode.com/problems/two-sum/', approach: 'Hash map complement', patternId: null },
      { id: 'longest-common-prefix', title: 'Longest Common Prefix', number: 14, difficulty: 'Easy', url: 'https://leetcode.com/problems/longest-common-prefix/', approach: 'Vertical scan', patternId: null },
      { id: 'remove-element', title: 'Remove Element', number: 27, difficulty: 'Easy', url: 'https://leetcode.com/problems/remove-element/', approach: 'Two pointers (in-place)', patternId: null },
      { id: 'majority-element', title: 'Majority Element', number: 169, difficulty: 'Easy', url: 'https://leetcode.com/problems/majority-element/', approach: 'Boyer-Moore vote', patternId: null },
      { id: 'design-hashset', title: 'Design HashSet', number: 705, difficulty: 'Easy', url: 'https://leetcode.com/problems/design-hashset/', approach: 'Array/boolean map', patternId: null },
      { id: 'design-hashmap', title: 'Design HashMap', number: 706, difficulty: 'Easy', url: 'https://leetcode.com/problems/design-hashmap/', approach: 'Array of buckets', patternId: null },
      { id: 'group-anagrams', title: 'Group Anagrams', number: 49, difficulty: 'Medium', url: 'https://leetcode.com/problems/group-anagrams/', approach: 'Sorted-key map', patternId: null },
      { id: 'sort-an-array', title: 'Sort an Array', number: 912, difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-an-array/', approach: 'Quick / merge sort', patternId: null },
      { id: 'sort-colors', title: 'Sort Colors', number: 75, difficulty: 'Medium', url: 'https://leetcode.com/problems/sort-colors/', approach: 'Dutch national flag', patternId: null },
      { id: 'top-k-frequent-elements', title: 'Top K Frequent Elements', number: 347, difficulty: 'Medium', url: 'https://leetcode.com/problems/top-k-frequent-elements/', approach: 'Heap or bucket sort', patternId: null },
      { id: 'encode-and-decode-strings', title: 'Encode and Decode Strings', number: 271, difficulty: 'Medium', url: 'https://leetcode.com/problems/encode-and-decode-strings/', approach: 'Length-prefixed encoding', patternId: null },
      { id: 'range-sum-query-2d-immutable', title: 'Range Sum Query 2D - Immutable', number: 304, difficulty: 'Medium', url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/', approach: '2D prefix sum', patternId: null },
      { id: 'product-of-array-except-self', title: 'Product of Array Except Self', number: 238, difficulty: 'Medium', url: 'https://leetcode.com/problems/product-of-array-except-self/', approach: 'Prefix/suffix products', patternId: null },
      { id: 'valid-sudoku', title: 'Valid Sudoku', number: 36, difficulty: 'Medium', url: 'https://leetcode.com/problems/valid-sudoku/', approach: 'Three hash sets per cell', patternId: null },
      { id: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence', number: 128, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/', approach: 'Hash set, expand run', patternId: null },
      { id: 'best-time-to-buy-and-sell-stock-ii', title: 'Best Time to Buy and Sell Stock II', number: 122, difficulty: 'Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/', approach: 'Sum positive diffs', patternId: null },
      { id: 'majority-element-ii', title: 'Majority Element II', number: 229, difficulty: 'Medium', url: 'https://leetcode.com/problems/majority-element-ii/', approach: 'Boyer-Moore on two candidates', patternId: null },
      { id: 'subarray-sum-equals-k', title: 'Subarray Sum Equals K', number: 560, difficulty: 'Medium', url: 'https://leetcode.com/problems/subarray-sum-equals-k/', approach: 'Prefix sum + hashmap', patternId: null },
      { id: 'first-missing-positive', title: 'First Missing Positive', number: 41, difficulty: 'Hard', url: 'https://leetcode.com/problems/first-missing-positive/', approach: 'Cyclic sort in-place', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2. TWO POINTERS (13)
  // ──────────────────────────────────────────────────────────
  {
    id: 'two-pointers',
    title: 'Two Pointers',
    subtitle: '13 problems',
    description: 'Converging, same-direction, and opposite-direction pointer sweeps on sorted or symmetric input.',
    problems: [
      { id: 'reverse-string', title: 'Reverse String', number: 344, difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-string/', approach: 'Swap ends inward', patternId: null },
      { id: 'valid-palindrome', title: 'Valid Palindrome', number: 125, difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome/', approach: 'Two pointers, skip non-alnum', patternId: null },
      { id: 'valid-palindrome-ii', title: 'Valid Palindrome II', number: 680, difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-palindrome-ii/', approach: 'Two pointers, one delete try', patternId: null },
      { id: 'merge-strings-alternately', title: 'Merge Strings Alternately', number: 1768, difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-strings-alternately/', approach: 'Two pointer merge', patternId: null },
      { id: 'merge-sorted-array', title: 'Merge Sorted Array', number: 88, difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-sorted-array/', approach: 'Fill from back', patternId: null },
      { id: 'remove-duplicates-from-sorted-array', title: 'Remove Duplicates from Sorted Array', number: 26, difficulty: 'Easy', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/', approach: 'Slow/fast pointer', patternId: null },
      { id: 'two-sum-ii-input-array-is-sorted', title: 'Two Sum II - Input Array Is Sorted', number: 167, difficulty: 'Medium', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/', approach: 'Two pointers converging', patternId: null },
      { id: '3sum', title: '3Sum', number: 15, difficulty: 'Medium', url: 'https://leetcode.com/problems/3sum/', approach: 'Sort + fix one + two pointers', patternId: null },
      { id: '4sum', title: '4Sum', number: 18, difficulty: 'Medium', url: 'https://leetcode.com/problems/4sum/', approach: 'Sort + two nested + two pointers', patternId: null },
      { id: 'rotate-array', title: 'Rotate Array', number: 189, difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-array/', approach: 'Reverse-triple trick', patternId: null },
      { id: 'container-with-most-water', title: 'Container With Most Water', number: 11, difficulty: 'Medium', url: 'https://leetcode.com/problems/container-with-most-water/', approach: 'Two pointers, move shorter', patternId: null },
      { id: 'boats-to-save-people', title: 'Boats to Save People', number: 881, difficulty: 'Medium', url: 'https://leetcode.com/problems/boats-to-save-people/', approach: 'Sort + two pointers greedy', patternId: null },
      { id: 'trapping-rain-water', title: 'Trapping Rain Water', number: 42, difficulty: 'Hard', url: 'https://leetcode.com/problems/trapping-rain-water/', approach: 'Prefix/suffix max or two pointers', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 3. SLIDING WINDOW (9)
  // ──────────────────────────────────────────────────────────
  {
    id: 'sliding-window',
    title: 'Sliding Window',
    subtitle: '9 problems',
    description: 'Contiguous subarrays or substrings — expand/shrink with a state container.',
    problems: [
      { id: 'contains-duplicate-ii', title: 'Contains Duplicate II', number: 219, difficulty: 'Easy', url: 'https://leetcode.com/problems/contains-duplicate-ii/', approach: 'Sliding window set', patternId: null },
      { id: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', number: 121, difficulty: 'Easy', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/', approach: 'Track min + max diff', patternId: null },
      { id: 'longest-substring-without-repeating-characters', title: 'Longest Substring Without Repeating Characters', number: 3, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', approach: 'Frequency map + window', patternId: null },
      { id: 'longest-repeating-character-replacement', title: 'Longest Repeating Character Replacement', number: 424, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/', approach: 'Window + max frequency', patternId: null },
      { id: 'permutation-in-string', title: 'Permutation in String', number: 567, difficulty: 'Medium', url: 'https://leetcode.com/problems/permutation-in-string/', approach: 'Anagram window', patternId: null },
      { id: 'minimum-size-subarray-sum', title: 'Minimum Size Subarray Sum', number: 209, difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-size-subarray-sum/', approach: 'Expand/shrink window', patternId: null },
      { id: 'find-k-closest-elements', title: 'Find K Closest Elements', number: 658, difficulty: 'Medium', url: 'https://leetcode.com/problems/find-k-closest-elements/', approach: 'Binary search left boundary', patternId: null },
      { id: 'minimum-window-substring', title: 'Minimum Window Substring', number: 76, difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-window-substring/', approach: 'Window with counts', patternId: null },
      { id: 'sliding-window-maximum', title: 'Sliding Window Maximum', number: 239, difficulty: 'Hard', url: 'https://leetcode.com/problems/sliding-window-maximum/', approach: 'Deque of indices', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 4. STACK (15)
  // ──────────────────────────────────────────────────────────
  {
    id: 'stack',
    title: 'Stack',
    subtitle: '15 problems',
    description: 'LIFO structures, monotonic stacks, expression parsing, and bracket matching.',
    problems: [
      { id: 'baseball-game', title: 'Baseball Game', number: 682, difficulty: 'Easy', url: 'https://leetcode.com/problems/baseball-game/', approach: 'Stack simulation', patternId: null },
      { id: 'valid-parentheses', title: 'Valid Parentheses', number: 20, difficulty: 'Easy', url: 'https://leetcode.com/problems/valid-parentheses/', approach: 'Stack + matching map', patternId: null },
      { id: 'implement-stack-using-queues', title: 'Implement Stack using Queues', number: 225, difficulty: 'Easy', url: 'https://leetcode.com/problems/implement-stack-using-queues/', approach: 'Two queues or rotate', patternId: null },
      { id: 'implement-queue-using-stacks', title: 'Implement Queue using Stacks', number: 232, difficulty: 'Easy', url: 'https://leetcode.com/problems/implement-queue-using-stacks/', approach: 'Two stacks amortized', patternId: null },
      { id: 'min-stack', title: 'Min Stack', number: 155, difficulty: 'Medium', url: 'https://leetcode.com/problems/min-stack/', approach: 'Two stacks (data + min)', patternId: null },
      { id: 'evaluate-reverse-polish-notation', title: 'Evaluate Reverse Polish Notation', number: 150, difficulty: 'Medium', url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/', approach: 'Stack evaluate', patternId: null },
      { id: 'generate-parentheses', title: 'Generate Parentheses', number: 22, difficulty: 'Medium', url: 'https://leetcode.com/problems/generate-parentheses/', approach: 'Backtracking or DP', patternId: null },
      { id: 'asteroid-collision', title: 'Asteroid Collision', number: 735, difficulty: 'Medium', url: 'https://leetcode.com/problems/asteroid-collision/', approach: 'Monotonic stack', patternId: null },
      { id: 'daily-temperatures', title: 'Daily Temperatures', number: 739, difficulty: 'Medium', url: 'https://leetcode.com/problems/daily-temperatures/', approach: 'Monotonic stack indices', patternId: null },
      { id: 'online-stock-span', title: 'Online Stock Span', number: 901, difficulty: 'Medium', url: 'https://leetcode.com/problems/online-stock-span/', approach: 'Monotonic stack', patternId: null },
      { id: 'car-fleet', title: 'Car Fleet', number: 853, difficulty: 'Medium', url: 'https://leetcode.com/problems/car-fleet/', approach: 'Sort + monotonic stack', patternId: null },
      { id: 'simplify-path', title: 'Simplify Path', number: 71, difficulty: 'Medium', url: 'https://leetcode.com/problems/simplify-path/', approach: 'Stack of path segments', patternId: null },
      { id: 'decode-string', title: 'Decode String', number: 394, difficulty: 'Medium', url: 'https://leetcode.com/problems/decode-string/', approach: 'Two stacks (count + string)', patternId: null },
      { id: 'maximum-frequency-stack', title: 'Maximum Frequency Stack', number: 895, difficulty: 'Hard', url: 'https://leetcode.com/problems/maximum-frequency-stack/', approach: 'Per-freq stacks + maxFreq', patternId: null },
      { id: 'largest-rectangle-in-histogram', title: 'Largest Rectangle in Histogram', number: 84, difficulty: 'Hard', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/', approach: 'Monotonic stack histogram', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 5. BINARY SEARCH (14)
  // ──────────────────────────────────────────────────────────
  {
    id: 'binary-search',
    title: 'Binary Search',
    subtitle: '14 problems',
    description: 'Sorted-array search, rotated arrays, and binary search on the answer.',
    problems: [
      { id: 'binary-search', title: 'Binary Search', number: 704, difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-search/', approach: 'Standard lo/hi/mid', patternId: null },
      { id: 'search-insert-position', title: 'Search Insert Position', number: 35, difficulty: 'Easy', url: 'https://leetcode.com/problems/search-insert-position/', approach: 'Binary search lower bound', patternId: null },
      { id: 'guess-number-higher-or-lower', title: 'Guess Number Higher or Lower', number: 374, difficulty: 'Easy', url: 'https://leetcode.com/problems/guess-number-higher-or-lower/', approach: 'Binary search on answer', patternId: null },
      { id: 'sqrtx', title: 'Sqrt(x)', number: 69, difficulty: 'Easy', url: 'https://leetcode.com/problems/sqrtx/', approach: 'Binary search or Newton', patternId: null },
      { id: 'search-a-2d-matrix', title: 'Search a 2D Matrix', number: 74, difficulty: 'Medium', url: 'https://leetcode.com/problems/search-a-2d-matrix/', approach: 'Binary search rows + cols', patternId: null },
      { id: 'koko-eating-bananas', title: 'Koko Eating Bananas', number: 875, difficulty: 'Medium', url: 'https://leetcode.com/problems/koko-eating-bananas/', approach: 'Binary search on rate', patternId: null },
      { id: 'capacity-to-ship-packages-within-d-days', title: 'Capacity To Ship Packages Within D Days', number: 1011, difficulty: 'Medium', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/', approach: 'Binary search on capacity', patternId: null },
      { id: 'find-minimum-in-rotated-sorted-array', title: 'Find Minimum in Rotated Sorted Array', number: 153, difficulty: 'Medium', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/', approach: 'Binary search inflection point', patternId: null },
      { id: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array', number: 33, difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/', approach: 'Binary search with pivot', patternId: null },
      { id: 'search-in-rotated-sorted-array-ii', title: 'Search in Rotated Sorted Array II', number: 81, difficulty: 'Medium', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/', approach: 'Binary search with duplicates', patternId: null },
      { id: 'time-based-key-value-store', title: 'Time Based Key-Value Store', number: 981, difficulty: 'Medium', url: 'https://leetcode.com/problems/time-based-key-value-store/', approach: 'Binary search on timestamp', patternId: null },
      { id: 'split-array-largest-sum', title: 'Split Array Largest Sum', number: 410, difficulty: 'Hard', url: 'https://leetcode.com/problems/split-array-largest-sum/', approach: 'Binary search on answer', patternId: null },
      { id: 'median-of-two-sorted-arrays', title: 'Median of Two Sorted Arrays', number: 4, difficulty: 'Hard', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/', approach: 'Binary search on partition', patternId: null },
      { id: 'find-in-mountain-array', title: 'Find in Mountain Array', number: 1095, difficulty: 'Hard', url: 'https://leetcode.com/problems/find-in-mountain-array/', approach: 'Two binary searches', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 6. LINKED LIST (14)
  // ──────────────────────────────────────────────────────────
  {
    id: 'linked-list',
    title: 'Linked List',
    subtitle: '14 problems',
    description: 'Pointer manipulation, reversal, cycle detection, and O(1) design problems.',
    problems: [
      { id: 'reverse-linked-list', title: 'Reverse Linked List', number: 206, difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-linked-list/', approach: 'Three pointers', patternId: null },
      { id: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', number: 21, difficulty: 'Easy', url: 'https://leetcode.com/problems/merge-two-sorted-lists/', approach: 'Dummy head + tail merge', patternId: null },
      { id: 'linked-list-cycle', title: 'Linked List Cycle', number: 141, difficulty: 'Easy', url: 'https://leetcode.com/problems/linked-list-cycle/', approach: "Floyd's tortoise & hare", patternId: null },
      { id: 'reorder-list', title: 'Reorder List', number: 143, difficulty: 'Medium', url: 'https://leetcode.com/problems/reorder-list/', approach: 'Reverse half + merge', patternId: null },
      { id: 'remove-nth-node-from-end-of-list', title: 'Remove Nth Node From End of List', number: 19, difficulty: 'Medium', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/', approach: 'Two pointers (gap n)', patternId: null },
      { id: 'copy-list-with-random-pointer', title: 'Copy List with Random Pointer', number: 138, difficulty: 'Medium', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/', approach: 'Map original → clone', patternId: null },
      { id: 'add-two-numbers', title: 'Add Two Numbers', number: 2, difficulty: 'Medium', url: 'https://leetcode.com/problems/add-two-numbers/', approach: 'Carry digit-by-digit', patternId: null },
      { id: 'find-the-duplicate-number', title: 'Find the Duplicate Number', number: 287, difficulty: 'Medium', url: 'https://leetcode.com/problems/find-the-duplicate-number/', approach: "Floyd's cycle detection", patternId: null },
      { id: 'reverse-linked-list-ii', title: 'Reverse Linked List II', number: 92, difficulty: 'Medium', url: 'https://leetcode.com/problems/reverse-linked-list-ii/', approach: 'Reverse sublist + reconnect', patternId: null },
      { id: 'design-circular-queue', title: 'Design Circular Queue', number: 622, difficulty: 'Medium', url: 'https://leetcode.com/problems/design-circular-queue/', approach: 'Array + front/rear mod', patternId: null },
      { id: 'lru-cache', title: 'LRU Cache', number: 146, difficulty: 'Medium', url: 'https://leetcode.com/problems/lru-cache/', approach: 'Map + doubly linked list', patternId: 'lru-cache' },
      { id: 'lfu-cache', title: 'LFU Cache', number: 460, difficulty: 'Hard', url: 'https://leetcode.com/problems/lfu-cache/', approach: 'keyMap + freqMap', patternId: 'lfu-cache' },
      { id: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', number: 23, difficulty: 'Hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/', approach: 'Heap or divide-and-conquer', patternId: null },
      { id: 'reverse-nodes-in-k-group', title: 'Reverse Nodes in k-Group', number: 25, difficulty: 'Hard', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/', approach: 'Chunk reverse + reconnect', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 7. TREES (23)
  // ──────────────────────────────────────────────────────────
  {
    id: 'trees',
    title: 'Trees',
    subtitle: '23 problems',
    description: 'Binary tree traversals, BST properties, LCA, and recursive tree DP.',
    problems: [
      { id: 'binary-tree-inorder-traversal', title: 'Binary Tree Inorder Traversal', number: 94, difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/', approach: 'Recursive / iterative', patternId: null },
      { id: 'binary-tree-preorder-traversal', title: 'Binary Tree Preorder Traversal', number: 144, difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-tree-preorder-traversal/', approach: 'Recursive / iterative', patternId: null },
      { id: 'binary-tree-postorder-traversal', title: 'Binary Tree Postorder Traversal', number: 145, difficulty: 'Easy', url: 'https://leetcode.com/problems/binary-tree-postorder-traversal/', approach: 'Recursive / iterative', patternId: null },
      { id: 'invert-binary-tree', title: 'Invert Binary Tree', number: 226, difficulty: 'Easy', url: 'https://leetcode.com/problems/invert-binary-tree/', approach: 'Swap children recursively', patternId: null },
      { id: 'maximum-depth-of-binary-tree', title: 'Maximum Depth of Binary Tree', number: 104, difficulty: 'Easy', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', approach: 'DFS height', patternId: null },
      { id: 'diameter-of-binary-tree', title: 'Diameter of Binary Tree', number: 543, difficulty: 'Easy', url: 'https://leetcode.com/problems/diameter-of-binary-tree/', approach: 'DFS height + track max', patternId: null },
      { id: 'balanced-binary-tree', title: 'Balanced Binary Tree', number: 110, difficulty: 'Easy', url: 'https://leetcode.com/problems/balanced-binary-tree/', approach: 'DFS height check', patternId: null },
      { id: 'same-tree', title: 'Same Tree', number: 100, difficulty: 'Easy', url: 'https://leetcode.com/problems/same-tree/', approach: 'DFS node-by-node', patternId: null },
      { id: 'subtree-of-another-tree', title: 'Subtree of Another Tree', number: 572, difficulty: 'Easy', url: 'https://leetcode.com/problems/subtree-of-another-tree/', approach: 'DFS or serialize compare', patternId: null },
      { id: 'lowest-common-ancestor-of-a-binary-search-tree', title: 'Lowest Common Ancestor of a Binary Search Tree', number: 235, difficulty: 'Medium', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/', approach: 'BST property walk', patternId: null },
      { id: 'insert-into-a-binary-search-tree', title: 'Insert into a Binary Search Tree', number: 701, difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/', approach: 'BST recursive insert', patternId: null },
      { id: 'delete-node-in-a-bst', title: 'Delete Node in a BST', number: 450, difficulty: 'Medium', url: 'https://leetcode.com/problems/delete-node-in-a-bst/', approach: 'BST delete with successor', patternId: null },
      { id: 'binary-tree-level-order-traversal', title: 'Binary Tree Level Order Traversal', number: 102, difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/', approach: 'BFS with queue', patternId: null },
      { id: 'binary-tree-right-side-view', title: 'Binary Tree Right Side View', number: 199, difficulty: 'Medium', url: 'https://leetcode.com/problems/binary-tree-right-side-view/', approach: 'BFS or DFS right-first', patternId: null },
      { id: 'construct-quad-tree', title: 'Construct Quad Tree', number: 427, difficulty: 'Medium', url: 'https://leetcode.com/problems/construct-quad-tree/', approach: 'Recursive 4-way split', patternId: null },
      { id: 'count-good-nodes-in-binary-tree', title: 'Count Good Nodes in Binary Tree', number: 1448, difficulty: 'Medium', url: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/', approach: 'DFS with max-so-far', patternId: null },
      { id: 'validate-binary-search-tree', title: 'Validate Binary Search Tree', number: 98, difficulty: 'Medium', url: 'https://leetcode.com/problems/validate-binary-search-tree/', approach: 'DFS with range bounds', patternId: null },
      { id: 'kth-smallest-element-in-a-bst', title: 'Kth Smallest Element in a BST', number: 230, difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/', approach: 'Inorder + counter', patternId: null },
      { id: 'construct-binary-tree-from-preorder-and-inorder-traversal', title: 'Construct Binary Tree from Preorder and Inorder Traversal', number: 105, difficulty: 'Medium', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/', approach: 'DFS with index map', patternId: null },
      { id: 'house-robber-iii', title: 'House Robber III', number: 337, difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber-iii/', approach: 'DP on tree (rob / skip)', patternId: null },
      { id: 'delete-leaves-with-a-given-value', title: 'Delete Leaves With a Given Value', number: 1325, difficulty: 'Medium', url: 'https://leetcode.com/problems/delete-leaves-with-a-given-value/', approach: 'Post-order DFS', patternId: null },
      { id: 'binary-tree-maximum-path-sum', title: 'Binary Tree Maximum Path Sum', number: 124, difficulty: 'Hard', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/', approach: 'DFS max gain', patternId: null },
      { id: 'serialize-and-deserialize-binary-tree', title: 'Serialize and Deserialize Binary Tree', number: 297, difficulty: 'Hard', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/', approach: 'Preorder with null markers', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 8. HEAP / PRIORITY QUEUE (12)
  // ──────────────────────────────────────────────────────────
  {
    id: 'heap-priority-queue',
    title: 'Heap / Priority Queue',
    subtitle: '12 problems',
    description: 'Top-k problems, scheduling with priorities, and streaming medians.',
    problems: [
      { id: 'kth-largest-element-in-a-stream', title: 'Kth Largest Element in a Stream', number: 703, difficulty: 'Easy', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/', approach: 'Min-heap of size k', patternId: null },
      { id: 'last-stone-weight', title: 'Last Stone Weight', number: 1046, difficulty: 'Easy', url: 'https://leetcode.com/problems/last-stone-weight/', approach: 'Max-heap simulation', patternId: null },
      { id: 'k-closest-points-to-origin', title: 'K Closest Points to Origin', number: 973, difficulty: 'Medium', url: 'https://leetcode.com/problems/k-closest-points-to-origin/', approach: 'Max-heap of size k', patternId: null },
      { id: 'kth-largest-element-in-an-array', title: 'Kth Largest Element in an Array', number: 215, difficulty: 'Medium', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/', approach: 'Min-heap or quickselect', patternId: null },
      { id: 'task-scheduler', title: 'Task Scheduler', number: 621, difficulty: 'Medium', url: 'https://leetcode.com/problems/task-scheduler/', approach: 'Max-heap + cooldown queue', patternId: null },
      { id: 'design-twitter', title: 'Design Twitter', number: 355, difficulty: 'Medium', url: 'https://leetcode.com/problems/design-twitter/', approach: 'Map + timestamp merge', patternId: null },
      { id: 'single-threaded-cpu', title: 'Single-Threaded CPU', number: 1834, difficulty: 'Medium', url: 'https://leetcode.com/problems/single-threaded-cpu/', approach: 'Heap by (time, avail)', patternId: null },
      { id: 'reorganize-string', title: 'Reorganize String', number: 767, difficulty: 'Medium', url: 'https://leetcode.com/problems/reorganize-string/', approach: 'Max-heap + no-repeat', patternId: null },
      { id: 'longest-happy-string', title: 'Longest Happy String', number: 1405, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-happy-string/', approach: 'Max-heap + greedy', patternId: null },
      { id: 'car-pooling', title: 'Car Pooling', number: 1094, difficulty: 'Medium', url: 'https://leetcode.com/problems/car-pooling/', approach: 'Difference array or events', patternId: null },
      { id: 'find-median-from-data-stream', title: 'Find Median from Data Stream', number: 295, difficulty: 'Hard', url: 'https://leetcode.com/problems/find-median-from-data-stream/', approach: 'Two heaps (lo + hi)', patternId: null },
      { id: 'ipo', title: 'IPO', number: 502, difficulty: 'Hard', url: 'https://leetcode.com/problems/ipo/', approach: 'Max-heap by profit + sort', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 9. BACKTRACKING (16)
  // ──────────────────────────────────────────────────────────
  {
    id: 'backtracking',
    title: 'Backtracking',
    subtitle: '16 problems',
    description: 'Generate combinations, permutations, and search spaces via DFS with undo.',
    problems: [
      { id: 'sum-of-all-subset-xor-totals', title: 'Sum of All Subset XOR Totals', number: 1863, difficulty: 'Easy', url: 'https://leetcode.com/problems/sum-of-all-subset-xor-totals/', approach: 'DFS accumulate', patternId: null },
      { id: 'subsets', title: 'Subsets', number: 78, difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets/', approach: 'DFS include / exclude', patternId: null },
      { id: 'combination-sum', title: 'Combination Sum', number: 39, difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum/', approach: 'DFS + reuse elements', patternId: null },
      { id: 'combination-sum-ii', title: 'Combination Sum II', number: 40, difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum-ii/', approach: 'DFS + skip duplicates', patternId: null },
      { id: 'combinations', title: 'Combinations', number: 77, difficulty: 'Medium', url: 'https://leetcode.com/problems/combinations/', approach: 'DFS k from n', patternId: null },
      { id: 'permutations', title: 'Permutations', number: 46, difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations/', approach: 'DFS swap or used[]', patternId: null },
      { id: 'subsets-ii', title: 'Subsets II', number: 90, difficulty: 'Medium', url: 'https://leetcode.com/problems/subsets-ii/', approach: 'DFS skip duplicates', patternId: null },
      { id: 'permutations-ii', title: 'Permutations II', number: 47, difficulty: 'Medium', url: 'https://leetcode.com/problems/permutations-ii/', approach: 'DFS used[] + skip dup', patternId: null },
      { id: 'word-search', title: 'Word Search', number: 79, difficulty: 'Medium', url: 'https://leetcode.com/problems/word-search/', approach: 'DFS grid', patternId: null },
      { id: 'palindrome-partitioning', title: 'Palindrome Partitioning', number: 131, difficulty: 'Medium', url: 'https://leetcode.com/problems/palindrome-partitioning/', approach: 'DFS with palindrome check', patternId: null },
      { id: 'letter-combinations-of-a-phone-number', title: 'Letter Combinations of a Phone Number', number: 17, difficulty: 'Medium', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/', approach: 'DFS phone digits', patternId: null },
      { id: 'matchsticks-to-square', title: 'Matchsticks to Square', number: 473, difficulty: 'Medium', url: 'https://leetcode.com/problems/matchsticks-to-square/', approach: 'DFS 4-bin partition', patternId: null },
      { id: 'partition-to-k-equal-sum-subsets', title: 'Partition to K Equal Sum Subsets', number: 698, difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/', approach: 'DFS with bin sums', patternId: null },
      { id: 'n-queens', title: 'N-Queens', number: 51, difficulty: 'Hard', url: 'https://leetcode.com/problems/n-queens/', approach: 'DFS with 3 hash sets', patternId: null },
      { id: 'n-queens-ii', title: 'N-Queens II', number: 52, difficulty: 'Hard', url: 'https://leetcode.com/problems/n-queens-ii/', approach: 'Count only', patternId: null },
      { id: 'word-break-ii', title: 'Word Break II', number: 140, difficulty: 'Hard', url: 'https://leetcode.com/problems/word-break-ii/', approach: 'DFS memo + result list', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 10. TRIES (4)
  // ──────────────────────────────────────────────────────────
  {
    id: 'tries',
    title: 'Tries',
    subtitle: '4 problems',
    description: 'Prefix trees for word search, autocomplete, and dictionary operations.',
    problems: [
      { id: 'implement-trie-prefix-tree', title: 'Implement Trie (Prefix Tree)', number: 208, difficulty: 'Medium', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/', approach: 'Trie node children map', patternId: null },
      { id: 'design-add-and-search-words-data-structure', title: 'Design Add and Search Words Data Structure', number: 211, difficulty: 'Medium', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', approach: "Trie + '.' wildcard recursion", patternId: null },
      { id: 'extra-characters-in-a-string', title: 'Extra Characters in a String', number: 2707, difficulty: 'Medium', url: 'https://leetcode.com/problems/extra-characters-in-a-string/', approach: 'Trie + DP', patternId: null },
      { id: 'word-search-ii', title: 'Word Search II', number: 212, difficulty: 'Hard', url: 'https://leetcode.com/problems/word-search-ii/', approach: 'Trie + DFS grid', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 11. GRAPHS (21)
  // ──────────────────────────────────────────────────────────
  {
    id: 'graphs',
    title: 'Graphs',
    subtitle: '21 problems',
    description: 'BFS / DFS on grids and general graphs, topological sort, union-find, and cloning.',
    problems: [
      { id: 'island-perimeter', title: 'Island Perimeter', number: 463, difficulty: 'Easy', url: 'https://leetcode.com/problems/island-perimeter/', approach: 'Count edges vs 4*count', patternId: null },
      { id: 'verifying-an-alien-dictionary', title: 'Verifying an Alien Dictionary', number: 953, difficulty: 'Easy', url: 'https://leetcode.com/problems/verifying-an-alien-dictionary/', approach: 'Compare adjacent pairs', patternId: null },
      { id: 'find-the-town-judge', title: 'Find the Town Judge', number: 997, difficulty: 'Easy', url: 'https://leetcode.com/problems/find-the-town-judge/', approach: 'Trust in/out degrees', patternId: null },
      { id: 'number-of-islands', title: 'Number of Islands', number: 200, difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/', approach: 'DFS flood fill', patternId: null },
      { id: 'max-area-of-island', title: 'Max Area of Island', number: 695, difficulty: 'Medium', url: 'https://leetcode.com/problems/max-area-of-island/', approach: 'DFS count size', patternId: null },
      { id: 'clone-graph', title: 'Clone Graph', number: 133, difficulty: 'Medium', url: 'https://leetcode.com/problems/clone-graph/', approach: 'BFS with old→new map', patternId: null },
      { id: 'walls-and-gates', title: 'Walls and Gates', number: 286, difficulty: 'Medium', url: 'https://leetcode.com/problems/walls-and-gates/', approach: 'Multi-source BFS', patternId: null },
      { id: 'rotting-oranges', title: 'Rotting Oranges', number: 994, difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/', approach: 'Multi-source BFS', patternId: null },
      { id: 'pacific-atlantic-water-flow', title: 'Pacific Atlantic Water Flow', number: 417, difficulty: 'Medium', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/', approach: 'DFS from both coasts', patternId: null },
      { id: 'surrounded-regions', title: 'Surrounded Regions', number: 130, difficulty: 'Medium', url: 'https://leetcode.com/problems/surrounded-regions/', approach: 'DFS from border', patternId: null },
      { id: 'open-the-lock', title: 'Open the Lock', number: 752, difficulty: 'Medium', url: 'https://leetcode.com/problems/open-the-lock/', approach: 'BFS state graph', patternId: null },
      { id: 'course-schedule', title: 'Course Schedule', number: 207, difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule/', approach: "Kahn's topological", patternId: null },
      { id: 'course-schedule-ii', title: 'Course Schedule II', number: 210, difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule-ii/', approach: "Kahn's with order", patternId: null },
      { id: 'graph-valid-tree', title: 'Graph Valid Tree', number: 261, difficulty: 'Medium', url: 'https://leetcode.com/problems/graph-valid-tree/', approach: 'Union-find or DFS cycle', patternId: null },
      { id: 'course-schedule-iv', title: 'Course Schedule IV', number: 1462, difficulty: 'Medium', url: 'https://leetcode.com/problems/course-schedule-iv/', approach: 'DFS reachability', patternId: null },
      { id: 'number-of-connected-components-in-an-undirected-graph', title: 'Number of Connected Components in an Undirected Graph', number: 323, difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/', approach: 'DFS / BFS count', patternId: null },
      { id: 'redundant-connection', title: 'Redundant Connection', number: 684, difficulty: 'Medium', url: 'https://leetcode.com/problems/redundant-connection/', approach: 'Union-find cycle detection', patternId: null },
      { id: 'accounts-merge', title: 'Accounts Merge', number: 721, difficulty: 'Medium', url: 'https://leetcode.com/problems/accounts-merge/', approach: 'Union-find or DFS', patternId: null },
      { id: 'evaluate-division', title: 'Evaluate Division', number: 399, difficulty: 'Medium', url: 'https://leetcode.com/problems/evaluate-division/', approach: 'Graph + DFS / weighted UF', patternId: null },
      { id: 'minimum-height-trees', title: 'Minimum Height Trees', number: 310, difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-height-trees/', approach: 'Trim leaves BFS', patternId: null },
      { id: 'word-ladder', title: 'Word Ladder', number: 127, difficulty: 'Hard', url: 'https://leetcode.com/problems/word-ladder/', approach: 'BFS on word graph', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 12. ADVANCED GRAPHS (10)
  // ──────────────────────────────────────────────────────────
  {
    id: 'advanced-graphs',
    title: 'Advanced Graphs',
    subtitle: '10 problems',
    description: 'Dijkstra, Bellman-Ford, MST, Eulerian paths, and shortest-path variants.',
    problems: [
      { id: 'path-with-minimum-effort', title: 'Path With Minimum Effort', number: 1631, difficulty: 'Medium', url: 'https://leetcode.com/problems/path-with-minimum-effort/', approach: 'Dijkstra (minimax)', patternId: null },
      { id: 'network-delay-time', title: 'Network Delay Time', number: 743, difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/', approach: 'Dijkstra', patternId: null },
      { id: 'reconstruct-itinerary', title: 'Reconstruct Itinerary', number: 332, difficulty: 'Hard', url: 'https://leetcode.com/problems/reconstruct-itinerary/', approach: 'DFS Eulerian path (post-order)', patternId: null },
      { id: 'min-cost-to-connect-all-points', title: 'Min Cost to Connect All Points', number: 1584, difficulty: 'Medium', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/', approach: "Prim's or Kruskal's MST", patternId: null },
      { id: 'swim-in-rising-water', title: 'Swim in Rising Water', number: 778, difficulty: 'Hard', url: 'https://leetcode.com/problems/swim-in-rising-water/', approach: 'Dijkstra or binary search + BFS', patternId: null },
      { id: 'alien-dictionary', title: 'Alien Dictionary', number: 269, difficulty: 'Hard', url: 'https://leetcode.com/problems/alien-dictionary/', approach: 'Topological sort', patternId: null },
      { id: 'cheapest-flights-within-k-stops', title: 'Cheapest Flights Within K Stops', number: 787, difficulty: 'Medium', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', approach: 'Bellman-Ford or state Dijkstra', patternId: null },
      { id: 'find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree', title: 'Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree', number: 1489, difficulty: 'Hard', url: 'https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/', approach: "Kruskal's + MST edge analysis", patternId: null },
      { id: 'build-a-matrix-with-conditions', title: 'Build a Matrix With Conditions', number: 2392, difficulty: 'Hard', url: 'https://leetcode.com/problems/build-a-matrix-with-conditions/', approach: 'Topological sort two orders', patternId: null },
      { id: 'greatest-common-divisor-traversal', title: 'Greatest Common Divisor Traversal', number: 2709, difficulty: 'Hard', url: 'https://leetcode.com/problems/greatest-common-divisor-traversal/', approach: 'Factor graph + union-find', patternId: 'euclidean-gcd' },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 13. 1-D DYNAMIC PROGRAMMING (17)
  // ──────────────────────────────────────────────────────────
  {
    id: '1d-dp',
    title: '1-D Dynamic Programming',
    subtitle: '17 problems',
    description: 'Single-state DP on sequences — stairs, robberies, coin change, strings.',
    problems: [
      { id: 'climbing-stairs', title: 'Climbing Stairs', number: 70, difficulty: 'Easy', url: 'https://leetcode.com/problems/climbing-stairs/', approach: 'f(i) = f(i-1) + f(i-2)', patternId: null },
      { id: 'min-cost-climbing-stairs', title: 'Min Cost Climbing Stairs', number: 746, difficulty: 'Easy', url: 'https://leetcode.com/problems/min-cost-climbing-stairs/', approach: 'DP two prev', patternId: null },
      { id: 'n-th-tribonacci-number', title: 'N-th Tribonacci Number', number: 1137, difficulty: 'Easy', url: 'https://leetcode.com/problems/n-th-tribonacci-number/', approach: 'DP three prev', patternId: null },
      { id: 'house-robber', title: 'House Robber', number: 198, difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber/', approach: 'DP skip-or-take', patternId: null },
      { id: 'house-robber-ii', title: 'House Robber II', number: 213, difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber-ii/', approach: 'Two passes (skip first/last)', patternId: null },
      { id: 'longest-palindromic-substring', title: 'Longest Palindromic Substring', number: 5, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-palindromic-substring/', approach: 'Expand from center or DP', patternId: null },
      { id: 'palindromic-substrings', title: 'Palindromic Substrings', number: 647, difficulty: 'Medium', url: 'https://leetcode.com/problems/palindromic-substrings/', approach: 'Expand from center', patternId: null },
      { id: 'decode-ways', title: 'Decode Ways', number: 91, difficulty: 'Medium', url: 'https://leetcode.com/problems/decode-ways/', approach: 'DP i-1 and i-2', patternId: null },
      { id: 'coin-change', title: 'Coin Change', number: 322, difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/', approach: 'Unbounded knapsack min coins', patternId: null },
      { id: 'maximum-product-subarray', title: 'Maximum Product Subarray', number: 152, difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-product-subarray/', approach: 'Track both max and min', patternId: null },
      { id: 'word-break', title: 'Word Break', number: 139, difficulty: 'Medium', url: 'https://leetcode.com/problems/word-break/', approach: 'DP + hash set', patternId: null },
      { id: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence', number: 300, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', approach: 'DP O(n²) or tails O(n log n)', patternId: null },
      { id: 'partition-equal-subset-sum', title: 'Partition Equal Subset Sum', number: 416, difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-equal-subset-sum/', approach: '0/1 knapsack to sum/2', patternId: null },
      { id: 'combination-sum-iv', title: 'Combination Sum IV', number: 377, difficulty: 'Medium', url: 'https://leetcode.com/problems/combination-sum-iv/', approach: 'Permutations DP', patternId: 'combinatorics' },
      { id: 'perfect-squares', title: 'Perfect Squares', number: 279, difficulty: 'Medium', url: 'https://leetcode.com/problems/perfect-squares/', approach: 'DP on sqrt options', patternId: null },
      { id: 'integer-break', title: 'Integer Break', number: 343, difficulty: 'Medium', url: 'https://leetcode.com/problems/integer-break/', approach: 'DP split', patternId: null },
      { id: 'stone-game-iii', title: 'Stone Game III', number: 1406, difficulty: 'Hard', url: 'https://leetcode.com/problems/stone-game-iii/', approach: 'DP with game state', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 14. 2-D DYNAMIC PROGRAMMING (16)
  // ──────────────────────────────────────────────────────────
  {
    id: '2d-dp',
    title: '2-D Dynamic Programming',
    subtitle: '16 problems',
    description: 'Grid paths, string edit problems, and interval DP.',
    problems: [
      { id: 'unique-paths', title: 'Unique Paths', number: 62, difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths/', approach: 'Grid DP or combinatorics', patternId: 'combinatorics' },
      { id: 'unique-paths-ii', title: 'Unique Paths II', number: 63, difficulty: 'Medium', url: 'https://leetcode.com/problems/unique-paths-ii/', approach: 'Grid DP with obstacles', patternId: null },
      { id: 'minimum-path-sum', title: 'Minimum Path Sum', number: 64, difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-path-sum/', approach: 'Grid DP min', patternId: null },
      { id: 'longest-common-subsequence', title: 'Longest Common Subsequence', number: 1143, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/', approach: 'DP table on strings', patternId: null },
      { id: 'last-stone-weight-ii', title: 'Last Stone Weight II', number: 1049, difficulty: 'Medium', url: 'https://leetcode.com/problems/last-stone-weight-ii/', approach: 'Subset-sum DP', patternId: null },
      { id: 'best-time-to-buy-and-sell-stock-with-cooldown', title: 'Best Time to Buy and Sell Stock with Cooldown', number: 309, difficulty: 'Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', approach: 'State machine DP', patternId: null },
      { id: 'coin-change-ii', title: 'Coin Change II', number: 518, difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change-ii/', approach: 'Coin-by-coin 0/1 knapsack', patternId: null },
      { id: 'target-sum', title: 'Target Sum', number: 494, difficulty: 'Medium', url: 'https://leetcode.com/problems/target-sum/', approach: 'Subset-sum with sign trick', patternId: null },
      { id: 'interleaving-string', title: 'Interleaving String', number: 97, difficulty: 'Medium', url: 'https://leetcode.com/problems/interleaving-string/', approach: 'DP on 3 indices', patternId: null },
      { id: 'stone-game', title: 'Stone Game', number: 877, difficulty: 'Medium', url: 'https://leetcode.com/problems/stone-game/', approach: 'DP intervals', patternId: null },
      { id: 'stone-game-ii', title: 'Stone Game II', number: 1140, difficulty: 'Medium', url: 'https://leetcode.com/problems/stone-game-ii/', approach: 'DP interval + M', patternId: null },
      { id: 'edit-distance', title: 'Edit Distance', number: 72, difficulty: 'Medium', url: 'https://leetcode.com/problems/edit-distance/', approach: 'DP three-ways', patternId: null },
      { id: 'longest-increasing-path-in-a-matrix', title: 'Longest Increasing Path in a Matrix', number: 329, difficulty: 'Hard', url: 'https://leetcode.com/problems/longest-increasing-path-in-a-matrix/', approach: 'DFS memo + longest path', patternId: null },
      { id: 'distinct-subsequences', title: 'Distinct Subsequences', number: 115, difficulty: 'Hard', url: 'https://leetcode.com/problems/distinct-subsequences/', approach: 'DP count', patternId: null },
      { id: 'burst-balloons', title: 'Burst Balloons', number: 312, difficulty: 'Hard', url: 'https://leetcode.com/problems/burst-balloons/', approach: 'Interval DP reverse', patternId: null },
      { id: 'regular-expression-matching', title: 'Regular Expression Matching', number: 10, difficulty: 'Hard', url: 'https://leetcode.com/problems/regular-expression-matching/', approach: 'DP state pairs', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 15. GREEDY (14)
  // ──────────────────────────────────────────────────────────
  {
    id: 'greedy',
    title: 'Greedy',
    subtitle: '14 problems',
    description: 'Local decisions that prove globally optimal — sorting, jumps, and scheduling.',
    problems: [
      { id: 'lemonade-change', title: 'Lemonade Change', number: 860, difficulty: 'Easy', url: 'https://leetcode.com/problems/lemonade-change/', approach: 'Count bills 5/10/20', patternId: null },
      { id: 'maximum-subarray', title: 'Maximum Subarray', number: 53, difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-subarray/', approach: "Kadane's", patternId: null },
      { id: 'maximum-sum-circular-subarray', title: 'Maximum Sum Circular Subarray', number: 918, difficulty: 'Medium', url: 'https://leetcode.com/problems/maximum-sum-circular-subarray/', approach: 'Kadane + min subarray', patternId: null },
      { id: 'longest-turbulent-subarray', title: 'Longest Turbulent Subarray', number: 978, difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-turbulent-subarray/', approach: 'Compare signs', patternId: null },
      { id: 'jump-game', title: 'Jump Game', number: 55, difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game/', approach: 'Farthest reach', patternId: null },
      { id: 'jump-game-ii', title: 'Jump Game II', number: 45, difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game-ii/', approach: 'BFS level or greedy', patternId: null },
      { id: 'jump-game-vii', title: 'Jump Game VII', number: 1871, difficulty: 'Medium', url: 'https://leetcode.com/problems/jump-game-vii/', approach: 'Sliding window max', patternId: null },
      { id: 'gas-station', title: 'Gas Station', number: 134, difficulty: 'Medium', url: 'https://leetcode.com/problems/gas-station/', approach: 'Total surplus + start', patternId: null },
      { id: 'hand-of-straights', title: 'Hand of Straights', number: 846, difficulty: 'Medium', url: 'https://leetcode.com/problems/hand-of-straights/', approach: 'Greedy sorted groups', patternId: null },
      { id: 'dota2-senate', title: 'Dota2 Senate', number: 649, difficulty: 'Medium', url: 'https://leetcode.com/problems/dota2-senate/', approach: 'Two-queue simulation', patternId: null },
      { id: 'merge-triplets-to-form-target-triplet', title: 'Merge Triplets to Form Target Triplet', number: 1899, difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-triplets-to-form-target-triplet/', approach: 'Check if any triplet has all', patternId: null },
      { id: 'partition-labels', title: 'Partition Labels', number: 763, difficulty: 'Medium', url: 'https://leetcode.com/problems/partition-labels/', approach: 'Last occurrence + scan', patternId: null },
      { id: 'valid-parenthesis-string', title: 'Valid Parenthesis String', number: 678, difficulty: 'Medium', url: 'https://leetcode.com/problems/valid-parenthesis-string/', approach: 'Two-pass min/max range', patternId: null },
      { id: 'candy', title: 'Candy', number: 135, difficulty: 'Hard', url: 'https://leetcode.com/problems/candy/', approach: 'Left + right pass', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 16. INTERVALS (7)
  // ──────────────────────────────────────────────────────────
  {
    id: 'intervals',
    title: 'Intervals',
    subtitle: '7 problems',
    description: 'Sort-by-start/end, merge sweeps, and min-heap based scheduling.',
    problems: [
      { id: 'meeting-rooms', title: 'Meeting Rooms', number: 252, difficulty: 'Easy', url: 'https://leetcode.com/problems/meeting-rooms/', approach: 'Sort + check adjacent', patternId: null },
      { id: 'insert-interval', title: 'Insert Interval', number: 57, difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-interval/', approach: 'Linear sweep with merge', patternId: null },
      { id: 'merge-intervals', title: 'Merge Intervals', number: 56, difficulty: 'Medium', url: 'https://leetcode.com/problems/merge-intervals/', approach: 'Sort + merge sweep', patternId: null },
      { id: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', number: 435, difficulty: 'Medium', url: 'https://leetcode.com/problems/non-overlapping-intervals/', approach: 'Sort + greedy count', patternId: null },
      { id: 'meeting-rooms-ii', title: 'Meeting Rooms II', number: 253, difficulty: 'Medium', url: 'https://leetcode.com/problems/meeting-rooms-ii/', approach: 'Sort + min-heap of ends', patternId: null },
      { id: 'meeting-rooms-iii', title: 'Meeting Rooms III', number: 2402, difficulty: 'Hard', url: 'https://leetcode.com/problems/meeting-rooms-iii/', approach: 'Two heaps (avail + busy)', patternId: null },
      { id: 'minimum-interval-to-include-each-query', title: 'Minimum Interval to Include Each Query', number: 1851, difficulty: 'Hard', url: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/', approach: 'Sort + min-heap offline', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 17. MATH & GEOMETRY (13)
  // ──────────────────────────────────────────────────────────
  {
    id: 'math-geometry',
    title: 'Math & Geometry',
    subtitle: '13 problems',
    description: 'Number theory, matrix manipulation, base conversion, and geometric predicates.',
    problems: [
      { id: 'excel-sheet-column-title', title: 'Excel Sheet Column Title', number: 168, difficulty: 'Easy', url: 'https://leetcode.com/problems/excel-sheet-column-title/', approach: 'Base-26 conversion', patternId: null },
      { id: 'greatest-common-divisor-of-strings', title: 'Greatest Common Divisor of Strings', number: 1071, difficulty: 'Easy', url: 'https://leetcode.com/problems/greatest-common-divisor-of-strings/', approach: 'Euclidean on strings', patternId: 'euclidean-gcd' },
      { id: 'transpose-matrix', title: 'Transpose Matrix', number: 867, difficulty: 'Easy', url: 'https://leetcode.com/problems/transpose-matrix/', approach: 'Swap [i][j] ↔ [j][i]', patternId: null },
      { id: 'happy-number', title: 'Happy Number', number: 202, difficulty: 'Easy', url: 'https://leetcode.com/problems/happy-number/', approach: "Floyd's cycle on digits", patternId: null },
      { id: 'plus-one', title: 'Plus One', number: 66, difficulty: 'Easy', url: 'https://leetcode.com/problems/plus-one/', approach: 'Right-to-left carry', patternId: null },
      { id: 'roman-to-integer', title: 'Roman to Integer', number: 13, difficulty: 'Easy', url: 'https://leetcode.com/problems/roman-to-integer/', approach: 'Value map + subtract pattern', patternId: null },
      { id: 'insert-greatest-common-divisors-in-linked-list', title: 'Insert Greatest Common Divisors in Linked List', number: 2807, difficulty: 'Medium', url: 'https://leetcode.com/problems/insert-greatest-common-divisors-in-linked-list/', approach: 'Euclidean per adjacent pair', patternId: 'euclidean-gcd' },
      { id: 'rotate-image', title: 'Rotate Image', number: 48, difficulty: 'Medium', url: 'https://leetcode.com/problems/rotate-image/', approach: 'Four-way swap', patternId: null },
      { id: 'spiral-matrix', title: 'Spiral Matrix', number: 54, difficulty: 'Medium', url: 'https://leetcode.com/problems/spiral-matrix/', approach: 'Four pointers', patternId: null },
      { id: 'set-matrix-zeroes', title: 'Set Matrix Zeroes', number: 73, difficulty: 'Medium', url: 'https://leetcode.com/problems/set-matrix-zeroes/', approach: 'Row/col flags + in-place', patternId: null },
      { id: 'powx-n', title: 'Pow(x, n)', number: 50, difficulty: 'Medium', url: 'https://leetcode.com/problems/powx-n/', approach: 'Fast exponentiation', patternId: 'fast-power' },
      { id: 'multiply-strings', title: 'Multiply Strings', number: 43, difficulty: 'Medium', url: 'https://leetcode.com/problems/multiply-strings/', approach: 'Grade-school multiplication', patternId: null },
      { id: 'detect-squares', title: 'Detect Squares', number: 2013, difficulty: 'Medium', url: 'https://leetcode.com/problems/detect-squares/', approach: 'Hash map + count', patternId: null },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 18. BIT MANIPULATION (10)
  // ──────────────────────────────────────────────────────────
  {
    id: 'bit-manipulation',
    title: 'Bit Manipulation',
    subtitle: '10 problems',
    description: 'XOR tricks, bit counting, and bitwise arithmetic.',
    problems: [
      { id: 'single-number', title: 'Single Number', number: 136, difficulty: 'Easy', url: 'https://leetcode.com/problems/single-number/', approach: 'XOR all', patternId: null },
      { id: 'number-of-1-bits', title: 'Number of 1 Bits', number: 191, difficulty: 'Easy', url: 'https://leetcode.com/problems/number-of-1-bits/', approach: 'n & (n-1) loop', patternId: null },
      { id: 'counting-bits', title: 'Counting Bits', number: 338, difficulty: 'Easy', url: 'https://leetcode.com/problems/counting-bits/', approach: 'DP count[i>>1] + (i&1)', patternId: null },
      { id: 'add-binary', title: 'Add Binary', number: 67, difficulty: 'Easy', url: 'https://leetcode.com/problems/add-binary/', approach: 'Bit-by-bit with carry', patternId: null },
      { id: 'reverse-bits', title: 'Reverse Bits', number: 190, difficulty: 'Easy', url: 'https://leetcode.com/problems/reverse-bits/', approach: 'Shift accumulate', patternId: null },
      { id: 'missing-number', title: 'Missing Number', number: 268, difficulty: 'Easy', url: 'https://leetcode.com/problems/missing-number/', approach: 'XOR or sum diff', patternId: null },
      { id: 'sum-of-two-integers', title: 'Sum of Two Integers', number: 371, difficulty: 'Medium', url: 'https://leetcode.com/problems/sum-of-two-integers/', approach: 'Bitwise add with carry', patternId: null },
      { id: 'reverse-integer', title: 'Reverse Integer', number: 7, difficulty: 'Medium', url: 'https://leetcode.com/problems/reverse-integer/', approach: 'Pop / append digits, int32 check', patternId: null },
      { id: 'bitwise-and-of-numbers-range', title: 'Bitwise AND of Numbers Range', number: 201, difficulty: 'Medium', url: 'https://leetcode.com/problems/bitwise-and-of-numbers-range/', approach: 'Common prefix of m, n', patternId: null },
      { id: 'minimum-array-end', title: 'Minimum Array End', number: 3133, difficulty: 'Medium', url: 'https://leetcode.com/problems/minimum-array-end/', approach: 'Set bits after n-1', patternId: null },
    ],
  },
];

// ──────────────────────────────────────────────────────────
// OVERVIEW
// ──────────────────────────────────────────────────────────
export const neetcodeOverview = {
  id: 'neetcode-250',
  title: 'NeetCode 250',
  subtitle: '18 categories · 250 curated problems',
  introduction:
    'NeetCode 250 is an expansion of NeetCode 150: the same 18 categories, plus ~100 extra problems for deeper coverage of each pattern. The ordering within each category moves from easy warmups to hard archetypes. Each problem has a one-line approach hint; some link to your pattern library for the full template and alignment notes.',
  stats: {
    total: 250,
    categories: 18,
    easy: 60,
    medium: 155,
    hard: 35,
  },
  studyStrategy: [
    'Work categories in order — each builds on the previous (Arrays → Two Pointers → Sliding Window → Stack → Binary Search → ... → DP → Greedy → Intervals → Math → Bits).',
    'Within a category, solve the first Easy to warm up, then the Mediums, then the Hard.',
    'If you get stuck for >30 minutes, read the approach hint, then attempt again before opening the solution.',
    'Spend more time on Backtracking, Graphs, and DP — they have the highest ROI in interviews.',
    'Re-solve problems you got wrong after 3 days, then after 10 days (spaced repetition).',
    'For every problem, articulate the pattern out loud in one sentence before coding.',
  ],
  categoryNotes: [
    { id: 'arrays-and-hashing', note: 'Foundation for everything else. Do not skip Design HashSet/Map or Range Sum 2D.' },
    { id: 'two-pointers', note: 'Sorting is often the first step. If you need O(1) space, think two pointers.' },
    { id: 'sliding-window', note: 'Window state is usually a Map or an integer count. Do not forget to shrink when invalid.' },
    { id: 'stack', note: 'Monotonic stack appears in 5+ problems here. Learn it once, recognize it everywhere.' },
    { id: 'binary-search', note: 'Half of these are "binary search on answer" — you binary-search a feasible range, not an index.' },
    { id: 'linked-list', note: 'LRU Cache and LFU Cache link to your pattern library. Do not skip their O(1) analysis.' },
    { id: 'trees', note: 'Most solutions are recursive DFS. Track the return type of the recursive call before writing code.' },
    { id: 'heap-priority-queue', note: 'Top-k and scheduling are the two shapes. Python heapq or JS priority queue needed.' },
    { id: 'backtracking', note: 'Draw the decision tree on paper before coding. Every backtracking solution has the same 3 lines: choose / recurse / unchooose.' },
    { id: 'tries', note: 'Only 4 problems but a common interview ask. Implement Trie from scratch twice.' },
    { id: 'graphs', note: 'BFS on grids and topological sort dominate. Union-find is a recurring secondary approach.' },
    { id: 'advanced-graphs', note: 'Dijkstra, Bellman-Ford, MST — know which one applies to which edge-weight scenario.' },
    { id: '1d-dp', note: 'The recurrence is the whole problem. Write it down in words first, then translate.' },
    { id: '2d-dp', note: 'Grid DP and string DP are the two main shapes. Learn to recognize them from constraints.' },
    { id: 'greedy', note: 'Greedy is often an optimization on DP. If you can prove the local decision dominates, it is greedy.' },
    { id: 'intervals', note: 'Sort by start, sort by end, or use a min-heap — the three interval patterns cover every problem here.' },
    { id: 'math-geometry', note: 'Links to your math-geometry pattern library: GCD, fast power, combinatorics. Check the pattern links.' },
    { id: 'bit-manipulation', note: 'n & (n-1), n & -n, and XOR are the three bit idioms you need. Learn them cold.' },
  ],
  commonMistakes: [
    'Jumping to Hard before finishing all Easy in the category.',
    'Reading the solution without trying for 30 minutes.',
    'Skipping the "design" problems (LRU, LFU, Trie, Time-Based KV) — they are frequently asked.',
    'Not implementing the pattern from scratch — copying from solution is not learning.',
    'Forgetting to re-solve after 3 days.',
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/' },
    { level: 'Medium', title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/' },
    { level: 'Medium', title: 'Longest Substring Without Repeating Characters', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
  ],
};