import { attachImplementations } from './attachImplementations';

// ============================================================
// 1. CLIMBING STAIRS — 1D DP (N=8, 10 steps)
// ============================================================
export const climbingStairs = {
  id: 'climbing-stairs', patternId: 'dynamic-programming',
  title: '1D DP (Climbing Stairs)', subtitle: 'The Domino Effect',
  type: 'climbing-stairs', difficulty: 'Easy',
  coreConcept: {
    what: 'Build dp[i] from dp[i-1] and dp[i-2].',
    why: 'To reach step i you must come from i-1 or i-2; total ways = sum of both.',
    when: 'Counting ways where each step has 1 or 2 choices.',
    properties: ['Base: dp[0]=1, dp[1]=1.', 'Recurrence: dp[i]=dp[i-1]+dp[i-2].', 'Space optimizes to two rolling variables.'],
  },
  patternRecognition: {
    clues: ['"How many ways to reach the top".', '"Climb 1 or 2 steps".', 'Fibonacci sequence.'],
    inputs: ['N = 8 (ways to climb 8 stairs with 1 or 2 steps)'],
    constraints: ['O(N) time', 'O(1) space'],
  },
  steps: [
    { id: 0, title: 'Base Cases', explanation: 'N=8. dp[0]=1 (stay on ground), dp[1]=1 (one way to step 1).', state: { dp: [1,1,0,0,0,0,0,0,0], currentIdx: 1, prev1: 1, prev2: 0, action: 'Base: dp[0]=1, dp[1]=1.' } },
    { id: 1, title: 'Step 2', explanation: 'dp[2] = dp[1] + dp[0] = 1 + 1 = 2.', state: { dp: [1,1,2,0,0,0,0,0,0], currentIdx: 2, prev1: 1, prev2: 0, action: 'dp[2] = 1 + 1 = 2.' } },
    { id: 2, title: 'Step 3', explanation: 'dp[3] = dp[2] + dp[1] = 2 + 1 = 3.', state: { dp: [1,1,2,3,0,0,0,0,0], currentIdx: 3, prev1: 2, prev2: 1, action: 'dp[3] = 2 + 1 = 3.' } },
    { id: 3, title: 'Step 4', explanation: 'dp[4] = dp[3] + dp[2] = 3 + 2 = 5.', state: { dp: [1,1,2,3,5,0,0,0,0], currentIdx: 4, prev1: 3, prev2: 2, action: 'dp[4] = 3 + 2 = 5.' } },
    { id: 4, title: 'Step 5', explanation: 'dp[5] = dp[4] + dp[3] = 5 + 3 = 8.', state: { dp: [1,1,2,3,5,8,0,0,0], currentIdx: 5, prev1: 4, prev2: 3, action: 'dp[5] = 5 + 3 = 8.' } },
    { id: 5, title: 'Step 6', explanation: 'dp[6] = dp[5] + dp[4] = 8 + 5 = 13.', state: { dp: [1,1,2,3,5,8,13,0,0], currentIdx: 6, prev1: 5, prev2: 4, action: 'dp[6] = 8 + 5 = 13.' } },
    { id: 6, title: 'Step 7', explanation: 'dp[7] = dp[6] + dp[5] = 13 + 8 = 21.', state: { dp: [1,1,2,3,5,8,13,21,0], currentIdx: 7, prev1: 6, prev2: 5, action: 'dp[7] = 13 + 8 = 21.' } },
    { id: 7, title: 'Step 8', explanation: 'dp[8] = dp[7] + dp[6] = 21 + 13 = 34. Total ways to climb 8 stairs is 34.', state: { dp: [1,1,2,3,5,8,13,21,34], currentIdx: 8, prev1: 7, prev2: 6, action: 'dp[8] = 21 + 13 = 34.', found: true } },
    { id: 8, title: 'Space Optimization', explanation: 'To compute dp[i] we only ever read dp[i-1] and dp[i-2]. Two rolling variables (prev1, prev2) replace the entire array.', state: { dp: [1,1,2,3,5,8,13,21,34], currentIdx: 8, prev1: 7, prev2: 6, action: 'Only last 2 values needed → O(1) space.' } },
  ],
  javaCode: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        int cur = prev1 + prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
  jsCode: `function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1, prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`,
  javaExplanation: [
    { line: 'prev1 + prev2', note: 'Recurrence: ways to step i = ways to step i-1 + ways to step i-2.' },
    { line: 'prev2 = prev1; prev1 = cur;', note: 'Slide the two-variable window forward.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Single loop, constant state.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Recursive branch, no memoization.' },
  commonMistakes: [
    { title: 'Skipping memoization', detail: 'Pure recursion without cache times out exponentially.' },
    { title: 'Wrong base for n=1', detail: 'dp[1]=1, not 0.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/', important: true },
    { level: 'Easy', title: 'Fibonacci Number', url: 'https://leetcode.com/problems/fibonacci-number/', important: true },
  ],
  quickRevision: ['dp[0]=1, dp[1]=1.', 'dp[i] = dp[i-1] + dp[i-2].', 'Two rolling variables for O(1) space.'],
};

// ============================================================
// 2. HOUSE ROBBER — 8 houses, 9 steps
// ============================================================
export const houseRobber = {
  id: 'house-robber', patternId: 'dynamic-programming',
  title: 'House Robber', subtitle: 'Take This, or Skip It',
  type: 'house-robber', difficulty: 'Medium',
  coreConcept: {
    what: 'Pick non-adjacent values to maximize total.',
    why: 'At each house, either skip (keep dp[i-1]) or rob (dp[i-2] + value). Recurrence captures the local constraint.',
    when: 'Linear sequence where adjacent items cannot both be chosen.',
    properties: ['dp[i] = max(dp[i-1], dp[i-2] + nums[i-1]).', 'Base: dp[0]=0.', 'Two rolling values suffice — O(1) space.'],
  },
  patternRecognition: {
    clues: ['Choose values with no adjacent picks.', 'Local take/skip decision.', 'Maximize total over linear sequence.'],
    inputs: ['nums = [2, 7, 9, 3, 1, 5, 4, 8]'],
    constraints: ['Non-negative values; empty → 0'],
  },
  steps: [
    { id: 0, title: 'Init', explanation: 'nums length 8. dp[0]=0 (0 houses), dp[1]=2 (first house only).', state: { dp: [0,2,0,0,0,0,0,0,0], currentIdx: 1, prev1: 1, prev2: 0, action: 'Base: dp[0]=0, dp[1]=2.' } },
    { id: 1, title: 'House 2 (value 7)', explanation: 'Skip dp[1]=2. Take dp[0]+7=7. dp[2]=7.', state: { dp: [0,2,7,0,0,0,0,0,0], currentIdx: 2, prev1: 1, prev2: 0, action: 'dp[2] = max(2, 0+7) = 7.' } },
    { id: 2, title: 'House 3 (value 9)', explanation: 'Skip dp[2]=7. Take dp[1]+9=11. dp[3]=11.', state: { dp: [0,2,7,11,0,0,0,0,0], currentIdx: 3, prev1: 2, prev2: 1, action: 'dp[3] = max(7, 2+9) = 11.' } },
    { id: 3, title: 'House 4 (value 3)', explanation: 'Skip dp[3]=11. Take dp[2]+3=10. dp[4]=11 (skip wins).', state: { dp: [0,2,7,11,11,0,0,0,0], currentIdx: 4, prev1: 3, prev2: 2, action: 'dp[4] = max(11, 7+3) = 11.' } },
    { id: 4, title: 'House 5 (value 1)', explanation: 'Skip 11. Take dp[3]+1=12. dp[5]=12.', state: { dp: [0,2,7,11,11,12,0,0,0], currentIdx: 5, prev1: 4, prev2: 3, action: 'dp[5] = max(11, 11+1) = 12.' } },
    { id: 5, title: 'House 6 (value 5)', explanation: 'Skip 12. Take dp[4]+5=16. dp[6]=16.', state: { dp: [0,2,7,11,11,12,16,0,0], currentIdx: 6, prev1: 5, prev2: 4, action: 'dp[6] = max(12, 11+5) = 16.' } },
    { id: 6, title: 'House 7 (value 4)', explanation: 'Skip 16. Take dp[5]+4=16. Tie — dp[7]=16.', state: { dp: [0,2,7,11,11,12,16,16,0], currentIdx: 7, prev1: 6, prev2: 5, action: 'dp[7] = max(16, 12+4) = 16.' } },
    { id: 7, title: 'House 8 (value 8)', explanation: 'Skip 16. Take dp[6]+8=24. dp[8]=24 (best).', state: { dp: [0,2,7,11,11,12,16,16,24], currentIdx: 8, prev1: 7, prev2: 6, action: 'dp[8] = max(16, 16+8) = 24.', found: true } },
    { id: 8, title: 'Answer', explanation: 'Maximum loot = 24, from houses 1, 3, 6, 8 (values 2+9+5+8).', state: { dp: [0,2,7,11,11,12,16,16,24], currentIdx: 8, prev1: 7, prev2: 6, action: 'Return 24.' } },
  ],
  javaCode: `public int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int v : nums) {
        int cur = Math.max(prev1, prev2 + v);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
  jsCode: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const v of nums) {
    const cur = Math.max(prev1, prev2 + v);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`,
  javaExplanation: [
    { line: 'Math.max(prev1, prev2 + v)', note: 'Compare skipping current house vs taking it plus best two houses back.' },
    { line: 'prev2 = prev1; prev1 = cur;', note: 'Roll the two prior DP states.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Single pass, constant state.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Branch rob/skip without memoization.' },
  commonMistakes: [
    { title: 'Using dp[i-1] when taking', detail: 'Taking i forbids i-1; use dp[i-2].' },
    { title: 'Greedy largest first', detail: 'Local max can block better neighbors.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'House Robber', url: 'https://leetcode.com/problems/house-robber/', important: true },
    { level: 'Medium', title: 'House Robber II (circular)', url: 'https://leetcode.com/problems/house-robber-ii/', important: true },
    { level: 'Medium', title: 'Delete and Earn', url: 'https://leetcode.com/problems/delete-and-earn/', important: true },
  ],
  quickRevision: ['dp[i]=max(dp[i-1], dp[i-2]+val).', 'Two rolling vars.', 'Circular: solve two ranges.'],
};

// ============================================================
// 3. 0/1 KNAPSACK — 5 items, W=8
// ============================================================
export const knapsack = {
  id: 'knapsack', patternId: 'dynamic-programming',
  title: '0/1 Knapsack', subtitle: 'The Thief',
  type: 'knapsack', difficulty: 'Medium',
  coreConcept: {
    what: 'Max value fitting in capacity W, each item used once.',
    why: 'For each item choose take or skip; DP over (item, capacity) captures all subsets without exponential branching.',
    when: 'Subset sum, partition, resource allocation with 0/1 choices.',
    properties: ['2D DP (items+1) × (capacity+1).', 'Take: v + dp[i-1][w-wt]; Skip: dp[i-1][w].', 'Space optimizes to 1D by iterating w downward.'],
  },
  patternRecognition: {
    clues: ['Pick items to maximize value.', 'Subset sum / partition.', 'Capacity constraint on a linear sequence of items.'],
    inputs: ['weights=[1,3,4,5,2], values=[1,4,5,7,3], W=8'],
    constraints: ['O(N × W) time', 'O(W) space optimized'],
  },
  steps: [
    { id: 0, title: 'Init Matrix 6×9', explanation: '5 items, W=8. Row 0 = "no items" (all 0). Col 0 = "no capacity" (all 0).', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]], row: 0, col: 0, action: 'Init zeros.' } },
    { id: 1, title: 'Item 1 (w=1, v=1)', explanation: 'For w>=1, item fits: max(skip dp[0][w], 1 + dp[0][w-1]) = 1. Row 1 = [0,1,1,1,1,1,1,1,1].', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]], row: 1, col: 8, action: 'Row 1 filled with 1s.' } },
    { id: 2, title: 'Item 2 (w=3, v=4): first fit at w=3', explanation: 'w=1,2: item too heavy, inherit row 1 → 1, 1. w=3: take 4+dp[1][0]=4, skip 1 → 4.', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,1,1,4,5,5,5,5,5],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]], row: 2, col: 3, action: 'dp[2][3] = max(1, 4+0) = 4.' } },
    { id: 3, title: 'Item 2 complete row', explanation: 'For w=4..8: take 4+dp[1][w-3] = 4+1 = 5; skip 1 → 5. Row 2 = [0,1,1,4,5,5,5,5,5].', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,1,1,4,5,5,5,5,5],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]], row: 2, col: 8, action: 'Row 2 complete.' } },
    { id: 4, title: 'Item 3 (w=4, v=5)', explanation: 'w=4: max(5, 5+dp[2][0]=5) = 5. w=5: max(5, 5+dp[2][1]=6) = 6. w=7: max(5, 5+dp[2][3]=9) = 9. w=8: max(5, 5+dp[2][4]=10) = 10.', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,1,1,4,5,5,5,5,5],[0,1,1,4,5,6,6,9,10],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]], row: 3, col: 8, action: 'Row 3: peak 10 at w=8.' } },
    { id: 5, title: 'Item 4 (w=5, v=7)', explanation: 'w=5: max(6, 7+dp[3][0]=7) = 7. w=6: max(6, 7+dp[3][1]=8) = 8. w=7: max(9, 7+dp[3][2]=8) = 9 (skip). w=8: max(10, 7+dp[3][3]=11) = 11.', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,1,1,4,5,5,5,5,5],[0,1,1,4,5,6,6,9,10],[0,1,1,4,5,7,8,9,11],[0,0,0,0,0,0,0,0,0]], row: 4, col: 8, action: 'Row 4: dp[4][8]=11.' } },
    { id: 6, title: 'Item 5 (w=2, v=3)', explanation: 'w=2: max(1, 3+dp[4][0]=3)=3. w=7: max(9, 3+dp[4][5]=10)=10. w=8: max(11, 3+dp[4][6]=11)=11 (tie).', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,1,1,4,5,5,5,5,5],[0,1,1,4,5,6,6,9,10],[0,1,1,4,5,7,8,9,11],[0,1,3,4,5,7,8,10,11]], row: 5, col: 8, action: 'Row 5 complete. dp[5][8]=11.' } },
    { id: 7, title: 'Answer = 11', explanation: 'Best value in W=8 is 11. One optimal packing: items 2+4 (w=3+5=8, v=4+7=11) or 2+5+1 (w=3+2+1=6, v=4+3+1=8). Best = 11.', state: { dp: [[0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1],[0,1,1,4,5,5,5,5,5],[0,1,1,4,5,6,6,9,10],[0,1,1,4,5,7,8,9,11],[0,1,3,4,5,7,8,10,11]], row: 5, col: 8, action: 'Return 11.', found: true } },
  ],
  javaCode: `public int knapsack(int[] w, int[] v, int W) {
    int n = w.length;
    int[] dp = new int[W + 1];
    for (int i = 0; i < n; i++)
        for (int c = W; c >= w[i]; c--)
            dp[c] = Math.max(dp[c], v[i] + dp[c - w[i]]);
    return dp[W];
}`,
  jsCode: `function knapsack(weights, values, W) {
  const dp = Array(W + 1).fill(0);
  for (let i = 0; i < weights.length; i++)
    for (let c = W; c >= weights[i]; c--)
      dp[c] = Math.max(dp[c], values[i] + dp[c - weights[i]]);
  return dp[W];
}`,
  javaExplanation: [
    { line: 'for (int c = W; c >= w[i]; c--)', note: 'Iterate capacity downward so each item is used at most once.' },
    { line: 'dp[c] = Math.max(dp[c], v[i] + dp[c - w[i]])', note: 'Take item vs skip.' },
  ],
  complexity: { time: 'O(N × W)', space: 'O(W)', aux: 'O(W)', explanation: '1D space optimization via downward capacity iteration.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every subset of items.' },
  commonMistakes: [
    { title: 'Iterating capacity upward', detail: 'That would turn 0/1 into unbounded — the same item used multiple times.' },
    { title: 'Wrong base row', detail: 'Row 0 must represent "no items available" = all 0s.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Partition Equal Subset Sum', url: 'https://leetcode.com/problems/partition-equal-subset-sum/', important: true },
    { level: 'Medium', title: 'Target Sum', url: 'https://leetcode.com/problems/target-sum/', important: true },
    { level: 'Medium', title: 'Ones and Zeroes', url: 'https://leetcode.com/problems/ones-and-zeroes/', important: true },
  ],
  quickRevision: ['dp[i][w] = max value using first i items and capacity w.', 'If fits: max(take, skip).', 'Else: skip.', '1D space → iterate capacity down.'],
};

