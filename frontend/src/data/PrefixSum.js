// ============================================================
// 1. BASIC PREFIX SUM — LC 303
// ============================================================
export const basicPrefixSum = {
  id: 'basic-prefix-sum', patternId: 'prefix-sum',
  title: 'Basic Prefix Sum', subtitle: 'The Tally Mark',
  type: 'basic-prefix-sum', difficulty: 'Easy',

  coreConcept: {
    what: 'pre[i+1] = pre[i] + nums[i]. Query sum(L,R) = pre[R+1] - pre[L].',
    why: 'O(N) build, O(1) per query. Use n+1 with leading zero to eliminate L=0 branch.',
    when: 'Multiple range-sum queries on a static array.',
    scaleInsight:
      'Build is O(N) once; EVERY subsequent query is 2 array lookups + 1 subtraction — independent of both N and the query width (R−L). 1000 queries on N=10^6 cost 10^6 build + 1000 × O(1), not 10^9. The query body is literally two lookups regardless of input size.',
    properties: ['O(N) build', 'O(1) query', 'P[0]=0 convention'],
  },
  intuition: {
    triggerSignals: ['"Sum from L to R"', 'Multiple queries', 'Static array'],
    mentalModel: 'pre[i] is a checkpoint of the sum of the first i elements. Any range is the difference of two checkpoints.',
    constraintMapping: 'Many queries on large N → O(N) build once + O(1) per query. If Q is large and N is large, brute force O(NQ) fails.',
    invariant: 'pre[i] = sum of nums[0..i-1], with pre[0] = 0.',
  },
  patternRecognition: {
    clues: ['"Sum from L to R"', 'Multiple queries', 'Static array'],
    inputs: ['Array'], constraints: ['O(1) per query'],
  },
  steps: [
    { id: 0, title: 'Init: seed the empty prefix',
      explanation: 'nums = [-2,0,3,-5,2,-1]. Set pre[0] = 0. Invariant: pre[i] = sum of nums[0..i-1]. The empty prefix sums to 0 — this seed is what removes every L=0 branch later.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0], action: 'pre[0] = 0.' } },
    { id: 1, title: 'i=0 → pre[1]',
      explanation: 'pre[1] = pre[0] + nums[0] = 0 + (-2) = -2. Invariant now holds at i=1: pre[1] = sum of first 1 element.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2], i: 0, action: 'pre[1] = -2.' } },
    { id: 2, title: 'i=1 → pre[2]',
      explanation: 'pre[2] = pre[1] + nums[1] = -2 + 0 = -2. No change because nums[1] is 0.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2,-2], i: 1, action: 'pre[2] = -2.' } },
    { id: 3, title: 'i=2 → pre[3]',
      explanation: 'pre[3] = pre[2] + nums[2] = -2 + 3 = 1. Invariant now holds at i=3: pre[3] = (-2)+0+3 = 1.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2,-2,1], i: 2, action: 'pre[3] = 1.' } },
    { id: 4, title: 'i=3 → pre[4]',
      explanation: 'pre[4] = pre[3] + nums[3] = 1 + (-5) = -4.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2,-2,1,-4], i: 3, action: 'pre[4] = -4.' } },
    { id: 5, title: 'i=4 → pre[5]',
      explanation: 'pre[5] = pre[4] + nums[4] = -4 + 2 = -2.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2,-2,1,-4,-2], i: 4, action: 'pre[5] = -2.' } },
    { id: 6, title: 'i=5 → pre[6] (build done)',
      explanation: 'pre[6] = pre[5] + nums[5] = -2 + (-1) = -3. Full prefix = [0,-2,-2,1,-4,-2,-3]. The invariant holds at every entry — each value is a checkpoint of "sum of everything before me".',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2,-2,1,-4,-2,-3], action: 'Build complete.' } },
    { id: 7, title: 'Query sum(2,5)',
      explanation: 'sum = pre[R+1] − pre[L] = pre[6] − pre[2] = -3 − (-2) = -1. Why this works: pre[6] is sum(nums[0..5]) and pre[2] is sum(nums[0..1]); their difference is exactly sum(nums[2..5]). Two lookups regardless of width or N.',
      state: { array: [-2,0,3,-5,2,-1], prefix: [0,-2,-2,1,-4,-2,-3], left: 2, right: 5, result: -1,
        action: 'sum(2,5) = pre[6] − pre[2] = -1.', found: true } },
  ],

  scaleDemo: {
    input: 'nums = [1,2,3,4,5,6,7,8,9,10] (N=10), query sum(2, 8)',
    note:
      'Same build + query body. Build is O(N) once; the query is 2 lookups regardless of width (R−L). For N=10^6 and 10^4 queries, total work is ~10^6 + 10^4·O(1), not 10^10.',
    trace: [
      { phase: 'build', prefix: [0,1,3,6,10,15,21,28,36,45,55], note: 'pre[i] = sum of first i elements' },
      { phase: 'query', L: 2, R: 8, note: 'sum = pre[9] − pre[2] = 45 − 3 = 42' },
      { phase: 'verify', note: '3+4+5+6+7+8+9 = 42 ✓' },
    ],
    result: 'Query in 2 lookups. Same formula for N=10 or N=10^6.',
  },

  pseudocode: `pre = [0]*(n+1)
for i in 0..n-1: pre[i+1] = pre[i] + nums[i]
query(L,R): return pre[R+1] - pre[L]`,

  javaCode: `class NumArray {
    int[] pre;
    public NumArray(int[] nums) {
        pre = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i++)
            pre[i + 1] = pre[i] + nums[i];
    }
    public int sumRange(int l, int r) {
        return pre[r + 1] - pre[l];
    }
}`,
  cppCode: `class NumArray {
    vector<int> pre;
public:
    NumArray(vector<int>& nums) {
        pre.assign(nums.size()+1, 0);
        for (int i = 0; i < nums.size(); i++)
            pre[i+1] = pre[i] + nums[i];
    }
    int sumRange(int l, int r) { return pre[r+1] - pre[l]; }
};`,
  pythonCode: `class NumArray:
    def __init__(self, nums):
        self.pre = [0]
        for x in nums: self.pre.append(self.pre[-1] + x)
    def sumRange(self, l, r):
        return self.pre[r+1] - self.pre[l]`,
  jsCode: `class NumArray {
  constructor(nums) {
    this.pre = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.pre[i + 1] = this.pre[i] + nums[i];
    }
  }
  sumRange(l, r) {
    return this.pre[r + 1] - this.pre[l];
  }
}`,

  javaExplanation: [
    { line: 'pre = new int[nums.length + 1];', note: 'n+1 with leading zero removes L=0 branch.' },
    { line: 'return pre[r + 1] - pre[l];', note: 'Uniform formula for all L, R. 2 lookups regardless of N or width.' },
  ],
  jsExplanation: [
    { line: 'this.pre = new Array(nums.length + 1).fill(0);', note: 'n+1 with leading zero removes L=0 branch.' },
    { line: 'return this.pre[r + 1] - this.pre[l];', note: 'Uniform formula for all L, R.' },
  ],
  complexity: { time: 'O(1)/query', space: 'O(N)', aux: 'O(N)', explanation: 'O(N) build, O(1) query. Query cost is N-independent.' },
  bruteForce: { time: 'O(N)/query', space: 'O(1)', note: 'Loop L..R each query.' },
  commonMistakes: [
    { title: 'Using size-n prefix', detail: 'Then every L=0 query needs a branch — where bugs live.' },
    { title: 'JS: using `new Array(n).fill(0)` for 2D', detail: '`fill` shares the same inner array. Use `Array.from({length: m+1}, () => new Array(n+1).fill(0))` instead.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Range Sum Query - Immutable', url: 'https://leetcode.com/problems/range-sum-query-immutable/' },
    { level: 'Easy', title: 'Find Pivot Index', url: 'https://leetcode.com/problems/find-pivot-index/' },
    { level: 'Medium', title: 'Range Sum Query 2D - Immutable', url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/' },
  ],
  quickRevision: ['pre[0]=0.', 'sum(L,R)=pre[R+1]-pre[L].', 'Query cost N-independent.'],
};

// ============================================================
// 2. HASH MAP + PREFIX SUM — LC 560, 525
// ============================================================
export const hashMapPrefixSum = {
  id: 'hashmap-prefix-sum', patternId: 'prefix-sum',
  title: 'Prefix Sum + Hash Map', subtitle: 'The Running Ledger',
  type: 'hashmap-prefix-sum', difficulty: 'Medium',

  coreConcept: {
    what: 'Store (prefix_sum, freq). At each step, count += map[sum - k]. Seed with {0:1}.',
    why: 'Finds subarrays summing to k in O(N). Works with negatives (sliding window breaks).',
    when: 'Subarray sum equals K, or longest subarray with equal 0s and 1s.',
    scaleInsight:
      'One pass, one map lookup + one map insert per element → O(N) regardless of N. The single-map invariant (prefix → freq) collapses O(N²) subarray enumeration into O(N). Same loop body for N=3 (LC 560 example) and N=10^6 — only iteration count grows.',
    properties: ['Seed {0:1}', 'Read map BEFORE insert', 'O(N)'],
  },
  intuition: {
    triggerSignals: ['"Subarray sum = K"', 'Negatives allowed', '"Equal 0s and 1s" → map 0 to -1', 'Count or existence of a subarray with a sum property'],
    mentalModel: 'Rewrite pre[j] − pre[i] = K as pre[i] = pre[j] − K. For each j, ask how many earlier prefixes equal pre[j] − K.',
    constraintMapping: 'Negatives break sliding window (the window sum is not monotonic). Brute force O(N²) fails at N=10^5. Hash map gives O(N).',
    invariant: 'map[p] = number of prefixes with sum p seen strictly before the current index.',
  },
  patternRecognition: {
    clues: ['"Subarray sum = K"', 'Negatives allowed', '"Equal 0s and 1s" → map 0 to -1'],
    inputs: ['Array (with negatives)'], constraints: ['O(N)'],
  },
  steps: [
    { id: 0, title: 'Init: seed empty prefix',
      explanation: 'nums = [1,1,1], k = 2. map = {0:1}, sum = 0, count = 0. Invariant: map[p] = number of prefixes seen so far whose sum equals p. The seed represents the empty prefix (before index 0).',
      state: { array: [1,1,1], k: 2, currentSum: 0, map: {0:1}, count: 0, action: 'Init with {0:1} seed.' } },
    { id: 1, title: 'i=0: sum=1, no match',
      explanation: 'sum becomes 0 + 1 = 1. Look up map[sum − k] = map[1 − 2] = map[-1] = 0. count stays 0. THEN insert: map[1] = 1. Read-before-insert means we never count a subarray of length 0 (when k=0).',
      state: { array: [1,1,1], k: 2, currentSum: 1, map: {0:1,1:1}, count: 0,
        action: 'sum=1, target=-1, miss. Insert {1:1}.' } },
    { id: 2, title: 'i=1: sum=2, match found',
      explanation: 'sum = 1 + 1 = 2. Look up map[2 − 2] = map[0] = 1. count becomes 0 + 1 = 1. This counts the prefix ending here (sum=2) minus the empty prefix → subarray [0..1] = [1,1]. Insert {2:1}.',
      state: { array: [1,1,1], k: 2, currentSum: 2, map: {0:1,1:1,2:1}, count: 1,
        action: 'sum=2, target=0, hit=1. count=1.' } },
    { id: 3, title: 'i=2: sum=3, second match',
      explanation: 'sum = 2 + 1 = 3. Look up map[3 − 2] = map[1] = 1. count becomes 1 + 1 = 2. This corresponds to prefix at i=2 (sum=3) minus prefix at i=0 (sum=1) → subarray [1..2] = [1,1]. Insert {3:1}.',
      state: { array: [1,1,1], k: 2, currentSum: 3, map: {0:1,1:1,2:1,3:1}, count: 2,
        action: 'sum=3, target=1, hit=1. count=2.', found: true } },
    { id: 4, title: 'LC 525 variant intro',
      explanation: 'Contiguous Array asks for the LONGEST subarray with equal 0s and 1s. Map 0 → −1, so "equal 0s and 1s" becomes "subarray sums to 0". The map stores the FIRST index where each prefix sum appeared; a later occurrence at index j gives length j − firstIdx.',
      state: { array: [0,1,0,1], zeroOneMap: {0: -1}, count: 0,
        action: 'Transform 0→−1, store first index.' } },
  ],

  scaleDemo: {
    input: 'nums = [3,4,7,2,-3,1,4,2], k = 7 (N=8, includes negatives)',
    note:
      'One pass, map size grows to O(N). Every element does one lookup + one insert. Body identical for N=8 or N=10^6.',
    trace: [
      { i: 0, x: 3, sum: 3, target: -4, hit: 0, count: 0, note: 'map={0:1,3:1}' },
      { i: 1, x: 4, sum: 7, target: 0, hit: 1, count: 1, note: 'subarray [3,4] at 0..1' },
      { i: 2, x: 7, sum: 14, target: 7, hit: 1, count: 2, note: 'subarray [7] at 2..2' },
      { i: 3, x: 2, sum: 16, target: 9, hit: 0, count: 2, note: 'no match' },
      { i: 4, x: -3, sum: 13, target: 6, hit: 0, count: 2, note: 'no match; map={0:1,3:1,7:1,14:1,16:1,13:1}' },
      { i: 5, x: 1, sum: 14, target: 7, hit: 1, count: 3, note: 'subarray [7,2,-3,1] at 2..5' },
      { i: 6, x: 4, sum: 18, target: 11, hit: 0, count: 3, note: 'no match' },
      { i: 7, x: 2, sum: 20, target: 13, hit: 1, count: 4, note: 'subarray [1,4,2] at 5..7 (sum=7)' },
    ],
    result: '4 subarrays with sum 7. One pass, O(N), body N-independent.',
  },

  pseudocode: `map = {0:1}; sum = 0; count = 0
for x in nums:
    sum += x
    count += map.get(sum - k, 0)
    map[sum] = map.get(sum, 0) + 1
return count

# LC 525 variant:
map = {0: -1}; sum = 0; ans = 0
for i, x in enumerate(nums):
    sum += 1 if x==1 else -1
    if sum in map: ans = max(ans, i - map[sum])
    else: map[sum] = i
return ans`,

  javaCode: `public int subarraySum(int[] nums, int k) {
    Map<Integer,Integer> m = new HashMap<>();
    m.put(0, 1);
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        count += m.getOrDefault(sum - k, 0);
        m.merge(sum, 1, Integer::sum);
    }
    return count;
}

// LC 525: Contiguous Array
public int findMaxLength(int[] nums) {
    Map<Integer,Integer> m = new HashMap<>();
    m.put(0, -1);
    int sum = 0, ans = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i] == 1 ? 1 : -1;
        if (m.containsKey(sum)) ans = Math.max(ans, i - m.get(sum));
        else m.put(sum, i);
    }
    return ans;
}`,
  cppCode: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int,int> m{{0,1}};
    int sum = 0, cnt = 0;
    for (int x : nums) {
        sum += x;
        cnt += m[sum - k];
        m[sum]++;
    }
    return cnt;
}

int findMaxLength(vector<int>& nums) {
    unordered_map<int,int> m{{0,-1}};
    int sum = 0, ans = 0;
    for (int i = 0; i < nums.size(); i++) {
        sum += nums[i] ? 1 : -1;
        if (m.count(sum)) ans = max(ans, i - m[sum]);
        else m[sum] = i;
    }
    return ans;
}`,
  pythonCode: `def subarraySum(nums, k):
    m = {0: 1}; s = cnt = 0
    for x in nums:
        s += x
        cnt += m.get(s - k, 0)
        m[s] = m.get(s, 0) + 1
    return cnt

def findMaxLength(nums):
    m = {0: -1}; s = ans = 0
    for i, x in enumerate(nums):
        s += 1 if x == 1 else -1
        if s in m: ans = max(ans, i - m[s])
        else: m[s] = i
    return ans`,
  jsCode: `function subarraySum(nums, k) {
  const freq = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    count += freq.get(sum - k) || 0;
    freq.set(sum, (freq.get(sum) || 0) + 1);
  }
  return count;
}

function findMaxLength(nums) {
  const first = new Map([[0, -1]]);
  let sum = 0, ans = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i] === 1 ? 1 : -1;
    if (first.has(sum)) ans = Math.max(ans, i - first.get(sum));
    else first.set(sum, i);
  }
  return ans;
}`,

  javaExplanation: [
    { line: 'm.put(0, 1);', note: 'Seed empty prefix — misses all index-0 subarrays without it.' },
    { line: 'count += m.getOrDefault(sum - k, 0);', note: 'READ before insert to avoid self-match when k=0.' },
    { line: 'm.merge(sum, 1, Integer::sum);', note: 'Then insert current prefix.' },
  ],
  jsExplanation: [
    { line: 'const freq = new Map([[0, 1]]);', note: 'Seed empty prefix — without it, subarrays starting at index 0 are missed.' },
    { line: 'count += freq.get(sum - k) || 0;', note: 'Read BEFORE insert to avoid self-match when k=0.' },
    { line: 'freq.set(sum, (freq.get(sum) || 0) + 1);', note: 'Then insert current prefix.' },
  ],
  complexity: { time: 'O(N)', space: 'O(N)', aux: 'O(N)', explanation: 'One pass, O(1) map ops. Body N-independent.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'All subarrays.' },
  commonMistakes: [
    { title: 'Missing {0:1}', detail: 'Subarrays starting at index 0 are lost.' },
    { title: 'Insert before read', detail: 'Breaks k=0 (counts empty subarray).' },
    { title: 'JS: using {} instead of Map', detail: 'Object keys are strings; `new Map()` is safer for numeric prefix sums and negative remainders.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Subarray Sum Equals K', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
    { level: 'Medium', title: 'Contiguous Array', url: 'https://leetcode.com/problems/contiguous-array/' },
    { level: 'Medium', title: 'Subarray Sums Divisible by K', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
    { level: 'Medium', title: 'Continuous Subarray Sum', url: 'https://leetcode.com/problems/continuous-subarray-sum/' },
  ],
  quickRevision: ['{0:1} seed.', 'Read then insert.', 'LC 525: 0→-1 transform.', 'One pass, body N-independent.'],
};

// ============================================================
// 3. DIFFERENCE ARRAY — LC 370
// ============================================================
export const differenceArray = {
  id: 'difference-array', patternId: 'prefix-sum',
  title: 'Difference Array', subtitle: 'The Paint Roller',
  type: 'difference-array', difficulty: 'Medium',

  coreConcept: {
    what: 'diff[L]+=val, diff[R+1]-=val. Prefix sum reconstructs the array.',
    why: 'O(1) range update instead of O(N). Total O(K+N).',
    when: 'Many range updates on a static-length array.',
    scaleInsight:
      'Each range update is O(1) — two array writes, no width dependence on (R−L). Reconstruct is O(N) once. With K=10^5 updates on N=10^6, total work is 10^5 + 10^6, NOT 10^11 (which the naive O(K×N) approach would need). The loop body per update is literally two writes.',
    properties: ['O(1) update', 'O(N) reconstruct', 'Inverse of prefix sum'],
  },
  intuition: {
    triggerSignals: ['"Add X to [L,R]"', 'Multiple range updates', '"Corporate Flight Bookings"', '"Car Pooling"', 'Static-length array'],
    mentalModel: 'Mark the start of an addition with +val at L, and its cancellation with −val at R+1. A final prefix sum paints the cumulative effect.',
    constraintMapping: 'K updates each of width N would cost O(K×N). Writing two marks per update drops the width dependence entirely; total becomes O(K+N).',
    invariant: 'After all updates, prefix_sum(diff)[i] equals the total value added at index i.',
  },
  patternRecognition: {
    clues: ['"Add X to [L,R]"', '"Corporate Flight Bookings"', '"Car Pooling"'],
    inputs: ['Length + range updates'], constraints: ['O(K+N)'],
  },
  steps: [
    { id: 0, title: 'Init diff of length 5',
      explanation: 'length = 5. diff = [0,0,0,0,0]. Invariant: a future prefix-sum of diff will equal the final array. The pending array is all-zero until updates arrive.',
      state: { diff: [0,0,0,0,0], action: 'Init zeros.' } },
    { id: 1, title: 'Apply update [1,3,2]',
      explanation: 'This says "add 2 to indices 1..3". Mark start: diff[1] += 2. Mark stop: diff[4] -= 2 (R+1=4 < 5, so the stop mark fits). diff = [0,2,0,0,-2]. Two writes, width 3 → no width cost.',
      state: { diff: [0,2,0,0,-2], action: 'diff[1]+=2, diff[4]-=2.' } },
    { id: 2, title: 'Apply update [2,4,3]',
      explanation: 'Mark start: diff[2] += 3. Mark stop: R+1=5 is OOB so skip — the +3 extends to the end of the array. diff = [0,2,3,0,-2].',
      state: { diff: [0,2,3,0,-2], action: 'diff[2]+=3 (no stop mark).' } },
    { id: 3, title: 'Apply update [0,2,-2]',
      explanation: 'Mark start: diff[0] += -2. Mark stop: diff[3] -= -2 → diff[3] += 2. diff = [-2,2,3,2,-2]. All three range updates are now encoded — 6 writes total, independent of width.',
      state: { diff: [-2,2,3,2,-2], action: 'diff[0]-=2, diff[3]+=2.' } },
    { id: 4, title: 'Reconstruct via one prefix pass',
      explanation: 'diff = [-2, 2, 3, 2, -2]. Running sum: -2, 0, 3, 5, 3 → result [-2, 0, 3, 5, 3]. Verify by index: idx0 only update [0,2,-2] covers it → -2; idx1 update3 + update1 → -2+2=0; idx2 all three updates → -2+2+3=3; idx3 update1 + update2 → 2+3=5; idx4 only update2 → 3. The stop mark at R+1 cancels the start mark exactly.',
      state: {
        diff: [-2, 2, 3, 2, -2],
        result: [-2, 0, 3, 5, 3],
        found: true,
        action: 'Running sum → [-2, 0, 3, 5, 3].',
      } },
  ],

  scaleDemo: {
    input: 'length=8, updates=[[0,4,1],[2,6,2],[1,3,-1],[3,7,5]] (K=4 ranges, widths up to 5)',
    note:
      'Each update writes exactly 2 positions (start +, end−). Reconstruct is one O(N) pass. Total: 4×2 + 8 = 16 ops, not 4×(average width 4) = 16+ with no width dependence.',
    trace: [
      { phase: 'init', diff: [0,0,0,0,0,0,0,0] },
      { update: '[0,4,1]', diff: [1,0,0,0,0,-1,0,0], note: 'diff[0]+=1, diff[5]-=1' },
      { update: '[2,6,2]', diff: [1,0,2,0,0,-1,0,-2], note: 'diff[2]+=2, diff[7]-=2' },
      { update: '[1,3,-1]', diff: [1,-1,2,0,1,-1,0,-2], note: 'diff[1]-=1, diff[4]+=1' },
      { update: '[3,7,5]', diff: [1,-1,2,5,1,-1,0,-2], note: 'diff[3]+=5 (R+1=8 OOB, no stop mark)' },
      { phase: 'reconstruct', note: 'running sum: 1, 0, 2, 7, 8, 7, 7, 5 → result = [1,0,2,7,8,7,7,5]' },
    ],
    result: 'Result [1,0,2,7,8,7,7,5]. 4 updates + 8 reconstructs, body N- and width-independent.',
  },

  pseudocode: `diff = [0]*n
for (L,R,val) in updates:
    diff[L] += val
    if R+1 < n: diff[R+1] -= val
for i in 1..n-1: diff[i] += diff[i-1]
return diff`,

  javaCode: `public int[] getModifiedArray(int length, int[][] updates) {
    int[] d = new int[length];
    for (int[] u : updates) {
        d[u[0]] += u[2];
        if (u[1] + 1 < length) d[u[1] + 1] -= u[2];
    }
    for (int i = 1; i < length; i++) d[i] += d[i - 1];
    return d;
}`,
  cppCode: `vector<int> getModifiedArray(int len, vector<vector<int>>& updates) {
    vector<int> d(len, 0);
    for (auto& u : updates) {
        d[u[0]] += u[2];
        if (u[1] + 1 < len) d[u[1] + 1] -= u[2];
    }
    for (int i = 1; i < len; i++) d[i] += d[i - 1];
    return d;
}`,
  pythonCode: `def getModifiedArray(length, updates):
    d = [0] * length
    for L, R, v in updates:
        d[L] += v
        if R + 1 < length: d[R + 1] -= v
    for i in range(1, length):
        d[i] += d[i - 1]
    return d`,
  jsCode: `function getModifiedArray(length, updates) {
  const diff = new Array(length).fill(0);
  for (const [L, R, val] of updates) {
    diff[L] += val;
    if (R + 1 < length) diff[R + 1] -= val;
  }
  for (let i = 1; i < length; i++) diff[i] += diff[i - 1];
  return diff;
}`,

  javaExplanation: [
    { line: 'd[u[0]] += u[2];', note: 'Start adding at L.' },
    { line: 'if (u[1]+1 < length) d[u[1]+1] -= u[2];', note: 'Stop after R; guard OOB.' },
    { line: 'd[i] += d[i-1];', note: 'Prefix sum reconstructs. One O(N) pass.' },
  ],
  jsExplanation: [
    { line: 'diff[L] += val;', note: 'Start adding at L.' },
    { line: 'if (R + 1 < length) diff[R + 1] -= val;', note: 'Stop after R; guard OOB.' },
    { line: 'diff[i] += diff[i - 1];', note: 'Prefix sum reconstructs. One O(N) pass.' },
  ],
  complexity: { time: 'O(K+N)', space: 'O(N)', aux: 'O(N)', explanation: 'K updates O(1) each + O(N) reconstruct. Width-independent.' },
  bruteForce: { time: 'O(K×N)', space: 'O(1)', note: 'Loop each range per update.' },
  commonMistakes: [{ title: 'OOB on R+1', detail: 'Check R+1 < n before subtracting.' }],
  interviewQuestions: [
    { level: 'Medium', title: 'Range Addition', url: 'https://leetcode.com/problems/range-addition/' },
    { level: 'Medium', title: 'Corporate Flight Bookings', url: 'https://leetcode.com/problems/corporate-flight-bookings/' },
    { level: 'Medium', title: 'Car Pooling', url: 'https://leetcode.com/problems/car-pooling/' },
    { level: 'Medium', title: 'Shifting Letters II', url: 'https://leetcode.com/problems/shifting-letters-ii/' },
  ],
  quickRevision: ['diff[L]+=v, diff[R+1]-=v.', 'Prefix sum at end.', 'Update cost width-independent.'],
};

// ============================================================
// 4. PREFIX SUM + MODULO — LC 974, 523
// ============================================================
export const prefixSumModulo = {
  id: 'prefix-sum-modulo', patternId: 'prefix-sum',
  title: 'Prefix Sum + Modulo', subtitle: 'The Remainder Ledger',
  type: 'prefix-sum-modulo', difficulty: 'Medium',

  coreConcept: {
    what: 'If pre[i] % k == pre[j] % k, then sum(i+1..j) is divisible by k. Store remainders in a map.',
    why: 'Divisibility of subarray sums is equivalent to equal remainders. O(N) using a remainder→freq map.',
    when: '"Subarray sum divisible by K" or "Continuous Subarray Sum".',
    scaleInsight:
      'At most k distinct remainders exist, so the map size is bounded by min(N, k). Every element does O(1) hashing — one pass regardless of N. The map cannot blow up with N, only with k. Same loop body for N=6 and N=10^6; only iteration count grows.',
    properties: ['(a-b) % k == 0 ⇔ a%k == b%k', 'Normalize negative remainders', 'LC 523 requires length ≥ 2'],
  },
  intuition: {
    triggerSignals: ['"Divisible by k"', '"Continuous Subarray Sum"', 'Subarray sum % k == 0', 'Length ≥ 2 constraint on the subarray'],
    mentalModel: 'Two prefixes have the same remainder mod k exactly when their difference is divisible by k. Count prior equal remainders (or keep their earliest index for length constraints).',
    constraintMapping: 'Brute force O(N²) fails at N=10^5. Remainder map gives O(N). Map size ≤ k, independent of N.',
    invariant: 'remMap[r] = count of prefixes with remainder r (or first index when length matters), seen strictly before the current index.',
  },
  patternRecognition: {
    clues: ['"Divisible by k"', '"Continuous Subarray Sum"', 'Subarray sum % k == 0'],
    inputs: ['Array', 'k'], constraints: ['O(N)'],
  },
  steps: [
    { id: 0, title: 'Init: seed remainder 0',
      explanation: 'nums = [4,5,0,-2,-3,1], k = 5. remMap = {0:1}, sum = 0, count = 0. Invariant: remMap[r] = number of prefixes seen so far whose sum % k equals r. The seed accounts for the empty prefix (remainder 0).',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 0, modMap: {0:1}, count: 0,
        action: 'Init remMap={0:1}.' } },
    { id: 1, title: 'i=0, x=4: r=4, first occurrence',
      explanation: 'sum = 4. r = 4 mod 5 = 4. remMap[4]? Not present → count stays 0. Insert: remMap[4] = 1. Map now {0:1, 4:1}.',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 4, modMap: {0:1,4:1}, count: 0,
        action: 'sum=4, r=4. miss. Insert {4:1}.' } },
    { id: 2, title: 'i=1, x=5: r=4, hit → count=1',
      explanation: 'sum = 4 + 5 = 9. r = 9 mod 5 = 4. remMap[4] = 1 → count = 0 + 1 = 1. The hit corresponds to subarray [1..1] = [5] (sum=5, divisible by 5). Insert: remMap[4] = 2.',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 4, modMap: {0:1,4:2}, count: 1,
        action: 'sum=9, r=4. hit=1. Insert {4:2}.' } },
    { id: 3, title: 'i=2, x=0: r=4, hit → count=3',
      explanation: 'sum = 9 + 0 = 9. r = 4. remMap[4] = 2 → count = 1 + 2 = 3. New subarrays: [2..2] = [0] and [1..2] = [5,0] (both sum 0, divisible by 5). Insert: remMap[4] = 3.',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 4, modMap: {0:1,4:3}, count: 3,
        action: 'sum=9, r=4. hit=2. count=3.' } },
    { id: 4, title: 'i=3, x=-2: r=2, first occurrence',
      explanation: 'sum = 9 + (-2) = 7. r = 7 mod 5 = 2 (non-negative — Python is fine; Java/C++/JS would need ((sum%k)+k)%k). remMap[2]? miss → count stays 3. Insert: remMap[2] = 1. Map now {0:1, 4:3, 2:1}.',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 2, modMap: {0:1,4:3,2:1}, count: 3,
        action: 'sum=7, r=2. miss. Insert {2:1}.' } },
    { id: 5, title: 'i=4, x=-3: r=4, hit → count=6',
      explanation: 'sum = 7 + (-3) = 4. r = 4. remMap[4] = 3 → count = 3 + 3 = 6. Three prior prefixes had remainder 4 (at i=0, i=1, i=2) — each starts a new divisible subarray ending at i=4. Insert: remMap[4] = 4.',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 4, modMap: {0:1,4:4,2:1}, count: 6,
        action: 'sum=4, r=4. hit=3. count=6.' } },
    { id: 6, title: 'i=5, x=1: r=0, hit → count=7 (done)',
      explanation: 'sum = 4 + 1 = 5. r = 5 mod 5 = 0. remMap[0] = 1 (the seed) → count = 6 + 1 = 7. The full array [0..5] sums to 5, divisible by 5. Insert: remMap[0] = 2. Final count = 7.',
      state: { array: [4,5,0,-2,-3,1], modK: 5, remainder: 0, modMap: {0:2,4:4,2:1}, count: 7,
        action: 'sum=5, r=0. hit=1. count=7.', found: true } },
  ],

  scaleDemo: {
    input: 'nums = [4,5,0,-2,-3,1,2,2,2], k = 5 (N=9, mix of positives and negatives)',
    note:
      'Same one-pass loop. Prefix sums and remainders mod 5. Every element is O(1) hashmap work → total O(N). Map size ≤ min(N, k) = min(9, 5) = 5, bounded by k not N.',
    trace: [
      { i: 0, x: 4, sum: 4, rem: 4, hit: 0, count: 0, note: 'map={0:1,4:1}' },
      { i: 1, x: 5, sum: 9, rem: 4, hit: 1, count: 1, note: 'subarray [5] divisible by 5' },
      { i: 2, x: 0, sum: 9, rem: 4, hit: 2, count: 3, note: 'subarrays [0], [5,0]' },
      { i: 3, x: -2, sum: 7, rem: 2, hit: 0, count: 3, note: 'map={0:1,4:3,2:1}' },
      { i: 4, x: -3, sum: 4, rem: 4, hit: 3, count: 6, note: 'three new subarrays ending at 4' },
      { i: 5, x: 1, sum: 5, rem: 0, hit: 1, count: 7, note: '[0..5] sum=5 divisible by 5' },
      { i: 6, x: 2, sum: 7, rem: 2, hit: 1, count: 8, note: 'subarray [4..6] = -3+1+2 = 0 divisible by 5' },
      { i: 7, x: 2, sum: 9, rem: 4, hit: 4, count: 12, note: 'four new subarrays ending at 7' },
      { i: 8, x: 2, sum: 11, rem: 1, hit: 0, count: 12, note: 'no match' },
    ],
    result: '12 subarrays divisible by 5. O(N), map size bounded by k.',
  },

  pseudocode: `rem = {0: 1}; sum = 0; count = 0
for x in nums:
    sum += x
    r = ((sum % k) + k) % k     # normalize
    count += rem.get(r, 0)
    rem[r] = rem.get(r, 0) + 1
return count

# LC 523 (length ≥ 2): store FIRST index only
firstIdx = {0: -1}; sum = 0
for i, x in enumerate(nums):
    sum += x
    r = sum % k
    if r in firstIdx:
        if i - firstIdx[r] >= 2: return True
    else: firstIdx[r] = i
return False`,

  javaCode: `public int subarraysDivByK(int[] nums, int k) {
    Map<Integer,Integer> rem = new HashMap<>();
    rem.put(0, 1);
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        int r = ((sum % k) + k) % k;
        count += rem.getOrDefault(r, 0);
        rem.merge(r, 1, Integer::sum);
    }
    return count;
}

public boolean checkSubarraySum(int[] nums, int k) {
    Map<Integer,Integer> first = new HashMap<>();
    first.put(0, -1);
    int sum = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i];
        int r = sum % k;
        if (first.containsKey(r)) {
            if (i - first.get(r) >= 2) return true;
        } else first.put(r, i);
    }
    return false;
}`,
  cppCode: `int subarraysDivByK(vector<int>& nums, int k) {
    unordered_map<int,int> rem{{0,1}};
    int sum = 0, cnt = 0;
    for (int x : nums) {
        sum += x;
        int r = ((sum % k) + k) % k;
        cnt += rem[r];
        rem[r]++;
    }
    return cnt;
}

