import { attachImplementations } from './attachImplementations';

// ============================================================
// JUMP GAME — The Leap of Faith
// ============================================================
export const jumpGame = {
  id: 'jump-game',
  patternId: 'greedy',
  title: 'Jump Game',
  subtitle: 'The Leap of Faith',
  type: 'jump-game',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: Jump Game reachability, maximum reach invariant',
    neetcode: 'Greedy: Jump Game, Jump Game II',
    leetcodeDiscuss: 'Greedy reachability: track furthest reachable index',
    designGurus: 'Greedy: reachability and coverage problems',
  },

  coreConcept: {
    what: 'Track the furthest index reachable as you iterate. If the current index ever exceeds that reach, the end is unreachable.',
    why: 'Every path that could reach index i must pass through some earlier index. The furthest reach after processing indices 0..i is the union of all jump ranges starting from reachable indices. If i > maxReach, no path can reach i or beyond.',
    when: 'Reachability problems, interval coverage, furthest boundary, minimum jumps to reach end.',
    properties: [
      'Single pass through the array.',
      'Greedy choice: always update maxReach with i + nums[i].',
      'If maxReach >= last index, success.',
      'If i > maxReach at any point, failure.',
      'Works because reachability is monotone: if you can reach i, you can reach every index up to i.',
    ],
  },

  intuition: {
    triggerWords: ['jump game', 'can you reach the end', 'minimum number of jumps', 'furthest reachable index', 'jump length'],
    inputShape: 'Array of non-negative integers representing maximum jump length at each index.',
    outputShape: 'Boolean reachability, or minimum jumps needed.',
    whyNaiveFails: 'DFS/backtracking explores every possible jump path, which is O(2^n). The greedy insight is that reachability is monotone: reaching further is always at least as good as reaching nearer.',
    invariant: 'After processing index i, maxReach is the furthest index reachable by some path that uses indices 0..i. Every index <= maxReach is reachable.',
    mentalModel: 'You are expanding a reachable interval from left to right. Each index inside the interval can extend the right endpoint. If you ever step outside the interval before extending it, you are stuck.',
  },

  patternRecognition: {
    clues: ['"Jump Game".', '"Can you reach the end?".', '"Minimum number of jumps".', '"Furthest index you can reach".'],
    inputs: ['Array of non-negative integers'],
    constraints: ['O(N) time', 'O(1) space'],
    thirtySecondProtocol: [
      'Is the array non-negative? Negative jumps would break the monotone reachability invariant.',
      'Do you need only reachability (Jump Game) or minimum jumps (Jump Game II)?',
      'Is there a guaranteed solution or must you return -1/false?',
    ],
  },

  sampleInputs: [
    { input: '[2,3,1,1,4]', output: 'true', shape: 'classic reachable', note: 'Jump 0→1→4 or 0→2→3→4.' },
    { input: '[3,2,1,0,4]', output: 'false', shape: 'stuck at zero', note: 'Max reach is 3, index 4 unreachable.' },
    { input: '[0]', output: 'true', shape: 'single element', note: 'Already at the end.' },
    { input: '[0,1]', output: 'false', shape: 'stuck immediately', note: 'Index 0 jump is 0, cannot reach 1.' },
    { input: '[2,0,0]', output: 'true', shape: 'jump over zeros', note: '0→2 directly, skipping index 1.' },
    { input: '[1,1,0,1]', output: 'false', shape: 'late zero blocks', note: 'Reach 2, index 2 jump 0, cannot reach 3.' },
    { input: '[5,0,0,0,0,0]', output: 'true', shape: 'first jump covers all', note: 'Index 0 alone reaches the end.' },
    { input: '[2,5,0,0]', output: 'true', shape: 'reachable with slack', note: 'MaxReach becomes 2, then index 1 extends it to 6 >= 3.' },
  ],

  inputShapes: [
    'Single element → always true',
    'First element 0 with length > 1 → always false',
    'All non-zero → always true',
    'Large first jump → early exit',
    'Zero blocking a gap → false if maxReach < gap index',
    'Decreasing jumps → reachability depends on cumulative max',
    'Zero at last index → true if reachable before it',
  ],

  subpatternDispatch: [
    { if: 'Need minimum number of jumps', use: 'jumpGameII with BFS-like level tracking.' },
    { if: 'Need whether any path exists', use: 'This subpattern.' },
    { if: 'Jump lengths are fixed (not max)', use: 'BFS or DP, greedy does not apply.' },
  ],

  steps: [
    { id: 0, title: 'Initialize Max Reach', explanation: 'Array: [2, 3, 1, 1, 4]. Start with maxReach = 0 and i = 0. At index 0, jump length is 2. Update maxReach = max(0, 0 + 2) = 2. WHY: From index 0, the furthest we can possibly reach is index 2.', invariant: 'maxReach is the furthest index reachable from any index processed so far.', state: { array: [2, 3, 1, 1, 4], currentIdx: 0, maxReach: 2, action: 'i=0, val=2. maxReach updated to 2.' } },
    { id: 1, title: 'Check Index 1', explanation: 'Move to i = 1. Jump length is 3. Check i <= maxReach: 1 <= 2, so index 1 is reachable. Update maxReach = max(2, 1 + 3) = 4. WHY: From index 1, we can jump up to 3 steps, reaching index 4 (the end).', invariant: 'Every index <= maxReach is reachable; index 1 is inside the reachable interval.', state: { array: [2, 3, 1, 1, 4], currentIdx: 1, maxReach: 4, action: 'i=1, val=3. maxReach updated to 4.' } },
    { id: 2, title: 'Early Exit', explanation: 'maxReach = 4, which is the last index. Since maxReach >= nums.length - 1, we can return true immediately without processing the rest. WHY: Greedy algorithms stop as soon as the global condition is satisfied.', invariant: 'maxReach >= n - 1 is the exact success condition.', state: { array: [2, 3, 1, 1, 4], currentIdx: 1, maxReach: 4, action: 'maxReach (4) >= last index (4). Return true.', found: true } },
  ],

  javaCode: `public class JumpGame {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= nums.length - 1) return true;
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'if (i > maxReach) return false;', note: 'If the current index is beyond the furthest reach, we are stuck.' },
    { line: 'maxReach = Math.max(maxReach, i + nums[i]);', note: 'Greedy choice: update max reach with the current jump power.' },
    { line: 'if (maxReach >= nums.length - 1)', note: 'We can reach the end, so we can stop early.' },
  ],

  jsCode: `function canJump(nums) {
  let maxReach = 0;

  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) {
      return false;
    }

    maxReach = Math.max(maxReach, i + nums[i]);

    if (maxReach >= nums.length - 1) {
      return true;
    }
  }

  return true;
}`,

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Single pass through the array with constant extra space.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'DFS/backtracking exploring every possible jump from every index.' },
  commonMistakes: [
    { title: 'Forgetting the `i > maxReach` check', detail: 'If the array is [0, 1], you will never reach index 1. You must check if you are stuck.' },
    { title: 'Not updating maxReach before the early exit', detail: 'If you check early exit before updating maxReach, you may return true prematurely.' },
  ],
  edgeCases: ['Single element: always true.', 'First element 0 with length > 1: false.', 'All non-zero: always true.', 'Zero at last index: true if reachable.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Jump Game', url: 'https://leetcode.com/problems/jump-game/' },
    { level: 'Medium', title: 'Jump Game II', url: 'https://leetcode.com/problems/jump-game-ii/' },
    { level: 'Medium', title: 'Jump Game VII', url: 'https://leetcode.com/problems/jump-game-vii/' },
  ],
  quickRevision: ['Track maxReach.', 'If i > maxReach, return false.', 'Update maxReach.', 'If maxReach >= end, return true.'],
};

// ============================================================
// JUMP GAME II — Minimum Jumps to Reach End
// ============================================================
export const jumpGameII = {
  id: 'jump-game-ii',
  patternId: 'greedy',
  title: 'Jump Game II',
  subtitle: 'Minimum Jumps (Greedy BFS)',
  type: 'jump-game-ii',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: minimum jumps to reach end',
    neetcode: 'Greedy: Jump Game II',
    leetcodeDiscuss: 'Greedy BFS level expansion: jump when you exhaust current range',
    designGurus: 'Greedy: minimum jumps / interval covering',
  },

  coreConcept: {
    what: 'Find the minimum number of jumps to reach the last index. Use greedy BFS-level expansion: you only "jump" when you have exhausted all indices reachable with the current number of jumps.',
    why: 'A greedy BFS expands the reachable interval layer by layer. Every index within the current interval is reachable with the same number of jumps. When the scan passes the current interval\'s right boundary, a jump is mandatory. The furthest index reachable from the new layer becomes the next boundary.',
    when: 'Minimum jumps, minimum intervals to cover a range, BFS on implicit interval graph.',
    properties: [
      'Track currentEnd (end of current jump layer) and furthest (end of next layer).',
      'Increment jumps when i reaches currentEnd.',
      'Works because every index in the current layer is reachable with the same jump count.',
      'Greedy: always choose the jump that extends the reachable range the most.',
    ],
  },

  intuition: {
    triggerWords: ['minimum jumps', 'minimum number of jumps', 'jump game II', 'cover the range with fewest jumps', 'BFS levels'],
    inputShape: 'Array of non-negative integers.',
    outputShape: 'Minimum number of jumps to reach the last index.',
    whyNaiveFails: 'DP is O(n²). Greedy BFS is O(n) because you do not explore every jump from every index; you only jump when the current layer is exhausted.',
    invariant: 'All indices up to currentEnd are reachable with `jumps` jumps. furthest is the furthest index reachable with `jumps + 1` jumps.',
    mentalModel: 'BFS layers: layer 0 = {0}, layer 1 = all indices reachable from 0, layer 2 = all indices reachable from layer 1, etc. The answer is the layer of the last index.',
  },

  patternRecognition: {
    clues: ['"Minimum number of jumps".', '"Jump Game II".', '"Minimum jumps to reach the end".', '"Cover the range with fewest steps".'],
    inputs: ['Array of non-negative integers'],
    constraints: ['O(N) time', 'O(1) space'],
    thirtySecondProtocol: [
      'Is the array guaranteed to be reachable? Most versions guarantee it.',
      'Do you need minimum jumps (this pattern) or just reachability (Jump Game)?',
      'Is there a BFS interpretation? Yes: layers correspond to jumps.',
    ],
  },

  sampleInputs: [
    { input: '[2,3,1,1,4]', output: '2', shape: 'classic', note: 'Jump 0→1→4 (2 jumps).' },
    { input: '[2,3,0,1,4]', output: '2', shape: 'with zero', note: '0→1→4 still works.' },
    { input: '[1,2,3]', output: '2', shape: 'simple chain', note: '0→1→2.' },
    { input: '[1]', output: '0', shape: 'single element', note: 'Already at end.' },
    { input: '[2,1,1,1]', output: '3', shape: 'one step at a time', note: '0→1→2→3.' },
    { input: '[3,1,1,1,1]', output: '2', shape: 'long first jump', note: '0→1→4 or 0→2→4.' },
    { input: '[1,1,1,1]', output: '3', shape: 'all ones', note: 'Must jump every step.' },
    { input: '[5,1,1,1,1,1,1]', output: '1', shape: 'one giant jump', note: '0→6 directly.' },
  ],

  inputShapes: [
    'Single element → 0 jumps',
    'All ones → n-1 jumps',
    'First jump huge → 1 jump',
    'Zeros in middle → jump over them',
    'Decreasing jumps → depends on layer expansion',
    'Reachable guaranteed or not? Check if return -1 is possible.',
  ],

  subpatternDispatch: [
    { if: 'Need reachability only', use: 'jumpGame.' },
    { if: 'Need minimum jumps', use: 'This subpattern.' },
    { if: 'Jump lengths are fixed (not max)', use: 'BFS with explicit queue.' },
  ],

  steps: [
    { id: 0, title: 'Initialize Layers', explanation: 'nums = [2,3,1,1,4]. jumps = 0, currentEnd = 0, furthest = 0. We scan i from 0 to n-1. At i=0, furthest = max(0, 0+2) = 2. i === currentEnd (0), so we must jump: jumps=1, currentEnd=2.', invariant: 'currentEnd is the furthest index reachable with `jumps` jumps. furthest is the furthest reachable with `jumps+1` jumps.', state: { array: [2,3,1,1,4], currentIdx: 0, jumps: 1, currentEnd: 2, furthest: 2, action: 'i=0: jump. jumps=1, currentEnd=2.' } },
    { id: 1, title: 'Scan Within Layer 1', explanation: 'i=1: furthest = max(2, 1+3) = 4. i=2: furthest = max(4, 2+1) = 4. i=2 === currentEnd (2), so jump: jumps=2, currentEnd=4.', invariant: 'All indices in layer 1 (0..2) have been scanned. Layer 2 starts.', state: { array: [2,3,1,1,4], currentIdx: 2, jumps: 2, currentEnd: 4, furthest: 4, action: 'i=2: jump. jumps=2, currentEnd=4.' } },
    { id: 2, title: 'Reach End', explanation: 'currentEnd = 4 >= n-1 = 4. We can return jumps = 2 without scanning further. WHY: The current layer already covers the last index.', invariant: 'currentEnd >= n - 1 means the end is reachable within `jumps` jumps.', state: { array: [2,3,1,1,4], currentIdx: 2, jumps: 2, currentEnd: 4, furthest: 4, action: 'Reach end. Return 2.', found: true } },
  ],

  javaCode: `public class JumpGameII {
    public int jump(int[] nums) {
        int jumps = 0;
        int currentEnd = 0;
        int furthest = 0;

        for (int i = 0; i < nums.length - 1; i++) {
            furthest = Math.max(furthest, i + nums[i]);

            if (i == currentEnd) {
                jumps++;
                currentEnd = furthest;

                if (currentEnd >= nums.length - 1) {
                    break;
                }
            }
        }

        return jumps;
    }
}`,

  javaExplanation: [
    { line: 'if (i == currentEnd)', note: 'We have exhausted the current jump layer, so a jump is mandatory.' },
    { line: 'currentEnd = furthest;', note: 'The new layer extends to the furthest index reachable so far.' },
    { line: 'if (currentEnd >= nums.length - 1) break;', note: 'The end is within the current layer, no more jumps needed.' },
  ],

  jsCode: `function jump(nums) {
  let jumps = 0;
  let currentEnd = 0;
  let furthest = 0;

  for (let i = 0; i < nums.length - 1; i++) {
    furthest = Math.max(furthest, i + nums[i]);

    if (i === currentEnd) {
      jumps++;
      currentEnd = furthest;

      if (currentEnd >= nums.length - 1) {
        break;
      }
    }
  }

  return jumps;
}`,

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Single pass with constant extra variables.' },
  bruteForce: { time: 'O(N²)', space: 'O(N)', note: 'DP: dp[i] = min jumps to reach i. dp[j] = min(dp[j], dp[i]+1) for all reachable j.' },
  commonMistakes: [
    { title: 'Jumping at every index', detail: 'You must only jump when i reaches currentEnd. Jumping earlier gives a suboptimal count.' },
    { title: 'Not updating furthest for every index', detail: 'Even within a layer, every index can extend the next layer\'s reach.' },
  ],
  edgeCases: ['Single element: return 0.', 'All ones: n-1 jumps.', 'Huge first jump: 1 jump.', 'Zero at start: unreachable (guaranteed reachable in most versions).'],
  interviewQuestions: [
    { level: 'Medium', title: 'Jump Game II', url: 'https://leetcode.com/problems/jump-game-ii/' },
    { level: 'Medium', title: 'Jump Game', url: 'https://leetcode.com/problems/jump-game/' },
    { level: 'Medium', title: 'Minimum Number of Taps to Open to Water a Garden', url: 'https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/' },
  ],
  quickRevision: ['Track currentEnd and furthest.', 'Jump when i == currentEnd.', 'Return jumps when currentEnd >= n-1.'],
};

// ============================================================
// MERGE INTERVALS — The Scheduling
// ============================================================
export const mergeIntervals = {
  id: 'merge-intervals',
  patternId: 'greedy',
  title: 'Merge Intervals',
  subtitle: 'The Scheduling',
  type: 'merge-intervals',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: merge overlapping intervals',
    neetcode: 'Intervals: Merge Intervals, Insert Interval, Non-overlapping Intervals',
    leetcodeDiscuss: 'Sort by start, sweep and merge',
    designGurus: 'Intervals: merge intervals',
  },

  coreConcept: {
    what: 'Sort the intervals by start time, then merge any overlapping intervals by extending the current end to the maximum of the two ends.',
    why: 'After sorting by start time, an overlap occurs exactly when the next interval\'s start is <= the current merged interval\'s end. Because starts are sorted, no later interval can start before the current interval, so a single pass is sufficient.',
    when: 'Consolidating overlapping ranges, scheduling meetings, inserting intervals, merging calendars.',
    properties: [
      'Sort by start time.',
      'If next.start <= current.end, they overlap.',
      'Merge by taking max(current.end, next.end).',
      'The result is a list of disjoint intervals sorted by start.',
    ],
  },

  intuition: {
    triggerWords: ['merge intervals', 'overlapping intervals', 'insert interval', 'meeting rooms', 'merge calendars'],
    inputShape: 'Array of intervals [[start, end], ...].',
    outputShape: 'Array of merged disjoint intervals.',
    whyNaiveFails: 'Comparing every pair is O(n²). Sorting by start reduces the problem to a single linear sweep because overlap is determined locally by the previous merged interval.',
    invariant: 'After processing the first k intervals (sorted by start), the result contains exactly the merged intervals of those k intervals, sorted by start, with no overlap.',
    mentalModel: 'Sort by start. Maintain a current merged interval. If the next interval starts before or at the current end, extend the end. Otherwise, finalize the current interval and start a new one.',
  },

  patternRecognition: {
    clues: ['"Merge intervals".', '"Insert interval".', '"Meeting rooms".', '"Overlapping ranges".'],
    inputs: ['Array of [start, end] intervals'],
    constraints: ['O(N log N) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Are intervals given sorted? If not, sort by start.',
      'Is the problem about merging, inserting, or counting overlaps? The sweep is similar but the output differs.',
      'Do you need the merged intervals or just the count?',
    ],
  },

  sampleInputs: [
    { input: '[[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', shape: 'classic', note: '[1,3] and [2,6] overlap.' },
    { input: '[[1,4],[4,5]]', output: '[[1,5]]', shape: 'touching endpoints', note: '4 <= 4, so they merge.' },
    { input: '[[1,2],[3,4],[5,6]]', output: '[[1,2],[3,4],[5,6]]', shape: 'no overlaps', note: 'Each interval stays separate.' },
    { input: '[]', output: '[]', shape: 'empty input', note: 'Return empty.' },
    { input: '[[1,10]]', output: '[[1,10]]', shape: 'single interval', note: 'No merging needed.' },
    { input: '[[1,4],[0,4]]', output: '[[0,4]]', shape: 'unsorted input', note: 'Sort by start first.' },
    { input: '[[1,5],[2,3],[4,6]]', output: '[[1,6]]', shape: 'contained interval', note: '[2,3] is inside [1,5], merge all to [1,6].' },
    { input: '[[1,3],[2,6],[8,10],[9,12]]', output: '[[1,6],[8,12]]', shape: 'two merge groups', note: 'Two separate merges.' },
  ],

  inputShapes: [
    'Empty input → return empty',
    'Single interval → return as is',
    'All disjoint → return same list',
    'All overlapping → merge into one',
    'Touching endpoints → merge (start <= end)',
    'Unsorted input → sort by start first',
    'Contained interval → extend only if end is larger',
    'Nested merges → max end wins',
  ],

  subpatternDispatch: [
    { if: 'Need to insert a new interval and merge', use: 'Insert Interval pattern (three-phase sweep).' },
    { if: 'Need minimum removals to make intervals non-overlapping', use: 'Activity Selection (sort by end).' },
    { if: 'Need to merge only overlapping, not touching', use: 'strict < instead of <=.' },
  ],

  steps: [
    { id: 0, title: 'Sort by Start Time', explanation: 'Intervals: [[1,3], [2,6], [8,10], [15,18]]. Already sorted by start. Start with merged = [[1,3]].', invariant: 'The first interval becomes the current merged interval.', state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 0, merged: [[1,3]], action: 'Sort complete. Start with [1,3].' } },
    { id: 1, title: 'Compare [2,6]', explanation: 'Next interval [2,6]. Its start 2 <= last merged end 3. Overlap. Merge by extending end to max(3,6) = 6. Merged = [[1,6]].', invariant: 'Overlap condition: next.start <= current.end.', state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 1, merged: [[1,6]], action: 'Overlap. Merge to [1,6].' } },
    { id: 2, title: 'Compare [8,10]', explanation: 'Next interval [8,10]. Start 8 > last merged end 6. No overlap. Add [8,10] as a new merged interval.', invariant: 'If next.start > current.end, a new disjoint interval begins.', state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 2, merged: [[1,6], [8,10]], action: 'No overlap. Add [8,10].' } },
    { id: 3, title: 'Compare [15,18]', explanation: 'Next interval [15,18]. Start 15 > last merged end 10. No overlap. Add [15,18].', invariant: 'The merged list remains sorted and disjoint.', state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 3, merged: [[1,6], [8,10], [15,18]], action: 'No overlap. Add [15,18].' } },
    { id: 4, title: 'Final Result', explanation: 'All intervals processed. Final merged list: [[1,6], [8,10], [15,18]].', invariant: 'Result contains exactly the merged intervals, sorted by start, with no overlap.', state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 3, merged: [[1,6], [8,10], [15,18]], action: 'Done.', found: true } },
  ],

  javaCode: `import java.util.*;

