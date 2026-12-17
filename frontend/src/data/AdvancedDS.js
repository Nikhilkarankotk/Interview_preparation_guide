import { attachImplementations } from './attachImplementations';

// ============================================================
// SEGMENT TREE — Range Sum Query - Mutable
// ============================================================
export const segmentTree = {
  id: 'segment-tree',
  patternId: 'advanced-ds',
  title: 'Segment Tree',
  subtitle: 'Range Queries & Point Updates',
  type: 'segment-tree',
  difficulty: 'Hard',
  prerequisites: ['recursion', 'arrays'],

  coreConcept: {
    what: 'A binary tree stored in a flat array where each node represents an aggregate over a contiguous range of the input.',
    why: 'Range queries and point updates both run in O(log N) because the tree splits [0, N-1] into halves recursively. A naive array takes O(N) per query or O(1) per update but not both.',
    when: 'You need BOTH range queries AND point updates in O(log N), and the operation is NOT plain sum-prefix (Fenwick does not support min/max/gcd), or you need range updates (requires Lazy Propagation).',
    properties: [
      'Flat array of size 4*N safely holds every node without index checks.',
      'Leaves represent individual elements; internal nodes store the combine of their two children.',
      'Works for any associative combine: sum, min, max, gcd, matrix multiply, string concat.',
      'Range updates require the Lazy Propagation extension.',
    ],
  },

  patternRecognition: {
    clues: [
      'Array + "update at index i" + "query over [L, R]" where the operation is min/max/gcd → Segment Tree (Fenwick cannot do non-invertible ops).',
      'Array + "range update [L, R]" + "range query" → Segment Tree with Lazy Propagation.',
      'Array + "query arbitrary [L, R]" (not just prefix) → Segment Tree is the natural fit.',
      'If the operation is plain "sum" and only point updates → prefer Fenwick Tree (shorter, faster).',
      'If there are NO updates (static array) → use a prefix-sum array, not a tree.',
    ],
    inputs: ['Array of numbers', 'Sequence of (pointUpdate, rangeQuery) operations'],
    constraints: [
      'O(log N) per query/update; O(4*N) memory.',
      'Values may exceed 32-bit — use Float64Array or BigInt in JS if needed.',
      'Tree recursion depth is O(log N), safe in JS call stack.',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'Allocate Tree Array',
      explanation: 'Input array [1, 3, 5]. Create tree array of size 4*N = 12, initialized to 0. WHY: A Segment Tree is a binary tree stored flat. 4*N slots safely hold every node (leaves + internal) with no out-of-bounds risk, even for arbitrary N.',
      state: { array: [1, 3, 5], tree: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], currentIdx: 1, action: 'Allocate 4*N = 12 slots.' },
    },
    {
      id: 1,
      title: 'Build: Recursively Split Range',
      explanation: 'Root (node 1) covers [0, 2]; mid = 1. Recurse on left child (node 2, [0, 1]) and right child (node 3, [2, 2]). WHY: Divide and conquer — each node represents an aggregate over its assigned sub-range.',
      state: { array: [1, 3, 5], tree: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], currentIdx: 1, action: 'Split [0,2] into [0,1] and [2,2].' },
    },
    {
      id: 2,
      title: 'Build: Fill Leaves',
      explanation: 'Leaf nodes hold single values. Node 4 ([0,0]) = 1, node 5 ([1,1]) = 3, node 3 ([2,2]) = 5.',
      state: { array: [1, 3, 5], tree: [0, 0, 0, 0, 1, 3, 5, 0, 0, 0, 0, 0], currentIdx: 4, action: 'tree[4]=1, tree[5]=3, tree[3]=5.' },
    },
    {
      id: 3,
      title: 'Build: Combine Bottom-Up',
      explanation: 'Internal nodes = combine of children. Node 2 = 1 + 3 = 4. Root (node 1) = 4 + 5 = 9. WHY: This is the invariant — every parent equals the combine of its children.',
      state: { array: [1, 3, 5], tree: [0, 9, 4, 5, 1, 3, 5, 0, 0, 0, 0, 0], currentIdx: 1, action: 'tree[2]=4, tree[1]=9.' },
    },
    {
      id: 4,
      title: 'Query [0, 2]: Full Overlap',
      explanation: 'Root (node 1, [0, 2]) is fully covered by query [0, 2]. Return tree[1] = 9 immediately. WHY: When a node\'s range is fully inside the query, its stored aggregate is part of the answer — no need to descend.',
      state: { array: [1, 3, 5], tree: [0, 9, 4, 5, 1, 3, 5, 0, 0, 0, 0, 0], currentIdx: 1, action: 'Full cover → return 9.' },
    },
    {
      id: 5,
      title: 'Query [0, 1]: Recurse Left',
      explanation: 'Root is partially covered. Left child (node 2, [0, 1]) is fully inside [0, 1]. Return tree[2] = 4.',
      state: { array: [1, 3, 5], tree: [0, 9, 4, 5, 1, 3, 5, 0, 0, 0, 0, 0], currentIdx: 2, action: 'Left child full → 4.' },
    },
    {
      id: 6,
      title: 'Query [0, 1]: Right Disjoint',
      explanation: 'Right child (node 3, [2, 2]) has zero overlap with [0, 1]. Return 0. WHY: Disjoint nodes contribute nothing to the sum.',
      state: { array: [1, 3, 5], tree: [0, 9, 4, 5, 1, 3, 5, 0, 0, 0, 0, 0], currentIdx: 3, action: 'No overlap → 0.' },
    },
    {
      id: 7,
      title: 'Query [0, 1]: Combine',
      explanation: 'Sum = 4 + 0 = 4. Return 4.',
      state: { array: [1, 3, 5], tree: [0, 9, 4, 5, 1, 3, 5, 0, 0, 0, 0, 0], currentIdx: 1, action: 'Return 4.' },
    },
    {
      id: 8,
      title: 'Update Index 1 → 10: Descend to Leaf',
      explanation: 'Traverse down to leaf node 5 (range [1, 1]). Set its value to 10. WHY: Updates must change the underlying element first.',
      state: { array: [1, 3, 5], tree: [0, 9, 4, 5, 1, 10, 5, 0, 0, 0, 0, 0], currentIdx: 5, action: 'Leaf 5 = 10.' },
    },
    {
      id: 9,
      title: 'Update: Recompute Ancestors',
      explanation: 'Node 2 = 1 + 10 = 11. Root = 11 + 5 = 16. WHY: Every ancestor whose range includes index 1 must be recomputed.',
      state: { array: [1, 3, 5], tree: [0, 16, 11, 5, 1, 10, 5, 0, 0, 0, 0, 0], currentIdx: 1, action: 'tree[2]=11, tree[1]=16.' },
    },
    {
      id: 10,
      title: 'Query [0, 1] After Update',
      explanation: 'Left child (node 2) now holds 11; right child out of range → 0. Sum = 11.',
      state: { array: [1, 3, 5], tree: [0, 16, 11, 5, 1, 10, 5, 0, 0, 0, 0, 0], currentIdx: 2, action: 'Query(0,1) = 11.', found: true },
    },
  ],

  javascriptExplanation: [
    { line: 'this.tree = new Int32Array(4 * n);', note: 'Int32Array avoids Number[] overhead for large N; each slot is 4 bytes. Use Float64Array if values exceed 2^31-1.' },
    { line: 'build(node, left, right) { if (left === right) { tree[node] = nums[left]; return; } ... }', note: 'Base case is a leaf; recursion depth is O(log N), safe for N up to ~1e6 in JS call stack.' },
    { line: 'if (R < left || right < L) return 0;', note: 'Disjoint case — the standard "no-overlap" sentinel for sum. For min queries use Infinity, for max use -Infinity.' },
    { line: 'if (L <= left && right <= R) return tree[node];', note: 'Full-overlap short-circuit — avoids descending further, giving O(log N) complexity.' },
  ],

  javaExplanation: [
    { line: 'int[] tree = new int[4 * n];', note: 'Allocate 4*N to safely fit all nodes in a flat array.' },
    { line: 'tree[node] = tree[2 * node] + tree[2 * node + 1];', note: 'Parent = combine of children.' },
    { line: 'if (R < start || L > end) return 0;', note: 'Disjoint case returns the identity element for sum.' },
  ],

  alignmentNotes: [
    { rule: 'Number[] memory for large N', fix: 'Use Int32Array(4*n) or Float64Array(4*n) instead of new Array(4*n)', why: 'JS arrays hold object references (~8 bytes each + header); for N=1e6, 4*N=4e6 slots costs ~32 MB as Number[] vs 16 MB as Int32Array' },
    { rule: 'Recursion is safe but limit N', fix: 'Recursion depth is O(log N) ≈ 20 for N=1e6, well within JS call stack; do NOT convert to iterative unless N > 1e7', why: 'JS call stack holds ~10k frames; log2(1e7) ≈ 24 is safe' },
    { rule: 'Disjoint sentinel for min/max', fix: 'Use Infinity for min queries, -Infinity for max queries (not 0)', why: 'Returning 0 for min would incorrectly become the minimum if all real values are positive' },
    { rule: 'Off-by-one on mid', fix: 'mid = left + Math.floor((right - left) / 2) — the floor version avoids overflow for large ranges', why: 'Math.floor((left + right) / 2) can exceed MAX_SAFE_INTEGER for huge N; the difference form is safer' },
    { rule: 'Lazy Propagation: push before descend', fix: 'When using range updates, push lazy[node] to children BEFORE recursing', why: 'Without push, children have stale values and their query results are wrong' },
  ],

  complexity: {
    time: 'O(log N) per query/update, O(N) build',
    space: 'O(4*N) = O(N)',
    aux: 'O(N)',
    explanation: 'Tree height = log N. Each query visits at most 4 nodes per level.',
  },

  bruteForce: {
    time: 'O(N) per query, O(1) per update',
    space: 'O(N)',
    note: 'Plain array. Fast updates, terrible range sums. For no-update cases, prefix-sum array is O(1) query / O(N) update — better than Segment Tree.',
  },

  commonMistakes: [
    { title: 'Array size too small', detail: 'Always allocate 4*N; 2*N fails for non-power-of-two N.' },
    { title: 'Wrong disjoint sentinel', detail: 'For min queries, disjoint must return Infinity, not 0.' },
    { title: 'Not pushing lazy tags', detail: 'Range updates without pushDown silently corrupt children.' },
    { title: 'Using Segment Tree when Fenwick suffices', detail: 'If only point updates + prefix sum, Fenwick is 10 lines and faster.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Range Sum Query - Mutable', url: 'https://leetcode.com/problems/range-sum-query-mutable/' },
    { level: 'Hard', title: 'Count of Smaller Numbers After Self', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/' },
    { level: 'Hard', title: 'Range Module', url: 'https://leetcode.com/problems/range-module/' },
  ],

  quickRevision: [
    'Allocate 4*N.',
    'Build: post-order; parent = combine(children).',
    'Query: 3 cases — disjoint (return sentinel), full cover (return tree[node]), partial (recurse).',
    'Update: descend to leaf, then recompute ancestors.',
    'Prefer Fenwick if only sums and point updates.',
  ],
};

