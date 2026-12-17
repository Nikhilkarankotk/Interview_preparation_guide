import { attachImplementations } from './attachImplementations';

// ════════════════════════════════════════════════════════════════════
// BIT MANIPULATION — 4 INTUITION FAMILIES
// ════════════════════════════════════════════════════════════════════
//
// Family 1 — XOR CANCELLATION            (a ^ a = 0, a ^ 0 = a)
//   Sub-patterns : Single Number, Missing Number
//   Trigger      : "appears once/twice/even-times", "missing", "unique", "odd occurring"
//   Exclude      : "find duplicate" (→ Floyd), "any duplicate" (→ Hash Set)
//
// Family 2 — BIT COUNTING                (n & (n - 1) clears lowest set bit)
//   Sub-patterns : Number of 1 Bits, Power of Two
//   Trigger      : "set bits", "Hamming weight", "popcount", "power of two"
//   Exclude      : "count bits for EVERY number 0..N" (→ Bit DP below)
//
// Family 3 — BIT DP                       (dp[i] = dp[i >> 1] + (i & 1))
//   Sub-patterns : Counting Bits
//   Trigger      : "for every number 0..N", "return an array of Hamming weights"
//   Exclude      : "count set bits of a SINGLE number" (→ Number of 1 Bits)
//
// Family 4 — BIT REARRANGEMENT            (extract LSB → shift → OR)
//   Sub-patterns : Reverse Bits, Complement of Base-10 Integer
//   Trigger      : "reverse bits", "mirror", "32-bit", "bit flip"
//   Exclude      : "reverse digits of an integer" (→ arithmetic, not bits)
//
// ⚠ JS ALIGNMENT (applies to ALL sub-patterns below)
//   All JS bitwise ops (^, &, |, ~, <<, >>, >>>) coerce operands to
//   32-bit SIGNED integers. Anything outside [-(2^31), 2^31 - 1] is
//   silently truncated. When in doubt, use BigInt or verify bounds.
// ════════════════════════════════════════════════════════════════════