bool checkSubarraySum(vector<int>& nums, int k) {
    unordered_map<int,int> first{{0,-1}};
    int sum = 0;
    for (int i = 0; i < nums.size(); i++) {
        sum += nums[i];
        int r = sum % k;
        if (first.count(r)) {
            if (i - first[r] >= 2) return true;
        } else first[r] = i;
    }
    return false;
}`,
  pythonCode: `def subarraysDivByK(nums, k):
    rem = {0: 1}; s = cnt = 0
    for x in nums:
        s += x
        r = s % k
        cnt += rem.get(r, 0)
        rem[r] = rem.get(r, 0) + 1
    return cnt

def checkSubarraySum(nums, k):
    first = {0: -1}; s = 0
    for i, x in enumerate(nums):
        s += x
        r = s % k
        if r in first:
            if i - first[r] >= 2: return True
        else: first[r] = i
    return False`,
  jsCode: `function subarraysDivByK(nums, k) {
  const rem = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    let r = sum % k;
    if (r < 0) r += k;
    count += rem.get(r) || 0;
    rem.set(r, (rem.get(r) || 0) + 1);
  }
  return count;
}

function checkSubarraySum(nums, k) {
  const first = new Map([[0, -1]]);
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    let r = sum % k;
    if (r < 0) r += k;
    if (first.has(r)) {
      if (i - first.get(r) >= 2) return true;
    } else {
      first.set(r, i);
    }
  }
  return false;
}`,

  javaExplanation: [
    { line: 'int r = ((sum % k) + k) % k;', note: 'Normalize negative remainder (Java/C++).' },
    { line: 'count += rem.getOrDefault(r, 0);', note: 'Each prior same remainder forms a divisible subarray.' },
    { line: 'if (i - first.get(r) >= 2)', note: 'LC 523 requires length ≥ 2.' },
  ],
  jsExplanation: [
    { line: 'let r = sum % k; if (r < 0) r += k;', note: 'Normalize negative remainder in JS (also true for Java/C++).' },
    { line: 'count += rem.get(r) || 0;', note: 'Each prior same remainder forms a divisible subarray.' },
    { line: 'if (i - first.get(r) >= 2)', note: 'LC 523 requires length ≥ 2.' },
  ],
  complexity: { time: 'O(N)', space: 'O(min(N,k))', aux: 'O(k)', explanation: 'At most k remainders — map bounded by k, not N. Body N-independent.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'All subarrays.' },
  commonMistakes: [
    { title: 'Negative modulo', detail: 'Java/C++/JS return negative remainders — normalize with ((s%k)+k)%k.' },
    { title: 'LC 523: using count map', detail: 'Need FIRST index, not frequency, to check length ≥ 2.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Subarray Sums Divisible by K', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
    { level: 'Medium', title: 'Continuous Subarray Sum', url: 'https://leetcode.com/problems/continuous-subarray-sum/' },
    { level: 'Medium', title: 'Make Sum Divisible by P', url: 'https://leetcode.com/problems/make-sum-divisible-by-p/' },
  ],
  quickRevision: ['Same remainder ⇒ divisible.', 'Normalize negatives.', 'LC 523: first index, length≥2.', 'Map size bounded by k, not N.'],
};

// ============================================================
// 5. PREFIX XOR — LC 1310, 1371
// ============================================================
export const prefixXor = {
  id: 'prefix-xor', patternId: 'prefix-sum',
  title: 'Prefix XOR', subtitle: 'The XOR Ledger',
  type: 'prefix-xor', difficulty: 'Medium',

  coreConcept: {
    what: 'preXor[i+1] = preXor[i] ^ arr[i]. XOR(L,R) = preXor[R+1] ^ preXor[L].',
    why: 'XOR is its own inverse: a ^ a = 0. Same prefix-difference identity works for XOR.',
    when: 'Range XOR queries or subarray XOR properties (e.g., even vowel counts).',
    scaleInsight:
      'Build is O(N) once; every range query is 2 lookups + 1 XOR — independent of width. For Q queries, total O(N + Q). Same formula for Q=2 (small) and Q=10^5 — only the count of 2-lookup operations grows.',
    properties: ['a^a=0', 'XOR(L,R)=pre[R+1]^pre[L]', 'Prefix bitmask for parity states'],
  },
  intuition: {
    triggerSignals: ['"XOR of subarray"', '"Even counts" (vowels/digits)', '"Prefix bitmask"', 'Parity of characters in a substring'],
    mentalModel: 'XOR cancels itself: arr[L]^...^arr[R] = preXor[R+1]^preXor[L]. For counting, rewrite preXor[j]^preXor[i] = K as preXor[i] = preXor[j]^K and store frequencies.',
    constraintMapping: 'Q range queries on large N → O(N) build + O(1) per query. Counting subarrays with XOR K → one pass with a frequency map (O(N)).',
    invariant: 'preXor[i] = XOR of arr[0..i-1], preXor[0] = 0. For counting, freq[p] = number of prefixes with XOR p seen strictly before the current index.',
  },
  patternRecognition: {
    clues: ['"XOR of subarray"', '"Even counts" (vowels/digits)', '"Prefix bitmask"'],
    inputs: ['Array', 'Queries'], constraints: ['O(N+Q)'],
  },
  steps: [
    { id: 0, title: 'Init: seed the empty XOR',
      explanation: 'arr = [1,3,4,8]. preXor[0] = 0. Invariant: preXor[i] = XOR of arr[0..i-1]. The empty prefix XORs to 0 (identity element for XOR).',
      state: { array: [1,3,4,8], prefixXor: [0], action: 'preXor[0] = 0.' } },
    { id: 1, title: 'i=0: preXor[1]',
      explanation: 'preXor[1] = preXor[0] ^ arr[0] = 0 ^ 1 = 1.',
      state: { array: [1,3,4,8], prefixXor: [0,1], i: 0, action: 'preXor[1] = 1.' } },
    { id: 2, title: 'i=1: preXor[2]',
      explanation: 'preXor[2] = preXor[1] ^ arr[1] = 1 ^ 3 = 2. Verify: 1^3 = 2.',
      state: { array: [1,3,4,8], prefixXor: [0,1,2], i: 1, action: 'preXor[2] = 2.' } },
    { id: 3, title: 'i=2: preXor[3]',
      explanation: 'preXor[3] = preXor[2] ^ arr[2] = 2 ^ 4 = 6. Verify: 1^3^4 = 6.',
      state: { array: [1,3,4,8], prefixXor: [0,1,2,6], i: 2, action: 'preXor[3] = 6.' } },
    { id: 4, title: 'i=3: preXor[4] (build done)',
      explanation: 'preXor[4] = preXor[3] ^ arr[3] = 6 ^ 8 = 14. Full prefixXor = [0,1,2,6,14]. The invariant holds at every entry.',
      state: { array: [1,3,4,8], prefixXor: [0,1,2,6,14], action: 'Build complete.' } },
    { id: 5, title: 'Query [0,1]',
      explanation: 'XOR(0,1) = preXor[R+1] ^ preXor[L] = preXor[2] ^ preXor[0] = 2 ^ 0 = 2. Why: preXor[2] = arr[0]^arr[1] and preXor[0] = 0, so their XOR is the range. Two lookups regardless of width.',
      state: { array: [1,3,4,8], prefixXor: [0,1,2,6,14], xorQueries: [[0,1]], xorResults: [2],
        action: 'XOR(0,1) = pre[2]^pre[0] = 2.' } },
    { id: 6, title: 'Query [1,3]',
      explanation: 'XOR(1,3) = preXor[4] ^ preXor[1] = 14 ^ 1 = 15. Verify: 3^4^8 = 15 ✓. The self-inverse property a^a=0 makes the extra prefix cancel.',
      state: { array: [1,3,4,8], prefixXor: [0,1,2,6,14], xorQueries: [[0,1],[1,3]], xorResults: [2,15],
        action: 'XOR(1,3) = pre[4]^pre[1] = 15.', found: true } },
  ],

  scaleDemo: {
    input: 'arr = [2,5,8,1,9,3,7] (N=7), queries = [[0,3],[2,5],[4,6],[0,6]] (Q=4)',
    note:
      'Build once (N XORs), then each query is 2 lookups + 1 XOR. Total: N + 2Q ops regardless of query width or N. Same body for Q=4 or Q=10^5.',
    trace: [
      { phase: 'build', prefixXor: [0,2,7,15,14,7,4,3], note: 'pre[i+1] = pre[i] ^ arr[i]' },
      { query: '[0,3]', note: 'pre[4]^pre[0] = 14^0 = 14. Verify: 2^5^8^1 = 14 ✓' },
      { query: '[2,5]', note: 'pre[6]^pre[2] = 4^7 = 3. Verify: 8^1^9^3 = 3 ✓' },
      { query: '[4,6]', note: 'pre[7]^pre[4] = 3^14 = 13. Verify: 9^3^7 = 13 ✓' },
      { query: '[0,6]', note: 'pre[7]^pre[0] = 3^0 = 3. Verify: 2^5^8^1^9^3^7 = 3 ✓' },
    ],
    result: '4 queries answered in 8 lookups + 4 XORs. Same formula for any N, Q.',
  },

  pseudocode: `pre = [0]*(n+1)