attachImplementations(segmentTree, {
  pseudocode: `BUILD(node, left, right):
    IF left == right: tree[node] <- nums[left]; RETURN
    mid <- left + (right - left) / 2
    BUILD(node*2, left, mid)
    BUILD(node*2+1, mid+1, right)
    tree[node] <- tree[node*2] + tree[node*2+1]

QUERY(node, left, right, L, R):
    IF R < left OR right < L: RETURN 0
    IF L <= left AND right <= R: RETURN tree[node]
    mid <- left + (right - left) / 2
    RETURN QUERY(node*2, left, mid, L, R) + QUERY(node*2+1, mid+1, right, L, R)

UPDATE(node, left, right, idx, val):
    IF left == right: tree[node] <- val; RETURN
    mid <- left + (right - left) / 2
    IF idx <= mid: UPDATE(node*2, left, mid, idx, val)
    ELSE: UPDATE(node*2+1, mid+1, right, idx, val)
    tree[node] <- tree[node*2] + tree[node*2+1]`,

  javascript: `class SegmentTree {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Int32Array(4 * Math.max(1, this.n));
    if (this.n > 0) this._build(nums, 1, 0, this.n - 1);
  }

  _build(nums, node, left, right) {
    if (left === right) { this.tree[node] = nums[left]; return; }
    const mid = left + Math.floor((right - left) / 2);
    this._build(nums, node * 2, left, mid);
    this._build(nums, node * 2 + 1, mid + 1, right);
    this.tree[node] = this.tree[node * 2] + this.tree[node * 2 + 1];
  }

  update(index, value) {
    if (this.n === 0) return;
    this._update(1, 0, this.n - 1, index, value);
  }

  _update(node, left, right, index, value) {
    if (left === right) { this.tree[node] = value; return; }
    const mid = left + Math.floor((right - left) / 2);
    if (index <= mid) this._update(node * 2, left, mid, index, value);
    else this._update(node * 2 + 1, mid + 1, right, index, value);
    this.tree[node] = this.tree[node * 2] + this.tree[node * 2 + 1];
  }

  query(L, R) {
    if (this.n === 0) return 0;
    return this._query(1, 0, this.n - 1, L, R);
  }

  _query(node, left, right, L, R) {
    if (R < left || right < L) return 0;
    if (L <= left && right <= R) return this.tree[node];
    const mid = left + Math.floor((right - left) / 2);
    return this._query(node * 2, left, mid, L, R)
         + this._query(node * 2 + 1, mid + 1, right, L, R);
  }
}`,

  java: `class SegmentTree {
    int[] tree;
    int n;

    public SegmentTree(int[] nums) {
        n = nums.length;
        tree = new int[4 * Math.max(1, n)];
        if (n > 0) buildTree(nums, 1, 0, n - 1);
    }

    private void buildTree(int[] nums, int node, int start, int end) {
        if (start == end) { tree[node] = nums[start]; return; }
        int mid = start + (end - start) / 2;
        buildTree(nums, 2 * node, start, mid);
        buildTree(nums, 2 * node + 1, mid + 1, end);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    public void update(int idx, int val) {
        if (n > 0) updateTree(1, 0, n - 1, idx, val);
    }

    private void updateTree(int node, int start, int end, int idx, int val) {
        if (start == end) { tree[node] = val; return; }
        int mid = start + (end - start) / 2;
        if (idx <= mid) updateTree(2 * node, start, mid, idx, val);
        else updateTree(2 * node + 1, mid + 1, end, idx, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    public int query(int L, int R) {
        return n > 0 ? queryTree(1, 0, n - 1, L, R) : 0;
    }

    private int queryTree(int node, int start, int end, int L, int R) {
        if (R < start || L > end) return 0;
        if (L <= start && end <= R) return tree[node];
        int mid = start + (end - start) / 2;
        return queryTree(2 * node, start, mid, L, R)
             + queryTree(2 * node + 1, mid + 1, end, L, R);
    }
}`,

  python: `class SegmentTree:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.tree = [0] * max(1, 4 * self.n)
        if self.n:
            self._build(nums, 1, 0, self.n - 1)

    def _build(self, nums, node, left, right):
        if left == right:
            self.tree[node] = nums[left]
            return
        mid = (left + right) // 2
        self._build(nums, node * 2, left, mid)
        self._build(nums, node * 2 + 1, mid + 1, right)
        self.tree[node] = self.tree[node * 2] + self.tree[node * 2 + 1]

    def update(self, index: int, value: int) -> None:
        def change(node, left, right):
            if left == right:
                self.tree[node] = value
                return
            mid = (left + right) // 2
            if index <= mid: change(node * 2, left, mid)
            else: change(node * 2 + 1, mid + 1, right)
            self.tree[node] = self.tree[node * 2] + self.tree[node * 2 + 1]
        if self.n: change(1, 0, self.n - 1)

    def query(self, L: int, R: int) -> int:
        def total(node, left, right):
            if R < left or L > right: return 0
            if L <= left and right <= R: return self.tree[node]
            mid = (left + right) // 2
            return total(node * 2, left, mid) + total(node * 2 + 1, mid + 1, right)
        return total(1, 0, self.n - 1) if self.n else 0`,

  cpp: `#include <algorithm>
#include <vector>
using namespace std;

class SegmentTree {
    int n;
    vector<int> tree;
    void build(const vector<int>& nums, int node, int left, int right) {
        if (left == right) { tree[node] = nums[left]; return; }
        int mid = left + (right - left) / 2;
        build(nums, node * 2, left, mid);
        build(nums, node * 2 + 1, mid + 1, right);
        tree[node] = tree[node * 2] + tree[node * 2 + 1];
    }
    void change(int node, int left, int right, int index, int value) {
        if (left == right) { tree[node] = value; return; }
        int mid = left + (right - left) / 2;
        if (index <= mid) change(node * 2, left, mid, index, value);
        else change(node * 2 + 1, mid + 1, right, index, value);
        tree[node] = tree[node * 2] + tree[node * 2 + 1];
    }
    int queryRange(int node, int left, int right, int ql, int qr) const {
        if (qr < left || ql > right) return 0;
        if (ql <= left && right <= qr) return tree[node];
        int mid = left + (right - left) / 2;
        return queryRange(node * 2, left, mid, ql, qr)
             + queryRange(node * 2 + 1, mid + 1, right, ql, qr);
    }
public:
    SegmentTree(const vector<int>& nums)
        : n(nums.size()), tree(max(1, 4 * (int)nums.size()), 0) {
        if (n) build(nums, 1, 0, n - 1);
    }
    void update(int index, int value) { if (n) change(1, 0, n - 1, index, value); }
    int query(int left, int right) const {
        return n ? queryRange(1, 0, n - 1, left, right) : 0;
    }
};`,
});

