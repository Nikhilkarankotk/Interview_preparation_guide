// ============================================================
// CYCLE DETECTION — Linked List Cycle (LC 141 + LC 142)
// ============================================================
export const cycleDetection = {
  id: 'cycle-detection',
  patternId: 'fast-slow',
  title: 'Cycle Detection',
  subtitle: 'The Tortoise and the Hare',
  type: 'cycle-detection',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Two pointers at different speeds: slow +1, fast +2. If they meet, a cycle exists. A second phase finds WHERE the cycle begins.',
    why: 'In a cycle, fast laps slow and they must collide. After collision, reset one pointer to head and advance both by 1 — they meet at the cycle entry.',
    when: 'Detect infinite loops or find cycle start in a sequence, with O(1) memory.',
    scaleInsight:
      'The invariant is pos(fast) = 2·pos(slow). On every iteration the gap (fast − slow) mod C decreases by 1, so a collision is guaranteed within C steps regardless of N. Phase 2 takes at most (head→entry) steps, which is ≤ N. So the code is identical for N=6 and N=10^6 — only the iteration count grows.',
    properties: [
      'Phase 1: collision confirms cycle.',
      'Phase 2: finder = head, both move at 1 → cycle entry.',
      'fast == null → no cycle.',
    ],
  },

  patternRecognition: {
    clues: ['Mentions "cycle", "loop", "start of loop".', 'Infinite loop risk in linked list.', 'Happy Number sequence.'],
    inputs: ['Linked List', 'Array with next pointers', 'Math sequences'],
    constraints: ['O(1) extra space (no HashSet)'],
  },

  steps: [
    {
      id: 0,
      title: 'Scenario: Corrupted Order Log',
      explanation:
        'Order log [3,2,0,-4,5,6] where node 5 links back to node 1 — infinite loop. Detect with O(1) memory. Slow & Fast start at head (node 0). Invariant at step k: slow at k, fast at 2k.',
      phase: 'detect',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 0, fast: 0, cycleStart: 1, phase: 'detect',
        action: 'Start at head.',
      },
    },
    {
      id: 1,
      title: 'Both Move',
      explanation:
        'Slow: 0→1. Fast: 0→2. Gap = 1. Fast enters the cycle first — the invariant pos(fast)=2·pos(slow) now starts closing.',
      phase: 'detect',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 1, fast: 2, cycleStart: 1, phase: 'detect',
        action: 'Slow=1, Fast=2. Gap=1.',
      },
    },
    {
      id: 2,
      title: 'Fast Laps Slow',
      explanation:
        'Slow: 1→2. Fast: 2→4. Gap = 2. Fast will never fall off — node 5 loops to node 1. Because both are inside the cycle, the gap must shrink.',
      phase: 'detect',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 2, fast: 4, cycleStart: 1, phase: 'detect',
        action: 'Slow=2, Fast=4. Gap=2.',
      },
    },
    {
      id: 3,
      title: 'Wraparound',
      explanation:
        'Slow: 2→3. Fast: 4→5→1 (wraps). Fast is at a LOWER index — it has completed a lap. The cycle length C=5, so fast wraps after 5 steps.',
      phase: 'detect',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 3, fast: 1, cycleStart: 1, phase: 'detect',
        action: 'Fast wrapped to 1.',
      },
    },
    {
      id: 4,
      title: 'Gap Closing',
      explanation:
        'Slow: 3→4. Fast: 1→3. Gap=1. Each step closes the gap by exactly 1 — collision is now guaranteed on the next iteration.',
      phase: 'detect',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 4, fast: 3, cycleStart: 1, phase: 'detect',
        action: 'Slow=4, Fast=3. Gap=1.',
      },
    },
    {
      id: 5,
      title: 'Collision (Phase 1 Done)',
      explanation:
        'Slow: 4→5. Fast: 3→5. Meet at node 5. Cycle confirmed. Now find WHERE. Math fact: dist(head→entry) ≡ dist(collision→entry) (mod C).',
      phase: 'detect',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 5, fast: 5, cycleStart: 1, phase: 'detect',
        action: 'Collision at node 5.',
      },
    },
    {
      id: 6,
      title: 'Phase 2: Finder to Head',
      explanation:
        'Place finder at head. Slow stays at collision. Advance both by 1. Because the two distances to entry are congruent mod C, they will arrive together — no extra state needed.',
      phase: 'locate',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 5, fast: 5, finder: 0, cycleStart: 1, phase: 'locate',
        action: 'finder=0, slow=5.',
      },
    },
    {
      id: 7,
      title: 'Meet at Cycle Entry',
      explanation:
        'finder: 0→1. slow: 5→1 (wraps). They meet at node 1 = cycle start. O(N) time, O(1) space. The same code works on N=6 and N=10^6.',
      phase: 'locate',
      state: {
        nodes: [
          { id: 0, val: 3, next: 1 }, { id: 1, val: 2, next: 2 },
          { id: 2, val: 0, next: 3 }, { id: 3, val: -4, next: 4 },
          { id: 4, val: 5, next: 5 }, { id: 5, val: 6, next: 1 },
        ],
        slow: 1, fast: 5, finder: 1, cycleStart: 1, phase: 'locate',
        action: 'Cycle starts at node 1!', found: true,
      },
    },
  ],

  scaleDemo: {
    input: '[1,2,3,4,5,6,7,8,9,10], tail node 7 links back to node 4 (C=4, entry=4)',
    note:
      'Same loop body, larger N. Phase 1 runs until collision; Phase 2 resets finder to head and walks both at speed 1. Only the iteration counts change.',
    trace: [
      { step: 0, slow: 0, fast: 0, note: 'start' },
      { step: 1, slow: 1, fast: 2, note: 'invariant holds' },
      { step: 2, slow: 2, fast: 4, note: 'fast enters cycle at 4' },
      { step: 3, slow: 3, fast: 6, note: 'fast laps' },
      { step: 4, slow: 4, fast: 4, note: 'collision at entry 4 (C=4)' },
      { step: 5, slow: 5, fast: 5, note: 'Phase 2: finder=0, slow=4; both +1 → finder=1, slow=5' },
      { step: 6, slow: 6, fast: 6, note: 'finder=2, slow=6' },
      { step: 7, slow: 7, fast: 7, note: 'finder=3, slow=7' },
      { step: 8, slow: 4, fast: 4, note: 'finder=4, slow=4 → meet at entry 4' },
    ],
    result: 'Cycle entry at node 4 — identical logic, larger N.',
  },

  pseudocode: `function detectCycle(head):
    slow = fast = head
    while fast != null and fast.next != null:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            finder = head
            while finder != slow:
                finder = finder.next
                slow = slow.next
            return finder
    return null`,

  javaCode: `public ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            ListNode finder = head;
            while (finder != slow) {
                finder = finder.next;
                slow = slow.next;
            }
            return finder;
        }
    }
    return null;
}`,

  cppCode: `ListNode* detectCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            ListNode* finder = head;
            while (finder != slow) {
                finder = finder->next;
                slow = slow->next;
            }
            return finder;
        }
    }
    return nullptr;
}`,

  pythonCode: `def detectCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            finder = head
            while finder != slow:
                finder = finder.next
                slow = slow.next
            return finder
    return None`,

  javaExplanation: [
    { line: 'while (fast != null && fast.next != null)', note: 'Fast checks both to avoid NPE before fast.next.next.' },
    { line: 'if (slow == fast)', note: 'Collision confirms cycle. Enter Phase 2.' },
    { line: 'ListNode finder = head;', note: 'Reset one pointer to head; the other stays at collision.' },
    { line: 'while (finder != slow)', note: 'Both at speed 1 → meet at cycle entry.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Phase 1 ≤ N steps; Phase 2 ≤ N steps; invariant is size-independent.' },

  bruteForce: { time: 'O(N)', space: 'O(N)', note: 'HashSet of visited nodes; first repeat = entry.' },

  commonMistakes: [
    { title: 'Missing fast.next null check', detail: 'fast.next.next throws NPE when fast.next is null.' },
    { title: 'Keeping fast at speed 2 in Phase 2', detail: 'Both pointers must move by 1 in Phase 2.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Linked List Cycle', url: 'https://leetcode.com/problems/linked-list-cycle/' },
    { level: 'Medium', title: 'Linked List Cycle II', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
    { level: 'Easy', title: 'Happy Number', url: 'https://leetcode.com/problems/happy-number/' },
  ],

  quickRevision: ['Phase 1: +1 vs +2 → collision.', 'Phase 2: finder=head; both +1 → entry.', 'Check fast && fast.next.', 'Invariant is N-independent.'],
};

// ============================================================
// FIND MIDDLE — LC 876
// ============================================================
export const findMiddle = {
  id: 'find-middle',
  patternId: 'fast-slow',
  title: 'Find Middle',
  subtitle: 'The Runner and the Walker',
  type: 'find-middle',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Two pointers at different speeds: fast runs 2×, slow runs 1×. When fast finishes, slow is halfway.',
    why: 'One pass — no counting, no second traversal.',
    when: 'Split list, find center, first step of Palindrome/Reorder.',
    scaleInsight:
      'Iterations = ⌊N/2⌋. Odd N → exact middle; even N → second middle. Loop body is identical for N=5, 9, 8, or 10^6 — only the iteration count changes. That is why the pattern is O(N) time, O(1) space.',
    properties: ['Slow ends at middle.', 'Even length → second middle.', 'One pass.'],
  },

  patternRecognition: {
    clues: ['"Find middle".', '"Split list".', 'L0→Ln→L1 reorder.'],
    inputs: ['Linked List'],
    constraints: ['O(N) one pass'],
  },

  steps: [
    {
      id: 0, title: 'Start at Head',
      explanation:
        'Playlist [1..9] to split for merge sort. Slow & Fast both at head (node 1). Invariant at step k: slow at k, fast at 2k.',
      state: {
        nodes: [1,2,3,4,5,6,7,8,9].map((v,i)=>({id:i,val:v,next:i<8?i+1:null})),
        slow: 0, fast: 0, action: 'Start at head.',
      },
    },
    {
      id: 1, title: 'Stride 1',
      explanation: 'Slow → 2. Fast → 3. Invariant: slow at i, fast at 2i. Fast has covered twice the ground.',
      state: {
        nodes: [1,2,3,4,5,6,7,8,9].map((v,i)=>({id:i,val:v,next:i<8?i+1:null})),
        slow: 1, fast: 2, action: 'Slow=2, Fast=3.',
      },
    },
    {
      id: 2, title: 'Stride 2',
      explanation: 'Slow → 3. Fast → 5. Still two steps ahead per iteration.',
      state: {
        nodes: [1,2,3,4,5,6,7,8,9].map((v,i)=>({id:i,val:v,next:i<8?i+1:null})),
        slow: 2, fast: 4, action: 'Slow=3, Fast=5.',
      },
    },
    {
      id: 3, title: 'Stride 3',
      explanation: 'Slow → 4. Fast → 7. Fast is approaching the tail.',
      state: {
        nodes: [1,2,3,4,5,6,7,8,9].map((v,i)=>({id:i,val:v,next:i<8?i+1:null})),
        slow: 3, fast: 6, action: 'Slow=4, Fast=7.',
      },
    },
    {
      id: 4, title: 'Fast at End → Slow is Middle',
      explanation: 'Slow → 5. Fast → 9. fast.next == null → exit. Slow is the middle. Same loop works for N=9 (exact middle) and N=8 (second middle).',
      state: {
        nodes: [1,2,3,4,5,6,7,8,9].map((v,i)=>({id:i,val:v,next:i<8?i+1:null})),
        slow: 4, fast: 8, action: 'Middle = node 5.', found: true,
      },
    },
  ],

  scaleDemo: {
    input: '[1..8] (even N) — same code should land on second middle (val 5)',
    note:
      'Even-length edge case: condition fast && fast.next exits when fast lands on the null after node 8. Slow lands on index 4 = second middle. No code change — only ⌊N/2⌋ iterations.',
    trace: [
      { step: 0, slow: 0, fast: 0, note: 'start' },
      { step: 1, slow: 1, fast: 2, note: 'invariant holds' },
      { step: 2, slow: 2, fast: 4, note: 'invariant holds' },
      { step: 3, slow: 3, fast: 6, note: 'invariant holds' },
      { step: 4, slow: 4, fast: 8, note: 'fast = null → exit; slow = index 4 (val 5) = second middle' },
    ],
    result: 'Middle = second middle. Same loop body, larger N.',
  },

  pseudocode: `function middleNode(head):
    slow = fast = head
    while fast != null and fast.next != null:
        slow = slow.next
        fast = fast.next.next
    return slow`,

  javaCode: `public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,

  cppCode: `ListNode* middleNode(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,

  pythonCode: `def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,

  javaExplanation: [
    { line: 'while (fast != null && fast.next != null)', note: 'Both checks needed before fast.next.next.' },
    { line: 'return slow;', note: 'Slow stopped at the middle (second middle when N is even).' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'N/2 iterations; O(1) pointers.' },

  bruteForce: { time: 'O(N)', space: 'O(1)', note: 'Count length (pass 1), walk to length/2 (pass 2).' },

  commonMistakes: [{ title: 'Returning fast', detail: 'Fast is null or last node; return slow.' }],

  interviewQuestions: [
    { level: 'Easy', title: 'Middle of the Linked List', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
    { level: 'Medium', title: 'Reorder List', url: 'https://leetcode.com/problems/reorder-list/' },
    { level: 'Hard', title: 'Sort List', url: 'https://leetcode.com/problems/sort-list/' },
  ],

  quickRevision: ['Slow+1, Fast+2.', 'Loop while fast && fast.next.', 'Return slow.', 'Iterations = ⌊N/2⌋.'],
};

// ============================================================
// NTH FROM END — LC 19
// ============================================================
export const nthFromEnd = {
  id: 'nth-from-end',
  patternId: 'fast-slow',
  title: 'Nth From End',
  subtitle: 'The Measuring Tape',
  type: 'nth-from-end',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Maintain a fixed gap of N+1 between fast and slow, then move both at the same speed.',
    why: 'When fast hits end, slow is right BEFORE the target node, enabling deletion.',
    when: 'Remove or find Nth node from end in one pass.',
    scaleInsight:
      'Initialization always moves fast exactly (n+1) steps — independent of N. Then the while loop runs exactly (N − n) times. So the time is O(N) and the loop body is identical for N=5, 10, or 10^6. The dummy node absorbs the "remove the head" edge case for free.',
    properties: ['Same speed.', 'Gap = N+1 so slow stops before target.', 'Dummy node handles head removal.'],
  },

  patternRecognition: {
    clues: ['"Nth from end".', '"Nth to last".', 'Unknown list length.'],
    inputs: ['Linked List'],
    constraints: ['O(N) one pass'],
  },

  steps: [
    {
      id: 0, title: 'Setup with Dummy',
      explanation:
        'List [1..6], remove 2nd-from-last (node 5). Dummy(D) at front. Fast moves N+1=3 ahead (D→1→2). Now gap is exactly n+1, and both move at speed 1.',
      state: {
        nodes: [{id:0,val:'D',next:1},
          {id:1,val:1,next:2},{id:2,val:2,next:3},{id:3,val:3,next:4},
          {id:4,val:4,next:5},{id:5,val:5,next:6},{id:6,val:6,next:null}],
        slow: 0, fast: 2, action: 'Fast moved 3 ahead (n+1=3).',
      },
    },
    {
      id: 1, title: 'Move Both',
      explanation: 'Slow: D→1. Fast: 2→3. Gap preserved (still 3). This is the measuring tape sliding along.',
      state: {
        nodes: [{id:0,val:'D',next:1},
          {id:1,val:1,next:2},{id:2,val:2,next:3},{id:3,val:3,next:4},
          {id:4,val:4,next:5},{id:5,val:5,next:6},{id:6,val:6,next:null}],
        slow: 1, fast: 3, action: 'Slow=1, Fast=3.',
      },
    },
    {
      id: 2, title: 'Keep Moving',
      explanation: 'Slow: 1→2. Fast: 3→4. Both at speed 1 — the gap never changes.',
      state: {
        nodes: [{id:0,val:'D',next:1},
          {id:1,val:1,next:2},{id:2,val:2,next:3},{id:3,val:3,next:4},
          {id:4,val:4,next:5},{id:5,val:5,next:6},{id:6,val:6,next:null}],
        slow: 2, fast: 4, action: 'Slow=2, Fast=4.',
      },
    },
    {
      id: 3, title: 'One More Step',
      explanation: 'Slow: 2→3. Fast: 4→5. Approaching the end of the tape.',
      state: {
        nodes: [{id:0,val:'D',next:1},
          {id:1,val:1,next:2},{id:2,val:2,next:3},{id:3,val:3,next:4},
          {id:4,val:4,next:5},{id:5,val:5,next:6},{id:6,val:6,next:null}],
        slow: 3, fast: 5, action: 'Slow=3, Fast=5.',
      },
    },
    {
      id: 4, title: 'Fast at End → Delete',
      explanation:
        'Slow: 3→4. Fast: 5→6. fast.next=null → exit. Slow is one BEFORE target (node 5). Unlink: slow.next = slow.next.next. Loop body same for any N — only the number of both-move iterations changes.',
      state: {
        nodes: [{id:0,val:'D',next:1},
          {id:1,val:1,next:2},{id:2,val:2,next:3},{id:3,val:3,next:4},
          {id:4,val:4,next:5},{id:5,val:5,next:6},{id:6,val:6,next:null}],
        slow: 4, fast: 6, action: 'Remove node 5.', found: true,
      },
    },
  ],

  scaleDemo: {
    input: '[1..10], n = 3 → remove 3rd-from-last (node at index 10−3 = 7, val 8)',
    note:
      'Initialization is still exactly (n+1)=4 steps. Then N − n = 10 − 3 = 7 iterations of both-move. Slow ends at index 6 — one before target 7. Unlink: node 6 .next = node 8.',
    trace: [
      { step: 0, slow: 'D', fast: 3, note: 'fast moved 4 ahead (D→1→2→3)' },
      { step: 1, slow: 1, fast: 4, note: 'both +1' },
      { step: 2, slow: 2, fast: 5, note: 'both +1' },
      { step: 3, slow: 3, fast: 6, note: 'both +1' },
      { step: 4, slow: 4, fast: 7, note: 'both +1' },
      { step: 5, slow: 5, fast: 8, note: 'both +1' },
      { step: 6, slow: 6, fast: 9, note: 'both +1' },
      { step: 7, slow: 7, fast: 10, note: 'fast.next = null → exit; slow = node 7 (one before target 8)' },
    ],
    result: 'Remove node 8 → list [1..7,9,10]. Same code, larger N.',
  },

  pseudocode: `function removeNthFromEnd(head, n):
    dummy = new Node(0)
    dummy.next = head
    slow = fast = dummy
    for i in 0..n:
        fast = fast.next
    while fast != null:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,

  javaCode: `public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode slow = dummy, fast = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next;
    while (fast != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,

  cppCode: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode* dummy = new ListNode(0);
    dummy->next = head;
    ListNode *slow = dummy, *fast = dummy;
    for (int i = 0; i <= n; i++) fast = fast->next;
    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }
    slow->next = slow->next->next;
    return dummy->next;
}`,

  pythonCode: `def removeNthFromEnd(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,

  javaExplanation: [
    { line: 'dummy.next = head;', note: 'Handles "remove head" edge case uniformly.' },
    { line: 'for (int i = 0; i <= n; i++)', note: 'Gap of N+1 (slow must stop BEFORE target).' },
    { line: 'slow.next = slow.next.next;', note: 'Skip over target.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Single pass; initialization is (n+1), loop is (N−n).' },

  bruteForce: { time: 'O(N)', space: 'O(1)', note: 'Count then walk to length-n.' },

  commonMistakes: [
    { title: 'No dummy node', detail: 'Breaks when target is head.' },
    { title: 'Gap = N', detail: 'Slow lands on target — cannot skip it. Use N+1.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Remove Nth Node From End of List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
    { level: 'Medium', title: 'Delete the Middle Node', url: 'https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/' },
  ],

  quickRevision: ['Dummy node.', 'Fast moves N+1.', 'Move both → slow before target.', 'Unlink.', 'Loop body N-independent.'],
};

// ============================================================
// HAPPY NUMBER — LC 202 (Implicit linked list)
// ============================================================
export const happyNumber = {
  id: 'happy-number',
  patternId: 'fast-slow',
  title: 'Happy Number',
  subtitle: 'Fast & Slow on Implicit Lists',
  type: 'happy-number',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Treat each number n as a node whose "next" is sumOfSquares(n). Floyd\'s cycle detection applies.',
    why: 'Every number\'s trajectory either reaches 1 or cycles. Floyd\'s detects which in O(1) space.',
    when: 'Any deterministic sequence n → f(n) → f(f(n)) → ... that may cycle.',
    scaleInsight:
      'Sequence length is bounded by digit count (log N) and collapses to a tiny cycle. The loop is still slow = next(slow), fast = next(next(fast)). Same code for n=19 (happy) and n=20 (not happy) — only the sequence values change.',
    properties: [
      'No real linked list — nodes are computed.',
      'Meet at 1 → happy.',
      'Meet elsewhere → cycle → not happy.',
    ],
  },

  patternRecognition: {
    clues: ['"Sum of squares of digits repeatedly".', 'Sequence may loop.', '"Does it reach 1?"'],
    inputs: ['Positive integer'],
    constraints: ['O(1) space'],
  },

  steps: [
    {
      id: 0, title: 'n = 19 (Happy)',
      explanation:
        'Path: 19 → 82 → 68 → 100 → 1 → 1 → … (self-cycle at 1). Start slow=19, fast=82. Invariant: fast is 2× ahead on the implicit list.',
      state: {
        nodes: [19, 82, 68, 100, 1].map((v,i)=>({id:i,val:v,next:i<4?i+1:4})),
        implicitNext: [82, 68, 100, 1, 1],
        slow: 0, fast: 1, action: 'slow=19, fast=82.',
      },
    },
    {
      id: 1, title: 'Advance',
      explanation: 'slow: 19→82. fast: 82→100 (two nexts: 82→68→100). slow=82, fast=100.',
      state: {
        nodes: [19, 82, 68, 100, 1].map((v,i)=>({id:i,val:v,next:i<4?i+1:4})),
        implicitNext: [82, 68, 100, 1, 1],
        slow: 1, fast: 3, action: 'slow=82, fast=100.',
      },
    },
    {
      id: 2, title: 'Advance',
      explanation: 'slow: 82→68. fast: 100→1. slow=68, fast=1. Fast has hit 1 — it will stay there.',
      state: {
        nodes: [19, 82, 68, 100, 1].map((v,i)=>({id:i,val:v,next:i<4?i+1:4})),
        implicitNext: [82, 68, 100, 1, 1],
        slow: 2, fast: 4, action: 'slow=68, fast=1.',
      },
    },
    {
      id: 3, title: 'Meet at 1 — Happy',
      explanation: 'slow: 68→1. fast: 1→1. Meet at 1 → return true. Same loop works for any n — only the sequence values change.',
      state: {
        nodes: [19, 82, 68, 100, 1].map((v,i)=>({id:i,val:v,next:i<4?i+1:4})),
        implicitNext: [82, 68, 100, 1, 1],
        slow: 4, fast: 4, action: 'HAPPY!', found: true,
      },
    },
  ],

  scaleDemo: {
    input: 'n = 20 (NOT happy) — path 20 → 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 (cycle length 8, none is 1)',
    note:
      'Same loop, just a longer implicit list. slow takes 1 next, fast takes 2 nexts. Collision lands inside the cycle, not at 1 → return false.',
    trace: [
      { step: 0, slow: 20, fast: 4, note: 'start' },
      { step: 1, slow: 4, fast: 37, note: 'both advanced' },
      { step: 2, slow: 16, fast: 89, note: 'both advanced' },
      { step: 3, slow: 37, fast: 42, note: 'both advanced' },
      { step: 4, slow: 58, fast: 20, note: 'fast wrapped around cycle' },
      { step: 5, slow: 89, fast: 37, note: 'gap closing' },
      { step: 6, slow: 145, fast: 89, note: 'gap closing' },
      { step: 7, slow: 42, fast: 42, note: 'collision at 42 ≠ 1 → NOT happy' },
    ],
    result: 'slow == 1 ? No → return false. Same code, larger sequence.',
  },

  pseudocode: `function sumOfSquares(n):
    total = 0
    while n > 0:
        d = n % 10
        total += d * d
        n = n / 10
    return total

function isHappy(n):
    slow = n
    fast = sumOfSquares(n)
    while slow != fast:
        slow = sumOfSquares(slow)
        fast = sumOfSquares(sumOfSquares(fast))
    return slow == 1`,

  javaCode: `public boolean isHappy(int n) {
    int slow = n, fast = sumOfSquares(n);
    while (slow != fast) {
        slow = sumOfSquares(slow);
        fast = sumOfSquares(sumOfSquares(fast));
    }
    return slow == 1;
}

private int sumOfSquares(int n) {
    int total = 0;
    while (n > 0) {
        int d = n % 10;
        total += d * d;
        n /= 10;
    }
    return total;
}`,

  cppCode: `int sumOfSquares(int n) {
    int total = 0;
    while (n > 0) { int d = n % 10; total += d * d; n /= 10; }
    return total;
}

bool isHappy(int n) {
    int slow = n, fast = sumOfSquares(n);
    while (slow != fast) {
        slow = sumOfSquares(slow);
        fast = sumOfSquares(sumOfSquares(fast));
    }
    return slow == 1;
}`,

  pythonCode: `def sum_of_squares(n):
    total = 0
    while n > 0:
        d = n % 10
        total += d * d
        n //= 10
    return total

def isHappy(n):
    slow = n
    fast = sum_of_squares(n)
    while slow != fast:
        slow = sum_of_squares(slow)
        fast = sum_of_squares(sum_of_squares(fast))
    return slow == 1`,

  javaExplanation: [
    { line: 'fast = sumOfSquares(n)', note: 'Fast starts one step ahead.' },
    { line: 'while (slow != fast)', note: 'Detect meeting point.' },
    { line: 'return slow == 1', note: 'Happy iff meeting is at 1.' },
  ],

  complexity: { time: 'O(log N)', space: 'O(1)', aux: 'O(1)', explanation: 'Sequence collapses to a small cycle; digits bound length.' },

  bruteForce: { time: 'O(log N)', space: 'O(log N)', note: 'HashSet of seen values.' },

  commonMistakes: [{ title: 'Comparing fast==1', detail: 'Check slow==fast first; then check if the meeting value is 1.' }],

  interviewQuestions: [{ level: 'Easy', title: 'Happy Number', url: 'https://leetcode.com/problems/happy-number/' }],

  quickRevision: ['sumOfSquares = next().', 'Floyd\'s detection.', 'Happy iff meeting == 1.', 'Same loop for any n.'],
};

// ============================================================
// PALINDROME LINKED LIST — LC 234
// ============================================================
export const palindromeLinkedList = {
  id: 'palindrome-linked-list',
  patternId: 'fast-slow',
  title: 'Palindrome Linked List',
  subtitle: 'Middle + Reverse + Compare',
  type: 'palindrome-linked-list',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Find middle (Fast/Slow), reverse second half in place, compare halves node-by-node.',
    why: 'O(1) space palindrome check — no arrays, no stacks.',
    when: '"Is linked list palindrome?" with O(1) space constraint.',
    scaleInsight:
      'Three linear passes: middle (⌊N/2⌋), reverse (⌊N/2⌋), compare (⌊N/2⌋). Loop on right != null because right is the shorter-or-equal half for both odd and even N. Same code for N=5, 9, 6, or 10^6.',
    properties: ['Phase 1: middle.', 'Phase 2: reverse second half.', 'Phase 3: compare halves.'],
  },

  patternRecognition: {
    clues: ['"Palindrome linked list".', '"Symmetric list".', 'O(1) space.'],
    inputs: ['Linked List'],
    constraints: ['O(N) time, O(1) space'],
  },

  steps: [
    {
      id: 0, title: 'Setup [1,2,3,4,3,2,1]',
      explanation: 'Find middle via Fast/Slow. Both start at head. Plan: locate → reverse → compare.',
      phase: 'locate',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 0, fast: 0, phase: 'locate', action: 'Start at head.',
      },
    },
    {
      id: 1, title: 'Locate Middle',
      explanation: 'Slow → 2. Fast → 4. Invariant holds: fast is 2× slow.',
      phase: 'locate',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 2, fast: 4, phase: 'locate', action: 'Slow=2, Fast=4.',
      },
    },
    {
      id: 2, title: 'Middle = Node 3',
      explanation: 'Slow → 3. Fast → 6. fast.next=null → exit. Middle = node 3 (val 4). This is the exact middle because N is odd.',
      phase: 'locate',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 3, fast: 6, phase: 'locate', action: 'Middle = node 3.',
      },
    },
    {
      id: 3, title: 'Reverse Second Half',
      explanation: 'Reverse chain from middle: 4→3→2→1 becomes 1→2→3→4. Classic prev/curr/nxt pointer flip.',
      phase: 'reverse',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 3, fast: 6, reversedFrom: 3, phase: 'reverse', action: 'Reverse nodes 3–6.',
      },
    },
    {
      id: 4, title: 'Compare Halves',
      explanation: 'left=node0, right=node6 (new head of reversed). 1 vs 1 ✓. Advance both.',
      phase: 'compare',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 0, fast: 6, reversedFrom: 3, phase: 'compare', action: '1 vs 1 ✓.',
      },
    },
    {
      id: 5, title: 'Compare 2 vs 2',
      explanation: 'left=node1, right=node5. 2 vs 2 ✓.',
      phase: 'compare',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 1, fast: 5, reversedFrom: 3, phase: 'compare', action: '2 vs 2 ✓.',
      },
    },
    {
      id: 6, title: 'Compare 3 vs 3',
      explanation: 'left=node2, right=node4. 3 vs 3 ✓.',
      phase: 'compare',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 2, fast: 4, reversedFrom: 3, phase: 'compare', action: '3 vs 3 ✓.',
      },
    },
    {
      id: 7, title: 'Compare 4 vs 4 — Palindrome',
      explanation: 'left=right=node3. All matched. PALINDROME! Loop on right != null because right is shorter-or-equal — handles odd N (right runs out first) and even N (both run out together).',
      phase: 'compare',
      state: {
        nodes: [1,2,3,4,3,2,1].map((v,i)=>({id:i,val:v,next:i<6?i+1:null})),
        slow: 3, fast: 3, reversedFrom: 3, phase: 'compare', action: 'PALINDROME!', found: true,
      },
    },
  ],

  scaleDemo: {
    input: '[1,2,3,4,5,6] (even N=6, NOT palindrome) — compare fails on first pair',
    note:
      'Even N: middle is second middle (node 3, val 4). Reverse 4→5→6 into 6→5→4. Compare: 1 vs 6 → fail immediately. Same three phases; the compare loop exits early on mismatch.',
    trace: [
      { phase: 'locate', step: 0, slow: 0, fast: 0, note: 'start' },
      { phase: 'locate', step: 1, slow: 1, fast: 2, note: 'invariant holds' },
      { phase: 'locate', step: 2, slow: 2, fast: 4, note: 'invariant holds' },
      { phase: 'locate', step: 3, slow: 3, fast: 6, note: 'fast = null → middle = index 3 (val 4, second middle)' },
      { phase: 'reverse', note: '4→5→6 becomes 6→5→4; new right head = node 5 (val 6)' },
      { phase: 'compare', step: 0, left: 0, right: 5, note: '1 vs 6 → MISMATCH → return false' },
    ],
    result: 'Not a palindrome. Same 3-phase code, larger N.',
  },

  pseudocode: `function isPalindrome(head):
    if head == null or head.next == null: return true
    slow = fast = head
    while fast != null and fast.next != null:
        slow = slow.next
        fast = fast.next.next
    prev = null
    while slow != null:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt
    left = head
    right = prev
    while right != null:
        if left.val != right.val: return false
        left = left.next
        right = right.next
    return true`,

  javaCode: `public boolean isPalindrome(ListNode head) {
    if (head == null || head.next == null) return true;
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode prev = null;
    while (slow != null) {
        ListNode nxt = slow.next;
        slow.next = prev;
        prev = slow;
        slow = nxt;
    }
    ListNode left = head, right = prev;
    while (right != null) {
        if (left.val != right.val) return false;
        left = left.next;
        right = right.next;
    }
    return true;
}`,

  cppCode: `bool isPalindrome(ListNode* head) {
    if (!head || !head->next) return true;
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode *prev = nullptr;
    while (slow) {
        ListNode* nxt = slow->next;
        slow->next = prev;
        prev = slow;
        slow = nxt;
    }
    ListNode *left = head, *right = prev;
    while (right) {
        if (left->val != right->val) return false;
        left = left->next;
        right = right->next;
    }
    return true;
}`,

  pythonCode: `def isPalindrome(head):
    if not head or not head.next:
        return True
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next
    return True`,

  javaExplanation: [
    { line: 'while (fast != null && fast.next != null)', note: 'Slow stops at middle (second middle for even N).' },
    { line: 'while (slow != null) { prev = slow; ... }', note: 'Reverses second half; prev is new head of right half.' },
    { line: 'while (right != null)', note: 'Right runs out first for odd N, both together for even N.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Three linear passes; no extra memory.' },

  bruteForce: { time: 'O(N)', space: 'O(N)', note: 'Copy to array; two-pointer check.' },

  commonMistakes: [
    { title: 'Loop while left != null', detail: 'Right runs out first; loop on right.' },
    { title: 'Forgetting 1-node list', detail: 'Return true immediately.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Palindrome Linked List', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
    { level: 'Medium', title: 'Reorder List', url: 'https://leetcode.com/problems/reorder-list/' },
  ],

  quickRevision: ['Find middle.', 'Reverse second half.', 'Compare halves.', 'Loop on right != null.'],
};

// ============================================================
// REORDER LIST — LC 143
// ============================================================
export const reorderList = {
  id: 'reorder-list',
  patternId: 'fast-slow',
  title: 'Reorder List',
  subtitle: 'Middle + Reverse + Merge',
  type: 'reorder-list',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Reorder L0→Ln→L1→Ln-1→... in-place. Same 3 phases as Palindrome, but the merge INTERLEAVES.',
    why: 'Find middle, reverse second half, then alternate nodes from both halves.',
    when: '"Reorder to alternate ends" / "Interleave two lists".',
    scaleInsight:
      'Middle loop uses fast.next && fast.next.next (NOT fast && fast.next) so slow is the LAST node of first half — giving |first| − |second| ∈ {0,1}. Then interleave loops on second != null. Same code for N=5, 7, 6, or 10^6.',
    properties: ['Same 3 phases.', 'Interleave merge.', 'O(1) space.'],
  },

  patternRecognition: {
    clues: ['"L0→Ln→L1→Ln-1...".', '"Interleave linked list".', 'In-place.'],
    inputs: ['Linked List'],
    constraints: ['O(N) time, O(1) space'],
  },

  steps: [
    {
      id: 0, title: 'Setup [1,2,3,4,5]',
      explanation: 'Target: 1→5→2→4→3. Phase 1 locate the LAST node of first half using the reorder-specific loop.',
      phase: 'locate',
      state: {
        nodes: [1,2,3,4,5].map((v,i)=>({id:i,val:v,next:i<4?i+1:null})),
        slow: 0, fast: 0, phase: 'locate', action: 'Start.',
      },
    },
    {
      id: 1, title: 'Locate Middle',
      explanation: 'Slow → 2 (idx 2), Fast → 4 (idx 4). fast.next=null → exit. Middle = node 2, which is the LAST node of first half [1,2,3].',
      phase: 'locate',
      state: {
        nodes: [1,2,3,4,5].map((v,i)=>({id:i,val:v,next:i<4?i+1:null})),
        slow: 2, fast: 4, phase: 'locate', action: 'Middle = node 2.',
      },
    },
    {
      id: 2, title: 'Cut and Reverse',
      explanation: 'Cut after middle: first half [1,2,3], second half [4,5]. Reverse second: [5,4]. The cut is why the interleave is clean.',
      phase: 'reverse',
      state: {
        nodes: [1,2,3,4,5].map((v,i)=>({id:i,val:v,next:i<4?i+1:null})),
        slow: 2, fast: 4, reversedFrom: 3, phase: 'reverse', action: 'Reverse nodes 3–4.',
      },
    },
    {
      id: 3, title: 'Interleave: 1 → 5',
      explanation: 'first=node0(1), second=node4(5). Link 1→5. Save nxt1=node1, nxt2=node3 BEFORE relinking — otherwise we lose the rest of the lists.',
      phase: 'merge',
      state: {
        nodes: [1,2,3,4,5].map((v,i)=>({id:i,val:v,next:i<4?i+1:null})),
        slow: 0, fast: 4, mergeLinks: [[0,4]], phase: 'merge', action: 'Link 1→5.',
      },
    },
    {
      id: 4, title: 'Interleave: 2 → 4',
      explanation: 'first=node1(2), second=node3(4). Link 2→4.',
      phase: 'merge',
      state: {
        nodes: [1,2,3,4,5].map((v,i)=>({id:i,val:v,next:i<4?i+1:null})),
        slow: 1, fast: 3, mergeLinks: [[0,4],[1,3]], phase: 'merge', action: 'Link 2→4.',
      },
    },
    {
      id: 5, title: 'Append Remaining 3',
      explanation: 'first=node2(3), second=null. Attach 3. Done: 1→5→2→4→3. Loop on second != null because second is shorter-or-equal.',
      phase: 'merge',
      state: {
        nodes: [1,2,3,4,5].map((v,i)=>({id:i,val:v,next:i<4?i+1:null})),
        slow: 2, fast: null, mergeLinks: [[0,4],[1,3]], phase: 'merge',
        action: 'Final: 1→5→2→4→3.', found: true,
      },
    },
  ],

  scaleDemo: {
    input: '[1,2,3,4,5,6,7] (N=7) → target [1,7,2,6,3,5,4]',
    note:
      'Same reorder loop: fast.next && fast.next.next. slow lands on node 3 (last of first half [1,2,3,4]). Cut → second [5,6,7]. Reverse → [7,6,5]. Interleave until second == null.',
    trace: [
      { phase: 'locate', step: 0, slow: 0, fast: 0, note: 'start' },
      { phase: 'locate', step: 1, slow: 1, fast: 2, note: 'invariant holds' },
      { phase: 'locate', step: 2, slow: 2, fast: 4, note: 'invariant holds' },
      { phase: 'locate', step: 3, slow: 3, fast: 6, note: 'fast.next = null → slow = node 3 = last of first half' },
      { phase: 'reverse', note: 'cut: 3.next = null; reverse 5→6→7 into 7→6→5' },
      { phase: 'merge', step: 1, first: 1, second: 7, note: 'link 1→7; save nxt1=2, nxt2=6' },
      { phase: 'merge', step: 2, first: 2, second: 6, note: 'link 2→6; save nxt1=3, nxt2=5' },
      { phase: 'merge', step: 3, first: 3, second: 5, note: 'link 3→5; save nxt1=4, nxt2=null' },
      { phase: 'merge', step: 4, first: 4, second: null, note: 'second == null → exit; 4 is tail' },
    ],
    result: '[1,7,2,6,3,5,4]. Same 3 phases, larger N.',
  },

  pseudocode: `function reorderList(head):
    if head == null or head.next == null: return
    // Phase 1: find last node of first half
    slow = fast = head
    while fast.next != null and fast.next.next != null:
        slow = slow.next
        fast = fast.next.next
    // Phase 2: reverse second half, cut at slow
    prev = null
    curr = slow.next
    slow.next = null
    while curr != null:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    // Phase 3: interleave
    first = head
    second = prev
    while second != null:
        nxt1 = first.next
        nxt2 = second.next
        first.next = second
        second.next = nxt1
        first = nxt1
        second = nxt2`,

  javaCode: `public void reorderList(ListNode head) {
    if (head == null || head.next == null) return;
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode prev = null, curr = slow.next;
    slow.next = null;
    while (curr != null) {
        ListNode nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    ListNode first = head, second = prev;
    while (second != null) {
        ListNode nxt1 = first.next, nxt2 = second.next;
        first.next = second;
        second.next = nxt1;
        first = nxt1;
        second = nxt2;
    }
}`,

  cppCode: `void reorderList(ListNode* head) {
    if (!head || !head->next) return;
    ListNode *slow = head, *fast = head;
    while (fast->next && fast->next->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode *prev = nullptr, *curr = slow->next;
    slow->next = nullptr;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    ListNode *first = head, *second = prev;
    while (second) {
        ListNode *nxt1 = first->next, *nxt2 = second->next;
        first->next = second;
        second->next = nxt1;
        first = nxt1;
        second = nxt2;
    }
}`,

  pythonCode: `def reorderList(head):
    if not head or not head.next:
        return
    slow = fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next
    prev, curr = None, slow.next
    slow.next = None
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    first, second = head, prev
    while second:
        nxt1, nxt2 = first.next, second.next
        first.next = second
        second.next = nxt1
        first = nxt1
        second = nxt2`,

  javaExplanation: [
    { line: 'while (fast.next != null && fast.next.next != null)', note: 'Different from middle: stop when fast.next.next is null so slow is LAST of first half.' },
    { line: 'slow.next = null;', note: 'Cut list into two halves.' },
    { line: 'while (second != null)', note: 'Interleave; second is shorter or equal.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Three passes: locate (N/2), reverse (N/2), merge (N/2).' },

  bruteForce: { time: 'O(N)', space: 'O(N)', note: 'Store nodes in array; rebuild with two pointers.' },

  commonMistakes: [
    { title: 'Using middle loop condition', detail: 'For reorder, use fast.next && fast.next.next (not fast && fast.next) so slow is last of first half — otherwise halves overlap.' },
    { title: 'Not cutting the list', detail: 'slow.next = null is critical.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Reorder List', url: 'https://leetcode.com/problems/reorder-list/' },
    { level: 'Easy', title: 'Palindrome Linked List', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
    { level: 'Hard', title: 'Sort List', url: 'https://leetcode.com/problems/sort-list/' },
  ],

  quickRevision: ['Middle (fast.next && fast.next.next).', 'Cut + reverse 2nd half.', 'Interleave with nxt1/nxt2 saves.', '|first|−|second| ∈ {0,1}.'],
};

// ============================================================
// CIRCULAR ARRAY LOOP — LC 457 (Hard)
// ============================================================
export const circularArrayLoop = {
  id: 'circular-array-loop',
  patternId: 'fast-slow',
  title: 'Circular Array Loop',
  subtitle: 'Fast & Slow on Array Jumps',
  type: 'circular-array-loop',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Array where each element tells you how far to jump (positive = forward, negative = backward). Detect a valid cycle: same direction, length > 1.',
    why: 'Floyd\'s pattern, but "next" is a jump and direction must stay consistent across the cycle.',
    when: 'Array jump problems, detect loops in functional graphs.',
    scaleInsight:
      'Outer loop tries each start index; inner while runs at most N combined across all starts because after a failed start we mark the entire explored path as 0. That pruning collapses O(N²) → O(N). Same code for N=5 and N=10^5 — only the amortization matters.',
    properties: [
      'next(i) = (i + nums[i]) mod n.',
      'Direction must be same across cycle.',
      'Self-loops (length 1) do NOT count.',
      'Mark visited paths as 0 to prune.',
    ],
  },

  patternRecognition: {
    clues: ['"Circular array".', '"Jump until you loop".', 'Same-direction constraint.'],
    inputs: ['Array of integers (may be negative)'],
    constraints: ['O(N) time, O(1) space'],
  },

  steps: [
    {
      id: 0, title: 'Example nums = [2, -1, 1, 2, 2]',
      explanation:
        'Jump from i by nums[i] (wrap). Direction must be consistent. Start from i=0. Precomputed next = [2,0,3,0,1].',
      state: {
        nodes: [2,-1,1,2,2].map((v,i)=>({id:i,val:v,next:i})),
        jumpTargets: [2, 0, 3, 0, 1],
        slow: 0, fast: 2, action: 'Start at 0, fast jumped twice.',
      },
    },
    {
      id: 1, title: 'Direction Check',
      explanation: 'nums[0]=2>0 and nums[2]=1>0 — same direction (product > 0). Continue.',
      state: {
        nodes: [2,-1,1,2,2].map((v,i)=>({id:i,val:v,next:i})),
        jumpTargets: [2, 0, 3, 0, 1],
        slow: 2, fast: 3, action: 'Slow=2, Fast=3.',
      },
    },
    {
      id: 2, title: 'Advancing',
      explanation: 'Slow: 2→3. Fast: 3→0→2. Direction stays positive across both jumps.',
      state: {
        nodes: [2,-1,1,2,2].map((v,i)=>({id:i,val:v,next:i})),
        jumpTargets: [2, 0, 3, 0, 1],
        slow: 3, fast: 2, action: 'Slow=3, Fast=2.',
      },
    },
    {
      id: 3, title: 'Slow Catches Up',
      explanation: 'Slow: 3→0. Fast: 2→3→0. Meet at 0! Check self-loop: next(0)=2 ≠ 0, so length > 1 → valid cycle → return true.',
      state: {
        nodes: [2,-1,1,2,2].map((v,i)=>({id:i,val:v,next:i})),
        jumpTargets: [2, 0, 3, 0, 1],
        slow: 0, fast: 0, action: 'Cycle found!', found: true,
      },
    },
  ],

  scaleDemo: {
    input: 'nums = [3, -1, 2, 1, -2, 4] (N=6) → no valid cycle (directions flip)',
    note:
      'Same code: for each start, run Floyd\'s with direction guard. After a failed start, mark every visited node as 0 to prune. Total work across outer loop is O(N), not O(N²).',
    trace: [
      { step: 'i=0', slow: 0, fast: 3, note: 'dir ok (3·1 > 0)' },
      { step: 'i=0', slow: 3, fast: 2, note: 'dir ok (1·2 > 0)' },
      { step: 'i=0', slow: 4, fast: 2, note: 'nums[4]·nums[2] = (−2)·(2) < 0 → exit; prune 0,3' },
      { step: 'i=1', note: 'next(1)=0, nums[0]=0 → dir check fails immediately; prune 1' },
      { step: 'i=2', slow: 2, fast: 4, note: 'nums[2]·nums[4] = 2·(−2) < 0 → exit; prune 2' },
      { step: 'i=4', note: 'next(4)=2, nums[2]=0 → immediate exit; prune 4' },
      { step: 'i=5', slow: 5, fast: 3, note: 'dir ok (4·1 > 0)' },
      { step: 'i=5', slow: 3, fast: 2, note: 'dir ok (1·2 > 0)' },
      { step: 'i=5', slow: 4, fast: 2, note: 'nums[4]·nums[2] = (−2)·2 < 0 → exit; prune 5,3' },
    ],
    result: 'No valid cycle → return false. Same code, larger N; pruning keeps it O(N).',
  },

  pseudocode: `function next(i, nums):
    n = len(nums)
    return ((i + nums[i]) % n + n) % n

function circularArrayLoop(nums):
    n = len(nums)
    for i in 0..n-1:
        if nums[i] == 0: continue
        slow = i
        fast = next(i, nums)
        while nums[slow] * nums[fast] > 0
              and nums[slow] * nums[next(fast, nums)] > 0:
            if slow == fast:
                if slow == next(slow, nums): break
                return true
            slow = next(slow, nums)
            fast = next(next(fast, nums), nums)
        # Mark invalid path as 0
        slow = i
        dir = nums[i]
        while nums[slow] * dir > 0:
          nextIndex = next(slow, nums)
          nums[slow] = 0
          slow = nextIndex
    return false`,

  javaCode: `private int next(int[] nums, int i) {
    int n = nums.length;
    return ((i + nums[i]) % n + n) % n;
}

public boolean circularArrayLoop(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        if (nums[i] == 0) continue;
        int slow = i, fast = next(nums, i);
        while (nums[slow] * nums[fast] > 0 &&
               nums[slow] * nums[next(nums, fast)] > 0) {
            if (slow == fast) {
                if (slow == next(nums, slow)) break;
                return true;
            }
            slow = next(nums, slow);
            fast = next(nums, next(nums, fast));
        }
        slow = i;
        int dir = nums[i];
        while (nums[slow] * dir > 0) {
          int nextIndex = next(nums, slow);
          nums[slow] = 0;
          slow = nextIndex;
        }
    }
    return false;
}`,

  cppCode: `int nextIdx(vector<int>& nums, int i) {
    int n = nums.size();
    return ((i + nums[i]) % n + n) % n;
}

bool circularArrayLoop(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        if (nums[i] == 0) continue;
        int slow = i, fast = nextIdx(nums, i);
        while (nums[slow] * nums[fast] > 0 &&
               nums[slow] * nums[nextIdx(nums, fast)] > 0) {
            if (slow == fast) {
                if (slow == nextIdx(nums, slow)) break;
                return true;
            }
            slow = nextIdx(nums, slow);
            fast = nextIdx(nums, nextIdx(nums, fast));
        }
        slow = i;
        int dir = nums[i];
        while (nums[slow] * dir > 0) {
          int nextIndex = nextIdx(nums, slow);
          nums[slow] = 0;
          slow = nextIndex;
        }
    }
    return false;
}`,

  pythonCode: `def circularArrayLoop(nums):
    n = len(nums)
    def nxt(i):
        return (i + nums[i]) % n

    for i in range(n):
        if nums[i] == 0:
            continue
        slow, fast = i, nxt(i)
        while nums[slow] * nums[fast] > 0 and nums[slow] * nums[nxt(fast)] > 0:
            if slow == fast:
                if slow == nxt(slow):
                    break
                return True
            slow = nxt(slow)
            fast = nxt(nxt(fast))
        slow = i
        d = nums[i]
        while nums[slow] * d > 0:
          next_index = nxt(slow)
          nums[slow] = 0
          slow = next_index
    return False`,

  javaExplanation: [
    { line: 'nums[slow] * nums[fast] > 0', note: 'Product > 0 means SAME direction (both positive or both negative).' },
    { line: 'if (slow == next(nums, slow)) break;', note: 'Self-loop of length 1 is INVALID — skip.' },
    { line: 'nums[slow] = 0;', note: 'Marking invalid path to avoid re-processing (O(N) total).' },
    { line: '((i + nums[i]) % n + n) % n', note: 'Handles negative modulo in Java/C++.' },
  ],

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Each index visited at most twice; marking as 0 prunes.' },

  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'For each start, trace up to N steps checking direction; no pruning.' },

  commonMistakes: [
    { title: 'Forgetting negative modulo', detail: '(i + nums[i]) % n can be negative in Java/C++; add n and mod again.' },
    { title: 'Counting self-loops as cycles', detail: 'Length-1 loops must be skipped (slow == next(slow)).' },
    { title: 'Not checking direction consistently', detail: 'nums[slow] * nums[fast] > 0 guard prevents direction flips.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Circular Array Loop', url: 'https://leetcode.com/problems/circular-array-loop/' },
    { level: 'Medium', title: 'Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
  ],

  quickRevision: ['next(i) = (i + nums[i]) mod n (handle negatives).', 'Guard: nums[slow] * nums[fast] > 0.', 'Skip self-loops.', 'Mark as 0 to prune.', 'Pruning gives O(N) amortized.'],
};

// ============================================================
// EXPORTS
// ============================================================
export const fastSlowSubPatterns = [
  cycleDetection,
  findMiddle,
  nthFromEnd,
  happyNumber,
  palindromeLinkedList,
  reorderList,
  circularArrayLoop,
];

export const fastSlowOverview = {
  id: 'fast-slow',
  title: 'Fast & Slow Pointers',
  subtitle: 'Moving at different speeds to solve linked list, sequence, and array problems',
  introduction:
    'Fast & Slow Pointers (Floyd\'s Tortoise and Hare) is a technique where two pointers traverse a sequence at different speeds. It enables cycle detection, middle-finding, distance-from-end queries, and implicit-sequence cycle detection — all in O(N) time and O(1) space. The core invariant pos(fast) = 2·pos(slow) is N-independent: the same loop body works on N=5 and N=10^6.',
  coreConcept: {
    what: 'Two pointers moving in the same direction but at different speeds (typically 1 vs 2).',
    why: 'Eliminates HashMaps and multiple passes. Speed difference creates a mathematical guarantee of meeting or end-reach.',
    when: 'Cycle detection, middle-finding, distance-from-end, palindrome / reorder composites, implicit-list problems (Happy Number), array-jump loops.',
  },
  whenToUse: [
    'Input is a Linked List or a sequence with a "next" function.',
    'Detect a loop or cycle.',
    'Find middle without knowing length.',
    'Find Nth from end in one pass.',
    'O(1) space constraint.',
  ],
  recognitionClues: [
    '"Detect a cycle" / "start of cycle".',
    '"Find the middle node".',
    '"Remove Nth from end".',
    '"Palindrome linked list".',
    '"Reorder L0→Ln→L1...".',
    '"Happy Number".',
    '"Circular array loop".',
  ],
  importantProperties: [
    'Fast moves 2 steps, Slow moves 1 step (typical ratio).',
    'Cycle exists iff Fast and Slow collide.',
    'After collision, resetting one pointer to head + moving both at speed 1 finds the cycle entry.',
    'Fast reaches the end at 2× speed of Slow.',
    'The loop body is N-independent; only the iteration count grows with N.',
  ],
  comparison: [
    { aspect: 'Cycle Detection (boolean)', when: 'Loop exists?', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Cycle Detection (entry)', when: 'WHERE is the loop?', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Find Middle', when: 'Middle of list', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Nth from End', when: 'Distance from end', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Happy Number', when: 'Implicit sequence cycle', time: 'O(log N)', space: 'O(1)' },
    { aspect: 'Palindrome List', when: 'Middle + Reverse + Compare', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Reorder List', when: 'Middle + Reverse + Merge', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Circular Array Loop', when: 'Array jumps with direction', time: 'O(N)', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'Null pointer exceptions', detail: 'Always check `fast != null && fast.next != null` before `fast.next.next`.' },
    { title: 'Forgetting the dummy node', detail: 'For node removal, a dummy prevents errors when target is head.' },
    { title: 'Wrong loop condition for Reorder', detail: 'Reorder uses `fast.next && fast.next.next` so slow is the last node of the first half.' },
    { title: 'Negative modulo', detail: 'For circular arrays, use `((i + nums[i]) % n + n) % n`.' },
    { title: 'Self-loop in circular array', detail: 'Length-1 loops must be excluded; check `slow != next(slow)`.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Linked List Cycle', url: 'https://leetcode.com/problems/linked-list-cycle/' },
    { level: 'Medium', title: 'Linked List Cycle II', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
    { level: 'Easy', title: 'Middle of the Linked List', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
    { level: 'Medium', title: 'Remove Nth Node From End of List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
    { level: 'Easy', title: 'Happy Number', url: 'https://leetcode.com/problems/happy-number/' },
    { level: 'Easy', title: 'Palindrome Linked List', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
    { level: 'Medium', title: 'Reorder List', url: 'https://leetcode.com/problems/reorder-list/' },
    { level: 'Hard', title: 'Circular Array Loop', url: 'https://leetcode.com/problems/circular-array-loop/' },
    { level: 'Medium', title: 'Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
  ],
};