for i in 0..n-1: pre[i+1] = pre[i] ^ arr[i]
for (L,R) in queries: ans.append(pre[R+1] ^ pre[L])`,

  javaCode: `public int[] xorQueries(int[] arr, int[][] queries) {
    int n = arr.length;
    int[] pre = new int[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] ^ arr[i];
    int[] ans = new int[queries.length];
    for (int i = 0; i < queries.length; i++) {
        ans[i] = pre[queries[i][1] + 1] ^ pre[queries[i][0]];
    }
    return ans;
}`,
  cppCode: `vector<int> xorQueries(vector<int>& arr, vector<vector<int>>& qs) {
    int n = arr.size();
    vector<int> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] ^ arr[i];
    vector<int> ans;
    for (auto& q : qs) ans.push_back(pre[q[1] + 1] ^ pre[q[0]]);
    return ans;
}`,
  pythonCode: `def xorQueries(arr, queries):
    pre = [0]
    for x in arr: pre.append(pre[-1] ^ x)
    return [pre[r + 1] ^ pre[l] for l, r in queries]`,
  jsCode: `function xorQueries(arr, queries) {
  const pre = new Array(arr.length + 1).fill(0);
  for (let i = 0; i < arr.length; i++) {
    pre[i + 1] = pre[i] ^ arr[i];
  }
  return queries.map(([l, r]) => pre[r + 1] ^ pre[l]);
}`,

  javaExplanation: [
    { line: 'pre[i+1] = pre[i] ^ arr[i];', note: 'XOR running total.' },
    { line: 'pre[r+1] ^ pre[l]', note: 'Same difference identity as sum; XOR self-cancels.' },
  ],
  jsExplanation: [
    { line: 'pre[i + 1] = pre[i] ^ arr[i];', note: 'XOR running total.' },
    { line: 'queries.map(([l, r]) => pre[r + 1] ^ pre[l])', note: 'Same difference identity; XOR self-cancels.' },
  ],
  complexity: { time: 'O(N+Q)', space: 'O(N)', aux: 'O(N)', explanation: 'Build + queries. Each query O(1).' },
  bruteForce: { time: 'O(N×Q)', space: 'O(1)', note: 'XOR each range per query.' },
  commonMistakes: [{ title: 'Using addition instead of XOR', detail: 'XOR identity is a^a=0, not a-a=0.' }],
  interviewQuestions: [
    { level: 'Medium', title: 'XOR Queries of a Subarray', url: 'https://leetcode.com/problems/xor-queries-of-a-subarray/' },
    { level: 'Medium', title: 'Find Longest Awesome Substring', url: 'https://leetcode.com/problems/find-longest-awesome-substring/' },
    { level: 'Medium', title: 'Find the Longest Substring Containing Vowels in Even Counts', url: 'https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/' },
  ],
  quickRevision: ['preXor[i+1]=preXor[i]^arr[i].', 'XOR(L,R)=pre[R+1]^pre[L].', 'Each query O(1).'],
};

// ============================================================
// 6. PREFIX × SUFFIX PRODUCT — LC 238
// ============================================================
export const prefixProductSuffix = {
  id: 'prefix-product-suffix', patternId: 'prefix-sum',
  title: 'Prefix × Suffix Product', subtitle: 'The Two-Pass Mirror',
  type: 'prefix-product-suffix', difficulty: 'Medium',

  coreConcept: {
    what: 'answer[i] = prefix_product_before_i × suffix_product_after_i. Two passes, no division.',
    why: 'Division is forbidden (or breaks with zeros). Prefix and suffix passes solve it in O(N) time, O(1) extra space.',
    when: '"Product of array except self", or any "except i" problem.',
    scaleInsight:
      'Two passes, each O(N) — no width dependence beyond the loop. Each element is multiplied twice (once per pass). Same two loops for N=4 or N=10^6. The result array is the ONLY extra space — O(1) beyond that.',
    properties: ['Left-to-right prefix pass', 'Right-to-left suffix pass', 'O(1) extra space'],
  },
  intuition: {
    triggerSignals: ['"Product except self"', 'No division allowed', '"Prefix × Suffix"', '"Everything before i" combined with "everything after i"'],
    mentalModel: 'The answer at index i is the product of two pieces: the prefix ending at i−1 and the suffix starting at i+1. Compute one in a left-to-right pass, then multiply the other in a right-to-left pass.',
    constraintMapping: 'Nested loops are O(N²); using division is O(N) but fails on zeros and is often forbidden. Two passes in place with a running suffix variable gives O(N) time and O(1) extra space.',
    invariant: 'After the prefix pass, res[i] = product of nums[0..i-1]. The suffix variable holds the product of nums[i+1..n-1] before res[i] is multiplied.',
  },
  patternRecognition: {
    clues: ['"Product except self"', 'No division allowed', '"Prefix × Suffix"'],
    inputs: ['Array'], constraints: ['O(N), O(1) extra'],
  },
  steps: [
    { id: 0, title: 'Init res with prefix pass',
      explanation: 'nums = [1,2,3,4]. Start res = [1,1,1,1]. Invariant: res[i] will hold the product of everything before i. res[0] = 1 because the empty prefix product is 1.',
      state: { array: [1,2,3,4], res: [1,1,1,1], action: 'Init res[0]=1.' } },
    { id: 1, title: 'Prefix i=1: res[1]',
      explanation: 'res[1] = res[0] * nums[0] = 1 * 1 = 1. Product of everything before index 1 is just nums[0] = 1.',
      state: { array: [1,2,3,4], res: [1,1,1,1], i: 1, action: 'res[1] = 1.' } },
    { id: 2, title: 'Prefix i=2: res[2]',
      explanation: 'res[2] = res[1] * nums[1] = 1 * 2 = 2. Product before index 2 = 1*2 = 2.',
      state: { array: [1,2,3,4], res: [1,1,2,1], i: 2, action: 'res[2] = 2.' } },
    { id: 3, title: 'Prefix i=3: res[3] (prefix pass done)',
      explanation: 'res[3] = res[2] * nums[2] = 2 * 3 = 6. Prefix pass complete: res = [1,1,2,6]. Each entry = product of everything before it.',
      state: { array: [1,2,3,4], res: [1,1,2,6], action: 'Prefix pass done.' } },
    { id: 4, title: 'Suffix i=3: multiply by 1',
      explanation: 'Start suffix = 1. res[3] *= suffix → 6 * 1 = 6. Then suffix *= nums[3] → 1 * 4 = 4. res[3] = prefix(3) × suffix(3) = 6 × 1 = 6 (product of 1×2×3). ✓',
      state: { array: [1,2,3,4], res: [1,1,2,6], suffix: 4, i: 3, action: 'res[3] = 6 * 1 = 6; suffix = 4.' } },
    { id: 5, title: 'Suffix i=2: multiply by 4',
      explanation: 'res[2] *= suffix → 2 * 4 = 8. Then suffix *= nums[2] → 4 * 3 = 12. res[2] = prefix(2) × suffix(2) = 2 × 4 = 8 (product of 1×2×4). ✓',
      state: { array: [1,2,3,4], res: [1,1,8,6], suffix: 12, i: 2, action: 'res[2] = 2 * 4 = 8; suffix = 12.' } },
    { id: 6, title: 'Suffix i=1: multiply by 12',
      explanation: 'res[1] *= suffix → 1 * 12 = 12. Then suffix *= nums[1] → 12 * 2 = 24. res[1] = prefix(1) × suffix(1) = 1 × 12 = 12 (product of 1×3×4). ✓',
      state: { array: [1,2,3,4], res: [1,12,8,6], suffix: 24, i: 1, action: 'res[1] = 1 * 12 = 12; suffix = 24.' } },
    { id: 7, title: 'Suffix i=0: multiply by 24 (done)',
      explanation: 'res[0] *= suffix → 1 * 24 = 24. res[0] = prefix(0) × suffix(0) = 1 × 24 = 24 (product of 2×3×4). Final: [24,12,8,6]. Verify: total product = 24, and res[0] = 24/1 = 24 ✓.',
      state: { array: [1,2,3,4], res: [24,12,8,6], suffix: 24, found: true,
        action: 'res[0] = 24. Done.' } },
  ],

  scaleDemo: {
    input: 'nums = [2,3,5,7,11,13] (N=6, all primes) → product except self',
    note:
      'Same two passes. Every element is touched twice (once in prefix pass, once in suffix pass). No division → zeros are not a problem. Total O(N) regardless of N.',
    trace: [
      { phase: 'prefix', res: [1, 2, 6, 30, 210, 2310], note: 'res[i] = product of nums[0..i-1]' },
      { phase: 'suffix', i: 5, suffixIn: 1, suffixOut: 13, res: [1, 2, 6, 30, 210, 2310], note: 'res[5] *= 1 → 2310' },
      { phase: 'suffix', i: 4, suffixIn: 13, suffixOut: 143, res: [1, 2, 6, 30, 2730, 2310], note: 'res[4] *= 13 → 2730' },
      { phase: 'suffix', i: 3, suffixIn: 143, suffixOut: 1001, res: [1, 2, 6, 4290, 2730, 2310], note: 'res[3] *= 143 → 4290' },
      { phase: 'suffix', i: 2, suffixIn: 1001, suffixOut: 5005, res: [1, 2, 6006, 4290, 2730, 2310], note: 'res[2] *= 1001 → 6006' },
      { phase: 'suffix', i: 1, suffixIn: 5005, suffixOut: 15015, res: [1, 10010, 6006, 4290, 2730, 2310], note: 'res[1] *= 5005 → 10010' },
      { phase: 'suffix', i: 0, suffixIn: 15015, suffixOut: 30030, res: [15015, 10010, 6006, 4290, 2730, 2310], note: 'res[0] *= 15015 → 15015' },
    ],
    result: 'Result [15015,10010,6006,4290,2730,2310]. Verify: total product = 30030, res[0] = 30030/2 = 15015 ✓.',
  },

  pseudocode: `res = [1]*n