// ============================================================
// SINGLE NUMBER — XOR Cancellation Family
// ============================================================
export const singleNumber = {
  id: 'single-number',
  patternId: 'bit-manipulation',
  title: 'Single Number',
  subtitle: 'XOR Cancellation',
  type: 'single-number',
  difficulty: 'Easy',

  intuitionFamily: 'xor-cancellation',

  coreConcept: {
    what: 'Find the unique element in an array where every other element appears exactly twice.',
    why: 'XOR (^) is self-inverse: a ^ a = 0 and a ^ 0 = a. XORing the entire array collapses every duplicate pair into 0, leaving only the unpaired element. Order is irrelevant because XOR is commutative and associative.',
    when: 'The problem says "every element appears twice except one" — or more generally "all other elements appear an EVEN number of times".',
    properties: [
      'O(N) time, O(1) space — strictly better than Hash Map (O(N) space).',
      'Order-independent: [4,1,2,1,2] and [1,1,4,2,2] yield the same answer.',
      'Core identity: a ^ a = 0, a ^ 0 = a.',
      'Family: XOR Cancellation (same family as Missing Number).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find the single number".',
      '"Every element appears twice except for one".',
      '"All others appear an even number of times" — this is the GENERAL signal.',
      '"Odd occurring number" (one value appears odd times, rest even).',
    ],
    exclusions: [
      '🚫 "Any duplicate" or "find a duplicate" → NOT default XOR. Use Hash Set or Floyd.',
      '🚫 "Anagram" or "permutation" → NOT XOR. Use frequency Map.',
      '🚫 "Sum these numbers" → NOT XOR. Use arithmetic.',
      '🚫 "All others appear THREE times" → Single Number II pattern (needs ones/twos tracking, not simple XOR).',
    ],
    inputs: ['Array of integers where exactly one value has odd frequency and all others have even frequency'],
    constraints: ['O(N) time', 'O(1) space — this is what forces the XOR solution over Hash Map'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize XOR Result = 0',
      explanation: 'Array: [4, 1, 2, 1, 2].\nWe start result = 0.\n\nWHY: 0 is the identity element for XOR. Any number XORed with 0 is unchanged (x ^ 0 = x). Starting at 0 lets us accumulate the running XOR without a special case for the first element.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 0, result: 0, action: 'Start: XOR = 0.' },
    },
    {
      id: 1,
      title: 'Process 4 → result = 0 ^ 4 = 4',
      explanation: '4 has no pair yet, so it survives in the running XOR.\n\nBinary: 000 ^ 100 = 100 = 4.\n\nWHY: The first element always survives because there is nothing to cancel it against yet.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 1, result: 4, action: '0 ^ 4 = 4.' },
    },
    {
      id: 2,
      title: 'Process 1 → result = 4 ^ 1 = 5',
      explanation: 'Binary: 100 ^ 001 = 101 = 5.\n\nWHY: Neither 4 nor 1 has been paired yet, so both bits survive.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 2, result: 5, action: '4 ^ 1 = 5.' },
    },
    {
      id: 3,
      title: 'Process 2 → result = 5 ^ 2 = 7',
      explanation: 'Binary: 101 ^ 010 = 111 = 7.\n\nWHY: 4, 1, and 2 are all unpaired — all their bits survive.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 3, result: 7, action: '5 ^ 2 = 7.' },
    },
    {
      id: 4,
      title: 'Process 1 again → 1 ^ 1 CANCELS',
      explanation: 'result = 7 ^ 1 = 6.\nBinary: 111 ^ 001 = 110 = 6.\n\nWHY: This is the FIRST cancellation. The bit that 1 contributed in step 2 is now zeroed out because 1 ^ 1 = 0. The duplicate "1" pair is eliminated.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 4, result: 6, action: '7 ^ 1 = 6  ← 1 cancels itself.' },
    },
    {
      id: 5,
      title: 'Process 2 again → 2 ^ 2 CANCELS',
      explanation: 'result = 6 ^ 2 = 4.\nBinary: 110 ^ 010 = 100 = 4.\n\nWHY: The second cancellation. Now both duplicate pairs (1,1) and (2,2) have been neutralized. Only the unpaired 4 survives.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 5, result: 4, action: '6 ^ 2 = 4  ← 2 cancels itself.' },
    },
    {
      id: 6,
      title: 'Return 4 — the unique survivor',
      explanation: 'Every element with even frequency contributed 0 to the final result. The lone element with odd frequency (4) is the answer.\n\nReturn result = 4.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 5, result: 4, action: 'Done. Single number = 4.', found: true },
    },
  ],

  javaCode: `public class SingleNumber {
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int num : nums) {
            result ^= num;
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'int result = 0;', note: '0 is the XOR identity — safe starting value.' },
    { line: 'result ^= num;', note: 'Accumulate XOR. Duplicate values cancel pairwise.' },
    { line: 'return result;', note: 'The unpaired (odd-frequency) element survives.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Single pass, one integer of state.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Frequency Map, then find the key with count 1. Correct but uses O(N) space — violates the O(1) space constraint that the problem usually implies.',
  },

  commonMistakes: [
    { title: 'Using OR (|) instead of XOR (^)', detail: 'OR does NOT cancel duplicates: 1 | 1 = 1. Must use XOR: 1 ^ 1 = 0.' },
    { title: 'JS 32-bit truncation on large inputs', detail: 'JS converts operands to 32-bit signed ints. If inputs exceed 2^31 - 1, use BigInt or verify problem bounds.' },
    { title: 'Assuming XOR works when "others appear 3 times"', detail: 'That is Single Number II — requires tracking ones/twos bits, not simple XOR.' },
  ],

  variants: [
    { name: 'Single Number II', signal: 'others appear 3 times', technique: 'Track two states: ones and twos. Update: ones = (ones ^ num) & ~twos; twos = (twos ^ num) & ~ones.' },
    { name: 'Single Number III', signal: 'two unique numbers, rest appear twice', technique: 'XOR all → get diff. Extract lowest set bit: diff & -diff. Partition into two groups, XOR each.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Single Number', url: 'https://leetcode.com/problems/single-number/', variantOf: 'base' },
    { level: 'Medium', title: 'Single Number II', url: 'https://leetcode.com/problems/single-number-ii/', variantOf: 'others-appear-3x' },
    { level: 'Medium', title: 'Single Number III', url: 'https://leetcode.com/problems/single-number-iii/', variantOf: 'two-singles' },
  ],

  quickRevision: [
    'a ^ a = 0, a ^ 0 = a',
    'XOR all elements in one pass.',
    'Order does not matter.',
    'If "others appear 3x" → not this pattern.',
  ],
};

// ============================================================
// NUMBER OF 1 BITS — Bit Counting Family
// ============================================================
export const numberOf1Bits = {
  id: 'number-of-1-bits',
  patternId: 'bit-manipulation',
  title: 'Number of 1 Bits',
  subtitle: "Brian Kernighan's Algorithm",
  type: 'number-of-1-bits',
  difficulty: 'Easy',

  intuitionFamily: 'bit-counting',

  coreConcept: {
    what: 'Count how many 1-bits (set bits) are in the binary representation of a number.',
    why: 'The operation n & (n - 1) clears the LOWEST set bit in one step. Every iteration removes exactly one 1, so the loop runs exactly as many times as there are set bits (not 32).',
    when: '"Hamming weight", "popcount", "count set bits", "number of 1s", or "power of two" (a single application of the same primitive).',
    properties: [
      'O(k) where k = number of set bits — faster than scanning all 32 bits.',
      'Worst case O(32) = O(1) for 32-bit integers.',
      'Core primitive: n & (n - 1) clears the lowest set bit.',
      'Family: Bit Counting (Power of Two is the ONE-STEP version of this).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Number of 1 bits" / "Hamming weight" / "popcount".',
      '"Count set bits".',
      '"Power of two" → single application of n & (n-1).',
      '"Hamming distance" → XOR two numbers, then count set bits.',
    ],
    exclusions: [
      '🚫 "Count bits for EVERY number 0..N" → Counting Bits (Bit DP), not this single-number version.',
      '🚫 "Count 1s in binary STRING" → just use split("1").length - 1; no bit trick needed.',
    ],
    inputs: ['Integer (32-bit in typical problems)'],
    constraints: ['O(1) time when input is 32-bit', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Setup — N = 11 (binary 1011)',
      explanation: 'N = 11 → binary 1011 → three 1-bits.\nCount = 0.\n\nWHY: We will repeatedly strip the RIGHTMOST 1-bit until N becomes 0. Each strip = one set bit counted.',
      state: { num: 11, binary: '1011', count: 0, action: 'Start: N = 11 (1011), count = 0.' },
    },
    {
      id: 1,
      title: 'N - 1 = 10 (binary 1010)',
      explanation: 'Why does N-1 matter? Subtracting 1 from N flips the LOWEST set bit to 0 and turns all 0s to its right into 1s.\n\n11 = 1011\n     -1 → 1010 (10)  ← lowest 1 (at 2^0) flipped to 0',
      state: { num: 10, binary: '1010', count: 0, action: 'N - 1 = 10 (1010).' },
    },
    {
      id: 2,
      title: 'N & (N - 1) clears the lowest 1-bit',
      explanation: '11 & 10 = 1011 & 1010 = 1010 = 10.\nCount = 1.\n\nWHY: AND-ing with N-1 wipes out exactly that flipped bit; all higher bits are unchanged. One 1-bit is gone. The number of 1-bits decreased by exactly 1.',
      state: { num: 10, binary: '1010', count: 1, action: '11 & 10 = 10  ← 1 bit cleared. Count = 1.' },
    },
    {
      id: 3,
      title: 'N = 10 (1010), N - 1 = 9 (1001)',
      explanation: 'The new lowest set bit is at 2^1.\nSubtracting 1 flips that bit to 0 and turns trailing 0s into 1s.\n\n10 = 1010\n     -1 → 1001 (9)',
      state: { num: 9, binary: '1001', count: 1, action: '10 - 1 = 9 (1001).' },
    },
    {
      id: 4,
      title: 'N & (N - 1) clears 2nd 1-bit',
      explanation: '10 & 9 = 1010 & 1001 = 1000 = 8.\nCount = 2.\n\nWHY: Again one set bit vanished. Loop invariant: each iteration reduces popcount by exactly 1.',
      state: { num: 8, binary: '1000', count: 2, action: '10 & 9 = 8  ← 2nd bit cleared. Count = 2.' },
    },
    {
      id: 5,
      title: 'N = 8 (1000), N - 1 = 7 (0111)',
      explanation: 'The only remaining set bit is at 2^3.\nSubtracting 1 flips it to 0 and turns the three trailing 0s into 1s.\n\n8 = 1000\n    -1 → 0111 (7)',
      state: { num: 7, binary: '0111', count: 2, action: '8 - 1 = 7 (0111).' },
    },
    {
      id: 6,
      title: 'N & (N - 1) → 0, final bit cleared',
      explanation: '8 & 7 = 1000 & 0111 = 0000 = 0.\nCount = 3.\n\nWHY: Now N is 0 — no set bits remain. The while loop terminates.',
      state: { num: 0, binary: '0000', count: 3, action: '8 & 7 = 0  ← final bit cleared. Count = 3.' },
    },
    {
      id: 7,
      title: 'Return Count = 3',
      explanation: 'Total set bits in 11 = 3. Loop ran 3 times — exactly the popcount.\n\nBONUS: This is why the algorithm is O(number of 1 bits), not O(32).',
      state: { num: 0, binary: '0000', count: 3, action: 'Done. Total 1 bits = 3.', found: true },
    },
  ],

  javaCode: `public class NumberOf1Bits {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1); // clear the lowest set bit
            count++;
        }
        return count;
    }
}`,

  javaExplanation: [
    { line: 'while (n != 0)', note: 'Loop exactly popcount(n) times.' },
    { line: 'n = n & (n - 1);', note: 'Wipes out the lowest set bit — 1 bit per iteration.' },
    { line: 'count++;', note: 'Increment for each cleared bit.' },
  ],

  complexity: {
    time: 'O(k) where k = popcount(n); O(1) for 32-bit ints',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'At most 32 iterations because n has at most 32 bits.',
  },

  bruteForce: {
    time: 'O(32)',
    space: 'O(1)',
    note: 'Shift right repeatedly and check `n & 1`. Always 32 iterations; slower when popcount is low.',
  },

  commonMistakes: [
    { title: 'Using n >> 1 loop instead of n & (n-1)', detail: 'Works but always 32 iterations. n & (n-1) runs popcount(n) times — better.' },
    { title: 'Java: using >> on a negative int', detail: 'Negative ints have infinite leading 1s under >>. Use >>> (unsigned shift) or n & (n-1) which terminates when n == 0.' },
    { title: 'JS: unsigned 32-bit input truncated to signed', detail: 'JS stores 32-bit ints as SIGNED. If n = 4294967295, JS sees -1. Fix: `n = n >>> 0` before processing.' },
  ],

  variants: [
    { name: 'Power of Two', signal: 'n > 0 and (n & (n - 1)) === 0', technique: 'ONE application of n & (n - 1). If result is 0, n has exactly one set bit → power of two.' },
    { name: 'Power of Four', signal: 'power of two AND set bit is at an even position', technique: 'n > 0 && (n & (n-1)) === 0 && (n & 0x55555555) !== 0.' },
    { name: 'Hamming Distance', signal: 'count positions where two numbers differ', technique: 'XOR the two numbers, then popcount the result.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/', variantOf: 'base' },
    { level: 'Easy', title: 'Hamming Distance', url: 'https://leetcode.com/problems/hamming-distance/', variantOf: 'xor-then-count' },
    { level: 'Easy', title: 'Power of Two', url: 'https://leetcode.com/problems/power-of-two/', variantOf: 'single-step' },
    { level: 'Easy', title: 'Power of Four', url: 'https://leetcode.com/problems/power-of-four/', variantOf: 'even-bit-mask' },
  ],

  quickRevision: [
    'Core primitive: n & (n - 1) clears lowest set bit.',
    'Loop runs popcount(n) times.',
    'Power of Two = ONE step: (n & (n-1)) === 0 && n > 0.',
    'Hamming distance = popcount(a ^ b).',
  ],
};

// ============================================================
// COUNTING BITS — Bit DP Family
// ============================================================
export const countingBits = {
  id: 'counting-bits',
  patternId: 'bit-manipulation',
  title: 'Counting Bits',
  subtitle: 'Bit DP',
  type: 'counting-bits',
  difficulty: 'Easy',

  intuitionFamily: 'bit-dp',

  coreConcept: {
    what: 'Return an array where dp[i] = popcount(i) for every i in [0, n].',
    why: 'Naive: popcount each i separately → O(N log N). DP: dp[i] = dp[i >> 1] + (i & 1). The bit-count of i is the bit-count of i/2 plus the LSB of i. Every value is computed in O(1) from an already-computed value.',
    when: '"For every number from 0 to N, count the bits" — the phrase "every number" or "return an array" is the signal that this is DP, NOT a single popcount.',
    properties: [
      'O(N) time — each dp[i] computed once.',
      'O(N) space for the answer array.',
      'Recurrence: dp[i] = dp[i >> 1] + (i & 1).',
      'Family: Bit DP (NOT bit counting of a single number).',
    ],
  },

  patternRecognition: {
    clues: [
      '"For every number from 0 to N".',
      '"Return an array of Hamming weights".',
      '"Count bits for a range".',
      'N can be large (10^5+) → rules out per-number popcount.',
    ],
    exclusions: [
      '🚫 "Count set bits of ONE number" → Number of 1 Bits (Brian Kernighan), not this.',
      '🚫 "Numbers with exactly K set bits in [0, N]" → Digit DP, not this 1D recurrence.',
    ],
    inputs: ['Integer N (>= 0)'],
    constraints: ['O(N) time is expected — O(N log N) is too slow for large N'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize DP array (size n + 1)',
      explanation: 'N = 5 → dp has size 6 (indices 0..5), all zeros.\ndp[0] = 0 because 0 has zero 1-bits.\n\nWHY: dp[i] will hold popcount(i). The recurrence needs dp[i >> 1], so we build left to right — every dependency is already computed.',
      state: { dp: [0, 0, 0, 0, 0, 0], currentIdx: 0, action: 'Init dp[0..5] = 0.' },
    },
    {
      id: 1,
      title: 'i = 1: dp[1] = dp[0] + (1 & 1) = 0 + 1 = 1',
      explanation: '1 = 001 in binary.\n1 >> 1 = 0 → dp[0] = 0.\n1 & 1 = 1 (LSB is 1).\n\nWHY: Number 1 is just 0 shifted left with a 1 appended — so it has 1 more set bit than 0.',
      state: { dp: [0, 1, 0, 0, 0, 0], currentIdx: 1, action: 'dp[1] = dp[0] + 1 = 1.' },
    },
    {
      id: 2,
      title: 'i = 2: dp[2] = dp[1] + (2 & 1) = 1 + 0 = 1',
      explanation: '2 = 010.\n2 >> 1 = 1 → dp[1] = 1.\n2 & 1 = 0 (LSB is 0).\n\nWHY: 2 is 1 shifted left — shifting left does NOT change the set-bit count. So popcount(2) = popcount(1) = 1.',
      state: { dp: [0, 1, 1, 0, 0, 0], currentIdx: 2, action: 'dp[2] = dp[1] + 0 = 1.' },
    },
    {
      id: 3,
      title: 'i = 3: dp[3] = dp[1] + (3 & 1) = 1 + 1 = 2',
      explanation: '3 = 011.\n3 >> 1 = 1 → dp[1] = 1.\n3 & 1 = 1 (LSB is 1).\n\nWHY: 3 is 1 shifted left PLUS a new 1-bit at the end. So popcount(3) = popcount(1) + 1 = 2.',
      state: { dp: [0, 1, 1, 2, 0, 0], currentIdx: 3, action: 'dp[3] = dp[1] + 1 = 2.' },
    },
    {
      id: 4,
      title: 'i = 4: dp[4] = dp[2] + (4 & 1) = 1 + 0 = 1',
      explanation: '4 = 100.\n4 >> 1 = 2 → dp[2] = 1.\n4 & 1 = 0.\n\nWHY: 4 is 2 shifted left → same popcount as 2.',
      state: { dp: [0, 1, 1, 2, 1, 0], currentIdx: 4, action: 'dp[4] = dp[2] + 0 = 1.' },
    },
    {
      id: 5,
      title: 'i = 5: dp[5] = dp[2] + (5 & 1) = 1 + 1 = 2',
      explanation: '5 = 101.\n5 >> 1 = 2 → dp[2] = 1.\n5 & 1 = 1 (LSB is 1).\n\nWHY: 5 is 2 shifted left plus 1.',
      state: { dp: [0, 1, 1, 2, 1, 2], currentIdx: 5, action: 'dp[5] = dp[2] + 1 = 2.' },
    },
    {
      id: 6,
      title: 'Return [0, 1, 1, 2, 1, 2]',
      explanation: 'Final DP array contains the popcount for every number 0..5.\n\nVerification: 0→0, 1→1, 2→1, 3→2, 4→1, 5→2. ✓',
      state: { dp: [0, 1, 1, 2, 1, 2], currentIdx: 5, action: 'Done. Result = [0, 1, 1, 2, 1, 2].', found: true },
    },
  ],

  javaCode: `public class CountingBits {
    public int[] countBits(int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            dp[i] = dp[i >> 1] + (i & 1);
        }
        return dp;
    }
}`,

  javaExplanation: [
    { line: 'int[] dp = new int[n + 1];', note: 'Array for answers; dp[0] = 0 implicitly.' },
    { line: 'dp[i] = dp[i >> 1] + (i & 1);', note: 'Bit DP recurrence: popcount(i) = popcount(i/2) + LSB.' },
    { line: '(i & 1)', note: '1 if i is odd, 0 if even — the new LSB.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'One pass over 0..N, one O(1) lookup per i.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(N)',
    note: 'For each i, run popcount (O(log N)). Correct but unnecessarily slow.',
  },

  commonMistakes: [
    { title: 'Confusing with Number of 1 Bits', detail: 'Counting Bits is DP over 0..N. Number of 1 Bits is popcount of a single number. Different trigger phrases.' },
    { title: 'Using i / 2 instead of i >> 1', detail: 'Works for non-negative ints, but i >> 1 is the idiomatic bit form and faster.' },
    { title: 'Forgetting to allocate size n + 1', detail: 'dp[n] needs an entry; size n would throw off-by-one.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Counting Bits', url: 'https://leetcode.com/problems/counting-bits/', variantOf: 'base' },
    { level: 'Medium', title: 'Numbers With Same Consecutive Differences', url: 'https://leetcode.com/problems/numbers-with-same-consecutive-differences/', variantOf: 'related-dp' },
  ],

  quickRevision: [
    'dp[i] = dp[i >> 1] + (i & 1)',
    'Start loop from i = 1; dp[0] = 0.',
    'Trigger: "for every number 0..N".',
    'Not the same as "count 1 bits of a single number".',
  ],
};

// ============================================================
// REVERSE BITS — Bit Rearrangement Family
// ============================================================
export const reverseBits = {
  id: 'reverse-bits',
  patternId: 'bit-manipulation',
  title: 'Reverse Bits',
  subtitle: 'Mirror a 32-bit integer',
  type: 'reverse-bits',
  difficulty: 'Easy',

  intuitionFamily: 'bit-rearrangement',

  coreConcept: {
    what: 'Reverse the bits of a 32-bit unsigned integer.',
    why: 'Extract the LSB of the input one bit at a time and place it into the output from LEFT to RIGHT. Each step: shift result left (make room), OR in the current LSB, shift input right (discard used bit). 32 iterations = 32 bits mirrored.',
    when: '"Reverse bits of a 32-bit integer", "mirror the binary representation", "bit-level reversal".',
    properties: [
      'Exactly 32 iterations — one per bit position.',
      'Each iteration: result <<= 1; result |= (n & 1); n >>>= 1.',
      'O(1) time and O(1) space.',
      'Family: Bit Rearrangement.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Reverse bits of a 32-bit integer".',
      '"Mirror the binary representation".',
      '"Complement of base-10 integer" → related (flip bits).',
    ],
    exclusions: [
      '🚫 "Reverse digits of an integer" → NOT bit reversal. Use arithmetic (% 10, / 10).',
      '🚫 "Reverse a string" → NOT bits. Use two pointers.',
    ],
    inputs: ['32-bit unsigned integer'],
    constraints: ['Fixed 32-bit width', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Setup — input n = 43261596',
      explanation: 'Input n = 43261596 → binary 00000010100101000001111010011100.\nGoal: reverse those 32 bits → 964176192 (00111001011110000010100101000000).\n\nStrategy: iterate exactly 32 times. Each iteration:\n  1. result <<= 1        ← make room for next bit (from right)\n  2. result |= (n & 1)   ← append current LSB of n\n  3. n >>>= 1            ← discard used LSB, move to next bit\n\nWHY: The bits of n are read RIGHT-TO-LEFT; result is built LEFT-TO-RIGHT. That mirroring is the entire point.',
      state: { n: 43261596, result: 0, iteration: 0, action: 'Init: result = 0, will run 32 iterations.' },
    },
    {
      id: 1,
      title: 'Iteration 1 — extract LSB (bit 0)',
      explanation: 'LSB = n & 1 = 0.\nresult = (0 << 1) | 0 = 0.\nn >>>= 1 → 21630798.\n\nWHY: The rightmost bit of n (0) becomes the leftmost bit being placed into result.',
      state: { n: 21630798, result: 0, iteration: 1, action: 'bit = 0 → result = 0; n >>>= 1.' },
    },
    {
      id: 2,
      title: 'Iteration 2 — extract bit 1',
      explanation: 'LSB = 0.\nresult = (0 << 1) | 0 = 0.\nn >>>= 1 → 10815399.',
      state: { n: 10815399, result: 0, iteration: 2, action: 'bit = 0 → result = 0; n >>>= 1.' },
    },
    {
      id: 3,
      title: 'Iteration 3 — extract bit 2 (first 1-bit)',
      explanation: 'LSB = 10815399 & 1 = 1.\nresult = (0 << 1) | 1 = 1.\nn >>>= 1 → 5407699.\n\nWHY: First 1-bit. result now has its low bit set — this 1 will end up in the HIGH bits of the final result after 29 more left-shifts.',
      state: { n: 5407699, result: 1, iteration: 3, action: 'bit = 1 → result = 1; n >>>= 1.' },
    },
    {
      id: 4,
      title: 'Iterations 4–32 — repeat for all remaining bits',
      explanation: 'Each iteration: shift result left to make room, OR in current LSB, shift n right.\n\nWhy exactly 32? Because the input is 32 bits wide. Even if n becomes 0 early, remaining 0 bits still need to be placed in the high positions of result — otherwise the output would be right-aligned instead of left-aligned.\n\nAfter 32 iterations:\n  result = 964176192\n  binary = 00111001011110000010100101000000 ✓',
      state: { n: 0, result: 964176192, iteration: 32, action: 'All 32 bits processed. Result = 964176192.', found: true },
    },
  ],

  javaCode: `public class Solution {
    public int reverseBits(int n) {
        int result = 0;
        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1);
            n >>>= 1;  // unsigned right shift — critical
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'result = (result << 1) | (n & 1);', note: 'Shift result left (make room), OR in current LSB of n.' },
    { line: 'n >>>= 1;', note: 'UNSIGNED right shift. Regular >> would sign-extend negative ints.' },
    { line: 'for (int i = 0; i < 32; i++)', note: 'Exactly 32 iterations — mirrors all 32 bit positions.' },
  ],

  complexity: {
    time: 'O(1)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Fixed 32 iterations.',
  },

  bruteForce: {
    time: 'O(32)',
    space: 'O(32)',
    note: 'Convert to binary string, reverse, parse back — same complexity, slower constant factor.',
  },

  commonMistakes: [
    { title: 'Using >> instead of >>> in Java', detail: 'Java >> sign-extends negatives (fills with 1s). For bit reversal you MUST use >>> to treat the input as unsigned.' },
    { title: 'Looping fewer than 32 times', detail: 'Even if n reaches 0 early, remaining 0s must be shifted into high positions. Loop exactly 32 times.' },
    { title: 'JS: forgetting >>> 0 on the output', detail: 'JS treats results as signed. If the high bit is set, the result is a negative number. Use `>>> 0` to normalize to unsigned 32-bit.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Reverse Bits', url: 'https://leetcode.com/problems/reverse-bits/', variantOf: 'base' },
    { level: 'Easy', title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/', variantOf: 'related' },
    { level: 'Easy', title: 'Complement of Base 10 Integer', url: 'https://leetcode.com/problems/complement-of-base-10-integer/', variantOf: 'flip-not-reverse' },
  ],

  quickRevision: [
    'Loop 32 times.',
    'result = (result << 1) | (n & 1)',
    'n >>>= 1  (use UNSIGNED shift)',
    'Return result >>> 0  (unsigned in JS)',
  ],
};

