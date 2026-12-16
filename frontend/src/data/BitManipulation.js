import { attachImplementations } from './attachImplementations';

// ============================================================
// SINGLE NUMBER — The XOR Trick
// ============================================================
export const singleNumber = {
  id: 'single-number',
  patternId: 'bit-manipulation',
  title: 'Single Number',
  subtitle: 'The XOR Trick',
  type: 'single-number',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Find the unique element in an array where every other element appears exactly twice.',
    why: 'The XOR operator (^) has a magical property: a ^ a = 0, and a ^ 0 = a. If we XOR all elements together, the duplicates cancel out, leaving only the unique number.',
    when: 'Finding a unique element, or when all other elements appear an even number of times.',
    properties: [
      'O(N) time, O(1) space.',
      'Order does not matter (commutative and associative).',
      'Bitwise XOR is the core operation.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find the single number".',
      '"Every element appears twice except for one".',
    ],
    inputs: ['Array of integers'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize XOR Result',
      explanation: 'We start with a running result of 0. The input array is [4, 1, 2, 1, 2]. WHY: 0 is the identity element for XOR. Any number XORed with 0 remains unchanged (x ^ 0 = x). This gives us a clean slate to start accumulating the XOR sum.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 0, result: 0, action: 'Start XOR = 0.' },
    },
    {
      id: 1,
      title: 'Process 4',
      explanation: 'We XOR the current result (0) with the first element (4). 0 ^ 4 = 4. In binary: 000 ^ 100 = 100. The running result is now 4.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 1, result: 4, action: '0 ^ 4 = 4.' },
    },
    {
      id: 2,
      title: 'Process 1',
      explanation: 'We XOR the current result (4) with the next element (1). 4 ^ 1 = 5. In binary: 100 ^ 001 = 101. The running result is now 5.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 2, result: 5, action: '4 ^ 1 = 5.' },
    },
    {
      id: 3,
      title: 'Process 2',
      explanation: 'We XOR the current result (5) with the next element (2). 5 ^ 2 = 7. In binary: 101 ^ 010 = 111. The running result is now 7.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 3, result: 7, action: '5 ^ 2 = 7.' },
    },
    {
      id: 4,
      title: 'Process 1 (Cancellation)',
      explanation: 'We XOR the current result (7) with the next element (1). 7 ^ 1 = 6. In binary: 111 ^ 001 = 110. WHY: Notice that the 1-bit from the previous step is now canceled out (1 ^ 1 = 0). The first instance of the duplicate "1" is neutralized.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 4, result: 6, action: '7 ^ 1 = 6. (1 cancels out)' },
    },
    {
      id: 5,
      title: 'Process 2 (Cancellation)',
      explanation: 'We XOR the current result (6) with the final element (2). 6 ^ 2 = 4. In binary: 110 ^ 010 = 100. WHY: The second instance of the duplicate "2" is neutralized. All duplicates have been canceled out.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 5, result: 4, action: '6 ^ 2 = 4. Result is 4!' },
    },
    {
      id: 6,
      title: 'Return Final Result',
      explanation: 'The array is fully processed. The only remaining value in our running result is 4, which is the unique element that appeared exactly once. We return 4.',
      state: { array: [4, 1, 2, 1, 2], currentIdx: 5, result: 4, action: 'Done. Single number is 4.', found: true },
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
    { line: 'int result = 0;', note: 'Starting with 0 is safe because 0 ^ x = x.' },
    { line: 'result ^= num;', note: 'XOR the current number with the running result.' },
    { line: 'return result;', note: 'Duplicate numbers cancel out (a ^ a = 0), leaving the single number.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We iterate through the array once, using only one variable.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Use a Hash Map to count frequencies, then find the one with count 1.',
  },

  commonMistakes: [
    { title: 'Using OR instead of XOR', detail: 'OR (|) does not cancel duplicates. Must use XOR (^).' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Single Number', url: 'https://leetcode.com/problems/single-number/' },
    { level: 'Medium', title: 'Single Number II', url: 'https://leetcode.com/problems/single-number-ii/' },
    { level: 'Medium', title: 'Single Number III', url: 'https://leetcode.com/problems/single-number-iii/' },
  ],

  quickRevision: [
    'a ^ a = 0',
    'a ^ 0 = a',
    'XOR all elements.',
  ],
};

// ============================================================
// NUMBER OF 1 BITS — Brian Kernighan's Algorithm
// ============================================================
export const numberOf1Bits = {
  id: 'number-of-1-bits',
  patternId: 'bit-manipulation',
  title: 'Number of 1 Bits',
  subtitle: "Brian Kernighan's Algorithm",
  type: 'number-of-1-bits',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Count the number of set bits (1s) in a binary representation of a number.',
    why: 'The operation n = n & (n - 1) clears the lowest set bit (the rightmost 1) in O(1) time. By repeating this until n becomes 0, we can count the 1s efficiently.',
    when: 'Hamming weight, Hamming distance, or checking if a number is a power of 2.',
    properties: [
      'Time complexity is O(number of 1 bits).',
      'Bitwise AND and subtraction are used.',
      'Faster than checking every bit individually.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Number of 1 bits".',
      '"Hamming weight".',
      '"Count set bits".',
    ],
    inputs: ['Integer'],
    constraints: ['O(1) time (max 32 iterations)', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Count',
      explanation: 'N = 11. In binary, 11 is 1011. We initialize our count to 0. WHY: We will repeatedly strip away the rightmost 1-bit until the number becomes 0.',
      state: { num: 11, binary: '1011', count: 0, action: 'Start with N=11 (1011).' },
    },
    {
      id: 1,
      title: 'Calculate N - 1',
      explanation: 'N - 1 = 10. In binary, 10 is 1010. WHY: Subtracting 1 from a number flips the lowest set bit (1) to 0, and all the 0s to its right become 1s.',
      state: { num: 10, binary: '1010', count: 0, action: 'N - 1 = 10 (1010).' },
    },
    {
      id: 2,
      title: 'AND Operation (Clear 1st Bit)',
      explanation: 'We perform N & (N-1). 11 & 10 = 1011 & 1010 = 1010 (10). We update N to 10 and increment count to 1. WHY: The AND operation clears the lowest set bit because we just flipped it to 0, and the rest of the bits remain unchanged.',
      state: { num: 10, binary: '1010', count: 1, action: '11 & 10 = 10. Count = 1.' },
    },
    {
      id: 3,
      title: 'Calculate N - 1',
      explanation: 'Now N = 10 (1010). N - 1 = 9. In binary, 9 is 1001. The lowest set bit (the 1 in the 2s place) is flipped to 0, and the 0s to its right become 1s.',
      state: { num: 9, binary: '1001', count: 1, action: '10 - 1 = 9 (1001).' },
    },
    {
      id: 4,
      title: 'AND Operation (Clear 2nd Bit)',
      explanation: 'We perform N & (N-1). 10 & 9 = 1010 & 1001 = 1000 (8). We update N to 8 and increment count to 2.',
      state: { num: 8, binary: '1000', count: 2, action: '10 & 9 = 8. Count = 2.' },
    },
    {
      id: 5,
      title: 'Calculate N - 1',
      explanation: 'Now N = 8 (1000). N - 1 = 7. In binary, 7 is 0111. The only set bit is cleared, and all 0s to the right become 1s.',
      state: { num: 7, binary: '0111', count: 2, action: '8 - 1 = 7 (0111).' },
    },
    {
      id: 6,
      title: 'AND Operation (Clear Final Bit)',
      explanation: 'We perform N & (N-1). 8 & 7 = 1000 & 0111 = 0000 (0). We update N to 0 and increment count to 3.',
      state: { num: 0, binary: '0000', count: 3, action: '8 & 7 = 0. Count = 3.' },
    },
    {
      id: 7,
      title: 'Loop Terminates',
      explanation: 'N is now 0. The while loop terminates. We return the count, which is 3. All set bits have been successfully cleared and counted.',
      state: { num: 0, binary: '0000', count: 3, action: 'Done. Total 1 bits = 3.', found: true },
    },
  ],

  javaCode: `public class NumberOf1Bits {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n = n & (n - 1); // Clears the lowest set bit
            count++;
        }
        return count;
    }
}`,

  javaExplanation: [
    { line: 'while (n != 0)', note: 'Keep looping until all bits are cleared.' },
    { line: 'n = n & (n - 1);', note: 'This magical operation removes the rightmost 1-bit.' },
    { line: 'count++;', note: 'Increment the count for every bit cleared.' },
  ],

  complexity: {
    time: 'O(1)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'At most 32 iterations (for a 32-bit integer).',
  },

  bruteForce: {
    time: 'O(32)',
    space: 'O(1)',
    note: 'Shift bits left/right and check each bit with `n & 1`.',
  },

  commonMistakes: [
    { title: 'Using `n >> 1` instead of `n & (n-1)`', detail: '`n >> 1` shifts bits but takes 32 iterations. `n & (n-1)` takes only as many iterations as there are 1 bits.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/' },
    { level: 'Easy', title: 'Hamming Distance', url: 'https://leetcode.com/problems/hamming-distance/' },
  ],

  quickRevision: [
    'while (n != 0)',
    'n = n & (n - 1)',
    'count++',
  ],
};

// ============================================================
// COUNTING BITS — DP + Bitwise
// ============================================================
export const countingBits = {
  id: 'counting-bits',
  patternId: 'bit-manipulation',
  title: 'Counting Bits',
  subtitle: 'DP + Bitwise',
  type: 'counting-bits',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Count the number of 1s for every number from 0 to N.',
    why: 'Instead of recalculating bits for each number, we can use Dynamic Programming. The number of 1s in i is equal to the number of 1s in i >> 1 (i divided by 2) plus (i & 1) (the last bit).',
    when: 'Generating Hamming weights for a range of numbers.',
    properties: [
      'O(N) time.',
      'Uses a DP array.',
      'Leverages the relation between i and i/2.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Count bits for every number up to N".',
      '"Return an array of Hamming weights".',
    ],
    inputs: ['Integer N'],
    constraints: ['O(N) time', 'O(N) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize DP Array',
      explanation: 'N = 5. We create a DP array of size 6 (indices 0 to 5) filled with 0s. WHY: `dp[i]` will store the number of 1-bits for the integer `i`. We know `dp[0] = 0` because the number 0 has zero 1-bits.',
      state: { dp: [0, 0, 0, 0, 0, 0], currentIdx: 0, action: 'Init DP array. dp[0]=0.' },
    },
    {
      id: 1,
      title: 'Calculate i = 1',
      explanation: 'Number is 1 (binary 001). `1 >> 1` (right shift) gives 0. `dp[0]` is 0. The last bit is `1 & 1 = 1`. So, `dp[1] = dp[0] + 1 = 1`. WHY: The number 1 is just the number 0 shifted left with a 1 appended.',
      state: { dp: [0, 1, 0, 0, 0, 0], currentIdx: 1, action: 'dp[1] = dp[0] + 1 = 1.' },
    },
    {
      id: 2,
      title: 'Calculate i = 2',
      explanation: 'Number is 2 (binary 010). `2 >> 1` gives 1. `dp[1]` is 1. The last bit is `2 & 1 = 0`. So, `dp[2] = dp[1] + 0 = 1`. WHY: 2 is just 1 shifted left, so it has the exact same number of 1-bits as 1.',
      state: { dp: [0, 1, 1, 0, 0, 0], currentIdx: 2, action: 'dp[2] = dp[1] + 0 = 1.' },
    },
    {
      id: 3,
      title: 'Calculate i = 3',
      explanation: 'Number is 3 (binary 011). `3 >> 1` gives 1. `dp[1]` is 1. The last bit is `3 & 1 = 1`. So, `dp[3] = dp[1] + 1 = 2`. WHY: 3 is 1 shifted left, plus a 1-bit at the end.',
      state: { dp: [0, 1, 1, 2, 0, 0], currentIdx: 3, action: 'dp[3] = dp[1] + 1 = 2.' },
    },
    {
      id: 4,
      title: 'Calculate i = 4',
      explanation: 'Number is 4 (binary 100). `4 >> 1` gives 2. `dp[2]` is 1. The last bit is `4 & 1 = 0`. So, `dp[4] = dp[2] + 0 = 1`. WHY: 4 is 2 shifted left.',
      state: { dp: [0, 1, 1, 2, 1, 0], currentIdx: 4, action: 'dp[4] = dp[2] + 0 = 1.' },
    },
    {
      id: 5,
      title: 'Calculate i = 5',
      explanation: 'Number is 5 (binary 101). `5 >> 1` gives 2. `dp[2]` is 1. The last bit is `5 & 1 = 1`. So, `dp[5] = dp[2] + 1 = 2`. WHY: 5 is 2 shifted left, plus a 1-bit at the end.',
      state: { dp: [0, 1, 1, 2, 1, 2], currentIdx: 5, action: 'dp[5] = dp[2] + 1 = 2.' },
    },
    {
      id: 6,
      title: 'Return Final Array',
      explanation: 'We have processed all numbers from 0 to N=5. The DP array is fully populated. We return the array [0, 1, 1, 2, 1, 2], which represents the number of 1-bits for each number.',
      state: { dp: [0, 1, 1, 2, 1, 2], currentIdx: 5, action: 'Done. Result: [0, 1, 1, 2, 1, 2].', found: true },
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
    { line: 'int[] dp = new int[n + 1];', note: 'Array to store the bit counts.' },
    { line: 'dp[i] = dp[i >> 1] + (i & 1);', note: 'The core DP recurrence: right shift `i` and add the LSB.' },
    { line: '(i & 1)', note: 'Checks if the number is odd (adds 1) or even (adds 0).' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'We compute the answer for each number once using previously computed results.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(N)',
    note: 'For each number, count bits using a loop (shift and check).',
  },

  commonMistakes: [
    { title: 'Using `i / 2` instead of `i >> 1`', detail: 'While `i/2` works mathematically, `i >> 1` is the bitwise equivalent and faster.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Counting Bits', url: 'https://leetcode.com/problems/counting-bits/' },
  ],

  quickRevision: [
    'dp[i] = dp[i >> 1] + (i & 1)',
    'Start loop from i = 1.',
    'Return dp array.',
  ],
};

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
});