p = 1
for i in 0..n-1: res[i] = p; p *= nums[i]
s = 1
for i in n-1..0: res[i] *= s; s *= nums[i]
return res`,

  javaCode: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    res[0] = 1;
    for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}`,
  cppCode: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, 1);
    for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
    int suf = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suf;
        suf *= nums[i];
    }
    return res;
}`,
  pythonCode: `def productExceptSelf(nums):
    n = len(nums)
    res = [1] * n
    for i in range(1, n): res[i] = res[i - 1] * nums[i - 1]
    suf = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suf
        suf *= nums[i]
    return res`,
  jsCode: `function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  for (let i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }
  return res;
}`,

  javaExplanation: [
    { line: 'res[i] = res[i-1] * nums[i-1];', note: 'Prefix product excluding i.' },
    { line: 'res[i] *= suffix;', note: 'Multiply suffix product in reverse.' },
  ],
  jsExplanation: [
    { line: 'res[i] = res[i - 1] * nums[i - 1];', note: 'Prefix product excluding i.' },
    { line: 'res[i] *= suffix;', note: 'Multiply suffix product in reverse.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Two passes, result array only. Body N-independent.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'Nested loops.' },
  commonMistakes: [{ title: 'Using division', detail: 'Breaks with zeros; problem forbids division.' }],
  interviewQuestions: [
    { level: 'Medium', title: 'Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
    { level: 'Hard', title: 'Maximum Product Subarray', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
  ],
  quickRevision: ['Prefix pass → res.', 'Suffix pass ×.', 'Two passes, N-independent.'],
};

// ============================================================
// 7. PIVOT INDEX — LC 724
// ============================================================
export const pivotIndex = {
  id: 'pivot-index', patternId: 'prefix-sum',
  title: 'Pivot Index', subtitle: 'The Balancing Point',
  type: 'pivot-index', difficulty: 'Easy',

  coreConcept: {
    what: 'Find index i where leftSum == rightSum. Precompute total, track leftSum.',
    why: 'rightSum = total - leftSum - nums[i]. O(N) one pass without building a suffix array.',
    when: '"Left sum equals right sum" / "Find pivot".',
    scaleInsight:
      'Two passes: one to compute total (O(N)), one to scan for the pivot (O(N)). Each iteration does one subtraction and one comparison. Same loop body for N=6 or N=10^6. O(1) extra space — no suffix array needed because rightSum is derived from total.',
    properties: ['total sum precompute', 'leftSum running', 'rightSum derived'],
  },
  intuition: {
    triggerSignals: ['"Pivot index"', '"Left sum = right sum"', '"Balance point"', '"Middle index"'],
    mentalModel: 'At index i, the right side is everything to the right of i. Instead of building a suffix array, derive rightSum = total − leftSum − nums[i].',
    constraintMapping: 'Brute force O(N²) recomputes left and right each index. Precompute total and track leftSum → O(N) time, O(1) extra space.',
    invariant: 'leftSum = sum of nums[0..i-1] at the moment of checking index i.',
  },
  patternRecognition: {
    clues: ['"Pivot index"', '"Left sum = right sum"', '"Balance point"'],
    inputs: ['Array'], constraints: ['O(N)'],
  },
  steps: [
    { id: 0, title: 'Compute total = 28',
      explanation: 'nums = [1,7,3,6,5,6]. total = 1+7+3+6+5+6 = 28. leftSum = 0. Invariant: at index i, rightSum = total − leftSum − nums[i] gives the exact sum of nums[i+1..N-1] without a suffix array.',
      state: { array: [1,7,3,6,5,6], total: 28, left: 0, action: 'total = 28.' } },
    { id: 1, title: 'i=0: left=0, right=27, miss',
      explanation: 'right = 28 − 0 − 1 = 27. 0 ≠ 27. Update left += nums[0] → left = 1. Invariant maintained for i=1.',
      state: { array: [1,7,3,6,5,6], total: 28, left: 1, i: 0, action: 'right=27, miss. left=1.' } },
    { id: 2, title: 'i=1: left=1, right=20, miss',
      explanation: 'right = 28 − 1 − 7 = 20. 1 ≠ 20. Update left += nums[1] → left = 8.',
      state: { array: [1,7,3,6,5,6], total: 28, left: 8, i: 1, action: 'right=20, miss. left=8.' } },
    { id: 3, title: 'i=2: left=8, right=17, miss',
      explanation: 'right = 28 − 8 − 3 = 17. 8 ≠ 17. Update left += nums[2] → left = 11.',
      state: { array: [1,7,3,6,5,6], total: 28, left: 11, i: 2, action: 'right=17, miss. left=11.' } },
    { id: 4, title: 'i=3: left=11, right=11 → PIVOT',
      explanation: 'right = 28 − 11 − 6 = 11. 11 == 11 → return 3. Verify: left of index 3 = 1+7+3 = 11; right of index 3 = 5+6 = 11. ✓',
      state: { array: [1,7,3,6,5,6], total: 28, left: 11, i: 3, pivotIndex: 3, found: true,
        action: '11 == 11 → PIVOT = 3.' } },
  ],

  scaleDemo: {
    input: 'nums = [2, 1, -1] (N=3), find pivot → index 0 (left=0, right=1-1=0)',
    note:
      'Same two-pass structure. Total = 2, then scan. At i=0: left=0, right = 2−0−2 = 0 → match. Same loop body for N=3 or N=10^6; O(N) regardless, O(1) space (no suffix array).',
    trace: [
      { phase: 'total', note: 'total = 2 + 1 + (-1) = 2' },
      { i: 0, x: 2, left: 0, right: 0, note: '0 == 0 → PIVOT at 0. Verify: left=0, right=1+(-1)=0 ✓' },
      { phase: 'result', note: 'Return 0. Loop body identical to small case — only scan length changes.' },
    ],
    result: 'Pivot index = 0. Same two-pass structure, arbitrary N.',
  },

  pseudocode: `total = sum(nums); left = 0
