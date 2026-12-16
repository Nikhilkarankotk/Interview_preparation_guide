import { attachImplementations } from './attachImplementations';

// ============================================================
// LINKED LISTS — Pattern Overview
// ============================================================
export const linkedListsOverview = {
  id: 'linked-lists',
  title: 'Linked Lists',
  subtitle: 'Pointer manipulation, two-pointer patterns, and sequence construction',
  introduction:
    'A linked list is a chain of nodes connected by pointers. It shines when you need O(1) insertion/deletion given a node reference, and when the problem is about rearranging, merging, or detecting structural properties (cycles, palindromes, intersections).',
  coreConcept: {
    what: 'A linear structure where each node holds a value and a reference to the next node.',
    why: 'Pointer-based structure enables in-place reversal, merging, and cycle detection without extra array allocation.',
    when: 'The problem mentions linked list, node rearrangement, merging sequences, cycle, middle, palindrome, or deep copy.',
  },
  recognitionClues: [
    '"reverse" / "reverse in groups"',
    '"middle" / "cycle" / "entry point"',
    '"merge sorted lists" / "merge k lists"',
    '"reorder" / "palindrome"',
    '"intersection" / "deep copy with random pointer"',
    '"sort linked list"',
  ],
  importantProperties: [
    'Dummy node eliminates head-edge-case special handling.',
    'Fast & slow pointers solve middle, cycle, and nth-from-end in one pass.',
    'Always save `next` before mutating any pointer.',
    'O(1) extra space is often achievable and expected.',
  ],
  triageTable: [
    { clue: 'Find middle', pattern: 'Fast & Slow Pointer' },
    { clue: 'Cycle / loop', pattern: 'Floyd Tortoise & Hare' },
    { clue: 'Cycle entry', pattern: 'Floyd + reset one pointer to head' },
    { clue: 'Reverse all', pattern: 'Three-pointer flip' },
    { clue: 'Reverse in k-groups', pattern: 'Reverse + recursive/iterative group stitching' },
    { clue: 'Merge two sorted', pattern: 'Dummy + tail, compare heads' },
    { clue: 'Merge k sorted', pattern: 'Heap + merge two, or divide & conquer' },
    { clue: 'Remove nth from end', pattern: 'Dummy + fast N+1 ahead' },
    { clue: 'Palindrome', pattern: 'Middle + reverse second half + compare' },
    { clue: 'Reorder / fold', pattern: 'Middle + reverse second half + interleave' },
    { clue: 'Intersection', pattern: 'Align lengths, then move together' },
    { clue: 'Sort in O(n log n)', pattern: 'Merge sort on linked list' },
    { clue: 'Deep copy with random', pattern: 'HashMap or interleaving' },
  ],
};

// ============================================================
// A. POINTER MANIPULATION BASICS
// ============================================================