// ============================================================
// MISSING NUMBER — XOR Cancellation Family
// ============================================================
export const missingNumber = {
  id: 'missing-number',
  patternId: 'bit-manipulation',
  title: 'Missing Number',
  subtitle: 'XOR indices against values',
  type: 'missing-number',
  difficulty: 'Easy',

  intuitionFamily: 'xor-cancellation',

  coreConcept: {
    what: 'Given n distinct numbers in [0, n], find the one missing number.',
    why: 'XOR every index 0..n-1 with every value nums[i], and also seed with n (the index that has no corresponding array value). Every number that appears as BOTH an index and a value cancels (x ^ x = 0). The lone survivor is the missing number.',
    when: '"Missing number in [0, n]" — with the constraint that the range is exactly 0..n and there are n elements.',
    properties: [
      'O(N) time, O(1) space — better than sorting O(N log N) or HashSet O(N).',
      'Uses XOR cancellation: paired index/value cancel.',
      'Seed with n because index n has no element to pair with.',
      'Family: XOR Cancellation (same family as Single Number).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Missing number in range [0, n]".',
      '"Array has n elements, values are from 0 to n, one missing".',
      '"Numbers are distinct" (required for XOR to work — duplicates would break it).',
    ],
    exclusions: [
      '🚫 "Find the DUPLICATE number" (single duplicate, no missing) → Floyd cycle detection, NOT XOR.',
      '🚫 Range is NOT [0, n] (e.g., [1, n+1]) → XOR approach still works but shift bounds carefully.',
      '🚫 Multiple missing numbers → use cycle sort or HashSet, not XOR.',
    ],
    inputs: ['Array of n distinct integers, each in [0, n]'],
    constraints: ['O(N) time', 'O(1) space — forces XOR or sum approach'],
  },

  steps: [
    {
      id: 0,
      title: 'Setup — nums = [3, 0, 1], n = 3',
      explanation: 'Range is [0, 3]. Array has 3 elements → missing exactly 1 value.\nExpected answer: 2.\n\nStrategy: seed result = n (which is 3). Why? Because the loop visits indices 0..n-1 only — index n is never touched by the loop, so we pre-XOR it in here.\n\nWHY: Every number in [0, n] should appear either as an index OR as a value (or both). The missing value appears as an index (i = missing value) but NOT as any nums[j]. So XOR of all indices ^ XOR of all values = missing value.',
      state: { array: [3, 0, 1], result: 3, currentIdx: 0, action: 'Init: result = n = 3.' },
    },
    {
      id: 1,
      title: 'i = 0: XOR index 0 with nums[0] = 3',
      explanation: 'result = 3 ^ 0 ^ 3 = 0.\n\nBreakdown:\n  3 ^ 0 = 3  (XOR with 0 is identity)\n  3 ^ 3 = 0  (3 and 3 cancel — the value 3 pairs with the seed 3)\n\nWHY: The value 3 appears in the array, and we pre-seeded index 3 via result=n. Both are now cancelled.',
      state: { array: [3, 0, 1], result: 0, currentIdx: 1, action: 'result = 3 ^ 0 ^ 3 = 0  ← 3 cancels.' },
    },
    {
      id: 2,
      title: 'i = 1: XOR index 1 with nums[1] = 0',
      explanation: 'result = 0 ^ 1 ^ 0 = 1.\n\nBreakdown:\n  0 ^ 1 = 1\n  1 ^ 0 = 1  (0 is unchanged)\n\nState: index 1 is added, value 0 is added. Neither cancels yet.',
      state: { array: [3, 0, 1], result: 1, currentIdx: 2, action: 'result = 0 ^ 1 ^ 0 = 1.' },
    },
    {
      id: 3,
      title: 'i = 2: XOR index 2 with nums[2] = 1',
      explanation: 'result = 1 ^ 2 ^ 1 = 2.\n\nBreakdown:\n  1 ^ 2 = 3\n  3 ^ 1 = 2  (the 1 from index adds, the 1 from value cancels: 1 ^ 1 = 0)\n\nWHY: Value 1 pairs with index 1 (which was XORed in step 2). They cancel. What remains is 2 — the missing number.',
      state: { array: [3, 0, 1], result: 2, currentIdx: 3, action: 'result = 1 ^ 2 ^ 1 = 2  ← 1 cancels.' },
    },
    {
      id: 4,
      title: 'Return result = 2 (the missing number)',
      explanation: 'Every number that appeared as BOTH an index and an array value has cancelled:\n  - 0: index 0 (step 1) and value 0 (step 2) → cancelled ✓\n  - 1: index 1 (step 2) and value 1 (step 3) → cancelled ✓\n  - 3: seeded in step 0 and value 3 (step 1) → cancelled ✓\n  - 2: index 2 (step 3) but NO value 2 anywhere → survives ✓\n\nReturn 2 — the missing number.',
      state: { array: [3, 0, 1], result: 2, currentIdx: 3, action: 'Done. Missing number = 2.', found: true },
    },
  ],

  javaCode: `public class Solution {
    public int missingNumber(int[] nums) {
        int result = nums.length; // seed index n
        for (int i = 0; i < nums.length; i++) {
            result ^= i ^ nums[i];
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'int result = nums.length;', note: 'Seed with index n — the only index with no array counterpart.' },
    { line: 'result ^= i ^ nums[i];', note: 'XOR index i and value nums[i] together. Paired entries cancel.' },
    { line: 'return result;', note: 'Only the value that appeared as index but NOT as a value survives.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Single pass, one integer of state.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'HashSet of all values, scan 0..n for the missing one. O(N) space.',
  },

  commonMistakes: [
    { title: 'Forgetting to seed result = n', detail: 'Loop only covers indices 0..n-1. Index n needs to be in the XOR — seed it in result.' },
    { title: 'Using sum formula for large n', detail: 'n*(n+1)/2 - sum can overflow 32-bit ints. XOR never overflows. Safe for all n within the operator range.' },
    { title: 'Confusing with Find the Duplicate', detail: 'Find Duplicate = Floyd cycle detection. Missing Number = XOR. Different patterns.' },
  ],

  variants: [
    { name: 'XOR from L to R', signal: 'find XOR of all numbers in range [L, R]', technique: 'prefixXor(R) ^ prefixXor(L-1), where prefixXor(n) follows a 4-cycle based on n % 4.' },
    { name: 'Missing Number variant (range [1, n+1])', signal: 'values from 1 to n+1 instead of 0 to n', technique: 'Same approach but seed result = 0 and XOR i+1 instead of i.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Missing Number', url: 'https://leetcode.com/problems/missing-number/', variantOf: 'base' },
    { level: 'Medium', title: 'Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/', variantOf: 'NOT-xor-floyd' },
    { level: 'Medium', title: 'XOR from L to R', url: 'https://www.geeksforgeeks.org/find-xor-of-numbers-in-range-l-to-r/', variantOf: 'xor-prefix' },
  ],

  quickRevision: [
    'result = n  (seed index n)',
    'XOR every index with every value: result ^= i ^ nums[i]',
    'Paired entries cancel; missing value survives.',
    'NOT the same as Find Duplicate (that uses Floyd).',
  ],
};

// ============================================================
// POWER OF TWO — Single-Step Bit Counting (Companion)
// ============================================================
export const powerOfTwo = {
  id: 'power-of-two',
  patternId: 'bit-manipulation',
  title: 'Power of Two',
  subtitle: 'One-Step Bit Counting',
  type: 'power-of-two',
  difficulty: 'Easy',

  intuitionFamily: 'bit-counting',

  coreConcept: {
    what: 'Determine if a number is a power of 2.',
    why: 'A power of two has EXACTLY ONE set bit (1=001, 2=010, 4=100, 8=1000). So popcount(n) == 1. Number of 1 Bits already told us that n & (n - 1) removes ONE set bit. Therefore: after ONE application, if the result is 0, n had exactly one set bit → power of two.',
    when: '"Is n a power of 2?" or "Does n have exactly one set bit?"',
    properties: [
      'O(1) time, O(1) space.',
      'Formula: n > 0 && (n & (n - 1)) === 0.',
      'Special case: n = 0 is NOT a power of two (0 has no set bits).',
      'Family: Bit Counting (ONE-STEP version of Number of 1 Bits).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Check if n is a power of two".',
      '"Does n have exactly one set bit?"',
      '"Is n divisible by 2 repeatedly until 1?" — the iterative version of this.',
    ],
    exclusions: [
      '🚫 "Power of three / four" → separate checks. Power of four needs the odd-bit mask.',
      '🚫 n <= 0 → not a power of two (formula must check n > 0 first).',
    ],
    inputs: ['Integer n'],
    constraints: ['O(1) time'],
  },

  steps: [
    {
      id: 0,
      title: 'Setup — check n = 16 (binary 10000)',
      explanation: '16 = 10000 → ONE set bit → IS a power of two.\n\nFormula: n > 0 && (n & (n - 1)) === 0.\n\nWHY: A power of two has exactly one 1-bit. n & (n - 1) removes exactly one 1-bit. If it removes the only 1-bit, result is 0.',
      state: { num: 16, binary: '10000', count: 0, action: 'Test: n = 16 (10000). Check (n & (n-1)) === 0.' },
    },
    {
      id: 1,
      title: 'Check n > 0',
      explanation: '16 > 0 ✓. \n\nWHY: 0 is NOT a power of two — even though (0 & -1) happens to be 0, 0 has no set bits at all. Guard with n > 0 first.',
      state: { num: 16, binary: '10000', count: 0, action: 'n > 0 ✓.' },
    },
    {
      id: 2,
      title: 'Compute n - 1 = 15 (binary 01111)',
      explanation: '16 - 1 = 15 = 01111.\n\nWHY: Subtracting 1 from a power of two flips the ONLY 1-bit to 0 and all bits below it to 1. This is unique to powers of two.',
      state: { num: 15, binary: '01111', count: 0, action: 'n - 1 = 15 (01111).' },
    },
    {
      id: 3,
      title: 'n & (n - 1) = 0 → POWER OF TWO ✓',
      explanation: '16 & 15 = 10000 & 01111 = 00000 = 0.\n\nWHY: The AND zeroed out the only set bit. Result is 0 → n had exactly ONE set bit → IS a power of two.\n\nReturn true.',
      state: { num: 16, binary: '10000', count: 1, action: '16 & 15 = 0 → POWER OF TWO ✓', found: true },
    },
  ],

  javaCode: `public class Solution {
    public boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
}`,

  javaExplanation: [
    { line: 'n > 0', note: 'Excludes 0 and negatives.' },
    { line: '(n & (n - 1)) == 0', note: 'One application of the bit-counting primitive. If result is 0, n had exactly one set bit.' },
  ],

  complexity: {
    time: 'O(1)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Single arithmetic and bitwise operation.',
  },

  bruteForce: {
    time: 'O(log n)',
    space: 'O(1)',
    note: 'Repeatedly divide by 2 until 1 or non-integer. Works but slower.',
  },

  commonMistakes: [
    { title: 'Forgetting n > 0 check', detail: '0 is NOT a power of two. Formula requires n > 0 guard.' },
    { title: 'Using division in a loop', detail: 'O(log n) instead of O(1). The bit trick is strictly better.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Power of Two', url: 'https://leetcode.com/problems/power-of-two/', variantOf: 'base' },
    { level: 'Easy', title: 'Power of Four', url: 'https://leetcode.com/problems/power-of-four/', variantOf: 'odd-bit-mask' },
  ],

  quickRevision: [
    'return n > 0 && (n & (n - 1)) === 0',
    'Power of two ⟺ exactly one set bit.',
    'One-step version of Number of 1 Bits.',
  ],
};

export const bitManipulationSubPatterns = [
  singleNumber,
  numberOf1Bits,
  countingBits,
  reverseBits,
  missingNumber,
  powerOfTwo,
];

export const bitManipulationOverview = {
  id: 'bit-manipulation',
  title: 'Bit Manipulation',
  subtitle: 'Four intuition families, one shared vocabulary',
  introduction: 'Bit Manipulation splits cleanly into FOUR intuition families. Instead of memorizing individual tricks, learn the family, then recognize which family a problem belongs to.',

  families: [
    {
      id: 'xor-cancellation',
      name: 'XOR Cancellation',
      signature: 'a ^ a = 0, a ^ 0 = a',
      patterns: ['Single Number', 'Missing Number', 'Single Number II/III'],
      trigger: '"appears once/twice/even-times", "missing", "unique", "odd occurring"',
    },
    {
      id: 'bit-counting',
      name: 'Bit Counting',
      signature: 'n & (n - 1) clears the lowest set bit',
      patterns: ['Number of 1 Bits', 'Power of Two'],
      trigger: '"set bits", "Hamming weight", "power of two"',
    },
    {
      id: 'bit-dp',
      name: 'Bit DP',
      signature: 'dp[i] = dp[i >> 1] + (i & 1)',
      patterns: ['Counting Bits'],
      trigger: '"for every number 0..N", "return an array of Hamming weights"',
    },
    {
      id: 'bit-rearrangement',
      name: 'Bit Rearrangement',
      signature: 'extract LSB → shift → OR',
      patterns: ['Reverse Bits', 'Complement of Base-10 Integer'],
      trigger: '"reverse bits", "mirror", "32-bit", "bit flip"',
    },
  ],

  coreConcept: {
    what: 'Using bitwise operators (AND, OR, XOR, NOT, shifts) to exploit properties of binary representation.',
    why: 'Bitwise operations are single CPU instructions. They can replace hash maps, sorting, or multi-pass scans — often with O(1) space.',
    when: 'The problem asks about "unique", "missing", "set bits", "power of", "reverse bits", or demands O(1) space on integer arrays.',
  },

  whenToUse: [
    'Problem mentions "unique / missing / odd occurring" with an O(1) space constraint → XOR Cancellation.',
    'Problem mentions "set bits / Hamming / power of two" → Bit Counting.',
    'Problem mentions "32-bit / mirror / reverse bits" → Bit Rearrangement.',
    'Problem asks for popcount of every number 0..N → Bit DP.',
  ],

  recognitionClues: [
    '🟢 STRONG: "single number", "appears once", "others appear twice" → XOR Cancellation',
    '🟢 STRONG: "missing number in [0, n]" → XOR Cancellation',
    '🟢 STRONG: "number of 1 bits", "Hamming weight", "popcount" → Bit Counting',
    '🟢 STRONG: "power of two" → Bit Counting (one-step)',
    '🟢 STRONG: "reverse bits", "mirror 32-bit" → Bit Rearrangement',
    '🟡 MEDIUM: "for every number from 0 to N, count bits" → Bit DP',
    '🟡 MEDIUM: "subsets / power set" → Bitmask enumeration',
    '🔴 EXCLUDE: "any duplicate / anagram / sum" → Hash or sort, not bits',
    '🔴 EXCLUDE: "find the duplicate" (single dup, no missing) → Floyd, not XOR',
    '🔴 EXCLUDE: "count bits in binary string" → string.split("1").length - 1',
  ],

  importantProperties: [
    'XOR (^): a ^ a = 0, a ^ 0 = a, commutative, associative.',
    'AND (&): (n & (n - 1)) clears the lowest set bit.',
    'AND (&): (n & (n - 1)) === 0 && n > 0 ⟺ power of two.',
    'AND (&): (n & 1) extracts LSB. (n & -n) extracts lowest set bit.',
    'OR (|): sets bits. Useful in "result |= (n & 1)" after shifting.',
    'Left shift (<<): multiply by 2. Make room for a new bit.',
    'Right shift (>>): divide by 2 — SIGNED, sign-extends negatives.',
    'Unsigned right shift (>>>): divide by 2 — UNSIGNED, fills with 0. Use for bit patterns.',
    'Bit DP: dp[i] = dp[i >> 1] + (i & 1).',
  ],

  comparison: [
    { subPattern: 'Single Number', family: 'XOR Cancellation', trigger: 'one odd, others even', time: 'O(N)', space: 'O(1)', jsNote: '32-bit truncation on large inputs' },
    { subPattern: 'Missing Number', family: 'XOR Cancellation', trigger: 'missing in [0, n]', time: 'O(N)', space: 'O(1)', jsNote: 'seed with n; do NOT confuse with Find Duplicate' },
    { subPattern: 'Number of 1 Bits', family: 'Bit Counting', trigger: 'set bits / Hamming weight', time: 'O(popcount)', space: 'O(1)', jsNote: 'unsigned input needs >>> 0' },
    { subPattern: 'Power of Two', family: 'Bit Counting', trigger: 'power of 2', time: 'O(1)', space: 'O(1)', jsNote: 'n > 0 guard mandatory' },
    { subPattern: 'Counting Bits', family: 'Bit DP', trigger: 'popcount for 0..N', time: 'O(N)', space: 'O(N)', jsNote: 'non-negative i safe with >> 1' },
    { subPattern: 'Reverse Bits', family: 'Bit Rearrangement', trigger: 'mirror 32-bit', time: 'O(32) = O(1)', space: 'O(1)', jsNote: 'use >>> for shift, >>> 0 on result' },
  ],

  commonMistakes: [
    { title: 'Operator precedence', detail: 'Bitwise ops bind LOWER than == / ===. Always parenthesize: `(n & 1) === 1` not `n & 1 === 1`.' },
    { title: 'JS 32-bit signed truncation', detail: 'All JS bitwise ops coerce operands to 32-bit SIGNED integers. Inputs outside [-(2^31), 2^31 - 1] silently truncate. Use BigInt or verify constraints.' },
    { title: 'Signed vs unsigned right shift', detail: '>> sign-extends negatives (fills with 1s). >>> fills with 0s. For bit-pattern problems use >>>.' },
    { title: 'Wrong family', detail: 'Counting Bits is Bit DP (loop 0..N). Number of 1 Bits is single-value bit counting. Different triggers, different code.' },
    { title: 'Exclusion blindness', detail: 'Not every "unique" or "duplicate" problem is XOR. "Find the Duplicate" is Floyd; "any duplicate" is Hash Set.' },
    { title: 'Forgetting >>> 0 in JS', detail: 'After computing a bit-reversed value, if the high bit is set, JS returns a negative number. Use `>>> 0` to normalize.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Single Number', url: 'https://leetcode.com/problems/single-number/' },
    { level: 'Easy', title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/' },
    { level: 'Easy', title: 'Counting Bits', url: 'https://leetcode.com/problems/counting-bits/' },
    { level: 'Easy', title: 'Reverse Bits', url: 'https://leetcode.com/problems/reverse-bits/' },
    { level: 'Easy', title: 'Missing Number', url: 'https://leetcode.com/problems/missing-number/' },
    { level: 'Easy', title: 'Power of Two', url: 'https://leetcode.com/problems/power-of-two/' },
    { level: 'Easy', title: 'Power of Four', url: 'https://leetcode.com/problems/power-of-four/' },
    { level: 'Easy', title: 'Hamming Distance', url: 'https://leetcode.com/problems/hamming-distance/' },
    { level: 'Medium', title: 'Single Number II', url: 'https://leetcode.com/problems/single-number-ii/' },
    { level: 'Medium', title: 'Single Number III', url: 'https://leetcode.com/problems/single-number-iii/' },
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Medium', title: 'Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
  ],
};

// ============================================================
// ATTACH IMPLEMENTATIONS (with JS added)
// ============================================================
attachImplementations(singleNumber, {
  pseudocode: `result ← 0
FOR each value in nums: result ← result XOR value
RETURN result`,
  python: `class Solution:
    def singleNumber(self, nums: list[int]) -> int:
        result = 0
        for value in nums:
            result ^= value
        return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int result = 0;
        for (int value : nums) result ^= value;
        return result;
    }
};`,
  java: `public class Solution {
    public int singleNumber(int[] nums) {
        int result = 0;
        for (int value : nums) {
            result ^= value;
        }
        return result;
    }
}`,
  javascript: `/**
 * @param {number[]} nums
 * @return {number}
 * ⚠ All JS bitwise ops coerce operands to 32-bit SIGNED ints.
 *   If any element exceeds |2^31 - 1|, results truncate — use BigInt.
 */