// ============================================================
// 4. SUBSET SUM / PARTITION — NEW (5 items, target=11)
// ============================================================
export const subsetSum = {
  id: 'subset-sum', patternId: 'dynamic-programming',
  title: 'Subset Sum / Partition Equal Subset',
  subtitle: '2D Reachability DP',
  type: 'subset-sum', difficulty: 'Medium',
  coreConcept: {
    what: 'Decide if any subset of nums sums to target. For partition: sum must be even and a subset summing to sum/2 must exist.',
    why: 'For each item, either include (dp[i-1][s-wt]) or exclude (dp[i-1][s]). 2D boolean table captures all subsets reachable from the first i items.',
    when: 'Partition Equal Subset Sum, Target Sum reduction, coin-style exact-match.',
    properties: ['2D boolean DP (items+1) × (target+1).', 'Base: dp[0][0] = true.', 'Recurrence: dp[i][s] = dp[i-1][s] OR (s>=wt AND dp[i-1][s-wt]).'],
  },
  patternRecognition: {
    clues: ['"Partition into two equal-sum subsets".', '"Subset sum equals target".', 'Reachability of exact sums.'],
    inputs: ['nums=[1,5,11,5], sum=22, target=11'],
    constraints: ['O(N × target) time', 'O(target) space optimized'],
  },
  steps: [
    { id: 0, title: 'Init 5×12 Matrix', explanation: 'nums=[1,5,11,5], target=11. Only dp[0][0]=true.', state: { dp: [[1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]], row: 0, col: 0, action: 'Base: dp[0][0]=1.' } },
    { id: 1, title: 'Item 1 (w=1)', explanation: 'Include 1: dp[1][1] = dp[0][0] = 1. All other states inherit from row 0.', state: { dp: [[1,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]], row: 1, col: 1, action: 'dp[1][1]=1 (sum 1 via {1}).' } },
    { id: 2, title: 'Item 2 (w=5)', explanation: 's=5: dp[2][5] = dp[1][5]=0 OR dp[1][0]=1 → 1. s=6: dp[2][6] = dp[1][6]=0 OR dp[1][1]=1 → 1.', state: { dp: [[1,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]], row: 2, col: 6, action: 'Row 2: sums {0,1,5,6} reachable.' } },
    { id: 3, title: 'Item 3 (w=11)', explanation: 's=11: dp[3][11] = dp[2][11]=0 OR dp[2][0]=1 → 1! Subset {11} alone makes 11. Also s=12: dp[2][1]=1 → 1.', state: { dp: [[1,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0]], row: 3, col: 11, action: 'dp[3][11]=1. Found subset {11}!' } },
    { id: 4, title: 'Item 4 (w=5, second copy)', explanation: 's=10: dp[3][10]=0 OR dp[3][5]=1 → 1 ({5,5}). s=11: dp[3][11]=1 OR dp[3][6]=1 → still 1. Full row 4 completes.', state: { dp: [[1,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,1],[1,1,0,0,0,1,1,0,0,0,1,1]], row: 4, col: 11, action: 'dp[4][11]=1. Also {1,5,5}=11 works.' } },
    { id: 5, title: 'Answer: YES', explanation: 'dp[4][11]=1 → partition exists. Two witnesses: subset {11} and subset {1,5,5}. Both sum to 11 = 22/2.', state: { dp: [[1,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,0],[1,1,0,0,0,1,1,0,0,0,0,1],[1,1,0,0,0,1,1,0,0,0,1,1]], row: 4, col: 11, action: 'Return true.', found: true } },
  ],
  javaCode: `public boolean canPartition(int[] nums) {
    int sum = 0; for (int n : nums) sum += n;
    if (sum % 2 != 0) return false;
    int target = sum / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    for (int n : nums)
        for (int s = target; s >= n; s--)
            dp[s] = dp[s] || dp[s - n];
    return dp[target];
}`,
  jsCode: `function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = Array(target + 1).fill(false);
  dp[0] = true;
  for (const n of nums)
    for (let s = target; s >= n; s--)
      dp[s] = dp[s] || dp[s - n];
  return dp[target];
}`,
  javaExplanation: [
    { line: 'if (sum % 2 != 0) return false;', note: 'Odd total sum can never be partitioned evenly.' },
    { line: 'for (int s = target; s >= n; s--)', note: 'Downward iteration keeps each item used at most once.' },
    { line: 'dp[s] = dp[s] || dp[s - n];', note: 'Reachable s either from skip or from adding n.' },
  ],
  complexity: { time: 'O(N × target)', space: 'O(target)', aux: 'O(target)', explanation: '1D boolean array over target sum.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every subset summing to target.' },
  commonMistakes: [
    { title: 'Iterating sum upward', detail: 'Allows same item reuse (unbounded).' },
    { title: 'Skipping odd-sum guard', detail: 'Immediate false when total sum is odd.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Partition Equal Subset Sum', url: 'https://leetcode.com/problems/partition-equal-subset-sum/', important: true },
    { level: 'Medium', title: 'Target Sum', url: 'https://leetcode.com/problems/target-sum/', important: true },
  ],
  quickRevision: ['If odd total → false.', 'Reduce to subset sum of sum/2.', '1D boolean DP, iterate s downward.'],
};

// ============================================================
// 5. COIN CHANGE — coins=[1,2,5], amount=11
// ============================================================
export const coinChange = {
  id: 'coin-change', patternId: 'dynamic-programming',
  title: 'Coin Change', subtitle: 'Unbounded Choice with a Minimum',
  type: 'coin-change', difficulty: 'Medium',
  coreConcept: {
    what: 'Fewest unlimited-use coins to make amount.',
    why: 'For each amount, try every coin that fits and extend the best solution for the remainder. Unbounded because we reuse dp[amount - coin].',
    when: 'Repeated choices; minimum pieces/coins to reach target.',
    properties: ['dp[0]=0, others ∞.', 'dp[a] = min(dp[a], 1 + dp[a-coin]).', 'Loop order: amount outer, coins inner → combinations-unlimited.'],
  },
  patternRecognition: {
    clues: ['Unlimited reuse of items.', 'Minimum number of pieces.', 'Exact-target construction.'],
    inputs: ['coins=[1,2,5], amount=11'],
    constraints: ['Return -1 if unreachable'],
  },
  steps: [
    { id: 0, title: 'Init', explanation: 'dp[0]=0, all others ∞. Unreachable sentinel.', state: { dp: [0,'∞','∞','∞','∞','∞','∞','∞','∞','∞','∞','∞'], currentIdx: 0, action: 'dp[0]=0, others unreachable.' } },
    { id: 1, title: 'Amount 1', explanation: 'Coin 1 fits: 1+dp[0]=1. Coins 2,5 too big. dp[1]=1.', state: { dp: [0,1,'∞','∞','∞','∞','∞','∞','∞','∞','∞','∞'], currentIdx: 1, action: 'dp[1] = 1 (coin 1).' } },
    { id: 2, title: 'Amount 2', explanation: 'Coin 1: 1+dp[1]=2. Coin 2: 1+dp[0]=1. dp[2]=1.', state: { dp: [0,1,1,'∞','∞','∞','∞','∞','∞','∞','∞','∞'], currentIdx: 2, action: 'dp[2] = 1 (coin 2).' } },
    { id: 3, title: 'Amount 3', explanation: 'Coin 1: 1+dp[2]=2. Coin 2: 1+dp[1]=2. dp[3]=2.', state: { dp: [0,1,1,2,'∞','∞','∞','∞','∞','∞','∞','∞'], currentIdx: 3, action: 'dp[3] = 2 (1+2).' } },
    { id: 4, title: 'Amount 4', explanation: 'Coin 1: 3. Coin 2: 1+dp[2]=2. dp[4]=2.', state: { dp: [0,1,1,2,2,'∞','∞','∞','∞','∞','∞','∞'], currentIdx: 4, action: 'dp[4] = 2 (2+2).' } },
    { id: 5, title: 'Amount 5 (5 coin first appears)', explanation: 'Coin 1: 3. Coin 2: 1+dp[3]=3. Coin 5: 1+dp[0]=1. dp[5]=1.', state: { dp: [0,1,1,2,2,1,'∞','∞','∞','∞','∞','∞'], currentIdx: 5, action: 'dp[5] = 1 (coin 5).' } },
    { id: 6, title: 'Amount 8', explanation: 'Coin 1: 1+dp[7]=3. Coin 2: 1+dp[6]=3. Coin 5: 1+dp[3]=3. dp[8]=3.', state: { dp: [0,1,1,2,2,1,2,2,3,'∞','∞','∞'], currentIdx: 8, action: 'dp[8] = 3 (5+2+1).' } },
    { id: 7, title: 'Amount 10', explanation: 'Coin 5: 1+dp[5]=2. dp[10]=2 (5+5).', state: { dp: [0,1,1,2,2,1,2,2,3,3,2,'∞'], currentIdx: 10, action: 'dp[10] = 2 (5+5).' } },
    { id: 8, title: 'Amount 11 (final)', explanation: 'Coin 1: 1+dp[10]=3. Coin 5: 1+dp[6]=3. dp[11]=3 (5+5+1).', state: { dp: [0,1,1,2,2,1,2,2,3,3,2,3], currentIdx: 11, action: 'dp[11] = 3 (5+5+1).', found: true } },
  ],
  javaCode: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    java.util.Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
  jsCode: `function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++)
    for (const c of coins)
      if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
  return dp[amount] > amount ? -1 : dp[amount];
}`,
  javaExplanation: [
    { line: 'Arrays.fill(dp, amount + 1);', note: 'amount+1 acts as unreachable sentinel.' },
    { line: '1 + dp[a - c]', note: 'Use coin c, then solve remainder.' },
    { line: 'dp[amount] > amount ? -1', note: 'Convert sentinel to -1.' },
  ],
  complexity: { time: 'O(A × C)', space: 'O(A)', aux: 'O(A)', explanation: 'A=amount, C=#coins.' },
  bruteForce: { time: 'O(C^A)', space: 'O(A)', note: 'Try every sequence of coins recursively.' },
  commonMistakes: [
    { title: 'Using 0 for unreachable', detail: '0 is valid for amount 0; use a sentinel.' },
    { title: 'Confusing min-coin with count-combinations', detail: 'Coin Change II uses a different outer/inner loop order.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/', important: true },
    { level: 'Medium', title: 'Coin Change II', url: 'https://leetcode.com/problems/coin-change-ii/', important: true },
    { level: 'Medium', title: 'Minimum Cost For Tickets', url: 'https://leetcode.com/problems/minimum-cost-for-tickets/', important: true },
  ],
  quickRevision: ['dp[0]=0, others ∞.', 'dp[a] = min over coins (1 + dp[a-c]).', 'Sentinel → -1.'],
};