public class MergeIntervals {
    public int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> result = new ArrayList<>();
        int[] current = intervals[0];
        result.add(current);

        for (int i = 1; i < intervals.length; i++) {
            int[] next = intervals[i];
            if (next[0] <= current[1]) {
                current[1] = Math.max(current[1], next[1]);
            } else {
                current = next;
                result.add(current);
            }
        }

        return result.toArray(new int[result.size()][]);
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));', note: 'Sort by start time so overlaps are adjacent.' },
    { line: 'if (next[0] <= current[1])', note: 'Overlap condition: next start is within the current interval.' },
    { line: 'current[1] = Math.max(current[1], next[1]);', note: 'Extend the current end to the maximum of both ends.' },
  ],

  jsCode: `function merge(intervals) {
  if (intervals.length <= 1) return intervals;

  intervals.sort((a, b) => a[0] - b[0]);

  const result = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const current = result[result.length - 1];
    const next = intervals[i];

    if (next[0] <= current[1]) {
      current[1] = Math.max(current[1], next[1]);
    } else {
      result.push(next);
    }
  }

  return result;
}`,

  complexity: { time: 'O(N log N)', space: 'O(N)', aux: 'O(N)', explanation: 'Sorting dominates. The sweep is O(N). Space is O(N) for the result.' },
  bruteForce: { time: 'O(N²)', space: 'O(N)', note: 'Repeatedly compare every pair and merge until no more merges.' },
  commonMistakes: [
    { title: 'Forgetting to sort', detail: 'Without sorting by start, a single pass cannot guarantee local overlap detection.' },
    { title: 'Using strict < instead of <=', detail: 'Touching intervals like [1,3] and [3,5] should merge because they share endpoint 3.' },
  ],
  edgeCases: ['Empty input: return empty.', 'Single interval: return as is.', 'All disjoint: return unchanged.', 'All overlapping: merge into one.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
    { level: 'Medium', title: 'Insert Interval', url: 'https://leetcode.com/problems/insert-interval/' },
    { level: 'Easy', title: 'Meeting Rooms', url: 'https://leetcode.com/problems/meeting-rooms/' },
    { level: 'Medium', title: 'Meeting Rooms II', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
  ],
  quickRevision: ['Sort by start.', 'If next.start <= current.end, extend end.', 'Else push new interval.'],
};