// ============================================================
// FENWICK TREE (BIT) — Binary Indexed Tree
// ============================================================
export const fenwickTree = {
  id: 'fenwick-tree',
  patternId: 'advanced-ds',
  title: 'Fenwick Tree (BIT)',
  subtitle: 'Binary Indexed Tree',
  type: 'fenwick-tree',
  difficulty: 'Medium',
  prerequisites: ['arrays', 'bit-manipulation'],

  coreConcept: {
    what: 'A 1-indexed array where each slot stores the sum of a range determined by the index\'s lowest set bit.',
    why: 'Point updates and prefix-sum queries both run in O(log N) using 10 lines of code. The bit trick `i & -i` isolates the lowest set bit and navigates the implicit tree.',
    when: 'ONLY when the operation is sum (or another invertible operation: XOR, difference) AND you only need point updates. For min/max/gcd or range updates, use Segment Tree instead.',
    properties: [
      '1-based indexing — index 0 is unused.',
      'Each node i covers (i - lowbit(i), i].',
      'Update: i += i & -i moves up the tree.',
      'Query: i -= i & -i moves down the tree.',
      'Range sum [L, R] = prefix(R) - prefix(L - 1).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Prefix sum" + "point update" → Fenwick Tree (shortest code, fastest in practice).',
      '"Count inversions" or "count smaller to the right" → Fenwick + coordinate compression.',
      '"Range sum [L, R]" + point updates → Fenwick (prefix(R) - prefix(L-1)).',
      'If the operation is min/max/gcd (non-invertible) → NOT Fenwick; use Segment Tree.',
      'If there are NO updates → prefix-sum array is O(1) query, better than Fenwick.',
    ],
    inputs: ['Array of numbers (0-indexed externally)', 'Sequence of (pointUpdate, prefixQuery)'],
    constraints: [
      '1-based indexing internally: external index i maps to internal i+1.',
      'O(log N) per operation; O(N) space.',
      'Index 0 is a trap — update(0) infinite-loops because 0 & -0 === 0.',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize BIT Array',
      explanation: 'Input [3, 2, -1, 6, 5] (1-based). BIT array of size N+1 = 6, all zeros. WHY: 1-based indexing lets us use bit tricks; index 0 is unused.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 0, 0, 0, 0, 0], currentIdx: 1, action: 'Allocate bit[1..5], bit[0] unused.' },
    },
    {
      id: 1,
      title: 'Update Index 1 by +3',
      explanation: 'Add 3 to bit[1]. Next = 1 + (1 & -1) = 2. Add 3 to bit[2]. WHY: (1 & -1) isolates the lowest set bit; adding it moves to the parent node that covers index 1.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 3, 0, 0, 0], currentIdx: 1, action: 'bit[1]+=3, bit[2]+=3.' },
    },
    {
      id: 2,
      title: 'Update Index 1: Continue',
      explanation: 'Next = 2 + (2 & -2) = 4. Add 3 to bit[4]. Next = 4 + (4 & -4) = 8 > N. Stop. WHY: bit[4] covers [1..4], which includes index 1.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 3, 0, 3, 0], currentIdx: 1, action: 'bit[4]+=3. Stop (8 > 5).' },
    },
    {
      id: 3,
      title: 'Update Index 2 by +2',
      explanation: 'Add 2 to bit[2] (=5). Next = 4. Add 2 to bit[4] (=5). Next = 8 > N. Stop.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 5, 0, 5, 0], currentIdx: 2, action: 'bit[2]+=2, bit[4]+=2.' },
    },
    {
      id: 4,
      title: 'Update Index 3 by -1',
      explanation: 'Add -1 to bit[3]. Next = 3 + (3 & -3) = 3 + 1 = 4. Add -1 to bit[4] (=4). Next = 8 > N. Stop.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 5, -1, 4, 0], currentIdx: 3, action: 'bit[3]+=-1, bit[4]+=-1.' },
    },
    {
      id: 5,
      title: 'Update Index 4 by +6',
      explanation: 'Add 6 to bit[4] (=10). Next = 4 + (4 & -4) = 8 > N. Stop. bit[4] now sums indices 1..4.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 5, -1, 10, 0], currentIdx: 4, action: 'bit[4]+=6 → 10.' },
    },
    {
      id: 6,
      title: 'Update Index 5 by +5',
      explanation: 'Add 5 to bit[5]. Next = 5 + (5 & -5) = 5 + 1 = 6 > N. Stop. bit[5] covers [5..5].',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 5, -1, 10, 5], currentIdx: 5, action: 'bit[5]+=5 → 5.' },
    },
    {
      id: 7,
      title: 'Prefix Query [1..3]',
      explanation: 'Start i=3: add bit[3] = -1. Next i = 3 - (3 & -3) = 2. Add bit[2] = 5. Next i = 2 - (2 & -2) = 0. Sum = 4. Matches 3 + 2 - 1.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 5, -1, 10, 5], currentIdx: 3, action: 'Query(3) = -1 + 5 = 4.' },
    },
    {
      id: 8,
      title: 'Prefix Query [1..5]',
      explanation: 'Start i=5: add bit[5] = 5. Next i = 4. Add bit[4] = 10. Next i = 0. Sum = 15. Matches sum of all elements.',
      state: { array: [3, 2, -1, 6, 5], bit: [0, 3, 5, -1, 10, 5], currentIdx: 5, action: 'Query(5) = 5 + 10 = 15.', found: true },
    },
  ],

  javascriptExplanation: [
    { line: 'while (i <= this.n) { this.bit[i] += delta; i += i & -i; }', note: 'i & -i gives lowest set bit; adding it climbs the implicit tree. The while-cond catches i > n.' },
    { line: 'while (i > 0) { sum += this.bit[i]; i -= i & -i; }', note: 'Subtract lowest set bit to jump to the parent range; terminates at i = 0.' },
    { line: 'if (i <= 0) return;  // guard', note: 'CRITICAL: update(0) infinite-loops because 0 & -0 === 0. Always guard index <= 0.' },
  ],

  javaExplanation: [
    { line: 'i += (i & -i);', note: 'Isolates lowest set bit and moves up the tree.' },
    { line: 'i -= (i & -i);', note: 'Subtracts lowest set bit to move down the tree.' },
  ],

  alignmentNotes: [
    { rule: 'update(0) infinite loop', fix: 'Guard: if (index <= 0) throw or return; OR ensure callers pass 1-based indices', why: '0 & -0 === 0, so i += 0 never advances — infinite loop' },
    { rule: 'i & -i safety range', fix: 'Safe for all i in [1, 2^31 - 1]; use BigInt if N > 2^31', why: 'Bit operations in JS work on 32-bit signed integers; -i inverts all bits +1' },
    { rule: '1-based vs 0-based confusion', fix: 'Externally 0-based, internally 1-based. Constructor maps nums[i] → update(i + 1, nums[i])', why: 'The bit trick relies on 1-based indexing; 0-based breaks the invariant' },
    { rule: 'Range sum needs two queries', fix: 'rangeSum(L, R) = prefix(R+1) - prefix(L) for 0-based L, R inclusive', why: 'Fenwick is a prefix structure; convert via subtraction' },
    { rule: 'Non-invertible operations', fix: 'If the operation is min/max/gcd, use Segment Tree, not Fenwick', why: 'Fenwick relies on prefix(L-1) being subtracted from prefix(R); non-invertible ops break this' },
  ],

  complexity: {
    time: 'O(log N) per update/query, O(N log N) build via N updates',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'Loop iterations = number of set bits in index, ≤ log N. Building from N updates is O(N log N); O(N) linear build exists but rarely needed.',
  },

  bruteForce: {
    time: 'O(N) per query, O(1) per update',
    space: 'O(N)',
    note: 'Plain array. Fast updates, slow queries. For NO updates, prefix-sum array is O(1) query — beats Fenwick.',
  },

  commonMistakes: [
    { title: 'Passing 0 to update()', detail: 'Infinite loop; index 0 is never used internally.' },
    { title: 'Using Fenwick for min/max', detail: 'Min and max are non-invertible; subtraction does not recover the range. Use Segment Tree.' },
    { title: 'Forgetting 1-based shift', detail: 'External index i must map to i+1 internally.' },
    { title: 'Off-by-one in rangeSum', detail: '0-based [L, R] inclusive = prefix(R+1) - prefix(L).' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Count of Smaller Numbers After Self', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/' },
    { level: 'Hard', title: 'Reverse Pairs', url: 'https://leetcode.com/problems/reverse-pairs/' },
    { level: 'Medium', title: 'Range Sum Query - Mutable', url: 'https://leetcode.com/problems/range-sum-query-mutable/' },
  ],

  quickRevision: [
    '1-based indexing.',
    'Update: i += i & -i.',
    'Query: i -= i & -i.',
    'Size N+1 (index 0 unused).',
    'Guard index <= 0 to avoid infinite loop.',
    'Only for invertible operations (sum, xor).',
  ],
};

