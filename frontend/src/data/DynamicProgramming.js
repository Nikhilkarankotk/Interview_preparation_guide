import { attachImplementations } from './attachImplementations';

// ============================================================
// 1D DP — Climbing Stairs
// ============================================================
export const climbingStairs = {
  id: 'climbing-stairs',
  patternId: 'dynamic-programming',
  title: '1D DP (Climbing Stairs)',
  subtitle: 'The Domino Effect',
  type: 'climbing-stairs',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Build the solution to the current state by adding the solutions to the previous states.',
    why: 'To reach step N, you must come from either step N-1 or step N-2. Therefore, the number of ways to reach step N is the sum of the ways to reach N-1 and N-2.',
    when: 'When the problem asks for the number of ways to do something, and the choices are limited to 1 or 2 steps.',
    properties: [
      'Uses a 1D array (or just two variables) to store previous states.',
      'Base cases: dp[0] = 1, dp[1] = 1.',
      'Recurrence relation: dp[i] = dp[i-1] + dp[i-2].',
    ],
  },

  patternRecognition: {
    clues: [
      '"How many ways to reach the top".',
      '"You can climb 1 or 2 steps".',
      'Fibonacci sequence patterns.',
    ],
    inputs: ['Integer N'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Base Cases',
      explanation: 'We want to reach step 5. We create a DP array of size 6 (index 0 to 5). We set `dp[0] = 1` (1 way to stay on the ground) and `dp[1] = 1` (1 way to reach step 1). WHY: These base cases are the foundation for the recurrence relation. Every subsequent step relies on the values before it.',
      state: { dp: [1, 1, 0, 0, 0, 0], currentIdx: 1, action: 'Base cases: dp[0]=1, dp[1]=1.' },
    },
    {
      id: 1,
      title: 'Calculate Step 2',
      explanation: 'To reach step 2, we can come from step 1 (take 1 step) or step 0 (take 2 steps). So, `dp[2] = dp[1] + dp[0] = 1 + 1 = 2`. WHY: The total ways to reach step 2 is the sum of the ways to reach its two possible predecessors.',
      state: { dp: [1, 1, 2, 0, 0, 0], currentIdx: 2, action: 'dp[2] = dp[1] + dp[0] = 2.' },
    },
    {
      id: 2,
      title: 'Calculate Step 3',
      explanation: 'To reach step 3, we can come from step 2 or step 1. `dp[3] = dp[2] + dp[1] = 2 + 1 = 3`.',
      state: { dp: [1, 1, 2, 3, 0, 0], currentIdx: 3, action: 'dp[3] = dp[2] + dp[1] = 3.' },
    },
    {
      id: 3,
      title: 'Calculate Step 4',
      explanation: 'To reach step 4, we can come from step 3 or step 2. `dp[4] = dp[3] + dp[2] = 3 + 2 = 5`.',
      state: { dp: [1, 1, 2, 3, 5, 0], currentIdx: 4, action: 'dp[4] = dp[3] + dp[2] = 5.' },
    },
    {
      id: 4,
      title: 'Calculate Step 5',
      explanation: 'To reach step 5, we come from step 4 or step 3. `dp[5] = dp[4] + dp[3] = 5 + 3 = 8`. The total number of ways to reach the top is 8.',
      state: { dp: [1, 1, 2, 3, 5, 8], currentIdx: 5, action: 'dp[5] = dp[4] + dp[3] = 8.', found: true },
    },
    {
      id: 5,
      title: 'Space Optimization',
      explanation: 'Notice that to calculate `dp[i]`, we only ever need `dp[i-1]` and `dp[i-2]`. We don\'t need the whole array. We can optimize the space to O(1) by keeping just two variables: `prev1` (representing dp[i-1]) and `prev2` (representing dp[i-2]). We update them in a sliding window fashion.',
      state: { dp: [1, 1, 2, 3, 5, 8], currentIdx: 5, action: 'We only need the last 2 states to compute the next.' },
    },
  ],

  javaCode: `public class ClimbingStairs {
    public int climbStairs(int n) {
        if (n <= 2) return n;
        
        int prev2 = 1; // dp[0]
        int prev1 = 1; // dp[1]
        
        for (int i = 2; i <= n; i++) {
            int current = prev1 + prev2;
            prev2 = prev1;
            prev1 = current;
        }
        return prev1;
    }
}`,

  javaExplanation: [
    { line: 'int prev2 = 1; int prev1 = 1;', note: 'We only need to keep track of the last two steps to calculate the next one.' },
    { line: 'int current = prev1 + prev2;', note: 'The recurrence relation: current = step N-1 + step N-2.' },
    { line: 'prev2 = prev1; prev1 = current;', note: 'Slide the window forward.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We iterate up to N, but only use two variables to store the previous states.',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'Recursive DFS exploring all paths. Extremely slow due to overlapping subproblems.',
  },

  commonMistakes: [
    { title: 'Not using memoization', detail: 'If you write a recursive solution without caching, it will time out. DP solves this.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/' },
    { level: 'Easy', title: 'Fibonacci Number', url: 'https://leetcode.com/problems/fibonacci-number/' },
  ],

  quickRevision: [
    'Base cases: dp[0]=1, dp[1]=1.',
    'Recurrence: dp[i] = dp[i-1] + dp[i-2].',
    'Optimize space to O(1) by keeping only 2 vars.',
  ],
};

