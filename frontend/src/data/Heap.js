import { attachImplementations } from './attachImplementations';

// ============================================================
// JAVASCRIPT HEAP PRIMITIVES
// JavaScript has no built-in PriorityQueue. Every jsCode below
// assumes these classes are imported from this module.
// ============================================================
export class MinHeap {
  constructor(compare = (a, b) => a - b) {
    this.heap = [];
    this.compare = compare;
  }

  get size() {
    return this.heap.length;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  peek() {
    return this.heap.length === 0 ? null : this.heap[0];
  }

  push(value) {
    this.heap.push(value);
    this._siftUp(this.heap.length - 1);
  }

  pop() {
    if (this.heap.length === 0) return null;
    const root = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._siftDown(0);
    }
    return root;
  }

  _siftUp(index) {
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this.compare(this.heap[index], this.heap[parent]) >= 0) break;
      [this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]];
      index = parent;
    }
  }

  _siftDown(index) {
    const n = this.heap.length;
    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      if (left < n && this.compare(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left;
      }
      if (right < n && this.compare(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right;
      }
      if (smallest === index) break;
      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];
      index = smallest;
    }
  }
}

export class MaxHeap extends MinHeap {
  constructor() {
    super((a, b) => b - a);
  }
}

// ============================================================
// TYPE 1 — TOP K ELEMENTS — The VIP Club
// ============================================================
export const topKElements = {
  id: 'top-k-elements',
  patternId: 'heap',
  title: 'Top K Elements',
  subtitle: 'The VIP Club',
  type: 'top-k-elements',
  difficulty: 'Medium',
  family: 'Heap / Priority Queue',
  subpattern: 'Fixed-size heap of size K',

  coreConcept: {
    what:
      'Maintain a heap of exactly K elements. The root is the "weakest VIP" — the smallest of the K largest, or the largest of the K smallest. Any new element that beats the root replaces it.',
    why:
      'You do not need the full sorted order. You only need to know which K elements survive. A heap of size K keeps the boundary element at the root in O(1), so each new element is a compare-and-replace in O(log K).',
    when:
      'The problem asks for the K-th largest/smallest, top K frequent, K closest, or any "return all K" variant.',
    whenNotToUse: [
      'K is close to N — sorting the whole array is simpler and no slower in practice.',
      'The data is dynamic and you need arbitrary deletions — a heap does not support O(log N) arbitrary delete; use lazy deletion or a balanced tree.',
      'You need the full sorted order — just sort.',
    ],
    properties: [
      'Heap size never exceeds K.',
      'Min-Heap of size K → K largest elements; root is the K-th largest.',
      'Max-Heap of size K → K smallest elements; root is the K-th smallest.',
      'Each element is pushed once and popped at most once.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Kth largest / Kth smallest element."',
      '"Top K frequent elements / words."',
      '"K closest points to origin."',
      '"Return the K largest / K smallest values."',
      '"Design a class that returns the Kth largest in a stream."',
    ],
    inputs: ['Array of numbers or objects', 'Integer K', 'Optional comparator (frequency, distance)'],
    outputs: ['Single K-th value', 'All K elements', 'A streaming data structure'],
    constraints: [
      'Time target O(N log K), not O(N log N).',
      'Space target O(K).',
      'If the interviewer says "cannot sort" or "streaming", a heap of size K is the intended answer.',
    ],
    triageQuestions: [
      'Does the problem contain the word "Kth" or "top K"? If yes, this pattern.',
      'Is K much smaller than N? If yes, heap of size K beats sorting.',
      'Do you need one value (K-th) or all K values? The return type changes, not the template.',
      'Is the input static or streaming? Streaming means the heap must persist across calls.',
      'Is the comparison on a derived value (frequency, distance) rather than the element itself? Build the key first.',
    ],
    decisionTree: `
Does the problem ask for a K-th or top-K result?
├─ No → not this pattern.
└─ Yes
   ├─ Do you need only the K-th element?
   │  ├─ Static array → min-heap of size K (K largest) or max-heap (K smallest).
   │  └─ Streaming → same heap, persisted inside a class.
   ├─ Do you need all K elements?
   │  └─ Same heap; at the end return the heap contents (not just the root).
   ├─ Is the comparison on frequency?
   │  └─ Build a Map<value, count>, then heap on count.
   ├─ Is the comparison on distance?
   │  └─ Compute squared distance (avoid sqrt), heap on distance.
   └─ Is K close to N?
      └─ Sort instead; simpler and often faster.
`,
  },

  subPatterns: [
    {
      id: 'kth-largest',
      name: 'K-th largest',
      trigger: '"Kth largest element", "Kth largest in a stream".',
      template: 'MinHeap of size K; push every value; if size > K pop.',
      complexity: 'O(N log K) time / O(K) space',
      keyProblems: ['LC 215 Kth Largest Element in an Array', 'LC 703 Kth Largest Element in a Stream'],
    },
    {
      id: 'kth-smallest',
      name: 'K-th smallest',
      trigger: '"Kth smallest element", "Kth smallest in a sorted matrix".',
      template: 'MaxHeap of size K; push every value; if size > K pop.',
      complexity: 'O(N log K) time / O(K) space',
      keyProblems: ['LC 378 Kth Smallest Element in a Sorted Matrix', 'LC 230 Kth Smallest in a BST'],
    },
    {
      id: 'top-k-frequent',
      name: 'Top K frequent',
      trigger: '"Top K frequent elements / words".',
      template: 'Frequency Map → MinHeap of size K keyed by frequency.',
      complexity: 'O(N log K) time / O(N) space for the map',
      keyProblems: ['LC 347 Top K Frequent Elements', 'LC 692 Top K Frequent Words'],
    },
    {
      id: 'k-closest',
      name: 'K closest',
      trigger: '"K closest points to origin", "K closest elements to x".',
      template: 'MaxHeap of size K keyed by distance; pop farthest when size > K.',
      complexity: 'O(N log K) time / O(K) space',
      keyProblems: ['LC 973 K Closest Points to Origin', 'LC 658 Find K Closest Elements'],
    },
    {
      id: 'k-pairs',
      name: 'K pairs with smallest sums',
      trigger: '"K pairs with smallest sums", "K smallest pairs".',
      template: 'Virtual K-way merge: MinHeap of (sum, i, j); expand (i+1, j) and (i, j+1).',
      complexity: 'O(K log K) time / O(K) space',
      keyProblems: ['LC 373 Find K Pairs with Smallest Sums'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Push 3 — First VIP',
      explanation:
        'Array: [3, 2, 1, 5, 6, 4], K = 2. We want the 2nd largest. A Min-Heap is empty; push 3. Heap array: [3]. WHY: the Min-Heap keeps the smallest of our current K candidates at the root. That root is the "weakest link" — the easiest element to replace when a stronger candidate arrives.',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [3],
        currentIdx: 0,
        result: null,
        action: 'Push 3. Heap size 1 < K.',
      },
    },
    {
      id: 1,
      title: 'Push 2 — Heap Reaches K',
      explanation:
        'Push 2. Min-heap sifts 2 to the root: heap array [2, 3]. Size is now exactly K = 2. The root 2 is the smallest of the two largest values seen so far. WHY: we do not evict until size exceeds K, because we still have room in the VIP club.',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [2, 3],
        currentIdx: 1,
        result: null,
        action: 'Push 2. Heap size = K = 2.',
      },
    },
    {
      id: 2,
      title: 'Push 1 — Evict the Weakest',
      explanation:
        'Push 1. Heap becomes [1, 2, 3]. Size 3 > K, so we pop the root (1). Heap returns to [2, 3]. WHY: 1 is smaller than both current VIPs, so it cannot be part of the top 2. Popping the root removes the weakest element in O(log K).',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [2, 3],
        currentIdx: 2,
        result: null,
        action: 'Push 1, pop root 1. Heap back to size K.',
      },
    },
    {
      id: 3,
      title: 'Push 5 — Replace 2',
      explanation:
        'Push 5. Heap becomes [2, 3, 5]; size exceeds K, so pop root 2. Heap becomes [3, 5]. WHY: 5 is larger than the weakest VIP 2, so 2 is evicted. The heap now holds the two largest values seen so far.',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [3, 5],
        currentIdx: 3,
        result: null,
        action: 'Push 5, evict 2.',
      },
    },
    {
      id: 4,
      title: 'Push 6 — Replace 3',
      explanation:
        'Push 6. Heap becomes [3, 5, 6]; pop root 3. Heap becomes [5, 6]. WHY: 6 is larger than the current weakest VIP 3, so 3 is evicted.',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [5, 6],
        currentIdx: 4,
        result: null,
        action: 'Push 6, evict 3.',
      },
    },
    {
      id: 5,
      title: 'Push 4 — No Change',
      explanation:
        'Push 4. Heap becomes [4, 5, 6]; pop root 4. Heap returns to [5, 6]. WHY: 4 is smaller than 5, the weakest of the current top 2, so it cannot enter the VIP club.',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [5, 6],
        currentIdx: 5,
        result: null,
        action: 'Push 4, evict 4. No change.',
      },
    },
    {
      id: 6,
      title: 'Return Root — 2nd Largest',
      explanation:
        'All values processed. The heap contains exactly the K = 2 largest values: [5, 6]. The root is 5, which is the K-th largest. WHY: because the heap only ever keeps K candidates, its smallest element is exactly the K-th largest overall.',
      state: {
        array: [3, 2, 1, 5, 6, 4],
        k: 2,
        heap: [5, 6],
        currentIdx: 6,
        result: 5,
        action: 'Return heap root: 5.',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MinHeap from heapPrimitives
const findKthLargest = (nums, k) => {
  const minHeap = new MinHeap(); // min-heap of size k

  for (const num of nums) {
    minHeap.push(num);
    if (minHeap.size > k) {
      minHeap.pop(); // evict the smallest of the k+1 candidates
    }
  }

  return minHeap.peek(); // root is the k-th largest
};`,

  jsTopKFrequentCode: `// Requires MinHeap from heapPrimitives
const topKFrequent = (nums, k) => {
  const freq = new Map();
  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1);
  }

  // Min-heap keyed by frequency; root = least frequent of the top k
  const minHeap = new MinHeap((a, b) => a[1] - b[1]);

  for (const entry of freq) {
    minHeap.push(entry); // entry = [value, count]
    if (minHeap.size > k) minHeap.pop();
  }

  return minHeap.heap.map(([value]) => value);
};`,

  jsClosestCode: `// Requires MaxHeap from heapPrimitives
const kClosest = (points, k) => {
  // Max-heap keyed by squared distance; root = farthest of the k closest
  const maxHeap = new MaxHeap((a, b) => b.dist - a.dist);

  for (const [x, y] of points) {
    const dist = x * x + y * y; // squared distance avoids Math.sqrt
    maxHeap.push({ point: [x, y], dist });
    if (maxHeap.size > k) maxHeap.pop(); // evict farthest
  }

  return maxHeap.heap.map((entry) => entry.point);
};`,

  jsExplanation: [
    {
      line: 'const minHeap = new MinHeap();',
      note:
        'JavaScript has no built-in priority queue. MinHeap is defined at the top of this module with push/pop/peek/size.',
    },
    {
      line: 'minHeap.push(num);',
      note: 'Every element enters the candidate pool once.',
    },
    {
      line: 'if (minHeap.size > k) minHeap.pop();',
      note:
        'The heap never exceeds K. Popping the root removes the smallest candidate, which is the weakest of the K+1 elements.',
    },
    {
      line: 'return minHeap.peek();',
      note:
        'The root of a size-K min-heap is the K-th largest. Do not sort the heap contents.',
    },
    {
      line: 'new MinHeap((a, b) => a[1] - b[1])',
      note:
        'For top-K frequent, the comparator keys on frequency. The heap stores [value, count] pairs.',
    },
    {
      line: 'new MaxHeap((a, b) => b.dist - a.dist)',
      note:
        'For K closest, a max-heap evicts the farthest element. Compute squared distance to avoid floating-point sqrt.',
    },
  ],

  javaCode: `import java.util.*;

public class KthLargest {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();