for i, x in enumerate(nums):
    if left == total - left - x: return i
    left += x
return -1`,

  javaCode: `public int pivotIndex(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    int left = 0;
    for (int i = 0; i < nums.length; i++) {
        if (left == total - left - nums[i]) return i;
        left += nums[i];
    }
    return -1;
}`,
  cppCode: `int pivotIndex(vector<int>& nums) {
    int total = accumulate(nums.begin(), nums.end(), 0);
    int left = 0;
    for (int i = 0; i < nums.size(); i++) {
        if (left == total - left - nums[i]) return i;
        left += nums[i];
    }
    return -1;
}`,
  pythonCode: `def pivotIndex(nums):
    total = sum(nums)
    left = 0
    for i, x in enumerate(nums):
        if left == total - left - x: return i
        left += x
    return -1`,
  jsCode: `function pivotIndex(nums) {
  let total = 0;
  for (const x of nums) total += x;
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === total - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
}`,

  javaExplanation: [
    { line: 'if (left == total - left - nums[i])', note: 'Derive rightSum from total without suffix array.' },
    { line: 'left += nums[i];', note: 'Update AFTER check.' },
  ],
  jsExplanation: [
    { line: 'if (left === total - left - nums[i]) return i;', note: 'Derive rightSum from total without suffix array.' },
    { line: 'left += nums[i];', note: 'Update AFTER check.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'One pass + total. Body N-independent.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'Recount left/right each index.' },
  commonMistakes: [{ title: 'Checking after updating left', detail: 'Check BEFORE adding nums[i] to left.' }],
  interviewQuestions: [
    { level: 'Easy', title: 'Find Pivot Index', url: 'https://leetcode.com/problems/find-pivot-index/' },
    { level: 'Easy', title: 'Find the Middle Index in Array', url: 'https://leetcode.com/problems/find-the-middle-index-in-array/' },
  ],
  quickRevision: ['total, left running.', 'right = total - left - x.', 'Body N-independent.'],
};

// ============================================================
// 8. 2D PREFIX SUM — LC 304, 1074
// ============================================================
export const twoDPrefixSum = {
  id: '2d-prefix-sum', patternId: 'prefix-sum',
  title: '2D Prefix Sum', subtitle: 'The Submatrix Shortcut',
  type: '2d-prefix-sum', difficulty: 'Medium',

  coreConcept: {
    what: 'P[i+1][j+1] = P[i][j+1] + P[i+1][j] - P[i][j] + matrix[i][j]. Query via inclusion-exclusion.',
    why: 'Any submatrix sum in O(1) with four lookups. Build O(m×n).',
    when: 'Multiple submatrix sum queries on a static 2D grid.',
    scaleInsight:
      'Build is O(m×n) — one inclusion-exclusion per cell. Every query is 4 array lookups + 3 arithmetic ops, INDEPENDENT of rectangle size. For a 1000×1000 grid (10^6 cells) with 10^5 queries, total is 10^6 + 4×10^5, not 10^11. Same query body regardless of grid size or rectangle dimensions.',
    properties: ['P has size (m+1)×(n+1)', 'P[0][*]=P[*][0]=0', 'Inclusion-exclusion formula'],
  },
  intuition: {
    triggerSignals: ['"Sum of submatrix"', '"Rectangle sum"', 'Multiple 2D queries', 'Static grid, many rectangle queries'],
    mentalModel: 'P[i+1][j+1] stores the sum of the rectangle [0..i][0..j]. Build it with inclusion-exclusion: top + left − overlap + current. Any query rectangle uses the same identity with four corner lookups.',
    constraintMapping: 'Summing the rectangle per query is O(m×n) each. Precomputing P once gives O(1) per query, independent of rectangle size.',
    invariant: 'P[i+1][j+1] = sum of matrix[0..i][0..j]. The leading zero row/column makes the formula uniform at boundaries.',
  },
  patternRecognition: {
    clues: ['"Sum of submatrix"', '"Rectangle sum"', 'Multiple 2D queries'],
    inputs: ['2D matrix'], constraints: ['O(1) per query'],
  },
  steps: [
    { id: 0, title: 'Init P = 5×5 of zeros',
      explanation: 'matrix = [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]] (4×4). P is (m+1)×(n+1) = 5×5 of zeros. The leading zero row/column means every boundary case (i=0, j=0) is handled by the same formula — no special branches. Invariant: P[i+1][j+1] = sum of matrix[0..i][0..j].',
      state: { matrix: [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]],
        prefixMatrix: [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],
        action: 'Init 5×5 zeros.' } },
    { id: 1, title: 'Build row 0 of matrix → P row 1',
      explanation: 'For i=0, j=0..3: P[1][j+1] = P[0][j+1] + P[1][j] − P[0][j] + M[0][j]. Since P[0][*]=0, this reduces to a running sum: P[1][1]=3, P[1][2]=3+0=3, P[1][3]=3+1=4, P[1][4]=4+4=8. P row 1 = [0,3,3,4,8].',
      state: { matrix: [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]],
        prefixMatrix: [[0,0,0,0,0],[0,3,3,4,8],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],
        action: 'P row 1 = [0,3,3,4,8].' } },
    { id: 2, title: 'Build row 1 of matrix → P row 2',
      explanation: 'i=1. P[2][j+1] = P[1][j+1] + P[2][j] − P[1][j] + M[1][j]. j=0: 3+0−0+5=8. j=1: 3+8−3+6=14. j=2: 4+14−3+3=18. j=3: 8+18−4+2=24. P row 2 = [0,8,14,18,24]. Verify: P[2][4] = sum of matrix[0..1][0..3] = 3+0+1+4+5+6+3+2 = 24 ✓.',
      state: { matrix: [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]],
        prefixMatrix: [[0,0,0,0,0],[0,3,3,4,8],[0,8,14,18,24],[0,0,0,0,0],[0,0,0,0,0]],
        action: 'P row 2 = [0,8,14,18,24].' } },
    { id: 3, title: 'Build row 2 of matrix → P row 3',
      explanation: 'i=2, M[2] = [1,2,0,1]. P[3][1] = 8+0−0+1 = 9. P[3][2] = 14+9−8+2 = 17. P[3][3] = 18+17−14+0 = 21. P[3][4] = 24+21−18+1 = 28. P row 3 = [0,9,17,21,28]. Verify P[3][4] = sum of matrix rows 0..2 = 8+16+4 = 28.',
      state: { matrix: [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]],
        prefixMatrix: [[0,0,0,0,0],[0,3,3,4,8],[0,8,14,18,24],[0,9,17,21,28],[0,0,0,0,0]],
        action: 'P row 3 = [0,9,17,21,28].' } },
    { id: 4, title: 'Build row 3 of matrix → P row 4 (build done)',
      explanation: 'i=3, M[3] = [4,1,0,1]. P[4][1] = 9+0−0+4 = 13. P[4][2] = 17+13−9+1 = 22. P[4][3] = 21+22−17+0 = 26. P[4][4] = 28+26−21+1 = 34. P row 4 = [0,13,22,26,34]. Full P[4][4] = 34 = sum of all 16 cells. ✓ Build complete.',
      state: { matrix: [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]],
        prefixMatrix: [[0,0,0,0,0],[0,3,3,4,8],[0,8,14,18,24],[0,9,17,21,28],[0,13,22,26,34]],
        action: 'Build complete.' } },
    { id: 5, title: 'Query (1,1)–(2,2): 4 lookups',
      explanation: 'sum = P[r2+1][c2+1] − P[r1][c2+1] − P[r2+1][c1] + P[r1][c1] = P[3][3] − P[1][3] − P[3][1] + P[1][1] = 21 − 4 − 9 + 3 = 11. Verify: M[1..2][1..2] = 6+3+2+0 = 11 ✓. Four lookups regardless of rectangle size — a 1×1 query would cost the same 4 lookups.',
      state: { matrix: [[3,0,1,4],[5,6,3,2],[1,2,0,1],[4,1,0,1]],
        prefixMatrix: [[0,0,0,0,0],[0,3,3,4,8],[0,8,14,18,24],[0,9,17,21,28],[0,13,22,26,34]],
        queryRect: [1,1,2,2], result: 11,
        action: 'P[3][3]−P[1][3]−P[3][1]+P[1][1] = 21−4−9+3 = 11.', found: true } },
  ],

  scaleDemo: {
    input: 'Same 4×4 matrix. Query (1,1)-(4,4) (whole bottom-right 3×3) and (2,2)-(2,2) (single cell). Both should cost 4 lookups.',
    note:
      'Build is O(m×n) once; BOTH queries are 4 lookups + 3 arithmetic ops. The width of the rectangle (1×1 vs 3×3) does NOT affect query cost. Same body for a 1000×1000 grid.',
    trace: [
      { phase: 'build', note: 'P is 5×5, each cell from 4 lookups + inclusion-exclusion' },
      { query: '(1,1)-(3,3)', formula: 'P[4][4] - P[1][4] - P[4][1] + P[1][1] = 34 - 8 - 13 + 3 = 16', note: '4 lookups; sum of M[1..3][1..3] = 6+3+2+2+0+1+1+0+1 = 16 ✓' },
      { query: '(2,2)-(2,2)', formula: 'P[3][3] - P[2][3] - P[3][2] + P[2][2] = 21 - 18 - 17 + 14 = 0', note: '4 lookups; M[2][2] = 0 ✓. Single-cell query costs the same 4 lookups as a full-grid query.' },
    ],
    result: 'Both queries cost 4 lookups. Same body, arbitrary grid size and rectangle dimensions.',
  },

  pseudocode: `# Build
P = [[0]*(n+1) for _ in range(m+1)]
for i in 0..m-1:
    for j in 0..n-1:
        P[i+1][j+1] = P[i][j+1] + P[i+1][j] - P[i][j] + M[i][j]