// ============================================================
// REVERSE BITS — LeetCode 190
// ============================================================
export const reverseBits = {
  id: 'reverse-bits',
  patternId: 'bit-manipulation',
  title: 'Reverse Bits',
  subtitle: 'Mirror a 32-bit integer bit by bit',
  type: 'reverse-bits',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Reverse the bits of a 32-bit unsigned integer.',
    why: 'By extracting the LSB of the input one at a time and placing it into the MSB position of the result, we build the reversed number in O(32) = O(1) time with no extra data structures.',
    when: 'Bit reversal, encoding/decoding problems, or any problem requiring bit-level mirroring.',
    properties: [
      'Exactly 32 iterations (one per bit).',
      'Extract LSB with `n & 1`, make room in result with `result << 1`.',
      'O(1) time and O(1) space.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Reverse bits of a 32-bit integer".',
      '"Mirror the binary representation".',
    ],
    inputs: ['32-bit unsigned integer'],
    constraints: ['O(1) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Setup — Input = 43261596',
      explanation: 'Input: n = 43261596 (binary: 00000010100101000001111010011100).\nGoal: return 964176192 (binary: 00111001011110000010100101000000).\n\nStrategy: iterate exactly 32 times. Each iteration:\n1. Shift result left by 1 (make room for the next bit).\n2. OR in the LSB of n (n & 1) → appends the current bit to the right of result.\n3. Shift n right by 1 (move on to the next bit).',
      state: { n: 43261596, result: 0, iteration: 0, action: 'Init result=0. Will run 32 iterations.' },
    },
    {
      id: 1,
      title: 'Iteration 1 — Extract bit 0',
      explanation: 'LSB of n = 43261596 & 1 = 0.\nresult = (0 << 1) | 0 = 0.\nn = 43261596 >> 1 = 21630798.\n\nThe first (rightmost) bit of n is 0, so the first bit appended to result is 0.',
      state: { n: 21630798, result: 0, iteration: 1, action: 'bit=0 → result=0, n>>=1.' },
    },
    {
      id: 2,
      title: 'Iteration 2 — Extract bit 1',
      explanation: 'LSB of n = 21630798 & 1 = 0.\nresult = (0 << 1) | 0 = 0.\nn = 21630798 >> 1 = 10815399.\n\nSecond bit is also 0.',
      state: { n: 10815399, result: 0, iteration: 2, action: 'bit=0 → result=0, n>>=1.' },
    },
    {
      id: 3,
      title: 'Iteration 3 — Extract bit 2 (first 1)',
      explanation: 'LSB of n = 10815399 & 1 = 1.\nresult = (0 << 1) | 1 = 1.\nn = 10815399 >> 1 = 5407699.\n\nFirst 1-bit found. result now has its LSB set.',
      state: { n: 5407699, result: 1, iteration: 3, action: 'bit=1 → result=1, n>>=1.' },
    },
    {
      id: 4,
      title: 'Iterations 4–32 (Summary)',
      explanation: 'We continue extracting one bit per iteration and building result from right to left (which mirrors the original left to right).\n\nAfter all 32 iterations:\n- result = 964176192\n- Binary: 00111001011110000010100101000000\n\nThis is exactly the bit-reversed form of the input.',
      state: { n: 0, result: 964176192, iteration: 32, action: 'All 32 bits processed.', found: true },
    },
  ],

  pseudocode: `result ← 0
FOR i from 0 to 31:
    result ← result LEFT-SHIFT 1
    result ← result OR (n AND 1)
    n ← n RIGHT-SHIFT 1
RETURN result`,

  implementations: {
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
  },

  javaCode: `public class Solution {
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

  javaExplanation: [
    { line: 'result = (result << 1) | (n & 1);', note: 'Shift result left to make room, then OR in the current LSB of n.' },
    { line: 'n >>>= 1;', note: 'Use unsigned right shift (>>>) in Java — >> would sign-extend negative integers.' },
    { line: 'for (int i = 0; i < 32; i++)', note: 'Always exactly 32 iterations for a 32-bit integer.' },
  ],

  complexity: {
    time: 'O(1)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Fixed 32 iterations regardless of input value.',
  },

  bruteForce: {
    time: 'O(32)',
    space: 'O(32)',
    note: 'Convert to binary string, reverse it, parse back — same asymptotic cost but slower in practice.',
  },

  commonMistakes: [
    { title: 'Using >> instead of >>> in Java', detail: 'Java\'s >> operator sign-extends, so right-shifting a negative int fills with 1s. Use >>> for unsigned right shift.' },
    { title: 'Wrong loop count', detail: 'Must iterate exactly 32 times even when n becomes 0 early, to place bits in the correct positions.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Reverse Bits', url: 'https://leetcode.com/problems/reverse-bits/' },
    { level: 'Easy', title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/' },
  ],

  quickRevision: [
    'Loop 32 times.',
    'result = (result << 1) | (n & 1)',
    'n >>>= 1  (unsigned shift in Java)',
  ],
};

// ============================================================
// MISSING NUMBER — LeetCode 268 (XOR trick)
// ============================================================
export const missingNumber = {
  id: 'missing-number',
  patternId: 'bit-manipulation',
  title: 'Missing Number',
  subtitle: 'XOR indices against values',
  type: 'missing-number',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Given an array containing n distinct numbers in [0, n], find the one missing number.',
    why: 'XOR every index from 0 to n with every array value. Pairs of equal numbers cancel (x ^ x = 0), so only the missing number remains.',
    when: 'Finding a missing value in [0..n], detecting a single absent element.',
    properties: [
      'XOR is commutative and associative — order does not matter.',
      'x ^ x = 0 (cancellation), x ^ 0 = x (identity).',
      'O(N) time, O(1) space — better than sorting or hash set.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Missing number in range [0, n]".',
      '"Array has n elements, values 0 to n, one missing".',
    ],
    inputs: ['Array of n distinct integers in [0, n]'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Setup — nums = [3, 0, 1]',
      explanation: 'Input: nums = [3, 0, 1], n = 3.\nExpected output: 2 (the only value in [0, 3] not present).\n\nStrategy: initialise result = n = 3, then for each index i XOR in both i and nums[i]. Every value that appears as both an index and an array element cancels. The lone survivor is the missing number.',
      state: { array: [3, 0, 1], result: 3, currentIdx: 0, action: 'Init result = n = 3.' },
    },
    {
      id: 1,
      title: 'i = 0 — XOR index 0 and nums[0] = 3',
      explanation: 'result = 3 ^ 0 ^ 3 = 0.\n\n- 3 ^ 0 = 3 (index 0 contributes nothing yet)\n- 3 ^ 3 = 0 (the value 3 and index 3 (already in result) cancel each other)',
      state: { array: [3, 0, 1], result: 0, currentIdx: 1, action: 'result ^= 0 ^= 3 → 0.' },
    },
    {
      id: 2,
      title: 'i = 1 — XOR index 1 and nums[1] = 0',
      explanation: 'result = 0 ^ 1 ^ 0 = 1.\n\n- 0 ^ 1 = 1 (index 1 added)\n- 1 ^ 0 = 1 (value 0 added; 0 is not paired yet)',
      state: { array: [3, 0, 1], result: 1, currentIdx: 2, action: 'result ^= 1 ^= 0 → 1.' },
    },
    {
      id: 3,
      title: 'i = 2 — XOR index 2 and nums[2] = 1',
      explanation: 'result = 1 ^ 2 ^ 1 = 2.\n\n- 1 ^ 2 = 3 (index 2 added)\n- 3 ^ 1 = 2 (value 1 and index 1 cancel: 1 ^ 1 = 0, leaving 2)',
      state: { array: [3, 0, 1], result: 2, currentIdx: 3, action: 'result ^= 2 ^= 1 → 2.' },
    },
    {
      id: 4,
      title: 'Return result = 2',
      explanation: 'All indices 0–3 and all array values have been XORed in. Every number that appeared in both a position and a value has cancelled. Only 2 remains — the missing number.',
      state: { array: [3, 0, 1], result: 2, currentIdx: 3, action: 'Missing number = 2.', found: true },
    },
  ],

  pseudocode: `result ← n