        for (int num : nums) {
            minHeap.offer(num);
            if (minHeap.size() > k) {
                minHeap.poll();
            }
        }
        return minHeap.peek();
    }
}`,

  javaExplanation: [
    { line: 'PriorityQueue<Integer> minHeap = new PriorityQueue<>();', note: 'Java PriorityQueue is a min-heap by default.' },
    { line: 'minHeap.offer(num);', note: 'Add the current number.' },
    { line: 'if (minHeap.size() > k)', note: 'Keep only K candidates.' },
    { line: 'return minHeap.peek();', note: 'Root is the K-th largest.' },
  ],

  complexity: {
    time: 'O(N log K)',
    space: 'O(K)',
    aux: 'O(K)',
    explanation:
      'Each of the N elements is pushed once and popped at most once. A heap operation on a heap of size K costs O(log K). Space is the heap itself, at most K elements.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(N)',
    note:
      'Sort the entire array descending and take index K-1. This is simpler and acceptable when K is close to N, but it does full sorting work the problem does not require. For large N and small K, O(N log K) is the intended target.',
  },

  edgeCases: [
    'K = 1 → find the maximum; K = N → find the minimum.',
    'Duplicate values: the heap handles them; the K-th largest is well-defined.',
    'K > N → invalid input; return null or throw.',
    'Empty array → guard before heap operations.',
    'All values equal → heap stays at size K with identical roots.',
    'Negative numbers → comparator works; do not assume positive.',
    'Objects with equal comparator keys → JavaScript heap does not throw on equality; it simply does not swap.',
  ],

  commonMistakes: [
    {
      title: 'Using a Max-Heap for K largest',
      detail:
        'A max-heap of size K keeps the K smallest, not the K largest. The counterintuitive rule: K largest → min-heap of size K; K smallest → max-heap of size K.',
    },
    {
      title: 'Forgetting to check size > K before peeking',
      detail:
        'If you peek before the heap reaches K, you get a partial answer. Only return after the full scan.',
    },
    {
      title: 'Using Array.sort() without a comparator',
      detail:
        'JavaScript default sort is lexicographic. [10, 2, 1].sort() gives [1, 10, 2]. Always pass (a, b) => a - b.',
    },
    {
      title: 'Computing Math.sqrt for distance comparisons',
      detail:
        'Squared distance preserves order for non-negative values and avoids floating-point inaccuracy.',
    },
    {
      title: 'Using a heap when K is close to N',
      detail:
        'If K = N/2 or larger, sorting is simpler and often faster. The heap wins when K is small relative to N.',
    },
    {
      title: 'Assuming JavaScript has a built-in PriorityQueue',
      detail:
        'It does not. Use the MinHeap/MaxHeap classes exported from this module, or implement your own.',
    },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Kth Largest Element in an Array', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
    { level: 'Easy', title: 'Kth Largest Element in a Stream', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
    { level: 'Medium', title: 'Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
    { level: 'Medium', title: 'K Closest Points to Origin', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
    { level: 'Medium', title: 'Kth Smallest Element in a Sorted Matrix', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/' },
    { level: 'Medium', title: 'Find K Closest Elements', url: 'https://leetcode.com/problems/find-k-closest-elements/' },
    { level: 'Medium', title: 'Top K Frequent Words', url: 'https://leetcode.com/problems/top-k-frequent-words/' },
    { level: 'Medium', title: 'Kth Smallest Element in a BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
    { level: 'Hard', title: 'Find K Pairs with Smallest Sums', url: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/' },
    { level: 'Hard', title: 'Sliding Window Median', url: 'https://leetcode.com/problems/sliding-window-median/' },
  ],

  quickRevision: [
    'K largest → min-heap of size K. K smallest → max-heap of size K.',
    'Push every element; if size > K, pop the root.',
    'Root of the size-K heap is the K-th element.',
    'O(N log K) time, O(K) space.',
    'Top K frequent: Map + heap keyed by frequency.',
    'K closest: max-heap keyed by squared distance.',
  ],
};

// ============================================================
// TYPE 1B — STREAMING TOP K — The Online VIP Club
// ============================================================
export const streamingTopK = {
  id: 'streaming-top-k',
  patternId: 'heap',
  title: 'Kth Largest in a Stream',
  subtitle: 'The Online VIP Club',
  type: 'streaming-top-k',
  difficulty: 'Easy',
  family: 'Heap / Priority Queue',
  subpattern: 'Persistent heap of size K across add() calls',

  coreConcept: {
    what:
      'A class that maintains a min-heap of size K. Each add(val) pushes the value and evicts the smallest, then returns the current K-th largest.',
    why:
      'The heap persists between calls. You never re-process old values, so each add is O(log K). This is the online version of the static Top-K pattern.',
    when:
      'The problem asks you to design a class with add() and kthLargest() methods, or the input arrives as a stream.',
    whenNotToUse: [
      'The input is static and known upfront — a one-pass heap is simpler.',
      'You need all historical values, not just the top K.',
    ],
    properties: [
      'Heap size is always ≤ K after construction.',
      'Constructor seeds the heap with the initial nums.',
      'add() returns the current K-th largest.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Design a class to find the Kth largest element in a stream."',
      '"add(val) returns the Kth largest."',
      'Online/streaming input with a fixed K.',
    ],
    inputs: ['Integer K', 'Initial array nums', 'Repeated add(val) calls'],
    outputs: ['K-th largest after each add'],
    constraints: ['O(log K) per add', 'O(K) space'],
    triageQuestions: [
      'Does the problem define a class with add() and a query method?',
      'Is K fixed for the lifetime of the object?',
      'Are initial values provided in the constructor?',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'Constructor: Seed [4, 5, 8, 2] with K = 3',
      explanation:
        'We push each initial value into a min-heap and evict when size exceeds 3. After processing 4, 5, 8, 2: push 4 → [4]; push 5 → [4,5]; push 8 → [4,5,8]; push 2 → [4,5,8,2] size 4 → pop 2 → [4,5,8]. The K-th largest is the root, 4.',
      state: {
        k: 3,
        heap: [4, 5, 8],
        addValue: null,
        returned: 4,
        action: 'Constructor complete. Kth largest = 4.',
      },
    },
    {
      id: 1,
      title: 'add(3) → 4',
      explanation:
        'Push 3. Heap becomes [3, 4, 8, 5] conceptually; pop root 3. Heap returns to [4, 5, 8]. The 3rd largest is still 4. WHY: 3 is smaller than the current weakest VIP 4, so it never enters.',
      state: {
        k: 3,
        heap: [4, 5, 8],
        addValue: 3,
        returned: 4,
        action: 'add(3): push 3, pop 3. Return 4.',
      },
    },
    {
      id: 2,
      title: 'add(5) → 5',
      explanation:
        'Push 5. Heap becomes [4, 5, 8, 5]; pop root 4. Heap becomes [5, 5, 8]. The 3rd largest is now 5.',
      state: {
        k: 3,
        heap: [5, 5, 8],
        addValue: 5,
        returned: 5,
        action: 'add(5): push 5, pop 4. Return 5.',
      },
    },
    {
      id: 3,
      title: 'add(10) → 5',
      explanation:
        'Push 10. Heap becomes [5, 5, 8, 10]; pop root 5. Heap becomes [5, 8, 10]. Root is 5.',
      state: {
        k: 3,
        heap: [5, 8, 10],
        addValue: 10,
        returned: 5,
        action: 'add(10): push 10, pop 5. Return 5.',
      },
    },
    {
      id: 4,
      title: 'add(9) → 8',
      explanation:
        'Push 9. Heap becomes [5, 8, 10, 9]; pop root 5. Heap becomes [8, 9, 10]. Root is 8.',
      state: {
        k: 3,
        heap: [8, 9, 10],
        addValue: 9,
        returned: 8,
        action: 'add(9): push 9, pop 5. Return 8.',
      },
    },
    {
      id: 5,
      title: 'add(4) → 8 — Done',
      explanation:
        'Push 4. Heap becomes [4, 8, 9, 10]; pop root 4. Heap returns to [8, 9, 10]. Root is 8. All add calls processed.',
      state: {
        k: 3,
        heap: [8, 9, 10],
        addValue: 4,
        returned: 8,
        action: 'add(4): push 4, pop 4. Return 8.',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MinHeap from heapPrimitives
class KthLargest {
  constructor(k, nums) {
    this.k = k;
    this.minHeap = new MinHeap();
    for (const num of nums) {
      this.add(num);
    }
  }

  add(val) {
    this.minHeap.push(val);
    if (this.minHeap.size > this.k) {
      this.minHeap.pop();
    }
    return this.minHeap.peek();
  }
}`,

  jsExplanation: [
    {
      line: 'this.minHeap = new MinHeap();',
      note: 'The heap is owned by the instance, so it persists across add() calls.',
    },
    {
      line: 'for (const num of nums) this.add(num);',
      note: 'Reuse the same add() logic to seed the heap. No separate constructor path.',
    },
    {
      line: 'if (this.minHeap.size > this.k) this.minHeap.pop();',
      note: 'The invariant: size never exceeds K. The root is the K-th largest.',
    },
    {
      line: 'return this.minHeap.peek();',
      note: 'O(1) query after the O(log K) heap maintenance.',
    },
  ],

  javaCode: `class KthLargest {
    private PriorityQueue<Integer> minHeap;
    private int k;

    public KthLargest(int k, int[] nums) {
        this.k = k;
        minHeap = new PriorityQueue<>();
        for (int num : nums) add(num);
    }

    public int add(int val) {
        minHeap.offer(val);
        if (minHeap.size() > k) minHeap.poll();
        return minHeap.peek();
    }
}`,

  javaExplanation: [
    { line: 'minHeap.offer(val);', note: 'Add to the candidate pool.' },
    { line: 'if (minHeap.size() > k) minHeap.poll();', note: 'Evict the weakest candidate.' },
    { line: 'return minHeap.peek();', note: 'Root is the K-th largest.' },
  ],

  complexity: {
    time: 'O(log K) per add, O(1) per query',
    space: 'O(K)',
    aux: 'O(K)',
    explanation:
      'Each add performs one push and at most one pop on a heap of size K → O(log K). Query is a root peek → O(1). The constructor processes N initial values → O(N log K).',
  },

  bruteForce: {
    time: 'O(N log N) per add if re-sorting',
    space: 'O(N)',
    note:
      'Keep all values in an array and sort on every query. That is O(N log N) per query and O(N) space. The persistent heap reduces each add to O(log K) and space to O(K).',
  },

  edgeCases: [
    'K = 1 → the stream maximum.',
    'Initial nums shorter than K → valid in LC 703; the heap is smaller than K until enough adds arrive.',
    'Duplicate values → heap handles equality without swapping.',
    'add() called before the heap has K elements → size > K is false, so no pop; peek returns the smallest so far.',
  ],

  commonMistakes: [
    {
      title: 'Re-building the heap on every add',
      detail:
        'The heap must persist across calls. Rebuilding from all historical values defeats the O(log K) guarantee.',
    },
    {
      title: 'Not seeding the constructor with initial nums',
      detail:
        'The constructor must process the initial array through the same add() logic so the invariant holds before the first query.',
    },
    {
      title: 'Using a max-heap instead of a min-heap',
      detail:
        'For K-th largest, the root must be the smallest of the top K candidates. A max-heap would give the largest, not the K-th largest.',
    },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Kth Largest Element in a Stream', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
    { level: 'Medium', title: 'Design Twitter', url: 'https://leetcode.com/problems/design-twitter/' },
    { level: 'Medium', title: 'Seat Reservation Manager', url: 'https://leetcode.com/problems/seat-reservation-manager/' },
  ],

  quickRevision: [
    'Min-heap of size K inside a class.',
    'Constructor seeds with nums via add().',
    'add(): push, if size > K pop, return root.',
    'O(log K) per add, O(K) space.',
  ],
};