# Query (r1,c1)-(r2,c2)
sum = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`,

  javaCode: `class NumMatrix {
    int[][] P;
    public NumMatrix(int[][] M) {
        int m = M.length, n = M[0].length;
        P = new int[m + 1][n + 1];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                P[i+1][j+1] = P[i][j+1] + P[i+1][j] - P[i][j] + M[i][j];
    }
    public int sumRegion(int r1, int c1, int r2, int c2) {
        return P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];
    }
}`,
  cppCode: `class NumMatrix {
    vector<vector<int>> P;
public:
    NumMatrix(vector<vector<int>>& M) {
        int m = M.size(), n = M[0].size();
        P.assign(m + 1, vector<int>(n + 1, 0));
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                P[i+1][j+1] = P[i][j+1] + P[i+1][j] - P[i][j] + M[i][j];
    }
    int sumRegion(int r1, int c1, int r2, int c2) {
        return P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];
    }
};`,
  pythonCode: `class NumMatrix:
    def __init__(self, M):
        m, n = len(M), len(M[0])
        self.P = [[0]*(n+1) for _ in range(m+1)]
        for i in range(m):
            for j in range(n):
                self.P[i+1][j+1] = (self.P[i][j+1] + self.P[i+1][j]
                                    - self.P[i][j] + M[i][j])
    def sumRegion(self, r1, c1, r2, c2):
        return (self.P[r2+1][c2+1] - self.P[r1][c2+1]
                - self.P[r2+1][c1] + self.P[r1][c1])`,
  jsCode: `class NumMatrix {
  constructor(matrix) {
    const m = matrix.length, n = matrix[0].length;
    this.P = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        this.P[i + 1][j + 1] =
          this.P[i][j + 1] + this.P[i + 1][j] - this.P[i][j] + matrix[i][j];
      }
    }
  }
  sumRegion(r1, c1, r2, c2) {
    const P = this.P;
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1];
  }
}`,

  javaExplanation: [
    { line: 'P[i+1][j+1] = P[i][j+1] + P[i+1][j] - P[i][j] + M[i][j];', note: 'Inclusion-exclusion: add top and left, subtract overlap, add current.' },
    { line: 'P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];', note: 'Same identity applied to the query rectangle.' },
  ],
  jsExplanation: [
    { line: 'Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))', note: 'Create independent inner arrays. `new Array(m+1).fill(new Array(n+1))` would share the SAME inner array — a classic JS bug.' },
    { line: 'this.P[i + 1][j + 1] = this.P[i][j + 1] + this.P[i + 1][j] - this.P[i][j] + matrix[i][j];', note: 'Inclusion-exclusion for build.' },
    { line: 'return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1];', note: 'Four lookups for query.' },
  ],
  complexity: { time: 'O(1)/query', space: 'O(m×n)', aux: 'O(m×n)', explanation: 'Build O(m×n), query O(1). Query body is grid-size-independent.' },
  bruteForce: { time: 'O(m×n)/query', space: 'O(1)', note: 'Sum rectangle each query.' },
  commonMistakes: [
    { title: 'Forgetting leading zero row/col', detail: 'n+1 size removes boundary branches.' },
    { title: 'Wrong inclusion-exclusion signs', detail: 'Add bottom-right, subtract top-strip and left-strip, add back overlap.' },
    { title: 'JS: nested array initialization', detail: '`Array(m+1).fill(Array(n+1).fill(0))` shares the same inner array across rows. Use `Array.from(...)`.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Range Sum Query 2D - Immutable', url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/' },
    { level: 'Hard', title: 'Number of Submatrices That Sum to Target', url: 'https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/' },
    { level: 'Medium', title: 'Matrix Block Sum', url: 'https://leetcode.com/problems/matrix-block-sum/' },
  ],
  quickRevision: ['P[i+1][j+1] = P[i][j+1]+P[i+1][j]-P[i][j]+M[i][j].', 'Query: 4 lookups.', 'Query cost rectangle-size-independent.'],
};

// ============================================================
// 9. LONGEST SUBARRAY SUM K — LC 325
// ============================================================
export const longestSubarraySumK = {
  id: 'longest-subarray-sum-k', patternId: 'prefix-sum',
  title: 'Longest Subarray Sum K', subtitle: 'Earliest Checkpoint',
  type: 'longest-subarray-sum-k', difficulty: 'Medium',

  coreConcept: {
    what: 'Store the earliest index of each prefix sum. At index i, if prefix - k was seen at j, then nums[j+1..i] sums to k and has length i - j.',
    why: 'Negatives break sliding window. Prefix sums + first-occurrence map still gives O(N).',
    when: 'Find the longest contiguous subarray with sum exactly K, especially with negatives.',
    scaleInsight:
      'One pass, one map lookup and at most one map insert per element. The map stores first indices only, so later duplicates never overwrite the earliest start. O(N) regardless of N, body identical for N=5 and N=10^6.',
    properties: ['Seed {0:-1}', 'Store first index only', 'O(N)'],
  },
  intuition: {
    triggerSignals: ['"Longest subarray with sum K"', 'Negative numbers present', 'Need length, not count', 'Contiguous subarray'],
    mentalModel: 'At index i, ask whether prefix[i] − k has been seen earlier. If yes, the subarray from that earlier index + 1 to i sums to k. Keep the earliest such index to maximize length.',
    constraintMapping: 'Negatives break sliding window (the window sum is not monotonic). Brute force O(N²) fails at N=10^5. Prefix + first-index map gives O(N).',
    invariant: 'first[p] = earliest index at which prefix sum p appeared, or -1 for the empty prefix p=0.',
  },
  patternRecognition: {
    clues: ['"Longest subarray with sum K"', 'Negative numbers present', 'Need length, not count'],
    inputs: ['Array with negatives', 'k'], constraints: ['O(N)'],
  },
  steps: [
    { id: 0, title: 'Init: seed empty prefix at index -1',
      explanation: 'nums = [10,5,2,7,1,9], k = 15. first = {0:-1}, sum = 0, ans = 0. The empty prefix before index 0 has sum 0 and “ends” at -1. This is what allows a subarray starting at index 0 to be measured correctly.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 0, first: {0:-1}, ans: 0, action: 'Seed {0:-1}.' } },
    { id: 1, title: 'i=0: sum=10, no match',
      explanation: 'sum = 10. Need 10 - 15 = -5, not seen. Store first[10] = 0. Do not overwrite an existing prefix sum; the earliest index is always the best start.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 10, first: {0:-1,10:0}, ans: 0, action: 'first[10]=0.' } },
    { id: 2, title: 'i=1: sum=15, match length 2',
      explanation: 'sum = 15. Need 15 - 15 = 0; first[0] = -1. Length = i - (-1) = 2, so ans = 2. Subarray [10,5] sums to 15.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 15, first: {0:-1,10:0,15:1}, ans: 2, action: '0 hit, length 2.' } },
    { id: 3, title: 'i=2: sum=17, no match',
      explanation: 'sum = 17. Need 2, not seen. first[17] = 2.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 17, first: {0:-1,10:0,15:1,17:2}, ans: 2, action: 'first[17]=2.' } },
    { id: 4, title: 'i=3: sum=24, no match',
      explanation: 'sum = 24. Need 9, not seen. first[24] = 3.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 24, first: {0:-1,10:0,15:1,17:2,24:3}, ans: 2, action: 'first[24]=3.' } },
    { id: 5, title: 'i=4: sum=25, match length 4',
      explanation: 'sum = 25. Need 10; first[10] = 0. Length = 4 - 0 = 4, ans = 4. Subarray [5,2,7,1] sums to 15.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 25, first: {0:-1,10:0,15:1,17:2,24:3,25:4}, ans: 4, action: 'length 4.' } },
    { id: 6, title: 'i=5: sum=34, no match (done)',
      explanation: 'sum = 34. Need 19, not seen. first[34] = 5. Final answer = 4.',
      state: { array: [10,5,2,7,1,9], k: 15, sum: 34, first: {0:-1,10:0,15:1,17:2,24:3,25:4,34:5}, ans: 4, found: true, action: 'Return 4.' } },
  ],

  scaleDemo: {
    input: 'nums = [1,-1,5,-2,3], k = 3 → answer 4 (subarray [1,-1,5,-2] sums to 3)',
    note: 'One pass, O(N), map stores only first indices. Same loop body for N=5 or N=10^6.',
    trace: [
      { i: 0, x: 1, sum: 1, need: -2, hit: false, ans: 0, note: 'first={0:-1,1:0}' },
      { i: 1, x: -1, sum: 0, need: -3, hit: false, ans: 0, note: '0 already in first (index -1); do NOT overwrite' },
      { i: 2, x: 5, sum: 5, need: 2, hit: false, ans: 0, note: 'first={0:-1,1:0,5:2}' },
      { i: 3, x: -2, sum: 3, need: 0, hit: true, ans: 4, note: 'first[0]=-1 → length 3-(-1)=4' },
      { i: 4, x: 3, sum: 6, need: 3, hit: false, ans: 4, note: 'first[6]=4' },
    ],
    result: 'Longest length 4. One pass, O(N).',
  },

  pseudocode: `first = {0: -1}; sum = 0; ans = 0
for i, x in enumerate(nums):
    sum += x
    if sum - k in first: ans = max(ans, i - first[sum - k])
    if sum not in first: first[sum] = i
return ans`,

  javaCode: `public int maxSubArrayLen(int[] nums, int k) {
    Map<Integer,Integer> first = new HashMap<>();
    first.put(0, -1);
    int sum = 0, ans = 0;
    for (int i = 0; i < nums.length; i++) {
        sum += nums[i];
        if (first.containsKey(sum - k))
            ans = Math.max(ans, i - first.get(sum - k));
        if (!first.containsKey(sum))
            first.put(sum, i);
    }
    return ans;
}`,
  cppCode: `int maxSubArrayLen(vector<int>& nums, int k) {
    unordered_map<int,int> first{{0,-1}};
    int sum = 0, ans = 0;
    for (int i = 0; i < nums.size(); i++) {
        sum += nums[i];
        if (first.count(sum - k)) ans = max(ans, i - first[sum - k]);
        if (!first.count(sum)) first[sum] = i;
    }
    return ans;
}`,
  pythonCode: `def maxSubArrayLen(nums, k):
    first = {0: -1}; s = ans = 0
    for i, x in enumerate(nums):
        s += x
        if s - k in first: ans = max(ans, i - first[s - k])
        if s not in first: first[s] = i
    return ans`,
  jsCode: `function maxSubArrayLen(nums, k) {
  const first = new Map([[0, -1]]);
  let sum = 0, ans = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    if (first.has(sum - k)) ans = Math.max(ans, i - first.get(sum - k));
    if (!first.has(sum)) first.set(sum, i);
  }
  return ans;
}`,

  javaExplanation: [
    { line: 'first.put(0, -1);', note: 'Empty prefix at index -1 — required to measure subarrays starting at index 0.' },
    { line: 'if (!first.containsKey(sum)) first.put(sum, i);', note: 'Keep the EARLIEST index for each prefix sum; overwriting would shrink the max length.' },
  ],
  jsExplanation: [
    { line: 'const first = new Map([[0, -1]]);', note: 'Empty prefix at index -1.' },
    { line: 'if (!first.has(sum)) first.set(sum, i);', note: 'Keep the EARLIEST index for each prefix sum.' },
  ],
  complexity: { time: 'O(N)', space: 'O(N)', aux: 'O(N)', explanation: 'One pass, O(1) map ops.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'All subarrays.' },
  commonMistakes: [
    { title: 'Overwriting first index', detail: 'Always keep the earliest index for a prefix sum.' },
    { title: 'Using frequency map', detail: 'For length, store first index, not count.' },
    { title: 'Using sliding window', detail: 'Negatives break the monotonic-window assumption.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Maximum Size Subarray Sum Equals k', url: 'https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/' },
    { level: 'Medium', title: 'Longest Subarray with Sum K (TUF)', url: 'https://takeuforward.org/arrays/longest-subarray-with-sum-k-postives-and-negatives' },
  ],
  quickRevision: ['Seed {0:-1}', 'Store first index only', 'Answer = i − first[sum−k]'],
};

// ============================================================
// 10. COUNT SUBARRAYS WITH XOR K — TUF / LC
// ============================================================
export const countSubarrayXorK = {
  id: 'count-subarray-xor-k', patternId: 'prefix-sum',
  title: 'Count Subarrays with XOR K', subtitle: 'The XOR Frequency Ledger',
  type: 'count-subarray-xor-k', difficulty: 'Medium',

  coreConcept: {
    what: 'If prefixXor[j] ^ prefixXor[i] = k, then prefixXor[i] = prefixXor[j] ^ k. Store frequencies of prefix XOR values.',
    why: 'XOR is its own inverse: a ^ a = 0. The same prefix-difference identity as sum works for XOR.',
    when: 'Count subarrays whose XOR equals K, or longest substring with even vowel counts.',
    scaleInsight:
      'One pass, one map lookup and one insert per element. The map stores frequencies, not just existence. O(N) regardless of N.',
    properties: ['Seed {0:1}', 'Read before insert', 'XOR is self-inverse'],
  },
  intuition: {
    triggerSignals: ['"Count subarrays with XOR K"', '"Even counts" bitmask', 'XOR of subarray', 'Parity of characters in substrings'],
    mentalModel: 'Rewrite prefix[j] ^ prefix[i] = K as prefix[i] = prefix[j] ^ K. For each j, count how many earlier prefixes equal prefix[j] ^ K.',
    constraintMapping: 'Brute force O(N²) fails at N=10^5. Prefix XOR + frequency map gives O(N).',
    invariant: 'freq[p] = count of prefixes with XOR p, seen strictly before the current index.',
  },
  patternRecognition: {
    clues: ['"Count subarrays with XOR K"', '"Even counts" bitmask', 'XOR of subarray'],
    inputs: ['Array', 'k'], constraints: ['O(N)'],
  },
  steps: [
    { id: 0, title: 'Init: seed empty XOR',
      explanation: 'arr = [4,2,2,6,4], k = 6. freq = {0:1}, xr = 0, count = 0. The seed represents the empty prefix (XOR 0, before index 0).',
      state: { array: [4,2,2,6,4], k: 6, xr: 0, freq: {0:1}, count: 0, action: 'Seed {0:1}.' } },
    { id: 1, title: 'i=0: xr=4, need 4^6=2, miss',
      explanation: 'xr = 4. Need 4 ^ 6 = 2, not in freq. Insert freq[4] = 1. freq = {0:1, 4:1}.',
      state: { array: [4,2,2,6,4], k: 6, xr: 4, freq: {0:1,4:1}, count: 0, action: 'miss, insert 4.' } },
    { id: 2, title: 'i=1: xr=6, need 6^6=0, hit=1',
      explanation: 'xr = 4 ^ 2 = 6. Need 6 ^ 6 = 0, freq[0] = 1 → count = 1. Subarray [0..1] = 4^2 = 6. Insert freq[6] = 1.',
      state: { array: [4,2,2,6,4], k: 6, xr: 6, freq: {0:1,4:1,6:1}, count: 1, action: 'hit=1, count=1.' } },
    { id: 3, title: 'i=2: xr=4, need 2, miss',
      explanation: 'xr = 6 ^ 2 = 4. Need 4 ^ 6 = 2, not in freq. Insert freq[4] = 2.',
      state: { array: [4,2,2,6,4], k: 6, xr: 4, freq: {0:1,4:2,6:1}, count: 1, action: 'miss, freq[4]=2.' } },
    { id: 4, title: 'i=3: xr=2, need 4, hit=2',
      explanation: 'xr = 4 ^ 6 = 2. Need 2 ^ 6 = 4, freq[4] = 2 → count = 1 + 2 = 3. Two earlier prefixes had XOR 4 (at i=0 and i=2). Insert freq[2] = 1.',
      state: { array: [4,2,2,6,4], k: 6, xr: 2, freq: {0:1,4:2,6:1,2:1}, count: 3, action: 'hit=2, count=3.' } },
    { id: 5, title: 'i=4: xr=6, need 0, hit=1 (done)',
      explanation: 'xr = 2 ^ 4 = 6. Need 6 ^ 6 = 0, freq[0] = 1 → count = 3 + 1 = 4. Insert freq[6] = 2. Final count = 4.',
      state: { array: [4,2,2,6,4], k: 6, xr: 6, freq: {0:1,4:2,6:2,2:1}, count: 4, found: true, action: 'hit=1, count=4.' } },
  ],

  scaleDemo: {
    input: 'arr = [4,2,2,6,4], k = 6 (N=5)',
    note: 'One pass, one map lookup and one insert per element. O(N), body N-independent.',
    trace: [
      { i: 0, x: 4, xr: 4, need: 2, hit: 0, count: 0, note: 'freq={0:1,4:1}' },
      { i: 1, x: 2, xr: 6, need: 0, hit: 1, count: 1, note: 'subarray [4,2] at 0..1' },
      { i: 2, x: 2, xr: 4, need: 2, hit: 0, count: 1, note: 'freq[4]=2' },
      { i: 3, x: 6, xr: 2, need: 4, hit: 2, count: 3, note: 'subarrays [1..3] and [3..3]' },
      { i: 4, x: 4, xr: 6, need: 0, hit: 1, count: 4, note: 'subarray [0..4] = 6' },
    ],
    result: '4 subarrays with XOR 6. One pass, O(N).',
  },

  pseudocode: `freq = {0: 1}; xr = 0; count = 0