function singleNumber(nums) {
  let result = 0;
  for (const value of nums) {
    result ^= value;
  }
  return result;
}`,
});

attachImplementations(numberOf1Bits, {
  pseudocode: `count ← 0
WHILE n != 0:
    n ← n AND (n - 1)
    count ← count + 1
RETURN count`,
  python: `class Solution:
    def hammingWeight(self, n: int) -> int:
        count = 0
        while n:
            n &= n - 1
            count += 1
        return count`,
  cpp: `#include <cstdint>
using namespace std;

class Solution {
public:
    int hammingWeight(uint32_t n) {
        int count = 0;
        while (n) {
            n &= n - 1;
            count++;
        }
        return count;
    }
};`,
  java: `public class Solution {
    // You need to treat n as an unsigned value
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= n - 1; // clears the lowest set bit
            count++;
        }
        return count;
    }
}`,
  javascript: `/**
 * @param {number} n
 * @return {number}
 * ⚠ JS treats n as 32-bit SIGNED. If input is unsigned (e.g. 4294967295),
 *   normalize with \`n = n >>> 0\` before counting.
 */
function hammingWeight(n) {
  n = n >>> 0;  // normalize to unsigned 32-bit
  let count = 0;
  while (n !== 0) {
    n &= n - 1;  // clear lowest set bit
    count++;
  }
  return count;
}`,
});

attachImplementations(countingBits, {
  pseudocode: `dp ← array of N + 1 zeros
