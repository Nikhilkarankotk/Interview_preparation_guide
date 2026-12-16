// ============================================================
// BINARY SEARCH — Complete Pattern Module
// ============================================================

// ============================================================
// SUB-PATTERN 1 — BASIC BINARY SEARCH
// LeetCode 704: Binary Search
// ============================================================
export const basicBinarySearch = {
  id: 'basic-binary-search',
  patternId: 'binary-search',
  title: 'Basic Binary Search',
  subtitle: 'The Dictionary Search',
  type: 'basic-binary-search',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Repeatedly divide the sorted search interval in half.',
    why: 'If the target is smaller than the middle element, it must be in the left half. If it\'s larger, it must be in the right half. This eliminates half the remaining elements in one step.',
    when: 'Searching for a specific value in a sorted array, or finding the exact insertion point.',
    scaleInsight:
      'Each probe halves the interval: right − left shrinks from N to N/2 to N/4 … so the number of probes is ⌈log₂ N⌉ + 1. For N=6 it takes ≤ 3 probes; for N=10^6 it takes ≤ 20. The loop body is identical — only the probe count changes.',
    properties: [
      'Requires sorted or monotonic input.',
      'Time complexity is O(log N).',
      'Mid calculation `left + (right - left) / 2` prevents integer overflow.',
      'Loop condition `left <= right` because the search space includes a single element.',
    ],
  },

  patternRecognition: {
    clues: [
      'The array is explicitly sorted.',
      'You need to find an exact element.',
      'The time complexity is required to be O(log N).',
    ],
    inputs: ['Sorted Array', 'Sorted Matrix'],
    constraints: ['O(1) extra space', 'O(log N) time'],
  },

  pseudocode: `function binarySearch(nums, target):
    left = 0
    right = length(nums) - 1

    while left <= right:
        mid = left + (right - left) / 2

        if nums[mid] == target:
            return mid
        else if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1`,

  steps: [
    {
      id: 0,
      title: 'LC 704 — Binary Search',
      explanation: 'Input: `nums = [-1, 0, 3, 5, 9, 12]`, `target = 9`. We want index 4.\n\nL = 0 and R = 5 mark where the target could be. Invariant: the target, if present, lies in [L, R]. Since the array is sorted, every probe eliminates half of what remains.',
      state: {
        array: [-1, 0, 3, 5, 9, 12], left: 0, right: 5, mid: null, target: 9,
        action: 'Search space [0, 5].',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Too Small',
      explanation: 'mid = 2. nums[2] = 3 < 9. Because the array is sorted, everything at index ≤ 2 is also < 9. The target cannot be in the left half — discard it. 6 elements become 3.',
      state: {
        array: [-1, 0, 3, 5, 9, 12], left: 0, right: 5, mid: 2, target: 9,
        action: 'nums[2]=3 < 9 → go right.',
      },
    },
    {
      id: 2,
      title: 'Move L Past mid',
      explanation: 'L = mid + 1 = 3. We skip index 2 because we already know it isn\'t the target. Search space is now [3, 5] — 3 elements become 2.',
      state: {
        array: [-1, 0, 3, 5, 9, 12], left: 3, right: 5, mid: null, target: 9,
        action: 'L = 3. Search space [3, 5].',
      },
    },
    {
      id: 3,
      title: 'Probe 2 — Exact Match',
      explanation: 'mid = 4. nums[4] = 9 == target. Return 4. Two probes total — linear search would have taken 5. Same loop works for N=10^6 with ≤ 20 probes.',
      state: {
        array: [-1, 0, 3, 5, 9, 12], left: 3, right: 5, mid: 4, target: 9, found: true,
        action: 'nums[4]=9 == target. Return 4.',
      },
    },
  ],

  scaleDemo: {
    input: 'nums = [1,3,5,7,9,11,13,15,17,19,21,23,25,27,29] (N=15), target = 27',
    note:
      'Same loop body, larger N. Each probe halves the interval: 15 → 7 → 3 → 1. log₂(15) ≈ 4, so ≤ 4 probes. Answer index = 13 (val 27).',
    trace: [
      { step: 0, left: 0, right: 14, mid: 7, val: 15, verdict: '15 < 27 → L = 8', span: 15 },
      { step: 1, left: 8, right: 14, mid: 11, val: 23, verdict: '23 < 27 → L = 12', span: 7 },
      { step: 2, left: 12, right: 14, mid: 13, val: 27, verdict: '27 == target → return 13', span: 3 },
    ],
    result: 'Index 13. Same code, larger N; probe count is ⌈log₂ N⌉.',
  },

  codeSnippets: {
    java: `public class Solution {
    public int search(int[] nums, int target) {
        int left = 0;
        int right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
}`,
    cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0;
        int right = nums.size() - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) {
                return mid;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
};`,
    python: `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1

        while left <= right:
            mid = left + (right - left) // 2

            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1

        return -1`,
  },

  javaExplanation: [
    { line: 'while (left <= right)', note: '<= is used because the search space includes a single element.' },
    { line: 'int mid = left + (right - left) / 2;', note: 'This prevents integer overflow compared to (left + right) / 2.' },
    { line: 'if (nums[mid] == target)', note: 'Found the target, return the index.' },
    { line: 'left = mid + 1;', note: 'Target is larger, discard the left half (including mid).' },
    { line: 'right = mid - 1;', note: 'Target is smaller, discard the right half (including mid).' },
  ],

  complexity: {
    time: 'O(log N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'The search space halves at each step. For N=1,000,000, it takes at most 20 steps. Invariant is N-independent — only the probe count grows.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'Linear search from left to right.',
  },

  commonMistakes: [
    { title: 'Infinite Loop', detail: 'If you use `left = mid` or `right = mid` instead of `mid + 1` / `mid - 1`, it can get stuck in an infinite loop.' },
    { title: 'Overflow', detail: 'Using `(left + right) / 2` can overflow if left + right exceeds Integer.MAX_VALUE.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
    { level: 'Easy', title: 'Search Insert Position', url: 'https://leetcode.com/problems/search-insert-position/' },
    { level: 'Easy', title: 'Sqrt(x)', url: 'https://leetcode.com/problems/sqrtx/' },
  ],

  quickRevision: [
    'L = 0, R = N-1.',
    'mid = L + (R - L) / 2.',
    'Loop while L <= R.',
    'Probes ≤ ⌈log₂ N⌉; body N-independent.',
  ],
};

// ============================================================
// SUB-PATTERN 2 — LOWER / UPPER BOUND
// LeetCode 34: Find First and Last Position of Element
// ============================================================
export const lowerUpperBound = {
  id: 'lower-upper-bound',
  patternId: 'binary-search',
  title: 'Lower / Upper Bound',
  subtitle: 'The Insertion Point',
  type: 'lower-upper-bound',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Instead of returning immediately when a target is found, continue searching to find the very first or very last occurrence.',
    why: 'When there are duplicates, a standard binary search returns an arbitrary copy. Lower Bound finds the first index where the value is >= target, and Upper Bound finds the first index where value > target.',
    when: 'Finding the first/last occurrence, or finding the exact insertion index for a value.',
    scaleInsight:
      'Same log-time halving as basic binary search, but R starts at N (a virtual slot past the end) and the loop runs while L < R (not ≤). The interval shrinks from N to N/2 … regardless of N — the loop body is identical for N=6 and N=10^6; only the probe count changes.',
    properties: [
      'Lower Bound: First index where `nums[i] >= target`.',
      'Upper Bound: First index where `nums[i] > target`.',
      'Uses a `while (left < right)` loop.',
      'Right starts at `nums.length` (not `N-1`) to allow a virtual slot past the end.',
    ],
  },

  patternRecognition: {
    clues: [
      'The array has duplicates.',
      '"Find the first and last position of a target".',
      '"Find the insertion point".',
    ],
    inputs: ['Sorted Array (may contain duplicates)'],
    constraints: ['O(log N) time'],
  },

  pseudocode: `// Lower Bound (first index where nums[i] >= target)
function lowerBound(nums, target):
    left = 0
    right = length(nums)        // not N-1

    while left < right:
        mid = left + (right - left) / 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid

    return left

// Upper Bound (first index where nums[i] > target)
function upperBound(nums, target):
    left = 0
    right = length(nums)

    while left < right:
        mid = left + (right - left) / 2
        if nums[mid] <= target:
            left = mid + 1
        else:
            right = mid

    return left`,

  steps: [
    {
      id: 0,
      title: 'LC 34 — Find First and Last Position',
      explanation: 'Input: `nums = [5, 7, 7, 8, 8, 10]`, `target = 8`. We want `[3, 4]` — the first and last 8.\n\nStandard binary search would return 3 or 4 arbitrarily. We need Lower Bound (first index where nums[i] ≥ 8). Note R = 6, not 5 — we allow a virtual slot past the end in case the target doesn\'t exist.',
      state: {
        array: [5, 7, 7, 8, 8, 10], left: 0, right: 6, mid: null, target: 8,
        action: 'Lower Bound setup: L=0, R=6.',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Match, But Keep Going',
      explanation: 'mid = 3. nums[3] = 8 — a match. But is it the FIRST 8? We don\'t know. Record ans = 3, then search left: R = mid = 3 (keep index 3 as a valid candidate).',
      state: {
        array: [5, 7, 7, 8, 8, 10], left: 0, right: 3, mid: 3, target: 8, ans: 3,
        action: 'nums[3]=8. ans=3. R=mid.',
      },
    },
    {
      id: 2,
      title: 'Probe 2 — Too Small',
      explanation: 'mid = 1. nums[1] = 7 < 8. Everything at index ≤ 1 is < 8. Discard them: L = 2.',
      state: {
        array: [5, 7, 7, 8, 8, 10], left: 2, right: 3, mid: 1, target: 8, ans: 3,
        action: 'nums[1]=7 < 8 → L=2.',
      },
    },
    {
      id: 3,
      title: 'Probe 3 — Too Small Again',
      explanation: 'mid = 2. nums[2] = 7 < 8. Move L = 3. Interval collapses to [3, 3].',
      state: {
        array: [5, 7, 7, 8, 8, 10], left: 3, right: 3, mid: 2, target: 8, ans: 3,
        action: 'nums[2]=7 < 8 → L=3.',
      },
    },
    {
      id: 4,
      title: 'First Occurrence = 3',
      explanation: 'L == R == 3. First 8 is at index 3. To get the last 8, run Upper Bound (flip `<` to `<=`) → converges to 5, so last = 4. Answer: `[3, 4]`. Same loop body for N=6 or N=10^6 — only probe count changes.',
      state: {
        array: [5, 7, 7, 8, 8, 10], left: 3, right: 3, mid: 3, target: 8, ans: 3, found: true,
        action: 'First = 3. Upper Bound gives last = 4. Return [3,4].',
      },
    },
  ],

  scaleDemo: {
    input: 'nums = [1,2,2,2,3,3,3,5,5,5,5,8,8,9,9] (N=15), target = 5, run Lower Bound',
    note:
      'R = 15 (N, not N−1). Loop while L < R. Interval halves 15 → 7 → 3 → 1 → 0. Only 4 probes to land on the first 5 (index 7). Same loop body for any N.',
    trace: [
      { step: 0, left: 0, right: 15, mid: 7, val: 5, verdict: '5 ≥ 5 → R = 7', span: 15 },
      { step: 1, left: 0, right: 7, mid: 3, val: 2, verdict: '2 < 5 → L = 4', span: 7 },
      { step: 2, left: 4, right: 7, mid: 5, val: 3, verdict: '3 < 5 → L = 6', span: 3 },
      { step: 3, left: 6, right: 7, mid: 6, val: 3, verdict: '3 < 5 → L = 7', span: 1 },
      { step: 4, left: 7, right: 7, verdict: 'L == R → answer 7 (first 5)', span: 0 },
    ],
    result: 'First 5 at index 7. Same loop, larger N; ⌈log₂ N⌉ probes.',
  },

  codeSnippets: {
    java: `public class Solution {
    // Lower Bound: first index where nums[i] >= target
    public int lowerBound(int[] nums, int target) {
        int left = 0;
        int right = nums.length; // Not N-1

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }

    // Upper Bound: first index where nums[i] > target
    public int upperBound(int[] nums, int target) {
        int left = 0;
        int right = nums.length;

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] <= target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left;
    }
}`,
    cpp: `class Solution {
public:
    int lowerBound(vector<int>& nums, int target) {
        int left = 0, right = nums.size();
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] < target) left = mid + 1;
            else right = mid;
        }
        return left;
    }

    int upperBound(vector<int>& nums, int target) {
        int left = 0, right = nums.size();
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] <= target) left = mid + 1;
            else right = mid;
        }
        return left;
    }
};`,
    python: `class Solution:
    def lowerBound(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] < target:
                left = mid + 1
            else:
                right = mid
        return left

    def upperBound(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = left + (right - left) // 2
            if nums[mid] <= target:
                left = mid + 1
            else:
                right = mid
        return left`,
  },

  javaExplanation: [
    { line: 'int right = nums.length;', note: 'The search space includes a hypothetical index N (if target is larger than all elements).' },
    { line: 'while (left < right)', note: 'Strictly less than. When they are equal, we found the boundary.' },
    { line: 'if (nums[mid] < target)', note: 'Mid is definitely too small. Search to the right.' },
    { line: 'else right = mid;', note: 'Mid is >= target. It could be the first occurrence, so keep it in the search space by setting R = mid.' },
  ],

  complexity: {
    time: 'O(log N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Standard binary search halving. Probes ≤ ⌈log₂ N⌉ regardless of N.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'Linear scan to find the first occurrence.',
  },

  commonMistakes: [
    { title: 'Using left <= right', detail: 'Lower bound uses a slightly different template: `left < right` and `right = mid`.' },
    { title: 'right = mid - 1', detail: 'If you do this, you might discard the exact answer when nums[mid] == target.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Find First and Last Position of Element in Sorted Array', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
    { level: 'Easy', title: 'Search Insert Position', url: 'https://leetcode.com/problems/search-insert-position/' },
  ],

  quickRevision: [
    'R = N (not N-1).',
    'while L < R.',
    'if nums[mid] < target -> L = mid + 1.',
    'else -> R = mid.',
    'Loop body N-independent; probes ≤ ⌈log₂ N⌉.',
  ],
};

// ============================================================
// SUB-PATTERN 3 — BINARY SEARCH ON ANSWER
// LeetCode 875: Koko Eating Bananas
// ============================================================
export const binarySearchOnAnswer = {
  id: 'binary-search-on-answer',
  patternId: 'binary-search',
  title: 'Binary Search on Answer',
  subtitle: 'The Optimizer',
  type: 'binary-search-on-answer',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Instead of searching through an array, we search through the possible range of answers.',
    why: 'If a problem asks for the "minimum capacity" or "maximum speed" to achieve a goal, and a larger capacity always helps, we can binary search the answer space.',
    when: 'Problems that ask for min/max of something where the condition is monotonic (e.g., if speed 5 works, speed 6 will definitely work).',
    scaleInsight:
      'The search space is the ANSWER range [1, maxPile], not array indices — so it is size M = maxPile, not N. Each probe costs O(N) to simulate, and there are ⌈log₂ M⌉ probes. Same code for M=11 and M=10^9; only the number of probes grows.',
    properties: [
      'The search space is not the array indices, but a range `[min_possible, max_possible]`.',
      'We write a `canAchieve(mid)` function that returns true/false.',
      'We binary search for the first `mid` that returns true.',
      'Monotonicity: the feasibility pattern looks like ❌ ❌ ❌ ✅ ✅ ✅.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find the minimum capacity / speed / time..."',
      '"Maximize the minimum..."',
      'The input array is not necessarily sorted, but the answer space is monotonic.',
    ],
    inputs: ['Array of numbers'],
    constraints: ['O(N log M) time, where M is the answer range'],
  },

  pseudocode: `function binarySearchOnAnswer():
    low = minimumPossibleAnswer
    high = maximumPossibleAnswer

    while low < high:
        mid = low + (high - low) / 2

        if isPossible(mid):
            high = mid          // try a smaller answer
        else:
            low = mid + 1       // need a larger answer

    return low                  // smallest feasible answer`,

  steps: [
    {
      id: 0,
      title: 'LC 875 — What Are We Looking For?',
      explanation: 'Input: `piles = [3, 6, 7, 11]`, `h = 8`.\n\n🎯 Goal: Find the SMALLEST eating speed K so Koko finishes all 4 piles within 8 hours.\n\nWhy "smallest"? Any speed big enough works — we want the minimum that still meets the deadline.\n\n🔍 Search space: K can range from 1 (slowest) to 11 (largest pile). Going faster than 11 is pointless — Koko can\'t finish an 11-banana pile in less than 1 hour no matter what. So we binary search K in [1, 11].',
      state: {
        array: [3, 6, 7, 11], left: 1, right: 11, mid: null, hours: 8,
        action: 'Goal: smallest K where total hours ≤ 8. Search K in [1, 11].',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Check K = 6',
      explanation: '🔍 Guess K = 6. Compute total hours.\n\n🍌 Hours = ceil(3/6) + ceil(6/6) + ceil(7/6) + ceil(11/6) = 1 + 1 + 2 + 2 = 6 hours.\n\n✅ Verdict: 6 ≤ 8 → K = 6 WORKS.\n\n➡️ Next move: Since it works, maybe a smaller K also works. Shrink toward smaller by setting R = 6. We keep 6 in the space — if nothing smaller works, 6 is our fallback answer.',
      state: {
        array: [3, 6, 7, 11], left: 1, right: 6, mid: 6, hours: 8, currentHours: 6,
        action: 'K=6 → 6h ≤ 8h. Valid. Shrink right (R=6). Next: check smaller.',
      },
    },
    {
      id: 2,
      title: 'Probe 2 — Check K = 3',
      explanation: '🔍 Guess K = 3 (middle of [1, 6]).\n\n🍌 Hours = ceil(3/3) + ceil(6/3) + ceil(7/3) + ceil(11/3) = 1 + 2 + 3 + 4 = 10 hours.\n\n❌ Verdict: 10 > 8 → K = 3 FAILS.\n\n➡️ Next move: Since K = 3 fails, any speed ≤ 3 also fails (slower = more hours). The whole left half [1, 3] is useless. Discard it: L = 4.',
      state: {
        array: [3, 6, 7, 11], left: 4, right: 6, mid: 3, hours: 8, currentHours: 10,
        action: 'K=3 → 10h > 8h. Invalid. Discard left (L=4). Next: check bigger.',
      },
    },
    {
      id: 3,
      title: 'Probe 3 — Check K = 5',
      explanation: '🔍 Guess K = 5 (middle of [4, 6]).\n\n🍌 Hours = ceil(3/5) + ceil(6/5) + ceil(7/5) + ceil(11/5) = 1 + 2 + 2 + 3 = 8 hours.\n\n✅ Verdict: 8 ≤ 8 → K = 5 WORKS.\n\n➡️ Next move: Better than K = 6. Maybe K = 4 also works. Shrink right: R = 5.',
      state: {
        array: [3, 6, 7, 11], left: 4, right: 5, mid: 5, hours: 8, currentHours: 8,
        action: 'K=5 → 8h ≤ 8h. Valid. Shrink right (R=5). Next: check smaller.',
      },
    },
    {
      id: 4,
      title: 'Probe 4 — Check K = 4 → Answer Found',
      explanation: '🔍 Guess K = 4 (middle of [4, 5]).\n\n🍌 Hours = ceil(3/4) + ceil(6/4) + ceil(7/4) + ceil(11/4) = 1 + 2 + 2 + 3 = 8 hours.\n\n✅ Verdict: 8 ≤ 8 → K = 4 WORKS.\n\n➡️ Next move: R = 4. Now L == R == 4 — no more guesses possible.\n\n🎯 Answer: K = 4. Same loop body for M=11 or M=10^9 — only ⌈log₂ M⌉ probes change.',
      state: {
        array: [3, 6, 7, 11], left: 4, right: 4, mid: 4, hours: 8, currentHours: 8,
        action: 'K=4 → 8h ≤ 8h. Valid. L==R==4. Answer = 4.', found: true,
      },
    },
  ],

  scaleDemo: {
    input: 'piles = [30, 11, 23, 4, 20], h = 6 → answer K = 23',
    note:
      'Search space is the ANSWER range [1, 30], not indices. Each probe costs O(N)=O(5) simulation, and there are ≤ ⌈log₂ 30⌉ = 5 probes. Same loop body for M=30 or M=10^9.',
    trace: [
      { step: 0, L: 1, R: 30, mid: 15, hours: 8, verdict: '8 > 6 → invalid → L = 16' },
      { step: 1, L: 16, R: 30, mid: 23, hours: 6, verdict: '6 ≤ 6 → valid → R = 23' },
      { step: 2, L: 16, R: 23, mid: 19, hours: 8, verdict: '8 > 6 → invalid → L = 20' },
      { step: 3, L: 20, R: 23, mid: 21, hours: 7, verdict: '7 > 6 → invalid → L = 22' },
      { step: 4, L: 22, R: 23, mid: 22, hours: 7, verdict: '7 > 6 → invalid → L = 23' },
      { step: 5, L: 23, R: 23, verdict: 'L == R → answer K = 23' },
    ],
    result: 'K = 23. Same code, larger answer space; probes ≤ ⌈log₂ M⌉.',
  },

  codeSnippets: {
    java: `public class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int left = 1;
        int right = 0;
        for (int pile : piles) {
            right = Math.max(right, pile);
        }

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (canFinish(piles, mid, h)) {
                right = mid;      // Try smaller speed
            } else {
                left = mid + 1;   // Need larger speed
            }
        }
        return left;
    }

    private boolean canFinish(int[] piles, int speed, int h) {
        long hours = 0;
        for (int pile : piles) {
            hours += Math.ceil((double) pile / speed);
          if (hours > h) return false;
        }
        return hours <= h;
    }
}`,
    cpp: `class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int left = 1, right = *max_element(piles.begin(), piles.end());

        while (left < right) {
            int mid = left + (right - left) / 2;
            if (canFinish(piles, mid, h))
                right = mid;
            else
                left = mid + 1;
        }
        return left;
    }

    bool canFinish(vector<int>& piles, int speed, int h) {
        long long hours = 0;
        for (int pile : piles)
            hours += (pile + speed - 1) / speed;
        return hours <= h;
    }
};`,
    python: `class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        def can_finish(speed: int) -> bool:
            hours = sum((pile + speed - 1) // speed for pile in piles)
            return hours <= h

        left, right = 1, max(piles)
        while left < right:
            mid = left + (right - left) // 2
            if can_finish(mid):
                right = mid
            else:
                left = mid + 1
        return left`,
  },

  javaExplanation: [
    { line: 'int left = 1, right = maxPile;', note: 'The answer must be between 1 and the largest pile.' },
    { line: 'int mid = left + (right - left) / 2;', note: 'Guess a speed.' },
    { line: 'if (canFinish(...))', note: 'If this speed works, try to find an even smaller speed.' },
    { line: 'right = mid;', note: 'We keep mid in the search space because it might be the minimum.' },
  ],

  complexity: {
    time: 'O(N log M)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'N is the number of piles (we iterate through it for each guess). M is the max pile size. The binary search takes log M steps. Same body for any M.',
  },

  bruteForce: {
    time: 'O(N * M)',
    space: 'O(1)',
    note: 'Linear search from speed 1 to max pile, checking `canFinish` at each step.',
  },

  commonMistakes: [
    { title: 'Using integer division', detail: 'In Java, `pile / speed` does integer division. Use `Math.ceil((double) pile / speed)`.' },
    { title: 'Off-by-one in bounds', detail: 'If left starts at 1, make sure the mid calculation handles it correctly.' },
    { title: 'Assuming the input array is sorted', detail: 'Binary Search on Answer works on unsorted arrays because the answer space is monotonic. The input data itself does not need to be sorted.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Koko Eating Bananas', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
    { level: 'Medium', title: 'Capacity To Ship Packages Within D Days', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
    { level: 'Hard', title: 'Split Array Largest Sum', url: 'https://leetcode.com/problems/split-array-largest-sum/' },
    { level: 'Medium', title: 'Minimum Number of Days to Make m Bouquets', url: 'https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/' },
  ],

  quickRevision: [
    'Find the min and max possible answers.',
    'While L < R:',
    '  Check if mid is valid.',
    '  If valid, R = mid.',
    '  If invalid, L = mid + 1.',
    'Probes ≤ ⌈log₂ M⌉; body N-independent.',
  ],
};

// ============================================================
// SUB-PATTERN 4 — SEARCH IN ROTATED SORTED ARRAY
// LeetCode 33: Search in Rotated Sorted Array
// ============================================================
export const searchRotated = {
  id: 'search-rotated',
  patternId: 'binary-search',
  title: 'Search in Rotated Array',
  subtitle: 'The Broken Dictionary',
  type: 'search-rotated',
  difficulty: 'Medium',

  coreConcept: {
    what: 'In a rotated sorted array, at least one half (split by mid) is always sorted. Determine which half is sorted, then check if the target lies within that sorted range.',
    why: 'A standard binary search only works on a fully sorted array. Rotation breaks the global sort order, but the local sorted-half property allows us to still discard half the search space at every step.',
    when: 'Searching in a sorted array that has been rotated at an unknown pivot.',
    scaleInsight:
      'Still log-time: each probe discards half. The extra cost is one comparison per probe to decide which half is sorted (nums[left] ≤ nums[mid]). That comparison is O(1) regardless of N, so the loop body is identical for N=7 and N=10^6 — only the probe count grows.',
    properties: [
      'At least one of the two halves around mid is always sorted.',
      'If `nums[left] <= nums[mid]`, the left half is sorted.',
      'Otherwise, the right half is sorted.',
      'Check if the target lies inside the sorted half to decide which side to discard.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Search in a rotated sorted array."',
      '"The array was sorted but then rotated."',
      'You need O(log N) time on an array that is not fully sorted.',
    ],
    inputs: ['Rotated Sorted Array'],
    constraints: ['O(log N) time', 'Array values are unique (or handle duplicates as in LC 81)'],
  },

  pseudocode: `function searchRotated(nums, target):
    left = 0
    right = length(nums) - 1

    while left <= right:
        mid = left + (right - left) / 2

        if nums[mid] == target:
            return mid

        // Left half is sorted
        if nums[left] <= nums[mid]:
            if nums[left] <= target < nums[mid]:
                right = mid - 1     // target in sorted left half
            else:
                left = mid + 1      // target not in left half
        // Right half is sorted
        else:
            if nums[mid] < target <= nums[right]:
                left = mid + 1      // target in sorted right half
            else:
                right = mid - 1     // target not in right half

    return -1`,

  steps: [
    {
      id: 0,
      title: 'LC 33 — Rotated Array Setup',
      explanation: 'Input: `nums = [4, 5, 6, 7, 0, 1, 2]`, `target = 0`. The original sorted array [0,1,2,4,5,6,7] was rotated at index 4. We want index 4. L=0, R=6.',
      state: {
        array: [4, 5, 6, 7, 0, 1, 2], left: 0, right: 6, mid: null, target: 0,
        action: 'Search space [0, 6].',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Left Half Sorted',
      explanation: 'mid = 3. nums[3] = 7. nums[left]=4 <= nums[mid]=7 → left half [4,5,6,7] is sorted. Target 0 is NOT in [4, 7). Discard left half: L = mid + 1 = 4.',
      state: {
        array: [4, 5, 6, 7, 0, 1, 2], left: 4, right: 6, mid: 3, target: 0,
        action: 'Left half [4,5,6,7] sorted. 0 ∉ [4,7) → discard left. L=4.',
      },
    },
    {
      id: 2,
      title: 'Probe 2 — Left Half Sorted Again, Target Inside',
      explanation: 'L=4, R=6. mid = 5. nums[5] = 1. nums[left]=0 <= nums[mid]=1 → left half [0,1] is sorted. Target 0 is in [0, 1). Move R = mid - 1 = 4.',
      state: {
        array: [4, 5, 6, 7, 0, 1, 2], left: 4, right: 4, mid: 5, target: 0,
        action: 'Left half [0,1] sorted. 0 ∈ [0,1) → R=4.',
      },
    },
    {
      id: 3,
      title: 'Target Found',
      explanation: 'L=4, R=4. mid = 4. nums[4] = 0 == target. Return 4. Found in 3 probes — O(log N). Same loop body for N=7 or N=10^6.',
      state: {
        array: [4, 5, 6, 7, 0, 1, 2], left: 4, right: 4, mid: 4, target: 0, found: true,
        action: 'nums[4]=0 == target. Return 4.',
      },
    },
  ],

  scaleDemo: {
    input: 'nums = [8,9,10,11,12,13,0,1,2,3,4] (N=11, rotated at 6), target = 1 → answer 7',
    note:
      'Same loop, just 11 elements. The "which half is sorted?" check (nums[left] ≤ nums[mid]) is O(1); discard pattern still halves the space. Only the probe count grows (≤ ⌈log₂ 11⌉ = 4).',
    trace: [
      { step: 0, left: 0, right: 10, mid: 5, val: 13, note: 'nums[0]=8 ≤ 13 → left sorted; 1 ∉ [8,13) → L = 6' },
      { step: 1, left: 6, right: 10, mid: 8, val: 2, note: 'nums[6]=0 ≤ 2 → left sorted; 1 ∈ [0,2) → R = 7' },
      { step: 2, left: 6, right: 7, mid: 6, val: 0, note: 'nums[6]=0 ≤ 0 → left sorted; 1 ∉ [0,0) → L = 7' },
      { step: 3, left: 7, right: 7, mid: 7, val: 1, note: 'nums[7] == 1 → return 7' },
    ],
    result: 'Index 7. Same loop, larger N; probes ≤ ⌈log₂ N⌉.',
  },

  codeSnippets: {
    java: `public class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) return mid;

            // Left half is sorted
            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            }
            // Right half is sorted
            else {
                if (nums[mid] < target && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }
}`,
    cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] == target) return mid;

            if (nums[left] <= nums[mid]) {
                if (nums[left] <= target && target < nums[mid])
                    right = mid - 1;
                else
                    left = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[right])
                    left = mid + 1;
                else
                    right = mid - 1;
            }
        }
        return -1;
    }
};`,
    python: `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1

        while left <= right:
            mid = left + (right - left) // 2

            if nums[mid] == target:
                return mid

            if nums[left] <= nums[mid]:
                if nums[left] <= target < nums[mid]:
                    right = mid - 1
                else:
                    left = mid + 1
            else:
                if nums[mid] < target <= nums[right]:
                    left = mid + 1
                else:
                    right = mid - 1

        return -1`,
  },

  javaExplanation: [
    { line: 'if (nums[left] <= nums[mid])', note: 'This condition means the left half is sorted. The pivot must be in the right half.' },
    { line: 'if (nums[left] <= target && target < nums[mid])', note: 'The target lies inside the sorted left half. Discard the right half.' },
    { line: 'if (nums[mid] < target && target <= nums[right])', note: 'The target lies inside the sorted right half. Discard the left half.' },
  ],

  complexity: {
    time: 'O(log N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Standard binary search halving, with a constant number of extra comparisons per step to determine which half is sorted. Body is N-independent.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'Linear scan to find the target.',
  },

  commonMistakes: [
    { title: 'Using < instead of <= in nums[left] <= nums[mid]', detail: 'For a two-element subarray, nums[left] == nums[mid] means the left half is just the single element at mid. Use <= to handle this.' },
    { title: 'Forgetting that the target range uses < on one side', detail: 'The condition `nums[left] <= target < nums[mid]` uses strict `<` on the right because nums[mid] is already checked. Using `<=` on both sides would misclassify a match.' },
    { title: 'Not handling duplicates (LC 81)', detail: 'When duplicates exist, if nums[left] == nums[mid] == nums[right], you cannot determine which half is sorted. In that case, shrink both ends: left++, right--.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
    { level: 'Medium', title: 'Search in Rotated Sorted Array II', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/' },
    { level: 'Medium', title: 'Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
  ],

  quickRevision: [
    'Find mid.',
    'Determine which half is sorted: nums[left] <= nums[mid] → left sorted.',
    'Check if target is in the sorted half.',
    'Discard the other half.',
    'Loop body N-independent; probes ≤ ⌈log₂ N⌉.',
  ],
};

// ============================================================
// SUB-PATTERN 5 — FIND MINIMUM IN ROTATED SORTED ARRAY
// LeetCode 153: Find Minimum in Rotated Sorted Array
// ============================================================
export const findMinRotated = {
  id: 'find-min-rotated',
  patternId: 'binary-search',
  title: 'Find Minimum in Rotated Array',
  subtitle: 'The Inflection Point',
  type: 'find-min-rotated',
  difficulty: 'Medium',

  coreConcept: {
    what: 'In a rotated sorted array, the minimum element is the only element that is smaller than its predecessor. Binary search for this inflection point.',
    why: 'Comparing nums[mid] with nums[right] tells us which side the minimum is on. If nums[mid] > nums[right], the minimum is strictly to the right of mid. If nums[mid] < nums[right], the minimum is at mid or to its left.',
    when: 'Finding the minimum element in a rotated sorted array in O(log N).',
    scaleInsight:
      'Each probe compares mid vs right (not mid vs left) — a single O(1) check — and discards half the interval. Loop body is identical for N=5 and N=10^6; only ⌈log₂ N⌉ probes grow.',
    properties: [
      'If nums[mid] > nums[right], the minimum is in the right half.',
      'If nums[mid] < nums[right], the minimum is in the left half (including mid).',
      'If nums[mid] == nums[right] (duplicates), shrink right by 1.',
      'Loop ends when left == right, which is the minimum index.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find the minimum element in a rotated sorted array."',
      '"Find the pivot point."',
      'The array was sorted but then rotated.',
    ],
    inputs: ['Rotated Sorted Array'],
    constraints: ['O(log N) time', 'Duplicates may require O(N) worst-case (LC 154)'],
  },

  pseudocode: `function findMin(nums):
    left = 0
    right = length(nums) - 1

    while left < right:
        mid = left + (right - left) / 2

        if nums[mid] > nums[right]:
            left = mid + 1      // min is in the right half
        else if nums[mid] < nums[right]:
            right = mid         // min is at mid or left half
        else:
            right = right - 1   // duplicates: shrink right

    return nums[left]`,

  steps: [
    {
      id: 0,
      title: 'LC 153 — Find the Inflection Point',
      explanation: 'Input: `nums = [3, 4, 5, 1, 2]`. The original sorted array [1,2,3,4,5] was rotated. We want the minimum value 1 at index 3. L=0, R=4.',
      state: {
        array: [3, 4, 5, 1, 2], left: 0, right: 4, mid: null,
        action: 'Search for the minimum in [0, 4].',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Minimum Is in the Right Half',
      explanation: 'mid = 2. nums[2] = 5 > nums[4] = 2. The minimum must be strictly to the right of mid. L = mid + 1 = 3.',
      state: {
        array: [3, 4, 5, 1, 2], left: 3, right: 4, mid: 2,
        action: 'nums[2]=5 > nums[4]=2 → min in right half. L=3.',
      },
    },
    {
      id: 2,
      title: 'Probe 2 — Minimum Found',
      explanation: 'L=3, R=4. mid = 3. nums[3] = 1 < nums[4] = 2. The minimum is at mid or to the left. R = mid = 3. L == R == 3. Minimum is nums[3] = 1. Same loop body for N=5 or N=10^6.',
      state: {
        array: [3, 4, 5, 1, 2], left: 3, right: 3, mid: 3, found: true,
        action: 'nums[3]=1 < nums[4]=2 → R=3. L==R. Min = 1.',
      },
    },
  ],

  scaleDemo: {
    input: 'nums = [7,9,11,12,15,3,4,5] (N=8, rotated at 5), answer = 3',
    note:
      'Same mid-vs-right comparison; discards half each step. 8 → 4 → 2 → 1. Only ⌈log₂ 8⌉ = 3 probes regardless of N.',
    trace: [
      { step: 0, left: 0, right: 7, mid: 3, val: 12, rightVal: 5, note: '12 > 5 → L = 4', span: 8 },
      { step: 1, left: 4, right: 7, mid: 5, val: 3, rightVal: 5, note: '3 < 5 → R = 5', span: 4 },
      { step: 2, left: 4, right: 5, mid: 4, val: 15, rightVal: 3, note: '15 > 3 → L = 5', span: 2 },
      { step: 3, left: 5, right: 5, val: 3, note: 'L == R → min = 3', span: 1 },
    ],
    result: 'Minimum = 3 (index 5). Same loop, larger N; probes ≤ ⌈log₂ N⌉.',
  },

  codeSnippets: {
    java: `public class Solution {
    public int findMin(int[] nums) {
        int left = 0, right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else if (nums[mid] < nums[right]) {
                right = mid;
            } else {
                right--;  // duplicates: cannot decide, shrink right
            }
        }
        return nums[left];
    }
}`,
    cpp: `class Solution {
public:
    int findMin(vector<int>& nums) {
        int left = 0, right = nums.size() - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] > nums[right])
                left = mid + 1;
            else if (nums[mid] < nums[right])
                right = mid;
            else
                right--;
        }
        return nums[left];
    }
};`,
    python: `class Solution:
    def findMin(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1

        while left < right:
            mid = left + (right - left) // 2

            if nums[mid] > nums[right]:
                left = mid + 1
            elif nums[mid] < nums[right]:
                right = mid
            else:
                right -= 1

        return nums[left]`,
  },

  javaExplanation: [
    { line: 'if (nums[mid] > nums[right])', note: 'The minimum is strictly to the right of mid because the right side contains a smaller element.' },
    { line: 'else if (nums[mid] < nums[right])', note: 'The minimum is at mid or to its left. Keep mid in the search space.' },
    { line: 'else right--;', note: 'Duplicates: cannot determine which side is sorted. Safely shrink the right boundary by 1.' },
  ],

  complexity: {
    time: 'O(log N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Standard binary search halving. With duplicates, worst-case becomes O(N) if all elements are equal, but average case remains O(log N). Body is N-independent.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'Linear scan to find the minimum.',
  },

  commonMistakes: [
    { title: 'Comparing with nums[left] instead of nums[right]', detail: 'Comparing with nums[left] does not reliably tell you which side the minimum is on because nums[left] may be larger than everything. Always compare with nums[right].' },
    { title: 'Using right = mid - 1 when nums[mid] < nums[right]', detail: 'This can discard the minimum when mid itself is the minimum. Use right = mid.' },
    { title: 'Not handling duplicates', detail: 'If nums[mid] == nums[right], you cannot decide. Shrink right by 1 (LC 154).' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
    { level: 'Hard', title: 'Find Minimum in Rotated Sorted Array II', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/' },
  ],

  quickRevision: [
    'Compare nums[mid] with nums[right].',
    'If mid > right: left = mid + 1.',
    'If mid < right: right = mid.',
    'If equal: right--.',
    'Return nums[left].',
    'Loop body N-independent; probes ≤ ⌈log₂ N⌉.',
  ],
};

// ============================================================
// SUB-PATTERN 6 — FIND PEAK ELEMENT
// LeetCode 162: Find Peak Element
// ============================================================
export const findPeakElement = {
  id: 'find-peak-element',
  patternId: 'binary-search',
  title: 'Find Peak Element',
  subtitle: 'The Hill Climber',
  type: 'find-peak-element',
  difficulty: 'Medium',

  coreConcept: {
    what: 'A peak is an element strictly greater than its neighbors. Binary search by comparing nums[mid] with nums[mid + 1]: if nums[mid] < nums[mid + 1], a peak exists to the right; otherwise, a peak exists at mid or to the left.',
    why: 'The array is not necessarily sorted, but the slope direction gives a reliable signal: uphill means a peak is ahead, downhill means a peak is behind. This monotonic property enables O(log N) search.',
    when: 'Finding any local maximum in an array where adjacent elements are distinct.',
    scaleInsight:
      'The signal nums[mid] vs nums[mid+1] is a single O(1) comparison; each probe halves the interval. Multiple peaks in a larger array are irrelevant — one slope comparison is enough to pick a direction. Same loop body for N=4 or N=10^6; only ⌈log₂ N⌉ probes grow.',
    properties: [
      'Treat nums[-1] and nums[n] as -∞.',
      'If nums[mid] < nums[mid+1], go right.',
      'If nums[mid] > nums[mid+1], go left (including mid).',
      'Loop ends when left == right, which is a peak.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find a peak element."',
      '"Local maximum."',
      'Adjacent elements are distinct (or can be handled).',
    ],
    inputs: ['Unsorted Array'],
    constraints: ['O(log N) time'],
  },

  pseudocode: `function findPeakElement(nums):
    left = 0
    right = length(nums) - 1

    while left < right:
        mid = left + (right - left) / 2

        if nums[mid] < nums[mid + 1]:
            left = mid + 1      // uphill → peak to the right
        else:
            right = mid         // downhill → peak at mid or left

    return left`,

  steps: [
    {
      id: 0,
      title: 'LC 162 — Find a Peak',
      explanation: 'Input: `nums = [1, 2, 3, 1]`. A peak is 3 at index 2. L=0, R=3.',
      state: {
        array: [1, 2, 3, 1], left: 0, right: 3, mid: null,
        action: 'Search for a peak in [0, 3].',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Uphill, Go Right',
      explanation: 'mid = 1. nums[1] = 2 < nums[2] = 3. We are climbing, so a peak must exist to the right. L = mid + 1 = 2.',
      state: {
        array: [1, 2, 3, 1], left: 2, right: 3, mid: 1,
        action: 'nums[1]=2 < nums[2]=3 → uphill. L=2.',
      },
    },
    {
      id: 2,
      title: 'Probe 2 — Downhill, Peak at mid',
      explanation: 'L=2, R=3. mid = 2. nums[2] = 3 > nums[3] = 1. We are going downhill, so a peak exists at mid or to the left. R = mid = 2. L == R == 2. Peak is nums[2] = 3.',
      state: {
        array: [1, 2, 3, 1], left: 2, right: 2, mid: 2, found: true,
        action: 'nums[2]=3 > nums[3]=1 → downhill. R=2. Peak = 3.',
      },
    },
  ],

  scaleDemo: {
    input: 'nums = [1,3,5,7,6,4,2,8,9,10] (N=10, two peaks at 3 and 9), answer: any valid peak',
    note:
      'Same mid-vs-mid+1 slope check. Even with multiple peaks, one slope comparison decides the direction. Interval halves 10 → 4 → 2 → 1. Body is N-independent.',
    trace: [
      { step: 0, left: 0, right: 9, mid: 4, val: 6, nextVal: 4, note: '6 > 4 → downhill → R = 4', span: 10 },
      { step: 1, left: 0, right: 4, mid: 2, val: 5, nextVal: 7, note: '5 < 7 → uphill → L = 3', span: 5 },
      { step: 2, left: 3, right: 4, mid: 3, val: 7, nextVal: 6, note: '7 > 6 → downhill → R = 3', span: 2 },
      { step: 3, left: 3, right: 3, val: 7, note: 'L == R → peak = 7', span: 1 },
    ],
    result: 'Peak at index 3 (val 7). A valid peak — algorithm may pick any. Same loop, larger N.',
  },

  codeSnippets: {
    java: `public class Solution {
    public int findPeakElement(int[] nums) {
        int left = 0, right = nums.length - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] < nums[mid + 1]) {
                left = mid + 1;   // uphill → peak to the right
            } else {
                right = mid;      // downhill → peak at mid or left
            }
        }
        return left;
    }
}`,
    cpp: `class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int left = 0, right = nums.size() - 1;

        while (left < right) {
            int mid = left + (right - left) / 2;

            if (nums[mid] < nums[mid + 1])
                left = mid + 1;
            else
                right = mid;
        }
        return left;
    }
};`,
    python: `class Solution:
    def findPeakElement(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1

        while left < right:
            mid = left + (right - left) // 2

            if nums[mid] < nums[mid + 1]:
                left = mid + 1
            else:
                right = mid

        return left`,
  },

  javaExplanation: [
    { line: 'if (nums[mid] < nums[mid + 1])', note: 'The slope is uphill. A peak must exist somewhere to the right (because the array must eventually go down to -∞).' },
    { line: 'else right = mid;', note: 'The slope is downhill. A peak exists at mid or somewhere to the left.' },
  ],

  complexity: {
    time: 'O(log N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Each step halves the search space. O(log N) time, O(1) space. Body is N-independent.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'Linear scan to find any local maximum.',
  },

  commonMistakes: [
    { title: 'Using right = mid - 1 instead of right = mid', detail: 'When nums[mid] > nums[mid+1], mid itself could be the peak. Setting right = mid - 1 would discard it.' },
    { title: 'Comparing nums[mid] with both neighbors and returning immediately', detail: 'If mid is not a peak, you still need to decide which side to search. Comparing only with the right neighbor gives a reliable direction.' },
    { title: 'Forgetting nums[mid+1] is safe', detail: 'The loop condition `left < right` guarantees mid < right, so mid+1 is always a valid index. No bounds check needed.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Find Peak Element', url: 'https://leetcode.com/problems/find-peak-element/' },
    { level: 'Medium', title: 'Peak Index in a Mountain Array', url: 'https://leetcode.com/problems/peak-index-in-a-mountain-array/' },
  ],

  quickRevision: [
    'Compare nums[mid] with nums[mid+1].',
    'If mid < mid+1: left = mid + 1.',
    'Else: right = mid.',
    'Return left.',
    'Loop body N-independent; probes ≤ ⌈log₂ N⌉.',
  ],
};

// ============================================================
// SUB-PATTERN 7 — MEDIAN OF TWO SORTED ARRAYS
// LeetCode 4: Median of Two Sorted Arrays
// ============================================================
export const medianTwoSorted = {
  id: 'median-two-sorted',
  patternId: 'binary-search',
  title: 'Median of Two Sorted Arrays',
  subtitle: 'The Partition Master',
  type: 'median-two-sorted',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Binary search on the smaller array to find a partition such that the left half contains exactly (m + n + 1) / 2 elements and every element in the left half is ≤ every element in the right half.',
    why: 'Merging two sorted arrays would take O(m + n). By binary searching the partition point in the smaller array, we can find the median in O(log(min(m, n))) without merging.',
    when: 'Finding the median of two sorted arrays, or more generally, finding the k-th smallest element in two sorted arrays.',
    scaleInsight:
      'We binary search on the SMALLER array only, so the probe count is ⌈log₂ min(m, n)⌉ — not log(m + n). Each probe is a constant-time comparison of four boundary values. Same loop body for small (m=2, n=1) and large (m=10^5, n=10^5); only the probe count grows.',
    properties: [
      'Partition both arrays into left and right halves.',
      'Left half contains (m + n + 1) / 2 elements total.',
      'Condition: maxLeft1 ≤ minRight2 and maxLeft2 ≤ minRight1.',
      'If condition holds, compute median from the boundary values.',
      'If maxLeft1 > minRight2, move partition left; else move right.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Median of two sorted arrays."',
      '"Find the k-th smallest element in two sorted arrays."',
      'You need O(log(min(m, n))) time, not O(m + n).',
    ],
    inputs: ['Two Sorted Arrays'],
    constraints: ['O(log(min(m, n))) time', 'O(1) space'],
  },

  pseudocode: `function findMedianSortedArrays(nums1, nums2):
    // Ensure nums1 is the smaller array
    if length(nums1) > length(nums2):
        swap(nums1, nums2)

    m = length(nums1)
    n = length(nums2)
    left = 0
    right = m

    while left <= right:
        partition1 = left + (right - left) / 2
        partition2 = (m + n + 1) / 2 - partition1

        maxLeft1  = partition1 == 0 ? -INF : nums1[partition1 - 1]
        minRight1 = partition1 == m ? +INF : nums1[partition1]
        maxLeft2  = partition2 == 0 ? -INF : nums2[partition2 - 1]
        minRight2 = partition2 == n ? +INF : nums2[partition2]

        if maxLeft1 <= minRight2 and maxLeft2 <= minRight1:
            if (m + n) is even:
                return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2
            else:
                return max(maxLeft1, maxLeft2)
        else if maxLeft1 > minRight2:
            right = partition1 - 1
        else:
            left = partition1 + 1`,

  steps: [
    {
      id: 0,
      title: 'LC 4 — Partition Setup',
      explanation: 'Input: `nums1 = [1, 3]`, `nums2 = [2]`. Total length = 3 (odd). Median is 2. Binary search on the smaller array nums1 (length 2). L=0, R=2.',
      state: {
        nums1: [1, 3], nums2: [2], left: 0, right: 2, target: 'median',
        action: 'Binary search partition in nums1 (smaller array).',
      },
    },
    {
      id: 1,
      title: 'Probe 1 — Partition Found',
      explanation: 'partition1 = 1. partition2 = (2+1+1)/2 - 1 = 2 - 1 = 1. maxLeft1 = nums1[0] = 1. minRight1 = nums1[1] = 3. maxLeft2 = nums2[0] = 2. minRight2 = +INF. Check: maxLeft1(1) ≤ minRight2(∞) ✓, maxLeft2(2) ≤ minRight1(3) ✓. Valid partition. Total length odd → median = max(1, 2) = 2.',
      state: {
        nums1: [1, 3], nums2: [2], left: 0, right: 2, partition1: 1, partition2: 1, found: true,
        action: 'Valid partition. Median = max(1, 2) = 2.',
      },
    },
  ],

  scaleDemo: {
    input: 'nums1 = [1,5,9], nums2 = [2,3,6,7,10] (m=3, n=5, even total) → median = 5.5',
    note:
      'Binary search runs on the SMALLER array (m=3), not the combined 8. Probes ≤ ⌈log₂ 3⌉ + 1 = 2. Boundary comparison handles even length (average maxLeft and minRight). Same body for any (m, n); only probes grow.',
    trace: [
      { step: 0, L: 0, R: 3, p1: 1, p2: 3,
        maxL1: 1, minR1: 5, maxL2: 6, minR2: 7,
        note: 'maxL2=6 > minR1=5 → partition too big on left → L = 2' },
      { step: 1, L: 2, R: 3, p1: 2, p2: 2,
        maxL1: 5, minR1: 9, maxL2: 3, minR2: 6,
        note: 'maxL1=5 ≤ 6 ✓ and maxL2=3 ≤ 9 ✓ → valid partition' },
      { step: 2, verdict: 'even → (max(5,3) + min(9,6)) / 2 = (5 + 6) / 2 = 5.5' },
    ],
    result: 'Median = 5.5. Same loop, larger arrays; probes ≤ ⌈log₂ min(m, n)⌉ + 1.',
  },

  codeSnippets: {
    java: `public class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }

        int m = nums1.length, n = nums2.length;
        int left = 0, right = m;

        while (left <= right) {
            int p1 = left + (right - left) / 2;
            int p2 = (m + n + 1) / 2 - p1;

            int maxLeft1  = (p1 == 0) ? Integer.MIN_VALUE : nums1[p1 - 1];
            int minRight1 = (p1 == m) ? Integer.MAX_VALUE : nums1[p1];
            int maxLeft2  = (p2 == 0) ? Integer.MIN_VALUE : nums2[p2 - 1];
            int minRight2 = (p2 == n) ? Integer.MAX_VALUE : nums2[p2];

            if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
                if ((m + n) % 2 == 0) {
                    return (Math.max(maxLeft1, maxLeft2)
                          + Math.min(minRight1, minRight2)) / 2.0;
                } else {
                    return Math.max(maxLeft1, maxLeft2);
                }
            } else if (maxLeft1 > minRight2) {
                right = p1 - 1;
            } else {
                left = p1 + 1;
            }
        }
        throw new IllegalArgumentException();
    }
}`,
    cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        if (nums1.size() > nums2.size())
            return findMedianSortedArrays(nums2, nums1);

        int m = nums1.size(), n = nums2.size();
        int left = 0, right = m;

        while (left <= right) {
            int p1 = left + (right - left) / 2;
            int p2 = (m + n + 1) / 2 - p1;

            int maxLeft1  = (p1 == 0) ? INT_MIN : nums1[p1 - 1];
            int minRight1 = (p1 == m) ? INT_MAX : nums1[p1];
            int maxLeft2  = (p2 == 0) ? INT_MIN : nums2[p2 - 1];
            int minRight2 = (p2 == n) ? INT_MAX : nums2[p2];

            if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1) {
                if ((m + n) % 2 == 0)
                    return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2.0;
                else
                    return max(maxLeft1, maxLeft2);
            } else if (maxLeft1 > minRight2) {
                right = p1 - 1;
            } else {
                left = p1 + 1;
            }
        }
        return 0.0;
    }
};`,
    python: `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        if len(nums1) > len(nums2):
            return self.findMedianSortedArrays(nums2, nums1)

        m, n = len(nums1), len(nums2)
        left, right = 0, m

        while left <= right:
            p1 = left + (right - left) // 2
            p2 = (m + n + 1) // 2 - p1

            maxLeft1  = float('-inf') if p1 == 0 else nums1[p1 - 1]
            minRight1 = float('inf') if p1 == m else nums1[p1]
            maxLeft2  = float('-inf') if p2 == 0 else nums2[p2 - 1]
            minRight2 = float('inf') if p2 == n else nums2[p2]

            if maxLeft1 <= minRight2 and maxLeft2 <= minRight1:
                if (m + n) % 2 == 0:
                    return (max(maxLeft1, maxLeft2) + min(minRight1, minRight2)) / 2.0
                else:
                    return max(maxLeft1, maxLeft2)
            elif maxLeft1 > minRight2:
                right = p1 - 1
            else:
                left = p1 + 1

        return 0.0`,
  },

  javaExplanation: [
    { line: 'if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);', note: 'Binary search on the smaller array to achieve O(log(min(m, n))) time.' },
    { line: 'int p2 = (m + n + 1) / 2 - p1;', note: 'The left half must contain exactly (m + n + 1) / 2 elements total. This formula ensures that.' },
    { line: 'if (maxLeft1 <= minRight2 && maxLeft2 <= minRight1)', note: 'The partition is valid: every element in the left half is ≤ every element in the right half.' },
    { line: 'else if (maxLeft1 > minRight2) right = p1 - 1;', note: 'The left partition of nums1 is too large. Move the partition left.' },
    { line: 'else left = p1 + 1;', note: 'The right partition of nums1 is too large. Move the partition right.' },
  ],

  complexity: {
    time: 'O(log(min(m, n)))',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Binary search on the smaller array. Each step halves the partition space. Constant extra space. Body is (m, n)-independent.',
  },

  bruteForce: {
    time: 'O(m + n)',
    space: 'O(m + n)',
    note: 'Merge the two arrays and find the median. Can be optimized to O(1) space by tracking only the middle elements during merge, but still O(m + n) time.',
  },

  commonMistakes: [
    { title: 'Not swapping to ensure nums1 is the smaller array', detail: 'If you binary search on the larger array, the time complexity becomes O(log(max(m, n))), which is correct but suboptimal. Always swap so nums1 is smaller.' },
    { title: 'Using wrong condition for odd/even length', detail: 'For odd total length, median is max(maxLeft1, maxLeft2). For even, it is the average of maxLeft and minRight.' },
    { title: 'Forgetting the boundary sentinels', detail: 'When p1 == 0, maxLeft1 must be -∞. When p1 == m, minRight1 must be +∞. Without these, you get index out of bounds.' },
    { title: 'Returning int instead of double', detail: 'The median of an even-length array is a double (e.g., 2.5). Use double division or cast.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Median of Two Sorted Arrays', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
    { level: 'Hard', title: 'Kth Smallest Element in a Sorted Matrix', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/' },
  ],

  quickRevision: [
    'Binary search on the smaller array.',
    'Partition left half: (m+n+1)/2 elements.',
    'Check maxLeft1 ≤ minRight2 && maxLeft2 ≤ minRight1.',
    'If valid: odd → max(left), even → average(left, right).',
    'Adjust partition based on maxLeft1 vs minRight2.',
    'Probes ≤ ⌈log₂ min(m, n)⌉ + 1.',
  ],
};

// ============================================================
// SUB-PATTERN REGISTRY
// ============================================================
export const binarySearchSubPatterns = [
  basicBinarySearch,
  lowerUpperBound,
  binarySearchOnAnswer,
  searchRotated,
  findMinRotated,
  findPeakElement,
  medianTwoSorted,
];

// ============================================================
// OVERVIEW — Binary Search Pattern Hub
// ============================================================
export const binarySearchOverview = {
  id: 'binary-search',
  title: 'Binary Search',
  subtitle: 'Divide and conquer to find targets in O(log N) time',
  introduction:
    'Binary Search is a fundamental algorithm that finds the position of a target value within a sorted array. By repeatedly dividing the search interval in half, it achieves logarithmic time complexity. The pattern extends far beyond simple search: it applies to rotated arrays, answer-space optimization, peak finding, and even computing the median of two sorted arrays. The core invariant — every probe halves the search space — is size-independent: the same loop body works for N=6 and N=10^6.',

  coreConcept: {
    what: 'Repeatedly halving the search space by comparing the middle element (or middle answer) to a target or a feasibility condition.',
    why: 'It eliminates half of the remaining elements at every step, turning an O(N) linear scan into an O(log N) operation. The same principle works on any monotonic predicate.',
    when: 'The input is sorted, or the problem asks for a boundary in a monotonic function, or you need to search over a range of possible answers.',
    scaleInsight:
      'Every variant probes ⌈log₂ X⌉ times where X is the relevant search-space size: X = N for array-index searches, X = min(m, n) for the median partition, X = maxPile for binary search on answer. The loop body never depends on X — only the probe count grows. This is the entire reason binary search is O(log N) time, O(1) space.',
  },

  whenToUse: [
    'The array is sorted.',
    'You need to find an exact target, or the first/last occurrence.',
    'The problem asks for a minimum or maximum value that satisfies a monotonic condition.',
    'The array is rotated but locally sorted around mid.',
    'You need O(log N) time on a large dataset.',
  ],

  recognitionClues: [
    '"Sorted array"',
    '"O(log N) time complexity required"',
    '"Find the first/last..."',
    '"Minimum capacity/speed..."',
    '"Rotated sorted array"',
    '"Find the peak element"',
    '"Median of two sorted arrays"',
  ],

  importantProperties: [
    'Requires sorted input OR a monotonic predicate.',
    'The search space halves every iteration.',
    'Can be applied to the answer space, not just array indices.',
    'Mid calculation `left + (right - left) / 2` prevents integer overflow.',
    'Loop condition depends on the variant: `left <= right` for exact match, `left < right` for boundary/answer search.',
    'When duplicates exist, boundary searches may need special handling.',
    'The loop body is N-independent — only ⌈log₂ X⌉ probe count grows with input size.',
  ],

  decisionFlowchart: [
    {
      question: 'Is the array fully sorted?',
      yes: 'Basic Binary Search (LC 704) for exact match. Lower/Upper Bound (LC 34) for first/last occurrence.',
      no: 'Continue below.',
    },
    {
      question: 'Is the array sorted but rotated?',
      yes: 'Search in Rotated Array (LC 33) if you need a target. Find Minimum in Rotated Array (LC 153) if you need the pivot.',
      no: 'Continue below.',
    },
    {
      question: 'Are you searching over a range of possible answers (min/max capacity, speed, etc.)?',
      yes: 'Binary Search on Answer (LC 875). Identify the monotonic predicate and binary search the answer space.',
      no: 'Continue below.',
    },
    {
      question: 'Are you looking for a local maximum / peak in an unsorted array?',
      yes: 'Find Peak Element (LC 162). Compare mid with mid+1 and climb uphill.',
      no: 'Continue below.',
    },
    {
      question: 'Do you need the median of two sorted arrays?',
      yes: 'Median of Two Sorted Arrays (LC 4). Binary search the partition in the smaller array.',
      no: 'Re-evaluate the problem — binary search may not be the right pattern.',
    },
  ],

  problemRoadmap: [
    { lc: 704, title: 'Binary Search', difficulty: 'Easy', subPattern: 'Basic Binary Search' },
    { lc: 34, title: 'Find First and Last Position', difficulty: 'Medium', subPattern: 'Lower / Upper Bound' },
    { lc: 35, title: 'Search Insert Position', difficulty: 'Easy', subPattern: 'Lower / Upper Bound' },
    { lc: 875, title: 'Koko Eating Bananas', difficulty: 'Medium', subPattern: 'Binary Search on Answer' },
    { lc: 1011, title: 'Capacity To Ship Packages Within D Days', difficulty: 'Medium', subPattern: 'Binary Search on Answer' },
    { lc: 410, title: 'Split Array Largest Sum', difficulty: 'Hard', subPattern: 'Binary Search on Answer' },
    { lc: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', subPattern: 'Search in Rotated Array' },
    { lc: 81, title: 'Search in Rotated Sorted Array II', difficulty: 'Medium', subPattern: 'Search in Rotated Array (duplicates)' },
    { lc: 153, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', subPattern: 'Find Minimum in Rotated Array' },
    { lc: 154, title: 'Find Minimum in Rotated Sorted Array II', difficulty: 'Hard', subPattern: 'Find Minimum in Rotated Array (duplicates)' },
    { lc: 162, title: 'Find Peak Element', difficulty: 'Medium', subPattern: 'Find Peak Element' },
    { lc: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', subPattern: 'Median of Two Sorted Arrays' },
    { lc: 74, title: 'Search a 2D Matrix', difficulty: 'Medium', subPattern: 'Binary Search on 2D' },
    { lc: 240, title: 'Search a 2D Matrix II', difficulty: 'Medium', subPattern: 'Binary Search on 2D' },
  ],

  comparison: [
    { aspect: 'Basic Search', when: 'Exact target', time: 'O(log N)', space: 'O(1)', loop: 'left <= right', searchSpace: 'N' },
    { aspect: 'Lower Bound', when: 'First occurrence', time: 'O(log N)', space: 'O(1)', loop: 'left < right', searchSpace: 'N (R starts at N)' },
    { aspect: 'Upper Bound', when: 'Last occurrence', time: 'O(log N)', space: 'O(1)', loop: 'left < right', searchSpace: 'N (R starts at N)' },
    { aspect: 'Rotated Search', when: 'Broken sort order', time: 'O(log N)', space: 'O(1)', loop: 'left <= right', searchSpace: 'N' },
    { aspect: 'Find Minimum (Rotated)', when: 'Inflection point', time: 'O(log N)', space: 'O(1)', loop: 'left < right', searchSpace: 'N' },
    { aspect: 'Find Peak', when: 'Local maximum', time: 'O(log N)', space: 'O(1)', loop: 'left < right', searchSpace: 'N' },
    { aspect: 'On Answer', when: 'Optimization (Min/Max)', time: 'O(N log M)', space: 'O(1)', loop: 'left < right', searchSpace: 'M (answer range)' },
    { aspect: 'Median Two Arrays', when: 'Median without merging', time: 'O(log(min(m,n)))', space: 'O(1)', loop: 'left <= right', searchSpace: 'min(m, n)' },
  ],

  commonMistakes: [
    {
      title: 'Infinite Loops',
      detail: 'Make sure left or right moves past mid (`mid + 1` or `mid - 1`) to avoid infinite loops. In boundary-search variants, use `left < right` and `right = mid` consistently.',
    },
    {
      title: 'Overflow',
      detail: 'Use `left + (right - left) / 2` instead of `(left + right) / 2`.',
    },
    {
      title: 'Wrong Loop Condition',
      detail: '`left <= right` for exact match; `left < right` for boundary/answer/peak/minimum searches. Mixing them causes off-by-one errors.',
    },
    {
      title: 'Using < instead of <= in Rotated Search',
      detail: 'When comparing nums[left] with nums[mid], use <= to correctly identify a single-element left half.',
    },
    {
      title: 'Forgetting to Swap in Median of Two Arrays',
      detail: 'Binary search the smaller array to achieve O(log(min(m, n))). If you search the larger array, the complexity is still logarithmic but less optimal.',
    },
    {
      title: 'Assuming the input array must be sorted for Binary Search on Answer',
      detail: 'The answer space is monotonic, but the input array itself does not need to be sorted.',
    },
    {
      title: 'Not handling duplicates',
      detail: 'In rotated arrays and minimum-finding with duplicates, you may need to shrink the boundary by one (`right--`) when nums[mid] == nums[right].',
    },
  ],

  realWorldApplications: [
    'Database indexing (B-Tree lookups use binary search principles).',
    'Finding the minimum number of resources needed to complete a task (capacity planning).',
    'Version control bisection (git bisect) to find the commit that introduced a bug.',
    'Root-finding algorithms (Newton-Raphson uses a similar halving idea).',
    'Autocomplete and search suggestions in sorted dictionaries.',
    'Load balancing and scheduling (binary search on time/capacity).',
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
    { level: 'Easy', title: 'Search Insert Position', url: 'https://leetcode.com/problems/search-insert-position/' },
    { level: 'Easy', title: 'Sqrt(x)', url: 'https://leetcode.com/problems/sqrtx/' },
    { level: 'Medium', title: 'Find First and Last Position', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
    { level: 'Medium', title: 'Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
    { level: 'Medium', title: 'Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
    { level: 'Medium', title: 'Find Peak Element', url: 'https://leetcode.com/problems/find-peak-element/' },
    { level: 'Medium', title: 'Koko Eating Bananas', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
    { level: 'Medium', title: 'Capacity To Ship Packages Within D Days', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
    { level: 'Hard', title: 'Split Array Largest Sum', url: 'https://leetcode.com/problems/split-array-largest-sum/' },
    { level: 'Hard', title: 'Median of Two Sorted Arrays', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
  ],
};