// ============================================================
// 6. TARGET SUM — NEW (nums=[1,1,1,1,1], target=3)
// ============================================================
export const targetSum = {
  id: 'target-sum', patternId: 'dynamic-programming',
  title: 'Target Sum', subtitle: 'Assign +/- to Hit Target',
  type: 'target-sum', difficulty: 'Medium',
  coreConcept: {
    what: 'Count ways to assign + and - signs to nums so the signed sum equals target.',
    why: 'Let P = sum of elements with +, N = sum with -. Then P - N = target and P + N = sum(nums). So P = (sum + target) / 2. Count subsets of nums summing to P.',
    when: 'Counting sign assignments; reducible to subset sum counting.',
    properties: ['Reduce to counting subsets summing to (sum+target)/2.', 'If (sum+target) is odd or target > sum, return 0.', 'dp[s] = count of subsets summing to s.'],
  },
  patternRecognition: {
    clues: ['"Assign + or - to reach target".', '"Count ways to make sum".', 'Counting variants of subset sum.'],
    inputs: ['nums=[1,1,1,1,1], target=3, sum=5, P=(5+3)/2=4'],
    constraints: ['O(N × P) time, O(P) space'],
  },
  steps: [
    { id: 0, title: 'Reduce to Subset Count', explanation: 'sum=5, target=3, P=(5+3)/2=4. We need to count subsets summing to 4.', state: { dp: [1,0,0,0,0], currentIdx: 0, action: 'dp[0]=1, count subsets of sum 4.' } },
    { id: 1, title: 'Item 1 (value 1)', explanation: 'Only sum 1 reachable now. dp=[1,1,0,0,0].', state: { dp: [1,1,0,0,0], currentIdx: 1, action: 'After item 1: dp=[1,1,0,0,0].' } },
    { id: 2, title: 'Item 2', explanation: 'Each sum s reachable from 0 or 1 grows. dp[1]=2 (two ways to make 1). dp[2]=1.', state: { dp: [1,2,1,0,0], currentIdx: 2, action: 'After item 2: dp=[1,2,1,0,0].' } },
    { id: 3, title: 'Item 3', explanation: 'dp[1]=3, dp[2]=3, dp[3]=1.', state: { dp: [1,3,3,1,0], currentIdx: 3, action: 'After item 3: dp=[1,3,3,1,0].' } },
    { id: 4, title: 'Item 4', explanation: 'dp[1]=4, dp[2]=6, dp[3]=4, dp[4]=1.', state: { dp: [1,4,6,4,1], currentIdx: 4, action: 'After item 4: dp=[1,4,6,4,1].' } },
    { id: 5, title: 'Item 5 (final)', explanation: 'dp[4]=5. Five ways to choose 4 of 5 items to be +. Answer = 5.', state: { dp: [1,5,10,10,5], currentIdx: 4, action: 'dp[4]=5. Return 5.', found: true } },
  ],
  javaCode: `public int findTargetSumWays(int[] nums, int target) {
    int sum = 0; for (int n : nums) sum += n;
    if (Math.abs(target) > sum || (sum + target) % 2 != 0) return 0;
    int P = (sum + target) / 2;
    int[] dp = new int[P + 1];
    dp[0] = 1;
    for (int n : nums)
        for (int s = P; s >= n; s--)
            dp[s] += dp[s - n];
    return dp[P];
}`,
  jsCode: `function findTargetSumWays(nums, target) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (Math.abs(target) > sum || (sum + target) % 2 !== 0) return 0;
  const P = (sum + target) / 2;
  const dp = Array(P + 1).fill(0);
  dp[0] = 1;
  for (const n of nums)
    for (let s = P; s >= n; s--)
      dp[s] += dp[s - n];
  return dp[P];
}`,
  javaExplanation: [
    { line: '(sum + target) % 2 != 0', note: 'No integer subset sum if sum+target is odd.' },
    { line: 'dp[s] += dp[s - n];', note: 'Count ways to reach sum s by including current item.' },
  ],
  complexity: { time: 'O(N × P)', space: 'O(P)', aux: 'O(P)', explanation: 'P = (sum+target)/2.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every +/- assignment.' },
  commonMistakes: [
    { title: 'Not checking parity', detail: 'Odd sum+target → 0 ways immediately.' },
    { title: 'Confusing counting with boolean reachability', detail: 'dp[s] stores COUNT, not just true/false.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Target Sum', url: 'https://leetcode.com/problems/target-sum/', important: true },
  ],
  quickRevision: ['P = (sum+target)/2.', 'Count subsets summing to P.', 'Downward iterate to keep 0/1 usage.'],
};