// ============================================================
// TYPE 2 — MERGE K SORTED LISTS — The Relay Race
// ============================================================
export const mergeKLists = {
  id: 'merge-k-lists',
  patternId: 'heap',
  title: 'Merge K Sorted Lists',
  subtitle: 'The Relay Race',
  type: 'merge-k-lists',
  difficulty: 'Hard',
  family: 'Heap / Priority Queue',
  subpattern: 'Min-heap across K sorted sources (K-way merge)',

  coreConcept: {
    what:
      'Put the current head of every sorted list into a min-heap. Repeatedly pop the global minimum, append it to the result, and push the next node from the same list.',
    why:
      'At any moment, the next smallest element must be one of the K current heads. A min-heap finds the smallest head in O(log K), so the whole merge is O(N log K).',
    when:
      'Merging K sorted arrays or linked lists, or any problem where you are merging multiple sorted streams.',
    whenNotToUse: [
      'K = 2 → a simple two-pointer merge is O(N) and simpler.',
      'K is large and the total N is small → pairwise merging may be competitive.',
      'You only need the K-th smallest from the merged result — a different heap pattern may be cheaper.',
    ],
    properties: [
      'Heap stores the current head node of each list.',
      'Heap size is at most K.',
      'Each node is pushed once and popped once.',
      'Tie-breaking: equal values are fine; the comparator only compares node.val.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Merge K sorted lists / arrays."',
      '"Smallest range covering elements from K lists."',
      '"K pairs with smallest sums" — virtual K-way merge.',
      'Multiple sorted inputs and you need a single sorted output.',
    ],
    inputs: ['Array of sorted linked lists', 'Array of sorted arrays', 'K sorted streams'],
    outputs: ['Single merged sorted list', 'Merged sorted array', 'Smallest range', 'K smallest pairs'],
    constraints: [
      'Time target O(N log K), where N is the total number of elements.',
      'Space target O(K) for the heap (plus O(N) for the output list).',
      'Total N can be 10^5; O(N log N) sorting may pass but the heap is the intended optimal.',
    ],
    triageQuestions: [
      'Are the inputs sorted individually? If yes, K-way merge is a candidate.',
      'Is K small relative to N? O(N log K) beats O(N log N).',
      'Do you need the full merged output, or just a K-th element?',
      'Are the inputs linked lists or arrays? The heap element type changes, not the template.',
      'Is there a "virtual" third list, like K pairs? Expand the heap state instead of pre-building pairs.',
    ],
    decisionTree: `
Are there K individually sorted sequences?
├─ No → not this pattern.
└─ Yes
   ├─ K = 2 → use two-pointer merge, O(N).
   ├─ K > 2, need full merge → min-heap of K heads.
   ├─ Need smallest range covering one element from each list → min-heap + track current max.
   ├─ K pairs with smallest sums → min-heap of (sum, i, j), expand neighbors.
   └─ Total N is small and K is large → consider pairwise merging.
`,
  },

  subPatterns: [
    {
      id: 'k-way-merge',
      name: 'K-way merge',
      trigger: '"Merge K sorted lists / arrays".',
      template: 'MinHeap of heads; pop min, push next from same list.',
      complexity: 'O(N log K) time / O(K) space',
      keyProblems: ['LC 23 Merge k Sorted Lists', 'LC 88 Merge Sorted Array'],
    },
    {
      id: 'smallest-range',
      name: 'Smallest range covering K lists',
      trigger: '"Smallest range that includes at least one element from each list".',
      template: 'MinHeap of (value, listIdx, elemIdx); track currentMax; shrink range as you pop.',
      complexity: 'O(N log K) time / O(K) space',
      keyProblems: ['LC 632 Smallest Range Covering Elements from K Lists'],
    },
    {
      id: 'virtual-k-way',
      name: 'Virtual K-way merge',
      trigger: '"K pairs with smallest sums", "K smallest pairs".',
      template: 'MinHeap of (sum, i, j); seed (0,0); expand (i+1,j) and (i,j+1) with visited.',
      complexity: 'O(K log K) time / O(K) space',
      keyProblems: ['LC 373 Find K Pairs with Smallest Sums', 'LC 378 Kth Smallest in Sorted Matrix'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Seed Heap with All List Heads',
      explanation:
        'Lists: L1: 1→4, L2: 1→3, L3: 2→6. Push the head of each non-null list into a min-heap keyed by node.val. Heap array [1, 1, 2]. WHY: the global minimum of the merged output must be the smallest among the current heads.',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [1, 1, 2],
        result: [],
        action: 'Push heads 1, 1, 2.',
      },
    },
    {
      id: 1,
      title: 'Pop 1 (L1), Push 4',
      explanation:
        'Pop the smallest head (1 from L1). Append it to the result. Push L1\'s next node (4). Heap becomes [1, 2, 4]. Result: [1]. WHY: after consuming a node, that list\'s new head is the only new candidate it can contribute.',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [1, 2, 4],
        result: [1],
        action: 'Pop 1 from L1; push 4.',
      },
    },
    {
      id: 2,
      title: 'Pop 1 (L2), Push 3',
      explanation:
        'Pop the next smallest (1 from L2). Append it. Push L2\'s next node (3). Heap becomes [2, 3, 4]. Result: [1, 1]. Equal values are handled by the comparator; the heap does not need a tie-breaker.',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [2, 3, 4],
        result: [1, 1],
        action: 'Pop 1 from L2; push 3.',
      },
    },
    {
      id: 3,
      title: 'Pop 2 (L3), Push 6',
      explanation:
        'Pop 2 from L3. Append it. Push L3\'s next node (6). Heap becomes [3, 4, 6]. Result: [1, 1, 2].',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [3, 4, 6],
        result: [1, 1, 2],
        action: 'Pop 2 from L3; push 6.',
      },
    },
    {
      id: 4,
      title: 'Pop 3 (L2 Exhausted)',
      explanation:
        'Pop 3. It is the last node in L2, so no next node is pushed. Heap becomes [4, 6]. Result: [1, 1, 2, 3].',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [4, 6],
        result: [1, 1, 2, 3],
        action: 'Pop 3. L2 exhausted.',
      },
    },
    {
      id: 5,
      title: 'Pop 4 (L1 Exhausted)',
      explanation:
        'Pop 4. It is the last node in L1, so no next node. Heap becomes [6]. Result: [1, 1, 2, 3, 4].',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [6],
        result: [1, 1, 2, 3, 4],
        action: 'Pop 4. L1 exhausted.',
      },
    },
    {
      id: 6,
      title: 'Pop 6 — Done',
      explanation:
        'Pop 6. L3 is exhausted and the heap is empty. Result: [1, 1, 2, 3, 4, 6]. The heap being empty guarantees every node from every list has been emitted in ascending order.',
      state: {
        lists: [[1, 4], [1, 3], [2, 6]],
        heap: [],
        result: [1, 1, 2, 3, 4, 6],
        action: 'Pop 6. Heap empty. Done.',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MinHeap from heapPrimitives
const mergeKLists = (lists) => {
  // Comparator keys on node.val; equal values are fine in JS
  const minHeap = new MinHeap((a, b) => a.val - b.val);

  for (const head of lists) {
    if (head) minHeap.push(head);
  }

  const dummy = { val: 0, next: null };
  let tail = dummy;

  while (!minHeap.isEmpty()) {
    const node = minHeap.pop();
    tail.next = node;
    tail = node;

    if (node.next) {
      minHeap.push(node.next);
    }
  }

  return dummy.next;
};`,

  jsExplanation: [
    {
      line: 'new MinHeap((a, b) => a.val - b.val)',
      note:
        'ListNode objects are not comparable by default. The comparator extracts .val. In JavaScript, equal values return 0 and the heap simply does not swap — no error.',
    },
    {
      line: 'if (head) minHeap.push(head);',
      note:
        'Skip null lists; they contribute no candidates. This is the only guard needed for the empty-list edge case.',
    },
    {
      line: 'const node = minHeap.pop();',
      note: 'The popped node is the global minimum among all current heads.',
    },
    {
      line: 'if (node.next) minHeap.push(node.next);',
      note:
        'After consuming a node, its list\'s new head becomes a candidate. If the list is exhausted, nothing is pushed.',
    },
    {
      line: 'const dummy = { val: 0, next: null };',
      note:
        'A dummy head avoids special-casing the first output node and simplifies tail rewiring.',
    },
  ],

  javaCode: `import java.util.*;

public class MergeKSortedLists {
    public ListNode mergeKLists(ListNode[] lists) {
        if (lists == null || lists.length == 0) return null;

        PriorityQueue<ListNode> minHeap =
            new PriorityQueue<>((a, b) -> a.val - b.val);

        for (ListNode head : lists) {
            if (head != null) minHeap.offer(head);
        }

        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;

        while (!minHeap.isEmpty()) {
            ListNode smallest = minHeap.poll();
            tail.next = smallest;
            tail = tail.next;

            if (smallest.next != null) {
                minHeap.offer(smallest.next);
            }
        }
        return dummy.next;
    }
}`,

  javaExplanation: [
    { line: 'new PriorityQueue<>((a, b) -> a.val - b.val)', note: 'Custom comparator because ListNode is not Comparable.' },
    { line: 'if (head != null) minHeap.offer(head);', note: 'Skip empty lists.' },
    { line: 'ListNode smallest = minHeap.poll();', note: 'Global minimum among current heads.' },
    { line: 'if (smallest.next != null) minHeap.offer(smallest.next);', note: 'Push the next node from the same list.' },
  ],

  complexity: {
    time: 'O(N log K)',
    space: 'O(K)',
    aux: 'O(K)',
    explanation:
      'N is the total number of nodes. Each node is pushed once and popped once; each heap operation is O(log K). The heap holds at most K heads. The output linked list uses O(N) space but is required output, not auxiliary.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(N)',
    note:
      'Collect all node values into an array, sort, and rebuild the linked list. This ignores the fact that the inputs are already sorted. The heap exploits that structure to reduce the log factor from log N to log K.',
  },

  edgeCases: [
    'Empty lists array → return null.',
    'All lists null → return null.',
    'Some lists null → skip them when seeding the heap.',
    'One non-empty list → the heap has one element; the result is that list unchanged.',
    'Duplicate values across lists → the comparator returns 0; JavaScript heap does not throw.',
    'Very large K (thousands of lists) → O(N log K) is still better than O(N log N) when K < N.',
    'Linked list vs array inputs → the heap element type changes, the template does not.',
  ],

  commonMistakes: [
    {
      title: 'Forgetting the comparator',
      detail:
        'ListNode is not comparable by default. Without (a, b) => a.val - b.val, the heap compares object references and the merge order is wrong.',
    },
    {
      title: 'Seeding null heads',
      detail:
        'Pushing null into the heap causes a comparator crash. Filter with if (head) before pushing.',
    },
    {
      title: 'Forgetting to push the next node',
      detail:
        'After popping a node, the next node from the same list must enter the heap; otherwise that list\'s remaining elements are lost.',
    },
    {
      title: 'Using a max-heap',
      detail:
        'A max-heap would emit the largest head first, producing descending order. K-way merge needs a min-heap.',
    },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
    { level: 'Hard', title: 'Smallest Range Covering Elements from K Lists', url: 'https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/' },
    { level: 'Medium', title: 'Find K Pairs with Smallest Sums', url: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/' },
    { level: 'Medium', title: 'Kth Smallest Element in a Sorted Matrix', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/' },
    { level: 'Medium', title: 'Merge Sorted Array', url: 'https://leetcode.com/problems/merge-sorted-array/' },
  ],

  quickRevision: [
    'Min-heap of K current heads.',
    'Custom comparator on node.val.',
    'Pop min, append, push next from same list.',
    'O(N log K) time, O(K) space.',
  ],
};

// ============================================================
// TYPE 3 — TWO HEAPS — The Balance (Median Finder)
// ============================================================
export const twoHeaps = {
  id: 'two-heaps',
  patternId: 'heap',
  title: 'Two Heaps (Running Median)',
  subtitle: 'The Balance',
  type: 'two-heaps',
  difficulty: 'Hard',
  family: 'Heap / Priority Queue',
  subpattern: 'Max-heap for the lower half, min-heap for the upper half',

  coreConcept: {
    what:
      'Split the data into a lower half stored in a max-heap and an upper half stored in a min-heap. Keep every lower value ≤ every upper value, and keep the sizes within 1 of each other.',
    why:
      'The median depends only on the boundary between the two halves. The max-heap root is the largest of the lower half; the min-heap root is the smallest of the upper half. Those two roots are exactly the middle values.',
    when:
      'Running median, sliding window median (with lazy deletion), or any problem that needs to track two balanced halves.',
    whenNotToUse: [
      'You only need a single median of a static array → sort and index is O(N log N) once.',
      'You need order statistics beyond the median → a balanced BST or Fenwick tree.',
    ],
    properties: [
      'Invariant 1: max(lower) ≤ min(upper).',
      'Invariant 2: |lower.size - upper.size| ≤ 1.',
      'Median = lower.top if odd; average of both tops if even.',
      'lower is a max-heap; upper is a min-heap.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find median from a data stream."',
      '"Sliding window median."',
      '"Balance two sides" / "maintain two halves".',
      '"IPO" / "maximize capital" — two heaps for capital and profit.',
    ],
    inputs: ['Stream of numbers', 'Sliding window of numbers'],
    outputs: ['Median after each add', 'Median for each window'],
    constraints: [
      'O(log N) per add, O(1) per median.',
      'Space O(N) for the stream.',
      'Sliding window needs lazy deletion because heaps do not support arbitrary delete.',
    ],
    triageQuestions: [
      'Does the problem ask for a median or a middle value?',
      'Is the input arriving one value at a time?',
      'Is there a window that slides, requiring removal of old values?',
      'Do you need to balance two groups by size and value order?',
    ],
    decisionTree: `
Does the problem ask for a median or a balanced split?
├─ No → not this pattern.
└─ Yes
   ├─ Static array, one median → sort and index.
   ├─ Streaming adds only → two heaps, no deletion.
   ├─ Sliding window → two heaps + lazy deletion (HashMap of pending deletes).
   ├─ Need both halves by size and value → two heaps with rebalance.
   └─ "Maximize capital with projects" → two heaps: available capital + profits.
`,
  },

  subPatterns: [
    {
      id: 'stream-median',
      name: 'Stream median',
      trigger: '"Find median from data stream".',
      template: 'lower MaxHeap, upper MinHeap; push to lower, move top to upper, rebalance.',
      complexity: 'O(log N) add / O(1) median / O(N) space',
      keyProblems: ['LC 295 Find Median from Data Stream'],
    },
    {
      id: 'window-median',
      name: 'Sliding window median',
      trigger: '"Sliding window median".',
      template: 'Two heaps + delayed HashMap; prune stale tops before reading.',
      complexity: 'O(N log K) time / O(K) space',
      keyProblems: ['LC 480 Sliding Window Median'],
    },
    {
      id: 'two-heaps-greedy',
      name: 'Two heaps for greedy allocation',
      trigger: '"IPO", "maximize capital", "assign tasks to workers".',
      template: 'Min-heap of available capital; max-heap of profits; unlock and pick greedily.',
      complexity: 'O((N + K) log N)',
      keyProblems: ['LC 502 IPO', 'LC 1882 Process Tasks Using Servers'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Add 1 — lower Gets 1',
      explanation:
        'Stream: 1, 2, 3, 4. Push 1 into lower (MaxHeap). lower = [1], upper = []. Sizes differ by 1; median is lower.top = 1. WHY: lower holds the smaller half; with one element, it is the median.',
      state: {
        stream: [1, 2, 3, 4],
        lower: [1],
        upper: [],
        median: 1,
        action: 'Add 1 to lower. Median = 1.',
      },
    },
    {
      id: 1,
      title: 'Add 2 — Balance to Equal Sizes',
      explanation:
        'Push 2 into lower: lower becomes [2, 1] (max-heap root 2). Move lower.top (2) to upper: lower = [1], upper = [2]. Sizes equal. Median = (1 + 2) / 2 = 1.5. WHY: invariant 1 requires every lower value ≤ every upper value; moving the max of lower to upper restores it.',
      state: {
        stream: [1, 2, 3, 4],
        lower: [1],
        upper: [2],
        median: 1.5,
        action: 'Push 2, move 2 to upper. Median = 1.5.',
      },
    },
    {
      id: 2,
      title: 'Add 3 — Rebalance Back to lower',
      explanation:
        'Push 3 into lower: lower = [3, 1]. Move lower.top (3) to upper: upper = [2, 3]. Now upper is larger (2 vs 1). Move upper.top (2) back to lower: lower = [2, 1], upper = [3]. Sizes differ by 1; median = lower.top = 2. WHY: invariant 2 allows lower to be larger by 1, but not upper to be larger.',
      state: {
        stream: [1, 2, 3, 4],
        lower: [2, 1],
        upper: [3],
        median: 2,
        action: 'Push 3, move 3 to upper, move 2 back to lower. Median = 2.',
      },
    },
    {
      id: 3,
      title: 'Add 4 — Equal Again',
      explanation:
        'Push 4 into lower: lower = [4, 2, 1]. Move lower.top (4) to upper: lower = [2, 1], upper = [3, 4]. Sizes equal. Median = (2 + 3) / 2 = 2.5.',
      state: {
        stream: [1, 2, 3, 4],
        lower: [2, 1],
        upper: [3, 4],
        median: 2.5,
        action: 'Push 4, move 4 to upper. Median = 2.5.',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MinHeap and MaxHeap from heapPrimitives
class MedianFinder {
  constructor() {
    this.lower = new MaxHeap(); // smaller half
    this.upper = new MinHeap(); // larger half
  }

  addNum(num) {
    this.lower.push(num);
    this.upper.push(this.lower.pop()); // move max of lower to upper

    if (this.upper.size > this.lower.size) {
      this.lower.push(this.upper.pop()); // move min of upper back to lower
    }
  }

  findMedian() {
    if (this.lower.size === this.upper.size) {
      return (this.lower.peek() + this.upper.peek()) / 2;
    }
    return this.lower.peek();
  }
}`,

  jsExplanation: [
    {
      line: 'this.lower = new MaxHeap(); this.upper = new MinHeap();',
      note:
        'JavaScript has no built-in priority queue. MaxHeap and MinHeap are exported from this module.',
    },
    {
      line: 'this.lower.push(num); this.upper.push(this.lower.pop());',
      note:
        'The "push to lower, then move the max to upper" sequence always restores invariant 1 (all lower ≤ all upper).',
    },
    {
      line: 'if (this.upper.size > this.lower.size) this.lower.push(this.upper.pop());',
      note:
        'Restores invariant 2: lower may have one extra element, upper may not. This guarantees lower.peek() is a valid median when sizes are odd.',
    },
    {
      line: 'if (this.lower.size === this.upper.size) return (lower.peek() + upper.peek()) / 2;',
      note:
        'Even count: the median is the average of the two middle values, which are the two roots.',
    },
    {
      line: 'return this.lower.peek();',
      note:
        'Odd count: lower has one extra element, and its root is the middle value.',
    },
  ],

  javaCode: `import java.util.*;

public class MedianFinder {
    private PriorityQueue<Integer> lower; // max-heap
    private PriorityQueue<Integer> upper; // min-heap

    public MedianFinder() {
        lower = new PriorityQueue<>(Collections.reverseOrder());
        upper = new PriorityQueue<>();
    }

    public void addNum(int num) {
        lower.offer(num);
        upper.offer(lower.poll());

        if (upper.size() > lower.size()) {
            lower.offer(upper.poll());
        }
    }

    public double findMedian() {
        if (lower.size() == upper.size()) {
            return (lower.peek() + upper.peek()) / 2.0;
        }
        return lower.peek();
    }
}`,

  javaExplanation: [
    { line: 'lower = new PriorityQueue<>(Collections.reverseOrder());', note: 'reverseOrder() turns the default min-heap into a max-heap.' },
    { line: 'upper.offer(lower.poll());', note: 'Move the largest of the lower half to the upper half.' },
    { line: 'if (upper.size() > lower.size())', note: 'Rebalance so lower is never smaller than upper.' },
    { line: 'return (lower.peek() + upper.peek()) / 2.0;', note: 'Even count: average the two roots.' },
  ],

  complexity: {
    time: 'O(log N) addNum, O(1) findMedian',
    space: 'O(N)',
    aux: 'O(N)',
    explanation:
      'Each add performs at most one push and one pop on each heap → O(log N). findMedian only peeks at roots → O(1). The two heaps together store all N elements.',
  },

  bruteForce: {
    time: 'O(N log N) per median query',
    space: 'O(N)',
    note:
      'Keep an array and sort it on every findMedian call. That is O(N log N) per query. The two-heap structure maintains the sorted boundary incrementally in O(log N) per add.',
  },

  edgeCases: [
    'First element: lower has 1, upper has 0, median = that element.',
    'Even count: average the two roots; be careful with integer division in languages without floating-point.',
    'Duplicate values: the heaps handle equality; the median is still well-defined.',
    'Negative numbers: comparators handle them.',
    'Large N: O(N) space for the two heaps is expected; the stream cannot be discarded if future medians depend on it.',
  ],

  commonMistakes: [
    {
      title: 'Forgetting to rebalance',
      detail:
        'If upper.size > lower.size, lower.peek() may not exist or may not be the median. Always rebalance after every add.',
    },
    {
      title: 'Using two min-heaps',
      detail:
        'The lower half must be a max-heap so its root is the largest of the smaller half. Two min-heaps give the smallest of each half, which is not the median.',
    },
    {
      title: 'Integer division for the even case',
      detail:
        'In Java/C++, (a + b) / 2 truncates. Use / 2.0. In JavaScript, division is floating-point by default, so this is less of a trap.',
    },
    {
      title: 'Assuming a heap supports arbitrary deletion',
      detail:
        'It does not. Sliding window median requires lazy deletion; see the slidingWindowMedian subpattern.',
    },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Find Median from Data Stream', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
    { level: 'Hard', title: 'Sliding Window Median', url: 'https://leetcode.com/problems/sliding-window-median/' },
    { level: 'Hard', title: 'IPO', url: 'https://leetcode.com/problems/ipo/' },
    { level: 'Hard', title: 'Process Tasks Using Servers', url: 'https://leetcode.com/problems/process-tasks-using-servers/' },
  ],

  quickRevision: [
    'Max-heap for the lower half; min-heap for the upper half.',
    'Invariant: max(lower) ≤ min(upper), |sizes| ≤ 1.',
    'Add: push lower, move max to upper, rebalance.',
    'Median: root of lower if odd, average of roots if even.',
    'O(log N) add, O(1) median.',
  ],
};

// ============================================================
// TYPE 5 — LAZY DELETION — The Ghost Protocol
// ============================================================
export const slidingWindowMedian = {
  id: 'sliding-window-median',
  patternId: 'heap',
  title: 'Sliding Window Median',
  subtitle: 'The Ghost Protocol',
  type: 'sliding-window-median',
  difficulty: 'Hard',
  family: 'Heap / Priority Queue',
  subpattern: 'Two heaps + lazy deletion (HashMap of pending removals)',

  coreConcept: {
    what:
      'Two heaps maintain the median, and a HashMap records values that have left the window but are still physically inside a heap. Before reading a root, prune any value marked as deleted.',
    why:
      'A heap cannot delete an arbitrary element in O(log N). Instead of searching for it, mark it as deleted in O(1). When it reaches the root, pop and discard it. This is amortized O(log N).',
    when:
      'A sliding window moves over a stream and you need the median of each window.',
    whenNotToUse: [
      'The window is fixed and you only need the maximum — a monotonic deque is O(N).',
      'You need arbitrary deletions without a window — consider an order-statistic tree.',
    ],
    properties: [
      'delayed Map counts pending deletions.',
      'active sizes track lowerSize and upperSize excluding delayed elements.',
      'prune() pops roots that are marked delayed.',
      'rebalance() restores the two-heap invariants.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Sliding window median."',
      '"Median of every window of size K."',
      'A heap problem where elements leave the active set over time.',
    ],
    inputs: ['Array nums', 'Window size k'],
    outputs: ['Median for each window'],
    constraints: ['O(N log K) time', 'O(K) space', 'Must handle duplicate values in delayed Map'],
    triageQuestions: [
      'Does the window slide, requiring removal of old elements?',
      'Can you tolerate stale elements inside the heap? If yes, lazy deletion works.',
      'Are there duplicate values? The delayed Map must count occurrences, not just set a boolean.',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'First Window [1, 3, -1]',
      explanation:
        'Add 1, 3, -1 to the two-heap structure. After adds: lower = [1], upper = [3]. The -1 is absorbed through rebalancing. Median = 1. The window is now full at k = 3.',
      state: {
        nums: [1, 3, -1, -3, 5, 3, 6, 7],
        k: 3,
        window: [1, 3, -1],
        lower: [1],
        upper: [3],
        delayed: {},
        median: 1,
        action: 'First window complete. Median = 1.',
      },
    },
    {
      id: 1,
      title: 'Slide: Remove 1, Add -3',
      explanation:
        'The window becomes [3, -1, -3]. Mark 1 as delayed. Add -3. After rebalancing, lower = [-1], upper = [3]. Median = -1. The delayed 1 is still physically in the heap but is ignored when it reaches a root.',
      state: {
        nums: [1, 3, -1, -3, 5, 3, 6, 7],
        k: 3,
        window: [3, -1, -3],
        lower: [-1],
        upper: [3],
        delayed: { 1: 1 },
        median: -1,
        action: 'Remove 1 (delayed), add -3. Median = -1.',
      },
    },
    {
      id: 2,
      title: 'Slide: Remove 3, Add 5',
      explanation:
        'Window: [-1, -3, 5]. Mark 3 delayed. Add 5. Rebalance. Median = -1. If 3 were at a root, prune() would pop it and decrement delayed[3] to 0.',
      state: {
        nums: [1, 3, -1, -3, 5, 3, 6, 7],
        k: 3,
        window: [-1, -3, 5],
        lower: [-1],
        upper: [5],
        delayed: { 1: 1, 3: 1 },
        median: -1,
        action: 'Remove 3 (delayed), add 5. Median = -1.',
      },
    },
    {
      id: 3,
      title: 'Continue to End',
      explanation:
        'The remaining windows produce medians 3, 5, 6. The delayed Map accumulates stale counts; prune() discards them only when they surface at a root. At the end, the result array is [1, -1, -1, 3, 5, 6].',
      state: {
        nums: [1, 3, -1, -3, 5, 3, 6, 7],
        k: 3,
        window: [5, 3, 6],
        lower: [5],
        upper: [6],
        delayed: { 1: 1, 3: 1, '-1': 1, '-3': 1 },
        median: 5,
        action: 'Continue sliding. Result = [1, -1, -1, 3, 5, 6].',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MinHeap and MaxHeap from heapPrimitives
const medianSlidingWindow = (nums, k) => {
  const lower = new MaxHeap(); // smaller half
  const upper = new MinHeap(); // larger half
  const delayed = new Map();   // value -> pending deletion count
  let lowerSize = 0;           // active size of lower
  let upperSize = 0;           // active size of upper

  const prune = (heap) => {
    while (!heap.isEmpty() && (delayed.get(heap.peek()) || 0) > 0) {
      const value = heap.pop();
      delayed.set(value, delayed.get(value) - 1);
    }
  };

  const rebalance = () => {
    prune(lower);
    prune(upper);

    if (lowerSize > upperSize + 1) {
      upper.push(lower.pop());
      lowerSize--;
      upperSize++;
      prune(lower);
    } else if (upperSize > lowerSize) {
      lower.push(upper.pop());
      upperSize--;
      lowerSize++;
      prune(upper);
    }
  };

  const add = (num) => {
    if (lower.isEmpty() || num <= lower.peek()) {
      lower.push(num);
      lowerSize++;
    } else {
      upper.push(num);
      upperSize++;
    }
    rebalance();
  };

  const remove = (num) => {
    delayed.set(num, (delayed.get(num) || 0) + 1);

    prune(lower);
    if (num <= lower.peek()) {
      lowerSize--;
    } else {
      upperSize--;
    }
    rebalance();
  };

  const median = () => {
    if (lowerSize === upperSize) {
      return (lower.peek() + upper.peek()) / 2;
    }
    return lower.peek();
  };

  const result = [];
  for (let i = 0; i < nums.length; i++) {
    add(nums[i]);

    if (i >= k) {
      remove(nums[i - k]);
    }

    if (i >= k - 1) {
      result.push(median());
    }
  }

  return result;
};`,

  jsExplanation: [
    {
      line: 'const delayed = new Map();',
      note:
        'The Map counts how many times each value is pending deletion. Duplicates require counts, not a Set.',
    },
    {
      line: 'while (!heap.isEmpty() && (delayed.get(heap.peek()) || 0) > 0)',
      note:
        'prune() discards stale roots. It is called before every read of a root so the median never sees a deleted value.',
    },
    {
      line: 'lowerSize and upperSize track active elements',
      note:
        'These counters exclude delayed elements. They drive rebalance(), which must use active sizes, not heap.size.',
    },
    {
      line: 'if (num <= lower.peek()) lowerSize--;',
      note:
        'When removing, decide which heap owns the element by comparing with lower.peek(). Prune lower first so the comparison is against an active value.',
    },
    {
      line: 'if (i >= k) remove(nums[i - k]);',
      note:
        'Remove the element that just left the window before recording the median for the current window.',
    },
  ],

  javaCode: `class MedianSlidingWindow {
    private PriorityQueue<Integer> lower;
    private PriorityQueue<Integer> upper;
    private Map<Integer, Integer> delayed;
    private int lowerSize;
    private int upperSize;

    public double[] medianSlidingWindow(int[] nums, int k) {
        lower = new PriorityQueue<>(Collections.reverseOrder());
        upper = new PriorityQueue<>();
        delayed = new HashMap<>();
        lowerSize = 0;
        upperSize = 0;

        double[] result = new double[nums.length - k + 1];

        for (int i = 0; i < nums.length; i++) {
            add(nums[i]);
            if (i >= k) remove(nums[i - k]);
            if (i >= k - 1) result[i - k + 1] = median();
        }

        return result;
    }

    private void add(int num) {
        if (lower.isEmpty() || num <= lower.peek()) {
            lower.offer(num);
            lowerSize++;
        } else {
            upper.offer(num);
            upperSize++;
        }
        rebalance();
    }

    private void remove(int num) {
        delayed.merge(num, 1, Integer::sum);

        prune(lower);
        if (num <= lower.peek()) {
            lowerSize--;
        } else {
            upperSize--;
        }
        rebalance();
    }

    private void prune(PriorityQueue<Integer> heap) {
        while (!heap.isEmpty() && delayed.getOrDefault(heap.peek(), 0) > 0) {
            int value = heap.poll();
            delayed.merge(value, -1, Integer::sum);
        }
    }

    private void rebalance() {
        prune(lower);
        prune(upper);

        if (lowerSize > upperSize + 1) {
            upper.offer(lower.poll());
            lowerSize--;
            upperSize++;
            prune(lower);
        } else if (upperSize > lowerSize) {
            lower.offer(upper.poll());
            upperSize--;
            lowerSize++;
            prune(upper);
        }
    }

    private double median() {
        if (lowerSize == upperSize) {
            return (lower.peek() + upper.peek()) / 2.0;
        }
        return lower.peek();
    }
}`,

  javaExplanation: [
    { line: 'delayed.merge(num, 1, Integer::sum);', note: 'Count pending deletions; duplicates need counts.' },
    { line: 'prune(lower);', note: 'Discard stale roots before comparing num with lower.peek().' },
    { line: 'if (num <= lower.peek())', note: 'The element belongs to lower if it is ≤ the current lower root.' },
    { line: 'lowerSize-- / upperSize--', note: 'Active sizes, not heap sizes, drive rebalancing.' },
  ],

  complexity: {
    time: 'O(N log K)',
    space: 'O(K)',
    aux: 'O(K)',
    explanation:
      'Each element is added once and removed once; each heap operation is O(log K). prune() pops each delayed element at most once, so its total cost is bounded by the number of pushes. The delayed Map holds at most K distinct values in the window.',
  },

  bruteForce: {
    time: 'O(N K log K)',
    space: 'O(K)',
    note:
      'Copy each window of size K into a new array, sort it, and take the middle. That is O(K log K) per window and O(N K log K) total. Two heaps with lazy deletion reduce this to O(N log K).',
  },

  edgeCases: [
    'k = 1 → every window has one element; median is the element itself.',
    'k = N → one window; same as static median.',
    'Duplicate values in the window → delayed Map must count, not set a boolean.',
    'k is even → median is the average of two roots; use floating-point division.',
    'The element being removed is at a heap root → prune() must run before the ownership comparison.',
    'The element being removed is not at a root → it stays in the heap as a ghost until it surfaces.',
  ],

  commonMistakes: [
    {
      title: 'Using heap.size instead of active size in rebalance',
      detail:
        'Delayed elements inflate heap.size. Rebalancing on physical size produces wrong medians. Track lowerSize and upperSize explicitly.',
    },
    {
      title: 'Using a Set instead of a count Map for delayed',
      detail:
        'With duplicate values, one removal may leave another copy active. A Set would incorrectly discard both.',
    },
    {
      title: 'Comparing num with lower.peek() before pruning lower',
      detail:
        'If lower.peek() is a stale value, the ownership decision is wrong. Always prune the heap you are peeking at.',
    },
    {
      title: 'Forgetting to prune after moving an element between heaps',
      detail:
        'After a move, the new root may be stale. prune() must be called after every push/pop that changes a root.',
    },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Sliding Window Median', url: 'https://leetcode.com/problems/sliding-window-median/' },
    { level: 'Hard', title: 'Find Median from Data Stream', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
    { level: 'Hard', title: 'Sliding Window Maximum', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
  ],

  quickRevision: [
    'Two heaps + delayed Map of counts.',
    'prune() before every root read and after every move.',
    'Track active sizes, not heap sizes.',
    'O(N log K) time, O(K) space.',
  ],
};

// ============================================================
// TYPE 4 — SCHEDULING / GREEDY — The Task Master
// ============================================================
export const schedulingHeap = {
  id: 'scheduling-heap',
  patternId: 'heap',
  title: 'Scheduling / Greedy with a Heap',
  subtitle: 'The Task Master',
  type: 'scheduling-heap',
  difficulty: 'Medium',
  family: 'Heap / Priority Queue',
  subpattern: 'Always process the most urgent / least loaded next item',

  coreConcept: {
    what:
      'At every time step, greedily pick the best available task using a heap. The heap answers "what is the most frequent task not on cooldown?" or "which room is free earliest?" in O(log N).',
    why:
      'Scheduling problems have a greedy optimal substructure: always choosing the most constrained resource first leads to the minimum total time. A heap makes that greedy choice efficient.',
    when:
      'Task Scheduler, Meeting Rooms II, Reorganize String, CPU simulation, "minimum time" with cooldown or resource constraints.',
    whenNotToUse: [
      'The problem is a pure interval scheduling maximization → sort by end time, no heap.',
      'The number of resources is fixed and small → a simple array of end times may suffice.',
      'The greedy choice is not obvious → verify with exchange argument before committing.',
    ],
    properties: [
      'Max-heap by frequency for cooldown problems.',
      'Min-heap by end time for room/resource problems.',
      'A cooldown queue or delayed list holds tasks waiting to become available.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Task Scheduler", "minimum intervals", "cooldown".',
      '"Meeting Rooms II", "minimum number of rooms".',
      '"Reorganize String", "rearrange so no two adjacent are equal".',
      '"CPU scheduling", "assign tasks to workers".',
    ],
    inputs: ['Task list with frequencies', 'Interval list', 'Cooldown n', 'Number of workers'],
    outputs: ['Minimum time', 'Minimum rooms/resources', 'A valid rearrangement'],
    constraints: [
      'Time O(N log N) or O(N log K).',
      'Space O(N) for frequency maps and heaps.',
      'Greedy proof: always process the most frequent/earliest-ending task.',
    ],
    triageQuestions: [
      'Does the problem ask for "minimum time" or "minimum rooms"?',
      'Is there a cooldown between identical tasks?',
      'Are there intervals that must be assigned to resources?',
      'Is the greedy choice "most frequent first" or "earliest end first"?',
    ],
    decisionTree: `
Does the problem involve scheduling tasks or intervals?
├─ No → not this pattern.
└─ Yes
   ├─ Cooldown between identical tasks → MaxHeap by frequency + cooldown queue.
   ├─ Intervals assigned to rooms → MinHeap of end times.
   ├─ No two adjacent equal → MaxHeap by frequency + cooldown of size 1.
   ├─ Maximize profit with capital constraints → two heaps (capital + profit).
   └─ Pure interval maximization → sort by end time, no heap.
`,
  },

  subPatterns: [
    {
      id: 'task-scheduler',
      name: 'Task Scheduler with cooldown',
      trigger: '"Minimum intervals", "cooldown n", "same task must be separated".',
      template: 'MaxHeap of frequencies; cooldown queue of (availableTime, remainingFreq).',
      complexity: 'O(N log N)',
      keyProblems: ['LC 621 Task Scheduler'],
    },
    {
      id: 'meeting-rooms',
      name: 'Meeting Rooms II',
      trigger: '"Minimum number of rooms", "overlapping intervals".',
      template: 'Sort by start; MinHeap of end times; if current start >= earliest end, reuse room.',
      complexity: 'O(N log N)',
      keyProblems: ['LC 253 Meeting Rooms II'],
    },
    {
      id: 'reorganize-string',
      name: 'Reorganize String',
      trigger: '"Rearrange so no two adjacent characters are the same".',
      template: 'MaxHeap by frequency; hold previous char in a temporary slot for one step.',
      complexity: 'O(N log N)',
      keyProblems: ['LC 767 Reorganize String', 'LC 358 Rearrange String k Distance Apart'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Task Scheduler — Frequencies A:3, B:3, n = 2',
      explanation:
        'tasks = [A, A, A, B, B, B], cooldown n = 2. Build a max-heap of frequencies: [3, 3]. At time 1, execute the most frequent task (A). Its frequency drops to 2; it goes to the cooldown queue until time 1 + 2 = 3.',
      state: {
        tasks: ['A', 'A', 'A', 'B', 'B', 'B'],
        n: 2,
        time: 1,
        maxHeap: [3],
        cooldown: [[3, 2]],
        lastTask: 'A',
        action: 'Time 1: execute A (3→2). Cooldown until time 3.',
      },
    },
    {
      id: 1,
      title: 'Time 2 — Execute B',
      explanation:
        'Cooldown head (time 3) has not arrived. Execute the most frequent available task: B (3→2). B goes to cooldown until time 2 + 2 = 4.',
      state: {
        tasks: ['A', 'A', 'A', 'B', 'B', 'B'],
        n: 2,
        time: 2,
        maxHeap: [],
        cooldown: [[3, 2], [4, 2]],
        lastTask: 'B',
        action: 'Time 2: execute B (3→2). Cooldown until time 4.',
      },
    },
    {
      id: 2,
      title: 'Time 3 — Idle, A Becomes Available',
      explanation:
        'maxHeap is empty, so no task can execute — this is an idle slot. The cooldown head has time 3, which equals the current time, so A (remaining frequency 2) returns to the maxHeap.',
      state: {
        tasks: ['A', 'A', 'A', 'B', 'B', 'B'],
        n: 2,
        time: 3,
        maxHeap: [2],
        cooldown: [[4, 2]],
        lastTask: null,
        action: 'Time 3: idle. A returns to maxHeap.',
      },
    },
    {
      id: 3,
      title: 'Time 4 — Execute A, B Returns',
      explanation:
        'Execute A (2→1). A goes to cooldown until time 4 + 2 = 6. The cooldown head (time 4) is due, so B (frequency 2) returns to the maxHeap.',
      state: {
        tasks: ['A', 'A', 'A', 'B', 'B', 'B'],
        n: 2,
        time: 4,
        maxHeap: [2],
        cooldown: [[6, 1]],
        lastTask: 'A',
        action: 'Time 4: execute A (2→1). B returns to maxHeap.',
      },
    },
    {
      id: 4,
      title: 'Time 5 — Execute B',
      explanation:
        'Execute B (2→1). B goes to cooldown until time 5 + 2 = 7. maxHeap is now empty.',
      state: {
        tasks: ['A', 'A', 'A', 'B', 'B', 'B'],
        n: 2,
        time: 5,
        maxHeap: [],
        cooldown: [[6, 1], [7, 1]],
        lastTask: 'B',
        action: 'Time 5: execute B (2→1). Cooldown until time 7.',
      },
    },
    {
      id: 5,
      title: 'Times 6–8 — Finish',
      explanation:
        'Time 6: idle, A returns (frequency 1) and executes → no cooldown push. Time 7: B returns (frequency 1) and executes. Time 8: A executes its final copy. Total time = 8.',
      state: {
        tasks: ['A', 'A', 'A', 'B', 'B', 'B'],
        n: 2,
        time: 8,
        maxHeap: [],
        cooldown: [],
        lastTask: 'A',
        action: 'Done. Minimum intervals = 8.',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MaxHeap from heapPrimitives
const leastInterval = (tasks, n) => {
  const freq = new Map();
  for (const task of tasks) {
    freq.set(task, (freq.get(task) || 0) + 1);
  }

  const maxHeap = new MaxHeap();
  for (const count of freq.values()) {
    maxHeap.push(count);
  }

  let time = 0;
  const cooldown = []; // [availableTime, remainingFreq]
  let head = 0;        // pointer instead of Array.shift (O(n))

  while (!maxHeap.isEmpty() || head < cooldown.length) {
    time++;

    if (!maxHeap.isEmpty()) {
      const remaining = maxHeap.pop() - 1;
      if (remaining > 0) {
        cooldown.push([time + n, remaining]);
      }
    }

    if (head < cooldown.length && cooldown[head][0] === time) {
      maxHeap.push(cooldown[head][1]);
      head++;
    }
  }

  return time;
};`,

  jsExplanation: [
    {
      line: 'const maxHeap = new MaxHeap();',
      note:
        'MaxHeap is needed because we always execute the most frequent task. In JavaScript there is no built-in priority queue.',
    },
    {
      line: 'const cooldown = []; let head = 0;',
      note:
        'Array.shift() is O(n). A head pointer gives O(1) dequeue while keeping the queue simple. Tasks become available in non-decreasing time order, so a pointer is sufficient.',
    },
    {
      line: 'if (!maxHeap.isEmpty()) { const remaining = maxHeap.pop() - 1; ... }',
      note:
        'Execute the most frequent available task. If it still has copies left, put it on cooldown.',
    },
    {
      line: 'if (cooldown[head][0] === time) maxHeap.push(cooldown[head][1]);',
      note:
        'A task becomes available exactly at time + n. Push it back into the maxHeap so it can compete for the next slot.',
    },
    {
      line: 'while (!maxHeap.isEmpty() || head < cooldown.length)',
      note:
        'The loop continues until both the heap and the cooldown queue are empty. Idle slots increment time but execute nothing.',
    },
  ],

  jsMeetingRoomsCode: `// Requires MinHeap from heapPrimitives
const minMeetingRooms = (intervals) => {
  if (intervals.length === 0) return 0;

  intervals.sort((a, b) => a[0] - b[0]); // sort by start time

  const endHeap = new MinHeap(); // earliest end time at root
  endHeap.push(intervals[0][1]);

  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];

    if (start >= endHeap.peek()) {
      endHeap.pop(); // reuse the room that became free earliest
    }

    endHeap.push(end);
  }

  return endHeap.size; // number of rooms concurrently in use
};`,

  javaCode: `import java.util.*;

public class TaskScheduler {
    public int leastInterval(char[] tasks, int n) {
        Map<Character, Integer> freq = new HashMap<>();
        for (char task : tasks) {
            freq.merge(task, 1, Integer::sum);
        }

        PriorityQueue<Integer> maxHeap =
            new PriorityQueue<>(Collections.reverseOrder());
        for (int count : freq.values()) {
            maxHeap.offer(count);
        }

        int time = 0;
        Queue<int[]> cooldown = new LinkedList<>();

        while (!maxHeap.isEmpty() || !cooldown.isEmpty()) {
            time++;

            if (!maxHeap.isEmpty()) {
                int remaining = maxHeap.poll() - 1;
                if (remaining > 0) {
                    cooldown.offer(new int[]{time + n, remaining});
                }
            }

            if (!cooldown.isEmpty() && cooldown.peek()[0] == time) {
                maxHeap.offer(cooldown.poll()[1]);
            }
        }

        return time;
    }
}`,

  javaExplanation: [
    { line: 'PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());', note: 'Max-heap by frequency.' },
    { line: 'int remaining = maxHeap.poll() - 1;', note: 'Execute the most frequent task.' },
    { line: 'cooldown.offer(new int[]{time + n, remaining});', note: 'Schedule it to return after cooldown.' },
    { line: 'if (cooldown.peek()[0] == time) maxHeap.offer(cooldown.poll()[1]);', note: 'Release tasks whose cooldown just expired.' },
  ],

  complexity: {
    time: 'O(N log N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation:
      'Building the frequency map is O(N). Heap operations are O(log K) where K is the number of distinct tasks, so O(N log K) ≤ O(N log N). The cooldown queue holds at most K tasks. For Meeting Rooms II, sorting is O(N log N) and each interval does one heap operation → O(N log N).',
  },

  bruteForce: {
    time: 'O(N^2) or exponential for Task Scheduler',
    space: 'O(N)',
    note:
      'A brute-force scheduler could simulate every possible task ordering and pick the shortest valid schedule. That is exponential. The greedy + max-heap simulation runs in O(N log N). For Meeting Rooms II, a brute-force check of every room assignment is O(2^N); the heap solution is O(N log N).',
  },

  edgeCases: [
    'n = 0 → no cooldown; answer is the number of tasks.',
    'All tasks identical → the cooldown dominates; time = (count - 1) * (n + 1) + 1.',
    'Only one task type → same formula.',
    'More task types than cooldown slots → no idle time; time = N.',
    'Meeting Rooms II with empty intervals → 0.',
    'Meeting Rooms II with one interval → 1.',
    'Intervals with equal start and end times → start >= end reuses the room.',
  ],

  commonMistakes: [
    {
      title: 'Using a min-heap for Task Scheduler',
      detail:
        'The greedy choice is the most frequent task. A min-heap would pick the least frequent, producing a suboptimal schedule.',
    },
    {
      title: 'Using Array.shift() for the cooldown queue',
      detail:
        'shift() is O(n). For large N, use a head pointer or a proper deque.',
    },
    {
      title: 'Not handling idle slots',
      detail:
        'When the max-heap is empty but the cooldown queue is not, time still increments. The loop must continue.',
    },
    {
      title: 'Meeting Rooms II: sorting by end time instead of start time',
      detail:
        'Sorting by start time ensures rooms are considered in the order they are needed. Sorting by end time breaks the greedy reuse logic.',
    },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Task Scheduler', url: 'https://leetcode.com/problems/task-scheduler/' },
    { level: 'Medium', title: 'Meeting Rooms II', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
    { level: 'Medium', title: 'Reorganize String', url: 'https://leetcode.com/problems/reorganize-string/' },
    { level: 'Hard', title: 'Rearrange String k Distance Apart', url: 'https://leetcode.com/problems/rearrange-string-k-distance-apart/' },
    { level: 'Hard', title: 'Find Minimum Time to Finish All Jobs', url: 'https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/' },
    { level: 'Medium', title: 'Single-Threaded CPU', url: 'https://leetcode.com/problems/single-threaded-cpu/' },
  ],

  quickRevision: [
    'Task Scheduler: max-heap by frequency + cooldown queue.',
    'Meeting Rooms II: sort by start + min-heap of end times.',
    'Reorganize String: max-heap by frequency + hold previous char for one step.',
    'Greedy proof: always process the most constrained task first.',
    'O(N log N) time.',
  ],
};

// ============================================================
// SIMULATION — LAST STONE WEIGHT — The Smash Room
// ============================================================
export const heapSimulation = {
  id: 'heap-simulation',
  patternId: 'heap',
  title: 'Heap Simulation',
  subtitle: 'The Smash Room',
  type: 'heap-simulation',
  difficulty: 'Easy',
  family: 'Heap / Priority Queue',
  subpattern: 'Repeatedly extract the max/min and reinsert a derived value',

  coreConcept: {
    what:
      'Simulate a process that repeatedly needs the largest or smallest available item. A heap gives that item in O(log N), and the derived result is pushed back.',
    why:
      'The process is defined by a greedy "take the extreme" rule. A heap is the natural data structure for repeated extreme access without re-sorting.',
    when:
      'Last Stone Weight, "repeatedly pick the largest two", "repeatedly pick the minimum", simple simulation problems.',
    whenNotToUse: [
      'The number of operations is small and N is small → sorting once may suffice.',
      'You need more than one extreme at a time → extract two, push one derived value.',
    ],
    properties: [
      'MaxHeap for "largest" simulations.',
      'MinHeap for "smallest" simulations.',
      'Each iteration pops one or two elements and pushes at most one derived element.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Repeatedly pick the two largest / smallest."',
      '"Smash stones", "reduce array", "combine two numbers".',
      '"Simulate a process" where each step depends on the current max/min.',
    ],
    inputs: ['Array of numbers'],
    outputs: ['Final remaining value or simulated result'],
    constraints: ['O(N log N) time', 'O(N) space', 'Each element is pushed/popped a constant number of times'],
    triageQuestions: [
      'Does each step depend on the current largest or smallest element?',
      'Is a derived value reinserted into the pool?',
      'Is the number of steps O(N)?',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'Build Max-Heap [8, 7, 4, 2, 1, 1]',
      explanation:
        'stones = [2, 7, 4, 1, 8, 1]. Push all values into a MaxHeap. Root is 8. WHY: Last Stone Weight always smashes the two heaviest stones, so the heap must give the maximum in O(1).',
      state: {
        stones: [2, 7, 4, 1, 8, 1],
        maxHeap: [8, 7, 4, 2, 1, 1],
        action: 'Build MaxHeap. Root = 8.',
      },
    },
    {
      id: 1,
      title: 'Smash 8 and 7 → Push 1',
      explanation:
        'Pop 8 (largest) and 7 (second largest). Their difference is 1, which is pushed back. Heap becomes [4, 2, 1, 1, 1]. WHY: the two heaviest stones destroy each other partially, and the remainder is a new stone.',
      state: {
        stones: [2, 7, 4, 1, 8, 1],
        maxHeap: [4, 2, 1, 1, 1],
        action: 'Smash 8 and 7. Push 1.',
      },
    },
    {
      id: 2,
      title: 'Smash 4 and 2 → Push 2',
      explanation:
        'Pop 4 and 2. Difference 2 is pushed back. Heap becomes [2, 1, 1, 1].',
      state: {
        stones: [2, 7, 4, 1, 8, 1],
        maxHeap: [2, 1, 1, 1],
        action: 'Smash 4 and 2. Push 2.',
      },
    },
    {
      id: 3,
      title: 'Smash 2 and 1 → Push 1',
      explanation:
        'Pop 2 and 1. Difference 1 is pushed back. Heap becomes [1, 1, 1].',
      state: {
        stones: [2, 7, 4, 1, 8, 1],
        maxHeap: [1, 1, 1],
        action: 'Smash 2 and 1. Push 1.',
      },
    },
    {
      id: 4,
      title: 'Smash 1 and 1 → No Push',
      explanation:
        'Pop 1 and 1. Difference 0, so nothing is pushed. Heap becomes [1]. WHY: equal stones destroy each other completely.',
      state: {
        stones: [2, 7, 4, 1, 8, 1],
        maxHeap: [1],
        action: 'Smash 1 and 1. No push.',
      },
    },
    {
      id: 5,
      title: 'Return 1 — Done',
      explanation:
        'Only one stone remains: 1. The simulation stops when the heap has fewer than two elements.',
      state: {
        stones: [2, 7, 4, 1, 8, 1],
        maxHeap: [1],
        action: 'Done. Last stone weight = 1.',
        found: true,
      },
    },
  ],

  jsCode: `// Requires MaxHeap from heapPrimitives
const lastStoneWeight = (stones) => {
  const maxHeap = new MaxHeap();
  for (const stone of stones) {
    maxHeap.push(stone);
  }

  while (maxHeap.size > 1) {
    const y = maxHeap.pop(); // largest
    const x = maxHeap.pop(); // second largest

    if (y !== x) {
      maxHeap.push(y - x);
    }
  }

  return maxHeap.isEmpty() ? 0 : maxHeap.peek();
};`,

  jsExplanation: [
    {
      line: 'const maxHeap = new MaxHeap();',
      note: 'The simulation always needs the two largest stones; MaxHeap gives that in O(log N).',
    },
    {
      line: 'while (maxHeap.size > 1)',
      note: 'Stop when zero or one stone remains. The loop condition prevents popping from an empty heap.',
    },
    {
      line: 'const y = maxHeap.pop(); const x = maxHeap.pop();',
      note: 'Pop the largest and second largest. The heap property ensures the order.',
    },
    {
      line: 'if (y !== x) maxHeap.push(y - x);',
      note: 'Only push a non-zero remainder. Equal stones disappear entirely.',
    },
    {
      line: 'return maxHeap.isEmpty() ? 0 : maxHeap.peek();',
      note: 'Handle the all-destroyed case; otherwise return the last stone.',
    },
  ],

  javaCode: `class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> maxHeap =
            new PriorityQueue<>(Collections.reverseOrder());

        for (int stone : stones) maxHeap.offer(stone);

        while (maxHeap.size() > 1) {
            int y = maxHeap.poll();
            int x = maxHeap.poll();
            if (y != x) maxHeap.offer(y - x);
        }

        return maxHeap.isEmpty() ? 0 : maxHeap.peek();
    }
}`,

  javaExplanation: [
    { line: 'PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());', note: 'Max-heap for the two heaviest stones.' },
    { line: 'int y = maxHeap.poll(); int x = maxHeap.poll();', note: 'Pop the two largest.' },
    { line: 'if (y != x) maxHeap.offer(y - x);', note: 'Push the remainder if non-zero.' },
    { line: 'return maxHeap.isEmpty() ? 0 : maxHeap.peek();', note: 'Handle the all-destroyed case.' },
  ],

  complexity: {
    time: 'O(N log N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation:
      'Each iteration pops two stones and pushes at most one. The total number of heap operations is O(N), each O(log N), so O(N log N). The heap holds at most N stones.',
  },

  bruteForce: {
    time: 'O(N^2 log N) or O(N^2)',
    space: 'O(N)',
    note:
      'Re-sort the array after every smash. That is O(N log N) per iteration and O(N^2 log N) total. The heap avoids re-sorting by maintaining the extreme in O(log N).',
  },

  edgeCases: [
    'One stone → return that stone.',
    'Two equal stones → return 0.',
    'All stones equal → the heap size decreases by 2 each iteration; result is 0 if N is even, the stone value if N is odd.',
    'Empty array → return 0.',
    'Large N → O(N log N) is fine; O(N^2) sorting simulation may TLE.',
  ],

  commonMistakes: [
    {
      title: 'Using a min-heap',
      detail:
        'The simulation needs the two largest stones. A min-heap gives the smallest, producing a different process.',
    },
    {
      title: 'Pushing zero back',
      detail:
        'If the two stones are equal, the difference is 0. Pushing 0 leaves a "ghost" stone that can affect later iterations. Only push when the difference is non-zero.',
    },
    {
      title: 'Not handling the empty heap',
      detail:
        'When all stones are destroyed, the heap is empty. Guard before calling peek().',
    },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Last Stone Weight', url: 'https://leetcode.com/problems/last-stone-weight/' },
    { level: 'Medium', title: 'Seat Reservation Manager', url: 'https://leetcode.com/problems/seat-reservation-manager/' },
    { level: 'Medium', title: 'Minimum Cost to Connect Sticks', url: 'https://leetcode.com/problems/minimum-cost-to-connect-sticks/' },
  ],

  quickRevision: [
    'Max-heap for "take the two largest".',
    'Pop two, push the non-zero difference.',
    'Stop when size ≤ 1.',
    'O(N log N) time, O(N) space.',
  ],
};

// ============================================================
// IMPLEMENTATION ATTACHMENTS
// ============================================================
attachImplementations(topKElements, {
  pseudocode: `minHeap ← empty
FOR each value:
  push value
  IF heap size > K: pop minimum
RETURN heap minimum`,
  javascript: `const findKthLargest = (nums, k) => {
  const minHeap = new MinHeap();
  for (const num of nums) {
    minHeap.push(num);
    if (minHeap.size > k) minHeap.pop();
  }
  return minHeap.peek();
};`,
  python: `import heapq

class Solution:
  def findKthLargest(self, nums: list[int], k: int) -> int:
    smallest = []
    for value in nums:
      heapq.heappush(smallest, value)
      if len(smallest) > k:
        heapq.heappop(smallest)
    return smallest[0]`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> smallest;
    for (int value : nums) {
      smallest.push(value);
      if (smallest.size() > k) smallest.pop();
    }
    return smallest.top();
  }
};`,
});

attachImplementations(streamingTopK, {
  pseudocode: `CLASS KthLargest:
  INIT(k, nums):
    heap ← min-heap
    FOR num in nums: add(num)
  ADD(val):
    push val
    IF heap size > k: pop minimum
    RETURN heap minimum`,
  javascript: `class KthLargest {
  constructor(k, nums) {
    this.k = k;
    this.minHeap = new MinHeap();
    for (const num of nums) this.add(num);
  }
  add(val) {
    this.minHeap.push(val);
    if (this.minHeap.size > this.k) this.minHeap.pop();
    return this.minHeap.peek();
  }
}`,
  python: `import heapq

class KthLargest:
  def __init__(self, k: int, nums: list[int]):
    self.k = k
    self.heap = []
    for num in nums:
      self.add(num)

  def add(self, val: int) -> int:
    heapq.heappush(self.heap, val)
    if len(self.heap) > self.k:
      heapq.heappop(self.heap)
    return self.heap[0]`,
  cpp: `class KthLargest {
  int k;
  priority_queue<int, vector<int>, greater<int>> heap;
public:
  KthLargest(int k, vector<int>& nums) : k(k) {
    for (int num : nums) add(num);
  }
  int add(int val) {
    heap.push(val);
    if (heap.size() > k) heap.pop();
    return heap.top();
  }
};`,
});

attachImplementations(mergeKLists, {
  pseudocode: `heap ← all non-null list heads
dummy, tail ← new nodes
WHILE heap is not empty:
  node ← extract minimum; append node to tail
  IF node.next exists: push node.next
RETURN dummy.next`,
  javascript: `const mergeKLists = (lists) => {
  const minHeap = new MinHeap((a, b) => a.val - b.val);
  for (const head of lists) if (head) minHeap.push(head);

  const dummy = { val: 0, next: null };
  let tail = dummy;

  while (!minHeap.isEmpty()) {
    const node = minHeap.pop();
    tail.next = node;
    tail = node;
    if (node.next) minHeap.push(node.next);
  }
  return dummy.next;
};`,
  python: `import heapq
import itertools

class Solution:
  def mergeKLists(self, lists):
    heap, order = [], itertools.count()
    for node in lists:
      if node:
        heapq.heappush(heap, (node.val, next(order), node))
    dummy = tail = ListNode(0)
    while heap:
      _, _, node = heapq.heappop(heap)
      tail.next = node
      tail = node
      if node.next:
        heapq.heappush(heap, (node.next.val, next(order), node.next))
    return dummy.next`,
  cpp: `#include <queue>
#include <vector>
using namespace std;

class Solution {
  struct Compare {
    bool operator()(ListNode* a, ListNode* b) const { return a->val > b->val; }
  };
public:
  ListNode* mergeKLists(vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, Compare> heap;
    for (ListNode* node : lists) if (node) heap.push(node);
    ListNode dummy(0), *tail = &dummy;
    while (!heap.empty()) {
      ListNode* node = heap.top(); heap.pop();
      tail->next = node; tail = node;
      if (node->next) heap.push(node->next);
    }
    return dummy.next;
  }
};`,
});

attachImplementations(twoHeaps, {
  pseudocode: `lower ← max-heap; upper ← min-heap
ADD(value):
  push value into lower; move lower maximum to upper
  IF upper larger: move upper minimum back to lower
MEDIAN():
  IF sizes equal: average both roots
  ELSE: return lower root`,
  javascript: `class MedianFinder {
  constructor() {
    this.lower = new MaxHeap();
    this.upper = new MinHeap();
  }
  addNum(num) {
    this.lower.push(num);
    this.upper.push(this.lower.pop());
    if (this.upper.size > this.lower.size) {
      this.lower.push(this.upper.pop());
    }
  }
  findMedian() {
    if (this.lower.size === this.upper.size) {
      return (this.lower.peek() + this.upper.peek()) / 2;
    }
    return this.lower.peek();
  }
}`,
  python: `import heapq

class MedianFinder:
  def __init__(self):
    self.lower = []
    self.upper = []

  def addNum(self, value: int) -> None:
    heapq.heappush(self.lower, -value)
    heapq.heappush(self.upper, -heapq.heappop(self.lower))
    if len(self.upper) > len(self.lower):
      heapq.heappush(self.lower, -heapq.heappop(self.upper))

  def findMedian(self) -> float:
    if len(self.lower) == len(self.upper):
      return (-self.lower[0] + self.upper[0]) / 2
    return float(-self.lower[0])`,
  cpp: `#include <queue>
using namespace std;

class MedianFinder {
  priority_queue<int> lower;
  priority_queue<int, vector<int>, greater<int>> upper;
public:
  void addNum(int value) {
    lower.push(value);
    upper.push(lower.top()); lower.pop();
    if (upper.size() > lower.size()) { lower.push(upper.top()); upper.pop(); }
  }
  double findMedian() {
    if (lower.size() == upper.size()) return (lower.top() + upper.top()) / 2.0;
    return lower.top();
  }
};`,
});

attachImplementations(slidingWindowMedian, {
  pseudocode: `lower ← max-heap; upper ← min-heap; delayed ← map
ADD(value): place in correct heap; rebalance
REMOVE(value): delayed[value]++; decrement active size; rebalance
PRUNE(heap): while root is delayed, pop and decrement delayed count
REBALANCE(): prune; move elements until |active sizes| ≤ 1
MEDIAN(): lower root if odd; average of roots if even`,
  javascript: `const medianSlidingWindow = (nums, k) => {
  const lower = new MaxHeap();
  const upper = new MinHeap();
  const delayed = new Map();
  let lowerSize = 0, upperSize = 0;

  const prune = (heap) => {
    while (!heap.isEmpty() && (delayed.get(heap.peek()) || 0) > 0) {
      const value = heap.pop();
      delayed.set(value, delayed.get(value) - 1);
    }
  };

  const rebalance = () => {
    prune(lower); prune(upper);
    if (lowerSize > upperSize + 1) {
      upper.push(lower.pop()); lowerSize--; upperSize++; prune(lower);
    } else if (upperSize > lowerSize) {
      lower.push(upper.pop()); upperSize--; lowerSize++; prune(upper);
    }
  };

  const add = (num) => {
    if (lower.isEmpty() || num <= lower.peek()) { lower.push(num); lowerSize++; }
    else { upper.push(num); upperSize++; }
    rebalance();
  };

  const remove = (num) => {
    delayed.set(num, (delayed.get(num) || 0) + 1);
    prune(lower);
    if (num <= lower.peek()) lowerSize--; else upperSize--;
    rebalance();
  };

  const median = () => {
    if (lowerSize === upperSize) return (lower.peek() + upper.peek()) / 2;
    return lower.peek();
  };

  const result = [];
  for (let i = 0; i < nums.length; i++) {
    add(nums[i]);
    if (i >= k) remove(nums[i - k]);
    if (i >= k - 1) result.push(median());
  }
  return result;
};`,
  python: `import heapq
from collections import defaultdict

class Solution:
  def medianSlidingWindow(self, nums, k):
    lower, upper = [], []
    delayed = defaultdict(int)
    lower_size = upper_size = 0

    def prune(heap):
      while heap and delayed[heap[0]] > 0:
        delayed[heap[0]] -= 1
        heapq.heappop(heap)

    def rebalance():
      nonlocal lower_size, upper_size
      prune(lower); prune(upper)
      if lower_size > upper_size + 1:
        heapq.heappush(upper, -heapq.heappop(lower))
        lower_size -= 1; upper_size += 1; prune(lower)
      elif upper_size > lower_size:
        heapq.heappush(lower, -heapq.heappop(upper))
        upper_size -= 1; lower_size += 1; prune(upper)

    def add(num):
      nonlocal lower_size, upper_size
      if not lower or num <= -lower[0]:
        heapq.heappush(lower, -num); lower_size += 1
      else:
        heapq.heappush(upper, num); upper_size += 1
      rebalance()

    def remove(num):
      nonlocal lower_size, upper_size
      delayed[num] += 1
      prune(lower)
      if num <= -lower[0]: lower_size -= 1
      else: upper_size -= 1
      rebalance()

    def median():
      if lower_size == upper_size:
        return (-lower[0] + upper[0]) / 2
      return -lower[0]

    res = []
    for i, num in enumerate(nums):
      add(num)
      if i >= k: remove(nums[i - k])
      if i >= k - 1: res.append(median())
    return res`,
  cpp: `class Solution {
  priority_queue<int> lower;
  priority_queue<int, vector<int>, greater<int>> upper;
  unordered_map<int,int> delayed;
  int lowerSize = 0, upperSize = 0;

  void prune(priority_queue<int>& heap) {
    while (!heap.empty() && delayed[heap.top()] > 0) {
      delayed[heap.top()]--; heap.pop();
    }
  }
  void prune(priority_queue<int, vector<int>, greater<int>>& heap) {
    while (!heap.empty() && delayed[heap.top()] > 0) {
      delayed[heap.top()]--; heap.pop();
    }
  }
  void rebalance() {
    prune(lower); prune(upper);
    if (lowerSize > upperSize + 1) {
      upper.push(lower.top()); lower.pop();
      lowerSize--; upperSize++; prune(lower);
    } else if (upperSize > lowerSize) {
      lower.push(upper.top()); upper.pop();
      upperSize--; lowerSize++; prune(upper);
    }
  }
  void add(int num) {
    if (lower.empty() || num <= lower.top()) { lower.push(num); lowerSize++; }
    else { upper.push(num); upperSize++; }
    rebalance();
  }
  void remove(int num) {
    delayed[num]++; prune(lower);
    if (num <= lower.top()) lowerSize--; else upperSize--;
    rebalance();
  }
  double median() {
    if (lowerSize == upperSize) return (lower.top() + upper.top()) / 2.0;
    return lower.top();
  }
public:
  vector<double> medianSlidingWindow(vector<int>& nums, int k) {
    vector<double> res;
    for (int i = 0; i < nums.size(); i++) {
      add(nums[i]);
      if (i >= k) remove(nums[i - k]);
      if (i >= k - 1) res.push_back(median());
    }
    return res;
  }
};`,
});

attachImplementations(schedulingHeap, {
  pseudocode: `freq ← map of task frequencies
maxHeap ← all frequencies
cooldown ← queue of (availableTime, remainingFreq)
time ← 0
WHILE maxHeap or cooldown not empty:
  time ← time + 1
  IF maxHeap not empty:
    f ← pop max - 1
    IF f > 0: cooldown.push(time + n, f)
  IF cooldown front time == time:
    maxHeap.push(cooldown.pop().remainingFreq)
RETURN time`,
  javascript: `const leastInterval = (tasks, n) => {
  const freq = new Map();
  for (const task of tasks) freq.set(task, (freq.get(task) || 0) + 1);

  const maxHeap = new MaxHeap();
  for (const count of freq.values()) maxHeap.push(count);

  let time = 0;
  const cooldown = [];
  let head = 0;

  while (!maxHeap.isEmpty() || head < cooldown.length) {
    time++;
    if (!maxHeap.isEmpty()) {
      const remaining = maxHeap.pop() - 1;
      if (remaining > 0) cooldown.push([time + n, remaining]);
    }
    if (head < cooldown.length && cooldown[head][0] === time) {
      maxHeap.push(cooldown[head][1]);
      head++;
    }
  }
  return time;
};`,
  python: `import heapq

class Solution:
  def leastInterval(self, tasks, n):
    freq = {}
    for task in tasks:
      freq[task] = freq.get(task, 0) + 1
    max_heap = [-count for count in freq.values()]
    heapq.heapify(max_heap)
    time = 0
    cooldown = []
    while max_heap or cooldown:
      time += 1
      if max_heap:
        remaining = -heapq.heappop(max_heap) - 1
        if remaining > 0:
          cooldown.append((time + n, remaining))
      if cooldown and cooldown[0][0] == time:
        heapq.heappush(max_heap, -cooldown.pop(0)[1])
    return time`,
  cpp: `class Solution {
public:
  int leastInterval(vector<char>& tasks, int n) {
    unordered_map<char,int> freq;
    for (char c : tasks) freq[c]++;
    priority_queue<int> maxHeap;
    for (auto& [c, f] : freq) maxHeap.push(f);
    queue<pair<int,int>> cooldown;
    int time = 0;
    while (!maxHeap.empty() || !cooldown.empty()) {
      time++;
      if (!maxHeap.empty()) {
        int remaining = maxHeap.top() - 1; maxHeap.pop();
        if (remaining > 0) cooldown.push({time + n, remaining});
      }
      if (!cooldown.empty() && cooldown.front().first == time) {
        maxHeap.push(cooldown.front().second);
        cooldown.pop();
      }
    }
    return time;
  }
};`,
});

attachImplementations(heapSimulation, {
  pseudocode: `maxHeap ← all stones
WHILE maxHeap size > 1:
  y ← pop largest
  x ← pop second largest
  IF y != x: push (y - x)
RETURN maxHeap empty ? 0 : maxHeap top`,
  javascript: `const lastStoneWeight = (stones) => {
  const maxHeap = new MaxHeap();
  for (const stone of stones) maxHeap.push(stone);

  while (maxHeap.size > 1) {
    const y = maxHeap.pop();
    const x = maxHeap.pop();
    if (y !== x) maxHeap.push(y - x);
  }
  return maxHeap.isEmpty() ? 0 : maxHeap.peek();
};`,
  python: `import heapq

class Solution:
  def lastStoneWeight(self, stones):
    max_heap = [-stone for stone in stones]
    heapq.heapify(max_heap)
    while len(max_heap) > 1:
      y = -heapq.heappop(max_heap)
      x = -heapq.heappop(max_heap)
      if y != x:
        heapq.heappush(max_heap, -(y - x))
    return -max_heap[0] if max_heap else 0`,
  cpp: `class Solution {
public:
  int lastStoneWeight(vector<int>& stones) {
    priority_queue<int> maxHeap(stones.begin(), stones.end());
    while (maxHeap.size() > 1) {
      int y = maxHeap.top(); maxHeap.pop();
      int x = maxHeap.top(); maxHeap.pop();
      if (y != x) maxHeap.push(y - x);
    }
    return maxHeap.empty() ? 0 : maxHeap.top();
  }
};`,
});

// ============================================================
// HEAP GROUP EXPORTS
// ============================================================
export const heapSubPatterns = [
  topKElements,
  streamingTopK,
  mergeKLists,
  twoHeaps,
  slidingWindowMedian,
  schedulingHeap,
  heapSimulation,
];

export const heapOverview = {
  id: 'heap',
  title: 'Heaps & Priority Queues',
  subtitle: 'Maintain order and access the min/max in O(1) time',
  introduction:
    'A heap is a complete binary tree where the root is always the minimum (Min-Heap) or maximum (Max-Heap). It gives O(1) access to the extreme and O(log N) insertion/removal. Heaps are the primary tool for Top-K, K-way merge, running medians, scheduling, and any problem where the next action depends on the smallest or largest available item. They are not a replacement for sorting when you need the full order, and they do not support arbitrary deletion in O(log N).',
  coreConcept: {
    what:
      'A complete binary tree with the heap property: every parent is smaller (Min-Heap) or larger (Max-Heap) than its children.',
    why:
      'The extreme element is always at the root, so repeated extreme access is O(1) peek + O(log N) update, without re-sorting.',
    when:
      'Top-K, K-way merge, running median, scheduling with cooldown or resources, repeated max/min simulation.',
  },
  fivePatterns: [
    {
      type: 'Top K',
      trigger: 'Kth largest/smallest, top K frequent, K closest',
      structure: 'Heap of size K',
      key: 'Root is the K-th element; evict when size > K',
    },
    {
      type: 'Merge K Sorted',
      trigger: 'Merge K lists/arrays, smallest range, K pairs',
      structure: 'Min-heap of K current heads',
      key: 'Pop global min, push next from same list',
    },
    {
      type: 'Two Heaps',
      trigger: 'Median, balanced halves, IPO',
      structure: 'Max-heap lower half + min-heap upper half',
      key: 'max(lower) ≤ min(upper), sizes differ by ≤ 1',
    },
    {
      type: 'Scheduling / Greedy',
      trigger: 'Task Scheduler, Meeting Rooms II, Reorganize String',
      structure: 'Max-heap by frequency or min-heap by end time',
      key: 'Always process the most constrained task first',
    },
    {
      type: 'Lazy Deletion',
      trigger: 'Sliding window median, sliding window with removal',
      structure: 'Heap + HashMap of pending deletions',
      key: 'Mark deleted in O(1); prune stale roots before reading',
    },
  ],
  decisionTree: `
Does the problem mention "Kth" or "top K"?
├─ Yes → Top K (heap of size K)
│  ├─ Static input → one-pass heap
│  ├─ Streaming → persistent heap in a class
│  ├─ Frequent → frequency Map + heap
│  └─ Closest → distance + max-heap
Does it merge multiple sorted sequences?
└─ Yes → Merge K (min-heap of heads)
Does it ask for a median or two balanced halves?
└─ Yes → Two Heaps
Does it involve scheduling, cooldown, or minimum time?
└─ Yes → Scheduling + Greedy
Does it involve a sliding window or removing elements?
└─ Yes → Two Heaps + Lazy Deletion
Does it repeatedly simulate max/min?
└─ Yes → Heap simulation
Is K close to N and you need the full order?
└─ Yes → sort, not heap
`,
  jsPitfalls: [
    'JavaScript has no built-in PriorityQueue. Use the MinHeap/MaxHeap classes exported from this module.',
    'Array.prototype.sort() without a comparator is lexicographic. Always pass (a, b) => a - b.',
    'Array.shift() is O(n). For queues inside scheduling patterns, use a head pointer or a deque.',
    'Heap elements that are objects need a custom comparator: new MinHeap((a, b) => a.val - b.val).',
    'Equal comparator keys in JavaScript do not throw; the heap simply does not swap. This is different from Python heapq on uncomparable objects.',
    'Do not compare floats inside a heap for median problems. Store integers, divide only when returning.',
  ],
  comparison: [
    { aspect: 'Top K', when: 'Kth largest/smallest, top K frequent, K closest', time: 'O(N log K)', space: 'O(K)' },
    { aspect: 'Streaming Top K', when: 'Class with add() returning Kth largest', time: 'O(log K) per add', space: 'O(K)' },
    { aspect: 'Merge K', when: 'Merge K sorted lists/arrays', time: 'O(N log K)', space: 'O(K)' },
    { aspect: 'Two Heaps', when: 'Running median, balanced halves', time: 'O(log N) add', space: 'O(N)' },
    { aspect: 'Lazy Deletion', when: 'Sliding window median', time: 'O(N log K)', space: 'O(K)' },
    { aspect: 'Scheduling', when: 'Task Scheduler, Meeting Rooms II', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Simulation', when: 'Last Stone Weight, repeated max/min', time: 'O(N log N)', space: 'O(N)' },
  ],
  commonMistakes: [
    {
      title: 'Using a max-heap for K largest',
      detail:
        'K largest requires a min-heap of size K. The root must be the smallest of the K candidates so it can be evicted.',
    },
    {
      title: 'Assuming heaps support arbitrary deletion',
      detail:
        'They do not. Sliding window problems need lazy deletion with a count Map.',
    },
    {
      title: 'Forgetting the comparator in JavaScript',
      detail:
        'Default sort is lexicographic; object elements need a comparator. MinHeap/MaxHeap accept one.',
    },
    {
      title: 'Using Array.shift() in scheduling queues',
      detail:
        'shift() is O(n) and can cause TLE. Use a head pointer.',
    },
    {
      title: 'Rebalancing Two Heaps on physical size instead of active size',
      detail:
        'In sliding window median, delayed elements inflate heap.size. Track active sizes explicitly.',
    },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Kth Largest Element in an Array', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
    { level: 'Easy', title: 'Kth Largest Element in a Stream', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
    { level: 'Medium', title: 'Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
    { level: 'Medium', title: 'K Closest Points to Origin', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
    { level: 'Hard', title: 'Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
    { level: 'Hard', title: 'Find Median from Data Stream', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
    { level: 'Hard', title: 'Sliding Window Median', url: 'https://leetcode.com/problems/sliding-window-median/' },
    { level: 'Medium', title: 'Task Scheduler', url: 'https://leetcode.com/problems/task-scheduler/' },
    { level: 'Medium', title: 'Meeting Rooms II', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
    { level: 'Easy', title: 'Last Stone Weight', url: 'https://leetcode.com/problems/last-stone-weight/' },
    { level: 'Medium', title: 'Reorganize String', url: 'https://leetcode.com/problems/reorganize-string/' },
    { level: 'Hard', title: 'IPO', url: 'https://leetcode.com/problems/ipo/' },
    { level: 'Medium', title: 'Find K Pairs with Smallest Sums', url: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/' },
    { level: 'Medium', title: 'Single-Threaded CPU', url: 'https://leetcode.com/problems/single-threaded-cpu/' },
    { level: 'Hard', title: 'Smallest Range Covering Elements from K Lists', url: 'https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/' },
  ],
};