attachImplementations(fenwickTree, {
  pseudocode: `UPDATE(index, delta):
    IF index <= 0: RETURN   // guard 0-based mistake
    WHILE index <= N:
        bit[index] <- bit[index] + delta
        index <- index + (index AND -index)

PREFIX_SUM(index):
    total <- 0
    WHILE index > 0:
        total <- total + bit[index]
        index <- index - (index AND -index)
    RETURN total

RANGE_SUM(L, R):   // 0-based inclusive
    RETURN PREFIX_SUM(R + 1) - PREFIX_SUM(L)`,

  javascript: `class FenwickTree {
  constructor(nums) {
    this.n = nums.length;
    this.bit = new Float64Array(this.n + 1);
    for (let i = 0; i < this.n; i++) {
      this.update(i + 1, nums[i]);
    }
  }

  // 1-based internal index; throws on <= 0 to prevent infinite loop
  update(i, delta) {
    if (i <= 0) {
      throw new RangeError('FenwickTree.update: index must be >= 1 (1-based)');
    }
    while (i <= this.n) {
      this.bit[i] += delta;
      i += i & -i;
    }
  }

  // Sum of first i elements (1-based)
  prefixSum(i) {
    let total = 0;
    while (i > 0) {
      total += this.bit[i];
      i -= i & -i;
    }
    return total;
  }

  // 0-based inclusive [L, R]
  rangeSum(L, R) {
    return this.prefixSum(R + 1) - this.prefixSum(L);
  }
}`,

  java: `class FenwickTree {
    int[] bit;
    int n;

    public FenwickTree(int[] nums) {
        n = nums.length;
        bit = new int[n + 1];
        for (int i = 0; i < n; i++) update(i + 1, nums[i]);
    }

    public void update(int i, int delta) {
        if (i <= 0) throw new IllegalArgumentException("index must be >= 1");
        while (i <= n) { bit[i] += delta; i += (i & -i); }
    }

    public int query(int i) {
        int sum = 0;
        while (i > 0) { sum += bit[i]; i -= (i & -i); }
        return sum;
    }

    public int rangeSum(int L, int R) {
        return query(R + 1) - query(L);
    }
}`,

  python: `class FenwickTree:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.bit = [0] * (self.n + 1)
        for index, value in enumerate(nums, 1):
            self.update(index, value)

    def update(self, index: int, delta: int) -> None:
        if index <= 0:
            raise ValueError("index must be >= 1")
        while index <= self.n:
            self.bit[index] += delta
            index += index & -index

    def query(self, index: int) -> int:
        total = 0
        while index > 0:
            total += self.bit[index]
            index -= index & -index
        return total

    def range_sum(self, L: int, R: int) -> int:
        return self.query(R + 1) - self.query(L)`,

  cpp: `#include <vector>
using namespace std;

class FenwickTree {
    int n;
    vector<int> bit;
public:
    FenwickTree(vector<int>& nums) : n(nums.size()), bit(n + 1, 0) {
        for (int i = 0; i < n; i++) update(i + 1, nums[i]);
    }
    void update(int index, int delta) {
        if (index <= 0) return;
        for (; index <= n; index += index & -index) bit[index] += delta;
    }
    int query(int index) const {
        int total = 0;
        for (; index > 0; index -= index & -index) total += bit[index];
        return total;
    }
    int rangeSum(int L, int R) const { return query(R + 1) - query(L); }
};`,
});