// ============================================================
// 7. LCS — "abcde" vs "ace"
// ============================================================
export const lcs = {
  id: 'lcs', patternId: 'dynamic-programming',
  title: 'String DP (LCS)', subtitle: 'The Common Thread',
  type: 'lcs', difficulty: 'Medium',
  coreConcept: {
    what: 'Length of the longest common subsequence of two strings.',
    why: 'Match: extend diagonal. Mismatch: best of (skip char in s1, skip char in s2).',
    when: 'Similarity, edit distance, diffing, shortest common supersequence.',
    properties: ['2D matrix (M+1) × (N+1).', 'Match: dp[i][j]=dp[i-1][j-1]+1.', 'Mismatch: dp[i][j]=max(dp[i-1][j], dp[i][j-1]).'],
  },
  patternRecognition: {
    clues: ['"Longest common subsequence".', '"Edit distance".', '"Shortest common supersequence".'],
    inputs: ['s1="abcde", s2="ace"'],
    constraints: ['O(M × N) time', 'O(min(M,N)) space optimized'],
  },
  steps: [
    { id: 0, title: 'Init 6×4 Matrix', explanation: 's1="abcde" (M=5), s2="ace" (N=3). Row 0 = empty s1, Col 0 = empty s2 → all 0s.', state: { dp: [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 0, col: 0, str1: 'abcde', str2: 'ace', action: 'Init with 0s.' } },
    { id: 1, title: 'Row 1: "a" vs "a" → match', explanation: 's1[0]=a matches s2[0]=a. dp[1][1]=dp[0][0]+1=1.', state: { dp: [[0,0,0,0],[0,1,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 1, col: 1, str1: 'abcde', str2: 'ace', action: 'Match a: dp[1][1]=1.' } },
    { id: 2, title: 'Row 1 complete', explanation: 'a vs c, a vs e → mismatch, take max(top=0, left=1) → 1. Row 1 = [0,1,1,1].', state: { dp: [[0,0,0,0],[0,1,1,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 1, col: 3, str1: 'abcde', str2: 'ace', action: 'Row 1: [0,1,1,1].' } },
    { id: 3, title: 'Row 2: "b" (no matches)', explanation: 'b vs a, c, e → all mismatches. Propagate best left/top: row 2 = [0,1,1,1].', state: { dp: [[0,0,0,0],[0,1,1,1],[0,1,1,1],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 2, col: 3, str1: 'abcde', str2: 'ace', action: 'Row 2: [0,1,1,1].' } },
    { id: 4, title: 'Row 3: "c" vs "c" → match', explanation: 'At (3,2), c matches c. dp[3][2]=dp[2][1]+1=1+1=2.', state: { dp: [[0,0,0,0],[0,1,1,1],[0,1,1,1],[0,1,2,0],[0,0,0,0],[0,0,0,0]], row: 3, col: 2, str1: 'abcde', str2: 'ace', action: 'Match c: dp[3][2]=2.' } },
    { id: 5, title: 'Row 3 complete', explanation: 'At (3,3), c vs e mismatch: max(top=1, left=2) → 2. Row 3 = [0,1,2,2].', state: { dp: [[0,0,0,0],[0,1,1,1],[0,1,1,1],[0,1,2,2],[0,0,0,0],[0,0,0,0]], row: 3, col: 3, str1: 'abcde', str2: 'ace', action: 'Row 3: [0,1,2,2].' } },
    { id: 6, title: 'Row 4: "d" (no matches)', explanation: 'd vs a, c, e → all mismatch. Propagate: row 4 = [0,1,2,2].', state: { dp: [[0,0,0,0],[0,1,1,1],[0,1,1,1],[0,1,2,2],[0,1,2,2],[0,0,0,0]], row: 4, col: 3, str1: 'abcde', str2: 'ace', action: 'Row 4: [0,1,2,2].' } },
    { id: 7, title: 'Row 5: "e" vs "e" → match', explanation: 'At (5,3), e matches e. dp[5][3]=dp[4][2]+1=2+1=3. Final LCS=3.', state: { dp: [[0,0,0,0],[0,1,1,1],[0,1,1,1],[0,1,2,2],[0,1,2,2],[0,1,2,3]], row: 5, col: 3, str1: 'abcde', str2: 'ace', action: 'Match e: dp[5][3]=3.', found: true } },
  ],
  javaCode: `public int longestCommonSubsequence(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                ? dp[i - 1][j - 1] + 1
                : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[m][n];
}`,
  jsCode: `function longestCommonSubsequence(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[m][n];
}`,
  javaExplanation: [
    { line: 'a.charAt(i-1) == b.charAt(j-1)', note: 'Match check with 1-based DP index.' },
    { line: 'dp[i-1][j-1] + 1', note: 'Extend the diagonal solution.' },
    { line: 'Math.max(dp[i-1][j], dp[i][j-1])', note: 'Skip a char in either string, take best.' },
  ],
  complexity: { time: 'O(M × N)', space: 'O(M × N)', aux: 'O(M × N)', explanation: 'Could be O(min(M,N)) with rolling arrays.' },
  bruteForce: { time: 'O(2^(M+N))', space: 'O(M+N)', note: 'Recursive branching on match/mismatch.' },
  commonMistakes: [
    { title: '0-based DP table', detail: 'Need extra row/col for empty-string base case.' },
    { title: 'Skipping diagonal on match', detail: 'On match you must use diagonal, not max(top, left).' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Longest Common Subsequence', url: 'https://leetcode.com/problems/longest-common-subsequence/', important: true },
    { level: 'Hard', title: 'Edit Distance', url: 'https://leetcode.com/problems/edit-distance/', important: true },
  ],
  quickRevision: ['(M+1)×(N+1).', 'Match: diag+1.', 'Mismatch: max(top,left).'],
};

// ============================================================
// 8. EDIT DISTANCE — NEW ("horse" vs "ros")
// ============================================================
export const editDistance = {
  id: 'edit-distance', patternId: 'dynamic-programming',
  title: 'Edit Distance', subtitle: 'Insert / Delete / Replace',
  type: 'edit-distance', difficulty: 'Hard',
  coreConcept: {
    what: 'Minimum operations (insert, delete, replace) to convert word1 → word2.',
    why: 'At each char pair: if match, follow diagonal; if mismatch, take min(insert, delete, replace) + 1. Classic 3-way recurrence.',
    when: 'Spell correction, DNA alignment, diff.',
    properties: ['Base: dp[0][j]=j (insert j), dp[i][0]=i (delete i).', 'Match: diag.', 'Mismatch: 1 + min(diag, top, left).'],
  },
  patternRecognition: {
    clues: ['"Minimum edits to convert".', 'Insert / delete / replace.', 'String alignment.'],
    inputs: ['word1="horse", word2="ros"'],
    constraints: ['O(M × N) time, O(M × N) space'],
  },
  steps: [
    { id: 0, title: 'Init 6×4 Matrix', explanation: 'word1="horse" (M=5), word2="ros" (N=3). Row 0 = [0,1,2,3] (insert ops), Col 0 = [0,1,2,3,4,5] (delete ops).', state: { dp: [[0,1,2,3],[1,0,0,0],[2,0,0,0],[3,0,0,0],[4,0,0,0],[5,0,0,0]], row: 0, col: 0, str1: 'horse', str2: 'ros', action: 'Init boundaries: insert/delete counts.' } },
    { id: 1, title: 'Row 1: "h" vs "r" (replace)', explanation: 'h!=r: dp[1][1]=1+min(dp[0][0]=0, dp[0][1]=1, dp[1][0]=1)=1. h vs o: 1+min(1,2,1)=2. h vs s: 1+min(2,3,2)=3.', state: { dp: [[0,1,2,3],[1,1,2,3],[2,0,0,0],[3,0,0,0],[4,0,0,0],[5,0,0,0]], row: 1, col: 3, str1: 'horse', str2: 'ros', action: 'Row 1: [1,1,2,3].' } },
    { id: 2, title: 'Row 2: "o" vs "o" → match!', explanation: 'At (2,2) o matches o: dp[2][2]=dp[1][1]=1. Row 2 = [2,2,1,2].', state: { dp: [[0,1,2,3],[1,1,2,3],[2,2,1,2],[3,0,0,0],[4,0,0,0],[5,0,0,0]], row: 2, col: 2, str1: 'horse', str2: 'ros', action: 'Match o: dp[2][2]=1.' } },
    { id: 3, title: 'Row 3: "r" vs "r" → match!', explanation: 'At (3,1) r matches r: dp[3][1]=dp[2][0]=2. At (3,2): r vs o mismatch: 1+min(dp[2][1]=2, dp[2][2]=1, dp[3][1]=2)=2. Row 3 = [3,2,2,2].', state: { dp: [[0,1,2,3],[1,1,2,3],[2,2,1,2],[3,2,2,2],[4,0,0,0],[5,0,0,0]], row: 3, col: 3, str1: 'horse', str2: 'ros', action: 'Row 3: [3,2,2,2].' } },
    { id: 4, title: 'Row 4: "s" vs "s" → match!', explanation: 'At (4,3) s matches s: dp[4][3]=dp[3][2]=2. Row 4 = [4,3,3,2].', state: { dp: [[0,1,2,3],[1,1,2,3],[2,2,1,2],[3,2,2,2],[4,3,3,2],[5,0,0,0]], row: 4, col: 3, str1: 'horse', str2: 'ros', action: 'Row 4: [4,3,3,2].' } },
    { id: 5, title: 'Row 5: "e" vs "ros"', explanation: 'e vs r, o, s → all mismatches. Propagate: row 5 = [5,4,4,3]. Final answer dp[5][3]=3.', state: { dp: [[0,1,2,3],[1,1,2,3],[2,2,1,2],[3,2,2,2],[4,3,3,2],[5,4,4,3]], row: 5, col: 3, str1: 'horse', str2: 'ros', action: 'dp[5][3]=3. Return 3.', found: true } },
  ],
  javaCode: `public int minDistance(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + Math.min(Math.min(dp[i - 1][j], dp[i][j - 1]), dp[i - 1][j - 1]);
    return dp[m][n];
}`,
  jsCode: `function minDistance(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
  return dp[m][n];
}`,
  javaExplanation: [
    { line: 'dp[i][0] = i', note: 'Delete i chars to match empty word2.' },
    { line: 'dp[0][j] = j', note: 'Insert j chars to match word2.' },
    { line: '1 + Math.min(top, left, diag)', note: 'Min of delete, insert, replace.' },
  ],
  complexity: { time: 'O(M × N)', space: 'O(M × N)', aux: 'O(M × N)', explanation: 'Rolling arrays reduce to O(min(M,N)).' },
  bruteForce: { time: 'O(3^(M+N))', space: 'O(M+N)', note: 'Recursive branching on 3 ops.' },
  commonMistakes: [
    { title: 'Using diagonal on mismatch without +1', detail: 'Replacement costs 1.' },
    { title: 'Forgetting base rows/cols', detail: 'Insert/delete costs need explicit init.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Edit Distance', url: 'https://leetcode.com/problems/edit-distance/', important: true },
    { level: 'Hard', title: 'One Edit Distance', url: 'https://leetcode.com/problems/one-edit-distance/', important: true },
  ],
  quickRevision: ['Base: dp[0][j]=j, dp[i][0]=i.', 'Match: diag.', 'Mismatch: 1+min(top,left,diag).'],
};

// ============================================================
// 9. WORD BREAK — NEW ("leetcode", ["leet","code"])
// ============================================================
export const wordBreak = {
  id: 'word-break', patternId: 'dynamic-programming',
  title: 'Word Break', subtitle: 'Segmentation DP',
  type: 'word-break', difficulty: 'Medium',
  coreConcept: {
    what: 'Decide if s can be split into a sequence of dictionary words.',
    why: 'dp[i] = true if some j < i has dp[j]=true and s[j..i) in dictionary. This captures all valid segmentations.',
    when: 'String segmentation, parsing, dictionary matching.',
    properties: ['dp[0]=true (empty prefix).', 'dp[i]=OR over j (dp[j] AND s[j..i) in dict).', 'O(N²) time or O(N × L) with Trie.'],
  },
  patternRecognition: {
    clues: ['"Break string into dictionary words".', '"Word break".', 'Prefix-based segmentation.'],
    inputs: ['s="leetcode", wordDict=["leet","code"]'],
    constraints: ['O(N²) time, O(N) space'],
  },
  steps: [
    { id: 0, title: 'Init', explanation: 's="leetcode" (len 8). dp[0]=true, all others false.', state: { dp: [1,0,0,0,0,0,0,0,0], currentIdx: 0, action: 'dp[0]=1, others 0.' } },
    { id: 1, title: 'i=1: check prefixes', explanation: 'Check s[0..1)="l" → not in dict. No j works → dp[1]=0.', state: { dp: [1,0,0,0,0,0,0,0,0], currentIdx: 1, action: 'dp[1]=0 ("l" not a word).' } },
    { id: 2, title: 'i=3: "lee"', explanation: 'None of s[0..3)="lee", s[1..3)="ee", s[2..3)="e" in dict. dp[3]=0.', state: { dp: [1,0,0,0,0,0,0,0,0], currentIdx: 3, action: 'dp[3]=0.' } },
    { id: 3, title: 'i=4: "leet" FOUND', explanation: 's[0..4)="leet" in dict AND dp[0]=1 → dp[4]=1!', state: { dp: [1,0,0,0,1,0,0,0,0], currentIdx: 4, action: 'dp[4]=1 ("leet").' } },
    { id: 4, title: 'i=6: check "tco" etc.', explanation: 's[4..6)="tc"? No. s[5..6)="c"? No. dp[6]=0.', state: { dp: [1,0,0,0,1,0,0,0,0], currentIdx: 6, action: 'dp[6]=0.' } },
    { id: 5, title: 'i=8: "code" FOUND', explanation: 's[4..8)="code" in dict AND dp[4]=1 → dp[8]=1! Full string breaks as "leet"+"code".', state: { dp: [1,0,0,0,1,0,0,0,1], currentIdx: 8, action: 'dp[8]=1 ("leet"+"code").', found: true } },
  ],
  javaCode: `public boolean wordBreak(String s, List<String> dict) {
    Set<String> set = new HashSet<>(dict);
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    dp[0] = true;
    for (int i = 1; i <= n; i++)
        for (int j = 0; j < i; j++)
            if (dp[j] && set.contains(s.substring(j, i))) { dp[i] = true; break; }
    return dp[n];
}`,
  jsCode: `function wordBreak(s, dict) {
  const set = new Set(dict);
  const n = s.length;
  const dp = Array(n + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= n; i++)
    for (let j = 0; j < i; j++)
      if (dp[j] && set.has(s.slice(j, i))) { dp[i] = true; break; }
  return dp[n];
}`,
  javaExplanation: [
    { line: 'dp[0] = true', note: 'Empty prefix always segmentable.' },
    { line: 'dp[j] && set.contains(s.substring(j, i))', note: 'Valid split at j if prefix up to j is valid AND suffix j..i is a word.' },
  ],
  complexity: { time: 'O(N² × L)', space: 'O(N)', aux: 'O(N)', explanation: 'L = average word length for substring comparison. Trie optimization: O(N × L).' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every split point recursively.' },
  commonMistakes: [
    { title: 'Not checking dp[j] before substring', detail: 'Both conditions must hold: prefix segmentable AND suffix in dict.' },
    { title: 'Skipping empty-string base', detail: 'dp[0] must be true.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Word Break', url: 'https://leetcode.com/problems/word-break/', important: true },
    { level: 'Hard', title: 'Word Break II', url: 'https://leetcode.com/problems/word-break-ii/', important: true },
  ],
  quickRevision: ['dp[0]=true.', 'dp[i] = OR over j (dp[j] AND s[j..i) in dict).', 'O(N²).'],
};

// ============================================================
// 10. LONGEST PALINDROMIC SUBSEQUENCE — NEW ("bbbab")
// ============================================================
export const lps = {
  id: 'lps', patternId: 'dynamic-programming',
  title: 'Longest Palindromic Subsequence', subtitle: 'Interval DP on Single String',
  type: 'lps', difficulty: 'Medium',
  coreConcept: {
    what: 'Length of the longest subsequence of s that is a palindrome.',
    why: 'If s[i]==s[j], dp[i][j] = dp[i+1][j-1] + 2. Else, dp[i][j] = max(dp[i+1][j], dp[i][j-1]). Fill by increasing length.',
    when: 'Palindromic subsequences, minimum insertions to make palindrome.',
    properties: ['dp[i][j] = LPS of s[i..j].', 'Base: dp[i][i]=1.', 'Fill by increasing length.', 'LPS(s) = LCS(s, reverse(s)).'],
  },
  patternRecognition: {
    clues: ['"Longest palindromic subsequence".', '"Minimum insertions to make palindrome".', 'Interval structure.'],
    inputs: ['s="bbbab"'],
    constraints: ['O(N²) time, O(N²) space'],
  },
  steps: [
    { id: 0, title: 'Init diagonals', explanation: 'Base: dp[i][i]=1 for all i. Any single char is a palindrome of length 1.', state: { dp: [[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]], row: 0, col: 0, str1: 'bbbab', str2: 'babbb', action: 'dp[i][i]=1.' } },
    { id: 1, title: 'Length 2: "bb" matches', explanation: 's[0]=s[1]="b" → dp[0][1] = dp[1][0]+2 = 0+2 = 2 (empty subproblem treated as 0). Same for dp[1][2]=2.', state: { dp: [[1,2,0,0,0],[0,1,2,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]], row: 0, col: 1, str1: 'bbbab', str2: 'babbb', action: 'dp[0][1]=dp[1][2]=2.' } },
    { id: 2, title: 'Length 2: "ba", "ab" no match', explanation: 's[2]!=s[3] → max(dp[3][3]=1, dp[2][2]=1)=1. Same for dp[3][4]=1.', state: { dp: [[1,2,0,0,0],[0,1,2,0,0],[0,0,1,1,0],[0,0,0,1,1],[0,0,0,0,1]], row: 2, col: 3, str1: 'bbbab', str2: 'babbb', action: 'dp[2][3]=dp[3][4]=1.' } },
    { id: 3, title: 'Length 3: "bbb"', explanation: 's[0]=s[2]="b" → dp[0][2] = dp[1][1]+2 = 1+2 = 3. "bbb" is a palindrome.', state: { dp: [[1,2,3,0,0],[0,1,2,0,0],[0,0,1,1,0],[0,0,0,1,1],[0,0,0,0,1]], row: 0, col: 2, str1: 'bbbab', str2: 'babbb', action: 'dp[0][2]=3.' } },
    { id: 4, title: 'Length 3: "bba" no match', explanation: 's[1]="b", s[3]="a" mismatch → max(dp[1][2]=2, dp[2][3]=1)=2. Same dp[1][3]=2.', state: { dp: [[1,2,3,0,0],[0,1,2,2,0],[0,0,1,1,0],[0,0,0,1,1],[0,0,0,0,1]], row: 1, col: 3, str1: 'bbbab', str2: 'babbb', action: 'dp[1][3]=2.' } },
    { id: 5, title: 'Length 3: "bab"', explanation: 's[2]="b", s[4]="b" match → dp[2][4] = dp[3][3]+2 = 1+2 = 3.', state: { dp: [[1,2,3,0,0],[0,1,2,2,0],[0,0,1,1,3],[0,0,0,1,1],[0,0,0,0,1]], row: 2, col: 4, str1: 'bbbab', str2: 'babbb', action: 'dp[2][4]=3.' } },
    { id: 6, title: 'Length 4: "bbba" no match', explanation: 's[0]="b", s[3]="a" mismatch → max(dp[0][2]=3, dp[1][3]=2)=3.', state: { dp: [[1,2,3,3,0],[0,1,2,2,0],[0,0,1,1,3],[0,0,0,1,1],[0,0,0,0,1]], row: 0, col: 3, str1: 'bbbab', str2: 'babbb', action: 'dp[0][3]=3.' } },
    { id: 7, title: 'Length 4: "bbab" match', explanation: 's[1]=s[4]="b" → dp[1][4] = dp[2][3]+2 = 1+2 = 3.', state: { dp: [[1,2,3,3,0],[0,1,2,2,3],[0,0,1,1,3],[0,0,0,1,1],[0,0,0,0,1]], row: 1, col: 4, str1: 'bbbab', str2: 'babbb', action: 'dp[1][4]=3.' } },
    { id: 8, title: 'Length 5: "bbbab" match ends', explanation: 's[0]=s[4]="b" → dp[0][4] = dp[1][3]+2 = 2+2 = 4. Answer: 4 ("bbbb").', state: { dp: [[1,2,3,3,4],[0,1,2,2,3],[0,0,1,1,3],[0,0,0,1,1],[0,0,0,0,1]], row: 0, col: 4, str1: 'bbbab', str2: 'babbb', action: 'dp[0][4]=4. Return 4.', found: true } },
  ],
  javaCode: `public int longestPalindromeSubseq(String s) {
    int n = s.length();
    int[][] dp = new int[n][n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (s.charAt(i) == s.charAt(j)) dp[i][j] = dp[i + 1][j - 1] + 2;
            else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
        }
    }
    return dp[0][n - 1];
}`,
  jsCode: `function longestPalindromeSubseq(s) {
  const n = s.length;
  const dp = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      dp[i][j] = s[i] === s[j]
        ? dp[i + 1][j - 1] + 2
        : Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
  }
  return dp[0][n - 1];
}`,
  javaExplanation: [
    { line: 'if (s.charAt(i) == s.charAt(j))', note: 'Matching ends extend the palindrome by 2.' },
    { line: 'dp[i + 1][j - 1] + 2', note: 'Add both end chars to inner palindrome.' },
    { line: 'Math.max(dp[i+1][j], dp[i][j-1])', note: 'Skip one end and take best.' },
  ],
  complexity: { time: 'O(N²)', space: 'O(N²)', aux: 'O(N²)', explanation: 'Rolling arrays reduce to O(N).' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Enumerate all subsequences.' },
  commonMistakes: [
    { title: 'Filling by i ascending', detail: 'Need inner intervals computed first → fill by increasing length.' },
    { title: 'Empty interval indexing', detail: 'dp[i+1][j-1] when j=i+1 must be treated as 0 (guard with i+1==j check).' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Longest Palindromic Subsequence', url: 'https://leetcode.com/problems/longest-palindromic-subsequence/', important: true },
    { level: 'Medium', title: 'Palindromic Substrings', url: 'https://leetcode.com/problems/palindromic-substrings/', important: true },
  ],
  quickRevision: ['dp[i][j] = LPS of s[i..j].', 'Match ends → +2.', 'Mismatch → max of dropping one end.'],
};

// ============================================================
// 11. LIS — [10,9,2,5,3,7,101,18]
// ============================================================
export const longestIncreasingSubsequence = {
  id: 'longest-increasing-subsequence', patternId: 'dynamic-programming',
  title: 'Longest Increasing Subsequence', subtitle: 'Minimum Tail per Length',
  type: 'longest-increasing-subsequence', difficulty: 'Medium',
  coreConcept: {
    what: 'Length of the longest strictly increasing subsequence.',
    why: 'Maintain the smallest tail for every subsequence length. Binary search finds the position to replace or extend.',
    when: 'LIS problems; ordered chains.',
    properties: ['tails[k] = smallest tail for subsequence length k+1.', 'lower_bound for strict increase.', 'O(N log N) time, O(N) space.'],
  },
  patternRecognition: {
    clues: ['"Longest increasing subsequence".', 'Strict chain.', 'Non-contiguous.'],
    inputs: ['nums=[10,9,2,5,3,7,101,18]'],
    constraints: ['O(N log N) target'],
  },
  steps: [
    { id: 0, title: 'Start: 10', explanation: 'First value creates length-1 subsequence. tails=[10].', state: { dp: [10], currentIdx: 0, action: 'tails=[10], len=1.' } },
    { id: 1, title: '9 replaces 10', explanation: '9 < 10 → replace first tail. tails=[9]. Length still 1 but better endpoint.', state: { dp: [9], currentIdx: 1, action: 'Replace 10 with 9.' } },
    { id: 2, title: '2 replaces 9', explanation: '2 < 9 → replace. tails=[2].', state: { dp: [2], currentIdx: 2, action: 'Replace 9 with 2.' } },
    { id: 3, title: '5 extends to length 2', explanation: '5 > 2 → append. tails=[2,5].', state: { dp: [2,5], currentIdx: 3, action: 'Append 5. len=2.' } },
    { id: 4, title: '3 replaces 5', explanation: '3 < 5 → replace index 1. tails=[2,3]. Length 2 preserved with better tail.', state: { dp: [2,3], currentIdx: 4, action: 'Replace 5 with 3.' } },
    { id: 5, title: '7 extends to length 3', explanation: '7 > 3 → append. tails=[2,3,7].', state: { dp: [2,3,7], currentIdx: 5, action: 'Append 7. len=3.' } },
    { id: 6, title: '101 extends to length 4', explanation: '101 > 7 → append. tails=[2,3,7,101].', state: { dp: [2,3,7,101], currentIdx: 6, action: 'Append 101. len=4.' } },
    { id: 7, title: '18 replaces 101', explanation: '18 < 101 → replace index 3. tails=[2,3,7,18]. Length 4 preserved.', state: { dp: [2,3,7,18], currentIdx: 7, action: 'Replace 101 with 18. len=4.', found: true } },
  ],
  javaCode: `public int lengthOfLIS(int[] nums) {
    List<Integer> tails = new ArrayList<>();
    for (int n : nums) {
        int lo = 0, hi = tails.size();
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (tails.get(mid) < n) lo = mid + 1; else hi = mid;
        }
        if (lo == tails.size()) tails.add(n);
        else tails.set(lo, n);
    }
    return tails.size();
}`,
  jsCode: `function lengthOfLIS(nums) {
  const tails = [];
  for (const n of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < n) lo = mid + 1;
      else hi = mid;
    }
    if (lo === tails.length) tails.push(n);
    else tails[lo] = n;
  }
  return tails.length;
}`,
  javaExplanation: [
    { line: 'if (tails.get(mid) < n) lo = mid + 1; else hi = mid;', note: 'Lower-bound search for first tail >= n.' },
    { line: 'if (lo == tails.size()) tails.add(n); else tails.set(lo, n);', note: 'Append to extend length; replace to improve tail.' },
  ],
  complexity: { time: 'O(N log N)', space: 'O(N)', aux: 'O(N)', explanation: 'One binary search per element.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every subsequence.' },
  commonMistakes: [
    { title: 'Treating tails as the actual subsequence', detail: 'tails only stores optimal endpoints; reconstruct needs predecessor tracking.' },
    { title: 'Using upper_bound for strict LIS', detail: 'lower_bound → strict; upper_bound → non-decreasing.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Longest Increasing Subsequence', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', important: true },
    { level: 'Medium', title: 'Number of LIS', url: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/', important: true },
    { level: 'Hard', title: 'Russian Doll Envelopes', url: 'https://leetcode.com/problems/russian-doll-envelopes/', important: true },
  ],
  quickRevision: ['tails[k]=min tail for len k+1.', 'lower_bound for strict.', 'Append or replace, return length.'],
};

// ============================================================
// 12. GRID DP — 4×4, unique paths
// ============================================================
export const gridDP = {
  id: 'grid-dp', patternId: 'dynamic-programming',
  title: 'Grid DP: Paths and Minimum Cost', subtitle: 'Build Answers from Top and Left',
  type: 'grid-dp', difficulty: 'Medium',
  coreConcept: {
    what: 'Count paths or minimize cost through a grid; each cell builds on top and left.',
    why: 'Every path to (r,c) arrives from (r-1,c) or (r,c-1). Row-major fill captures all.',
    when: 'Unique paths, minimum path sum, obstacle grids.',
    properties: ['Unique paths: dp[r][c]=dp[r-1][c]+dp[r][c-1].', 'Min cost: cost[r][c]+min(top,left).', 'Blocked cells = 0.'],
  },
  patternRecognition: {
    clues: ['"Number of paths" in grid.', '"Minimum sum path".', 'Right/down moves.'],
    inputs: ['4×4 open grid, count paths from top-left to bottom-right'],
    constraints: ['O(R×C) time, O(C) space'],
  },
  steps: [
    { id: 0, title: 'Init (0,0)=1', explanation: 'One path to reach start. dp[0][0]=1, all others 0.', state: { dp: [[1,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 0, col: 0, action: 'Start cell = 1 path.' } },
    { id: 1, title: 'Row 0: 1 path each', explanation: 'Only right moves available. dp[0][1..3]=1.', state: { dp: [[1,1,1,1],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 0, col: 3, action: 'First row: 4 cells each 1.' } },
    { id: 2, title: 'Col 0: 1 path each', explanation: 'Only down moves. dp[1..3][0]=1.', state: { dp: [[1,1,1,1],[1,0,0,0],[1,0,0,0],[1,0,0,0]], row: 3, col: 0, action: 'First col: 4 cells each 1.' } },
    { id: 3, title: 'dp[1][1] = 2', explanation: 'top + left = 1 + 1 = 2.', state: { dp: [[1,1,1,1],[1,2,0,0],[1,0,0,0],[1,0,0,0]], row: 1, col: 1, action: 'dp[1][1] = 2.' } },
    { id: 4, title: 'dp[1][2] = 3', explanation: 'top=1, left=2 → 3.', state: { dp: [[1,1,1,1],[1,2,3,0],[1,0,0,0],[1,0,0,0]], row: 1, col: 2, action: 'dp[1][2] = 3.' } },
    { id: 5, title: 'dp[1][3] = 4', explanation: 'top=1, left=3 → 4.', state: { dp: [[1,1,1,1],[1,2,3,4],[1,0,0,0],[1,0,0,0]], row: 1, col: 3, action: 'dp[1][3] = 4.' } },
    { id: 6, title: 'dp[2][1] = 3', explanation: 'top=2, left=1 → 3.', state: { dp: [[1,1,1,1],[1,2,3,4],[1,3,0,0],[1,0,0,0]], row: 2, col: 1, action: 'dp[2][1] = 3.' } },
    { id: 7, title: 'dp[2][2] = 6', explanation: 'top=3, left=3 → 6.', state: { dp: [[1,1,1,1],[1,2,3,4],[1,3,6,0],[1,0,0,0]], row: 2, col: 2, action: 'dp[2][2] = 6.' } },
    { id: 8, title: 'dp[2][3] = 10', explanation: 'top=4, left=6 → 10.', state: { dp: [[1,1,1,1],[1,2,3,4],[1,3,6,10],[1,0,0,0]], row: 2, col: 3, action: 'dp[2][3] = 10.' } },
    { id: 9, title: 'Row 3 build', explanation: 'dp[3][1] = 4, dp[3][2] = 10, dp[3][3] = 20.', state: { dp: [[1,1,1,1],[1,2,3,4],[1,3,6,10],[1,4,10,20]], row: 3, col: 3, action: 'dp[3][3] = 20.', found: true } },
  ],
  javaCode: `public int uniquePaths(int m, int n) {
    int[] dp = new int[n]; dp[0] = 1;
    for (int r = 0; r < m; r++)
        for (int c = 1; c < n; c++)
            dp[c] += dp[c - 1];
    return dp[n - 1];
}`,
  jsCode: `function uniquePaths(m, n) {
  const dp = Array(n).fill(0);
  dp[0] = 1;
  for (let r = 0; r < m; r++)
    for (let c = 1; c < n; c++)
      dp[c] += dp[c - 1];
  return dp[n - 1];
}`,
  javaExplanation: [
    { line: 'dp[c] += dp[c - 1]', note: 'New dp[c] = old dp[c] (from top) + new dp[c-1] (from left).' },
    { line: 'dp[0] = 1', note: 'Start cell has one path.' },
  ],
  complexity: { time: 'O(R×C)', space: 'O(C)', aux: 'O(C)', explanation: 'Rolling row array.' },
  bruteForce: { time: 'O(2^(R+C))', space: 'O(R+C)', note: 'Recursive branch per cell.' },
  commonMistakes: [
    { title: 'Only one predecessor', detail: 'Paths come from both top and left — add both.' },
    { title: 'Blocked cell unhandled', detail: 'Set dp[r][c]=0 on obstacle.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Unique Paths', url: 'https://leetcode.com/problems/unique-paths/', important: true },
    { level: 'Medium', title: 'Unique Paths II', url: 'https://leetcode.com/problems/unique-paths-ii/', important: true },
    { level: 'Medium', title: 'Minimum Path Sum', url: 'https://leetcode.com/problems/minimum-path-sum/', important: true },
  ],
  quickRevision: ['dp[r][c] = top + left.', 'Blocked cells → 0.', 'Space O(C) via rolling row.'],
};

// ============================================================
// 13. STOCK DP (2 TRANSACTIONS) — [3,3,5,0,0,3,1,4]
// ============================================================
export const stockStateMachine = {
  id: 'stock-state-machine', patternId: 'dynamic-programming',
  title: 'Stock DP: At Most Two Transactions', subtitle: 'Track Buy/Sell States',
  type: 'stock-state-machine', difficulty: 'Hard',
  coreConcept: {
    what: 'Track best profit after first buy, first sell, second buy, second sell.',
    why: 'Four-state machine; each day updates each state from the previous best.',
    when: 'Stock problems with at most K transactions.',
    properties: ['buy1, sell1, buy2, sell2.', 'Init: buys=-∞, sells=0.', 'Update in order: buy1→sell1→buy2→sell2.'],
  },
  patternRecognition: {
    clues: ['At most K transactions.', 'Buy before sell, no concurrent holds.', 'Profit chaining.'],
    inputs: ['prices=[3,3,5,0,0,3,1,4], K=2'],
    constraints: ['O(N) time, O(1) space'],
  },
  steps: [
    { id: 0, title: 'Init Four States', explanation: 'buy1=sell1=buy2=sell2=base. buy=-∞ means "cannot hold"; sell=0 means "no profit yet".', state: { dp: ['-∞',0,'-∞',0], currentIdx: 0, action: 'dp=[buy1,sell1,buy2,sell2]=[-∞,0,-∞,0].' } },
    { id: 1, title: 'Day 1: price 3', explanation: 'buy1=max(-∞, -3)=-3. sell1=max(0,-3+3)=0. buy2=max(-∞,-3)=-3. sell2=0.', state: { dp: [-3,0,-3,0], currentIdx: 1, action: 'After 3: dp=[-3,0,-3,0].' } },
    { id: 2, title: 'Day 2: price 3', explanation: 'Same as day 1 — no improvement. dp unchanged.', state: { dp: [-3,0,-3,0], currentIdx: 1, action: 'No change.' } },
    { id: 3, title: 'Day 3: price 5', explanation: 'sell1=max(0, -3+5)=2. buy2=max(-3, 2-5)=-3. sell2=max(0, -3+5)=2.', state: { dp: [-3,2,-3,2], currentIdx: 2, action: 'First profit=2.' } },
    { id: 4, title: 'Day 4: price 0', explanation: 'buy1=max(-3, 0)=0. sell1=max(2, 0+0)=2. buy2=max(-3, 2-0)=2. sell2=max(2, 2+0)=2.', state: { dp: [0,2,2,2], currentIdx: 3, action: 'buy2 funded by sell1=2.' } },
    { id: 5, title: 'Day 5: price 0', explanation: 'Same as day 4.', state: { dp: [0,2,2,2], currentIdx: 3, action: 'No change.' } },
    { id: 6, title: 'Day 6: price 3', explanation: 'sell1=max(2, 0+3)=3. buy2=max(2, 3-3)=2. sell2=max(2, 2+3)=5.', state: { dp: [0,3,2,5], currentIdx: 5, action: 'sell2=5.' } },
    { id: 7, title: 'Day 7: price 1', explanation: 'buy2=max(2, 3-1)=2. sell2=max(5, 2+1)=5.', state: { dp: [0,3,2,5], currentIdx: 6, action: 'No change.' } },
    { id: 8, title: 'Day 8: price 4', explanation: 'sell1=max(3, 0+4)=4. buy2=max(2, 4-4)=0 (worse — keep 2). sell2=max(5, 2+4)=6!', state: { dp: [0,4,2,6], currentIdx: 7, action: 'sell2=6 (buy@0, sell@3; buy@1, sell@4).', found: true } },
  ],
  javaCode: `public int maxProfit(int[] prices) {
    int buy1 = Integer.MIN_VALUE, sell1 = 0;
    int buy2 = Integer.MIN_VALUE, sell2 = 0;
    for (int p : prices) {
        buy1 = Math.max(buy1, -p);
        sell1 = Math.max(sell1, buy1 + p);
        buy2 = Math.max(buy2, sell1 - p);
        sell2 = Math.max(sell2, buy2 + p);
    }
    return sell2;
}`,
  jsCode: `function maxProfit(prices) {
  let buy1 = -Infinity, sell1 = 0, buy2 = -Infinity, sell2 = 0;
  for (const p of prices) {
    buy1 = Math.max(buy1, -p);
    sell1 = Math.max(sell1, buy1 + p);
    buy2 = Math.max(buy2, sell1 - p);
    sell2 = Math.max(sell2, buy2 + p);
  }
  return sell2;
}`,
  javaExplanation: [
    { line: 'buy1 = Math.max(buy1, -p)', note: 'Either keep existing buy or buy today.' },
    { line: 'sell1 = Math.max(sell1, buy1 + p)', note: 'Either keep existing sell or sell today.' },
    { line: 'return sell2', note: 'Final state = best after at most two completed trades.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Four state variables.' },
  bruteForce: { time: 'O(N^4)', space: 'O(1)', note: 'Enumerate two buy-sell pairs.' },
  commonMistakes: [
    { title: 'Update order', detail: 'Must follow buy1→sell1→buy2→sell2 within same day.' },
    { title: 'Confuse at-most with exactly-K', detail: 'Zero-init allows fewer than K trades.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock III', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/', important: true },
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock IV', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/', important: true },
    { level: 'Medium', title: 'Best Time to Buy and Sell Stock with Cooldown', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', important: true },
  ],
  quickRevision: ['4 states: buy1/sell1/buy2/sell2.', 'Buys subtract price.', 'Sells add price.', 'Return sell2.'],
};

// ============================================================
// 14. INTERVAL DP — BURST BALLOONS [3,1,5,8]
// ============================================================
export const intervalDP = {
  id: 'interval-dp', patternId: 'dynamic-programming',
  title: 'Interval DP (Burst Balloons)', subtitle: 'Think Last, Not First',
  type: 'interval-dp', difficulty: 'Hard',
  coreConcept: {
    what: 'Solve interval [i,j] by deciding which element is burst LAST, then combining resulting sub-intervals.',
    why: 'Picking the last burst makes the left and right sub-intervals independent.',
    when: 'Cost depends on remaining elements; left-to-right simulation is exponential but last-action framing is tractable.',
    properties: ['Pad with 1s on both ends.', 'dp[i][j] = max over k of dp[i][k] + val[i]*val[k]*val[j] + dp[k][j].', 'Fill by increasing length.'],
  },
  patternRecognition: {
    clues: ['Cost depends on neighbors at removal time.', '"Burst balloons".', 'Matrix chain style structure.'],
    inputs: ['nums=[3,1,5,8] → padded=[1,3,1,5,8,1]'],
    constraints: ['O(N³) time, O(N²) space'],
  },
  steps: [
    { id: 0, title: 'Pad Array', explanation: 'padded=[1,3,1,5,8,1]. Boundaries 0 and 5 are sentinels. dp is 6×6.', state: { dp: [[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 0, col: 0, action: 'Padded; fill by increasing interval length.' } },
    { id: 1, title: 'Length 2: dp[0][2]=3', explanation: 'k=1 only: dp[0][1]+1*3*1+dp[1][2]=0+3+0=3.', state: { dp: [[0,0,3,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 0, col: 2, action: 'dp[0][2]=3.' } },
    { id: 2, title: 'Length 2: dp[1][3]=15', explanation: 'k=2: 3*1*5=15. dp[1][3]=15.', state: { dp: [[0,0,3,0,0,0],[0,0,0,15,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 1, col: 3, action: 'dp[1][3]=15.' } },
    { id: 3, title: 'Length 2: dp[2][4], dp[3][5]', explanation: 'dp[2][4]=1*5*8=40. dp[3][5]=5*8*1=40.', state: { dp: [[0,0,3,0,0,0],[0,0,0,15,0,0],[0,0,0,0,40,0],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 3, col: 5, action: 'Length-2 complete.' } },
    { id: 4, title: 'Length 3: dp[0][3]=30', explanation: 'k=1 → 1*3*5 + dp[1][3]=15+15=30. k=2 → dp[0][2]+1*1*5=3+5=8. max=30.', state: { dp: [[0,0,3,30,0,0],[0,0,0,15,0,0],[0,0,0,0,40,0],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 0, col: 3, action: 'dp[0][3]=30 (k=1).' } },
    { id: 5, title: 'Length 3: dp[1][4]=135', explanation: 'k=2 → 3*1*8 + dp[2][4]=24+40=64. k=3 → dp[1][3]+3*5*8=15+120=135. max=135.', state: { dp: [[0,0,3,30,0,0],[0,0,0,15,135,0],[0,0,0,0,40,0],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 1, col: 4, action: 'dp[1][4]=135.' } },
    { id: 6, title: 'Length 3: dp[2][5]=48', explanation: 'k=3 → 1*5*1+40=45. k=4 → 40+1*8*1=48. max=48.', state: { dp: [[0,0,3,30,0,0],[0,0,0,15,135,0],[0,0,0,0,40,48],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 2, col: 5, action: 'dp[2][5]=48.' } },
    { id: 7, title: 'Length 4: dp[0][4]=159', explanation: 'k=1 → 1*3*8+135=159 (best). k=2 → 3+1*1*8+40=51. k=3 → 30+1*5*8=70. max=159.', state: { dp: [[0,0,3,30,159,0],[0,0,0,15,135,0],[0,0,0,0,40,48],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 0, col: 4, action: 'dp[0][4]=159 (k=1).' } },
    { id: 8, title: 'Length 4: dp[1][5]=159', explanation: 'k=2 → 3+1*1*1+48=51. k=3 → 15+3*5*1+40=70. k=4 → 135+3*8*1=159. max=159.', state: { dp: [[0,0,3,30,159,0],[0,0,0,15,135,159],[0,0,0,0,40,48],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 1, col: 5, action: 'dp[1][5]=159 (k=4).' } },
    { id: 9, title: 'Length 5: dp[0][5]=167 (final)', explanation: 'k=4 → 1*8*1 + dp[0][4]=8+159=167. Other k give smaller. Answer=167.', state: { dp: [[0,0,3,30,159,167],[0,0,0,15,135,159],[0,0,0,0,40,48],[0,0,0,0,0,40],[0,0,0,0,0,0],[0,0,0,0,0,0]], row: 0, col: 5, action: 'dp[0][5]=167. Return 167.', found: true } },
  ],
  javaCode: `public int maxCoins(int[] nums) {
    int[] p = new int[nums.length + 2];
    p[0] = 1; p[p.length - 1] = 1;
    for (int i = 0; i < nums.length; i++) p[i + 1] = nums[i];
    int n = p.length;
    int[][] dp = new int[n][n];
    for (int len = 2; len < n; len++)
        for (int i = 0; i < n - len; i++) {
            int j = i + len;
            for (int k = i + 1; k < j; k++)
                dp[i][j] = Math.max(dp[i][j], dp[i][k] + p[i] * p[k] * p[j] + dp[k][j]);
        }
    return dp[0][n - 1];
}`,
  jsCode: `function maxCoins(nums) {
  const p = [1, ...nums, 1];
  const n = p.length;
  const dp = Array.from({ length: n }, () => Array(n).fill(0));
  for (let len = 2; len < n; len++)
    for (let i = 0; i < n - len; i++) {
      const j = i + len;
      for (let k = i + 1; k < j; k++)
        dp[i][j] = Math.max(dp[i][j], dp[i][k] + p[i] * p[k] * p[j] + dp[k][j]);
    }
  return dp[0][n - 1];
}`,
  javaExplanation: [
    { line: 'p[0] = 1; p[p.length - 1] = 1;', note: 'Sentinel boundaries.' },
    { line: 'for (int len = 2; len < n; len++)', note: 'Fill by increasing interval length.' },
    { line: 'for (int k = i + 1; k < j; k++)', note: 'k = LAST burst inside (i, j).' },
  ],
  complexity: { time: 'O(N³)', space: 'O(N²)', aux: 'O(N²)', explanation: 'Three nested loops.' },
  bruteForce: { time: 'O(N!)', space: 'O(N)', note: 'Try every burst permutation.' },
  commonMistakes: [
    { title: 'Thinking "first" burst', detail: 'Last burst makes subproblems independent.' },
    { title: 'Forgetting padding', detail: 'Boundaries need sentinel values 1.' },
    { title: 'Wrong fill order', detail: 'Fill by increasing length, not by i.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Burst Balloons', url: 'https://leetcode.com/problems/burst-balloons/', important: true },
    { level: 'Hard', title: 'Strange Printer', url: 'https://leetcode.com/problems/strange-printer/', important: true },
    { level: 'Hard', title: 'Remove Boxes', url: 'https://leetcode.com/problems/remove-boxes/', important: true },
  ],
  quickRevision: ['Pad with 1s.', 'dp[i][j] = max coins bursting all in (i,j).', 'k=LAST burst.', 'Fill by increasing length.'],
};

// ============================================================
// 15. MATRIX CHAIN MULTIPLICATION — NEW (dims=[40,20,30,10,30])
// ============================================================
export const matrixChain = {
  id: 'matrix-chain', patternId: 'dynamic-programming',
  title: 'Matrix Chain Multiplication', subtitle: 'Parenthesization Interval DP',
  type: 'matrix-chain', difficulty: 'Hard',
  coreConcept: {
    what: 'Minimum scalar multiplications to multiply a chain of matrices.',
    why: 'For interval [i,j], try every split k: dp[i][k] + dp[k+1][j] + dims[i]*dims[k+1]*dims[j+1]. Pick minimum.',
    when: 'Matrix chain optimization, polygon triangulation, parenthesization.',
    properties: ['dims has length n+1 for n matrices.', 'dp[i][j] = min cost to multiply matrices i..j.', 'Base: dp[i][i] = 0.', 'Fill by increasing chain length.'],
  },
  patternRecognition: {
    clues: ['"Minimum multiplications to compute chain".', '"Optimal parenthesization".', 'Interval structure with a split cost.'],
    inputs: ['dims=[40,20,30,10,30] → matrices A(40×20), B(20×30), C(30×10), D(10×30)'],
    constraints: ['O(N³) time, O(N²) space'],
  },
  steps: [
    { id: 0, title: 'Init 4×4 Diag=0', explanation: '4 matrices. dp[i][i]=0 (single matrix needs no multiplication).', state: { dp: [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 0, col: 0, action: 'Init diag=0.' } },
    { id: 1, title: 'dp[0][1] = 40×20×30', explanation: 'Only split k=0: 40*20*30 = 24000.', state: { dp: [[0,24000,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], row: 0, col: 1, action: 'dp[0][1]=24000.' } },
    { id: 2, title: 'dp[1][2] = 20×30×10', explanation: 'Only k=1: 20*30*10 = 6000.', state: { dp: [[0,24000,0,0],[0,0,6000,0],[0,0,0,0],[0,0,0,0]], row: 1, col: 2, action: 'dp[1][2]=6000.' } },
    { id: 3, title: 'dp[2][3] = 30×10×30', explanation: 'Only k=2: 30*10*30 = 9000.', state: { dp: [[0,24000,0,0],[0,0,6000,0],[0,0,0,9000],[0,0,0,0]], row: 2, col: 3, action: 'dp[2][3]=9000.' } },
    { id: 4, title: 'dp[0][2]: k=0 → 14000', explanation: 'k=0: dp[0][0] + dp[1][2] + 40*20*10 = 0+6000+8000=14000.', state: { dp: [[0,24000,14000,0],[0,0,6000,0],[0,0,0,9000],[0,0,0,0]], row: 0, col: 2, action: 'dp[0][2]: k=0 → 14000.' } },
    { id: 5, title: 'dp[0][2]: k=1 → 36000 (worse)', explanation: 'k=1: dp[0][1] + dp[2][2] + 40*30*10 = 24000+0+12000=36000. Keep 14000.', state: { dp: [[0,24000,14000,0],[0,0,6000,0],[0,0,0,9000],[0,0,0,0]], row: 0, col: 2, action: 'k=1 worse, keep 14000.' } },
    { id: 6, title: 'dp[1][3]: k=1 → 27000', explanation: 'k=1: 0 + 9000 + 20*30*30 = 27000.', state: { dp: [[0,24000,14000,0],[0,0,6000,27000],[0,0,0,9000],[0,0,0,0]], row: 1, col: 3, action: 'dp[1][3]: k=1 → 27000.' } },
    { id: 7, title: 'dp[1][3]: k=2 → 12000 (best)', explanation: 'k=2: 6000 + 0 + 20*10*30 = 12000. Better!', state: { dp: [[0,24000,14000,0],[0,0,6000,12000],[0,0,0,9000],[0,0,0,0]], row: 1, col: 3, action: 'dp[1][3]=12000 (k=2).' } },
    { id: 8, title: 'dp[0][3]: k=0 → 36000', explanation: 'k=0: 0 + 12000 + 40*20*30 = 36000.', state: { dp: [[0,24000,14000,36000],[0,0,6000,12000],[0,0,0,9000],[0,0,0,0]], row: 0, col: 3, action: 'dp[0][3]: k=0 → 36000.' } },
    { id: 9, title: 'dp[0][3]: k=1 → 69000', explanation: 'k=1: 24000 + 9000 + 40*30*30 = 69000. Worse.', state: { dp: [[0,24000,14000,36000],[0,0,6000,12000],[0,0,0,9000],[0,0,0,0]], row: 0, col: 3, action: 'k=1 worse.' } },
    { id: 10, title: 'dp[0][3]: k=2 → 26000 (best)', explanation: 'k=2: 14000 + 0 + 40*10*30 = 26000. Minimum! Answer=26000.', state: { dp: [[0,24000,14000,26000],[0,0,6000,12000],[0,0,0,9000],[0,0,0,0]], row: 0, col: 3, action: 'dp[0][3]=26000. Return 26000.', found: true } },
  ],
  javaCode: `public int matrixChain(int[] dims) {
    int n = dims.length - 1;
    int[][] dp = new int[n][n];
    for (int len = 2; len <= n; len++)
        for (int i = 0; i < n - len + 1; i++) {
            int j = i + len - 1;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++)
                dp[i][j] = Math.min(dp[i][j],
                    dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]);
        }
    return dp[0][n - 1];
}`,
  jsCode: `function matrixChain(dims) {
  const n = dims.length - 1;
  const dp = Array.from({ length: n }, () => Array(n).fill(0));
  for (let len = 2; len <= n; len++)
    for (let i = 0; i < n - len + 1; i++) {
      const j = i + len - 1;
      dp[i][j] = Infinity;
      for (let k = i; k < j; k++) {
        const cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1];
        if (cost < dp[i][j]) dp[i][j] = cost;
      }
    }
  return dp[0][n - 1];
}`,
  javaExplanation: [
    { line: 'for (int len = 2; len <= n; len++)', note: 'Fill by increasing chain length.' },
    { line: 'dims[i] * dims[k+1] * dims[j+1]', note: 'Multiplication cost for combining left[i..k] with right[k+1..j].' },
  ],
  complexity: { time: 'O(N³)', space: 'O(N²)', aux: 'O(N²)', explanation: 'Three nested loops.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try every parenthesization.' },
  commonMistakes: [
    { title: 'Wrong dims indexing', detail: 'Matrix i has dims[i] × dims[i+1].' },
    { title: 'Wrong split range', detail: 'k runs from i to j-1, not j.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Matrix Chain Multiplication (GFG)', url: 'https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/', important: true },
    { level: 'Hard', title: 'Burst Balloons', url: 'https://leetcode.com/problems/burst-balloons/', important: true },
  ],
  quickRevision: ['n matrices → dims length n+1.', 'dp[i][j] = min over k of dp[i][k]+dp[k+1][j]+dims[i]*dims[k+1]*dims[j+1].', 'Fill by length.'],
};

// ============================================================
// 16. K-TRANSACTION STOCKS — prices=[3,2,6,5,0,3], K=2
// ============================================================
export const kTransactionStocks = {
  id: 'k-transaction-stocks', patternId: 'dynamic-programming',
  title: 'K-Transaction Stock DP', subtitle: 'Generalized State Machine',
  type: 'k-transaction-stocks', difficulty: 'Hard',
  coreConcept: {
    what: 'Max profit from at most K buy/sell transactions.',
    why: 'K pairs of (hold, cash). Each day: hold[t]=max(hold[t], cash[t-1]-p); cash[t]=max(cash[t], hold[t]+p).',
    when: 'Stock problems with general K limit.',
    properties: ['hold[t] = best profit while holding after t buys.', 'cash[t] = best profit not holding after t sells.', 'O(N × K) time, O(K) space.'],
  },
  patternRecognition: {
    clues: ['At most K transactions.', 'Cannot hold multiple shares.', 'Profit chains through transactions.'],
    inputs: ['prices=[3,2,6,5,0,3], K=2'],
    constraints: ['Shortcut: if 2K>=N, sum all positive deltas.'],
  },
  steps: [
    { id: 0, title: 'Init States', explanation: 'K=2. hold[1]=hold[2]=-∞, cash[1]=cash[2]=0.', state: { dp: ['-∞','-∞',0,0], currentIdx: 0, action: 'dp=[hold1,hold2,cash1,cash2]=[-∞,-∞,0,0].' } },
    { id: 1, title: 'Day 1: price 3', explanation: 'hold1=max(-∞, -3)=-3. hold2=max(-∞, cash1-3)=-3. cash1, cash2 unchanged.', state: { dp: [-3,-3,0,0], currentIdx: 1, action: 'hold1=hold2=-3.' } },
    { id: 2, title: 'Day 2: price 2', explanation: 'hold1=max(-3, -2)=-2. hold2=max(-3, cash1-2)=-2.', state: { dp: [-2,-2,0,0], currentIdx: 0, action: 'Better buy at 2: holds=-2.' } },
    { id: 3, title: 'Day 3: price 6', explanation: 'cash1=max(0, -2+6)=4. hold2=max(-2, cash1-6)=max(-2,-2)=-2. cash2=max(0, -2+6)=4.', state: { dp: [-2,-2,4,4], currentIdx: 2, action: 'First profit 4 at price 6.' } },
    { id: 4, title: 'Day 4: price 5', explanation: 'hold2=max(-2, 4-5)=-1 (improve!). cash1=max(4, -2+5)=4. cash2 stays 4.', state: { dp: [-2,-1,4,4], currentIdx: 1, action: 'hold2 improves to -1.' } },
    { id: 5, title: 'Day 5: price 0', explanation: 'hold2=max(-1, 4-0)=4. Hold2 now includes prior profit carried into a fresh buy.', state: { dp: [-2,4,4,4], currentIdx: 1, action: 'hold2=4.' } },
    { id: 6, title: 'Day 6: price 3 (sell)', explanation: 'cash2=max(4, hold2+3)=max(4, 4+3)=7. Optimal: buy@2 sell@6 (profit 4), buy@0 sell@3 (profit 3) → total 7.', state: { dp: [-2,4,4,7], currentIdx: 3, action: 'cash2=7. Return 7.', found: true } },
  ],
  javaCode: `public int maxProfit(int k, int[] prices) {
    int n = prices.length;
    if (n == 0 || k == 0) return 0;
    if (2 * k >= n) {
        int profit = 0;
        for (int i = 1; i < n; i++) profit += Math.max(prices[i] - prices[i-1], 0);
        return profit;
    }
    int[] hold = new int[k + 1], cash = new int[k + 1];
    java.util.Arrays.fill(hold, Integer.MIN_VALUE);
    for (int p : prices)
        for (int t = k; t >= 1; t--) {
            hold[t] = Math.max(hold[t], cash[t - 1] - p);
            cash[t] = Math.max(cash[t], hold[t] + p);
        }
    return cash[k];
}`,
  jsCode: `function maxProfit(k, prices) {
  const n = prices.length;
  if (n === 0 || k === 0) return 0;
  if (2 * k >= n) {
    let profit = 0;
    for (let i = 1; i < n; i++) profit += Math.max(prices[i] - prices[i - 1], 0);
    return profit;
  }
  const hold = Array(k + 1).fill(-Infinity);
  const cash = Array(k + 1).fill(0);
  for (const p of prices)
    for (let t = k; t >= 1; t--) {
      hold[t] = Math.max(hold[t], cash[t - 1] - p);
      cash[t] = Math.max(cash[t], hold[t] + p);
    }
  return cash[k];
}`,
  javaExplanation: [
    { line: 'if (2 * k >= n)', note: 'Unlimited transactions shortcut.' },
    { line: 'for (int t = k; t >= 1; t--)', note: 'Reverse iterate to avoid same-day buy+sell.' },
    { line: 'hold[t] = Math.max(hold[t], cash[t-1] - p)', note: 'Buy today from t-1 sells.' },
  ],
  complexity: { time: 'O(N × K)', space: 'O(K)', aux: 'O(K)', explanation: '2×(K+1) state variables.' },
  bruteForce: { time: 'O(N^(2K))', space: 'O(K)', note: 'Enumerate all K buy/sell pairs.' },
  commonMistakes: [
    { title: 'Forward iterate t', detail: 'Lets same day count as both buy and sell.' },
    { title: 'Skip 2K≥N shortcut', detail: 'Large K causes TLE.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock IV', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/', important: true },
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock III', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/', important: true },
    { level: 'Medium', title: 'Best Time to Buy and Sell Stock with Cooldown', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/', important: true },
  ],
  quickRevision: ['hold[t] = best profit holding after t buys.', 'cash[t] = best profit not holding.', 'Reverse iterate t.', '2K≥N → sum all rises.'],
};

// ============================================================
// ATTACH IMPLEMENTATIONS — ALL 16
// ============================================================
const attachAll = [
  [climbingStairs, {
    pseudocode: 'prev2,prev1=1,2; loop 3..n: cur=prev1+prev2; slide; return prev1',
    python: 'def climbStairs(n):\n  if n<=2: return n\n  a,b=1,2\n  for _ in range(3,n+1): a,b=b,a+b\n  return b',
    cpp: 'int climbStairs(int n){ if(n<=2) return n; int a=1,b=2; for(int i=3;i<=n;i++){int c=a+b;a=b;b=c;} return b; }',
    java: 'public int climbStairs(int n){ if(n<=2) return n; int a=1,b=2; for(int i=3;i<=n;i++){int c=a+b;a=b;b=c;} return b; }',
  }],
  [houseRobber, {
    pseudocode: 'prev2,prev1=0,0; for v: cur=max(prev1, prev2+v); slide; return prev1',
    python: 'def rob(nums):\n  a=b=0\n  for v in nums: a,b=b,max(b,a+v)\n  return b',
    cpp: 'int rob(vector<int>& nums){int a=0,b=0;for(int v:nums){int c=max(b,a+v);a=b;b=c;}return b;}',
    java: 'public int rob(int[] nums){int a=0,b=0;for(int v:nums){int c=Math.max(b,a+v);a=b;b=c;}return b;}',
  }],
  [knapsack, {
    pseudocode: 'dp=zeros(W+1); for each item: for c=W down to w: dp[c]=max(dp[c], v+dp[c-w]); return dp[W]',
    python: 'def knapsack(w,v,W):\n  dp=[0]*(W+1)\n  for wi,vi in zip(w,v):\n    for c in range(W,wi-1,-1): dp[c]=max(dp[c],vi+dp[c-wi])\n  return dp[W]',
    cpp: 'int knapsack(vector<int>& w,vector<int>& v,int W){vector<int> dp(W+1,0);for(size_t i=0;i<w.size();i++)for(int c=W;c>=w[i];c--)dp[c]=max(dp[c],v[i]+dp[c-w[i]]);return dp[W];}',
    java: 'public int knapsack(int[] w,int[] v,int W){int[] dp=new int[W+1];for(int i=0;i<w.length;i++)for(int c=W;c>=w[i];c--)dp[c]=Math.max(dp[c],v[i]+dp[c-w[i]]);return dp[W];}',
  }],
  [subsetSum, {
    pseudocode: 'if sum odd → false; target=sum/2; dp[0]=true; for n: for s=target down to n: dp[s]|=dp[s-n]; return dp[target]',
    python: 'def canPartition(nums):\n  s=sum(nums)\n  if s%2: return False\n  t=s//2; dp=[False]*(t+1); dp[0]=True\n  for n in nums:\n    for x in range(t,n-1,-1): dp[x]=dp[x] or dp[x-n]\n  return dp[t]',
    cpp: 'bool canPartition(vector<int>& nums){int s=accumulate(nums.begin(),nums.end(),0);if(s%2)return false;int t=s/2;vector<bool> dp(t+1,false);dp[0]=true;for(int n:nums)for(int x=t;x>=n;x--)dp[x]=dp[x]||dp[x-n];return dp[t];}',
    java: 'public boolean canPartition(int[] nums){int s=0;for(int n:nums)s+=n;if(s%2!=0)return false;int t=s/2;boolean[] dp=new boolean[t+1];dp[0]=true;for(int n:nums)for(int x=t;x>=n;x--)dp[x]=dp[x]||dp[x-n];return dp[t];}',
  }],
  [coinChange, {
    pseudocode: 'dp=arr(amount+1,∞); dp[0]=0; for a=1..amount: for coin: if coin<=a: dp[a]=min(dp[a],1+dp[a-coin]); return dp[amount]==∞?-1:dp[amount]',
    python: 'def coinChange(coins,amount):\n  dp=[amount+1]*(amount+1); dp[0]=0\n  for a in range(1,amount+1):\n    for c in coins:\n      if c<=a: dp[a]=min(dp[a],1+dp[a-c])\n  return -1 if dp[amount]>amount else dp[amount]',
    cpp: 'int coinChange(vector<int>& coins,int amount){vector<int> dp(amount+1,amount+1);dp[0]=0;for(int a=1;a<=amount;a++)for(int c:coins)if(c<=a)dp[a]=min(dp[a],1+dp[a-c]);return dp[amount]>amount?-1:dp[amount];}',
    java: 'public int coinChange(int[] coins,int amount){int[] dp=new int[amount+1];java.util.Arrays.fill(dp,amount+1);dp[0]=0;for(int a=1;a<=amount;a++)for(int c:coins)if(c<=a)dp[a]=Math.min(dp[a],1+dp[a-c]);return dp[amount]>amount?-1:dp[amount];}',
  }],
  [targetSum, {
    pseudocode: 'P=(sum+target)/2; if parity/size invalid → 0; dp[0]=1; for n: for s=P down to n: dp[s]+=dp[s-n]; return dp[P]',
    python: 'def findTargetSumWays(nums,target):\n  s=sum(nums)\n  if abs(target)>s or (s+target)%2: return 0\n  P=(s+target)//2; dp=[0]*(P+1); dp[0]=1\n  for n in nums:\n    for x in range(P,n-1,-1): dp[x]+=dp[x-n]\n  return dp[P]',
    cpp: 'int findTargetSumWays(vector<int>& nums,int target){int s=accumulate(nums.begin(),nums.end(),0);if(abs(target)>s||(s+target)%2!=0)return 0;int P=(s+target)/2;vector<int> dp(P+1,0);dp[0]=1;for(int n:nums)for(int x=P;x>=n;x--)dp[x]+=dp[x-n];return dp[P];}',
    java: 'public int findTargetSumWays(int[] nums,int target){int s=0;for(int n:nums)s+=n;if(Math.abs(target)>s||(s+target)%2!=0)return 0;int P=(s+target)/2;int[] dp=new int[P+1];dp[0]=1;for(int n:nums)for(int x=P;x>=n;x--)dp[x]+=dp[x-n];return dp[P];}',
  }],
  [lcs, {
    pseudocode: 'dp=zeros(M+1,N+1); for i=1..M for j=1..N: match→diag+1; else→max(top,left); return dp[M][N]',
    python: 'def lcs(a,b):\n  m,n=len(a),len(b); dp=[[0]*(n+1) for _ in range(m+1)]\n  for i in range(1,m+1):\n    for j in range(1,n+1):\n      dp[i][j]=dp[i-1][j-1]+1 if a[i-1]==b[j-1] else max(dp[i-1][j],dp[i][j-1])\n  return dp[m][n]',
    cpp: 'int lcs(string a,string b){int m=a.size(),n=b.size();vector<vector<int>> dp(m+1,vector<int>(n+1));for(int i=1;i<=m;i++)for(int j=1;j<=n;j++)dp[i][j]=a[i-1]==b[j-1]?dp[i-1][j-1]+1:max(dp[i-1][j],dp[i][j-1]);return dp[m][n];}',
    java: 'public int lcs(String a,String b){int m=a.length(),n=b.length();int[][] dp=new int[m+1][n+1];for(int i=1;i<=m;i++)for(int j=1;j<=n;j++)dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);return dp[m][n];}',
  }],
  [editDistance, {
    pseudocode: 'base: dp[0][j]=j, dp[i][0]=i; match→diag; mismatch→1+min(top,left,diag); return dp[M][N]',
    python: 'def minDistance(a,b):\n  m,n=len(a),len(b); dp=[[0]*(n+1) for _ in range(m+1)]\n  for i in range(m+1): dp[i][0]=i\n  for j in range(n+1): dp[0][j]=j\n  for i in range(1,m+1):\n    for j in range(1,n+1):\n      dp[i][j]=dp[i-1][j-1] if a[i-1]==b[j-1] else 1+min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1])\n  return dp[m][n]',
    cpp: 'int minDistance(string a,string b){int m=a.size(),n=b.size();vector<vector<int>> dp(m+1,vector<int>(n+1));for(int i=0;i<=m;i++)dp[i][0]=i;for(int j=0;j<=n;j++)dp[0][j]=j;for(int i=1;i<=m;i++)for(int j=1;j<=n;j++)dp[i][j]=a[i-1]==b[j-1]?dp[i-1][j-1]:1+min({dp[i-1][j],dp[i][j-1],dp[i-1][j-1]});return dp[m][n];}',
    java: 'public int minDistance(String a,String b){int m=a.length(),n=b.length();int[][] dp=new int[m+1][n+1];for(int i=0;i<=m;i++)dp[i][0]=i;for(int j=0;j<=n;j++)dp[0][j]=j;for(int i=1;i<=m;i++)for(int j=1;j<=n;j++)dp[i][j]=a.charAt(i-1)==b.charAt(j-1)?dp[i-1][j-1]:1+Math.min(Math.min(dp[i-1][j],dp[i][j-1]),dp[i-1][j-1]);return dp[m][n];}',
  }],
  [wordBreak, {
    pseudocode: 'dp[0]=true; for i=1..n for j=0..i-1: if dp[j] and s[j..i) in set: dp[i]=true break; return dp[n]',
    python: 'def wordBreak(s,dict):\n  st=set(dict); n=len(s); dp=[False]*(n+1); dp[0]=True\n  for i in range(1,n+1):\n    for j in range(i):\n      if dp[j] and s[j:i] in st: dp[i]=True; break\n  return dp[n]',
    cpp: 'bool wordBreak(string s,vector<string>& dict){unordered_set<string> st(dict.begin(),dict.end());int n=s.size();vector<bool> dp(n+1,false);dp[0]=true;for(int i=1;i<=n;i++)for(int j=0;j<i;j++)if(dp[j]&&st.count(s.substr(j,i-j))){dp[i]=true;break;}return dp[n];}',
    java: 'public boolean wordBreak(String s,List<String> dict){Set<String> st=new HashSet<>(dict);int n=s.length();boolean[] dp=new boolean[n+1];dp[0]=true;for(int i=1;i<=n;i++)for(int j=0;j<i;j++)if(dp[j]&&st.contains(s.substring(j,i))){dp[i]=true;break;}return dp[n];}',
  }],
  [lps, {
    pseudocode: 'dp[i][i]=1; fill by length; match ends→inner+2; else→max(drop left, drop right); return dp[0][n-1]',
    python: 'def lps(s):\n  n=len(s); dp=[[0]*n for _ in range(n)]\n  for i in range(n-1,-1,-1):\n    dp[i][i]=1\n    for j in range(i+1,n):\n      dp[i][j]=dp[i+1][j-1]+2 if s[i]==s[j] else max(dp[i+1][j],dp[i][j-1])\n  return dp[0][n-1]',
    cpp: 'int lps(string s){int n=s.size();vector<vector<int>> dp(n,vector<int>(n,0));for(int i=n-1;i>=0;i--){dp[i][i]=1;for(int j=i+1;j<n;j++)dp[i][j]=s[i]==s[j]?dp[i+1][j-1]+2:max(dp[i+1][j],dp[i][j-1]);}return dp[0][n-1];}',
    java: 'public int lps(String s){int n=s.length();int[][] dp=new int[n][n];for(int i=n-1;i>=0;i--){dp[i][i]=1;for(int j=i+1;j<n;j++)dp[i][j]=s.charAt(i)==s.charAt(j)?dp[i+1][j-1]+2:Math.max(dp[i+1][j],dp[i][j-1]);}return dp[0][n-1];}',
  }],
  [longestIncreasingSubsequence, {
    pseudocode: 'tails=[]; for n: find lower_bound position; append or replace; return tails.size()',
    python: 'from bisect import bisect_left\ndef lis(nums):\n  tails=[]\n  for n in nums:\n    i=bisect_left(tails,n)\n    if i==len(tails): tails.append(n)\n    else: tails[i]=n\n  return len(tails)',
    cpp: 'int lengthOfLIS(vector<int>& nums){vector<int> t;for(int n:nums){auto it=lower_bound(t.begin(),t.end(),n);if(it==t.end())t.push_back(n);else*it=n;}return t.size();}',
    java: 'public int lengthOfLIS(int[] nums){List<Integer> t=new ArrayList<>();for(int n:nums){int lo=0,hi=t.size();while(lo<hi){int m=(lo+hi)/2;if(t.get(m)<n)lo=m+1;else hi=m;}if(lo==t.size())t.add(n);else t.set(lo,n);}return t.size();}',
  }],
  [gridDP, {
    pseudocode: 'dp=zeros(n); dp[0]=1; for r=0..m-1: for c=1..n-1: dp[c]+=dp[c-1]; return dp[n-1]',
    python: 'def uniquePaths(m,n):\n  dp=[0]*n; dp[0]=1\n  for _ in range(m):\n    for c in range(1,n): dp[c]+=dp[c-1]\n  return dp[n-1]',
    cpp: 'int uniquePaths(int m,int n){vector<int> dp(n,0);dp[0]=1;for(int r=0;r<m;r++)for(int c=1;c<n;c++)dp[c]+=dp[c-1];return dp[n-1];}',
    java: 'public int uniquePaths(int m,int n){int[] dp=new int[n];dp[0]=1;for(int r=0;r<m;r++)for(int c=1;c<n;c++)dp[c]+=dp[c-1];return dp[n-1];}',
  }],
  [stockStateMachine, {
    pseudocode: 'buy1=sell1=buy2=sell2 base; for p: update each; return sell2',
    python: 'def maxProfit(prices):\n  b1=s1=b2=s2=-float("inf"),0,-float("inf"),0\n  for p in prices:\n    b1=max(b1,-p); s1=max(s1,b1+p); b2=max(b2,s1-p); s2=max(s2,b2+p)\n  return s2',
    cpp: 'int maxProfit(vector<int>& p){int b1=INT_MIN,s1=0,b2=INT_MIN,s2=0;for(int x:p){b1=max(b1,-x);s1=max(s1,b1+x);b2=max(b2,s1-x);s2=max(s2,b2+x);}return s2;}',
    java: 'public int maxProfit(int[] p){int b1=Integer.MIN_VALUE,s1=0,b2=Integer.MIN_VALUE,s2=0;for(int x:p){b1=Math.max(b1,-x);s1=Math.max(s1,b1+x);b2=Math.max(b2,s1-x);s2=Math.max(s2,b2+x);}return s2;}',
  }],
  [intervalDP, {
    pseudocode: 'pad with 1s; dp[i][j]=max over k of dp[i][k]+val[i]*val[k]*val[j]+dp[k][j]; fill by len; return dp[0][n-1]',
    python: 'def maxCoins(nums):\n  p=[1]+nums+[1]; n=len(p); dp=[[0]*n for _ in range(n)]\n  for L in range(2,n):\n    for i in range(n-L):\n      j=i+L\n      for k in range(i+1,j): dp[i][j]=max(dp[i][j],dp[i][k]+p[i]*p[k]*p[j]+dp[k][j])\n  return dp[0][n-1]',
    cpp: 'int maxCoins(vector<int>& nums){vector<int> p(nums.size()+2,1);for(size_t i=0;i<nums.size();i++)p[i+1]=nums[i];int n=p.size();vector<vector<int>> dp(n,vector<int>(n));for(int L=2;L<n;L++)for(int i=0;i<n-L;i++){int j=i+L;for(int k=i+1;k<j;k++)dp[i][j]=max(dp[i][j],dp[i][k]+p[i]*p[k]*p[j]+dp[k][j]);}return dp[0][n-1];}',
    java: 'public int maxCoins(int[] nums){int[] p=new int[nums.length+2];p[0]=p[p.length-1]=1;for(int i=0;i<nums.length;i++)p[i+1]=nums[i];int n=p.length;int[][] dp=new int[n][n];for(int L=2;L<n;L++)for(int i=0;i<n-L;i++){int j=i+L;for(int k=i+1;k<j;k++)dp[i][j]=Math.max(dp[i][j],dp[i][k]+p[i]*p[k]*p[j]+dp[k][j]);}return dp[0][n-1];}',
  }],
  [matrixChain, {
    pseudocode: 'dp[i][i]=0; fill by length; dp[i][j]=min over k of dp[i][k]+dp[k+1][j]+dims[i]*dims[k+1]*dims[j+1]',
    python: 'def matrixChain(d):\n  n=len(d)-1; dp=[[0]*n for _ in range(n)]\n  for L in range(2,n+1):\n    for i in range(n-L+1):\n      j=i+L-1; dp[i][j]=float("inf")\n      for k in range(i,j): dp[i][j]=min(dp[i][j],dp[i][k]+dp[k+1][j]+d[i]*d[k+1]*d[j+1])\n  return dp[0][n-1]',
    cpp: 'int matrixChain(vector<int>& d){int n=d.size()-1;vector<vector<int>> dp(n,vector<int>(n,0));for(int L=2;L<=n;L++)for(int i=0;i<n-L+1;i++){int j=i+L-1;dp[i][j]=INT_MAX;for(int k=i;k<j;k++)dp[i][j]=min(dp[i][j],dp[i][k]+dp[k+1][j]+d[i]*d[k+1]*d[j+1]);}return dp[0][n-1];}',
    java: 'public int matrixChain(int[] d){int n=d.length-1;int[][] dp=new int[n][n];for(int L=2;L<=n;L++)for(int i=0;i<n-L+1;i++){int j=i+L-1;dp[i][j]=Integer.MAX_VALUE;for(int k=i;k<j;k++)dp[i][j]=Math.min(dp[i][j],dp[i][k]+dp[k+1][j]+d[i]*d[k+1]*d[j+1]);}return dp[0][n-1];}',
  }],
  [kTransactionStocks, {
    pseudocode: 'if 2K>=N return sum rises; hold[k+1]=-∞, cash[k+1]=0; for p: reverse t; hold[t]=max(hold[t],cash[t-1]-p); cash[t]=max(cash[t],hold[t]+p); return cash[k]',
    python: 'def maxProfit(k,prices):\n  n=len(prices)\n  if not n or not k: return 0\n  if 2*k>=n: return sum(max(prices[i]-prices[i-1],0) for i in range(1,n))\n  h=[-float("inf")]*(k+1); c=[0]*(k+1)\n  for p in prices:\n    for t in range(k,0,-1):\n      h[t]=max(h[t],c[t-1]-p); c[t]=max(c[t],h[t]+p)\n  return c[k]',
    cpp: 'int maxProfit(int k,vector<int>& p){int n=p.size();if(!n||!k)return 0;if(2*k>=n){int s=0;for(int i=1;i<n;i++)s+=max(p[i]-p[i-1],0);return s;}vector<int> h(k+1,INT_MIN),c(k+1,0);for(int x:p)for(int t=k;t>=1;t--){h[t]=max(h[t],c[t-1]-x);c[t]=max(c[t],h[t]+x);}return c[k];}',
    java: 'public int maxProfit(int k,int[] p){int n=p.length;if(n==0||k==0)return 0;if(2*k>=n){int s=0;for(int i=1;i<n;i++)s+=Math.max(p[i]-p[i-1],0);return s;}int[] h=new int[k+1],c=new int[k+1];java.util.Arrays.fill(h,Integer.MIN_VALUE);for(int x:p)for(int t=k;t>=1;t--){h[t]=Math.max(h[t],c[t-1]-x);c[t]=Math.max(c[t],h[t]+x);}return c[k];}',
  }],
];
attachAll.forEach(([p, impl]) => attachImplementations(p, impl));

// ============================================================
// EXPORTS — ONLY SUBPATTERNS
// ============================================================
export const dpSubPatterns = [
  climbingStairs, houseRobber, knapsack, subsetSum, coinChange, targetSum,
  lcs, editDistance, wordBreak, lps,
  longestIncreasingSubsequence, gridDP, stockStateMachine, intervalDP, matrixChain, kTransactionStocks,
];

export const dpOverview = {
  id: 'dynamic-programming',
  title: 'Dynamic Programming',
  subtitle: 'Break complex problems into overlapping subproblems',

  introduction: 'Dynamic Programming solves problems by breaking them into overlapping subproblems and caching results. Applicable when the problem has optimal substructure and overlapping subproblems — the recurrence becomes polynomial instead of exponential.',

  coreConcept: {
    what: 'Storing intermediate results to avoid recalculating the same state.',
    why: 'Turns exponential O(2^N) into polynomial O(N²) or O(N).',
    when: 'Optimization, counting paths, string comparison, subset reachability.',
  },

  whenToUse: [
    'The problem asks for max/min/number of ways.',
    'You can write a recurrence relation on states.',
    'The recursive solution has overlapping subproblems.',
    'Choices between take/skip, match/mismatch, or split at a pivot.',
    'Filling order is clear (increasing index, increasing length, or by dependency).',
  ],

  recognitionClues: [
    '"Number of ways to..."',
    '"Maximum profit / minimum cost..."',
    '"Edit distance / LCS / partition".',
    'Take-it-or-leave-it choices.',
    'Interval / split-point structure.',
    'State depends on the last 1–2 indices.',
  ],

  importantProperties: [
    'Optimal Substructure: optimal solution built from optimal sub-solutions.',
    'Overlapping Subproblems: the same state is solved many times.',
    'State definition + transition = the entire problem.',
    'Top-down (memoization) vs bottom-up (tabulation) — same complexity.',
    'Space optimization: 2D → 1D via rolling arrays when dependencies allow.',
  ],

  triageTable: [
    { clue: 'Linear sequence, 1-2 previous states', pattern: '1D DP (Climbing Stairs, House Robber)' },
    { clue: 'Choice of items with capacity', pattern: '0/1 Knapsack' },
    { clue: 'Unlimited coin usage, exact target', pattern: 'Unbounded / Coin Change' },
    { clue: 'Count subsets summing to target', pattern: 'Subset Sum / Target Sum' },
    { clue: 'Compare two strings, min ops', pattern: 'LCS / Edit Distance / Word Break' },
    { clue: 'Palindromic subsequence', pattern: 'LPS / Interval DP' },
    { clue: 'Longest chain in array', pattern: 'LIS (binary search on tails)' },
    { clue: 'Grid with paths or costs', pattern: 'Grid DP (paths / min cost)' },
    { clue: 'Transaction limit on stock', pattern: 'Stock State Machine' },
    { clue: 'Cost depends on remaining interval', pattern: 'Interval DP (Burst Balloons / Matrix Chain)' },
    { clue: 'K-transaction cap', pattern: 'K-Transaction Stock DP' },
  ],

  comparison: [
    { aspect: '1D DP (Climbing Stairs)', when: 'Last 1-2 states', time: 'O(N)', space: 'O(1)' },
    { aspect: 'House Robber', when: 'Non-adjacent picks', time: 'O(N)', space: 'O(1)' },
    { aspect: '0/1 Knapsack', when: 'Capacity constraint', time: 'O(N×W)', space: 'O(W)' },
    { aspect: 'Subset Sum / Partition', when: 'Exact reachability', time: 'O(N×T)', space: 'O(T)' },
    { aspect: 'Coin Change', when: 'Unlimited coins min', time: 'O(A×C)', space: 'O(A)' },
    { aspect: 'Target Sum', when: 'Count signed assignments', time: 'O(N×P)', space: 'O(P)' },
    { aspect: 'LCS', when: 'Common subsequence', time: 'O(M×N)', space: 'O(M×N)' },
    { aspect: 'Edit Distance', when: 'Min string ops', time: 'O(M×N)', space: 'O(M×N)' },
    { aspect: 'Word Break', when: 'Segmentation', time: 'O(N²)', space: 'O(N)' },
    { aspect: 'LPS', when: 'Palindromic subsequence', time: 'O(N²)', space: 'O(N²)' },
    { aspect: 'LIS', when: 'Longest ordered chain', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Grid DP', when: 'Paths / min cost', time: 'O(R×C)', space: 'O(C)' },
    { aspect: 'Stock DP (2 trades)', when: 'Small K limit', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Interval DP (Burst Balloons)', when: 'Last-action interval', time: 'O(N³)', space: 'O(N²)' },
    { aspect: 'Matrix Chain', when: 'Parenthesization', time: 'O(N³)', space: 'O(N²)' },
    { aspect: 'K-Transaction Stocks', when: 'General K limit', time: 'O(N×K)', space: 'O(K)' },
  ],

  commonMistakes: [
    { title: 'Wrong base case', detail: 'Single wrong base propagates through entire DP table.' },
    { title: 'Wrong fill order', detail: 'Subproblems must be computed before parent states.' },
    { title: 'Attempting greedy on DP problems', detail: 'Overlapping subproblems → greedy often fails.' },
    { title: 'Upward capacity iteration in 0/1 knapsack', detail: 'Turns 0/1 into unbounded — same item reused.' },
    { title: 'Missing +1 in edit distance', detail: 'Replacement costs 1, not 0.' },
    { title: 'Wrong DP dimension order for stock', detail: 'Must iterate t reverse to avoid same-day buy+sell.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/', important: true },
    { level: 'Medium', title: 'House Robber', url: 'https://leetcode.com/problems/house-robber/', important: true },
    { level: 'Medium', title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/', important: true },
    { level: 'Medium', title: 'Longest Common Subsequence', url: 'https://leetcode.com/problems/longest-common-subsequence/', important: true },
    { level: 'Medium', title: 'Partition Equal Subset Sum', url: 'https://leetcode.com/problems/partition-equal-subset-sum/', important: true },
    { level: 'Medium', title: 'Target Sum', url: 'https://leetcode.com/problems/target-sum/', important: true },
    { level: 'Medium', title: 'Word Break', url: 'https://leetcode.com/problems/word-break/', important: true },
    { level: 'Medium', title: 'Longest Palindromic Subsequence', url: 'https://leetcode.com/problems/longest-palindromic-subsequence/', important: true },
    { level: 'Medium', title: 'Longest Increasing Subsequence', url: 'https://leetcode.com/problems/longest-increasing-subsequence/', important: true },
    { level: 'Medium', title: 'Unique Paths II', url: 'https://leetcode.com/problems/unique-paths-ii/', important: true },
    { level: 'Hard', title: 'Edit Distance', url: 'https://leetcode.com/problems/edit-distance/', important: true },
    { level: 'Hard', title: 'Burst Balloons', url: 'https://leetcode.com/problems/burst-balloons/', important: true },
    { level: 'Hard', title: 'Best Time to Buy and Sell Stock IV', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/', important: true },
    { level: 'Hard', title: 'Regular Expression Matching', url: 'https://leetcode.com/problems/regular-expression-matching/', important: true },
  ],
};