// ------------------------------------------------------------
// A1. REVERSE LINKED LIST — The Pointer Flip
// ------------------------------------------------------------
export const reverseLinkedList = {
  id: 'reverse-linked-list',
  patternId: 'linked-lists',
  title: 'Reverse Linked List',
  subtitle: 'The Pointer Flip',
  type: 'reverse-linked-list',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Reverse the direction of every `next` pointer in the list.',
    why: 'Maintaining prev, curr, next lets us flip each pointer without losing the remaining list. prev always points to the already-reversed prefix; curr is the first unprocessed node.',
    when: 'Need full reversal, reversal of a sublist, or reversal as a subroutine (palindrome, reorder, K-group).',
    properties: [
      'Iterative: O(N) time, O(1) space.',
      'Recursive: O(N) time, O(N) stack space.',
      'Invariant: all nodes before curr are already reversed; all nodes from curr onward are untouched.',
    ],
  },

  recognitionSignals: [
    { clue: '"reverse the linked list"', action: 'Iterative three-pointer flip' },
    { clue: '"reverse between positions m and n"', action: 'Dummy + sublist reverse (Reverse II)' },
    { clue: '"reverse nodes in k-group"', action: 'Reverse + group stitching (see A2)' },
  ],

  steps: [
    {
      id: 0,
      title: 'Initial State',
      explanation: 'prev = null (head will become tail, so its next must be null). curr = head (node 1).',
      state: { nodes: [1, 2, 3, 4], prev: null, curr: 0, next: null, action: 'prev = null, curr = 1' },
    },
    {
      id: 1,
      title: 'Node 1: Save Next',
      explanation: 'Save curr.next (node 2) before mutating any pointer. WHY: without saving, flipping node 1 would sever access to nodes 2–4.',
      state: { nodes: [1, 2, 3, 4], prev: null, curr: 0, next: 1, action: 'save next = 2' },
    },
    {
      id: 2,
      title: 'Node 1: Flip Pointer',
      explanation: 'curr.next = prev. Node 1 now points to null. This is the reversal operation for this node.',
      state: { nodes: [1, 2, 3, 4], prev: null, curr: 0, next: 1, action: '1 -> null' },
    },
    {
      id: 3,
      title: 'Node 1: Advance prev and curr',
      explanation: 'prev = curr (node 1); curr = saved next (node 2). The reversed prefix is now [1], unprocessed suffix is [2,3,4].',
      state: { nodes: [1, 2, 3, 4], prev: 0, curr: 1, next: null, action: 'prev = 1, curr = 2' },
    },
    {
      id: 4,
      title: 'Node 2: Save Next → Flip → Advance',
      explanation: 'next = 3; 2.next = 1; prev = 2; curr = 3.',
      state: { nodes: [1, 2, 3, 4], prev: 1, curr: 2, next: null, action: '2 -> 1; prev = 2, curr = 3' },
    },
    {
      id: 5,
      title: 'Node 3: Save Next → Flip → Advance',
      explanation: 'next = 4; 3.next = 2; prev = 3; curr = 4.',
      state: { nodes: [1, 2, 3, 4], prev: 2, curr: 3, next: null, action: '3 -> 2; prev = 3, curr = 4' },
    },
    {
      id: 6,
      title: 'Node 4: Save Next → Flip → Advance',
      explanation: 'next = null; 4.next = 3; prev = 4; curr = null. Loop terminates.',
      state: { nodes: [1, 2, 3, 4], prev: 3, curr: null, next: null, action: '4 -> 3; prev = 4, curr = null' },
    },
    {
      id: 7,
      title: 'Finish',
      explanation: 'curr is null. prev points to node 4, the new head. All next pointers have been flipped exactly once.',
      state: { nodes: [1, 2, 3, 4], prev: 3, curr: null, next: null, action: 'return prev (4)', found: true },
    },
  ],

  jsCode: `function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next; // save
    curr.next = prev;       // flip
    prev = curr;            // advance prev
    curr = next;            // advance curr
  }
  return prev;
}`,

  javaCode: `public ListNode reverseList(ListNode head) {
  ListNode prev = null, curr = head;
  while (curr != null) {
    ListNode next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,

  variants: [
    { name: 'Reverse Linked List II (m..n)', idea: 'Dummy + locate pre-node at m-1, reverse sublist, reconnect.' },
    { name: 'Reverse K-Group', idea: 'Reverse each k-block; stitch using dummy or recursion (see A2).' },
  ],

  commonMistakes: [
    { title: 'Losing the rest of the list', detail: 'If you do curr.next = prev before saving curr.next, nodes 2..n become unreachable.' },
    { title: 'Returning head instead of prev', detail: 'After the loop, head points to the old first node (now tail). The new head is prev.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'One pass, three pointers.' },

  representativeProblems: [
    { level: 'Easy', title: 'Reverse Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' },
    { level: 'Medium', title: 'Reverse Linked List II', url: 'https://leetcode.com/problems/reverse-linked-list-ii/' },
    { level: 'Hard', title: 'Reverse Nodes in k-Group', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },
  ],

  triage: 'Input is a linked list, output is the same list in reverse order → three-pointer flip. If partial/grouped reversal, see Reverse II / K-Group.',
};

// ------------------------------------------------------------
// A2. REVERSE K-GROUP — Group-wise Reversal
// ------------------------------------------------------------
export const reverseKGroup = {
  id: 'reverse-k-group',
  patternId: 'linked-lists',
  title: 'Reverse Nodes in k-Group',
  subtitle: 'Group-wise Reversal with Stitching',
  type: 'reverse-k-group',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Reverse the list in consecutive groups of k nodes; any leftover group with fewer than k nodes remains in original order.',
    why: 'First find whether k nodes exist ahead; if yes, reverse that block and stitch it to the previously processed part using a dummy/tail. Recursion or iteration over groups works.',
    when: 'Problem says "reverse in groups of k", "every k nodes", or "block reversal".',
    properties: [
      'Dummy node simplifies stitching the first group.',
      'Each block reversal is the same three-pointer flip from A1.',
      'Total time O(N), space O(1) iterative or O(N/k) recursive.',
    ],
  },

  recognitionSignals: [
    { clue: '"reverse nodes in k-group"', action: 'Block reverse + stitch' },
    { clue: '"reverse every k nodes"', action: 'Same pattern, handle tail < k' },
  ],

  jsCode: `function reverseKGroup(head, k) {
  const dummy = { next: head };
  let groupPrev = dummy;

  while (true) {
    // 1. Find kth node from groupPrev
    let kth = groupPrev;
    for (let i = 0; i < k && kth; i++) kth = kth.next;
    if (!kth) break; // fewer than k nodes left

    const groupNext = kth.next;
    // 2. Reverse groupPrev.next .. kth
    let prev = groupNext;
    let curr = groupPrev.next;
    while (curr !== groupNext) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    // 3. Stitch: groupPrev.next is now the old kth (new head of reversed block)
    const newGroupHead = groupPrev.next;
    groupPrev.next = prev; // prev is the new head (old kth)
    groupPrev = newGroupHead; // advance to tail of reversed block
  }
  return dummy.next;
}`,

  variants: [
    { name: 'k = 2', idea: 'Pairwise swap.' },
    { name: 'Reverse alternate k nodes', idea: 'Reverse group, skip next group, reverse next.' },
  ],

  commonMistakes: [
    { title: 'Forgetting to check k nodes exist', detail: 'If fewer than k nodes remain, leave them untouched.' },
    { title: 'Stitching incorrectly', detail: 'After reversal, the old kth becomes the new head; the old groupPrev.next becomes the new tail.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Each node is visited a constant number of times.' },

  representativeProblems: [
    { level: 'Hard', title: 'Reverse Nodes in k-Group', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },
    { level: 'Medium', title: 'Swap Nodes in Pairs', url: 'https://leetcode.com/problems/swap-nodes-in-pairs/' },
  ],

  triage: '"reverse in k-groups" or "every k nodes" → find kth, reverse block, stitch with dummy.',
};

// ============================================================
// B. FAST & SLOW POINTERS / CYCLE
// ============================================================

// ------------------------------------------------------------
// B1. MIDDLE OF LINKED LIST — The Two-Speed Walk
// ------------------------------------------------------------
export const middleOfLinkedList = {
  id: 'middle-of-linked-list',
  patternId: 'linked-lists',
  title: 'Middle of the Linked List',
  subtitle: 'The Two-Speed Walk',
  type: 'middle-of-linked-list',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Return the middle node. If two middles exist, return the second.',
    why: 'Slow moves 1 step, fast moves 2 steps. When fast reaches the end, slow has covered half the distance and sits on the middle.',
    when: 'Finding midpoint for palindrome, reorder, merge sort, or split operations.',
    properties: [
      'O(N) time, O(1) space, one pass.',
      'Stop condition: fast && fast.next.',
      'For even length, slow lands on the second middle (right-middle).',
    ],
  },

  recognitionSignals: [
    { clue: '"middle node"', action: 'Slow 1 step, fast 2 steps' },
    { clue: '"split list into two halves"', action: 'Find middle, then detach' },
    { clue: '"palindrome" / "reorder"', action: 'Middle is a subroutine' },
  ],

  steps: [
    { id: 0, title: 'Init', explanation: 'slow = head (1), fast = head (1).', state: { nodes: [1, 2, 3, 4, 5], slow: 0, fast: 0, action: 'slow=1, fast=1' } },
    { id: 1, title: 'Move', explanation: 'slow→2, fast→3.', state: { nodes: [1, 2, 3, 4, 5], slow: 1, fast: 2, action: 'slow=2, fast=3' } },
    { id: 2, title: 'Move', explanation: 'slow→3, fast→5.', state: { nodes: [1, 2, 3, 4, 5], slow: 2, fast: 4, action: 'slow=3, fast=5' } },
    { id: 3, title: 'Stop', explanation: 'fast.next is null → stop. slow is at 3 (middle).', state: { nodes: [1, 2, 3, 4, 5], slow: 2, fast: 4, action: 'return 3', found: true } },
  ],

  jsCode: `function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}`,

  variants: [
    { name: 'Delete middle node', idea: 'Track prev of slow; prev.next = slow.next (Striver A2Z).' },
    { name: 'Even-length first middle', idea: 'Stop when fast.next && fast.next.next.' },
  ],

  commonMistakes: [
    { title: 'Wrong loop condition', detail: 'Use `fast && fast.next` for second-middle; `fast.next && fast.next.next` for first-middle.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Fast traverses the list once.' },

  representativeProblems: [
    { level: 'Easy', title: 'Middle of the Linked List', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
    { level: 'Medium', title: 'Delete the Middle Node', url: 'https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/' },
  ],

  triage: '"middle" → slow 1, fast 2. Stop when fast or fast.next is null.',
};

// ------------------------------------------------------------
// B2. CYCLE DETECTION — Floyd's Tortoise & Hare
// ------------------------------------------------------------
export const cycleDetection = {
  id: 'cycle-detection',
  patternId: 'linked-lists',
  title: 'Linked List Cycle',
  subtitle: "Floyd's Tortoise & Hare",
  type: 'cycle-detection',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Determine whether the list contains a cycle.',
    why: 'If a cycle exists, the fast pointer eventually enters it and laps the slow pointer; they meet inside the cycle. If no cycle, fast reaches null.',
    when: 'Problem says "cycle", "loop", or asks about infinite traversal.',
    properties: [
      'O(N) time, O(1) space.',
      'Meeting is guaranteed inside the cycle if one exists.',
      'Works on any linked structure with a single next pointer.',
    ],
  },

  recognitionSignals: [
    { clue: '"does the list have a cycle?"', action: 'Floyd fast/slow' },
    { clue: '"find cycle entry"', action: 'Floyd + reset one pointer to head (B3)' },
    { clue: '"infinite loop?"', action: 'Cycle detection' },
  ],

  steps: [
    { id: 0, title: 'Init', explanation: 'slow = head, fast = head. List: 1→2→3→4→2 (cycle at 2).', state: { nodes: [1, 2, 3, 4], slow: 0, fast: 0, action: 'slow=1, fast=1' } },
    { id: 1, title: 'Move', explanation: 'slow→2, fast→3.', state: { nodes: [1, 2, 3, 4], slow: 1, fast: 2, action: 'slow=2, fast=3' } },
    { id: 2, title: 'Move', explanation: 'slow→3, fast→2 (fast wraps into cycle).', state: { nodes: [1, 2, 3, 4], slow: 2, fast: 1, action: 'slow=3, fast=2' } },
    { id: 3, title: 'Move', explanation: 'slow→4, fast→4. slow === fast → cycle found.', state: { nodes: [1, 2, 3, 4], slow: 3, fast: 3, action: 'meet at 4 → true', found: true } },
  ],

  jsCode: `function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,

  variants: [
    { name: 'Find cycle length', idea: 'After meeting, keep one pointer fixed and walk the other around the cycle until they meet again.' },
    { name: 'Remove cycle', idea: 'After meeting, find entry, then set prev.next = null.' },
  ],

  commonMistakes: [
    { title: 'Accessing fast.next without null-check', detail: 'Always check `fast && fast.next` before doing `fast.next.next`.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Fast pointer visits each node at most twice.' },

  representativeProblems: [
    { level: 'Easy', title: 'Linked List Cycle', url: 'https://leetcode.com/problems/linked-list-cycle/' },
    { level: 'Medium', title: 'Linked List Cycle II', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
  ],

  triage: '"cycle?" → slow 1, fast 2; if they meet → true.',
};

// ------------------------------------------------------------
// B3. CYCLE ENTRY — Floyd + Reset
// ------------------------------------------------------------
export const cycleEntry = {
  id: 'cycle-entry',
  patternId: 'linked-lists',
  title: 'Linked List Cycle II',
  subtitle: 'Floyd + Reset to Head',
  type: 'cycle-entry',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Return the node where the cycle begins, or null if no cycle.',
    why: 'After slow and fast meet, reset one pointer to head and move both one step at a time. They meet at the cycle entry. This follows from the distance relationship: head-to-entry = entry-to-meeting-point (mod cycle length).',
    when: 'Problem asks for "where the cycle starts" or "first node of the loop".',
    properties: [
      'Same O(N) time, O(1) space as detection.',
      'Meeting point is not necessarily the entry; the reset step is required.',
    ],
  },

  recognitionSignals: [
    { clue: '"where does the cycle begin?"', action: 'Floyd meet → reset one to head → move 1:1' },
  ],

  steps: [
    { id: 0, title: 'Detect Meeting', explanation: 'Use B2 to find meeting node. Example cycle: 1→2→3→4→2 (entry = 2). Meeting at 4.', state: { nodes: [1, 2, 3, 4], slow: 3, fast: 3, action: 'meet at 4' } },
    { id: 1, title: 'Reset One Pointer', explanation: 'Set slow = head (1); keep fast at meeting node (4).', state: { nodes: [1, 2, 3, 4], slow: 0, fast: 3, action: 'slow=1, fast=4' } },
    { id: 2, title: 'Move 1:1', explanation: 'slow→2, fast→2. They meet at 2, the entry.', state: { nodes: [1, 2, 3, 4], slow: 1, fast: 1, action: 'return 2', found: true } },
  ],

  jsCode: `function detectCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      slow = head;
      while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
      }
      return slow;
    }
  }
  return null;
}`,

  commonMistakes: [
    { title: 'Returning meeting node as entry', detail: 'The meeting node may be inside the cycle, not at its entry. Always do the reset step.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Detection O(N), reset walk O(N).' },

  representativeProblems: [
    { level: 'Medium', title: 'Linked List Cycle II', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
  ],

  triage: '"cycle entry" → detect meeting, reset one to head, move both 1:1.',
};

// ============================================================
// C. DUMMY NODE + MERGE / DELETE
// ============================================================

// ------------------------------------------------------------
// C1. REMOVE NTH FROM END — The Gap
// ------------------------------------------------------------
export const removeNthNode = {
  id: 'remove-nth-node',
  patternId: 'linked-lists',
  title: 'Remove Nth Node From End',
  subtitle: 'The Gap',
  type: 'remove-nth-node',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Delete the nth node from the end in one pass.',
    why: 'If fast is n+1 steps ahead of slow, then when fast reaches null, slow is exactly one node before the target. Dummy handles removing the original head.',
    when: 'Problem says "nth from end", "remove nth", or "distance from tail".',
    properties: [
      'Dummy node makes slow land at pre-target even when target is head.',
      'Fast moves n+1 steps, not n, so slow stops BEFORE the target.',
    ],
  },

  recognitionSignals: [
    { clue: '"nth node from end"', action: 'Dummy + fast n+1 ahead' },
    { clue: '"nth to last"', action: 'Same gap technique' },
  ],

  steps: [
    { id: 0, title: 'Init', explanation: 'List: 1→2→3→4→5, n=2. dummy→1. slow = fast = dummy.', state: { nodes: [1, 2, 3, 4, 5], slow: 'D', fast: 'D', n: 2, action: 'start at dummy' } },
    { id: 1, title: 'Advance Fast n+1', explanation: 'fast moves 3 steps (n+1): D→1→2→3. Gap = 2 nodes between slow and fast (nodes 1 and 2).', state: { nodes: [1, 2, 3, 4, 5], slow: 'D', fast: 2, n: 2, action: 'fast at 3' } },
    { id: 2, title: 'Move Both', explanation: 'fast→4, slow→1.', state: { nodes: [1, 2, 3, 4, 5], slow: 0, fast: 3, n: 2, action: 'fast=4, slow=1' } },
    { id: 3, title: 'Move Both', explanation: 'fast→5, slow→2.', state: { nodes: [1, 2, 3, 4, 5], slow: 1, fast: 4, n: 2, action: 'fast=5, slow=2' } },
    { id: 4, title: 'Move Both', explanation: 'fast→null, slow→3. Stop.', state: { nodes: [1, 2, 3, 4, 5], slow: 2, fast: null, n: 2, action: 'fast=null, slow=3' } },
    { id: 5, title: 'Remove Target', explanation: 'slow.next = slow.next.next. Node 4 is removed. List: 1→2→3→5.', state: { nodes: [1, 2, 3, 5], slow: 2, fast: null, n: 2, action: '3→5', found: true } },
  ],

  jsCode: `function removeNthFromEnd(head, n) {
  const dummy = { next: head };
  let slow = dummy, fast = dummy;
  for (let i = 0; i <= n; i++) fast = fast.next;
  while (fast) {
    slow = slow.next;
    fast = fast.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}`,

  commonMistakes: [
    { title: 'Moving fast n steps instead of n+1', detail: 'Slow must stop BEFORE the target so you can skip it. n+1 creates that gap.' },
    { title: 'Not using dummy', detail: 'If n equals list length, slow would need to be before head; dummy provides that.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'One pass.' },

  representativeProblems: [
    { level: 'Medium', title: 'Remove Nth Node From End of List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
  ],

  triage: '"nth from end" → dummy, fast n+1 ahead, move both, slow.next = slow.next.next.',
};

// ------------------------------------------------------------
// C2. MERGE TWO SORTED LISTS — The Zipper
// ------------------------------------------------------------
export const mergeTwoLists = {
  id: 'merge-two-lists',
  patternId: 'linked-lists',
  title: 'Merge Two Sorted Lists',
  subtitle: 'The Zipper',
  type: 'merge-two-lists',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Splice two sorted linked lists into one sorted list.',
    why: 'Dummy + tail lets us append the smaller head without head-edge-case branches. Once one list exhausts, the other is already sorted and can be attached as-is.',
    when: 'Two sorted sequences need to become one; also a subroutine for Merge K Lists and Merge Sort on list.',
    properties: [
      'O(N+M) time, O(1) space (reuses nodes).',
      'Dummy node eliminates special-casing the first node.',
      'Stable if using <=.',
    ],
  },

  recognitionSignals: [
    { clue: '"merge two sorted lists"', action: 'Dummy + tail, compare heads' },
    { clue: '"merge k sorted"', action: 'Heap or divide & conquer using this' },
  ],

  steps: [
    { id: 0, title: 'Setup', explanation: 'L1: 1→3, L2: 2→4. dummy, tail = dummy.', state: { list1: [1, 3], list2: [2, 4], p1: 0, p2: 0, result: ['D'], action: 'dummy created' } },
    { id: 1, title: 'Compare 1 vs 2', explanation: '1 < 2 → attach 1, p1→3.', state: { list1: [1, 3], list2: [2, 4], p1: 1, p2: 0, result: ['D', 1], action: 'attach 1' } },
    { id: 2, title: 'Compare 3 vs 2', explanation: '2 < 3 → attach 2, p2→4.', state: { list1: [1, 3], list2: [2, 4], p1: 1, p2: 1, result: ['D', 1, 2], action: 'attach 2' } },
    { id: 3, title: 'Compare 3 vs 4', explanation: '3 < 4 → attach 3, p1→null.', state: { list1: [1, 3], list2: [2, 4], p1: 2, p2: 1, result: ['D', 1, 2, 3], action: 'attach 3' } },
    { id: 4, title: 'Attach Leftover', explanation: 'L1 exhausted; attach L2 (4).', state: { list1: [1, 3], list2: [2, 4], p1: 2, p2: 1, result: ['D', 1, 2, 3, 4], action: 'attach 4', found: true } },
  ],

  jsCode: `function mergeTwoLists(l1, l2) {
  const dummy = { next: null };
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}`,

  variants: [
    { name: 'Merge K sorted lists', idea: 'Min-heap of heads, or divide & conquer pairwise (C3).' },
  ],

  commonMistakes: [
    { title: 'Forgetting leftover', detail: 'After the loop, one list may still have nodes; attach it directly.' },
  ],

  complexity: { time: 'O(N+M)', space: 'O(1)', explanation: 'Each node attached once.' },

  representativeProblems: [
    { level: 'Easy', title: 'Merge Two Sorted Lists', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
    { level: 'Hard', title: 'Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
  ],

  triage: '"merge two sorted" → dummy + compare heads + attach leftover.',
};

// ------------------------------------------------------------
// C3. MERGE K SORTED LISTS — Heap or Divide & Conquer
// ------------------------------------------------------------
export const mergeKSortedLists = {
  id: 'merge-k-sorted-lists',
  patternId: 'linked-lists',
  title: 'Merge k Sorted Lists',
  subtitle: 'Heap or Divide-and-Conquer',
  type: 'merge-k-sorted-lists',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Merge k sorted linked lists into one sorted list.',
    why: 'Two standard approaches: (1) min-heap of k heads, pop smallest and push its next; (2) divide and conquer pairwise merge using C2. Both achieve O(N log k).',
    when: 'Problem says "merge k sorted lists" or "merge multiple sorted sequences".',
    properties: [
      'Heap approach: O(N log k) time, O(k) space.',
      'Divide & conquer: O(N log k) time, O(log k) stack space.',
      'Heap is simpler to reason about; D&C reuses mergeTwoLists.',
    ],
  },

  recognitionSignals: [
    { clue: '"merge k sorted lists"', action: 'Min-heap of heads or divide & conquer' },
  ],

  jsCode: `// Approach 1: Min-heap (conceptual; use a library or implement heap)
function mergeKListsHeap(lists) {
  // build min-heap of (val, listIndex, node)
  // while heap not empty: pop smallest, append to result, push node.next if exists
  // return dummy.next
}

// Approach 2: Divide & Conquer
function mergeKLists(lists) {
  if (!lists.length) return null;
  function merge(a, b) { /* C2 mergeTwoLists */ }
  function divide(lo, hi) {
    if (lo === hi) return lists[lo];
    const mid = (lo + hi) >> 1;
    return merge(divide(lo, mid), divide(mid + 1, hi));
  }
  return divide(0, lists.length - 1);
}`,

  variants: [
    { name: 'Merge K sorted arrays', idea: 'Same heap/D&C idea, arrays instead of lists.' },
  ],

  commonMistakes: [
    { title: 'Using O(Nk) sequential merge', detail: 'Merging lists one by one takes O(Nk). Use heap or D&C for O(N log k).' },
  ],

  complexity: { time: 'O(N log k)', space: 'O(k) heap or O(log k) recursion', explanation: 'Each node involved in log k merges.' },

  representativeProblems: [
    { level: 'Hard', title: 'Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
  ],

  triage: '"merge k sorted" → heap of heads or divide & conquer.',
};

// ============================================================
// D. SEQUENCE CONSTRUCTION & REARRANGEMENT
// ============================================================

// ------------------------------------------------------------
// D1. REORDER LIST — Fold in Half
// ------------------------------------------------------------
export const reorderList = {
  id: 'reorder-list',
  patternId: 'linked-lists',
  title: 'Reorder List',
  subtitle: 'Middle + Reverse + Interleave',
  type: 'reorder-list',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Reorder L0→L1→…→Ln as L0→Ln→L1→L(n-1)→…',
    why: 'Find middle, reverse the second half, then interleave the first half and the reversed second half. Each step is a known subroutine: B1 + A1 + zipper merge.',
    when: 'Problem says "reorder", "fold", or "zigzag" a linked list.',
    properties: [
      'O(N) time, O(1) space.',
      'Three phases: middle, reverse second half, interleave.',
      'Interleave must handle odd/even length carefully.',
    ],
  },

  recognitionSignals: [
    { clue: '"reorder list"', action: 'Middle + reverse second half + interleave' },
    { clue: '"fold" / "zigzag"', action: 'Same three-phase' },
  ],

  jsCode: `function reorderList(head) {
  if (!head || !head.next) return;
  // 1. Middle (slow stops at second middle)
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  // 2. Reverse second half
  let prev = null, curr = slow.next;
  slow.next = null; // cut
  while (curr) { const next = curr.next; curr.next = prev; prev = curr; curr = next; }
  // 3. Interleave
  let first = head, second = prev;
  while (second) {
    const tmp1 = first.next, tmp2 = second.next;
    first.next = second; second.next = tmp1;
    first = tmp1; second = tmp2;
  }
}`,

  commonMistakes: [
    { title: 'Not cutting before reversing', detail: 'Set slow.next = null before reversing the second half to avoid crossing into the first half.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Each phase is linear.' },

  representativeProblems: [
    { level: 'Medium', title: 'Reorder List', url: 'https://leetcode.com/problems/reorder-list/' },
  ],

  triage: '"reorder/fold" → middle + reverse second half + interleave.',
};

// ------------------------------------------------------------
// D2. PALINDROME LINKED LIST — Middle + Reverse + Compare
// ------------------------------------------------------------
export const palindromeLinkedList = {
  id: 'palindrome-linked-list',
  patternId: 'linked-lists',
  title: 'Palindrome Linked List',
  subtitle: 'Middle + Reverse + Compare',
  type: 'palindrome-linked-list',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Check whether the list reads the same forward and backward.',
    why: 'Find middle, reverse the second half, then compare first half with reversed second half. Optionally restore the list afterward.',
    when: 'Problem says "palindrome" on a linked list.',
    properties: [
      'O(N) time, O(1) space.',
      'Uses B1 (middle) + A1 (reverse) + compare.',
      'Can avoid restoration if problem does not require it.',
    ],
  },

  recognitionSignals: [
    { clue: '"palindrome linked list"', action: 'Middle + reverse second half + compare' },
  ],

  jsCode: `function isPalindrome(head) {
  if (!head || !head.next) return true;
  // middle
  let slow = head, fast = head;
  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }
  // reverse second half (slow.next .. end)
  let prev = null, curr = slow.next;
  while (curr) { const next = curr.next; curr.next = prev; prev = curr; curr = next; }
  // compare
  let p1 = head, p2 = prev;
  while (p2) {
    if (p1.val !== p2.val) return false;
    p1 = p1.next; p2 = p2.next;
  }
  return true;
}`,

  commonMistakes: [
    { title: 'Using first-middle for odd length', detail: 'For palindrome comparison, slow should be at the node before the second half; the loop condition above achieves that.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Three linear passes.' },

  representativeProblems: [
    { level: 'Easy', title: 'Palindrome Linked List', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
  ],

  triage: '"palindrome" → find middle, reverse second half, compare halves.',
};

// ------------------------------------------------------------
// D3. ADD TWO NUMBERS — Elementary School Addition
// ------------------------------------------------------------
export const addTwoNumbers = {
  id: 'add-two-numbers',
  patternId: 'linked-lists',
  title: 'Add Two Numbers',
  subtitle: 'Elementary School Addition on Linked Lists',
  type: 'add-two-numbers',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Add two reversed-order digit lists, returning the sum as a reversed-order list.',
    why: 'Head = least significant digit. A dummy + carry variable lets us build the result column by column.',
    when: 'Digits are stored in reverse order (or forward, with stack/reverse preprocessing).',
    properties: [
      'Loop while l1 || l2 || carry.',
      'Final carry of 1 requires one extra node.',
      'Do not mutate inputs.',
    ],
  },

  recognitionSignals: [
    { clue: '"add two numbers as linked lists"', action: 'Dummy + carry, column-wise addition' },
    { clue: '"digits in reverse order"', action: 'Directly compatible with head-first addition' },
  ],

  steps: [
    { id: 0, title: 'Init', explanation: 'l1 = 2→4→3 (342), l2 = 5→6→4 (465). dummy, carry=0.', state: { nodes: [], action: 'carry=0' } },
    { id: 1, title: 'Column 1', explanation: '2+5+0=7, digit 7, carry 0.', state: { nodes: [7], action: 'append 7' } },
    { id: 2, title: 'Column 2', explanation: '4+6+0=10, digit 0, carry 1.', state: { nodes: [7, 0], action: 'append 0, carry=1' } },
    { id: 3, title: 'Column 3', explanation: '3+4+1=8, digit 8, carry 0. Both exhausted.', state: { nodes: [7, 0, 8], action: 'append 8', found: true } },
  ],

  jsCode: `function addTwoNumbers(l1, l2) {
  const dummy = { next: null };
  let tail = dummy, carry = 0;
  while (l1 || l2 || carry) {
    const v1 = l1 ? l1.val : 0;
    const v2 = l2 ? l2.val : 0;
    const sum = v1 + v2 + carry;
    carry = Math.floor(sum / 10);
    tail.next = { val: sum % 10, next: null };
    tail = tail.next;
    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }
  return dummy.next;
}`,

  commonMistakes: [
    { title: 'Forgetting final carry', detail: '999 + 1 needs a new leading 1 node.' },
    { title: 'Not handling different lengths', detail: 'Treat missing node as contributing 0.' },
  ],

  complexity: { time: 'O(max(N,M))', space: 'O(max(N,M))', explanation: 'One pass over the longer list plus carry.' },

  representativeProblems: [
    { level: 'Medium', title: 'Add Two Numbers', url: 'https://leetcode.com/problems/add-two-numbers/' },
    { level: 'Medium', title: 'Add Two Numbers II', url: 'https://leetcode.com/problems/add-two-numbers-ii/' },
  ],

  triage: '"add digits as linked lists" → dummy + carry, loop while any input or carry remains.',
};

// ============================================================
// E. DEEP COPY / NONLINEAR REFERENCES
// ============================================================

// ------------------------------------------------------------
// E1. COPY RANDOM POINTER — HashMap or Interleaving
// ------------------------------------------------------------
export const copyRandomPointer = {
  id: 'copy-random-pointer',
  patternId: 'linked-lists',
  title: 'Copy List with Random Pointer',
  subtitle: 'Deep Copy with HashMap or Interleaving',
  type: 'copy-random-pointer',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Deep-copy a list where each node has next and random pointers.',
    why: 'HashMap: pass 1 creates all clones and maps original→clone; pass 2 wires next and random using lookups. Interleaving: embed clones between originals, wire randoms, then separate — O(1) extra space.',
    when: 'Problem says "deep copy", "clone", or nodes have arbitrary cross-references.',
    properties: [
      'HashMap: O(N) time, O(N) space, two passes.',
      'Interleaving: O(N) time, O(1) extra space, three passes.',
      'Create all clones before wiring any pointers.',
    ],
  },

  recognitionSignals: [
    { clue: '"deep copy" / "clone" with random pointer', action: 'HashMap two-pass or interleaving' },
    { clue: '"each node has next and random"', action: 'Need mapping from original to clone' },
  ],

  steps: [
    { id: 0, title: 'Pass 1: Create Clones', explanation: 'Walk original; for each node, create new Node(val) and map original → clone. Do not wire next/random yet.', state: { nodes: [7, 13, 11, 10, 1], action: 'map all originals to clones' } },
    { id: 1, title: 'Pass 2: Wire Next', explanation: 'clone.next = map.get(original.next). If original.next is null, map.get(null) is null.', state: { nodes: [7, 13, 11, 10, 1], action: 'wire next pointers' } },
    { id: 2, title: 'Pass 2: Wire Random', explanation: 'clone.random = map.get(original.random). Null random handled automatically.', state: { nodes: [7, 13, 11, 10, 1], action: 'wire random pointers', found: true } },
  ],

  jsCode: `function copyRandomList(head) {
  if (!head) return null;
  const map = new Map();
  let curr = head;
  // Pass 1: create clones
  while (curr) {
    map.set(curr, { val: curr.val, next: null, random: null });
    curr = curr.next;
  }
  // Pass 2: wire pointers
  curr = head;
  while (curr) {
    const clone = map.get(curr);
    clone.next = map.get(curr.next) || null;
    clone.random = map.get(curr.random) || null;
    curr = curr.next;
  }
  return map.get(head);
}`,

  variants: [
    { name: 'O(1) space interleaving', idea: 'Insert clone after each original; clone.random = original.random.next; then separate.' },
    { name: 'Clone Graph', idea: 'Same HashMap idea on adjacency lists (DFS/BFS).' },
  ],

  commonMistakes: [
    { title: 'Wiring before all clones exist', detail: 'A random target clone may not have been created yet if you wire in pass 1.' },
    { title: 'Forgetting null randoms', detail: 'map.get(null) should yield null, not throw.' },
  ],

  complexity: { time: 'O(N)', space: 'O(N)', explanation: 'HashMap stores N entries; two linear passes.' },

  representativeProblems: [
    { level: 'Medium', title: 'Copy List with Random Pointer', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/' },
    { level: 'Medium', title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' },
  ],

  triage: '"deep copy with random" → HashMap two-pass (or interleaving for O(1) space).',
};

// ============================================================
// F. INTERSECTION & SORTING
// ============================================================

// ------------------------------------------------------------
// F1. INTERSECTION OF TWO LINKED LISTS — Length Alignment
// ------------------------------------------------------------
export const intersectionOfTwoLists = {
  id: 'intersection-of-two-lists',
  patternId: 'linked-lists',
  title: 'Intersection of Two Linked Lists',
  subtitle: 'Length Alignment or Two-Pointer Switch',
  type: 'intersection-of-two-lists',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Find the node at which two singly linked lists intersect (share the same tail).',
    why: 'Approach 1: compute lengths, advance the longer by the difference, then move both together. Approach 2: when a pointer reaches null, redirect it to the other head; after at most two passes they align at the intersection.',
    when: 'Problem says "intersection", "common tail", or "where they merge".',
    properties: [
      'O(N+M) time, O(1) space.',
      'Two-pointer switch trick is elegant: each pointer traverses both lists, total length equal.',
      'If no intersection, both become null simultaneously.',
    ],
  },

  recognitionSignals: [
    { clue: '"intersection of two lists"', action: 'Length alignment or two-pointer switch' },
    { clue: '"common suffix"', action: 'Same as intersection' },
  ],

  jsCode: `// Approach: two-pointer switch
function getIntersectionNode(headA, headB) {
  let a = headA, b = headB;
  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }
  return a; // null if no intersection
}`,

  commonMistakes: [
    { title: 'Comparing values instead of node references', detail: 'Intersection is by reference (same node object), not equal values.' },
  ],

  complexity: { time: 'O(N+M)', space: 'O(1)', explanation: 'Each pointer traverses at most N+M nodes.' },

  representativeProblems: [
    { level: 'Easy', title: 'Intersection of Two Linked Lists', url: 'https://leetcode.com/problems/intersection-of-two-linked-lists/' },
  ],

  triage: '"intersection/common tail" → two-pointer switch (a = a ? a.next : headB).',
};

// ------------------------------------------------------------
// F2. SORT LIST — Merge Sort on Linked List
// ------------------------------------------------------------
export const sortLinkedList = {
  id: 'sort-linked-list',
  patternId: 'linked-lists',
  title: 'Sort List',
  subtitle: 'Merge Sort on Linked List',
  type: 'sort-linked-list',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort a linked list in O(n log n) time.',
    why: 'Linked lists do not support random access, so quicksort is awkward. Merge sort is natural: split at middle (B1), recursively sort both halves, merge (C2).',
    when: 'Problem says "sort linked list" with O(n log n) requirement.',
    properties: [
      'O(N log N) time, O(log N) recursion stack (or O(1) bottom-up).',
      'Uses middle-finding + merge-two as subroutines.',
      'Stable if merge uses <=.',
    ],
  },

  recognitionSignals: [
    { clue: '"sort linked list"', action: 'Merge sort: middle split + merge two' },
    { clue: '"O(n log n) linked list sort"', action: 'Merge sort is the standard answer' },
  ],

  jsCode: `function sortList(head) {
  if (!head || !head.next) return head;
  // 1. Find middle and cut
  let slow = head, fast = head, prev = null;
  while (fast && fast.next) {
    prev = slow;
    slow = slow.next;
    fast = fast.next.next;
  }
  prev.next = null;
  // 2. Sort halves
  const left = sortList(head);
  const right = sortList(slow);
  // 3. Merge (same as C2)
  return mergeTwoLists(left, right);
}`,

  commonMistakes: [
    { title: 'Not cutting the list', detail: 'You must set prev.next = null after finding middle; otherwise recursive calls loop.' },
    { title: 'Using quicksort', detail: 'Quicksort on linked list has poor cache behavior and tricky partition; merge sort is preferred.' },
  ],

  complexity: { time: 'O(N log N)', space: 'O(log N)', explanation: 'log N recursion levels; merge is linear per level.' },

  representativeProblems: [
    { level: 'Medium', title: 'Sort List', url: 'https://leetcode.com/problems/sort-list/' },
    { level: 'Medium', title: 'Sort a Linked List of 0s, 1s, and 2s', url: 'https://leetcode.com/problems/sort-list/' /* Striver A2Z variant */ },
  ],

  triage: '"sort linked list" → merge sort: middle split, recursive sort, merge two.',
};

// ============================================================
// EXPORTS
// ============================================================
export const linkedListsSubPatterns = [
  reverseLinkedList,
  reverseKGroup,
  middleOfLinkedList,
  cycleDetection,
  cycleEntry,
  removeNthNode,
  mergeTwoLists,
  mergeKSortedLists,
  reorderList,
  palindromeLinkedList,
  addTwoNumbers,
  copyRandomPointer,
  intersectionOfTwoLists,
  sortLinkedList,
];

// attachImplementations calls can remain as in your original file for
// each new pattern; add them below in the same style.