// ============================================================
// LRU CACHE — Hash Map + Doubly Linked List (or Map-only in JS)
// ============================================================
export const lruCache = {
  id: 'lru-cache',
  patternId: 'advanced-ds',
  title: 'LRU Cache',
  subtitle: 'Hash Map + Doubly Linked List',
  type: 'lru-cache',
  difficulty: 'Medium',
  prerequisites: ['hash-map', 'linked-list'],

  coreConcept: {
    what: 'A capacity-bounded cache supporting O(1) get(key) and put(key, value). When full, evicts the least recently used entry.',
    why: 'A Hash Map gives O(1) lookup but no recency order. A doubly linked list gives O(1) insert/remove but O(N) lookup. Combining them gives O(1) for both. In JS, Map\'s insertion-order iteration gives O(1) recency without writing a linked list.',
    when: 'Designing caches with capacity eviction. Also: any problem needing O(1) access + eviction by recency.',
    properties: [
      'JS: Map alone suffices — delete-then-set moves a key to the "most recent" end.',
      'JS: map.keys().next().value gives the least-recently-used key in O(1).',
      'Java/C++: doubly linked list + HashMap, with sentinel head/tail nodes to avoid edge cases.',
      'On get: return value and mark as most recent.',
      'On put: if key exists, update; if new and full, evict LRU first.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Design an LRU Cache" + "O(1) get/put" → LRU Cache.',
      '"Evict the least recently used item" → LRU.',
      '"Capacity-limited cache with recency eviction" → LRU.',
      '"Recently used" / "recently accessed" / "insertion order matters" → LRU.',
      'If eviction is by frequency, not recency → LFU Cache (different pattern).',
    ],
    inputs: ['Capacity K (int >= 0)', 'Operations: get(key), put(key, value)'],
    constraints: [
      'O(1) per operation.',
      'O(K) space.',
      'JS-specific: Map preserves insertion order — required for O(1) LRU.',
      'capacity === 0 edge case: all puts are no-ops, all gets return -1.',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Capacity and Sentinels',
      explanation: 'Capacity = 2. HashMap + Doubly Linked List with dummy head and tail. WHY: Sentinels eliminate empty-list and boundary edge cases. In JS, Map alone suffices — no sentinels needed.',
      state: { map: {}, list: ['Head', 'Tail'], capacity: 2, action: 'Init with dummy Head and Tail.' },
    },
    {
      id: 1,
      title: 'put(1, 1)',
      explanation: 'New node (key=1, val=1). Insert after Head (MRU position). List: Head <-> 1 <-> Tail.',
      state: { map: { 1: 1 }, list: ['Head', '1', 'Tail'], capacity: 2, action: 'Node 1 added after Head.' },
    },
    {
      id: 2,
      title: 'put(2, 2)',
      explanation: 'New node (key=2, val=2). Insert after Head. Old MRU (1) is pushed down. List: Head <-> 2 <-> 1 <-> Tail.',
      state: { map: { 1: 1, 2: 2 }, list: ['Head', '2', '1', 'Tail'], capacity: 2, action: 'Node 2 added after Head.' },
    },
    {
      id: 3,
      title: 'get(1) → 1',
      explanation: 'Lookup key 1 — found. Return 1. Move node 1 to Head (now MRU). List: Head <-> 1 <-> 2 <-> Tail. WHY: Access promotes to most-recent.',
      state: { map: { 1: 1, 2: 2 }, list: ['Head', '1', '2', 'Tail'], capacity: 2, action: 'Key 1 moved to front.' },
    },
    {
      id: 4,
      title: 'put(3, 3): Evict LRU',
      explanation: 'Cache full (size = 2). Evict LRU = node right before Tail (node 2). Remove 2 from HashMap and List.',
      state: { map: { 1: 1 }, list: ['Head', '1', 'Tail'], capacity: 2, action: 'Evicted key 2.' },
    },
    {
      id: 5,
      title: 'put(3, 3): Insert New',
      explanation: 'Insert key 3 after Head. List: Head <-> 3 <-> 1 <-> Tail.',
      state: { map: { 1: 1, 3: 3 }, list: ['Head', '3', '1', 'Tail'], capacity: 2, action: 'Key 3 added.' },
    },
    {
      id: 6,
      title: 'get(2) → -1',
      explanation: 'Key 2 was evicted; not in map. Return -1.',
      state: { map: { 1: 1, 3: 3 }, list: ['Head', '3', '1', 'Tail'], capacity: 2, action: 'Key 2 miss → -1.' },
    },
    {
      id: 7,
      title: 'put(1, 10): Update Existing',
      explanation: 'Key 1 exists — update value to 10 and move to Head. List: Head <-> 1 <-> 3 <-> Tail.',
      state: { map: { 1: 10, 3: 3 }, list: ['Head', '1', '3', 'Tail'], capacity: 2, action: 'Key 1 updated, moved to front.' },
    },
    {
      id: 8,
      title: 'get(3) → 3',
      explanation: 'Key 3 exists — return 3 and move to Head. List: Head <-> 3 <-> 1 <-> Tail.',
      state: { map: { 1: 10, 3: 3 }, list: ['Head', '3', '1', 'Tail'], capacity: 2, action: 'Key 3 moved to front.' },
    },
    {
      id: 9,
      title: 'Final State',
      explanation: 'Map and List are in sync, reflecting correct recency order.',
      state: { map: { 1: 10, 3: 3 }, list: ['Head', '3', '1', 'Tail'], capacity: 2, action: 'Done.', found: true },
    },
  ],

  javascriptExplanation: [
    { line: 'this.map = new Map();', note: 'JS Map preserves insertion order — iterating gives keys oldest-first. This IS the LRU ordering.' },
    { line: 'this.map.delete(key); this.map.set(key, value);', note: 'Delete-then-set moves key to the newest position. Two O(1) Map ops = O(1) recency update.' },
    { line: 'const oldest = this.map.keys().next().value;', note: 'O(1) iterator access to first key. Do NOT use Array.from(map.keys())[0] — that is O(n).' },
    { line: 'if (this.capacity === 0) return;', note: 'CRITICAL guard for capacity=0. Without it, put() tries to evict a non-existent key.' },
  ],

  javaExplanation: [
    { line: 'head.next = tail; tail.prev = head;', note: 'Sentinel nodes make edge cases (empty list) trivial.' },
    { line: 'remove(tail.prev);', note: 'Evict node right before tail (the LRU position).' },
    { line: 'insert(node);', note: 'Always insert new/accessed nodes right after head.' },
  ],

  alignmentNotes: [
    { rule: 'capacity === 0 edge case', fix: 'Add "if (this.capacity === 0) return;" at the top of put()', why: 'Without it, put() on a capacity-0 cache evicts a key from an empty Map (undefined) and then inserts — violating capacity' },
    { rule: 'Do NOT use Array.from(map.keys())[0]', fix: 'Use map.keys().next().value', why: 'Array.from is O(n); next() on the iterator is O(1). For n=1e5, the difference is 100,000 ops per eviction' },
    { rule: 'Map key type coercion', fix: 'Use Map (not plain object) for key storage', why: 'Objects coerce 1 and "1" to the same key; Map treats them as distinct. Interview test cases may mix types' },
    { rule: 'JS Map-based LRU suffices for interviews', fix: 'Use the 15-line Map version; mention the doubly-linked-list version only if asked', why: 'The linked list version has more pointer bugs; interviewers accept Map-based LRU because JS Map is documented to preserve insertion order (ES2015 spec)' },
    { rule: 'Doubly-linked-list still needed for LRU-with-concurrency or without Map ordering', fix: 'Keep both implementations; understand why the Java version needs sentinels', why: 'Java HashMap has no ordering; C++ unordered_map has no ordering; JS Map does — the difference is language-specific' },
  ],

  complexity: {
    time: 'O(1) per get/put',
    space: 'O(capacity)',
    aux: 'O(capacity)',
    explanation: 'Map operations are amortized O(1); iterator .next() is O(1); linked-list insert/remove is O(1).',
  },

  bruteForce: {
    time: 'O(N) per operation',
    space: 'O(N)',
    note: 'ArrayList of (key, value) pairs; linear scan on get and evict. Fails O(1) requirement.',
  },

  commonMistakes: [
    { title: 'Forgetting to remove from map on eviction', detail: 'Must delete from both the ordered structure and the lookup structure; otherwise stale entries.' },
    { title: 'capacity === 0 crash', detail: 'put() on capacity 0 must be a no-op, not an attempt to evict.' },
    { title: 'Using plain object instead of Map', detail: 'JS objects coerce keys to strings; Map does not.' },
    { title: 'Array.from(map.keys()) for eviction', detail: 'O(n) — use map.keys().next().value.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/' },
    { level: 'Hard', title: 'LFU Cache', url: 'https://leetcode.com/problems/lfu-cache/' },
    { level: 'Medium', title: 'Design Browser History', url: 'https://leetcode.com/problems/design-browser-history/' },
  ],

  quickRevision: [
    'JS: Map + delete/set = O(1) LRU.',
    'Evict: map.keys().next().value.',
    'Guard capacity === 0.',
    'Java: HashMap + doubly-linked list with sentinels.',
    'get moves to MRU; put updates or evicts.',
  ],
};