FOR i from 0 to n - 1:
    result ← result XOR i XOR nums[i]
RETURN result`,

  implementations: {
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
  },

  javaCode: `public class Solution {
    public int missingNumber(int[] nums) {
        int result = nums.length; // start with n
        for (int i = 0; i < nums.length; i++) {
            result ^= i ^ nums[i];
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'int result = nums.length;', note: 'Initialise with n so that index n is accounted for without an extra loop.' },
    { line: 'result ^= i ^ nums[i];', note: 'XOR current index i and current value together; paired values cancel over the full loop.' },
    { line: 'return result;', note: 'The only unpaired value — the missing number — survives.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Single pass, one integer of extra storage.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Store all values in a HashSet, then check 0..n for the absent one.',
  },

  commonMistakes: [
    { title: 'Forgetting to initialise with n', detail: 'The index n is never visited in the loop (loop goes 0..n-1), so starting result at n covers it without a special case.' },
    { title: 'Using sum formula instead of XOR', detail: 'The sum approach (n*(n+1)/2 − sum) can overflow for large n. XOR never overflows.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Missing Number', url: 'https://leetcode.com/problems/missing-number/' },
    { level: 'Medium', title: 'Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
  ],

  quickRevision: [
    'result = n',
    'XOR every index AND every value: result ^= i ^ nums[i]',
    'Paired values cancel; missing value survives.',
  ],
};

export const bitManipulationSubPatterns = [singleNumber, numberOf1Bits, countingBits, reverseBits, missingNumber];

export const bitManipulationOverview = {
  id: 'bit-manipulation',
  title: 'Bit Manipulation',
  subtitle: 'Manipulate data at the bit level',
  introduction: 'Bit Manipulation is the act of algorithmically manipulating bits or other pieces of data shorter than a word. It is highly efficient and often used to optimize space and time complexity in competitive programming and system-level tasks.',
  coreConcept: {
    what: 'Using bitwise operators (AND, OR, XOR, NOT, shifts) to perform operations.',
    why: 'Bitwise operations are extremely fast (often a single CPU instruction) and can replace complex logic.',
    when: 'Finding unique elements, counting bits, generating subsets, or optimizing space.',
  },
  whenToUse: [
    'The problem involves binary representation.',
    'You need to count or check specific bits.',
    'You need O(1) space where an array might normally be used.',
  ],
  recognitionClues: [
    '"Single number".',
    '"Number of 1 bits / Hamming weight".',
    '"Subsets / Power set".',
    '"Reverse bits".',
    '"Missing number in [0..n]".',
  ],
  importantProperties: [
    'XOR (^): a ^ a = 0, a ^ 0 = a.',
    'AND (&): Clears bits (a & 0 = 0).',
    'OR (|): Sets bits (a | 1 = 1).',
    'Left Shift (<<): Multiply by 2.',
    'Right Shift (>>): Divide by 2 (use >>> in Java for unsigned).',
  ],
  comparison: [
    { aspect: 'Single Number', when: 'Unique element', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Number of 1 Bits', when: 'Count set bits', time: 'O(1)', space: 'O(1)' },
    { aspect: 'Counting Bits', when: 'DP + Bits', time: 'O(N)', space: 'O(N)' },
    { aspect: 'Reverse Bits', when: 'Mirror 32-bit int', time: 'O(1)', space: 'O(1)' },
    { aspect: 'Missing Number', when: 'Find absent value [0..n]', time: 'O(N)', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'Operator Precedence', detail: 'Bitwise operators have lower precedence than equality checks. Always use parentheses: `(n & 1) == 1`.' },
    { title: 'Java signed vs unsigned shift', detail: 'Use >>> (unsigned right shift) in Java when working with bit patterns that may be negative.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Single Number', url: 'https://leetcode.com/problems/single-number/' },
    { level: 'Easy', title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/' },
    { level: 'Easy', title: 'Counting Bits', url: 'https://leetcode.com/problems/counting-bits/' },
    { level: 'Easy', title: 'Reverse Bits', url: 'https://leetcode.com/problems/reverse-bits/' },
    { level: 'Easy', title: 'Missing Number', url: 'https://leetcode.com/problems/missing-number/' },
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
  ],
};