// ============================================================
// GAS STATION — The Circuit
// ============================================================
export const gasStation = {
  id: 'gas-station',
  patternId: 'greedy',
  title: 'Gas Station',
  subtitle: 'The Circuit',
  type: 'gas-station',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: gas station circuit starting point',
    neetcode: 'Greedy: Gas Station',
    leetcodeDiscuss: 'Total surplus >= 0 guarantees a start; reset start when tank goes negative',
    designGurus: 'Greedy: circuit feasibility',
  },

  coreConcept: {
    what: 'Find the starting station index from which you can complete a full circular circuit without the tank going negative. If total gas < total cost, return -1.',
    why: 'If total gas >= total cost, at least one starting point exists. If the tank goes negative at station i when starting from the current start, then no station between start and i can be a valid start either, because every one of them would hit the same deficit. So start can jump to i + 1.',
    when: 'Circular circuit problems, starting index problems with surplus/deficit, finding a valid rotation.',
    properties: [
      'Total gas < total cost → -1.',
      'Tank negative at i → start = i + 1, reset tank.',
      'One pass O(N), O(1) space.',
      'The correct start is the first station after the last deficit.',
    ],
  },

  intuition: {
    triggerWords: ['gas station', 'circuit', 'starting point', 'complete the circle', 'fuel and cost'],
    inputShape: 'Two arrays: gas[] and cost[], same length.',
    outputShape: 'Starting index, or -1 if impossible.',
    whyNaiveFails: 'Simulating from every station is O(n²). The greedy insight is that a deficit at station i eliminates all starts from the current start through i, because all of them would accumulate the same or worse deficit before reaching i.',
    invariant: 'After processing stations 0..i, if tank >= 0, start is a valid candidate. If tank < 0, no station from the previous start through i can be valid, so start jumps to i+1 and tank resets to 0.',
    mentalModel: 'You are looking for the first station after the last time the cumulative surplus went negative. Total surplus >= 0 guarantees that this station works.',
  },

  patternRecognition: {
    clues: ['"Gas Station".', '"Circuit".', '"Find the starting point".', '"Complete the circle".'],
    inputs: ['Two arrays: gas[], cost[]'],
    constraints: ['O(N) time', 'O(1) space'],
    thirtySecondProtocol: [
      'Is total gas >= total cost? If not, return -1 immediately.',
      'Do you need the starting index or just feasibility?',
      'Is the circuit guaranteed to be possible if total surplus >= 0? Yes, by the problem statement.',
    ],
  },

  sampleInputs: [
    { input: 'gas=[1,2,3,4,5], cost=[3,4,5,1,2]', output: '3', shape: 'classic', note: 'Start at 3, tank stays positive.' },
    { input: 'gas=[2,3,4], cost=[3,4,3]', output: '-1', shape: 'total negative', note: 'Total gas 9 < total cost 10.' },
    { input: 'gas=[5,1,2,3,4], cost=[4,4,1,5,1]', output: '4', shape: 'start near end', note: 'Station 4 is the valid start.' },
    { input: 'gas=[3,1,1], cost=[1,2,2]', output: '0', shape: 'start at 0', note: 'Tank stays positive from 0.' },
    { input: 'gas=[1,1,1], cost=[1,1,1]', output: '0', shape: 'all equal', note: 'Any start works; 0 is valid.' },
    { input: 'gas=[4,5,1,2,3], cost=[1,2,3,4,5]', output: '0', shape: 'start 0 works', note: '0 has surplus 3.' },
    { input: 'gas=[1,2,3,4,5], cost=[5,4,3,2,1]', output: '-1', shape: 'total zero but no valid start', note: 'Total 15 = 15, but no single start works.' },
    { input: 'gas=[2,0,0], cost=[0,1,1]', output: '0', shape: 'zeros in middle', note: 'Start 0, tank 2, then 1, then 0.' },
  ],

  inputShapes: [
    'Total gas < total cost → -1',
    'Total gas >= total cost → guaranteed solution',
    'All equal → 0 is valid',
    'Start at 0 works → return 0',
    'Last station is the only valid start',
    'Tank goes negative once → start jumps',
    'Multiple deficits → start jumps multiple times',
  ],

  subpatternDispatch: [
    { if: 'Need only feasibility (can complete?)', use: 'Check total gas >= total cost.' },
    { if: 'Need the starting index', use: 'This subpattern.' },
    { if: 'Need minimum refueling stops', use: 'Different greedy (max-heap of gas).' },
  ],

  steps: [
    { id: 0, title: 'Initial Check', explanation: 'Gas: [1,2,3,4,5], Cost: [3,4,5,1,2]. Total gas = 15, total cost = 15. Total >= 0, so a solution exists. start = 0, tank = 0.', invariant: 'If total gas < total cost, return -1. Otherwise a solution is guaranteed.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 0, tank: 0, total: 0, action: 'Total is possible. Start = 0.' } },
    { id: 1, title: 'Station 0 Fails', explanation: 'Station 0: gas=1, cost=3. tank = 0 + 1 - 3 = -2. Tank negative. No station from start (0) to i (0) can be valid. start = 1, tank = 0.', invariant: 'A negative tank at i eliminates all starts from the previous start through i.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 1, tank: 0, total: -2, action: 'Tank < 0. Start = 1.' } },
    { id: 2, title: 'Station 1 Fails', explanation: 'Station 1: gas=2, cost=4. tank = 0 + 2 - 4 = -2. Tank negative. start = 2, tank = 0.', invariant: 'Same logic: start jumps past the failing station.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 2, tank: 0, total: -4, action: 'Tank < 0. Start = 2.' } },
    { id: 3, title: 'Station 2 Fails', explanation: 'Station 2: gas=3, cost=5. tank = 0 + 3 - 5 = -2. Tank negative. start = 3, tank = 0.', invariant: 'Start continues jumping until a station does not go negative.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 0, total: -6, action: 'Tank < 0. Start = 3.' } },
    { id: 4, title: 'Station 3 Succeeds', explanation: 'Station 3: gas=4, cost=1. tank = 0 + 4 - 1 = 3. Tank positive. start remains 3.', invariant: 'Once tank >= 0, the current start is a valid candidate for the remaining stations.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 3, total: -3, action: 'Tank = 3. Continue from 3.' } },
    { id: 5, title: 'Station 4 Succeeds', explanation: 'Station 4: gas=5, cost=2. tank = 3 + 5 - 2 = 6. Tank positive. Circuit complete.', invariant: 'Tank stays non-negative through all stations from start.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 6, total: 0, action: 'Tank = 6. Circuit complete.' } },
    { id: 6, title: 'Return Start', explanation: 'total = 0 >= 0, so a solution exists. start = 3 is the valid starting station.', invariant: 'Total surplus >= 0 guarantees that the final start index works.', state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 6, total: 0, action: 'Return start index: 3.', found: true } },
  ],

  javaCode: `public class GasStation {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int totalGas = 0;
        int currentTank = 0;
        int startIndex = 0;

        for (int i = 0; i < gas.length; i++) {
            int gain = gas[i] - cost[i];
            totalGas += gain;
            currentTank += gain;

            if (currentTank < 0) {
                startIndex = i + 1;
                currentTank = 0;
            }
        }

        return totalGas >= 0 ? startIndex : -1;
    }
}`,

  javaExplanation: [
    { line: 'totalGas += gain;', note: 'Track overall surplus to determine feasibility.' },
    { line: 'currentTank += gain;', note: 'Track gas from the current start candidate.' },
    { line: 'if (currentTank < 0)', note: 'A deficit eliminates all starts from the previous start through i.' },
    { line: 'return totalGas >= 0 ? startIndex : -1;', note: 'If total surplus is negative, no start can work.' },
  ],

  jsCode: `function canCompleteCircuit(gas, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;

  for (let i = 0; i < gas.length; i++) {
    const gain = gas[i] - cost[i];
    total += gain;
    tank += gain;

    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }

  return total >= 0 ? start : -1;
}`,

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Single pass with constant extra variables.' },
  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'Simulate the circuit from every starting station.' },
  commonMistakes: [
    { title: 'Forgetting the total check', detail: 'You must verify totalGas >= 0, otherwise no start can work.' },
    { title: 'Not resetting tank to 0', detail: 'When tank goes negative, reset it to 0 for the new start candidate.' },
  ],
  edgeCases: ['Total gas < total cost: return -1.', 'Total gas == total cost: may have a solution.', 'All equal: 0 is valid.', 'Single station: return 0 if gas >= cost, else -1.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Gas Station', url: 'https://leetcode.com/problems/gas-station/' },
    { level: 'Medium', title: 'Minimum Number of Refueling Stops', url: 'https://leetcode.com/problems/minimum-number-of-refueling-stops/' },
  ],
  quickRevision: ['Track total and tank.', 'Tank < 0 → start = i+1, tank = 0.', 'Return start if total >= 0, else -1.'],
};

// ============================================================
// ACTIVITY SELECTION — Greedy Interval Scheduling
// ============================================================
export const activitySelection = {
  id: 'activity-selection',
  patternId: 'greedy',
  title: 'Activity Selection',
  subtitle: 'Maximum Non-Overlapping Activities',
  type: 'activity-selection',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: activity selection / N meetings in one room',
    neetcode: 'Intervals: Non-overlapping Intervals, Minimum Number of Arrows to Burst Balloons',
    leetcodeDiscuss: 'Sort by end time, greedily pick non-overlapping',
    designGurus: 'Greedy: interval scheduling',
  },

  coreConcept: {
    what: 'Given activities with start and end times, select the maximum number of non-overlapping activities.',
    why: 'Choosing the earliest-finishing activity leaves the maximum possible room for future activities. Any optimal solution that does not include the earliest-finishing activity can be modified to include it without reducing the count, because it ends no later than whatever was chosen instead.',
    when: 'Maximum non-overlapping intervals, meeting room allocation, job scheduling with no overlap.',
    properties: [
      'Sort by end time ascending.',
      'Greedily select if start >= lastEnd.',
      'Update lastEnd to the selected end.',
      'Greedy choice property: earliest finish always dominates.',
      'The first activity after sorting is always selected.',
    ],
  },

  intuition: {
    triggerWords: ['maximum non-overlapping intervals', 'select as many activities as possible', 'no two overlap', 'maximum meetings', 'interval scheduling'],
    inputShape: 'Array of [start, end] pairs.',
    outputShape: 'Maximum count or list of selected activities.',
    whyNaiveFails: 'DP over intervals is O(n²) or O(n log n) with more complex transitions. The greedy earliest-finish choice is provably optimal and O(n log n) for sorting alone.',
    invariant: 'After processing the first k activities (sorted by end), selected contains an optimal solution for those k activities, and lastEnd is the end of the last selected activity.',
    mentalModel: 'Sort by finish time. Always pick the next activity that starts at or after the last selected finish. This leaves the widest possible window for future picks.',
  },

  patternRecognition: {
    clues: ['"Maximum number of non-overlapping intervals".', '"Select as many activities as possible".', '"No two selected activities can overlap".'],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time (sort)', 'O(1) space'],
    thirtySecondProtocol: [
      'Is the goal maximum count? Sort by end time.',
      'Is the goal minimum removals? Same as maximum count: n - maxCount.',
      'Do you need the actual selected activities or just the count?',
    ],
  },

  sampleInputs: [
    { input: '[(1,2),(3,4),(0,6),(5,7),(8,9),(5,9)]', output: '4: [(1,2),(3,4),(5,7),(8,9)]', shape: 'classic', note: 'Sort by end: (1,2),(3,4),(0,6),(5,7),(5,9),(8,9).' },
    { input: '[(1,3),(2,4),(3,5)]', output: '2: [(1,3),(3,5)]', shape: 'touching allowed', note: 'Start 3 >= end 3, so (3,5) can follow (1,3).' },
    { input: '[(1,10),(2,3),(4,5),(6,7)]', output: '3: [(2,3),(4,5),(6,7)]', shape: 'skip long interval', note: '(1,10) ends late, skipped.' },
    { input: '[]', output: '0', shape: 'empty', note: 'No activities.' },
    { input: '[(1,2)]', output: '1: [(1,2)]', shape: 'single', note: 'Always select the only activity.' },
    { input: '[(1,2),(2,3),(3,4),(4,5)]', output: '4', shape: 'chain', note: 'Every activity starts when the previous ends.' },
    { input: '[(5,6),(1,2),(3,4)]', output: '3: [(1,2),(3,4),(5,6)]', shape: 'unsorted', note: 'Sort by end first.' },
    { input: '[(1,4),(2,3),(3,5)]', output: '2: [(2,3),(3,5)]', shape: 'nested intervals', note: '(2,3) ends earliest, then (3,5).' },
  ],

  inputShapes: [
    'Empty → 0',
    'Single → 1',
    'All disjoint → all selected',
    'All overlapping → 1 selected (earliest finish)',
    'Touching endpoints → allowed (start >= end)',
    'Nested intervals → earliest finish wins',
    'Unsorted input → sort by end first',
    'Long interval spanning many → skipped',
  ],

  subpatternDispatch: [
    { if: 'Need minimum removals to make non-overlapping', use: 'n - maxCount, same greedy.' },
    { if: 'Need maximum count with a fixed number of rooms', use: 'Heap-based sweep, not simple greedy.' },
    { if: 'Need interval merging', use: 'mergeIntervals (sort by start).' },
  ],

  steps: [
    { id: 0, title: 'Sort by End Time', explanation: 'Activities: [(1,2),(3,4),(0,6),(5,7),(8,9),(5,9)]. Sorted by end: [(1,2),(3,4),(0,6),(5,7),(5,9),(8,9)]. WHY: Earliest-finishing activity leaves maximum room for future picks.', invariant: 'Activities are ordered by end time ascending.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: -1, lastEnd: -1, selected: [], action: 'Sorted by end time.' } },
    { id: 1, title: 'Select (1,2)', explanation: 'First activity (1,2). lastEnd = -∞, so 1 >= -∞. Select it. lastEnd = 2.', invariant: 'The first activity is always selected because lastEnd is -∞.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 0, lastEnd: 2, selected: [[1,2]], action: 'Select (1,2). lastEnd = 2.' } },
    { id: 2, title: 'Select (3,4)', explanation: 'Activity (3,4): start 3 >= lastEnd 2. Select. lastEnd = 4.', invariant: 'Non-overlap condition: start >= lastEnd.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 1, lastEnd: 4, selected: [[1,2],[3,4]], action: 'Select (3,4). lastEnd = 4.' } },
    { id: 3, title: 'Skip (0,6)', explanation: 'Activity (0,6): start 0 < lastEnd 4. Conflict. Skip. WHY: It starts before the last selected activity ends.', invariant: 'Activities with start < lastEnd overlap with the last selected.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 2, lastEnd: 4, selected: [[1,2],[3,4]], action: 'Skip (0,6): start 0 < lastEnd 4.' } },
    { id: 4, title: 'Select (5,7)', explanation: 'Activity (5,7): start 5 >= lastEnd 4. Select. lastEnd = 7.', invariant: 'Greedy continues with the earliest-finishing non-conflicting activity.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 3, lastEnd: 7, selected: [[1,2],[3,4],[5,7]], action: 'Select (5,7). lastEnd = 7.' } },
    { id: 5, title: 'Skip (5,9)', explanation: 'Activity (5,9): start 5 < lastEnd 7. Conflict. Skip.', invariant: 'Overlapping activity is skipped regardless of its end time.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 4, lastEnd: 7, selected: [[1,2],[3,4],[5,7]], action: 'Skip (5,9): start 5 < lastEnd 7.' } },
    { id: 6, title: 'Select (8,9)', explanation: 'Activity (8,9): start 8 >= lastEnd 7. Select. lastEnd = 9. Done. Selected: [(1,2),(3,4),(5,7),(8,9)].', invariant: 'Maximum count achieved: 4.', state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 5, lastEnd: 9, selected: [[1,2],[3,4],[5,7],[8,9]], action: 'Select (8,9). Done.', found: true } },
  ],

  javaCode: `import java.util.*;

public class ActivitySelection {
    public List<int[]> select(int[][] activities) {
        Arrays.sort(activities, (a, b) -> Integer.compare(a[1], b[1]));

        List<int[]> selected = new ArrayList<>();
        int lastEnd = Integer.MIN_VALUE;

        for (int[] act : activities) {
            if (act[0] >= lastEnd) {
                selected.add(act);
                lastEnd = act[1];
            }
        }

        return selected;
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(activities, (a, b) -> Integer.compare(a[1], b[1]));', note: 'Sort by end time, the key greedy step.' },
    { line: 'if (act[0] >= lastEnd)', note: 'Select if the start is at or after the last selected end.' },
    { line: 'lastEnd = act[1];', note: 'Update the boundary to the new selected activity\'s end.' },
  ],

  jsCode: `function activitySelection(activities) {
  activities.sort((a, b) => a[1] - b[1]);

  const selected = [];
  let lastEnd = -Infinity;

  for (const [start, end] of activities) {
    if (start >= lastEnd) {
      selected.push([start, end]);
      lastEnd = end;
    }
  }

  return selected;
}`,

  complexity: { time: 'O(N log N)', space: 'O(1)', aux: 'O(1)', explanation: 'Sorting dominates. Selection is one linear scan.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try all subsets and check non-overlap.' },
  commonMistakes: [
    { title: 'Sorting by start instead of end', detail: 'Sorting by start does not guarantee maximum count. You must sort by end time.' },
    { title: 'Using strict > instead of >=', detail: 'Touching intervals (start == lastEnd) are allowed. Use >= not >.' },
  ],
  edgeCases: ['Empty: 0.', 'Single: 1.', 'All disjoint: all selected.', 'All overlapping: 1 selected.', 'Touching: allowed.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Non-overlapping Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
    { level: 'Medium', title: 'Minimum Number of Arrows to Burst Balloons', url: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/' },
    { level: 'Medium', title: 'Maximum Number of Events That Can Be Attended', url: 'https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/' },
  ],
  quickRevision: ['Sort by end.', 'Pick if start >= lastEnd.', 'Update lastEnd.'],
};

// ============================================================
// JOB SEQUENCING WITH DEADLINES — Profit Maximization
// ============================================================
export const jobSequencing = {
  id: 'job-sequencing',
  patternId: 'greedy',
  title: 'Job Sequencing with Deadlines',
  subtitle: 'Maximize Profit within Deadlines',
  type: 'job-sequencing',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: job sequencing with deadlines',
    neetcode: 'Greedy: scheduling with deadlines and profits',
    leetcodeDiscuss: 'Sort by profit desc, assign to latest free slot <= deadline',
    designGurus: 'Greedy: job scheduling',
  },

  coreConcept: {
    what: 'Each job takes one unit of time and has a deadline and profit. Schedule at most one job per slot to maximize total profit.',
    why: 'Always consider jobs in descending profit order. For each job, place it in the latest free slot at or before its deadline. This preserves earlier slots for jobs with tighter deadlines that might arrive later.',
    when: 'Task scheduling with deadlines and rewards, maximizing value within time constraints.',
    properties: [
      'Sort by profit descending.',
      'Assign to the latest free slot <= deadline.',
      'Use a disjoint set for O(log N) slot lookup instead of O(N) scan.',
      'The naive slot scan is O(N²) worst case.',
    ],
  },

  intuition: {
    triggerWords: ['job sequencing', 'maximize profit with deadlines', 'unit time slots', 'deadline and profit'],
    inputShape: 'Array of jobs (id, deadline, profit).',
    outputShape: 'Scheduled job count and total profit, or the schedule itself.',
    whyNaiveFails: 'Sorting by deadline and picking greedily fails because a low-profit tight-deadline job can block a high-profit loose-deadline job. Sorting by profit is the correct greedy order, and assigning to the latest slot is the correct placement.',
    invariant: 'After processing the first k jobs (sorted by profit), the scheduled jobs are an optimal subset of those k jobs that fit within their deadlines.',
    mentalModel: 'High-profit jobs get first pick of slots. Each job takes the latest slot it can to leave earlier slots for tighter-deadline jobs.',
  },

  patternRecognition: {
    clues: ['"Maximize profit with deadlines".', '"Schedule jobs in unit time slots".', '"Each job has deadline and reward".'],
    inputs: ['Array of (id, deadline, profit)'],
    constraints: ['O(N²) naive, O(N log N) with disjoint set'],
    thirtySecondProtocol: [
      'Are deadlines integers and unit-length jobs? Yes for this pattern.',
      'Is profit the objective? Sort by profit descending.',
      'Can you use a disjoint set for slot management? It improves O(N²) to O(N log N).',
    ],
  },

  sampleInputs: [
    { input: '[(A,2,100),(B,1,19),(C,2,27),(D,1,25),(E,3,15)]', output: '3 jobs, profit 142', shape: 'classic', note: 'Schedule A,C,E.' },
    { input: '[(A,1,10),(B,1,20),(C,1,30)]', output: '1 job, profit 30', shape: 'all same deadline', note: 'Only one slot, pick highest profit.' },
    { input: '[(A,2,5),(B,2,5)]', output: '2 jobs, profit 10', shape: 'equal profits', note: 'Both fit in slots 1 and 2.' },
    { input: '[(A,1,5),(B,2,10),(C,2,15)]', output: '2 jobs, profit 25', shape: 'tight deadline conflict', note: 'C at slot 2, B at slot 1, A skipped.' },
    { input: '[(A,3,10),(B,3,20),(C,3,30)]', output: '3 jobs, profit 60', shape: 'loose deadlines', note: 'All fit in slots 1,2,3.' },
    { input: '[]', output: '0 jobs, 0 profit', shape: 'empty', note: 'No jobs.' },
    { input: '[(A,1,100)]', output: '1 job, 100', shape: 'single job', note: 'Slot 1.' },
    { input: '[(A,2,10),(B,1,5),(C,1,8)]', output: '2 jobs, profit 18', shape: 'one loose, two tight', note: 'A at 2, C at 1, B skipped.' },
  ],

  inputShapes: [
    'All same deadline → pick highest profit only',
    'Loose deadlines → all jobs fit',
    'Tight deadlines → only few fit',
    'Empty → 0 profit',
    'Single job → schedule it if deadline >= 1',
    'Equal profits → any order works',
    'Different max deadlines → slots up to max',
  ],

  subpatternDispatch: [
    { if: 'Jobs have durations > 1', use: 'Weighted interval scheduling / DP.' },
    { if: 'Need to schedule with release times', use: 'Heap-based sweep.' },
    { if: 'Need minimum lateness', use: 'Sort by deadline (EDF), different problem.' },
  ],

  steps: [
    { id: 0, title: 'Sort by Profit Descending', explanation: 'Jobs: [(A,2,100),(B,1,19),(C,2,27),(D,1,25),(E,3,15)]. Sorted: [(A,2,100),(C,2,27),(D,1,25),(B,1,19),(E,3,15)]. WHY: Higher-profit jobs should get first choice of slots.', invariant: 'Jobs are processed in descending profit order.', state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['_','_','_'], selected: [], profit: 0, action: 'Sorted by profit desc.' } },
    { id: 1, title: 'Schedule A (deadline 2)', explanation: 'Job A has deadline 2. Try slot 2 (latest <= deadline). Free. Assign A to slot 2. profit = 100.', invariant: 'Assigning to the latest free slot preserves earlier slots for tighter-deadline jobs.', state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['_','A','_'], selected: ['A'], profit: 100, action: 'A → slot 2. Profit = 100.' } },
    { id: 2, title: 'Schedule C (deadline 2)', explanation: 'Job C has deadline 2. Try slot 2: occupied. Try slot 1: free. Assign C to slot 1. profit = 127.', invariant: 'Scan backward from deadline to find the latest free slot.', state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','_'], selected: ['A','C'], profit: 127, action: 'C → slot 1. Profit = 127.' } },
    { id: 3, title: 'Skip D (deadline 1)', explanation: 'Job D has deadline 1. Try slot 1: occupied. No earlier slots. Skip D.', invariant: 'No free slot within the deadline means the job cannot be scheduled.', state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','_'], selected: ['A','C'], profit: 127, action: 'D skipped (no free slot).' } },
    { id: 4, title: 'Skip B (deadline 1)', explanation: 'Job B has deadline 1. Slot 1 occupied. Skip B.', invariant: 'Same as D.', state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','_'], selected: ['A','C'], profit: 127, action: 'B skipped (no free slot).' } },
    { id: 5, title: 'Schedule E (deadline 3)', explanation: 'Job E has deadline 3. Try slot 3: free. Assign E to slot 3. profit = 142. Final schedule: slot1=C, slot2=A, slot3=E.', invariant: 'Total profit is maximized over all feasible schedules.', state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','E'], selected: ['A','C','E'], profit: 142, action: 'E → slot 3. Total profit = 142.', found: true } },
  ],

  javaCode: `import java.util.*;

public class JobSequencing {
    public int[] schedule(int[][] jobs) {
        Arrays.sort(jobs, (a, b) -> b[2] - a[2]);

        int maxDeadline = 0;
        for (int[] j : jobs) maxDeadline = Math.max(maxDeadline, j[1]);

        int[] slots = new int[maxDeadline + 1];
        Arrays.fill(slots, -1);

        int count = 0, profit = 0;
        for (int[] job : jobs) {
            for (int t = job[1]; t >= 1; t--) {
                if (slots[t] == -1) {
                    slots[t] = job[0];
                    count++;
                    profit += job[2];
                    break;
                }
            }
        }

        return new int[]{count, profit};
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(jobs, (a, b) -> b[2] - a[2]);', note: 'Sort by profit descending.' },
    { line: 'for (int t = job[1]; t >= 1; t--)', note: 'Scan backward from deadline for the latest free slot.' },
    { line: 'if (slots[t] == -1)', note: 'Assign to the first free slot found.' },
  ],

  jsCode: `function jobSequencing(jobs) {
  jobs.sort((a, b) => b[2] - a[2]);

  const maxDeadline = Math.max(...jobs.map(j => j[1]), 0);
  const slots = Array(maxDeadline + 1).fill(-1);

  let count = 0;
  let profit = 0;

  for (const [id, deadline, value] of jobs) {
    for (let t = deadline; t >= 1; t--) {
      if (slots[t] === -1) {
        slots[t] = id;
        count++;
        profit += value;
        break;
      }
    }
  }

  return { count, profit };
}`,

  complexity: { time: 'O(N²) naive, O(N log N) with DSU', space: 'O(maxDeadline)', aux: 'O(maxDeadline)', explanation: 'Sorting O(N log N). Inner slot scan can be O(N) per job, worst-case O(N²). Disjoint set reduces slot lookup to O(log N) amortized.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try all subsets and check feasibility.' },
  commonMistakes: [
    { title: 'Sorting by deadline instead of profit', detail: 'Sort by profit descending, not deadline.' },
    { title: 'Scanning slots forward', detail: 'Assign to the latest free slot <= deadline, not the earliest.' },
  ],
  edgeCases: ['Empty: 0.', 'Single job: schedule if deadline >= 1.', 'All same deadline: pick highest profit.', 'Loose deadlines: all fit.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Job Sequencing Problem', url: 'https://www.geeksforgeeks.org/job-sequencing-problem/' },
    { level: 'Medium', title: 'Task Scheduler', url: 'https://leetcode.com/problems/task-scheduler/' },
    { level: 'Hard', title: 'Find Minimum Time to Finish All Jobs', url: 'https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/' },
  ],
  quickRevision: ['Sort by profit desc.', 'Assign to latest free slot <= deadline.', 'Skip if no slot found.'],
};

// ============================================================
// PARTITION LABELS — Greedy Interval Partitioning
// ============================================================
export const partitionLabels = {
  id: 'partition-labels',
  patternId: 'greedy',
  title: 'Partition Labels',
  subtitle: 'Partition String into Maximum Parts',
  type: 'partition-labels',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: partition string into maximum parts',
    neetcode: 'Greedy: Partition Labels',
    leetcodeDiscuss: 'Greedy interval: last occurrence defines the current partition end',
    designGurus: 'Greedy: partition labels',
  },

  coreConcept: {
    what: 'Partition a string into as many parts as possible such that each character appears in at most one part. Return the sizes of the parts.',
    why: 'The last occurrence of each character defines the furthest index it must be included in. The current partition must extend to the maximum last occurrence of any character seen so far. When the scan reaches that boundary, a partition ends.',
    when: 'Partitioning sequences where each element must stay within one group, interval-based partition problems.',
    properties: [
      'Precompute last occurrence of each character.',
      'Scan left to right, tracking the partition end as max(lastOccurrence[c]).',
      'When i == partitionEnd, cut a partition.',
      'Single pass after the last-occurrence array.',
    ],
  },

  intuition: {
    triggerWords: ['partition labels', 'partition string', 'maximum number of parts', 'character appears in one part'],
    inputShape: 'A string of lowercase letters.',
    outputShape: 'Array of partition lengths.',
    whyNaiveFails: 'Checking every possible partition point is exponential. The greedy insight is that each character\'s last occurrence defines a hard right boundary. The partition must extend to the furthest such boundary.',
    invariant: 'Before cutting at partitionEnd, every character seen in [partitionStart, partitionEnd] has its last occurrence <= partitionEnd. Therefore the partition is valid.',
    mentalModel: 'Each character is an interval from its first to its last occurrence. Partition labels are the connected components of the union of these intervals.',
  },

  patternRecognition: {
    clues: ['"Partition Labels".', '"Partition string into maximum parts".', '"Each character in at most one part".'],
    inputs: ['String s'],
    constraints: ['O(N) time', 'O(1) space (26-letter alphabet)'],
    thirtySecondProtocol: [
      'Is the alphabet small? Use an array for last occurrences.',
      'Do you need only the part sizes, or also the substrings?',
      'Is there a constraint that each character appears in exactly one part? Yes.',
    ],
  },

  sampleInputs: [
    { input: '"ababcbacadefegdehijhklij"', output: '[9,7,8]', shape: 'classic', note: 'Parts: "ababcbaca", "defegde", "hijhklij".' },
    { input: '"eccbbbbdec"', output: '[10]', shape: 'all connected', note: 'Every character\'s last occurrence extends to end.' },
    { input: '"a"', output: '[1]', shape: 'single char', note: 'One partition.' },
    { input: '"ab"', output: '[1,1]', shape: 'all unique', note: 'Each character is its own partition.' },
    { input: '"aaaa"', output: '[4]', shape: 'all same', note: 'One partition.' },
    { input: '"abac"', output: '[3,1]', shape: 'repeated with gap', note: 'a repeats at 2, so part covers 0..2, then "c".' },
    { input: '"abcabc"', output: '[6]', shape: 'repeated pattern', note: 'All connected through overlaps.' },
    { input: '"xyz"', output: '[1,1,1]', shape: 'all distinct', note: 'Each character separate.' },
  ],

  inputShapes: [
    'Single char → [1]',
    'All same → [n]',
    'All distinct → [1,1,...,1]',
    'Repeated characters → merged partitions',
    'Nested repeats → larger partitions',
    'Overlapping intervals → merge',
    'Small alphabet → O(1) last occurrence array',
  ],

  subpatternDispatch: [
    { if: 'Need minimum partitions instead of maximum', use: 'Different problem (DP for minimum palindromic partitions).' },
    { if: 'Need to merge intervals', use: 'mergeIntervals.' },
    { if: 'Need to partition into equal sums', use: 'DP, not greedy.' },
  ],

  steps: [
    { id: 0, title: 'Last Occurrences', explanation: 's = "ababcbacadefegdehijhklij". Last occurrences: a→8, b→5, c→7, d→14, e→15, f→11, g→13, h→19, i→22, j→23, k→20, l→21.', invariant: 'Each character\'s last occurrence is its rightmost position.', state: { lastOccurrence: { a: 8, b: 5, c: 7, d: 14, e: 15, f: 11, g: 13, h: 19, i: 22, j: 23, k: 20, l: 21 }, action: 'Last occurrences computed.' } },
    { id: 1, title: 'Scan Partition 1', explanation: 'Start at 0. lastOccurrence["a"] = 8, so partitionEnd = 8. Continue scanning: at 1 "b" last=5, at 2 "a" last=8, at 3 "b" last=5, at 4 "c" last=7, at 5 "b" last=5, at 6 "a" last=8, at 7 "c" last=7, at 8 "a" last=8. i == partitionEnd (8). Cut. Partition size = 9.', invariant: 'All characters in [0,8] have last occurrence <= 8.', state: { currentIdx: 8, partitionEnd: 8, partSize: 9, parts: [9], action: 'Partition 1: size 9 (0..8).' } },
    { id: 2, title: 'Scan Partition 2', explanation: 'Start at 9. lastOccurrence["d"] = 14, so partitionEnd = 14. Scan 9..14: "d" last=14, "e" last=15 → extend to 15! At 14 "d" last=14, at 15 "e" last=15. i == partitionEnd (15). Cut. Partition size = 7 (9..15).', invariant: 'The partition end extends as new characters are seen.', state: { currentIdx: 15, partitionEnd: 15, partSize: 7, parts: [9, 7], action: 'Partition 2: size 7 (9..15).' } },
    { id: 3, title: 'Scan Partition 3', explanation: 'Start at 16. lastOccurrence["h"] = 19, "i"=22, "j"=23, "k"=20, "l"=21. Max is 23. Scan 16..23. i == 23. Cut. Partition size = 8 (16..23).', invariant: 'The final partition extends to the last index because all remaining characters\' last occurrences are within it.', state: { currentIdx: 23, partitionEnd: 23, partSize: 8, parts: [9, 7, 8], action: 'Partition 3: size 8 (16..23).', found: true } },
  ],

  javaCode: `import java.util.*;

public class PartitionLabels {
    public List<Integer> partitionLabels(String s) {
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) {
            last[s.charAt(i) - 'a'] = i;
        }

        List<Integer> result = new ArrayList<>();
        int start = 0;
        int end = 0;

        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);

            if (i == end) {
                result.add(end - start + 1);
                start = i + 1;
            }
        }

        return result;
    }
}`,

  javaExplanation: [
    { line: 'last[s.charAt(i) - \'a\'] = i;', note: 'Record the last occurrence of each character.' },
    { line: 'end = Math.max(end, last[s.charAt(i) - \'a\']);', note: 'Extend the current partition end if this character\'s last occurrence is further.' },
    { line: 'if (i == end)', note: 'We have reached the furthest mandatory index, so a partition can be cut.' },
  ],

  jsCode: `function partitionLabels(s) {
  const last = new Array(26).fill(0);

  for (let i = 0; i < s.length; i++) {
    last[s.charCodeAt(i) - 97] = i;
  }

  const result = [];
  let start = 0;
  let end = 0;

  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s.charCodeAt(i) - 97]);

    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }

  return result;
}`,

  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'Two passes. Last occurrence array size 26 is O(1).' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Try all partition points and check validity.' },
  commonMistakes: [
    { title: 'Not extending partition end for every character', detail: 'Every character seen can extend the end; you must check all of them.' },
    { title: 'Using a HashMap instead of an array for 26 letters', detail: 'Array of size 26 is O(1) and faster.' },
  ],
  edgeCases: ['Single character: [1].', 'All same: [n].', 'All distinct: [1,1,...,1].', 'Empty string: [].'],
  interviewQuestions: [
    { level: 'Medium', title: 'Partition Labels', url: 'https://leetcode.com/problems/partition-labels/' },
    { level: 'Medium', title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
  ],
  quickRevision: ['Compute last occurrences.', 'Scan and extend partition end.', 'Cut when i == end.'],
};

// ============================================================
// HAND OF STRAIGHTS — Greedy Grouping
// ============================================================
export const handOfStraights = {
  id: 'hand-of-straights',
  patternId: 'greedy',
  title: 'Hand of Straights',
  subtitle: 'Greedy Grouping into Consecutive Sequences',
  type: 'hand-of-straights',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: grouping into consecutive sequences',
    neetcode: 'Greedy: Hand of Straights',
    leetcodeDiscuss: 'Sort and greedily consume consecutive groups starting from the smallest',
    designGurus: 'Greedy: consecutive grouping',
  },

  coreConcept: {
    what: 'Given a hand of cards and a group size k, determine if the cards can be rearranged into groups of k consecutive cards.',
    why: 'The smallest remaining card must be the start of some group. All k cards in that group are forced (it, it+1, ..., it+k-1). Greedily consuming these k cards and repeating is the only way to form groups, because the smallest card cannot be part of any other group.',
    when: 'Grouping into consecutive sequences, card games, partitioning into equal-size consecutive groups.',
    properties: [
      'Sort the hand.',
      'Use a frequency map (or sorted array with index).',
      'Repeatedly take the smallest remaining card and form a group of k consecutive cards.',
      'If any required consecutive card is missing, return false.',
    ],
  },

  intuition: {
    triggerWords: ['hand of straights', 'group into consecutive sequences', 'group size k', 'can cards be grouped'],
    inputShape: 'Array of integers (card values) and group size k.',
    outputShape: 'Boolean whether grouping is possible.',
    whyNaiveFails: 'Trying all possible groupings is exponential. The greedy insight is that the smallest remaining card has only one possible group: starting at it and extending to it+k-1. If that group is possible, it must be taken; if not, the answer is false.',
    invariant: 'After consuming some groups, the remaining cards still form the original multiset minus those groups. The smallest remaining card must start the next group.',
    mentalModel: 'Sort the cards. The smallest card forces the first group. Remove it and its k-1 consecutive successors. Repeat. If at any point a required successor is missing, the grouping is impossible.',
  },

  patternRecognition: {
    clues: ['"Hand of Straights".', '"Group into consecutive sequences of size k".', '"Can the cards be grouped".'],
    inputs: ['Array of integers', 'Group size k'],
    constraints: ['O(N log N) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Is the array length divisible by k? If not, return false immediately.',
      'Is k = 1? Always true.',
      'Do you have duplicate cards? Frequency map handles them.',
    ],
  },

  sampleInputs: [
    { input: 'hand=[1,2,3,6,2,3,4,7,8], k=3', output: 'true', shape: 'classic', note: 'Groups: (1,2,3), (2,3,4), (6,7,8).' },
    { input: 'hand=[1,2,3,4,5], k=4', output: 'false', shape: 'length not divisible', note: '5 % 4 != 0.' },
    { input: 'hand=[1,2,3,4,5], k=1', output: 'true', shape: 'k=1', note: 'Every card is its own group.' },
    { input: 'hand=[1,2,3,4,5,6], k=3', output: 'true', shape: 'two groups', note: '(1,2,3), (4,5,6).' },
    { input: 'hand=[1,1,2,2,3,3], k=3', output: 'true', shape: 'duplicates', note: '(1,2,3), (1,2,3).' },
    { input: 'hand=[1,2,3,4,5,7], k=3', output: 'false', shape: 'gap', note: 'Group (4,5,6) missing 6.' },
    { input: 'hand=[1,2,3,4,5,6,7,8,9], k=4', output: 'false', shape: 'length not divisible', note: '9 % 4 != 0.' },
    { input: 'hand=[], k=1', output: 'true', shape: 'empty hand', note: 'Empty is trivially true.' },
  ],

  inputShapes: [
    'Length not divisible by k → false',
    'k = 1 → always true',
    'Duplicates allowed → frequency map',
    'Gaps in values → false if a required successor is missing',
    'All consecutive → true',
    'Empty hand → true',
    'Negative values → still works with sorting',
  ],

  subpatternDispatch: [
    { if: 'Need maximum number of groups', use: 'Same greedy but count groups.' },
    { if: 'Need minimum number of groups with a different size constraint', use: 'DP or different greedy.' },
    { if: 'Need partition labels', use: 'partitionLabels.' },
  ],

  steps: [
    { id: 0, title: 'Sort and Check', explanation: 'hand = [1,2,3,6,2,3,4,7,8], k=3. Length 9 divisible by 3. Sorted: [1,2,2,3,3,4,6,7,8].', invariant: 'Sorted order ensures the smallest remaining card is at the front.', state: { hand: [1,2,2,3,3,4,6,7,8], k: 3, groups: [], action: 'Sorted. Length divisible by k.' } },
    { id: 1, title: 'Group 1: (1,2,3)', explanation: 'Smallest is 1. Need 1,2,3. Remove one 1, one 2, one 3. Remaining: [2,3,4,6,7,8].', invariant: 'The smallest card forces its group.', state: { hand: [2,3,4,6,7,8], k: 3, groups: [[1,2,3]], action: 'Group (1,2,3).' } },
    { id: 2, title: 'Group 2: (2,3,4)', explanation: 'Smallest is 2. Need 2,3,4. Remove. Remaining: [6,7,8].', invariant: 'Repeat with the new smallest.', state: { hand: [6,7,8], k: 3, groups: [[1,2,3],[2,3,4]], action: 'Group (2,3,4).' } },
    { id: 3, title: 'Group 3: (6,7,8)', explanation: 'Smallest is 6. Need 6,7,8. Remove. Remaining: []. All groups formed. Return true.', invariant: 'All cards consumed in valid groups.', state: { hand: [], k: 3, groups: [[1,2,3],[2,3,4],[6,7,8]], action: 'Group (6,7,8). Done.', found: true } },
  ],

  javaCode: `import java.util.*;

public class HandOfStraights {
    public boolean isNStraightHand(int[] hand, int groupSize) {
        if (hand.length % groupSize != 0) return false;
        if (groupSize == 1) return true;

        TreeMap<Integer, Integer> count = new TreeMap<>();
        for (int card : hand) {
            count.merge(card, 1, Integer::sum);
        }

        while (!count.isEmpty()) {
            int start = count.firstKey();

            for (int i = 0; i < groupSize; i++) {
                int card = start + i;
                int freq = count.getOrDefault(card, 0);
                if (freq == 0) return false;
                if (freq == 1) count.remove(card);
                else count.put(card, freq - 1);
            }
        }

        return true;
    }
}`,

  javaExplanation: [
    { line: 'TreeMap<Integer, Integer> count = new TreeMap<>();', note: 'Sorted frequency map so firstKey() gives the smallest remaining card.' },
    { line: 'int start = count.firstKey();', note: 'The smallest card forces the next group.' },
    { line: 'if (freq == 0) return false;', note: 'If a required consecutive card is missing, grouping is impossible.' },
  ],

  jsCode: `function isNStraightHand(hand, groupSize) {
  if (hand.length % groupSize !== 0) return false;
  if (groupSize === 1) return true;

  hand.sort((a, b) => a - b);
  const count = new Map();

  for (const card of hand) {
    count.set(card, (count.get(card) || 0) + 1);
  }

  for (let i = 0; i < hand.length; i++) {
    const start = hand[i];
    if (!count.has(start)) continue;

    for (let j = 0; j < groupSize; j++) {
      const card = start + j;
      const freq = count.get(card) || 0;
      if (freq === 0) return false;
      if (freq === 1) count.delete(card);
      else count.set(card, freq - 1);
    }
  }

  return true;
}`,

  complexity: { time: 'O(N log N)', space: 'O(N)', aux: 'O(N)', explanation: 'Sorting dominates. TreeMap operations are O(log N) per card.' },
  bruteForce: { time: 'O(N!)', space: 'O(N)', note: 'Try all permutations and check grouping.' },
  commonMistakes: [
    { title: 'Not checking length divisibility first', detail: 'If length % k != 0, grouping is impossible.' },
    { title: 'Using a HashMap instead of a sorted structure', detail: 'You need the smallest remaining card; a TreeMap or sorted array is required.' },
  ],
  edgeCases: ['Empty hand: true.', 'k=1: always true.', 'Length not divisible: false.', 'Missing consecutive card: false.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Hand of Straights', url: 'https://leetcode.com/problems/hand-of-straights/' },
    { level: 'Medium', title: 'Divide Array in Sets of K Consecutive Numbers', url: 'https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/' },
  ],
  quickRevision: ['Check length % k.', 'Sort.', 'Take smallest remaining, consume k consecutive.', 'Missing → false.'],
};

// ============================================================
// FRACTIONAL KNAPSACK — Greedy by Value/Weight Ratio
// ============================================================
export const fractionalKnapsack = {
  id: 'fractional-knapsack',
  patternId: 'greedy',
  title: 'Fractional Knapsack',
  subtitle: 'Greedy by Value/Weight Ratio',
  type: 'fractional-knapsack',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Greedy: fractional knapsack',
    neetcode: 'Greedy: fractional knapsack (classic)',
    leetcodeDiscuss: 'Sort by value/weight ratio descending, take as much as possible',
    designGurus: 'Greedy: fractional knapsack',
  },

  coreConcept: {
    what: 'Given items with weights and values and a knapsack capacity, maximize total value by taking fractions of items. Sort by value/weight ratio descending and greedily take the best ratio items first.',
    why: 'If an optimal solution does not take the highest ratio item, swapping some lower ratio item for the higher ratio item increases or maintains total value. This exchange argument proves the greedy choice is optimal.',
    when: 'Fractional knapsack, maximum value with divisible items, resource allocation with divisible goods.',
    properties: [
      'Sort by value/weight ratio descending.',
      'Take whole items while capacity remains.',
      'If capacity is less than the next item\'s weight, take a fraction.',
      'Works only when items are divisible.',
    ],
  },

  intuition: {
    triggerWords: ['fractional knapsack', 'divisible items', 'value per weight', 'maximum value capacity'],
    inputShape: 'Array of (weight, value) items and capacity.',
    outputShape: 'Maximum total value (possibly fractional).',
    whyNaiveFails: '0/1 Knapsack requires DP because items cannot be fractioned. Fractional Knapsack is easier because you can always take the best ratio, and an exchange argument proves optimality.',
    invariant: 'After processing the first k items (sorted by ratio), the chosen allocation is optimal for those k items and the remaining capacity.',
    mentalModel: 'Fill the knapsack with the most valuable per-unit items first. If the next item does not fit entirely, take the fraction that fits.',
  },

  patternRecognition: {
    clues: ['"Fractional Knapsack".', '"Items can be divided".', '"Maximum value with capacity".', '"Value per weight ratio".'],
    inputs: ['Items (weight, value)', 'Capacity'],
    constraints: ['O(N log N) time', 'O(1) space'],
    thirtySecondProtocol: [
      'Are items divisible? If yes, Fractional Knapsack. If no, 0/1 Knapsack (DP).',
      'Are weights and values positive? Typically yes.',
      'Do you need the exact allocation or just the maximum value?',
    ],
  },

  sampleInputs: [
    { input: 'items=[(10,60),(20,100),(30,120)], capacity=50', output: '240.0', shape: 'classic', note: 'Ratios: 6, 5, 4. Take all of first two, 20/30 of third.' },
    { input: 'items=[(10,60)], capacity=5', output: '30.0', shape: 'fraction of single item', note: 'Take half of weight 10.' },
    { input: 'items=[(10,60),(20,100)], capacity=30', output: '160.0', shape: 'all fit', note: 'Take all items.' },
    { input: 'items=[(5,10),(10,20),(15,30)], capacity=30', output: '60.0', shape: 'all fit', note: 'All ratios equal (2), take all.' },
    { input: 'items=[(1,10),(2,5)], capacity=1', output: '10.0', shape: 'pick highest ratio', note: 'Ratio 10 vs 2.5, pick first only.' },
    { input: 'items=[(5,50),(10,60),(20,100)], capacity=25', output: '155.0', shape: 'mixed', note: 'Ratios 10, 6, 5. Take 5, 10, then 10 of 20.' },
    { input: 'items=[], capacity=10', output: '0.0', shape: 'empty', note: 'No items.' },
    { input: 'items=[(10,100)], capacity=0', output: '0.0', shape: 'zero capacity', note: 'Cannot take anything.' },
  ],

  inputShapes: [
    'Capacity 0 → 0 value',
    'All items fit → sum all values',
    'Some items fit → take whole items',
    'One item partially fits → take fraction',
    'Equal ratios → any order works',
    'Single item → whole or fraction',
    'Empty items → 0',
    'Negative weights not allowed',
  ],

  subpatternDispatch: [
    { if: 'Items cannot be divided', use: '0/1 Knapsack DP.' },
    { if: 'Need to maximize number of items', use: 'Sort by weight ascending.' },
    { if: 'Need minimum cost', use: 'Different objective.' },
  ],

  steps: [
    { id: 0, title: 'Compute Ratios and Sort', explanation: 'Items: (10,60) ratio 6, (20,100) ratio 5, (30,120) ratio 4. Sorted by ratio desc: (10,60), (20,100), (30,120). Capacity = 50.', invariant: 'Items are processed in descending value/weight ratio.', state: { items: [[10,60],[20,100],[30,120]], capacity: 50, currentIdx: 0, remaining: 50, totalValue: 0, action: 'Sorted by ratio.' } },
    { id: 1, title: 'Take Item 1', explanation: 'Item (10,60). Weight 10 <= capacity 50. Take it entirely. remaining = 40, totalValue = 60.', invariant: 'Whole item fits, take it.', state: { items: [[10,60],[20,100],[30,120]], capacity: 50, currentIdx: 0, remaining: 40, totalValue: 60, action: 'Take (10,60). Remaining 40.' } },
    { id: 2, title: 'Take Item 2', explanation: 'Item (20,100). Weight 20 <= capacity 40. Take it. remaining = 20, totalValue = 160.', invariant: 'Whole item fits.', state: { items: [[10,60],[20,100],[30,120]], capacity: 50, currentIdx: 1, remaining: 20, totalValue: 160, action: 'Take (20,100). Remaining 20.' } },
    { id: 3, title: 'Take Fraction of Item 3', explanation: 'Item (30,120). Weight 30 > remaining 20. Take fraction 20/30 of the item. Value added = 120 * (20/30) = 80. totalValue = 160 + 80 = 240. remaining = 0.', invariant: 'When remaining < item weight, take the fraction that fits.', state: { items: [[10,60],[20,100],[30,120]], capacity: 50, currentIdx: 2, remaining: 0, totalValue: 240, action: 'Take 20/30 of (30,120). Total = 240.', found: true } },
  ],

  javaCode: `import java.util.*;

public class FractionalKnapsack {
    public double fractionalKnapsack(int[] weights, int[] values, int capacity) {
        Integer[] order = new Integer[weights.length];
        for (int i = 0; i < weights.length; i++) order[i] = i;

        Arrays.sort(order, (a, b) ->
            Double.compare((double) values[b] / weights[b], (double) values[a] / weights[a])
        );

        double totalValue = 0;
        int remaining = capacity;

        for (int idx : order) {
            if (weights[idx] <= remaining) {
                totalValue += values[idx];
                remaining -= weights[idx];
            } else {
                totalValue += (double) values[idx] * remaining / weights[idx];
                break;
            }
        }

        return totalValue;
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(order, (a, b) -> Double.compare(...));', note: 'Sort indices by value/weight ratio descending.' },
    { line: 'if (weights[idx] <= remaining)', note: 'If the whole item fits, take it.' },
    { line: 'totalValue += (double) values[idx] * remaining / weights[idx];', note: 'Take the fraction that fits.' },
  ],

  jsCode: `function fractionalKnapsack(items, capacity) {
  items.sort((a, b) => (b[1] / b[0]) - (a[1] / a[0]));

  let totalValue = 0;
  let remaining = capacity;

  for (const [weight, value] of items) {
    if (weight <= remaining) {
      totalValue += value;
      remaining -= weight;
    } else {
      totalValue += value * (remaining / weight);
      break;
    }
  }

  return totalValue;
}`,

  complexity: { time: 'O(N log N)', space: 'O(1)', aux: 'O(1)', explanation: 'Sorting dominates. Greedy selection is one linear scan.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Enumerate all subsets and fractions.' },
  commonMistakes: [
    { title: 'Sorting by value or weight instead of ratio', detail: 'The greedy order is by value/weight ratio descending.' },
    { title: 'Using integer division for the ratio', detail: 'Use floating-point division to correctly compare ratios.' },
  ],
  edgeCases: ['Capacity 0: return 0.', 'All items fit: sum all values.', 'Single item: take fraction if needed.', 'Empty items: return 0.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Fractional Knapsack', url: 'https://www.geeksforgeeks.org/fractional-knapsack-problem/' },
    { level: 'Medium', title: 'Maximum Units on a Truck', url: 'https://leetcode.com/problems/maximum-units-on-a-truck/' },
  ],
  quickRevision: ['Sort by value/weight ratio.', 'Take whole items while they fit.', 'Take fraction of the last item.'],
};

// ============================================================
// ATTACH IMPLEMENTATIONS
// ============================================================
attachImplementations(jumpGame, {
  pseudocode: `maxReach ← 0
FOR i from 0 to N - 1:
  IF i > maxReach: RETURN false
  maxReach ← MAX(maxReach, i + nums[i])
  IF maxReach >= N - 1: RETURN true
RETURN true`,
  python: `class Solution:
  def canJump(self, nums: list[int]) -> bool:
    max_reach = 0
    for index, jump in enumerate(nums):
      if index > max_reach:
        return False
      max_reach = max(max_reach, index + jump)
      if max_reach >= len(nums) - 1:
        return True
    return True`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  bool canJump(vector<int>& nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.size(); i++) {
      if (i > maxReach) return false;
      maxReach = max(maxReach, i + nums[i]);
      if (maxReach >= nums.size() - 1) return true;
    }
    return true;
  }
};`,
});

attachImplementations(jumpGameII, {
  pseudocode: `jumps ← 0; currentEnd ← 0; furthest ← 0
FOR i from 0 to N - 2:
  furthest ← MAX(furthest, i + nums[i])
  IF i == currentEnd:
    jumps++
    currentEnd ← furthest
    IF currentEnd >= N - 1: BREAK
RETURN jumps`,
  python: `class Solution:
  def jump(self, nums: list[int]) -> int:
    jumps = 0
    current_end = 0
    furthest = 0
    for i in range(len(nums) - 1):
      furthest = max(furthest, i + nums[i])
      if i == current_end:
        jumps += 1
        current_end = furthest
        if current_end >= len(nums) - 1:
          break
    return jumps`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  int jump(vector<int>& nums) {
    int jumps = 0, currentEnd = 0, furthest = 0;
    for (int i = 0; i < nums.size() - 1; i++) {
      furthest = max(furthest, i + nums[i]);
      if (i == currentEnd) {
        jumps++;
        currentEnd = furthest;
        if (currentEnd >= nums.size() - 1) break;
      }
    }
    return jumps;
  }
};`,
});

attachImplementations(mergeIntervals, {
  pseudocode: `SORT by start
result ← [intervals[0]]
FOR each interval from index 1:
  IF interval.start <= result.last.end: extend result.last.end
  ELSE: push interval
RETURN result`,
  python: `class Solution:
  def merge(self, intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
      return []
    intervals.sort(key=lambda interval: interval[0])
    result = [intervals[0]]
    for start, end in intervals[1:]:
      if start <= result[-1][1]:
        result[-1][1] = max(result[-1][1], end)
      else:
        result.append([start, end])
    return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  vector<vector<int>> merge(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> result{intervals[0]};
    for (int i = 1; i < intervals.size(); i++) {
      if (intervals[i][0] <= result.back()[1])
        result.back()[1] = max(result.back()[1], intervals[i][1]);
      else
        result.push_back(intervals[i]);
    }
    return result;
  }
};`,
});

attachImplementations(gasStation, {
  pseudocode: `total ← 0; tank ← 0; start ← 0
FOR each station i:
  gain ← gas[i] - cost[i]
  total ← total + gain; tank ← tank + gain
  IF tank < 0: start ← i + 1; tank ← 0
RETURN start if total >= 0 else -1`,
  python: `class Solution:
  def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:
    total = tank = start = 0
    for index, (fuel, expense) in enumerate(zip(gas, cost)):
      gain = fuel - expense
      total += gain
      tank += gain
      if tank < 0:
        start = index + 1
        tank = 0
    return start if total >= 0 else -1`,
  cpp: `#include <vector>
using namespace std;

class Solution {
public:
  int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.size(); i++) {
      int gain = gas[i] - cost[i];
      total += gain; tank += gain;
      if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
  }
};`,
});

attachImplementations(activitySelection, {
  pseudocode: `SORT by end time
lastEnd ← -∞
count ← 0
FOR each activity (start, end):
  IF start >= lastEnd:
    count++
    lastEnd ← end
RETURN count`,
  python: `class Solution:
  def activitySelection(self, activities: list[list[int]]) -> int:
    activities.sort(key=lambda x: x[1])
    count = 0
    last_end = float('-inf')
    for start, end in activities:
      if start >= last_end:
        count += 1
        last_end = end
    return count`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  int activitySelection(vector<vector<int>>& activities) {
    sort(activities.begin(), activities.end(), [](auto& a, auto& b) {
      return a[1] < b[1];
    });
    int count = 0, lastEnd = INT_MIN;
    for (auto& act : activities) {
      if (act[0] >= lastEnd) {
        count++;
        lastEnd = act[1];
      }
    }
    return count;
  }
};`,
});