attachImplementations(lruCache, {
  pseudocode: `GET(key):
    IF key not in map: RETURN -1
    value <- map[key]
    move key to MRU position
    RETURN value

PUT(key, value):
    IF capacity == 0: RETURN
    IF key in map:
        update value; move key to MRU; RETURN
    IF size == capacity:
        evict LRU key from map and list
    insert new key at MRU
    map[key] <- value`,

  javascript: `// JS-idiomatic: Map preserves insertion order → O(1) LRU without linked list
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    // Move to most-recent by delete-then-set
    this.map.delete(key);
    this.map.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.capacity === 0) return;  // guard
    if (this.map.has(key)) {
      this.map.delete(key);
    } else if (this.map.size === this.capacity) {
      // First key from iterator = least recently used
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
    this.map.set(key, value);
  }
}

// Doubly-linked-list version (for interviews that forbid Map ordering)
class LRUCacheLinkedList {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = { key: 0, value: 0, prev: null, next: null };
    this.tail = { key: 0, value: 0, prev: null, next: null };
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _remove(node) {
    this.map.delete(node.key);
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _insertAtFront(node) {
    this.map.set(node.key, node);
    node.next = this.head.next;
    node.next.prev = node;
    this.head.next = node;
    node.prev = this.head;
  }

  get(key) {
    const node = this.map.get(key);
    if (!node) return -1;
    this._remove(node);
    this._insertAtFront(node);
    return node.value;
  }

  put(key, value) {
    if (this.capacity === 0) return;
    const existing = this.map.get(key);
    if (existing) {
      existing.value = value;
      this._remove(existing);
      this._insertAtFront(existing);
      return;
    }
    if (this.map.size === this.capacity) {
      this._remove(this.tail.prev);
    }
    this._insertAtFront({ key, value, prev: null, next: null });
  }
}`,

  java: `import java.util.*;

class LRUCache {
    class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }

    private Map<Integer, Node> map;
    private Node head, tail;
    private int capacity;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        remove(node);
        insert(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (capacity == 0) return;
        if (map.containsKey(key)) {
            remove(map.get(key));
        } else if (map.size() == capacity) {
            remove(tail.prev);
        }
        insert(new Node(key, value));
    }

    private void remove(Node node) {
        map.remove(node.key);
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void insert(Node node) {
        map.put(node.key, node);
        node.next = head.next;
        node.next.prev = node;
        head.next = node;
        node.prev = head;
    }
}`,

  python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.items = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.items:
            return -1
        self.items.move_to_end(key)
        return self.items[key]

    def put(self, key: int, value: int) -> None:
        if self.capacity == 0:
            return
        if key in self.items:
            self.items.move_to_end(key)
        self.items[key] = value
        if len(self.items) > self.capacity:
            self.items.popitem(last=False)`,

  cpp: `#include <list>
#include <unordered_map>
using namespace std;

class LRUCache {
    int capacity;
    list<pair<int,int>> items;
    unordered_map<int, list<pair<int,int>>::iterator> positions;
public:
    LRUCache(int capacity) : capacity(capacity) {}

    int get(int key) {
        auto found = positions.find(key);
        if (found == positions.end()) return -1;
        items.splice(items.begin(), items, found->second);
        return found->second->second;
    }

    void put(int key, int value) {
        if (capacity == 0) return;
        auto found = positions.find(key);
        if (found != positions.end()) {
            found->second->second = value;
            items.splice(items.begin(), items, found->second);
            return;
        }
        if (items.size() == capacity) {
            positions.erase(items.back().first);
            items.pop_back();
        }
        items.push_front({key, value});
        positions[key] = items.begin();
    }
};`,
});

// ============================================================
// LFU CACHE — Least Frequently Used
// ============================================================
export const lfuCache = {
  id: 'lfu-cache',
  patternId: 'advanced-ds',
  title: 'LFU Cache',
  subtitle: 'Least Frequently Used Eviction',
  type: 'lfu-cache',
  difficulty: 'Hard',
  prerequisites: ['hash-map', 'lru-cache'],

  coreConcept: {
    what: 'A capacity-bounded cache that evicts the least-frequently-used key when full. Ties broken by LRU (least recently used among the least-frequent).',
    why: 'LRU tracks only recency; LFU tracks frequency + recency. Hot keys survive even a long idle gap. Both keyMap (O(1) lookup) and freqMap (O(1) eviction by minimum frequency) are required.',
    when: 'Cache workloads where access frequency matters more than recency. Any interview problem with O(1) get/put + frequency-based eviction.',
    properties: [
      'keyMap: key → {value, freq}.',
      'freqMap: freq → insertion-ordered collection of keys (JS: Map or Set; Java: LinkedHashSet).',
      'minFreq: current minimum frequency bucket — the eviction target.',
      'On get: increment key freq, move key to new bucket, update minFreq if old bucket is now empty.',
      'On put: if new key and full, evict LRU of freqMap[minFreq]; insert new key with freq=1; reset minFreq=1.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Design an LFU Cache" + "O(1) get/put" → LFU.',
      '"Evict the least frequently used item" → LFU.',
      '"Frequency-based eviction" / "least commonly used" → LFU.',
      '"Tie-break by recency among equal frequencies" → LFU (uses LRU within bucket).',
      'If eviction is purely by recency (no frequency tracking) → LRU Cache (simpler).',
    ],
    inputs: ['Capacity K (int >= 0)', 'Operations: get(key), put(key, value)'],
    constraints: [
      'O(1) per operation.',
      'O(capacity) space.',
      'JS: use Map for each frequency bucket (Map preserves insertion order).',
      'capacity === 0: all puts no-op, all gets return -1.',
    ],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize: capacity = 2',
      explanation: 'keyMap = {}, freqMap = {}, minFreq = 0. WHY: keyMap gives O(1) lookup by key; freqMap groups keys by frequency; within each freqMap bucket, insertion order gives LRU tie-breaking.',
      state: { keyMap: {}, freqMap: {}, minFreq: 0, capacity: 2, action: 'Empty cache initialized.' },
    },
    {
      id: 1,
      title: 'put(1, 1)',
      explanation: 'Key 1 is new. keyMap[1] = {val: 1, freq: 1}. freqMap[1] = [1]. minFreq = 1. WHY: New keys start with freq=1; minFreq=1 tells eviction where to look.',
      state: { keyMap: { 1: '{v:1,f:1}' }, freqMap: { 1: '[1]' }, minFreq: 1, capacity: 2, action: 'Key 1 added (freq=1).' },
    },
    {
      id: 2,
      title: 'put(2, 2)',
      explanation: 'Key 2 is new. keyMap[2] = {val: 2, freq: 1}. freqMap[1] = [1, 2] (1 first, 2 second). minFreq stays 1. WHY: Both freq=1. Insertion order [1, 2] means key 1 is older — if we evict from this bucket, 1 goes first.',
      state: { keyMap: { 1: '{v:1,f:1}', 2: '{v:2,f:1}' }, freqMap: { 1: '[1, 2]' }, minFreq: 1, capacity: 2, action: 'Key 2 added (freq=1).' },
    },
    {
      id: 3,
      title: 'get(1) → returns 1',
      explanation: 'Key 1 found. Return 1. Increment freq 1→2. Remove 1 from freqMap[1] → freqMap[1] = [2]. Add 1 to freqMap[2] → freqMap[2] = [1]. freqMap[1] still non-empty, so minFreq stays 1.',
      state: { keyMap: { 1: '{v:1,f:2}', 2: '{v:2,f:1}' }, freqMap: { 1: '[2]', 2: '[1]' }, minFreq: 1, capacity: 2, action: 'Key 1 promoted to freq=2.' },
    },
    {
      id: 4,
      title: 'put(3, 3): Evict LFU',
      explanation: 'Cache full (size=2). minFreq=1, so evict from freqMap[1] = [2]. First key = 2 (LRU of that bucket). Remove 2 from keyMap and freqMap[1]. Insert key 3 with freq=1 → freqMap[1]=[3]. Reset minFreq=1.',
      state: { keyMap: { 1: '{v:1,f:2}', 3: '{v:3,f:1}' }, freqMap: { 1: '[3]', 2: '[1]' }, minFreq: 1, capacity: 2, action: 'Evicted key 2. Key 3 inserted.' },
    },
    {
      id: 5,
      title: 'get(2) → returns -1',
      explanation: 'Key 2 not in keyMap (evicted). Return -1.',
      state: { keyMap: { 1: '{v:1,f:2}', 3: '{v:3,f:1}' }, freqMap: { 1: '[3]', 2: '[1]' }, minFreq: 1, capacity: 2, action: 'Key 2 miss → -1.', found: true },
    },
  ],

  javascriptExplanation: [
    { line: 'this.freqMap = new Map(); // freq -> Map<key, true>', note: 'Each bucket is a Map preserving insertion order — mimics Java\'s LinkedHashSet. first key = LRU of that bucket.' },
    { line: 'const bucket = this.freqMap.get(this.minFreq); const oldestKey = bucket.keys().next().value;', note: 'O(1) eviction of the LRU key in the min-frequency bucket.' },
    { line: 'if (oldBucket.size === 0 && oldFreq === this.minFreq) this.minFreq++;', note: 'Advance minFreq only if the emptied bucket WAS the minimum. If a higher-freq bucket empties, minFreq must NOT change.' },
    { line: 'this.minFreq = 1;', note: 'CRITICAL on every new-key insertion: new keys have freq=1, so minFreq must reset.' },
  ],

  javaExplanation: [
    { line: 'Map<Integer, int[]> keyMap;', note: 'Maps each key to [value, freq]. O(1) lookup and update.' },
    { line: 'Map<Integer, LinkedHashSet<Integer>> freqMap;', note: 'Groups keys by frequency; LinkedHashSet preserves insertion order for LRU tie-breaking.' },
    { line: 'if (freqMap.get(f).isEmpty() && f == minFreq) minFreq++;', note: 'Only advance minFreq if the emptied bucket was the current minimum.' },
    { line: 'Iterator<Integer> it = freqMap.get(minFreq).iterator(); int evict = it.next(); it.remove();', note: 'O(1) eviction of LRU key in the min-frequency bucket.' },
    { line: 'minFreq = 1;', note: 'New key always has freq=1 — reset minFreq.' },
  ],

  alignmentNotes: [
    { rule: 'Missing minFreq reset on new put', fix: 'Every new-key insertion sets minFreq = 1', why: 'Even if higher-freq keys exist, new key is freq=1, so minFreq = 1 by definition' },
    { rule: 'Using Set vs Map for bucket', fix: 'Use Map (or Set) — both preserve insertion order in JS; Map matches LinkedHashSet semantics', why: 'Both are ordered by insertion (ES2015 spec); Set has .size but Map.keys().next().value is uniform with LRU eviction' },
    { rule: 'Forgetting to delete empty buckets\' keys', fix: 'Advance minFreq when oldBucket.size === 0 AND oldFreq === minFreq; optionally delete empty bucket', why: 'Empty bucket with matching minFreq + minFreq not advanced → next eviction tries to evict from empty set' },
    { rule: 'capacity === 0 crash', fix: 'Guard "if (this.capacity === 0) return;" at top of put()', why: 'Same as LRU — size === capacity (0 === 0) tries to evict non-existent key' },
    { rule: 'freqMap grows unbounded', fix: 'Delete freqMap[f] when bucket becomes empty (optional but recommended)', why: 'Not a correctness bug if minFreq advances correctly, but for long-running caches it leaks memory' },
    { rule: 'Map iterator is O(1)', fix: 'Use bucket.keys().next().value, never Array.from(bucket)[0]', why: 'Array.from is O(bucket size); the difference is huge for popular frequencies' },
  ],

  complexity: {
    time: 'O(1) per get/put',
    space: 'O(capacity)',
    aux: 'O(capacity)',
    explanation: 'All operations — Map lookup, Map delete/set, minFreq advancement — are amortized O(1).',
  },

  bruteForce: {
    time: 'O(N) per eviction',
    space: 'O(N)',
    note: 'Scan all entries on each eviction to find the minimum frequency. Fails O(1) requirement.',
  },

  commonMistakes: [
    { title: 'Forgetting minFreq reset on new key', detail: 'Always set minFreq = 1 when inserting a new key, regardless of existing frequencies.' },
    { title: 'Using unordered collection for buckets', detail: 'Within equal frequencies, eviction must follow LRU order. JS Map/Set and Java LinkedHashSet preserve insertion order; plain HashSet does not.' },
    { title: 'Not advancing minFreq when old bucket empties', detail: 'If oldFreq === minFreq and bucket.size === 0, increment minFreq. Otherwise next eviction hits an empty bucket.' },
    { title: 'capacity === 0 crash', detail: 'put() must be a no-op for capacity 0.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'LFU Cache', url: 'https://leetcode.com/problems/lfu-cache/' },
    { level: 'Medium', title: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/' },
  ],

  quickRevision: [
    'keyMap: key → {value, freq}.',
    'freqMap: freq → Map/Set of keys (insertion order = LRU order).',
    'minFreq = eviction target.',
    'On get/put: increment freq, move key to next bucket.',
    'On new key: reset minFreq = 1.',
    'On eviction: minFreq bucket, first key.',
    'Guard capacity === 0.',
  ],
};

attachImplementations(lfuCache, {
  pseudocode: `CLASS LFUCache(capacity):
    keyMap = {}                          # key -> {value, freq}
    freqMap = {}                         # freq -> insertion-ordered collection of keys
    minFreq = 0

    GET(key):
        IF key not in keyMap: RETURN -1
        incrementFreq(key)
        RETURN keyMap[key].value

    PUT(key, value):
        IF capacity == 0: RETURN
        IF key in keyMap:
            keyMap[key].value = value
            incrementFreq(key)
            RETURN
        IF size(keyMap) == capacity:
            evict = first key of freqMap[minFreq]
            remove evict from keyMap and freqMap[minFreq]
        keyMap[key] = {value, freq: 1}
        freqMap[1].add(key)
        minFreq = 1

    INCREMENT_FREQ(key):
        f = keyMap[key].freq
        keyMap[key].freq = f + 1
        freqMap[f].remove(key)
        IF freqMap[f] is empty AND f == minFreq: minFreq++
        freqMap[f + 1].add(key)`,

  javascript: `class LFUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.minFreq = 0;
    this.keyMap = new Map();   // key -> { value, freq }
    this.freqMap = new Map();  // freq -> Map<key, true> (insertion order = LRU)
  }

  _incrementFreq(key) {
    const entry = this.keyMap.get(key);
    const oldFreq = entry.freq;
    entry.freq = oldFreq + 1;

    // Remove from old bucket
    const oldBucket = this.freqMap.get(oldFreq);
    oldBucket.delete(key);
    if (oldBucket.size === 0) {
      if (oldFreq === this.minFreq) this.minFreq++;
      this.freqMap.delete(oldFreq);  // optional memory cleanup
    }

    // Add to new bucket
    const newBucket = this.freqMap.get(entry.freq) || new Map();
    newBucket.set(key, true);
    this.freqMap.set(entry.freq, newBucket);
  }

  get(key) {
    if (!this.keyMap.has(key)) return -1;
    this._incrementFreq(key);
    return this.keyMap.get(key).value;
  }

  put(key, value) {
    if (this.capacity === 0) return;

    if (this.keyMap.has(key)) {
      this.keyMap.get(key).value = value;
      this._incrementFreq(key);
      return;
    }

    if (this.keyMap.size === this.capacity) {
      const bucket = this.freqMap.get(this.minFreq);
      const evictKey = bucket.keys().next().value;
      bucket.delete(evictKey);
      if (bucket.size === 0) this.freqMap.delete(this.minFreq);
      this.keyMap.delete(evictKey);
    }

    this.keyMap.set(key, { value, freq: 1 });
    const bucket1 = this.freqMap.get(1) || new Map();
    bucket1.set(key, true);
    this.freqMap.set(1, bucket1);
    this.minFreq = 1;  // CRITICAL reset
  }
}`,

  java: `import java.util.*;