for x in arr:
    xr ^= x
    count += freq.get(xr ^ k, 0)
    freq[xr] = freq.get(xr, 0) + 1
return count`,

  javaCode: `public int subarrayXor(int[] arr, int k) {
    Map<Integer,Integer> freq = new HashMap<>();
    freq.put(0, 1);
    int xr = 0, count = 0;
    for (int x : arr) {
        xr ^= x;
        count += freq.getOrDefault(xr ^ k, 0);
        freq.merge(xr, 1, Integer::sum);
    }
    return count;
}`,
  cppCode: `int subarrayXor(vector<int>& arr, int k) {
    unordered_map<int,int> freq{{0,1}};
    int xr = 0, count = 0;
    for (int x : arr) {
        xr ^= x;
        count += freq[xr ^ k];
        freq[xr]++;
    }
    return count;
}`,
  pythonCode: `def subarrayXor(arr, k):
    freq = {0: 1}; xr = count = 0
    for x in arr:
        xr ^= x
        count += freq.get(xr ^ k, 0)
        freq[xr] = freq.get(xr, 0) + 1
    return count`,
  jsCode: `function countSubarrayXorK(arr, k) {
  const freq = new Map([[0, 1]]);
  let xr = 0, count = 0;
  for (const x of arr) {
    xr ^= x;
    count += freq.get(xr ^ k) || 0;
    freq.set(xr, (freq.get(xr) || 0) + 1);
  }
  return count;
}`,

  javaExplanation: [
    { line: 'count += freq.getOrDefault(xr ^ k, 0);', note: 'Need the previous prefix with XOR = xr ^ k.' },
    { line: 'freq.merge(xr, 1, Integer::sum);', note: 'Insert AFTER reading, so a prefix never matches itself.' },
  ],
  jsExplanation: [
    { line: 'count += freq.get(xr ^ k) || 0;', note: 'Need the previous prefix with XOR = xr ^ k.' },
    { line: 'freq.set(xr, (freq.get(xr) || 0) + 1);', note: 'Insert AFTER reading.' },
  ],
  complexity: { time: 'O(N)', space: 'O(N)', aux: 'O(N)', explanation: 'One pass, O(1) map ops.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'All subarrays.' },
  commonMistakes: [
    { title: 'Using prefix sum instead of prefix XOR', detail: 'XOR uses ^, not +.' },
    { title: 'Read after insert', detail: 'Read freq[xr ^ k] BEFORE inserting current xr.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Count Subarrays with Given XOR K (TUF)', url: 'https://takeuforward.org/data-structure/count-subarrays-with-given-xor-k/' },
    { level: 'Medium', title: 'Subarray XOR Equals K', url: 'https://leetcode.com/problems/subarray-xor-equals-k/' },
    { level: 'Medium', title: 'Count Number of Nice Subarrays', url: 'https://leetcode.com/problems/count-number-of-nice-subarrays/' },
  ],
  quickRevision: ['xr ^ k is the needed previous prefix', 'Seed {0:1}', 'Frequency map, read-before-insert'],
};

// ============================================================
// 11. SHORTEST SUBARRAY SUM AT LEAST K — LC 862
// ============================================================
export const shortestSubarrayAtLeastK = {
  id: 'shortest-subarray-at-least-k', patternId: 'prefix-sum',
  title: 'Shortest Subarray with Sum ≥ K', subtitle: 'Monotonic Prefix Queue',
  type: 'shortest-subarray-at-least-k', difficulty: 'Hard',

  coreConcept: {
    what: 'Build prefix sums. Maintain a deque of indices with increasing prefix sums. For each right index i, pop from the front while pre[i] − pre[dq[head]] ≥ k, recording the shortest length. Then pop from the back while pre[i] is smaller than the back.',
    why: 'A hash map cannot easily enforce “at least K” with negatives. A monotonic deque keeps candidate left boundaries in increasing prefix order.',
    when: 'Shortest subarray with sum at least K; negatives allowed; N up to 10^5.',
    scaleInsight: 'Each index enters and leaves the deque at most once → O(N) total, despite two while loops. Same loop body for N=3 or N=10^5.',
    properties: ['Prefix sums', 'Monotonic deque', 'O(N)'],
  },
  intuition: {
    triggerSignals: ['"Shortest subarray with sum at least K"', 'Negatives present', 'Inequality constraint on the sum', 'N up to 10^5'],
    mentalModel: 'Prefix sums turn the subarray sum into a difference. Maintain a deque of candidate left boundaries in increasing prefix order. Pop from the front when a valid subarray is found (shorter candidates later are better); pop from the back when a new prefix is smaller (dominates older candidates).',
    constraintMapping: 'Hash map handles equality, not inequality. Sliding window breaks with negatives. Monotonic deque gives O(N) with two pointers into the prefix array.',
    invariant: 'dq contains candidate indices with strictly increasing pre[] values, and all active indices are ≤ current i.',
  },
  patternRecognition: {
    clues: ['"Shortest subarray with sum at least K"', 'Negatives present', 'Inequality (≥ K)'],
    inputs: ['Array', 'k'], constraints: ['O(N)'],
  },
  steps: [
    { id: 0, title: 'Build prefix sums',
      explanation: 'nums = [2,-1,2], k = 3. pre = [0, 2, 1, 3]. pre[0] is the empty prefix; pre[i+1] = sum of nums[0..i].',
      state: { array: [2,-1,2], k: 3, prefix: [0,2,1,3], action: 'Build prefix sums.' } },
    { id: 1, title: 'i=0: pre=0, push 0',
      explanation: 'dq empty, push 0. dq = [0], head = 0. Active: [0]. ans = Infinity.',
      state: { array: [2,-1,2], k: 3, prefix: [0,2,1,3], dq: [0], head: 0, ans: Infinity, action: 'push 0.' } },
    { id: 2, title: 'i=1: pre=2, no valid, push 1',
      explanation: 'pre[1] − pre[0] = 2 < 3 → no front pop. pre[1] = 2 > pre[0] = 0 → no back pop (deque stays increasing). Push 1. dq = [0,1].',
      state: { array: [2,-1,2], k: 3, prefix: [0,2,1,3], dq: [0,1], head: 0, ans: Infinity, action: 'push 1.' } },
    { id: 3, title: 'i=2: pre=1, pop back 1, push 2',
      explanation: 'pre[2] − pre[0] = 1 < 3 → no front pop. pre[2] = 1 < pre[1] = 2 → pop back (index 1 is dominated by index 2: any future subarray starting at 2 will be shorter and at least as large). dq = [0]. Push 2. dq = [0,2].',
      state: { array: [2,-1,2], k: 3, prefix: [0,2,1,3], dq: [0,2], head: 0, ans: Infinity, action: 'pop 1, push 2.' } },
    { id: 4, title: 'i=3: pre=3, valid → ans=3',
      explanation: 'pre[3] − pre[0] = 3 ≥ 3 → valid subarray [0..2] with length 3 − 0 = 3. ans = 3. Pop front: head = 1. Now pre[3] − pre[2] = 3 − 1 = 2 < 3 → stop front pops. pre[3] = 3 > pre[2] = 1 → no back pop. Push 3. Final ans = 3.',
      state: { array: [2,-1,2], k: 3, prefix: [0,2,1,3], dq: [0,2,3], head: 1, ans: 3, found: true, action: 'ans = 3. Pop front.' } },
  ],

  scaleDemo: {
    input: 'nums = [2,-1,2], k = 3 → answer 3 (subarray [2,-1,2] sums to 3)',
    note: 'Prefix + monotonic deque. Each index enters and leaves at most once → O(N).',
    trace: [
      { i: 0, pre: 0, dq: [0], ans: 'inf', note: 'push 0' },
      { i: 1, pre: 2, dq: [0,1], ans: 'inf', note: '2-0=2 < 3; push 1' },
      { i: 2, pre: 1, dq: [0,2], ans: 'inf', note: 'pop back (1 < 2); push 2' },
      { i: 3, pre: 3, dq: [2,3], head: 1, ans: 3, note: '3-0=3 >= 3 → len 3; pop front; 3-1=2 < 3' },
    ],
    result: 'Shortest length 3. O(N) via monotonic deque.',
  },

  pseudocode: `pre = [0]*(n+1)
for i in 0..n-1: pre[i+1] = pre[i] + nums[i]

dq = []; head = 0; ans = inf
for i in 0..n:
    while head < dq.length and pre[i] - pre[dq[head]] >= k:
        ans = min(ans, i - dq[head])
        head++
    while head < dq.length and pre[i] <= pre[dq[back]]:
        pop_back()
    push_back(i)
return ans == inf ? -1 : ans`,

  javaCode: `public int shortestSubarray(int[] nums, int k) {
    int n = nums.length;
    long[] pre = new long[n + 1];
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    Deque<Integer> dq = new ArrayDeque<>();
    int ans = Integer.MAX_VALUE;
    for (int i = 0; i <= n; i++) {
        while (!dq.isEmpty() && pre[i] - pre[dq.peekFirst()] >= k) {
            ans = Math.min(ans, i - dq.pollFirst());
        }
        while (!dq.isEmpty() && pre[i] <= pre[dq.peekLast()]) {
            dq.pollLast();
        }
        dq.offerLast(i);
    }
    return ans == Integer.MAX_VALUE ? -1 : ans;
}`,
  cppCode: `int shortestSubarray(vector<int>& nums, int k) {
    int n = nums.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    deque<int> dq;
    int ans = INT_MAX;
    for (int i = 0; i <= n; i++) {
        while (!dq.empty() && pre[i] - pre[dq.front()] >= k) {
            ans = min(ans, i - dq.front());
            dq.pop_front();
        }
        while (!dq.empty() && pre[i] <= pre[dq.back()]) dq.pop_back();
        dq.push_back(i);
    }
    return ans == INT_MAX ? -1 : ans;
}`,
  pythonCode: `from collections import deque