attachImplementations(jobSequencing, {
  pseudocode: `SORT jobs by profit descending
maxDeadline ← max deadline
slots[1..maxDeadline] ← free
count ← 0; profit ← 0
FOR each job:
  FOR t FROM deadline DOWN TO 1:
    IF slots[t] free:
      slots[t] ← job
      count++; profit += job.profit
      BREAK
RETURN count, profit`,
  python: `class Solution:
  def jobSequencing(self, jobs: list[list[int]]) -> tuple[int, int]:
    jobs.sort(key=lambda j: j[2], reverse=True)
    max_deadline = max((j[1] for j in jobs), default=0)
    slots = [None] * (max_deadline + 1)
    count = profit = 0
    for job_id, deadline, value in jobs:
      for t in range(deadline, 0, -1):
        if slots[t] is None:
          slots[t] = job_id
          count += 1
          profit += value
          break
    return count, profit`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

pair<int, int> jobSequencing(vector<vector<int>>& jobs) {
  sort(jobs.begin(), jobs.end(), [](auto& a, auto& b) {
    return a[2] > b[2];
  });
  int maxDeadline = 0;
  for (auto& j : jobs) maxDeadline = max(maxDeadline, j[1]);
  vector<int> slots(maxDeadline + 1, -1);
  int count = 0, profit = 0;
  for (auto& job : jobs) {
    for (int t = job[1]; t >= 1; t--) {
      if (slots[t] == -1) {
        slots[t] = job[0];
        count++;
        profit += job[2];
        break;
      }
    }
  }
  return {count, profit};
}`,
});

attachImplementations(partitionLabels, {
  pseudocode: `last[c] ← last occurrence of c
start ← 0; end ← 0
FOR i from 0 to N - 1:
  end ← MAX(end, last[s[i]])
  IF i == end:
    result.add(end - start + 1)
    start ← i + 1
RETURN result`,
  python: `class Solution:
  def partitionLabels(self, s: str) -> list[int]:
    last = {c: i for i, c in enumerate(s)}
    result = []
    start = end = 0
    for i, c in enumerate(s):
      end = max(end, last[c])
      if i == end:
        result.append(end - start + 1)
        start = i + 1
    return result`,
  cpp: `#include <string>
#include <vector>
#include <array>
using namespace std;

class Solution {
public:
  vector<int> partitionLabels(string s) {
    array<int, 26> last{};
    for (int i = 0; i < s.size(); i++) last[s[i] - 'a'] = i;
    vector<int> result;
    int start = 0, end = 0;
    for (int i = 0; i < s.size(); i++) {
      end = max(end, last[s[i] - 'a']);
      if (i == end) {
        result.push_back(end - start + 1);
        start = i + 1;
      }
    }
    return result;
  }
};`,
});

attachImplementations(handOfStraights, {
  pseudocode: `IF length % k != 0: RETURN false
IF k == 1: RETURN true
SORT hand
count ← frequency map
WHILE count not empty:
  start ← smallest key
  FOR i from 0 to k - 1:
    card ← start + i
    IF count[card] == 0: RETURN false
    decrement count[card]
RETURN true`,
  python: `class Solution:
  def isNStraightHand(self, hand: list[int], groupSize: int) -> bool:
    if len(hand) % groupSize != 0:
      return False
    if groupSize == 1:
      return True
    hand.sort()
    count = {}
    for card in hand:
      count[card] = count.get(card, 0) + 1
    for start in hand:
      if count.get(start, 0) == 0:
        continue
      for i in range(groupSize):
        card = start + i
        if count.get(card, 0) == 0:
          return False
        count[card] -= 1
    return True`,
  cpp: `#include <vector>
#include <algorithm>
#include <map>
using namespace std;

class Solution {
public:
  bool isNStraightHand(vector<int>& hand, int groupSize) {
    if (hand.size() % groupSize != 0) return false;
    if (groupSize == 1) return true;
    sort(hand.begin(), hand.end());
    map<int, int> count;
    for (int card : hand) count[card]++;
    for (int start : hand) {
      if (count[start] == 0) continue;
      for (int i = 0; i < groupSize; i++) {
        int card = start + i;
        if (count[card] == 0) return false;
        count[card]--;
      }
    }
    return true;
  }
};`,
});

attachImplementations(fractionalKnapsack, {
  pseudocode: `SORT items by value/weight ratio descending
total ← 0; remaining ← capacity
FOR each (weight, value) in sorted order:
  IF weight <= remaining:
    total += value
    remaining -= weight
  ELSE:
    total += value * (remaining / weight)
    BREAK
RETURN total`,
  python: `class Solution:
  def fractionalKnapsack(self, items: list[list[int]], capacity: int) -> float:
    items.sort(key=lambda x: x[1] / x[0], reverse=True)
    total = 0.0
    remaining = capacity
    for weight, value in items:
      if weight <= remaining:
        total += value
        remaining -= weight
      else:
        total += value * (remaining / weight)
        break
    return total`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  double fractionalKnapsack(vector<vector<int>>& items, int capacity) {
    sort(items.begin(), items.end(), [](auto& a, auto& b) {
      return (double)a[1] / a[0] > (double)b[1] / b[0];
    });
    double total = 0.0;
    int remaining = capacity;
    for (auto& item : items) {
      int weight = item[0], value = item[1];
      if (weight <= remaining) {
        total += value;
        remaining -= weight;
      } else {
        total += (double)value * remaining / weight;
        break;
      }
    }
    return total;
  }
};`,
});