class LFUCache {
    private final int capacity;
    private int minFreq;
    private final Map<Integer, int[]> keyMap;
    private final Map<Integer, LinkedHashSet<Integer>> freqMap;

    public LFUCache(int capacity) {
        this.capacity = capacity;
        this.minFreq = 0;
        this.keyMap = new HashMap<>();
        this.freqMap = new HashMap<>();
    }

    private void incrementFreq(int key) {
        int f = keyMap.get(key)[1];
        keyMap.get(key)[1] = f + 1;
        freqMap.get(f).remove(key);
        if (freqMap.get(f).isEmpty() && f == minFreq) minFreq++;
        freqMap.computeIfAbsent(f + 1, k -> new LinkedHashSet<>()).add(key);
    }

    public int get(int key) {
        if (!keyMap.containsKey(key)) return -1;
        incrementFreq(key);
        return keyMap.get(key)[0];
    }

    public void put(int key, int value) {
        if (capacity == 0) return;
        if (keyMap.containsKey(key)) {
            keyMap.get(key)[0] = value;
            incrementFreq(key);
            return;
        }
        if (keyMap.size() == capacity) {
            Iterator<Integer> it = freqMap.get(minFreq).iterator();
            int evict = it.next();
            it.remove();
            keyMap.remove(evict);
        }
        keyMap.put(key, new int[]{value, 1});
        freqMap.computeIfAbsent(1, k -> new LinkedHashSet<>()).add(key);
        minFreq = 1;
    }
}`,

  python: `from collections import defaultdict, OrderedDict

class LFUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.key_map: dict[int, list] = {}
        self.freq_map: dict[int, OrderedDict] = defaultdict(OrderedDict)
        self.min_freq = 0

    def _increment_freq(self, key: int) -> None:
        value, freq = self.key_map[key]
        self.key_map[key] = [value, freq + 1]
        del self.freq_map[freq][key]
        if not self.freq_map[freq] and freq == self.min_freq:
            self.min_freq += 1
        self.freq_map[freq + 1][key] = True

    def get(self, key: int) -> int:
        if key not in self.key_map:
            return -1
        self._increment_freq(key)
        return self.key_map[key][0]

    def put(self, key: int, value: int) -> None:
        if self.capacity == 0:
            return
        if key in self.key_map:
            self.key_map[key][0] = value
            self._increment_freq(key)
            return
        if len(self.key_map) == self.capacity:
            evict_key, _ = self.freq_map[self.min_freq].popitem(last=False)
            del self.key_map[evict_key]
        self.key_map[key] = [value, 1]
        self.freq_map[1][key] = True
        self.min_freq = 1`,

  cpp: `#include <unordered_map>
#include <list>
#include <unordered_set>
using namespace std;

class LFUCache {
    int capacity, minFreq;
    unordered_map<int, pair<int,int>> keyMap;
    unordered_map<int, list<int>> freqMap;
    unordered_map<int, list<int>::iterator> iter;

    void incrementFreq(int key) {
        int f = keyMap[key].second;
        keyMap[key].second++;
        freqMap[f].erase(iter[key]);
        if (freqMap[f].empty() && f == minFreq) minFreq++;
        freqMap[f + 1].push_back(key);
        iter[key] = prev(freqMap[f + 1].end());
    }

public:
    LFUCache(int capacity) : capacity(capacity), minFreq(0) {}

    int get(int key) {
        if (!keyMap.count(key)) return -1;
        incrementFreq(key);
        return keyMap[key].first;
    }

    void put(int key, int value) {
        if (capacity == 0) return;
        if (keyMap.count(key)) {
            keyMap[key].first = value;
            incrementFreq(key);
            return;
        }
        if ((int)keyMap.size() == capacity) {
            int evict = freqMap[minFreq].front();
            freqMap[minFreq].pop_front();
            keyMap.erase(evict);
            iter.erase(evict);
        }
        keyMap[key] = {value, 1};
        freqMap[1].push_back(key);
        iter[key] = prev(freqMap[1].end());
        minFreq = 1;
    }
};`,
});

// ============================================================
// EXPORTS
// ============================================================
export const advancedDSSubPatterns = [
  segmentTree,
  fenwickTree,
  lruCache,
  lfuCache,
];

export const advancedDSOverview = {
  id: 'advanced-ds',
  title: 'Advanced Data Structures',
  subtitle: 'Segment Trees, Fenwick Trees, and LRU/LFU Caches',
  introduction:
    'Advanced Data Structures solve specific optimization problems that basic structures (arrays, stacks, queues) cannot handle efficiently. They are frequently tested at FAANG. The dependency graph: Segment Tree and Fenwick Tree are siblings — both solve range-query-with-updates, but for different operations. LRU is the foundation for LFU — LFU reuses LRU ordering within each frequency bucket.',
  coreConcept: {
    what: 'Specialized structures for range queries, fast prefix sums, and O(1) caching.',
    why: 'They optimize specific operations to O(log N) or O(1) that would otherwise take O(N).',
    when: 'Range queries with updates (Segment/Fenwick), or O(1) caching with eviction (LRU/LFU).',
  },
  whenToUse: [
    'Point update + prefix sum only (invertible op: sum, xor) → Fenwick Tree.',
    'Point update + range min/max/gcd (non-invertible) → Segment Tree.',
    'Range update + range query → Segment Tree with Lazy Propagation.',
    'Static array, no updates → prefix-sum array (O(1) query, O(N) build) — no tree needed.',
    'O(1) get/put + recency eviction → LRU Cache.',
    'O(1) get/put + frequency eviction → LFU Cache.',
  ],
  recognitionClues: [
    '"Range Sum Query - Mutable" → Fenwick (if sum) or Segment Tree.',
    '"Range Minimum Query" with updates → Segment Tree.',
    '"Design LRU Cache" → Map + delete/set (JS).',
    '"Design LFU Cache" → keyMap + freqMap.',
    '"Count inversions" → Fenwick + coordinate compression.',
    '"Range update + range query" → Segment Tree with Lazy Propagation.',
  ],
  importantProperties: [
    'Segment Tree: 4*N array, O(log N) per op, works for any associative op.',
    'Fenwick Tree: N+1 array, O(log N) per op, ONLY for invertible ops (sum, xor).',
    'LRU Cache: O(1) get/put via Map (JS) or HashMap+LinkedList (Java).',
    'LFU Cache: O(1) get/put via keyMap + freqMap; minFreq tracks eviction target.',
    'JS alignment: Map preserves insertion order — no doubly-linked list needed for LRU.',
    'JS alignment: Uint32Array/Int32Array for large Segment Tree arrays; Uint32Array for Fenwick.',
  ],
  comparison: [
    { aspect: 'Segment Tree', when: 'Range query + update, any associative op', time: 'O(log N) per op', space: 'O(4*N)' },
    { aspect: 'Fenwick Tree', when: 'Prefix sum + update, invertible op only', time: 'O(log N) per op', space: 'O(N)' },
    { aspect: 'LRU Cache', when: 'O(1) get/put, recency eviction', time: 'O(1) per op', space: 'O(capacity)' },
    { aspect: 'LFU Cache', when: 'O(1) get/put, frequency eviction', time: 'O(1) per op', space: 'O(capacity)' },
  ],
  commonMistakes: [
    { title: 'Using Segment Tree when Fenwick suffices', detail: 'If only point updates + prefix sum, Fenwick is 10 lines and faster in practice.' },
    { title: 'Using Fenwick for min/max/gcd', detail: 'Non-invertible operations cannot use the prefix subtraction. Use Segment Tree.' },
    { title: 'Fenwick update(0) infinite loop', detail: '0 & -0 === 0, so the while-loop never advances. Guard index <= 0.' },
    { title: 'Segment Tree 4*N as Number[]', detail: 'JS Number[] uses object references; Int32Array/Float64Array is 2x smaller for large N.' },
    { title: 'LRU capacity === 0 crash', detail: 'put() must be a no-op; otherwise evicting from an empty Map throws or inserts undefined.' },
    { title: 'LFU missing minFreq reset', detail: 'Every new key sets minFreq = 1. Missing this line breaks eviction after the first few ops.' },
    { title: 'LFU unordered bucket', detail: 'Within equal frequencies, eviction must follow LRU. Use Map/Set/LinkedHashSet, not HashSet.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Range Sum Query - Mutable', url: 'https://leetcode.com/problems/range-sum-query-mutable/' },
    { level: 'Medium', title: 'LRU Cache', url: 'https://leetcode.com/problems/lru-cache/' },
    { level: 'Hard', title: 'LFU Cache', url: 'https://leetcode.com/problems/lfu-cache/' },
    { level: 'Hard', title: 'Reverse Pairs', url: 'https://leetcode.com/problems/reverse-pairs/' },
    { level: 'Hard', title: 'Count of Smaller Numbers After Self', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/' },
  ],
};