def shortestSubarray(nums, k):
    n = len(nums)
    pre = [0] * (n + 1)
    for i in range(n): pre[i + 1] = pre[i] + nums[i]
    dq = deque(); ans = float('inf')
    for i in range(n + 1):
        while dq and pre[i] - pre[dq[0]] >= k:
            ans = min(ans, i - dq.popleft())
        while dq and pre[i] <= pre[dq[-1]]:
            dq.pop()
        dq.append(i)
    return -1 if ans == float('inf') else ans`,
  jsCode: `function shortestSubarray(nums, k) {
  const n = nums.length;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];

  const dq = [];
  let head = 0;
  let ans = Infinity;

  for (let i = 0; i <= n; i++) {
    while (head < dq.length && pre[i] - pre[dq[head]] >= k) {
      ans = Math.min(ans, i - dq[head]);
      head++;
    }
    while (head < dq.length && pre[i] <= pre[dq[dq.length - 1]]) {
      dq.pop();
    }
    dq.push(i);
  }

  return ans === Infinity ? -1 : ans;
}`,

  javaExplanation: [
    { line: 'while (!dq.isEmpty() && pre[i] - pre[dq.peekFirst()] >= k)', note: 'Front pop: found a valid subarray; shrink from the left to minimize length.' },
    { line: 'while (!dq.isEmpty() && pre[i] <= pre[dq.peekLast()]) dq.pollLast();', note: 'Back pop: current prefix dominates older larger prefixes — any future subarray starting here is shorter and at least as large.' },
  ],
  jsExplanation: [
    { line: 'while (head < dq.length && pre[i] - pre[dq[head]] >= k)', note: 'Front pop: valid subarray found; shrink from the left.' },
    { line: 'while (head < dq.length && pre[i] <= pre[dq[dq.length - 1]]) dq.pop();', note: 'Back pop: dominated candidate removed.' },
    { line: 'const dq = []; let head = 0;', note: 'Array + head index acts as a deque: push/pop are O(1), and we never shift. Stale front elements stay in memory but are bounded by n.' },
  ],
  complexity: { time: 'O(N)', space: 'O(N)', aux: 'O(N)', explanation: 'Each index enters and leaves the deque at most once.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'All subarrays.' },
  commonMistakes: [
    { title: 'Using a hash map for “at least K”', detail: 'The condition is inequality, not equality; monotonic deque is needed.' },
    { title: 'Forgetting negatives', detail: 'Prefix sums can decrease; the deque handles that.' },
    { title: 'JS: using shift() on an array as a deque', detail: 'shift() is O(n). Use a head index instead.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Shortest Subarray with Sum at Least K', url: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/' },
    { level: 'Hard', title: 'Max Value of Equation', url: 'https://leetcode.com/problems/max-value-of-equation/' },
  ],
  quickRevision: ['prefix + monotonic deque', 'Pop front while ≥ k', 'Pop back while ≤ current prefix'],
};

// ============================================================
// EXPORTS
// ============================================================
export const prefixSumSubPatterns = [
  basicPrefixSum,
  hashMapPrefixSum,
  differenceArray,
  prefixSumModulo,
  prefixXor,
  prefixProductSuffix,
  pivotIndex,
  twoDPrefixSum,
  longestSubarraySumK,
  countSubarrayXorK,
  shortestSubarrayAtLeastK,
];

// ============================================================
// INTUITION FRAMEWORK — overview-level four-step guide
// ============================================================
export const prefixSumIntuitionFramework = {
  step1_Trigger:
    'Look for: range sum/XOR queries, subarray sum = K (negatives allowed), divisible by K, "equal 0s and 1s", "product except self", submatrix sum, "add X to [L,R]", shortest subarray with sum ≥ K.',
  step2_MentalModel:
    'pre[j] − pre[i] = target ⇒ pre[i] = pre[j] − target. For counting, store prefix frequencies. For length, store earliest indices. For XOR, use ^ instead of −. For inequality (≥ K), use a monotonic deque.',
  step3_ConstraintMapping:
    'N large + many queries ⇒ O(N) build + O(1) query. Negatives ⇒ prefix + hash map, NOT sliding window. Divisible by K ⇒ equal remainders. 2D ⇒ inclusion-exclusion with four lookups. Range updates ⇒ difference array. Shortest ≥ K ⇒ prefix + monotonic deque.',
  step4_Invariant:
    'Seed map with {0:1} (or {0:-1} for first-index variants). Read BEFORE insert. Normalize negative modulo. Keep first index only when length matters. For 2D, use leading zero row/column.',
};

// ============================================================
// PROBLEM BANK — aligned with Striver A2Z, NeetCode 150, LeetCode pattern sheet
// ============================================================
export const prefixSumProblemBank = [
  {
    archetype: 'Basic range sum / pivot / running total',
    difficulty: 'Easy',
    source: 'Striver A2Z Arrays + NeetCode 150 Arrays & Hashing',
    problems: [
      { lc: 303, title: 'Range Sum Query - Immutable', url: 'https://leetcode.com/problems/range-sum-query-immutable/' },
      { lc: 724, title: 'Find Pivot Index', url: 'https://leetcode.com/problems/find-pivot-index/' },
      { lc: 1480, title: 'Running Sum of 1d Array', url: 'https://leetcode.com/problems/running-sum-of-1d-array/' },
      { lc: 1732, title: 'Find the Highest Altitude', url: 'https://leetcode.com/problems/find-the-highest-altitude/' },
      { lc: 1991, title: 'Find the Middle Index in Array', url: 'https://leetcode.com/problems/find-the-middle-index-in-array/' },
      { lc: 2485, title: 'Find the Pivot Integer', url: 'https://leetcode.com/problems/find-the-pivot-integer/' },
    ],
  },
  {
    archetype: 'Subarray sum equals K — count',
    difficulty: 'Medium',
    source: 'Striver A2Z + NeetCode prefix path + LeetCode pattern sheet',
    problems: [
      { lc: 560, title: 'Subarray Sum Equals K', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
      { lc: 930, title: 'Binary Subarrays With Sum', url: 'https://leetcode.com/problems/binary-subarrays-with-sum/' },
      { lc: 1248, title: 'Count Number of Nice Subarrays', url: 'https://leetcode.com/problems/count-number-of-nice-subarrays/' },
      { lc: 1124, title: 'Longest Well-Performing Interval', url: 'https://leetcode.com/problems/longest-well-performing-interval/' },
    ],
  },
  {
    archetype: 'Longest subarray with sum K (positives & negatives)',
    difficulty: 'Medium',
    source: 'Striver A2Z “Longest Subarray with Sum K [positives and negatives]”',
    problems: [
      { lc: 325, title: 'Maximum Size Subarray Sum Equals k', url: 'https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/' },
      { tuf: true, title: 'Longest Subarray with Sum K (TUF article)', url: 'https://takeuforward.org/arrays/longest-subarray-with-sum-k-postives-and-negatives' },
    ],
  },
  {
    archetype: 'Subarray sum divisible by K',
    difficulty: 'Medium',
    source: 'NeetCode prefix path + LeetCode pattern sheet',
    problems: [
      { lc: 974, title: 'Subarray Sums Divisible by K', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
      { lc: 523, title: 'Continuous Subarray Sum', url: 'https://leetcode.com/problems/continuous-subarray-sum/' },
      { lc: 1590, title: 'Make Sum Divisible by P', url: 'https://leetcode.com/problems/make-sum-divisible-by-p/' },
    ],
  },
  {
    archetype: 'Prefix XOR / count subarrays with XOR K',
    difficulty: 'Medium',
    source: 'Striver SDE “Count Subarrays with XOR K” + LeetCode prefix XOR set',
    problems: [
      { lc: 1310, title: 'XOR Queries of a Subarray', url: 'https://leetcode.com/problems/xor-queries-of-a-subarray/' },
      { lc: 1371, title: 'Find the Longest Substring Containing Vowels in Even Counts', url: 'https://leetcode.com/problems/find-the-longest-substring-containing-vowels-in-even-counts/' },
      { lc: 1542, title: 'Find Longest Awesome Substring', url: 'https://leetcode.com/problems/find-longest-awesome-substring/' },
      { tuf: true, title: 'Count Subarrays with XOR K (TUF article)', url: 'https://takeuforward.org/data-structure/count-subarrays-with-given-xor-k/' },
    ],
  },
  {
    archetype: 'Zero-sum / equal 0s and 1s / contiguous array',
    difficulty: 'Medium',
    source: 'Striver A2Z “Largest subarray with 0 sum” + LeetCode 525',
    problems: [
      { lc: 525, title: 'Contiguous Array', url: 'https://leetcode.com/problems/contiguous-array/' },
      { lc: 1124, title: 'Longest Well-Performing Interval', url: 'https://leetcode.com/problems/longest-well-performing-interval/' },
    ],
  },
  {
    archetype: '2D prefix sum / submatrix sum',
    difficulty: 'Medium–Hard',
    source: 'NeetCode 2D range query + Striver arrays',
    problems: [
      { lc: 304, title: 'Range Sum Query 2D - Immutable', url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/' },
      { lc: 1074, title: 'Number of Submatrices That Sum to Target', url: 'https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/' },
      { lc: 1314, title: 'Matrix Block Sum', url: 'https://leetcode.com/problems/matrix-block-sum/' },
      { lc: 1504, title: 'Count Submatrices With All Ones', url: 'https://leetcode.com/problems/count-submatrices-with-all-ones/' },
    ],
  },
  {
    archetype: 'Difference array / range updates',
    difficulty: 'Medium',
    source: 'LeetCode difference-array set',
    problems: [
      { lc: 370, title: 'Range Addition', url: 'https://leetcode.com/problems/range-addition/' },
      { lc: 1094, title: 'Car Pooling', url: 'https://leetcode.com/problems/car-pooling/' },
      { lc: 1109, title: 'Corporate Flight Bookings', url: 'https://leetcode.com/problems/corporate-flight-bookings/' },
      { lc: 1893, title: 'Check if All the Integers in a Range Are Covered', url: 'https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/' },
      { lc: 1943, title: 'Describe the Painting', url: 'https://leetcode.com/problems/describe-the-painting/' },
      { lc: 2381, title: 'Shifting Letters II', url: 'https://leetcode.com/problems/shifting-letters-ii/' },
    ],
  },
  {
    archetype: 'Prefix product / suffix product',
    difficulty: 'Medium',
    source: 'NeetCode 150 Arrays & Hashing (LC 238)',
    problems: [
      { lc: 238, title: 'Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
      { lc: 152, title: 'Maximum Product Subarray', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
    ],
  },
  {
    archetype: 'Shortest subarray with sum at least K (monotonic deque)',
    difficulty: 'Hard',
    source: 'NeetCode advanced prefix + deque',
    problems: [
      { lc: 862, title: 'Shortest Subarray with Sum at Least K', url: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/' },
      { lc: 1499, title: 'Max Value of Equation', url: 'https://leetcode.com/problems/max-value-of-equation/' },
    ],
  },
];

// ============================================================
// OVERVIEW
// ============================================================
export const prefixSumOverview = {
  id: 'prefix-sum',
  title: 'Prefix Sum',
  subtitle: 'Precompute once, answer range queries in O(1) — and find subarrays with sum properties in O(N)',
  introduction:
    'Prefix Sum precomputes a running total so any range becomes the difference of two entries. Paired with a hash map, it counts subarrays summing to k in one pass — including negatives, where sliding window breaks. The same identity extends to XOR, product, modulo, 2D matrices, difference arrays, and monotonic-deque variants for inequality constraints. The core invariant — pre[i] = aggregate of first i elements — is input-size-independent: the same query body handles N=6 and N=10^6.',

  coreConcept: {
    what: 'P[i] = running total of first i elements. Range sum = P[R+1] − P[L].',
    why: 'Turns O(N) per query into O(1). With a hash map, turns O(N²) subarray search into O(N). For inequality constraints, a monotonic deque turns O(N²) into O(N).',
    when: 'Range sum queries, subarray sum = k, divisible by k, XOR queries, 2D submatrix sums, range updates, longest subarray sum K, shortest subarray ≥ K.',
    scaleInsight:
      'Prefix sum is the canonical example of an invariant that scales without changing: build is O(N) once, then each query (whether basic range sum, XOR, or 2D submatrix) costs a constant number of array lookups — 2 for 1D, 4 for 2D. The per-operation cost does not depend on N, the range width, or the grid dimensions. That is why 10^5 queries on N=10^6 cost ~10^6 build + 4×10^5 lookups, not 10^11.',
  },

  intuitionFramework: prefixSumIntuitionFramework,
  problemBank: prefixSumProblemBank,

  whenToUse: [
    'Multiple range-sum queries on a static array.',
    'Subarray sum equals K (negatives allowed).',
    'Subarray sum divisible by K.',
    'Range XOR queries or count subarrays with XOR K.',
    'Product except self.',
    'Submatrix sum queries.',
    'Range updates (difference array).',
    'Longest subarray with sum K (negatives allowed).',
    'Shortest subarray with sum ≥ K (monotonic deque).',
    'Equal 0s and 1s (transform 0 → −1).',
  ],

  recognitionClues: [
    '"Sum from L to R"',
    '"Subarray sum equals K"',
    '"Longest subarray with sum K"',
    '"Divisible by K"',
    '"XOR of subarray"',
    '"Count subarrays with XOR K"',
    '"Product except self"',
    '"Sum of submatrix"',
    '"Add X to [L,R]"',
    '"Equal 0s and 1s"',
    '"Shortest subarray with sum at least K"',
  ],

  importantProperties: [
    'Use n+1 with leading zero — eliminates L=0 branch.',
    'Seed map with {0:1} — accounts for subarrays starting at index 0.',
    'Seed first-index maps with {0:-1} — accounts for subarrays starting at index 0.',
    'Read map BEFORE inserting current prefix — avoids self-match when k=0.',
    'Modulo: equal remainders ⇒ divisible subarray.',
    'XOR: a^a=0, so the same difference identity works.',
    '2D: inclusion-exclusion with four lookups.',
    'Inequality (≥ K) with negatives: monotonic deque, not hash map.',
    'Query body is size-independent: 2 lookups (1D), 4 lookups (2D).',
  ],

  comparison: [
    { aspect: 'Basic', when: 'Range sum queries', time: 'O(1)/query', space: 'O(N)', queryCost: '2 lookups' },
    { aspect: 'Hash Map', when: 'Subarray sum = K', time: 'O(N)', space: 'O(N)', queryCost: '1 lookup + 1 insert / element' },
    { aspect: 'Longest Sum K', when: 'Longest subarray sum K', time: 'O(N)', space: 'O(N)', queryCost: '1 lookup + 1 insert / element' },
    { aspect: 'Difference Array', when: 'Range updates', time: 'O(1)/update', space: 'O(N)', queryCost: '2 writes / update' },
    { aspect: 'Modulo', when: 'Divisible by K', time: 'O(N)', space: 'O(k)', queryCost: '1 lookup + 1 insert / element' },
    { aspect: 'XOR', when: 'Range XOR / count XOR K', time: 'O(N+Q)', space: 'O(N)', queryCost: '2 lookups + 1 XOR / query' },
    { aspect: 'Product', when: 'Except self', time: 'O(N)', space: 'O(1)', queryCost: '2 passes, N-independent body' },
    { aspect: 'Pivot Index', when: 'Left = right', time: 'O(N)', space: 'O(1)', queryCost: '1 comparison / element' },
    { aspect: '2D Prefix', when: 'Submatrix sum', time: 'O(1)/query', space: 'O(m×n)', queryCost: '4 lookups' },
    { aspect: 'Shortest ≥ K', when: 'Shortest subarray ≥ K', time: 'O(N)', space: 'O(N)', queryCost: 'monotonic deque, amortized O(1) / element' },
  ],

  commonMistakes: [
    { title: 'Size-n prefix array', detail: 'Every L=0 query needs a branch — where bugs live. Use n+1 with leading zero.' },
    { title: 'Missing {0:1} seed', detail: 'Subarrays starting at index 0 are never counted.' },
    { title: 'Missing {0:-1} seed (first-index variants)', detail: 'Longest subarray starting at index 0 becomes impossible to measure.' },
    { title: 'Insert before read', detail: 'Breaks k=0 (counts empty subarray).' },
    { title: 'Sliding window with negatives', detail: 'Produces wrong answers silently. Prefix + hash map is sign-agnostic.' },
    { title: 'Hash map for inequality ≥ K', detail: 'A hash map cannot enforce inequality; use a monotonic deque.' },
    { title: 'Negative modulo', detail: 'Java/C++/JS return negative remainders — normalize with ((s%k)+k)%k.' },
    { title: '2D inclusion-exclusion signs', detail: 'Add bottom-right, subtract top and left strips, add back overlap.' },
    { title: 'JS: {} vs Map', detail: 'Object keys stringify; use `new Map()` for numeric prefix sums and negative remainders.' },
    { title: 'JS: nested array initialization', detail: '`Array(m+1).fill(Array(n+1).fill(0))` shares the same inner array. Use `Array.from(...)`.' },
    { title: 'JS: shift() as a deque', detail: 'shift() is O(n). Use a head index for O(1) amortized front operations.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Range Sum Query - Immutable', url: 'https://leetcode.com/problems/range-sum-query-immutable/' },
    { level: 'Easy', title: 'Find Pivot Index', url: 'https://leetcode.com/problems/find-pivot-index/' },
    { level: 'Medium', title: 'Subarray Sum Equals K', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
    { level: 'Medium', title: 'Contiguous Array', url: 'https://leetcode.com/problems/contiguous-array/' },
    { level: 'Medium', title: 'Subarray Sums Divisible by K', url: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/' },
    { level: 'Medium', title: 'Continuous Subarray Sum', url: 'https://leetcode.com/problems/continuous-subarray-sum/' },
    { level: 'Medium', title: 'Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
    { level: 'Medium', title: 'XOR Queries of a Subarray', url: 'https://leetcode.com/problems/xor-queries-of-a-subarray/' },
    { level: 'Medium', title: 'Maximum Size Subarray Sum Equals k', url: 'https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/' },
    { level: 'Medium', title: 'Range Sum Query 2D - Immutable', url: 'https://leetcode.com/problems/range-sum-query-2d-immutable/' },
    { level: 'Medium', title: 'Corporate Flight Bookings', url: 'https://leetcode.com/problems/corporate-flight-bookings/' },
    { level: 'Hard', title: 'Number of Submatrices That Sum to Target', url: 'https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/' },
    { level: 'Hard', title: 'Shortest Subarray with Sum at Least K', url: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/' },
  ],

  quickRevision: [
    'pre[i] = aggregate of first i elements; pre[0] = 0.',
    'sum(L,R) = pre[R+1] − pre[L].',
    'Hash map: seed {0:1}, read before insert.',
    'Longest sum K: seed {0:-1}, store first index only.',
    'Modulo: equal remainders ⇒ divisible; normalize negatives.',
    'XOR: a^a=0; prefix XOR + freq map for counting.',
    '2D: four lookups per query; build O(m×n) once.',
    'Inequality ≥ K with negatives: monotonic deque.',
    'Difference array: two writes per range update, O(N) reconstruct.',
    'JS: use Map not {}, use Array.from for nested arrays, use head index not shift().',
  ],
};