export const greedySubPatterns = [
  jumpGame,
  jumpGameII,
  mergeIntervals,
  gasStation,
  activitySelection,
  jobSequencing,
  partitionLabels,
  handOfStraights,
  fractionalKnapsack,
];

export const greedyOverview = {
  id: 'greedy',
  title: 'Greedy Algorithms',
  subtitle: 'Make the locally optimal choice for a globally optimal outcome',
  introduction:
    'A Greedy algorithm makes the locally optimal choice at each stage with the hope of finding a global optimum. It is fast and simple, but requires a proof that the greedy choice is safe. The pattern covers reachability, interval scheduling, circuit feasibility, job sequencing, partitioning, consecutive grouping, and divisible-resource allocation.',
  coreConcept: {
    what: 'Making the best immediate choice at each step without reconsidering past choices.',
    why: 'Avoids exploring all possibilities (DP/backtracking) and often gives O(N) or O(N log N) algorithms.',
    when: 'Reachability, interval scheduling, circuit feasibility, job deadlines, partitioning, consecutive grouping, divisible knapsack.',
  },
  whenToUse: [
    'The problem asks for a minimum or maximum.',
    'You can prove a local choice leads to a global optimum.',
    'You want a faster solution than DP.',
  ],
  recognitionClues: [
    '"Jump Game"', '"Merge Intervals"', '"Gas Station"', '"Activity Selection"',
    '"Job Sequencing"', '"Partition Labels"', '"Hand of Straights"', '"Fractional Knapsack"',
  ],
  importantProperties: [
    'No backtracking.',
    'Often requires sorting first.',
    'Requires a greedy choice property proof.',
    'When items are indivisible, greedy usually fails (0/1 Knapsack → DP).',
  ],
  comparison: [
    { aspect: 'Jump Game', when: 'Reachability', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Jump Game II', when: 'Minimum jumps', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Merge Intervals', when: 'Scheduling', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Gas Station', when: 'Circuit', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Activity Selection', when: 'Max non-overlap', time: 'O(N log N)', space: 'O(1)' },
    { aspect: 'Job Sequencing', when: 'Max profit deadlines', time: 'O(N²) / O(N log N)', space: 'O(maxDeadline)' },
    { aspect: 'Partition Labels', when: 'Max parts', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Hand of Straights', when: 'Consecutive groups', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Fractional Knapsack', when: 'Divisible items', time: 'O(N log N)', space: 'O(1)' },
  ],
  selectionGuide: [
    { question: 'Need reachability or minimum jumps?', answer: 'Jump Game: track maxReach. Jump Game II: track currentEnd and furthest.' },
    { question: 'Need to merge or schedule intervals?', answer: 'Merge Intervals: sort by start. Activity Selection: sort by end.' },
    { question: 'Need a valid circuit start?', answer: 'Gas Station: total surplus and tank reset.' },
    { question: 'Need maximum profit with deadlines?', answer: 'Job Sequencing: sort by profit, assign latest free slot.' },
    { question: 'Need to partition a string by character occurrences?', answer: 'Partition Labels: last occurrence defines boundaries.' },
    { question: 'Need to group into consecutive sequences?', answer: 'Hand of Straights: sort, take smallest remaining, consume k consecutive.' },
    { question: 'Need maximum value with divisible items?', answer: 'Fractional Knapsack: sort by value/weight ratio.' },
  ],
  commonMistakes: [
    { title: 'Greedy choice does not work everywhere', detail: '0/1 Knapsack, Coin Change (minimum coins with arbitrary denominations), and many DP problems cannot be solved greedily.' },
    { title: 'Forgetting to sort', detail: 'Most greedy patterns require sorting by the correct key (start, end, profit, ratio).' },
    { title: 'Not proving the greedy choice', detail: 'Before using greedy, verify the exchange argument or monotonicity property.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Jump Game', url: 'https://leetcode.com/problems/jump-game/' },
    { level: 'Medium', title: 'Jump Game II', url: 'https://leetcode.com/problems/jump-game-ii/' },
    { level: 'Medium', title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
    { level: 'Medium', title: 'Gas Station', url: 'https://leetcode.com/problems/gas-station/' },
    { level: 'Medium', title: 'Non-overlapping Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
    { level: 'Medium', title: 'Partition Labels', url: 'https://leetcode.com/problems/partition-labels/' },
    { level: 'Medium', title: 'Hand of Straights', url: 'https://leetcode.com/problems/hand-of-straights/' },
    { level: 'Medium', title: 'Maximum Units on a Truck', url: 'https://leetcode.com/problems/maximum-units-on-a-truck/' },
  ],
  quickRevision: [
    'Greedy = local optimum at each step.',
    'Sort by the right key: start, end, profit, ratio, last occurrence.',
    'Prove exchange argument before trusting greedy.',
    'When items are indivisible, greedy usually fails → DP.',
  ],
};