FOR i from 1 to N:
    dp[i] ← dp[i >> 1] + (i AND 1)
RETURN dp`,
  python: `class Solution:
    def countBits(self, n: int) -> list[int]:
        dp = [0] * (n + 1)
        for value in range(1, n + 1):
            dp[value] = dp[value >> 1] + (value & 1)
        return dp`,
  cpp: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> dp(n + 1, 0);
        for (int value = 1; value <= n; value++)
            dp[value] = dp[value >> 1] + (value & 1);
        return dp;
    }
};`,
  java: `public class Solution {
    public int[] countBits(int n) {
        int[] dp = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            dp[i] = dp[i >> 1] + (i & 1);
        }
        return dp;
    }
}`,
  javascript: `/**
 * @param {number} n
 * @return {number[]}
 * Non-negative i up to 2^31 - 1 is safe with >> 1.
 */
function countBits(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    dp[i] = dp[i >> 1] + (i & 1);
  }
  return dp;
}`,
});

attachImplementations(reverseBits, {
  pseudocode: `result ← 0
FOR i from 0 to 31:
    result ← result LEFT-SHIFT 1
    result ← result OR (n AND 1)
    n ← n RIGHT-SHIFT 1
RETURN result`,
  python: `class Solution:
    def reverseBits(self, n: int) -> int:
        result = 0
        for _ in range(32):
            result = (result << 1) | (n & 1)
            n >>= 1
        return result`,
  cpp: `#include <cstdint>
using namespace std;

class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        uint32_t result = 0;
        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1);
            n >>= 1;
        }
        return result;
    }
};`,
  java: `public class Solution {
    // you need treat n as an unsigned value
    public int reverseBits(int n) {
        int result = 0;
        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1);
            n >>>= 1; // unsigned right shift — important in Java
        }
        return result;
    }
}`,
  javascript: `/**
 * @param {number} n
 * @return {number}
 * ⚠ JS: use >>> (unsigned shift) — >> would sign-extend negative inputs.
 *   Use >>> 0 on the output to normalize back to unsigned 32-bit.
 */
function reverseBits(n) {
  n = n >>> 0;              // treat input as unsigned 32-bit
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;      // normalize to unsigned 32-bit
}`,
});