// ============================================================
// 0/1 KNAPSACK — The Thief
// ============================================================
export const knapsack = {
  id: 'knapsack',
  patternId: 'dynamic-programming',
  title: '0/1 Knapsack',
  subtitle: 'The Thief',
  type: 'knapsack',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Given a set of items with weights and values, find the maximum value you can fit in a bag of capacity W.',
    why: 'For each item, you have two choices: take it (if it fits) or leave it. DP stores the maximum value for every possible capacity up to W.',
    when: 'Subset sum, partition equal subset sum, coin change.',
    properties: [
      'Uses a 2D matrix of size (items + 1) x (capacity + 1).',
      'Rows represent items, columns represent capacity.',
      'If item weight > capacity, inherit value from above.',
      'Else, max of (take item, skip item).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Pick items to maximize value".',
      '"Subset sum".',
      '"Partition equal subset sum".',
    ],
    inputs: ['Array of item weights', 'Array of item values', 'Capacity W'],
    constraints: ['O(N * W) time', 'O(N * W) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize DP Matrix',
      explanation: 'Items: weights [1, 3, 4, 5], values [1, 4, 5, 7]. Capacity W = 7. We create a matrix `dp[5][8]` (5 rows for items 0-4, 8 columns for capacity 0-7). We initialize all cells to 0. WHY: Row 0 means "0 items available" and Column 0 means "0 capacity". The maximum value in these cases is naturally 0.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0]], row: 0, col: 0, item: 'Init', action: 'All zeros.' },
    },
    {
      id: 1,
      title: 'Process Item 1 (w=1, v=1)',
      explanation: 'We consider item 1 (weight 1, value 1). For capacity 1, the item fits. We calculate `max(skip, take)`. Skip: `dp[0][1] = 0`. Take: `v + dp[0][1-1] = 1 + 0 = 1`. Max is 1. We fill row 1 for all capacities 1..7 with value 1.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,1,1,1,1,1,1,1], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0]], row: 1, col: 1, item: 'Item 1 (w=1, v=1)', action: 'Fill row 1 with 1s.' },
    },
    {
      id: 2,
      title: 'Process Item 2 (w=3, v=4)',
      explanation: 'Item 2 has weight 3, value 4. For capacities 1 and 2, it doesn\'t fit, so we inherit values from row 1 (1, 1). For capacity 3, it fits. Skip: `dp[1][3] = 1`. Take: `4 + dp[1][3-3] = 4 + 0 = 4`. Max is 4.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,1,1,1,1,1,1,1], [0,1,1,4,5,5,5,5], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0]], row: 2, col: 3, item: 'Item 2 (w=3, v=4)', action: 'dp[2][3] = max(1, 4) = 4.' },
    },
    {
      id: 3,
      title: 'Process Item 2 (Continue)',
      explanation: 'For capacity 4, we can take item 2 and still have capacity 1 left. Take: `4 + dp[1][1] = 4 + 1 = 5`. Skip: `dp[1][4] = 1`. Max is 5. This logic continues for capacities 5, 6, 7.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,1,1,1,1,1,1,1], [0,1,1,4,5,5,5,5], [0,0,0,0,0,0,0,0], [0,0,0,0,0,0,0,0]], row: 2, col: 4, item: 'Item 2 (w=3, v=4)', action: 'dp[2][4] = max(1, 4+1) = 5.' },
    },
    {
      id: 4,
      title: 'Process Item 3 (w=4, v=5)',
      explanation: 'Item 3 has weight 4, value 5. At capacity 4, it fits. Skip: `dp[2][4] = 5`. Take: `5 + dp[2][0] = 5 + 0 = 5`. Max is 5. At capacity 7, skip is `dp[2][7] = 5`. Take: `5 + dp[2][3] = 5 + 4 = 9`. Max is 9.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,1,1,1,1,1,1,1], [0,1,1,4,5,5,5,5], [0,1,1,4,5,6,6,9], [0,0,0,0,0,0,0,0]], row: 3, col: 4, item: 'Item 3 (w=4, v=5)', action: 'dp[3][4] = 5, dp[3][7] = 9.' },
    },
    {
      id: 5,
      title: 'Process Item 4 (w=5, v=7)',
      explanation: 'Item 4 has weight 5, value 7. At capacity 7, skip is `dp[3][7] = 9`. Take: `7 + dp[3][7-5] = 7 + dp[3][2] = 7 + 1 = 8`. Max is 9. The item is too heavy or not valuable enough to beat the previous options.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,1,1,1,1,1,1,1], [0,1,1,4,5,5,5,5], [0,1,1,4,5,6,6,9], [0,1,1,4,5,7,8,9]], row: 4, col: 7, item: 'Item 4 (w=5, v=7)', action: 'dp[4][7] = max(9, 8) = 9.' },
    },
    {
      id: 6,
      title: 'Final Answer',
      explanation: 'We have processed all items. The maximum value we can fit in capacity 7 is found in `dp[4][7]`, which is 9.',
      state: { dp: [[0,0,0,0,0,0,0,0], [0,1,1,1,1,1,1,1], [0,1,1,4,5,5,5,5], [0,1,1,4,5,6,6,9], [0,1,1,4,5,7,8,9]], row: 4, col: 7, item: 'Done', action: 'Max value is 9.', found: true },
    },
  ],

  javaCode: `public class Knapsack {
    public int knapsack(int[] weights, int[] values, int W) {
        int n = weights.length;
        int[][] dp = new int[n + 1][W + 1];

        for (int i = 1; i <= n; i++) {
            for (int w = 1; w <= W; w++) {
                if (weights[i - 1] <= w) {
                    // Max of taking the item or skipping it
                    dp[i][w] = Math.max(
                        values[i - 1] + dp[i - 1][w - weights[i - 1]],
                        dp[i - 1][w]
                    );
                } else {
                    // Cannot fit the item
                    dp[i][w] = dp[i - 1][w];
                }
            }
        }
        return dp[n][W];
    }
}`,

  javaExplanation: [
    { line: 'int[][] dp = new int[n + 1][W + 1];', note: 'Extra row and column for 0 items and 0 capacity.' },
    { line: 'if (weights[i - 1] <= w)', note: 'Check if the current item fits in the current capacity.' },
    { line: 'Math.max(values[i - 1] + dp[i - 1][w - weights[i - 1]], dp[i - 1][w])', note: 'Take the max of including the item (value + best from remaining capacity) vs excluding it (best from previous items).' },
  ],

  complexity: {
    time: 'O(N * W)',
    space: 'O(N * W)',
    aux: 'O(N * W)',
    explanation: 'We iterate N items and W capacities. Space can be optimized to O(W) by using a 1D array.',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'Recursively try every subset of items.',
  },

  commonMistakes: [
    { title: 'Iterating wrong direction for 1D space optimization', detail: 'If optimizing space to 1D, you must iterate capacity from W down to 0 to avoid reusing the same item multiple times.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Partition Equal Subset Sum', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
    { level: 'Medium', title: 'Target Sum', url: 'https://leetcode.com/problems/target-sum/' },
    { level: 'Medium', title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/' },
  ],

  quickRevision: [
    'dp[i][w] = max value using first i items and capacity w.',
    'If item fits: max(take, skip).',
    'Else: skip.',
  ],
};

// ============================================================
// STRING DP — Longest Common Subsequence
// ============================================================
export const lcs = {
  id: 'lcs',
  patternId: 'dynamic-programming',
  title: 'String DP (LCS)',
  subtitle: 'The Common Thread',
  type: 'lcs',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Find the length of the longest subsequence common to both strings.',
    why: 'We compare characters from both strings. If they match, we add 1 to the result from the diagonally previous cell. If they don\'t, we take the max of the cell above or to the left.',
    when: 'Comparing two strings for similarity, edit distance, or diffing.',
    properties: [
      '2D matrix of size (len1 + 1) x (len2 + 1).',
      'Match: dp[i][j] = dp[i-1][j-1] + 1.',
      'Mismatch: dp[i][j] = max(dp[i-1][j], dp[i][j-1]).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Longest common subsequence".',
      '"Edit distance".',
      '"Shortest common supersequence".',
    ],
    inputs: ['Two Strings'],
    constraints: ['O(N * M) time', 'O(N * M) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Matrix',
      explanation: 'String 1: "abcde", String 2: "ace". We create a matrix `dp[6][4]` (6 rows, 4 cols). Row 0 represents the empty string for "abcde", Col 0 represents the empty string for "ace". Any comparison with an empty string yields an LCS of 0. WHY: This base case sets up the grid so we can build the solution incrementally.',
      state: { dp: [[0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]], row: 0, col: 0, str1: 'abcde', str2: 'ace', action: 'Init 6x4 grid with 0s.' },
    },
    {
      id: 1,
      title: 'Row 1: "a" vs "a"',
      explanation: 'We compare "a" (str1[1]) with "a" (str2[1]). They match! We take the diagonal value (`dp[0][0] = 0`) and add 1. `dp[1][1] = 1`. For "a" vs "c" and "a" vs "e", there is no match, so we take the max of the top (`dp[0][2]=0`) and left (`dp[1][1]=1`), which is 1.',
      state: { dp: [[0,0,0,0], [0,1,1,1], [0,0,0,0], [0,0,0,0], [0,0,0,0], [0,0,0,0]], row: 1, col: 1, str1: 'abcde', str2: 'ace', action: 'Match "a"! dp[1][1] = 1.' },
    },
    {
      id: 2,
      title: 'Row 2: "b" vs "a", "c", "e"',
      explanation: 'We compare "b" with all characters of "ace". No matches. We take the max of top and left. For `dp[2][1]`, max(0, 1) = 1. For `dp[2][2]`, max(0, 1) = 1. For `dp[2][3]`, max(0, 1) = 1.',
      state: { dp: [[0,0,0,0], [0,1,1,1], [0,1,1,1], [0,0,0,0], [0,0,0,0], [0,0,0,0]], row: 2, col: 1, str1: 'abcde', str2: 'ace', action: 'No match. Propagate 1s.' },
    },
    {
      id: 3,
      title: 'Row 3: "c" vs "c"',
      explanation: 'Row 3 is "c". We check against "a" (no match, max is 1). Then against "c". They MATCH! `dp[3][2] = dp[2][1] + 1 = 1 + 1 = 2`. WHY: We found a common character, so we extend the LCS we found up to the previous characters.',
      state: { dp: [[0,0,0,0], [0,1,1,1], [0,1,1,1], [0,1,2,2], [0,0,0,0], [0,0,0,0]], row: 3, col: 2, str1: 'abcde', str2: 'ace', action: 'Match "c"! dp[3][2] = 2.' },
    },
    {
      id: 4,
      title: 'Row 4: "d" vs "a", "c", "e"',
      explanation: 'Row 4 is "d". No matches with any character. We just carry over the maximum values from above and to the left. The values become 1, 2, 2.',
      state: { dp: [[0,0,0,0], [0,1,1,1], [0,1,1,1], [0,1,2,2], [0,1,2,2], [0,0,0,0]], row: 4, col: 1, str1: 'abcde', str2: 'ace', action: 'No match. Propagate 2s.' },
    },
    {
      id: 5,
      title: 'Row 5: "e" vs "e"',
      explanation: 'Row 5 is "e". No match with "a" or "c". But it matches "e"! `dp[5][3] = dp[4][2] + 1 = 2 + 1 = 3`. The final LCS length is 3.',
      state: { dp: [[0,0,0,0], [0,1,1,1], [0,1,1,1], [0,1,2,2], [0,1,2,2], [0,1,2,3]], row: 5, col: 3, str1: 'abcde', str2: 'ace', action: 'Match "e"! dp[5][3] = 3.', found: true },
    },
  ],

  javaCode: `public class LCS {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length();
        int n = text2.length();
        int[][] dp = new int[m + 1][n + 1];

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
}`,

  javaExplanation: [
    { line: 'if (text1.charAt(i - 1) == text2.charAt(j - 1))', note: 'Check if the current characters match (adjusting for 1-based indexing).' },
    { line: 'dp[i][j] = dp[i - 1][j - 1] + 1;', note: 'If they match, extend the LCS from the diagonal.' },
    { line: 'dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);', note: 'If they don\'t match, take the best result from skipping a character in either string.' },
  ],

  complexity: {
    time: 'O(M * N)',
    space: 'O(M * N)',
    aux: 'O(M * N)',
    explanation: 'Where M and N are the lengths of the two strings. Space can be optimized to O(min(M,N)) using 1D arrays.',
  },

  bruteForce: {
    time: 'O(2^(M+N))',
    space: 'O(M+N)',
    note: 'Recursive approach branching for every character match/mismatch.',
  },

  commonMistakes: [
    { title: 'Using 0-based indexing for the matrix', detail: 'The DP matrix needs an extra row and column for the empty string base case.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Longest Common Subsequence', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
    { level: 'Hard', title: 'Edit Distance', url: 'https://leetcode.com/problems/edit-distance/' },
  ],

  quickRevision: [
    '2D matrix of size (M+1)x(N+1).',
    'Match: dp[i][j] = diag + 1.',
    'Mismatch: max(top, left).',
  ],
};

export const houseRobber = {
  id: 'house-robber',
  patternId: 'dynamic-programming',
  title: 'House Robber',
  subtitle: 'Take This, or Skip It',
  type: 'house-robber',
  difficulty: 'Medium',
  coreConcept: {
    what: 'Choose non-adjacent values to maximize the total.',
    why: 'At each house, either skip it and keep the previous best, or rob it and add its value to the best solution that ends two houses earlier.',
    when: 'A linear sequence has a local incompatibility rule, such as not selecting adjacent items.',
    properties: ['Define dp[i] as the best total from the first i houses.', 'Transition: max(dp[i-1], dp[i-2] + value[i-1]).', 'Only two prior states are needed, so space can be O(1).'],
  },
  patternRecognition: {
    clues: ['Choose values with no adjacent selections.', 'A local take/skip decision depends on the previous one or two states.', 'Maximize a total over a linear sequence.'],
    inputs: ['Array of non-negative house values'],
    constraints: ['Clarify whether an empty selection is allowed when all values are negative.'],
  },
  steps: [
    { id: 0, title: 'Define the State', explanation: 'For nums = [2, 7, 9, 3, 1], let dp[i] mean the best loot from the first i houses. The empty prefix has 0; after the first house the best is 2.', state: { dp: [0, 2, 0, 0, 0, 0], currentIdx: 1, action: 'Base: dp[0]=0, dp[1]=2.' } },
    { id: 1, title: 'Choose at House 2', explanation: 'At value 7, skip gives dp[1]=2; take gives dp[0]+7=7. Set dp[2]=7.', state: { dp: [0, 2, 7, 0, 0, 0], currentIdx: 2, action: 'dp[2] = max(2, 0+7) = 7.' } },
    { id: 2, title: 'Take 9, Skip 7', explanation: 'At value 9, skip gives 7. Take gives dp[1]+9 = 2+9 = 11. Set dp[3]=11.', state: { dp: [0, 2, 7, 11, 0, 0], currentIdx: 3, action: 'dp[3] = max(7, 2+9) = 11.' } },
    { id: 3, title: 'A Smaller House', explanation: 'At value 3, skip keeps 11; take gives dp[2]+3=10. Keep 11. At the final value 1, taking it gives 11+1=12, which beats skipping.', state: { dp: [0, 2, 7, 11, 11, 12], currentIdx: 5, action: 'Final best is 12: houses 1, 3, and 5.', found: true } },
  ],
  pseudocode: `prevTwo ← 0
prevOne ← 0
FOR each value in nums:
    current ← MAX(prevOne, prevTwo + value)
    prevTwo ← prevOne
    prevOne ← current
RETURN prevOne`,
  implementations: {
    java: `class Solution {
    public int rob(int[] nums) {
        int prevTwo = 0;
        int prevOne = 0;
        for (int value : nums) {
            int current = Math.max(prevOne, prevTwo + value);
            prevTwo = prevOne;
            prevOne = current;
        }
        return prevOne;
    }
}`,
    python: `class Solution:
    def rob(self, nums: list[int]) -> int:
        prev_two = prev_one = 0
        for value in nums:
            prev_two, prev_one = prev_one, max(prev_one, prev_two + value)
        return prev_one`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int rob(vector<int>& nums) {
        int prevTwo = 0, prevOne = 0;
        for (int value : nums) {
            int current = max(prevOne, prevTwo + value);
            prevTwo = prevOne;
            prevOne = current;
        }
        return prevOne;
    }
};`,
  },
  javaExplanation: [
    { line: 'int current = Math.max(prevOne, prevTwo + value);', note: 'Compare skipping this house with taking it after the best non-adjacent prefix.' },
    { line: 'prevTwo = prevOne; prevOne = current;', note: 'Advance the rolling pair of DP states.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Each house is processed once and only two prior values are retained.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Recursively branch into rob/skip choices without memoization.' },
  commonMistakes: [
    { title: 'Use dp[i-1] when taking', detail: 'Taking house i forbids its adjacent predecessor; use the state two houses back.' },
    { title: 'Assume a greedy largest value', detail: 'A locally largest house can block a better combination of neighbors.' },
    { title: 'Miss the empty input', detail: 'The rolling-state implementation naturally returns 0 for an empty list.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'House Robber', url: 'https://leetcode.com/problems/house-robber/' },
    { level: 'Medium', title: 'House Robber II', url: 'https://leetcode.com/problems/house-robber-ii/' },
    { level: 'Medium', title: 'Delete and Earn', url: 'https://leetcode.com/problems/delete-and-earn/' },
  ],
  quickRevision: ['dp[i] = max(skip previous, take + dp[i-2]).', 'Roll two states for O(1) space.', 'Circular variant: solve ranges excluding first or last.'],
};

export const coinChange = {
  id: 'coin-change',
  patternId: 'dynamic-programming',
  title: 'Coin Change',
  subtitle: 'Unbounded Choice with a Minimum',
  type: 'coin-change',
  difficulty: 'Medium',
  coreConcept: {
    what: 'Find the fewest unlimited-use coins needed to make an amount.',
    why: 'For each amount, try every coin that fits and extend the already-computed minimum for the remainder.',
    when: 'Repeated choices can be reused and the objective is minimum cost, maximum value, or number of ways.',
    properties: ['dp[0]=0; unreachable amounts begin at infinity.', 'Transition: dp[a] = min(dp[a], 1 + dp[a-coin]).', 'This version minimizes coins; counting combinations uses a different loop order.'],
  },
  patternRecognition: {
    clues: ['Unlimited reuse of each item.', 'Minimum number of pieces to reach a target.', 'The state is a target amount and transitions subtract a choice.'],
    inputs: ['Positive coin denominations', 'Non-negative target amount'],
    constraints: ['Return -1 when the target is unreachable.'],
  },
  steps: [
    { id: 0, title: 'Seed the Empty Amount', explanation: 'For coins [1, 2, 5] and amount 11, dp[0]=0 because zero coins make zero. Every other amount starts unreachable.', state: { dp: [0, '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞'], currentIdx: 0, action: 'dp[0]=0; remaining amounts are unreachable.' } },
    { id: 1, title: 'Build Small Amounts', explanation: 'Amount 1 needs one 1-coin. Amount 2 needs one 2-coin (better than two 1-coins). Amount 3 needs two coins: 1+2. The same recurrence reuses solved remainders.', state: { dp: [0, 1, 1, 2, 2, '∞', '∞', '∞', '∞', '∞', '∞', '∞'], currentIdx: 4, action: 'dp[1..4] = [1, 1, 2, 2].' } },
    { id: 2, title: 'Use the 5-Coin', explanation: 'At amount 5, try coin 5: 1 + dp[0] = 1, which beats the smaller-coin options. This is the unlimited-use transition because later amounts may build from dp[5].', state: { dp: [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3], currentIdx: 5, action: 'dp[5] = 1 + dp[0] = 1.' } },
    { id: 3, title: 'Finish Amount 11', explanation: 'For 11, using 5 leaves 6, whose best takes 2 coins. So dp[11]=1+dp[6]=3, achieved by 5+5+1. All amounts are reachable; return 3.', state: { dp: [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3], currentIdx: 11, action: 'dp[11]=3: coins 5 + 5 + 1.', found: true } },
  ],
  pseudocode: `dp ← array(amount + 1, INFINITY)
dp[0] ← 0
FOR value from 1 to amount:
    FOR each coin:
        IF coin <= value AND dp[value - coin] is reachable:
            dp[value] ← MIN(dp[value], 1 + dp[value - coin])
RETURN dp[amount] if reachable, otherwise -1`,
  implementations: {
    java: `import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;

        for (int value = 1; value <= amount; value++) {
            for (int coin : coins) {
                if (coin <= value) {
                    dp[value] = Math.min(dp[value], 1 + dp[value - coin]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    python: `class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:
        dp = [amount + 1] * (amount + 1)
        dp[0] = 0
        for value in range(1, amount + 1):
            for coin in coins:
                if coin <= value:
                    dp[value] = min(dp[value], 1 + dp[value - coin])
        return -1 if dp[amount] > amount else dp[amount]`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        for (int value = 1; value <= amount; value++) {
            for (int coin : coins) {
                if (coin <= value) dp[value] = min(dp[value], 1 + dp[value - coin]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
  },
  javaExplanation: [
    { line: 'Arrays.fill(dp, amount + 1);', note: 'No answer can use more than amount coins when every denomination is positive, so amount+1 acts as unreachable.' },
    { line: 'dp[value] = Math.min(dp[value], 1 + dp[value - coin]);', note: 'Use one coin and add the best solution for the remaining amount.' },
    { line: 'return dp[amount] > amount ? -1 : dp[amount];', note: 'Translate the unreachable sentinel into the required result.' },
  ],
  complexity: { time: 'O(A*C)', space: 'O(A)', aux: 'O(A)', explanation: 'A is the target amount and C is the number of denominations.' },
  bruteForce: { time: 'O(C^A)', space: 'O(A)', note: 'Try every coin recursively; memoization or tabulation removes repeated remainder states.' },
  commonMistakes: [
    { title: 'Confuse minimum coins with number of combinations', detail: 'Counting combinations requires a different state update and loop order.' },
    { title: 'Use zero as the unreachable default', detail: 'Zero is the correct answer for amount 0; other amounts need an unreachable sentinel.' },
    { title: 'Forget the impossible case', detail: 'Some denominations cannot form the target, so convert the sentinel to -1.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/' },
    { level: 'Medium', title: 'Coin Change II', url: 'https://leetcode.com/problems/coin-change-ii/' },
    { level: 'Medium', title: 'Minimum Cost For Tickets', url: 'https://leetcode.com/problems/minimum-cost-for-tickets/' },
  ],
  quickRevision: ['dp[0]=0; others unreachable.', 'Try each coin as the last coin.', 'Minimum transition over remainders.', 'O(amount × coin types).'],
};

export const longestIncreasingSubsequence = {
  id: 'longest-increasing-subsequence',
  patternId: 'dynamic-programming',
  title: 'Longest Increasing Subsequence',
  subtitle: 'Minimum Tail per Length',
  type: 'longest-increasing-subsequence',
  difficulty: 'Medium',
  coreConcept: {
    what: 'Find the length of the longest strictly increasing subsequence, where selected values need not be adjacent.',
    why: 'Maintain the smallest possible tail for every subsequence length. A smaller tail leaves more room for future values; binary search finds the replacement position.',
    when: 'The problem asks for an increasing subsequence or a longest chain under an ordering relation.',
    properties: ['tails[k] is the minimum tail among increasing subsequences of length k+1.', 'Use lower_bound for a strictly increasing subsequence.', 'tails is an optimization structure, not necessarily an actual subsequence.', 'Time O(N log N), space O(N).'],
  },
  patternRecognition: {
    clues: ['"Longest increasing subsequence" or longest ordered chain.', 'The subsequence is not required to be contiguous.', 'A quadratic DP is too slow and values can be compared by order.'],
    inputs: ['Array of comparable values'],
    constraints: ['Strict vs non-decreasing changes lower_bound to upper_bound.'],
  },
  steps: [
    { id: 0, title: 'Start the Tails Array', explanation: 'For [10, 9, 2, 5, 3, 7, 101, 18], the first value creates a length-1 subsequence, so tails=[10].', state: { dp: [10], currentIdx: 0, action: 'Initialize tails with 10.' } },
    { id: 1, title: 'Replace a Large Tail', explanation: '9 is not larger than 10. Replace the first tail: tails=[9]. The best length is still 1, but 9 is a better endpoint for future growth.', state: { dp: [9], currentIdx: 1, action: 'Replace tail 10 with smaller tail 9.' } },
    { id: 2, title: 'Build Two Lengths', explanation: '2 improves the length-1 tail. Then 5 extends it, giving tails=[2,5]. The array records the best endpoint for lengths 1 and 2.', state: { dp: [2, 5], currentIdx: 3, action: '2 starts; 5 extends. Length = 2.' } },
    { id: 3, title: 'Extend and Replace', explanation: '3 replaces 5 as the smallest tail for length 2. Then 7 extends to length 3, and 101 extends to length 4.', state: { dp: [2, 3, 7, 101], currentIdx: 6, action: 'tails=[2,3,7,101]. Length = 4.' } },
    { id: 4, title: 'Keep Length, Improve Tail', explanation: '18 replaces 101 at the first position whose tail is at least 18. The final tails are [2,3,7,18], so the LIS length is 4. These tails are not necessarily one subsequence.', state: { dp: [2, 3, 7, 18], currentIdx: 3, action: 'Replace 101 with 18. Return tails.length = 4.', found: true } },
  ],
  pseudocode: `tails ← empty array
FOR each value in nums:
    position ← LOWER_BOUND(tails, value)
    IF position equals length(tails):
        APPEND value to tails
    ELSE:
        tails[position] ← value
RETURN length(tails)`,
  implementations: {
    java: `import java.util.ArrayList;
import java.util.List;

class Solution {
    public int lengthOfLIS(int[] nums) {
        List<Integer> tails = new ArrayList<>();
        for (int value : nums) {
            int left = 0, right = tails.size();
            while (left < right) {
                int mid = left + (right - left) / 2;
                if (tails.get(mid) < value) left = mid + 1;
                else right = mid;
            }
            if (left == tails.size()) tails.add(value);
            else tails.set(left, value);
        }
        return tails.size();
    }
}`,
    python: `from bisect import bisect_left

class Solution:
    def lengthOfLIS(self, nums: list[int]) -> int:
        tails = []
        for value in nums:
            position = bisect_left(tails, value)
            if position == len(tails):
                tails.append(value)
            else:
                tails[position] = value
        return len(tails)`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tails;
        for (int value : nums) {
            auto position = lower_bound(tails.begin(), tails.end(), value);
            if (position == tails.end()) tails.push_back(value);
            else *position = value;
        }
        return tails.size();
    }
};`,
  },
  javaExplanation: [
    { line: 'if (tails.get(mid) < value) left = mid + 1;', note: 'Find the first tail greater than or equal to value; equality replaces rather than extends for strict increase.' },
    { line: 'if (left == tails.size()) tails.add(value);', note: 'Only a value larger than every tail increases the best subsequence length.' },
    { line: 'else tails.set(left, value);', note: 'Improve the endpoint for this length without changing the length count.' },
  ],
  complexity: { time: 'O(N log N)', space: 'O(N)', aux: 'O(N)', explanation: 'Each value performs one binary search over tails.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every subsequence. The standard O(N²) DP is a useful simpler baseline before this optimization.' },
  commonMistakes: [
    { title: 'Treat tails as the actual subsequence', detail: 'The tails array only stores optimal endpoints; predecessor tracking is required to reconstruct a subsequence.' },
    { title: 'Use upper_bound for strict increase', detail: 'Strict LIS uses lower_bound (first value >= current); upper_bound computes a non-decreasing sequence.' },
    { title: 'Assume adjacency', detail: 'Subsequence preserves order but can skip elements; a subarray must be contiguous.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Longest Increasing Subsequence', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
    { level: 'Medium', title: 'Number of Longest Increasing Subsequence', url: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/' },
    { level: 'Hard', title: 'Russian Doll Envelopes', url: 'https://leetcode.com/problems/russian-doll-envelopes/' },
  ],
  quickRevision: ['tails[k] = smallest tail for length k+1.', 'Strict LIS uses lower_bound.', 'Append grows length; replace improves an endpoint.', 'Return tails.length.'],
};

attachImplementations(climbingStairs, {
  pseudocode: `prevTwo ← 1; prevOne ← 1
IF n <= 2: RETURN n
FOR step from 3 to n:
  current ← prevOne + prevTwo
  prevTwo ← prevOne; prevOne ← current
RETURN prevOne`,
  python: `class Solution:
  def climbStairs(self, n: int) -> int:
    if n <= 2:
      return n
    prev_two, prev_one = 1, 2
    for _ in range(3, n + 1):
      prev_two, prev_one = prev_one, prev_two + prev_one
    return prev_one`,
  cpp: `class Solution {
public:
  int climbStairs(int n) {
    if (n <= 2) return n;
    int prevTwo = 1, prevOne = 2;
    for (int step = 3; step <= n; step++) {
      int current = prevTwo + prevOne;
      prevTwo = prevOne; prevOne = current;
    }
    return prevOne;
  }
};`,
});

attachImplementations(knapsack, {
  pseudocode: `dp[0..capacity] ← 0
FOR each item (weight, value):
  FOR capacity from W down to weight:
    dp[capacity] ← MAX(dp[capacity], value + dp[capacity - weight])
RETURN dp[W]`,
  python: `class Solution:
  def knapsack(self, weights: list[int], values: list[int], capacity: int) -> int:
    best = [0] * (capacity + 1)
    for weight, value in zip(weights, values):
      for room in range(capacity, weight - 1, -1):
        best[room] = max(best[room], value + best[room - weight])
    return best[capacity]`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

int knapsack(const vector<int>& weights, const vector<int>& values, int capacity) {
  vector<int> best(capacity + 1, 0);
  for (int item = 0; item < weights.size(); item++)
    for (int room = capacity; room >= weights[item]; room--)
      best[room] = max(best[room], values[item] + best[room - weights[item]]);
  return best[capacity];
}`,
});

attachImplementations(lcs, {
  pseudocode: `dp ← zero matrix of size (M + 1) × (N + 1)
FOR i from 1 to M:
  FOR j from 1 to N:
    IF text1[i-1] == text2[j-1]: dp[i][j] ← dp[i-1][j-1] + 1
    ELSE: dp[i][j] ← MAX(dp[i-1][j], dp[i][j-1])
RETURN dp[M][N]`,
  python: `class Solution:
  def longestCommonSubsequence(self, text1: str, text2: str) -> int:
    rows, cols = len(text1), len(text2)
    dp = [[0] * (cols + 1) for _ in range(rows + 1)]
    for row in range(1, rows + 1):
      for col in range(1, cols + 1):
        if text1[row - 1] == text2[col - 1]:
          dp[row][col] = dp[row - 1][col - 1] + 1
        else:
          dp[row][col] = max(dp[row - 1][col], dp[row][col - 1])
    return dp[rows][cols]`,
  cpp: `#include <vector>
#include <string>
#include <algorithm>
using namespace std;

class Solution {
public:
  int longestCommonSubsequence(string first, string second) {
    int m = first.size(), n = second.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++) {
      if (first[i - 1] == second[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
      else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
    }
    return dp[m][n];
  }
};`,
});

export const gridDP = {
  id: 'grid-dp',
  patternId: 'dynamic-programming',
  title: 'Grid DP: Paths and Minimum Cost',
  subtitle: 'Build Answers from Top and Left',
  type: 'grid-dp',
  difficulty: 'Medium',
  coreConcept: {
    what: 'For a grid with right/down movement, the state at a cell combines the ways or costs from its top and left predecessors.',
    why: 'Every valid path to a cell must enter from one of those predecessor cells, so a row-by-row recurrence avoids enumerating exponentially many paths.',
    when: 'Count paths or minimize accumulated cost in a grid, including obstacle constraints.',
    properties: ['Unique paths: dp[r][c]=dp[r-1][c]+dp[r][c-1].', 'Minimum cost: cost[r][c]+min(top,left).', 'Blocked cells have zero ways or unreachable cost.', 'Time O(RC); space O(RC), reducible to O(C).'],
  },
  patternRecognition: {
    clues: ['Grid asks for number of paths or minimum accumulated cost.', 'Moves are restricted, often right and down.', 'A cell depends on a small set of neighboring states.'],
    inputs: ['Rectangular grid, optionally with obstacles or cell costs'],
    constraints: ['Clarify allowed moves and whether obstacles/costs are present.'],
  },
  steps: [
    { id: 0, title: 'Seed the Start Cell', explanation: 'For a 3x3 open grid, there is one way to be at the start (0,0). Set dp[0][0]=1. Every other cell begins with zero ways.', state: { dp: [[1,0,0],[0,0,0],[0,0,0]], row: 0, col: 0, action: 'One path reaches the start.' } },
    { id: 1, title: 'Fill the First Row and Column', explanation: 'With only right/down moves and no obstacles, every cell in the first row has one path from the start; likewise for the first column. These form the boundaries for the recurrence.', state: { dp: [[1,1,1],[1,0,0],[1,0,0]], row: 1, col: 0, action: 'Boundary cells each have one path.' } },
    { id: 2, title: 'Combine Predecessors', explanation: 'At (1,1), paths arrive from top and left: 1+1=2. At (2,2), the values above and left are 3 and 3, so there are 6 paths. The same table structure supports minimum cost by replacing addition with min plus the current cell cost.', state: { dp: [[1,1,1],[1,2,3],[1,3,6]], row: 2, col: 2, maxSum: 6, action: 'Unique paths to bottom-right = 6.', found: true } },
  ],
  pseudocode: `dp ← zero matrix R × C
IF start or destination is blocked: RETURN 0
dp[0][0] ← 1
FOR each cell in row-major order:
    IF cell is blocked: dp[r][c] ← 0
    ELSE:
        IF r > 0: dp[r][c] += dp[r-1][c]
        IF c > 0: dp[r][c] += dp[r][c-1]
RETURN dp[R-1][C-1]`,
  implementations: {
    java: `class Solution {
    public int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int rows = obstacleGrid.length, cols = obstacleGrid[0].length;
        int[][] dp = new int[rows][cols];
        if (obstacleGrid[0][0] == 1) return 0;
        dp[0][0] = 1;
        for (int row = 0; row < rows; row++) for (int col = 0; col < cols; col++) {
            if (obstacleGrid[row][col] == 1) { dp[row][col] = 0; continue; }
            if (row > 0) dp[row][col] += dp[row - 1][col];
            if (col > 0) dp[row][col] += dp[row][col - 1];
        }
        return dp[rows - 1][cols - 1];
    }

    public int minPathSum(int[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        int[][] dp = new int[rows][cols];
        dp[0][0] = grid[0][0];
        for (int row = 0; row < rows; row++) for (int col = 0; col < cols; col++) {
            if (row == 0 && col == 0) continue;
            int top = row == 0 ? Integer.MAX_VALUE : dp[row - 1][col];
            int left = col == 0 ? Integer.MAX_VALUE : dp[row][col - 1];
            dp[row][col] = grid[row][col] + Math.min(top, left);
        }
        return dp[rows - 1][cols - 1];
    }
}`,
    python: `class Solution:
    def uniquePathsWithObstacles(self, obstacleGrid: list[list[int]]) -> int:
        rows, cols = len(obstacleGrid), len(obstacleGrid[0])
        dp = [[0] * cols for _ in range(rows)]
        if obstacleGrid[0][0]:
            return 0
        dp[0][0] = 1
        for row in range(rows):
            for col in range(cols):
                if obstacleGrid[row][col]:
                    dp[row][col] = 0
                    continue
                if row: dp[row][col] += dp[row - 1][col]
                if col: dp[row][col] += dp[row][col - 1]
        return dp[-1][-1]

    def minPathSum(self, grid: list[list[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        dp = [[0] * cols for _ in range(rows)]
        dp[0][0] = grid[0][0]
        for row in range(rows):
            for col in range(cols):
                if row == 0 and col == 0: continue
                dp[row][col] = grid[row][col] + min(
                    dp[row - 1][col] if row else float('inf'),
                    dp[row][col - 1] if col else float('inf'))
        return dp[-1][-1]`,
    cpp: `#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        vector<vector<int>> dp(rows, vector<int>(cols, 0));
        if (grid[0][0]) return 0;
        dp[0][0] = 1;
        for (int r = 0; r < rows; r++) for (int c = 0; c < cols; c++) {
            if (grid[r][c]) { dp[r][c] = 0; continue; }
            if (r > 0) dp[r][c] += dp[r - 1][c];
            if (c > 0) dp[r][c] += dp[r][c - 1];
        }
        return dp[rows - 1][cols - 1];
    }
    int minPathSum(vector<vector<int>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        vector<vector<int>> dp(rows, vector<int>(cols, 0)); dp[0][0] = grid[0][0];
        for (int r = 0; r < rows; r++) for (int c = 0; c < cols; c++) {
            if (r == 0 && c == 0) continue;
            int top = r ? dp[r - 1][c] : INT_MAX;
            int left = c ? dp[r][c - 1] : INT_MAX;
            dp[r][c] = grid[r][c] + min(top, left);
        }
        return dp[rows - 1][cols - 1];
    }
};`,
  },
  javaExplanation: [
    { line: 'if (obstacleGrid[row][col] == 1) { dp[row][col] = 0; continue; }', note: 'An obstacle is unreachable, so no path can pass through that state.' },
    { line: 'dp[row][col] += dp[row - 1][col];', note: 'Add paths entering from above; the left predecessor is added similarly.' },
  ],
  complexity: { time: 'O(R*C)', space: 'O(R*C)', aux: 'O(R*C)', explanation: 'Each cell is computed once from constant-time predecessor states.' },
  bruteForce: { time: 'O(2^(R+C))', space: 'O(R+C)', note: 'Enumerate right/down paths recursively; obstacles can prune branches but not remove exponential worst-case growth.' },
  commonMistakes: [
    { title: 'Forget blocked start or destination', detail: 'If either is blocked, there are zero valid paths.' },
    { title: 'Use only one transition for path counts', detail: 'A cell can be reached from both above and left; add both counts.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Unique Paths', url: 'https://leetcode.com/problems/unique-paths/' },
    { level: 'Medium', title: 'Unique Paths II', url: 'https://leetcode.com/problems/unique-paths-ii/' },
    { level: 'Medium', title: 'Minimum Path Sum', url: 'https://leetcode.com/problems/minimum-path-sum/' },
  ],
  quickRevision: ['State is paths/cost to reach cell.', 'Unique paths sum top + left.', 'Minimum cost adds cell value to min(top,left).', 'Blocked cells are unreachable.'],
};

export const stockStateMachine = {
  id: 'stock-state-machine',
  patternId: 'dynamic-programming',
  title: 'Stock DP: At Most Two Transactions',
  subtitle: 'Track Buy/Sell States',
  type: 'stock-state-machine',
  difficulty: 'Hard',
  coreConcept: {
    what: 'Track the best profit after each possible action state: first buy, first sell, second buy, second sell.',
    why: 'The transaction limit is small and the best profit for each state depends only on the previous day’s states, so a constant-size state machine replaces trying every buy/sell pair.',
    when: 'Stock problems limit the number of transactions or constrain holding/selling actions.',
    properties: ['Initialize buy states to negative infinity and sell states to zero.', 'Update states in transaction order for each price.', 'At most two transactions means at most two completed sells.', 'Time O(N), space O(1).'],
  },
  patternRecognition: {
    clues: ['Maximize profit with at most K buy/sell transactions.', 'Actions have a state such as holding vs not holding.', 'Small K permits a compact state machine; general K uses O(K) states.'],
    inputs: ['Daily prices'],
    constraints: ['At most two transactions; cannot hold multiple shares simultaneously.'],
  },
  steps: [
    { id: 0, title: 'Initialize Four States', explanation: 'For prices [3,3,5,0,0,3,1,4], define firstBuy, firstSell, secondBuy, secondSell. Before processing prices, buys are impossible (−∞) and sells have profit 0.', state: { dp: [0, -Infinity, 0, -Infinity, 0], currentIdx: 0, action: 'State: [cash, buy1, sell1, buy2, sell2].' } },
    { id: 1, title: 'Process Price 3', explanation: 'Buying once at price 3 sets buy1=-3. Selling that share at the same price leaves sell1=0. The second buy/sell states are updated from the best first-transaction profit.', state: { dp: [0, -3, 0, -3, 0], currentIdx: 0, action: 'After price 3: buy1=-3, sell1=0.' } },
    { id: 2, title: 'Use the First Peak', explanation: 'At price 5, selling the first share yields profit 2. This profit becomes the cash available before a second buy.', state: { dp: [0, -3, 2, -3, 2], currentIdx: 2, action: 'First transaction profit reaches 2.' } },
    { id: 3, title: 'Two Transactions Beat One', explanation: 'At price 0, buy2 can be funded by sell1=2, so buy2=2. At price 4, sell2 reaches 6. The maximum profit using at most two transactions is 6.', state: { dp: [0, 0, 4, 1, 6], currentIdx: 7, maxSum: 6, action: 'Return secondSell = 6.', found: true } },
  ],
  pseudocode: `buy1 ← -INFINITY; sell1 ← 0
buy2 ← -INFINITY; sell2 ← 0
FOR each price:
    buy1 ← MAX(buy1, -price)
    sell1 ← MAX(sell1, buy1 + price)
    buy2 ← MAX(buy2, sell1 - price)
    sell2 ← MAX(sell2, buy2 + price)
RETURN sell2`,
  implementations: {
    java: `class Solution {
    public int maxProfit(int[] prices) {
        int buy1 = Integer.MIN_VALUE, sell1 = 0;
        int buy2 = Integer.MIN_VALUE, sell2 = 0;
        for (int price : prices) {
            buy1 = Math.max(buy1, -price);
            sell1 = Math.max(sell1, buy1 + price);
            buy2 = Math.max(buy2, sell1 - price);
            sell2 = Math.max(sell2, buy2 + price);
        }
        return sell2;
    }
}`,
    python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        buy1 = buy2 = float('-inf')
        sell1 = sell2 = 0
        for price in prices:
            buy1 = max(buy1, -price)
            sell1 = max(sell1, buy1 + price)
            buy2 = max(buy2, sell1 - price)
            sell2 = max(sell2, buy2 + price)
        return sell2`,
    cpp: `#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int buy1 = INT_MIN, sell1 = 0, buy2 = INT_MIN, sell2 = 0;
        for (int price : prices) {
            buy1 = max(buy1, -price);
            sell1 = max(sell1, buy1 + price);
            buy2 = max(buy2, sell1 - price);
            sell2 = max(sell2, buy2 + price);
        }
        return sell2;
    }
};`,
  },
  javaExplanation: [
    { line: 'buy1 = Math.max(buy1, -price);', note: 'Either keep the previous best first buy or buy today.' },
    { line: 'sell2 = Math.max(sell2, buy2 + price);', note: 'The final state is the best profit after completing at most two sells.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Four state variables are updated once per day.' },
  bruteForce: { time: 'O(N^4)', space: 'O(1)', note: 'Enumerate two buy/sell pairs; state DP avoids trying every combination.' },
  commonMistakes: [
    { title: 'Update states out of order', detail: 'The current day transitions must follow buy1, sell1, buy2, sell2; simultaneous updates can be written with previous-day copies if semantics require it.' },
    { title: 'Confuse at-most with exactly K trades', detail: 'Zero-profit initialization means transactions are optional, matching “at most two”.'},
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock III', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/' },
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock IV', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/' },
    { level: 'Medium', title: 'Best Time to Buy and Sell Stock with Cooldown', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/' },
  ],
  quickRevision: ['Track buy1/sell1/buy2/sell2.', 'Buy state subtracts price.', 'Sell state adds price.', 'General K uses O(K) transaction states.'],
};

// ============================================================
// INTERVAL DP — Burst Balloons
// ============================================================
export const intervalDP = {
  id: 'interval-dp',
  patternId: 'dynamic-programming',
  title: 'Interval DP (Burst Balloons)',
  subtitle: 'Think Last, Not First',
  type: 'interval-dp',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Solve a problem over a range [i, j] by deciding which element is handled LAST inside that range, then combining the two resulting sub-intervals.',
    why: 'If you pick the last balloon to burst in [i, j], the left sub-interval [i, k] and right sub-interval [k, j] become independent — their balloons are already gone when you burst k.',
    when: 'The cost of an action depends on the remaining elements in a range, making left-to-right simulation hard but a "last action" framing tractable.',
    properties: [
      'Pad the array with 1s on both ends so boundary multiplications are always defined.',
      'dp[i][j] = max coins from bursting all balloons strictly between i and j.',
      'Transition: for each k in (i, j): dp[i][j] = max(dp[i][j], dp[i][k] + nums[i]*nums[k]*nums[j] + dp[k][j]).',
      'Fill by increasing interval length to ensure sub-intervals are computed first.',
      'Time O(N³), Space O(N²). Classic alternative: Matrix Chain Multiplication.',
    ],
  },

  patternRecognition: {
    clues: [
      'Removing an element changes the cost of removing its neighbors.',
      '"Maximum coins from bursting all balloons".',
      'Matrix Chain Multiplication or polygon triangulation structure.',
    ],
    inputs: ['Array of values (balloons/matrices)'],
    constraints: ['O(N³) time and O(N²) space; feasible up to N≈500'],
  },

  steps: [
    {
      id: 0,
      title: 'Pad the Array',
      explanation: 'Input nums = [3, 1, 5, 8]. We pad with sentinel 1s: padded = [1, 3, 1, 5, 8, 1]. Indices 0 and 5 are boundaries that are never burst — they provide safe multipliers for the first and last real balloon.',
      state: { dp: [], currentIdx: 0, action: 'padded = [1, 3, 1, 5, 8, 1]. Boundaries at 0 and 5.' },
    },
    {
      id: 1,
      title: 'Base: Length-1 Intervals',
      explanation: 'For each single balloon k between boundaries i and j, dp[i][j] = nums[i] * nums[k] * nums[j]. For example, dp[0][2]: k=1, coins = 1*3*1 = 3. dp[1][3]: k=2, coins = 3*1*5 = 15.',
      state: { dp: [], currentIdx: 1, action: 'Fill intervals of length 2 (one inner element).' },
    },
    {
      id: 2,
      title: 'Expand to Length-2 Intervals',
      explanation: 'For dp[0][3] (balloons 1, 2 inside), try k=1: dp[0][1] + 1*3*5 + dp[1][3] = 0 + 15 + 15 = 30. Try k=2: dp[0][2] + 1*1*5 + dp[2][3] = 3 + 5 + 5 = 13. Best: dp[0][3] = 30.',
      state: { dp: [], currentIdx: 2, action: 'dp[0][3] = max(30, 13) = 30.' },
    },
    {
      id: 3,
      title: 'Fill Full Interval',
      explanation: 'For dp[0][5] (all four balloons), try each k from 1 to 4 as the LAST burst. k=4 gives: dp[0][4] + 1*8*1 + dp[4][5] = best_left + 8 + 0. Working through all k, the maximum total coins is 167.',
      state: { dp: [], currentIdx: 3, action: 'dp[0][5] = 167 (burst order 1, 5, 3, 8 → coins 3+15+40+72=... computes to 167).', found: true },
    },
  ],

  pseudocode: `nums ← [1] + nums + [1]          // pad boundaries
n ← length(nums)
dp ← zero matrix n × n

FOR length from 2 to n - 1:        // interval length
  FOR i from 0 to n - 1 - length:
    j ← i + length
    FOR k from i + 1 to j - 1:     // k is last burst inside (i, j)
      coins ← nums[i] * nums[k] * nums[j]
      dp[i][j] ← MAX(dp[i][j], dp[i][k] + coins + dp[k][j])

RETURN dp[0][n - 1]`,

  implementations: {
    python: `class Solution:
    def maxCoins(self, nums: list[int]) -> int:
        nums = [1] + nums + [1]
        n = len(nums)
        dp = [[0] * n for _ in range(n)]

        for length in range(2, n):          # interval length
            for i in range(0, n - length):
                j = i + length
                for k in range(i + 1, j):   # k is the last burst
                    coins = nums[i] * nums[k] * nums[j]
                    dp[i][j] = max(dp[i][j], dp[i][k] + coins + dp[k][j])

        return dp[0][n - 1]`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int maxCoins(vector<int>& nums) {
        nums.insert(nums.begin(), 1);
        nums.push_back(1);
        int n = nums.size();
        vector<vector<int>> dp(n, vector<int>(n, 0));

        for (int length = 2; length < n; length++) {
            for (int i = 0; i < n - length; i++) {
                int j = i + length;
                for (int k = i + 1; k < j; k++) {
                    int coins = nums[i] * nums[k] * nums[j];
                    dp[i][j] = max(dp[i][j], dp[i][k] + coins + dp[k][j]);
                }
            }
        }
        return dp[0][n - 1];
    }
};`,
    java: `import java.util.Arrays;

class Solution {
    public int maxCoins(int[] nums) {
        int[] padded = new int[nums.length + 2];
        padded[0] = 1;
        padded[padded.length - 1] = 1;
        for (int i = 0; i < nums.length; i++) padded[i + 1] = nums[i];

        int n = padded.length;
        int[][] dp = new int[n][n];

        for (int length = 2; length < n; length++) {
            for (int i = 0; i < n - length; i++) {
                int j = i + length;
                for (int k = i + 1; k < j; k++) {
                    int coins = padded[i] * padded[k] * padded[j];
                    dp[i][j] = Math.max(dp[i][j], dp[i][k] + coins + dp[k][j]);
                }
            }
        }
        return dp[0][n - 1];
    }
}`,
  },

  javaCode: `class Solution {
    public int maxCoins(int[] nums) {
        int[] padded = new int[nums.length + 2];
        padded[0] = 1; padded[padded.length - 1] = 1;
        for (int i = 0; i < nums.length; i++) padded[i + 1] = nums[i];
        int n = padded.length;
        int[][] dp = new int[n][n];
        for (int length = 2; length < n; length++)
            for (int i = 0; i < n - length; i++) {
                int j = i + length;
                for (int k = i + 1; k < j; k++) {
                    int coins = padded[i] * padded[k] * padded[j];
                    dp[i][j] = Math.max(dp[i][j], dp[i][k] + coins + dp[k][j]);
                }
            }
        return dp[0][n - 1];
    }
}`,

  javaExplanation: [
    { line: 'padded[0] = 1; padded[padded.length - 1] = 1;', note: 'Sentinel boundaries ensure the first and last balloon always have a valid multiplier.' },
    { line: 'for (int length = 2; length < n; length++)', note: 'Build solutions for all intervals of length 2, then 3, … so sub-intervals are ready when needed.' },
    { line: 'for (int k = i + 1; k < j; k++)', note: 'k is the LAST balloon burst inside (i, j). After it goes, the two sub-intervals are independent.' },
    { line: 'dp[i][j] = Math.max(dp[i][j], dp[i][k] + coins + dp[k][j]);', note: 'Coins from k = boundary_left × nums[k] × boundary_right, added to already-solved sub-intervals.' },
  ],

  complexity: {
    time: 'O(N³)',
    space: 'O(N²)',
    aux: 'O(N²)',
    explanation: 'Three nested loops over interval indices. The dp table is N×N. Classic Matrix Chain Multiplication has the same complexity.',
  },

  bruteForce: {
    time: 'O(N!)',
    space: 'O(N)',
    note: 'Try every permutation of burst order. Exponential in N.',
  },

  commonMistakes: [
    { title: 'Think "first" burst instead of "last"', detail: 'Picking the first burst makes sub-problems dependent on each other. Picking the last burst cleanly partitions them.' },
    { title: 'Forget to pad with 1s', detail: 'Without boundary sentinels, the edge balloons have no valid neighbor for the multiplication formula.' },
    { title: 'Fill intervals by left index instead of length', detail: 'Sub-intervals must be solved before the larger interval that contains them; iterating by increasing length guarantees this.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Burst Balloons', url: 'https://leetcode.com/problems/burst-balloons/' },
    { level: 'Hard', title: 'Strange Printer', url: 'https://leetcode.com/problems/strange-printer/' },
    { level: 'Hard', title: 'Remove Boxes', url: 'https://leetcode.com/problems/remove-boxes/' },
  ],

  quickRevision: [
    'Pad array with 1s on both ends.',
    'dp[i][j] = max coins bursting all in (i, j).',
    'k is the LAST burst: dp[i][k] + nums[i]*nums[k]*nums[j] + dp[k][j].',
    'Fill by increasing interval length.',
    'O(N³) time, O(N²) space.',
  ],
};

// ============================================================
// K-TRANSACTION STOCKS — LeetCode 188
// ============================================================
export const kTransactionStocks = {
  id: 'k-transaction-stocks',
  patternId: 'dynamic-programming',
  title: 'K-Transaction Stock DP',
  subtitle: 'Generalized State Machine for K Trades',
  type: 'k-transaction-stocks',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Find the maximum profit from at most K buy/sell transactions, where you must sell before buying again.',
    why: 'Model K transaction slots as K pairs of (hold, cash) states updated each day. Each pair depends only on the previous day, so O(K) rolling state replaces O(N·K) space.',
    when: 'Stock problems with a transaction limit K. Degenerate cases: K=1 (single pass min/max), K=2 (four states), K≥N/2 (unlimited, greedy sum of rises).',
    properties: [
      'hold[k] = best profit while HOLDING stock after using at most k buys.',
      'cash[k] = best profit while NOT holding stock after at most k completed sells.',
      'Transition per price: hold[k] = max(hold[k], cash[k-1] - price); cash[k] = max(cash[k], hold[k] + price).',
      'Initialize all hold[k] = -Infinity, cash[k] = 0.',
      'Time O(N·K), Space O(K).',
    ],
  },

  patternRecognition: {
    clues: [
      '"At most K transactions".',
      'You cannot hold multiple shares simultaneously.',
      'Profit chain where each transaction builds on the last.',
    ],
    inputs: ['Daily prices array', 'Integer K'],
    constraints: ['If 2*K >= N, every profitable day is reachable — treat as unlimited transactions.'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize States',
      explanation: 'k=2, prices=[3,2,6,5,0,3]. We need 2 transaction slots. hold[1], hold[2] = -∞ (cannot hold anything yet); cash[1], cash[2] = 0 (no profit without a trade). The -∞ sentinel prevents using a buy before we could have afforded it.',
      state: { dp: [0, 0], currentIdx: 0, action: 'hold[1]=hold[2]=-∞, cash[1]=cash[2]=0.' },
    },
    {
      id: 1,
      title: 'Day 1: Price = 3',
      explanation: 'hold[1] = max(-∞, cash[0]-3) = max(-∞, 0-3) = -3. hold[2] = max(-∞, cash[1]-3) = -3. No cash changes because we cannot sell without first holding.',
      state: { dp: [-3, -3], currentIdx: 0, action: 'After price 3: hold[1]=-3, hold[2]=-3.' },
    },
    {
      id: 2,
      title: 'Day 2: Price = 2',
      explanation: 'hold[1] = max(-3, 0-2) = -2 (buying at 2 is better). hold[2] stays -2 similarly. No completed sells yet, so both cash values remain 0.',
      state: { dp: [-2, -2], currentIdx: 1, action: 'Better buy at 2: hold[1]=hold[2]=-2.' },
    },
    {
      id: 3,
      title: 'Day 3: Price = 6 — First Transaction',
      explanation: 'hold[1] stays -2 (selling now gives 4, but we lock that into cash[1]). cash[1] = max(0, -2+6) = 4. hold[2] = max(-2, cash[1]-6) = max(-2, 4-6) = -2. cash[2] = max(0, -2+6) = 4.',
      state: { dp: [4, 4], currentIdx: 2, action: 'First sell at 6: cash[1]=4, cash[2]=4.' },
    },
    {
      id: 4,
      title: 'Day 5: Price = 0 — Second Buy',
      explanation: 'hold[2] = max(-2, cash[1]-0) = max(-2, 4-0) = 4. This means the second buy is effectively funded by the first sell profit of 4.',
      state: { dp: [4, 4], currentIdx: 4, action: 'Second buy at 0: hold[2]=4 (profit 4 carried over).' },
    },
    {
      id: 5,
      title: 'Day 6: Price = 3 — Second Sell',
      explanation: 'cash[2] = max(4, hold[2]+3) = max(4, 4+3) = 7. The final answer is cash[2] = 7: buy at 2, sell at 6, buy at 0, sell at 3.',
      state: { dp: [4, 7], currentIdx: 5, action: 'cash[2] = 7. Return 7.', found: true },
    },
  ],

  pseudocode: `IF 2 * k >= length(prices): RETURN sum of all positive daily differences

hold ← array(k + 1, -INFINITY)
cash ← array(k + 1, 0)

FOR each price in prices:
    FOR t from k down to 1:
        hold[t] ← MAX(hold[t], cash[t - 1] - price)
        cash[t] ← MAX(cash[t], hold[t] + price)

RETURN cash[k]`,

  implementations: {
    python: `class Solution:
    def maxProfit(self, k: int, prices: list[int]) -> int:
        n = len(prices)
        if not prices or k == 0:
            return 0
        # Unlimited transactions when k is large enough
        if 2 * k >= n:
            return sum(max(prices[i] - prices[i - 1], 0) for i in range(1, n))

        hold = [float('-inf')] * (k + 1)
        cash = [0] * (k + 1)

        for price in prices:
            for t in range(k, 0, -1):
                hold[t] = max(hold[t], cash[t - 1] - price)
                cash[t] = max(cash[t], hold[t] + price)

        return cash[k]`,
    cpp: `#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

class Solution {
public:
    int maxProfit(int k, vector<int>& prices) {
        int n = prices.size();
        if (n == 0 || k == 0) return 0;
        if (2 * k >= n) {
            int profit = 0;
            for (int i = 1; i < n; i++) profit += max(prices[i] - prices[i - 1], 0);
            return profit;
        }
        vector<int> hold(k + 1, INT_MIN), cash(k + 1, 0);
        for (int price : prices) {
            for (int t = k; t >= 1; t--) {
                hold[t] = max(hold[t], cash[t - 1] - price);
                cash[t] = max(cash[t], hold[t] + price);
            }
        }
        return cash[k];
    }
};`,
    java: `class Solution {
    public int maxProfit(int k, int[] prices) {
        int n = prices.length;
        if (n == 0 || k == 0) return 0;
        // When k is large enough, treat as unlimited transactions
        if (2 * k >= n) {
            int profit = 0;
            for (int i = 1; i < n; i++) profit += Math.max(prices[i] - prices[i - 1], 0);
            return profit;
        }
        int[] hold = new int[k + 1];
        int[] cash = new int[k + 1];
        java.util.Arrays.fill(hold, Integer.MIN_VALUE);
        for (int price : prices) {
            for (int t = k; t >= 1; t--) {
                hold[t] = Math.max(hold[t], cash[t - 1] - price);
                cash[t] = Math.max(cash[t], hold[t] + price);
            }
        }
        return cash[k];
    }
}`,
  },

  javaCode: `class Solution {
    public int maxProfit(int k, int[] prices) {
        int n = prices.length;
        if (n == 0 || k == 0) return 0;
        if (2 * k >= n) {
            int profit = 0;
            for (int i = 1; i < n; i++) profit += Math.max(prices[i] - prices[i - 1], 0);
            return profit;
        }
        int[] hold = new int[k + 1];
        int[] cash = new int[k + 1];
        java.util.Arrays.fill(hold, Integer.MIN_VALUE);
        for (int price : prices) {
            for (int t = k; t >= 1; t--) {
                hold[t] = Math.max(hold[t], cash[t - 1] - price);
                cash[t] = Math.max(cash[t], hold[t] + price);
            }
        }
        return cash[k];
    }
}`,

  javaExplanation: [
    { line: 'if (2 * k >= n)', note: 'When K is large enough to trade every profitable day, the problem reduces to summing all positive price deltas.' },
    { line: 'java.util.Arrays.fill(hold, Integer.MIN_VALUE);', note: 'Sentinel prevents using a buy before the first price is processed.' },
    { line: 'for (int t = k; t >= 1; t--)', note: 'Iterate transactions in reverse so each day each slot is updated from the previous slot\'s state, not the current day\'s updated state.' },
    { line: 'hold[t] = Math.max(hold[t], cash[t - 1] - price);', note: 'Either keep the current holding or buy today using profit from t-1 completed transactions.' },
    { line: 'cash[t] = Math.max(cash[t], hold[t] + price);', note: 'Either keep the current cash or sell today to complete transaction t.' },
  ],

  complexity: {
    time: 'O(N * K)',
    space: 'O(K)',
    aux: 'O(K)',
    explanation: 'Two passes: outer over N prices, inner over K transaction slots. Only 2*(K+1) state variables are needed.',
  },

  bruteForce: {
    time: 'O(N^(2K))',
    space: 'O(K)',
    note: 'Enumerate every combination of K buy/sell pairs from N days.',
  },

  commonMistakes: [
    { title: 'Forget the 2K ≥ N shortcut', detail: 'Without it, very large K can cause TLE or memory errors building a full 2D table.' },
    { title: 'Update slots in forward order', detail: 'Updating slot t from an already-updated slot t-1 in the same price iteration lets one day count as both a buy and a sell.' },
    { title: 'Confuse "at most K" with "exactly K"', detail: 'Zero-initialized cash means transactions are optional; the DP naturally picks the best number up to K.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Best Time to Buy and Sell Stock (k=1)', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock III (k=2)', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/' },
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock IV (general k)', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/' },
    { level: 'Medium', title: 'Best Time to Buy and Sell Stock with Cooldown', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/' },
  ],

  quickRevision: [
    'hold[k] = best profit while holding after k buys.',
    'cash[k] = best profit not holding after k sells.',
    'Transition: hold[t]=max(hold[t], cash[t-1]-price); cash[t]=max(cash[t], hold[t]+price).',
    'Iterate t in reverse to avoid same-day buy+sell.',
    'If 2K≥N, sum all positive deltas (unlimited).',
    'O(N·K) time, O(K) space.',
  ],
};

export const dpSubPatterns = [climbingStairs, houseRobber, knapsack, coinChange, lcs, longestIncreasingSubsequence, gridDP, stockStateMachine, intervalDP, kTransactionStocks];

export const dpOverview = {
  id: 'dynamic-programming',
  title: 'Dynamic Programming',
  subtitle: 'Break complex problems into overlapping subproblems',
  introduction: 'Dynamic Programming (DP) is a method for solving complex problems by breaking them down into simpler subproblems. It is only applicable when the problem has "optimal substructure" and "overlapping subproblems". We store the results of subproblems to avoid redundant computation (memoization/tabulation).',
  coreConcept: {
    what: 'Storing intermediate results to avoid recalculating the same state multiple times.',
    why: 'Turns exponential time complexity O(2^N) into polynomial time O(N^2) or O(N).',
    when: 'Optimization problems, counting paths, string comparisons, or subset sum.',
  },
  whenToUse: [
    'The problem asks for the maximum/minimum/number of ways.',
    'You can identify a recurrence relation.',
    'The recursive solution has overlapping subproblems.',
  ],
  recognitionClues: [
    '"Number of ways to..."',
    '"Maximum profit..."',
    '"Edit distance / LCS"',
    'Choices between "take it" or "leave it".',
  ],
  importantProperties: [
    'Optimal Substructure: optimal solution built from optimal sub-solutions.',
    'Overlapping Subproblems: the same sub-problem is solved multiple times.',
    'State & Transition: define what a state is, and how to move to the next.',
  ],
  comparison: [
    { aspect: '1D DP', when: 'Fibonacci, House Robber', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Knapsack', when: 'Subset Sum', time: 'O(N * W)', space: 'O(N * W)' },
    { aspect: 'String DP', when: 'LCS, Edit Distance', time: 'O(M * N)', space: 'O(M * N)' },
  ],
  commonMistakes: [
    { title: 'Wrong Base Cases', detail: 'A single incorrect base case will propagate errors through the entire DP table.' },
    { title: 'Trying to Greedy a DP problem', detail: 'If the problem has overlapping subproblems, a locally optimal choice (Greedy) will often fail to find the global optimum.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/' },
    { level: 'Medium', title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/' },
    { level: 'Medium', title: 'Longest Common Subsequence', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
    { level: 'Hard', title: 'Edit Distance', url: 'https://leetcode.com/problems/edit-distance/' },
  ],
};