attachImplementations(missingNumber, {
  pseudocode: `result ← n
FOR i from 0 to n - 1:
    result ← result XOR i XOR nums[i]
RETURN result`,
  python: `class Solution:
    def missingNumber(self, nums: list[int]) -> int:
        result = len(nums)          # start with n
        for i, value in enumerate(nums):
            result ^= i ^ value     # cancel paired index and value
        return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int result = nums.size(); // start with n
        for (int i = 0; i < (int)nums.size(); i++) {
            result ^= i ^ nums[i];
        }
        return result;
    }
};`,
  java: `public class Solution {
    public int missingNumber(int[] nums) {
        int result = nums.length; // start with n
        for (int i = 0; i < nums.length; i++) {
            result ^= i ^ nums[i];
        }
        return result;
    }
}`,
  javascript: `/**
 * @param {number[]} nums
 * @return {number}
 * ⚠ JS: safe as long as n < 2^31. For larger n, use BigInt.
 */
function missingNumber(nums) {
  let result = nums.length;  // seed n
  for (let i = 0; i < nums.length; i++) {
    result ^= i ^ nums[i];
  }
  return result;
}`,
});

attachImplementations(powerOfTwo, {
  pseudocode: `IF n <= 0: RETURN false
RETURN (n AND (n - 1)) == 0`,
  python: `class Solution:
    def isPowerOfTwo(self, n: int) -> bool:
        return n > 0 and (n & (n - 1)) == 0`,
  cpp: `class Solution {
public:
    bool isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
};`,
  java: `public class Solution {
    public boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
}`,
  javascript: `/**
 * @param {number} n
 * @return {boolean}
 * ⚠ JS: for n up to 2^31 - 1, this is safe. Larger powers of two
 *   require BigInt (e.g., 2^32 = 4294967296 which isn't a valid 32-bit int).
 */
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}`,
});