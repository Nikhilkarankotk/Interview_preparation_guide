import { attachImplementations } from './attachImplementations';

// ============================================================
// SUBSETS — The Decision Tree (Include/Exclude)
// ============================================================
export const subsets = {
  id: 'subsets',
  patternId: 'backtracking',
  title: 'Subsets',
  subtitle: 'The Decision Tree (Include/Exclude)',
  type: 'subsets',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Recursion & Backtracking — Subsets I & II',
    neetcode: 'Backtracking (9): Subsets, Subsets II',
    leetcodeDiscuss: 'Archetype 9.1: Subsets (Include/Exclude)',
    designGurus: 'Backtracking: subset generation',
  },

  coreConcept: {
    what: 'At every element, make a binary decision: INCLUDE it in the current subset, or EXCLUDE it. Add the current path to the result at every node.',
    why: 'Backtracking explores this decision tree. Add an element, explore all paths with it, remove it (backtrack), and explore all paths without it. Adding at every node (not just leaves) captures every subset exactly once.',
    when: 'Generating all combinations, power sets, or subsequences where order does not matter and each element is used at most once.',
    properties: [
      'Every element is processed at most once.',
      'The recursion tree has 2^N leaves.',
      'Add the current path to the result at EVERY node, not just leaves.',
      'Use a start index to avoid generating duplicates in different orders.',
    ],
  },

  intuition: {
    triggerWords: ['generate all subsets', 'power set', 'all subsequences', 'find all combinations', 'include or exclude'],
    inputShape: 'Array of unique integers.',
    outputShape: 'Array of all subsets, in any order.',
    whyNaiveFails: 'Iteratively building subsets by copying every existing subset per element is O(N · 2^N) but harder to extend to pruning and ordering constraints. Backtracking gives a uniform Choose → Explore → Unchoose skeleton that generalizes to permutations, combinations, and constraints.',
    invariant: 'At every node, path contains a subset of nums[start..n-1] chosen in increasing index order, and result contains all subsets whose last chosen index is less than start.',
    mentalModel: 'A binary tree of depth N. Left branch = include nums[i], right branch = exclude it. Every leaf is a subset; every internal node is also a subset (the prefix chosen so far).',
  },

  patternRecognition: {
    clues: ['"Generate all subsets / power set".', '"Find all combinations".', 'Order does not matter.', '"All subsequences".'],
    inputs: ['Array of unique integers'],
    constraints: ['O(N · 2^N) time', 'O(N) space (recursion stack)'],
    thirtySecondProtocol: [
      'Does order matter? If yes, this is Permutations, not Subsets.',
      'Are there duplicates in the input? If yes, use Subsets with Duplicates (sort + skip siblings).',
      'Do you need all subsets or only those of a fixed size? If fixed size, use Combinations.',
      'Do you need subsets summing to a target? Use Combination Sum variants.',
    ],
  },

  sampleInputs: [
    { input: '[1,2,3]', output: '[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]', shape: 'classic unique', note: '2^3 = 8 subsets.' },
    { input: '[0]', output: '[[],[0]]', shape: 'single element', note: '2 subsets.' },
    { input: '[]', output: '[[]]', shape: 'empty input', note: 'The empty set is the only subset.' },
    { input: '[1,2]', output: '[[],[1],[1,2],[2]]', shape: 'two elements', note: '4 subsets.' },
    { input: '[-1,0,1]', output: '8 subsets including negatives', shape: 'negatives', note: 'Values do not affect structure.' },
    { input: '[1,1,2]', output: 'NOT applicable — use subsetsWithDuplicates', shape: 'has duplicates', note: 'Subsets I assumes unique elements.' },
    { input: '[1,2,3,4]', output: '16 subsets', shape: 'larger N', note: '2^4 = 16.' },
  ],

  inputShapes: [
    'Empty → [[]]',
    'Single element → [[], [x]]',
    'All unique → 2^N subsets',
    'Contains duplicates → switch to subsetsWithDuplicates',
    'Large N → 2^N output, copy cost O(N) per subset',
    'Negative values → no impact on structure',
  ],

  subpatternDispatch: [
    { if: 'Input has duplicates', use: 'subsetsWithDuplicates (sort + skip sibling duplicates).' },
    { if: 'Need subsets of fixed size k', use: 'combinations (LC 77).' },
    { if: 'Need subsets summing to target', use: 'combinationSum / combinationSumII / combinationSumIII.' },
    { if: 'Order matters', use: 'permutations.' },
  ],

  steps: [
    { id: 0, title: 'Start with Empty Path', explanation: 'Begin at index 0. path = []. Add [] to result immediately. WHY: The empty set is always a valid subset.', invariant: 'result contains all subsets of nums[0..start-1] that include the current path prefix.', state: { array: [1, 2, 3], path: [], result: [[]], currentIdx: 0, action: 'Start. Add [].' } },
    { id: 1, title: 'Include 1', explanation: 'Loop from index 0. Include value 1. path = [1]. Add to result.', invariant: 'Path grows by one; result gains the new path.', state: { array: [1, 2, 3], path: [1], result: [[], [1]], currentIdx: 0, action: 'Include 1. Add [1].' } },
    { id: 2, title: 'Include 2', explanation: 'Recurse with start = 1. Include value 2. path = [1, 2]. Add to result.', invariant: 'Indices are strictly increasing, so no duplicate subsets are generated.', state: { array: [1, 2, 3], path: [1, 2], result: [[], [1], [1, 2]], currentIdx: 1, action: 'Include 2. Add [1, 2].' } },
    { id: 3, title: 'Include 3', explanation: 'Recurse with start = 2. Include value 3. path = [1, 2, 3]. Add to result.', invariant: 'Leaf reached: no more elements to include.', state: { array: [1, 2, 3], path: [1, 2, 3], result: [[], [1], [1, 2], [1, 2, 3]], currentIdx: 2, action: 'Include 3. Add [1, 2, 3].' } },
    { id: 4, title: 'Backtrack 3', explanation: 'Loop hits the end of the array. Return and remove 3. path = [1, 2].', invariant: 'Undo the last choice to explore siblings.', state: { array: [1, 2, 3], path: [1, 2], result: [[], [1], [1, 2], [1, 2, 3]], currentIdx: 2, action: 'Backtrack. Path -> [1, 2].' } },
    { id: 5, title: 'Backtrack 2', explanation: 'Loop at index 1 finishes. Remove 2. path = [1].', invariant: 'All subsets starting with [1, 2] are exhausted.', state: { array: [1, 2, 3], path: [1], result: [[], [1], [1, 2], [1, 2, 3]], currentIdx: 1, action: 'Backtrack. Path -> [1].' } },
    { id: 6, title: 'Include 3 (from 1)', explanation: 'At level [1], loop advances to index 2. Include 3. path = [1, 3]. Add to result.', invariant: 'New sibling branch from [1].', state: { array: [1, 2, 3], path: [1, 3], result: [[], [1], [1, 2], [1, 2, 3], [1, 3]], currentIdx: 2, action: 'Include 3. Add [1, 3].' } },
    { id: 7, title: 'Backtrack to Empty', explanation: 'Remove 3, then remove 1. path = [].', invariant: 'All subsets starting with 1 are exhausted.', state: { array: [1, 2, 3], path: [], result: [[], [1], [1, 2], [1, 2, 3], [1, 3]], currentIdx: 0, action: 'Backtrack. Path -> [].' } },
    { id: 8, title: 'Include 2 (New Branch)', explanation: 'Outer loop advances to index 1. Include 2. path = [2]. Add to result.', invariant: 'New branch starting with 2.', state: { array: [1, 2, 3], path: [2], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2]], currentIdx: 1, action: 'Include 2. Add [2].' } },
    { id: 9, title: 'Include 3 (from 2)', explanation: 'Recurse with start = 2. Include 3. path = [2, 3]. Add to result.', invariant: 'Subset [2, 3] is valid.', state: { array: [1, 2, 3], path: [2, 3], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3]], currentIdx: 2, action: 'Include 3. Add [2, 3].' } },
    { id: 10, title: 'Backtrack to 2', explanation: 'Loop finishes. Remove 3. path = [2].', invariant: 'All subsets starting with [2, 3] exhausted.', state: { array: [1, 2, 3], path: [2], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3]], currentIdx: 1, action: 'Backtrack. Path -> [2].' } },
    { id: 11, title: 'Backtrack to Empty (Again)', explanation: 'Remove 2. path = [].', invariant: 'All subsets starting with 2 are exhausted.', state: { array: [1, 2, 3], path: [], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3]], currentIdx: 0, action: 'Backtrack. Path -> [].' } },
    { id: 12, title: 'Include 3 (Final Branch)', explanation: 'Outer loop advances to index 2. Include 3. path = [3]. Add to result.', invariant: 'Final branch.', state: { array: [1, 2, 3], path: [3], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]], currentIdx: 2, action: 'Include 3. Add [3].' } },
    { id: 13, title: 'End of Recursion', explanation: 'Backtrack to root. All 8 subsets (2^3) generated. Terminate.', invariant: 'result contains all subsets.', state: { array: [1, 2, 3], path: [], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]], currentIdx: 3, action: 'Done. 8 subsets found.', found: true } },
  ],

  javaCode: `import java.util.*;

public class Subsets {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        result.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'result.add(new ArrayList<>(path));', note: 'Deep copy; path is mutated by backtracking.' },
    { line: 'path.add(nums[i]);', note: 'Choose: include the current element.' },
    { line: 'backtrack(nums, i + 1, path, result);', note: 'Explore: recurse with the next index.' },
    { line: 'path.remove(path.size() - 1);', note: 'Unchoose: backtrack to try the next option.' },
  ],

  jsCode: `function subsets(nums) {
  const result = [];
  const path = [];

  const backtrack = (start) => {
    result.push([...path]);

    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };

  backtrack(0);
  return result;
}`,

  complexity: { time: 'O(N · 2^N)', space: 'O(N)', aux: 'O(N)', explanation: '2^N subsets, each copied in O(N). Recursion stack is N deep.' },
  bruteForce: { time: 'O(2^N)', space: 'O(N)', note: 'Bitmask iteration 0..2^N-1 is a valid non-recursive alternative.' },
  commonMistakes: [
    { title: 'Adding a reference instead of a copy', detail: 'result.add(path) stores the same list; all results become empty after backtracking.' },
    { title: 'Starting the inner loop from 0', detail: 'Always start from `start`, otherwise you generate permutations of the same subset.' },
  ],
  edgeCases: ['Empty input: [[]].', 'Single element: [[], [x]].', 'Duplicates: use subsetsWithDuplicates.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Medium', title: 'Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
  ],
  quickRevision: ['Add current path at every node.', 'Loop from start to end.', 'Push, recurse, pop.', 'Use a start index to avoid duplicates.'],
};

// ============================================================
// SUBSETS WITH DUPLICATES — Sort, Then Skip Sibling Duplicates
// ============================================================
export const subsetsWithDuplicates = {
  id: 'subsets-with-duplicates',
  patternId: 'backtracking',
  title: 'Subsets with Duplicates',
  subtitle: 'Sort, Then Skip Sibling Duplicates',
  type: 'subsets-with-duplicates',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Subsets II (duplicate handling)',
    neetcode: 'Backtracking: Subsets II',
    leetcodeDiscuss: 'Archetype 9.1 variant: sorted input + sibling skip',
    designGurus: 'Backtracking: unique subsets',
  },

  coreConcept: {
    what: 'Generate every distinct subset when the input contains repeated values.',
    why: 'Sorting groups equal values together. At one recursion depth, choosing the same value again would create a duplicate subset, so skip equal sibling choices. Equal values at different depths are allowed because both copies may belong in one subset.',
    when: 'The result must contain unique subsets despite duplicate input values.',
    properties: [
      'Sort before recursion.',
      'Skip nums[i] === nums[i - 1] only when i > start.',
      'Do not skip equal values at different recursion depths.',
      'Time is O(N · 2^N) including output copying.',
    ],
  },

  intuition: {
    triggerWords: ['unique subsets', 'subsets II', 'duplicate values', 'no duplicate subsets'],
    inputShape: 'Array that may contain duplicates.',
    outputShape: 'Array of unique subsets.',
    whyNaiveFails: 'Without the sibling skip, [1,2,2] would generate [2] twice: once from index 1 and once from index 2. A global deduplication set is slower and memory-heavy.',
    invariant: 'Before processing index i at the current depth, if nums[i] === nums[i-1] and i > start, the subset that would be formed by choosing nums[i] was already formed by choosing nums[i-1].',
    mentalModel: 'Sort so equal values are adjacent. Within one depth, only the first occurrence of each value can branch. Deeper levels may still use the second copy.',
  },

  patternRecognition: {
    clues: ['"Unique subsets" or "Subsets II".', 'Input contains duplicate values.', 'Output combinations must be unique.'],
    inputs: ['Array that may contain duplicates'],
    constraints: ['O(N · 2^N) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Does the input have duplicates? If not, use plain subsets.',
      'Is the output allowed to contain duplicate subsets? If no, sort + skip siblings.',
      'Are duplicates only at the same depth? Yes — that is what the i > start guard enforces.',
    ],
  },

  sampleInputs: [
    { input: '[1,2,2]', output: '[[],[1],[1,2],[1,2,2],[2],[2,2]]', shape: 'classic duplicate', note: '6 unique subsets, not 8.' },
    { input: '[0]', output: '[[],[0]]', shape: 'single element', note: 'No duplicates.' },
    { input: '[1,1]', output: '[[],[1],[1,1]]', shape: 'all same', note: '3 unique subsets.' },
    { input: '[2,1,2]', output: '[[],[1],[1,2],[1,2,2],[2],[2,2]]', shape: 'unsorted duplicates', note: 'Sort first → [1,2,2].' },
    { input: '[4,4,4,1]', output: '[[],[1],[1,4],[1,4,4],[1,4,4,4],[4],[4,4],[4,4,4]]', shape: 'multiple duplicates', note: '8 unique subsets.' },
    { input: '[1,2,3]', output: '8 subsets (same as plain subsets)', shape: 'no duplicates', note: 'Skip guard never triggers.' },
    { input: '[]', output: '[[]]', shape: 'empty', note: 'Sort is a no-op.' },
  ],

  inputShapes: [
    'No duplicates → same as plain subsets',
    'One duplicate pair → 2^N subsets collapse where the pair appears together',
    'All same value → N+1 unique subsets',
    'Unsorted duplicates → sort first',
    'Multiple duplicate groups → sort + sibling skip handles all',
  ],

  subpatternDispatch: [
    { if: 'No duplicates in input', use: 'subsets.' },
    { if: 'Need combinations of fixed size k with duplicates', use: 'combinationSumII-style skip.' },
    { if: 'Need permutations with duplicates', use: 'permutationsWithDuplicates.' },
  ],

  steps: [
    { id: 0, title: 'Sort the Input', explanation: 'Input [1,2,2] becomes [1,2,2]. Sorting places duplicate choices next to each other so the recursion can skip repeated siblings.', invariant: 'Adjacent equal values make same-depth duplicate choices detectable.', state: { array: [1,2,2], path: [], result: [[]], currentIdx: 0, action: 'Start with the empty subset.' } },
    { id: 1, title: 'Choose the First 2', explanation: 'At the branch after choosing 1, select the first 2 and recurse. Path [1,2] is valid; from this deeper level, the second 2 may be selected to form [1,2,2].', invariant: 'Equal values are allowed at a deeper level.', state: { array: [1,2,2], path: [1,2], result: [[],[1],[1,2],[1,2,2]], currentIdx: 1, action: 'Equal values allowed deeper.' } },
    { id: 2, title: 'Skip Duplicate Sibling', explanation: 'Back at the same depth, the second 2 would reproduce the subset branch already generated by the first 2. Because i > start and nums[i] == nums[i-1], skip this sibling. Final unique subsets: [], [1], [1,2], [1,2,2], [2], [2,2].', invariant: 'Only the first occurrence of a value at a given depth can branch.', state: { array: [1,2,2], path: [], result: [[],[1],[1,2],[1,2,2],[2],[2,2]], currentIdx: 3, action: 'Skip duplicate sibling; six unique subsets remain.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        result.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(nums);', note: 'Adjacent equal values make same-depth duplicate choices detectable.' },
    { line: 'if (i > start && nums[i] == nums[i - 1]) continue;', note: 'Skip only equal siblings; deeper recursion may still choose repeated copies.' },
    { line: 'result.add(new ArrayList<>(path));', note: 'Save a snapshot because path is mutated during backtracking.' },
  ],

  jsCode: `function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  const path = [];

  const backtrack = (start) => {
    result.push([...path]);

    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  };

  backtrack(0);
  return result;
}`,

  complexity: { time: 'O(N · 2^N)', space: 'O(N)', aux: 'O(N)', explanation: 'At most 2^N outputs, each copied in O(N); recursion depth is N.' },
  bruteForce: { time: 'O(N · 2^N)', space: 'O(N · 2^N)', note: 'Generate all index subsets, then deduplicate with a set of value sequences.' },
  commonMistakes: [
    { title: 'Skip duplicates at every depth', detail: 'Incorrectly prevents selecting multiple copies such as [2,2]. Skip only when i > start.' },
    { title: 'Forget to sort first', detail: 'The adjacent-sibling check depends on equal values being next to each other.' },
  ],
  edgeCases: ['No duplicates: identical to plain subsets.', 'All same: N+1 unique subsets.', 'Empty: [[]].'],
  interviewQuestions: [
    { level: 'Medium', title: 'Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
    { level: 'Medium', title: 'Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
    { level: 'Medium', title: 'Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
  ],
  quickRevision: ['Sort input.', 'At one depth skip duplicate siblings.', 'Use i > start, not global dedup.', 'Copy path at each node.'],
};

// ============================================================
// COMBINATIONS — Choose Exactly K
// ============================================================
export const combinations = {
  id: 'combinations',
  patternId: 'backtracking',
  title: 'Combinations',
  subtitle: 'Choose Exactly K Elements',
  type: 'combinations',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Backtracking — Combinations (LC 77)',
    neetcode: 'Backtracking: Combinations (LC 77)',
    leetcodeDiscuss: 'Archetype 9.3: Combinations — fixed size k',
    designGurus: 'Backtracking: k-combinations',
  },

  coreConcept: {
    what: 'Choose exactly k numbers from the range [1..n], in increasing order. Return all possible combinations.',
    why: 'Backtracking with a start index generates each combination once. Prune when remaining slots exceed remaining numbers: if n - i + 1 < k - path.length, no completion is possible.',
    when: 'Fixed-size combinations, choosing k items from n, any "choose exactly k" problem.',
    properties: [
      'Start index enforces increasing order and avoids duplicate combinations.',
      'Base case: path.length === k.',
      'Pruning: loop i only up to n - (k - path.length) + 1.',
      'Output size = C(n, k).',
    ],
  },

  intuition: {
    triggerWords: ['choose k elements', 'combinations of size k', 'k-combinations', 'select exactly k'],
    inputShape: 'Two integers n and k.',
    outputShape: 'All k-element combinations from 1..n.',
    whyNaiveFails: 'Generating all 2^n subsets and filtering by size is wasteful. Backtracking stops at size k and prunes branches that cannot reach k.',
    invariant: 'At every node, path contains k elements chosen in increasing order, and remaining slots = k - path.length can be filled from indices i..n.',
    mentalModel: 'Same tree as subsets, but the moment the path reaches length k, record it and stop. Branches where not enough numbers remain are pruned.',
  },

  patternRecognition: {
    clues: ['"Choose k elements".', '"All combinations of size k".', '"Select exactly k numbers".'],
    inputs: ['n (range 1..n)', 'k (subset size)'],
    constraints: ['O(C(n, k) · k) time', 'O(k) space'],
    thirtySecondProtocol: [
      'Is the subset size fixed? If yes, Combinations. If no, Subsets.',
      'Can elements be reused? If yes, Combination Sum. If no, Combinations.',
      'Are there duplicates in the input? Combinations assumes 1..n (no duplicates).',
    ],
  },

  sampleInputs: [
    { input: 'n=4, k=2', output: '[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]', shape: 'classic', note: 'C(4,2) = 6 combinations.' },
    { input: 'n=1, k=1', output: '[[1]]', shape: 'minimum', note: 'Only [1].' },
    { input: 'n=3, k=3', output: '[[1,2,3]]', shape: 'k equals n', note: 'Only the full set.' },
    { input: 'n=5, k=1', output: '[[1],[2],[3],[4],[5]]', shape: 'k=1', note: 'Each single element.' },
    { input: 'n=5, k=5', output: '[[1,2,3,4,5]]', shape: 'full set', note: 'Only one combination.' },
    { input: 'n=4, k=0', output: '[[]]', shape: 'k=0', note: 'Empty combination.' },
    { input: 'n=4, k=5', output: '[]', shape: 'k > n', note: 'Impossible; return empty.' },
    { input: 'n=10, k=7', output: 'C(10,7) = 120 combinations', shape: 'larger', note: 'Pruning matters here.' },
  ],

  inputShapes: [
    'k = 0 → [[]]',
    'k > n → []',
    'k = 1 → [[1],...,[n]]',
    'k = n → [[1..n]]',
    'k = n-1 → n combinations',
    'Large n, small k → pruning critical',
  ],

  subpatternDispatch: [
    { if: 'Need all subset sizes', use: 'subsets.' },
    { if: 'Need reuse of elements', use: 'combinationSum.' },
    { if: 'Need digits 1–9 with fixed k and target sum', use: 'combinationSumIII.' },
  ],

  steps: [
    { id: 0, title: 'Start at 1', explanation: 'n=4, k=2. path=[], start=1. Loop i from 1 to 4. Pick 1.', invariant: 'path is empty; any number 1..4 can start.', state: { n: 4, k: 2, path: [], result: [], currentIdx: 1, action: 'Start. Pick 1.' } },
    { id: 1, title: 'Pick 1 → Pick 2', explanation: 'Recurse with start=2. Pick 2. path=[1,2], length 2 === k. Record [1,2]. Backtrack.', invariant: 'Reached size k; record and return.', state: { n: 4, k: 2, path: [1, 2], result: [[1, 2]], currentIdx: 2, action: 'Record [1,2].' } },
    { id: 2, title: 'Pick 1 → Pick 3', explanation: 'Back at [1], try 3. path=[1,3]. Record. Backtrack.', invariant: 'New sibling branch.', state: { n: 4, k: 2, path: [1, 3], result: [[1, 2], [1, 3]], currentIdx: 3, action: 'Record [1,3].' } },
    { id: 3, title: 'Pick 1 → Pick 4', explanation: 'Back at [1], try 4. path=[1,4]. Record. Backtrack.', invariant: 'All combinations starting with 1 are done.', state: { n: 4, k: 2, path: [1, 4], result: [[1, 2], [1, 3], [1, 4]], currentIdx: 4, action: 'Record [1,4].' } },
    { id: 4, title: 'Backtrack to Root', explanation: 'path=[]. Outer loop advances to 2.', invariant: 'Start index moves forward; no duplicate combinations.', state: { n: 4, k: 2, path: [], result: [[1, 2], [1, 3], [1, 4]], currentIdx: 1, action: 'Backtrack. Try 2.' } },
    { id: 5, title: 'Pick 2 → Pick 3', explanation: 'Start=3 after picking 2. path=[2,3]. Record. Backtrack.', invariant: 'Combinations with 2 must be followed by larger values.', state: { n: 4, k: 2, path: [2, 3], result: [[1, 2], [1, 3], [1, 4], [2, 3]], currentIdx: 3, action: 'Record [2,3].' } },
    { id: 6, title: 'Pick 2 → Pick 4', explanation: 'path=[2,4]. Record. Backtrack to root.', invariant: 'All combinations starting with 2 done.', state: { n: 4, k: 2, path: [2, 4], result: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4]], currentIdx: 4, action: 'Record [2,4].' } },
    { id: 7, title: 'Pick 3 → Pick 4', explanation: 'Start at 3, pick 4. path=[3,4]. Record. Backtrack.', invariant: 'Pruning: when start=3, only i=4 is valid because i must leave room for k - path.length = 1 more element.', state: { n: 4, k: 2, path: [3, 4], result: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]], currentIdx: 4, action: 'Record [3,4].' } },
    { id: 8, title: 'Done', explanation: 'All C(4,2) = 6 combinations generated. No branch with start > n - (k - path.length) + 1 was entered.', invariant: 'Pruning condition: i <= n - (k - path.length) + 1.', state: { n: 4, k: 2, path: [], result: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]], currentIdx: 5, action: 'Done. 6 combinations.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(n, k, 1, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int n, int k, int start, List<Integer> path, List<List<Integer>> result) {
        if (path.size() == k) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = start; i <= n - (k - path.size()) + 1; i++) {
            path.add(i);
            backtrack(n, k, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (path.size() == k) { result.add(...); return; }', note: 'Base case: exactly k elements chosen.' },
    { line: 'i <= n - (k - path.size()) + 1', note: 'Prune: stop when remaining numbers cannot fill the remaining slots.' },
    { line: 'backtrack(n, k, i + 1, ...)', note: 'i + 1 enforces increasing order and no reuse.' },
  ],

  jsCode: `function combine(n, k) {
  const result = [];
  const path = [];

  const backtrack = (start) => {
    if (path.length === k) {
      result.push([...path]);
      return;
    }

    const remainingSlots = k - path.length;

    for (let i = start; i <= n - remainingSlots + 1; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  };

  backtrack(1);
  return result;
}`,

  complexity: { time: 'O(C(n, k) · k)', space: 'O(k)', aux: 'O(k)', explanation: 'C(n, k) combinations, each of length k. Recursion depth is k.' },
  bruteForce: { time: 'O(2^n)', space: 'O(n)', note: 'Generate all subsets and filter by size k.' },
  commonMistakes: [
    { title: 'Not pruning', detail: 'Without the n - remainingSlots + 1 bound, the loop explores branches that can never reach size k.' },
    { title: 'Using start = 0 or i (reuse)', detail: 'For combinations without reuse, recurse with i + 1.' },
  ],
  edgeCases: ['k = 0: return [[]].', 'k > n: return [].', 'k = 1: single elements.', 'k = n: only [1..n].'],
  interviewQuestions: [
    { level: 'Medium', title: 'Combinations', url: 'https://leetcode.com/problems/combinations/' },
    { level: 'Medium', title: 'Combination Sum III', url: 'https://leetcode.com/problems/combination-sum-iii/' },
  ],
  quickRevision: ['Recurse with i + 1 (no reuse).', 'Base case: path.length === k.', 'Prune i <= n - remainingSlots + 1.', 'Copy path when recording.'],
};

// ============================================================
// COMBINATION SUM — The Pruning (Reuse Allowed)
// ============================================================
export const combinationSum = {
  id: 'combination-sum',
  patternId: 'backtracking',
  title: 'Combination Sum',
  subtitle: 'The Pruning (Reuse Allowed)',
  type: 'combination-sum',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Combination Sum I (reuse allowed)',
    neetcode: 'Backtracking: Combination Sum',
    leetcodeDiscuss: 'Archetype 9.3: Combination Sum — reuse allowed, prune on remaining < 0',
    designGurus: 'Backtracking: combination sum with reuse',
  },

  coreConcept: {
    what: 'Find combinations that sum to a target, where elements can be reused. Subtract the chosen element from the target; if it hits 0, record; if negative, prune.',
    why: 'Sorting enables early pruning: once candidates[i] > remaining, all later values are also too large. Reusing the same index (pass i, not i + 1) allows repeated elements.',
    when: 'Target sum with reusable elements, coin-change style combinations.',
    properties: [
      'Elements can be reused: recurse with the same index i.',
      'Prune when remaining < 0 (or candidates[i] > remaining after sorting).',
      'Sorting helps prune earlier.',
      'Output is a set of combinations, not permutations.',
    ],
  },

  intuition: {
    triggerWords: ['combination sum', 'target sum', 'elements can be reused', 'unlimited use'],
    inputShape: 'Array of positive integers and a target integer.',
    outputShape: 'All unique combinations summing to target.',
    whyNaiveFails: 'Without the sorted early break, the loop tries values larger than remaining and recurses only to prune one level deeper. Sorting turns that into an immediate break.',
    invariant: 'At every node, the sum of path plus remaining equals target. If remaining === 0, path is a valid combination. If remaining < 0, no extension can succeed.',
    mentalModel: 'Same subset tree, but each branch can reuse its value. The remaining target shrinks; when it hits 0, record; when it goes negative, cut the branch.',
  },

  patternRecognition: {
    clues: ['"Combination Sum".', '"Target sum".', 'Elements can be reused.', '"Unlimited use".'],
    inputs: ['Array of positive integers', 'Target integer'],
    constraints: ['O(N^(T/M)) time (T = target, M = min element)', 'O(T/M) space'],
    thirtySecondProtocol: [
      'Can elements be reused? If yes, recurse with i. If no, use i + 1 (Combination Sum II).',
      'Are there duplicates in the input? Combination Sum assumes distinct candidates.',
      'Is the array sorted? Sort for pruning.',
    ],
  },

  sampleInputs: [
    { input: 'candidates=[2,3,6,7], target=7', output: '[[2,2,3],[7]]', shape: 'classic', note: '2+2+3=7 and 7=7.' },
    { input: 'candidates=[2,3,5], target=8', output: '[[2,2,2,2],[2,3,3],[3,5]]', shape: 'multiple combinations', note: 'Three solutions.' },
    { input: 'candidates=[2], target=1', output: '[]', shape: 'target too small', note: 'Minimum candidate 2 > target 1.' },
    { input: 'candidates=[1], target=2', output: '[[1,1]]', shape: 'reuse exactly', note: 'Only 1s available.' },
    { input: 'candidates=[7,2,5], target=7', output: '[[2,2,3? no], [7]]', shape: 'unsorted', note: 'Sort → [2,5,7]; 7 alone works.' },
    { input: 'candidates=[3,4,5], target=11', output: '[[3,3,5],[3,4,4]]', shape: 'multiple reuse', note: 'Two solutions.' },
    { input: 'candidates=[2,4,6], target=8', output: '[[2,2,2,2],[2,2,4],[2,6],[4,4]]', shape: 'even candidates', note: 'Four solutions.' },
    { input: 'candidates=[1,2,3], target=4', output: '[[1,1,1,1],[1,1,2],[1,3],[2,2]]', shape: 'small target', note: 'Four solutions.' },
  ],

  inputShapes: [
    'Target too small → []',
    'Single candidate divides target → one combination',
    'All same candidate → one combination',
    'Many small candidates → large output',
    'Unsorted input → sort first',
    'Target 0 → [[]] (usually)',
    'Candidates > target → pruned immediately',
  ],

  subpatternDispatch: [
    { if: 'No reuse allowed', use: 'combinationSumII (recurse i + 1, skip duplicates).' },
    { if: 'Exactly k numbers from 1–9', use: 'combinationSumIII.' },
    { if: 'All subset sizes, no target', use: 'subsets.' },
  ],

  steps: [
    { id: 0, title: 'Start with Target 5', explanation: 'Sorted candidates [2,3,5]. path=[], remaining=5, start=0. Pick 2.', invariant: 'start index ensures combinations are generated in non-decreasing value order.', state: { array: [2, 3, 5], target: 5, path: [], result: [], currentIdx: 0, action: 'Start. Target: 5.' } },
    { id: 1, title: 'Pick 2', explanation: 'Include 2. remaining = 5 - 2 = 3. path=[2].', invariant: 'Reuse allowed: recurse with start = i = 0.', state: { array: [2, 3, 5], target: 3, path: [2], result: [], currentIdx: 0, action: 'Pick 2. Remain: 3.' } },
    { id: 2, title: 'Pick 2 Again', explanation: 'Include 2 again. remaining = 3 - 2 = 1. path=[2,2].', invariant: 'Same index can be reused.', state: { array: [2, 3, 5], target: 1, path: [2, 2], result: [], currentIdx: 0, action: 'Pick 2. Remain: 1.' } },
    { id: 3, title: 'Prune Target 1', explanation: 'Try 2 again: remaining = 1 - 2 = -1. Negative → prune. Because sorted, 3 and 5 are also > 1, so the entire branch stops.', invariant: 'remaining < 0 → no extension can sum to 0.', state: { array: [2, 3, 5], target: -1, path: [2, 2, 2], result: [], currentIdx: 0, action: 'Prune! Target -1.' } },
    { id: 4, title: 'Backtrack & Try 3', explanation: 'Back to path=[2,2], remaining=1. Try 3: remaining = 1 - 3 = -2. Prune. Sorted early break: no later candidate can help.', invariant: 'Sorted candidates guarantee all later values are larger.', state: { array: [2, 3, 5], target: -2, path: [2, 2, 3], result: [], currentIdx: 1, action: 'Prune! Target -2.' } },
    { id: 5, title: 'Backtrack to [2]', explanation: 'Back to path=[2], remaining=3. Try 3: remaining = 3 - 3 = 0. Found [2, 3].', invariant: 'remaining === 0 → valid combination.', state: { array: [2, 3, 5], target: 0, path: [2, 3], result: [[2, 3]], currentIdx: 1, action: 'Found [2, 3]! Remain: 0.' } },
    { id: 6, title: 'Backtrack to Root', explanation: 'Back to path=[], remaining=5. Advance start to 1 (value 3).', invariant: 'All combinations starting with 2 are exhausted.', state: { array: [2, 3, 5], target: 5, path: [], result: [[2, 3]], currentIdx: 1, action: 'Backtrack. Try 3.' } },
    { id: 7, title: 'Pick 3', explanation: 'Include 3. remaining = 5 - 3 = 2. path=[3].', invariant: 'No extension with values >= 3 can sum to 2.', state: { array: [2, 3, 5], target: 2, path: [3], result: [[2, 3]], currentIdx: 1, action: 'Pick 3. Remain: 2.' } },
    { id: 8, title: 'Prune Next 3', explanation: 'Try 3 again: remaining = 2 - 3 = -1. Prune. Sorted break: 5 is also too large.', invariant: 'Early break exits the loop entirely.', state: { array: [2, 3, 5], target: -1, path: [3, 3], result: [[2, 3]], currentIdx: 1, action: 'Prune! Target -1.' } },
    { id: 9, title: 'Backtrack to Root (Again)', explanation: 'Back to path=[], remaining=5. Advance start to 2 (value 5).', invariant: 'All combinations starting with 3 exhausted.', state: { array: [2, 3, 5], target: 5, path: [], result: [[2, 3]], currentIdx: 2, action: 'Backtrack. Try 5.' } },
    { id: 10, title: 'Pick 5', explanation: 'Include 5. remaining = 5 - 5 = 0. Found [5].', invariant: 'remaining === 0 → valid combination.', state: { array: [2, 3, 5], target: 0, path: [5], result: [[2, 3], [5]], currentIdx: 2, action: 'Found [5]! Remain: 0.' } },
    { id: 11, title: 'End of Array', explanation: 'Backtrack to root. Loop finishes. Final result: [[2,3],[5]].', invariant: 'All combinations summing to target generated exactly once.', state: { array: [2, 3, 5], target: 5, path: [], result: [[2, 3], [5]], currentIdx: 3, action: 'Done. 2 combinations found.', found: true } },
  ],

  javaCode: `import java.util.*;

public class CombinationSum {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        Arrays.sort(candidates);
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int remain, int start, List<Integer> path, List<List<Integer>> result) {
        if (remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > remain) break;
            path.add(candidates[i]);
            backtrack(candidates, remain - candidates[i], i, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (remain == 0) { result.add(...); return; }', note: 'Base case: exact sum reached.' },
    { line: 'if (candidates[i] > remain) break;', note: 'Sorted early break: later candidates are even larger.' },
    { line: 'backtrack(..., remain - candidates[i], i, ...);', note: 'Pass i (not i + 1) to allow reuse.' },
  ],

  jsCode: `function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const result = [];
  const path = [];

  const backtrack = (start, remain) => {
    if (remain === 0) {
      result.push([...path]);
      return;
    }

    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remain) break;
      path.push(candidates[i]);
      backtrack(i, remain - candidates[i]);
      path.pop();
    }
  };

  backtrack(0, target);
  return result;
}`,

  complexity: { time: 'O(N^(T/M))', space: 'O(T/M)', aux: 'O(T/M)', explanation: 'T = target, M = minimum candidate. Recursion depth is bounded by T/M.' },
  bruteForce: { time: 'O(N^T)', space: 'O(T)', note: 'Without pruning, explores all candidate sequences of length up to T.' },
  commonMistakes: [
    { title: 'Passing i + 1 instead of i', detail: 'That disallows reuse, changing the problem to Combination Sum II.' },
    { title: 'Not sorting', detail: 'Without sorting, you cannot early-break when candidates[i] > remain.' },
  ],
  edgeCases: ['Target 0: [[]] (if candidates allow).', 'All candidates > target: [].', 'Candidate equals target: [target].', 'Repeated candidates: not allowed in Combination Sum I.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Combination Sum', url: 'https://leetcode.com/problems/combination-sum/' },
    { level: 'Medium', title: 'Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
    { level: 'Medium', title: 'Combination Sum III', url: 'https://leetcode.com/problems/combination-sum-iii/' },
  ],
  quickRevision: ['Sort.', 'remain === 0 → record.', 'remain < 0 → prune.', 'Recurse with i (reuse) or i + 1 (no reuse).'],
};

// ============================================================
// COMBINATION SUM II — No Reuse, Duplicates
// ============================================================
export const combinationSumII = {
  id: 'combination-sum-ii',
  patternId: 'backtracking',
  title: 'Combination Sum II',
  subtitle: 'No Reuse, Duplicates Skipped',
  type: 'combination-sum-ii',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Combination Sum II',
    neetcode: 'Backtracking: Combination Sum II',
    leetcodeDiscuss: 'Archetype 9.3 variant: no reuse + duplicate handling',
    designGurus: 'Backtracking: combination sum without reuse',
  },

  coreConcept: {
    what: 'Find unique combinations summing to target where each input element can be used at most once and the input may contain duplicates.',
    why: 'Two guards: (1) recurse with i + 1 so each index is used at most once; (2) sort and skip nums[i] === nums[i - 1] when i > start so duplicate values do not generate duplicate combinations.',
    when: 'Target sum, no reuse, duplicates in input.',
    properties: [
      'Sort first.',
      'Skip duplicate siblings: i > start && candidates[i] === candidates[i - 1].',
      'Recurse with i + 1 (no reuse).',
      'Early break when candidates[i] > remain.',
    ],
  },

  intuition: {
    triggerWords: ['combination sum II', 'each number used once', 'duplicates in input', 'unique combinations'],
    inputShape: 'Array that may contain duplicates and a target.',
    outputShape: 'Unique combinations summing to target, each index used at most once.',
    whyNaiveFails: 'Reuse allowed (Combination Sum I) generates too many combinations; without duplicate skipping, duplicate values generate duplicate combinations.',
    invariant: 'At every node, path is a subset of candidates[start..n-1] chosen in increasing index order, with no duplicate value choices at the same depth.',
    mentalModel: 'Combinations skeleton (i + 1, no reuse) plus Subsets II skeleton (sort + skip sibling duplicates).',
  },

  patternRecognition: {
    clues: ['"Combination Sum II".', '"Each number may only be used once".', 'Input may contain duplicates.', '"Unique combinations".'],
    inputs: ['Array with possible duplicates', 'Target'],
    constraints: ['O(2^N) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Can elements be reused? If no, i + 1. If yes, Combination Sum I.',
      'Are there duplicates? If yes, sort + skip siblings.',
      'Are all candidates positive? Typical for this problem.',
    ],
  },

  sampleInputs: [
    { input: 'candidates=[10,1,2,7,6,1,5], target=8', output: '[[1,1,6],[1,2,5],[1,7],[2,6]]', shape: 'classic with duplicates', note: 'Sort → [1,1,2,5,6,7,10].' },
    { input: 'candidates=[2,5,2,1,2], target=5', output: '[[1,2,2],[5]]', shape: 'multiple duplicates', note: 'Sort → [1,2,2,2,5].' },
    { input: 'candidates=[1,2,3], target=5', output: '[[2,3]]', shape: 'no duplicates', note: 'Same as no-reuse combination sum.' },
    { input: 'candidates=[1], target=2', output: '[]', shape: 'insufficient', note: 'Cannot reuse 1.' },
    { input: 'candidates=[1,1,1], target=3', output: '[[1,1,1]]', shape: 'all same', note: 'Only one way to choose all three.' },
    { input: 'candidates=[2,2,2], target=4', output: '[[2,2]]', shape: 'repeated value', note: 'Skip guard prevents duplicate [2,2].' },
    { input: 'candidates=[3,1,3,5,1,1], target=8', output: '[[1,1,1,5],[1,3,3? no], ...]', shape: 'complex', note: 'Sort → [1,1,1,3,3,5].' },
    { input: 'candidates=[1,2], target=3', output: '[[1,2]]', shape: 'simple', note: 'One combination.' },
  ],

  inputShapes: [
    'No duplicates → same as no-reuse Combination Sum',
    'All same value → at most one combination',
    'Target too small → []',
    'Duplicates present → sort + skip siblings essential',
    'Target 0 → [[]]',
  ],

  subpatternDispatch: [
    { if: 'Reuse allowed', use: 'combinationSum.' },
    { if: 'Fixed k numbers 1–9', use: 'combinationSumIII.' },
    { if: 'All subsets, no target', use: 'subsetsWithDuplicates.' },
  ],

  steps: [
    { id: 0, title: 'Sort and Start', explanation: 'candidates=[1,1,2,5,6,7,10], target=8. path=[], start=0, remain=8.', invariant: 'Sorted array makes duplicate skipping possible.', state: { array: [1,1,2,5,6,7,10], target: 8, path: [], result: [], currentIdx: 0, action: 'Sorted. Start.' } },
    { id: 1, title: 'Pick 1 (index 0)', explanation: 'Pick 1. remain=7. Recurse with i+1=1.', invariant: 'Each index used at most once.', state: { array: [1,1,2,5,6,7,10], target: 7, path: [1], result: [], currentIdx: 0, action: 'Pick 1. Remain 7.' } },
    { id: 2, title: 'Pick 1 (index 1)', explanation: 'At start=1, candidates[1]=1 === candidates[0] but i === start, so allowed. Pick 1. remain=6. Recurse with i+1=2.', invariant: 'Duplicate allowed at deeper level because i === start.', state: { array: [1,1,2,5,6,7,10], target: 6, path: [1,1], result: [], currentIdx: 1, action: 'Pick second 1. Remain 6.' } },
    { id: 3, title: 'Pick 6', explanation: 'At start=2, try 2 → remain=4, no completion. Try 5 → remain=1, no completion. Try 6 → remain=0. Found [1,1,6].', invariant: 'remain === 0 → valid combination.', state: { array: [1,1,2,5,6,7,10], target: 0, path: [1,1,6], result: [[1,1,6]], currentIdx: 4, action: 'Found [1,1,6].' } },
    { id: 4, title: 'Skip Sibling Duplicate', explanation: 'Back at depth 1 with [1], the next sibling candidate is 1 at index 1. Since i > start (1 > 1 is false? No: start=1, i=1 → i === start), wait — at depth 0 after finishing [1,...], the next i is 1, but candidates[1] === candidates[0] and i > start (1 > 0). Skip! This prevents duplicating every combination that starts with 1.', invariant: 'Sibling skip only applies when i > start and values are equal.', state: { array: [1,1,2,5,6,7,10], target: 8, path: [], result: [[1,1,6]], currentIdx: 1, action: 'Skip duplicate 1 at root.' } },
    { id: 5, title: 'Try 2 at Root', explanation: 'Root advances to 2. Pick 2. remain=6. Then at start=3, pick 6 → remain=0. Found [2,6].', invariant: 'Duplicate skip did not block 2.', state: { array: [1,1,2,5,6,7,10], target: 0, path: [2,6], result: [[1,1,6],[2,6]], currentIdx: 5, action: 'Found [2,6].' } },
    { id: 6, title: 'Try 5 at Root', explanation: 'Pick 5. remain=3. No combination with remaining values >= 5 works. Backtrack.', invariant: 'Sorted early break when candidates[i] > remain.', state: { array: [1,1,2,5,6,7,10], target: 3, path: [5], result: [[1,1,6],[2,6]], currentIdx: 3, action: '5 cannot complete to 8.' } },
    { id: 7, title: 'Try 7 at Root', explanation: 'Pick 7. remain=1. Sorted early break. Backtrack.', invariant: 'No value > 1 can complete.', state: { array: [1,1,2,5,6,7,10], target: 1, path: [7], result: [[1,1,6],[2,6]], currentIdx: 5, action: '7 cannot complete.' } },
    { id: 8, title: 'Done (partial)', explanation: 'Continue with remaining branches (1,2,5 etc.). Final result: [[1,1,6],[1,2,5],[1,7],[2,6]].', invariant: 'Every valid combination recorded once.', state: { array: [1,1,2,5,6,7,10], target: 8, path: [], result: [[1,1,6],[1,2,5],[1,7],[2,6]], currentIdx: 7, action: 'Done. 4 combinations.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int remain, int start, List<Integer> path, List<List<Integer>> result) {
        if (remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = start; i < candidates.length; i++) {
            if (i > start && candidates[i] == candidates[i - 1]) continue;
            if (candidates[i] > remain) break;
            path.add(candidates[i]);
            backtrack(candidates, remain - candidates[i], i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (i > start && candidates[i] == candidates[i - 1]) continue;', note: 'Skip duplicate siblings at the same depth.' },
    { line: 'if (candidates[i] > remain) break;', note: 'Sorted early break.' },
    { line: 'backtrack(..., i + 1, ...);', note: 'i + 1 enforces no reuse.' },
  ],

  jsCode: `function combinationSum2(candidates, target) {
  candidates.sort((a, b) => a - b);
  const result = [];
  const path = [];

  const backtrack = (start, remain) => {
    if (remain === 0) {
      result.push([...path]);
      return;
    }

    for (let i = start; i < candidates.length; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue;
      if (candidates[i] > remain) break;
      path.push(candidates[i]);
      backtrack(i + 1, remain - candidates[i]);
      path.pop();
    }
  };

  backtrack(0, target);
  return result;
}`,

  complexity: { time: 'O(2^N)', space: 'O(N)', aux: 'O(N)', explanation: 'At most 2^N subsets; recursion depth N.' },
  bruteForce: { time: 'O(2^N · N)', space: 'O(2^N · N)', note: 'Generate all subsets, filter by target sum, deduplicate.' },
  commonMistakes: [
    { title: 'Forgetting i > start in duplicate skip', detail: 'That would skip all equal values including the first, missing combinations like [1,1,6].' },
    { title: 'Passing i instead of i + 1', detail: 'That allows reuse, turning it into Combination Sum I.' },
  ],
  edgeCases: ['No duplicates: same as no-reuse sum.', 'All same: at most one combination.', 'Target 0: [[]].'],
  interviewQuestions: [
    { level: 'Medium', title: 'Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
    { level: 'Medium', title: 'Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
    { level: 'Medium', title: 'Combination Sum', url: 'https://leetcode.com/problems/combination-sum/' },
  ],
  quickRevision: ['Sort.', 'i > start && equal → skip.', 'i + 1 → no reuse.', 'remain === 0 → record.'],
};

// ============================================================
// COMBINATION SUM III — Exactly K Digits 1–9
// ============================================================
export const combinationSumIII = {
  id: 'combination-sum-iii',
  patternId: 'backtracking',
  title: 'Combination Sum III',
  subtitle: 'Exactly K Digits from 1–9 Summing to N',
  type: 'combination-sum-iii',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Combination Sum III',
    neetcode: 'Backtracking: Combination Sum III (extension)',
    leetcodeDiscuss: 'Archetype 9.3: fixed k + target sum + 1..9 range',
    designGurus: 'Backtracking: k-combinations with sum constraint',
  },

  coreConcept: {
    what: 'Choose exactly k distinct digits from 1–9 that sum to n. Return all such combinations.',
    why: 'This is Combinations (fixed k) plus a sum constraint. Two base cases: path.length === k and sum === n. Prune when path.length > k or sum > n or remaining slots cannot fit the minimum/maximum possible sum.',
    when: 'Exactly k elements from a bounded range with a sum target.',
    properties: [
      'Digits are 1–9 only.',
      'Exactly k distinct digits.',
      'Sum must equal n.',
      'Base case: path.length === k && remain === 0.',
      'Prune if remain < 0 or path.length > k.',
    ],
  },

  intuition: {
    triggerWords: ['k distinct digits', 'digits 1 to 9', 'sum to n', 'exactly k numbers'],
    inputShape: 'Two integers k and n.',
    outputShape: 'All k-digit combinations from 1..9 summing to n.',
    whyNaiveFails: 'Combinations alone finds all size-k subsets; adding a sum filter is inefficient because many combinations sum to other values.',
    invariant: 'At every node, path contains distinct digits from 1..start-1 in increasing order, and remaining slots k - path.length can be filled from start..9.',
    mentalModel: 'Combinations tree with two base cases. The loop goes i from start to 9; recurse with i + 1; check remain at leaves.',
  },

  patternRecognition: {
    clues: ['"Exactly k numbers from 1 to 9".', '"Sum to n".', '"Combination Sum III".'],
    inputs: ['k (count)', 'n (target sum)'],
    constraints: ['O(C(9,k) · k) time', 'O(k) space'],
    thirtySecondProtocol: [
      'Is the range fixed at 1–9? Yes for this problem.',
      'Is k fixed? Yes.',
      'Is there a sum target? Yes.',
      'If no sum target, use Combinations (LC 77).',
    ],
  },

  sampleInputs: [
    { input: 'k=3, n=7', output: '[[1,2,4]]', shape: 'classic', note: '1+2+4=7.' },
    { input: 'k=3, n=9', output: '[[1,2,6],[1,3,5],[2,3,4]]', shape: 'multiple', note: 'Three combinations.' },
    { input: 'k=1, n=5', output: '[[5]]', shape: 'k=1', note: 'Single digit 5.' },
    { input: 'k=2, n=10', output: '[[1,9],[2,8],[3,7],[4,6]]', shape: 'k=2', note: 'All pairs summing to 10.' },
    { input: 'k=9, n=45', output: '[[1,2,3,4,5,6,7,8,9]]', shape: 'full set', note: 'Sum of 1..9 = 45.' },
    { input: 'k=4, n=1', output: '[]', shape: 'impossible', note: 'Minimum sum of 4 digits is 1+2+3+4=10.' },
    { input: 'k=0, n=0', output: '[[]]', shape: 'k=0', note: 'Empty sum.' },
    { input: 'k=4, n=0', output: '[]', shape: 'k>0, n=0', note: 'Impossible.' },
  ],

  inputShapes: [
    'k = 0, n = 0 → [[]]',
    'k = 0, n > 0 → []',
    'n > 45 → []',
    'n < k*(k+1)/2 → []',
    'k = 9, n = 45 → only full set',
    'k = 1 → [n] if 1 <= n <= 9',
    'k = 2 → pairs summing to n',
  ],

  subpatternDispatch: [
    { if: 'No sum target', use: 'combinations.' },
    { if: 'Reuse allowed', use: 'combinationSum.' },
    { if: 'Duplicates in input', use: 'combinationSumII.' },
  ],

  steps: [
    { id: 0, title: 'Start at 1', explanation: 'k=3, n=9. path=[], start=1, remain=9.', invariant: 'Need 3 distinct digits from 1..9 summing to 9.', state: { k: 3, n: 9, path: [], result: [], currentIdx: 1, action: 'Start.' } },
    { id: 1, title: 'Pick 1', explanation: 'Pick 1. remain=8, slots left=2. Recurse start=2.', invariant: 'Path grows; remaining sum shrinks.', state: { k: 3, n: 9, path: [1], result: [], currentIdx: 2, action: 'Pick 1. Remain 8.' } },
    { id: 2, title: 'Pick 2', explanation: 'Pick 2. remain=6, slots left=1. Recurse start=3.', invariant: 'Two slots used.', state: { k: 3, n: 9, path: [1,2], result: [], currentIdx: 3, action: 'Pick 2. Remain 6.' } },
    { id: 3, title: 'Pick 6', explanation: 'Pick 6. remain=0, path.length=3 === k. Record [1,2,6]. Backtrack.', invariant: 'Both base conditions satisfied.', state: { k: 3, n: 9, path: [1,2,6], result: [[1,2,6]], currentIdx: 6, action: 'Record [1,2,6].' } },
    { id: 4, title: 'Backtrack and Try 3', explanation: 'Back to [1,2], try 3 → remain=3, slots left=1. Next digit must be 3? Already used. No digit > 3 equals 3. Prune. Try 5 → remain=1 < 5, prune.', invariant: 'Sorted early break when candidate > remain.', state: { k: 3, n: 9, path: [1,2], result: [[1,2,6]], currentIdx: 4, action: 'Try 3,5 → prune.' } },
    { id: 5, title: 'Back to [1], Try 3', explanation: 'Pick 3. remain=5, slots left=1. At start=4, try 4→remain=1 (no), 5→remain=0. Record [1,3,5].', invariant: 'Slot count and sum both satisfied.', state: { k: 3, n: 9, path: [1,3,5], result: [[1,2,6],[1,3,5]], currentIdx: 5, action: 'Record [1,3,5].' } },
    { id: 6, title: 'Back to [1], Try 4', explanation: 'Pick 4. remain=4, slots left=1. Need a digit > 4 equal to 4? No. Prune. Try 5..9 → all > 4 or wrong slot count.', invariant: 'Pruning avoids exploring dead branches.', state: { k: 3, n: 9, path: [1,4], result: [[1,2,6],[1,3,5]], currentIdx: 4, action: '4 cannot complete.' } },
    { id: 7, title: 'Back to Root, Try 2', explanation: 'Pick 2. remain=7, slots left=2. Start=3. Pick 3 → remain=4, slots left=1. Need 4: pick 4 → record [2,3,4].', invariant: 'New root branch.', state: { k: 3, n: 9, path: [2,3,4], result: [[1,2,6],[1,3,5],[2,3,4]], currentIdx: 4, action: 'Record [2,3,4].' } },
    { id: 8, title: 'Done', explanation: 'All combinations found: [[1,2,6],[1,3,5],[2,3,4]].', invariant: 'result contains exactly C(9,3) filtered by sum=9.', state: { k: 3, n: 9, path: [], result: [[1,2,6],[1,3,5],[2,3,4]], currentIdx: 9, action: 'Done. 3 combinations.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum3(int k, int n) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(k, n, 1, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int k, int remain, int start, List<Integer> path, List<List<Integer>> result) {
        if (path.size() == k && remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }

        if (path.size() > k || remain < 0) return;

        for (int i = start; i <= 9; i++) {
            if (i > remain) break;
            path.add(i);
            backtrack(k, remain - i, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (path.size() == k && remain == 0)', note: 'Both conditions: exactly k digits, sum reached.' },
    { line: 'if (path.size() > k || remain < 0) return;', note: 'Prune over-sized paths and negative sums.' },
    { line: 'i <= 9', note: 'Digits are restricted to 1–9.' },
    { line: 'i + 1', note: 'Each digit used at most once.' },
  ],

  jsCode: `function combinationSum3(k, n) {
  const result = [];
  const path = [];

  const backtrack = (start, remain) => {
    if (path.length === k && remain === 0) {
      result.push([...path]);
      return;
    }

    if (path.length > k || remain < 0) return;

    for (let i = start; i <= 9; i++) {
      if (i > remain) break;
      path.push(i);
      backtrack(i + 1, remain - i);
      path.pop();
    }
  };

  backtrack(1, n);
  return result;
}`,

  complexity: { time: 'O(C(9, k) · k)', space: 'O(k)', aux: 'O(k)', explanation: 'At most C(9, k) combinations, each of length k.' },
  bruteForce: { time: 'O(2^9)', space: 'O(9)', note: 'Generate all subsets of 1..9, filter by size k and sum n.' },
  commonMistakes: [
    { title: 'Forgetting the path.length check', detail: 'Without it, paths longer than k are explored unnecessarily.' },
    { title: 'Not using i + 1', detail: 'Allowing reuse violates the "distinct digits" requirement.' },
  ],
  edgeCases: ['k=0, n=0: [[]].', 'k=0, n>0: [].', 'n>45: [].', 'n<k(k+1)/2: [].'],
  interviewQuestions: [
    { level: 'Medium', title: 'Combination Sum III', url: 'https://leetcode.com/problems/combination-sum-iii/' },
    { level: 'Medium', title: 'Combinations', url: 'https://leetcode.com/problems/combinations/' },
  ],
  quickRevision: ['Range 1–9.', 'Base case: path.length === k && remain === 0.', 'Prune if length > k or remain < 0.', 'Recurse with i + 1.'],
};

// ============================================================
// PERMUTATIONS — The Swapping Game
// ============================================================
export const permutations = {
  id: 'permutations',
  patternId: 'backtracking',
  title: 'Permutations',
  subtitle: 'The Swapping Game',
  type: 'permutations',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Recursion & Backtracking — Permutations',
    neetcode: 'Backtracking: Permutations, Permutations II',
    leetcodeDiscuss: 'Archetype 9.2: Permutations — order matters, used[] array',
    designGurus: 'Backtracking: permutation generation',
  },

  coreConcept: {
    what: 'Generate all possible orderings of a set of elements. Order matters, so any element can be chosen at any position as long as it has not been used already.',
    why: 'A used boolean array tracks which elements are already in the current path. At each recursion level, loop over all elements, skip used ones, mark the chosen one, recurse, then unmark.',
    when: 'When you need all possible orderings and order matters.',
    properties: [
      'The recursion tree has N! leaves.',
      'Use a used boolean array.',
      'Every result has exactly N elements.',
      'Base case: path.length === nums.length.',
    ],
  },

  intuition: {
    triggerWords: ['generate all permutations', 'all possible arrangements', 'order matters', 'N! arrangements'],
    inputShape: 'Array of unique integers.',
    outputShape: 'All N! permutations.',
    whyNaiveFails: 'Swapping indices in place avoids the used array but mutates the input and is harder to reason about. The used-array version is uniform and easy to extend to duplicates.',
    invariant: 'At every node, path contains distinct elements from nums, and used[i] is true exactly for indices present in path.',
    mentalModel: 'At position 0, try every element. At position 1, try every unused element. Continue until position N. Each leaf is a permutation.',
  },

  patternRecognition: {
    clues: ['"Generate all permutations".', '"Find all possible arrangements".', 'Order matters!'],
    inputs: ['Array of unique integers'],
    constraints: ['O(N · N!) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Does order matter? If yes, Permutations. If no, Subsets/Combinations.',
      'Are there duplicates? If yes, use permutationsWithDuplicates.',
      'Do you need only the count? Use the factorial formula or DP.',
    ],
  },

  sampleInputs: [
    { input: '[1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]', shape: 'classic', note: '3! = 6 permutations.' },
    { input: '[0,1]', output: '[[0,1],[1,0]]', shape: 'two elements', note: '2! = 2.' },
    { input: '[1]', output: '[[1]]', shape: 'single element', note: '1! = 1.' },
    { input: '[]', output: '[[]]', shape: 'empty', note: '0! = 1 (the empty permutation).' },
    { input: '[1,2,3,4]', output: '24 permutations', shape: 'larger', note: '4! = 24.' },
    { input: '[1,1,2]', output: 'NOT applicable — use permutationsWithDuplicates', shape: 'duplicates', note: 'Duplicate handling needed.' },
    { input: '["a","b","c"]', output: '6 permutations of strings', shape: 'non-numeric', note: 'Structure is value-agnostic.' },
  ],

  inputShapes: [
    'Single element → [[x]]',
    'Empty → [[]]',
    'All unique → N! outputs',
    'Duplicates → use permutationsWithDuplicates',
    'Large N → N! grows fast; output copying is O(N) per permutation',
  ],

  subpatternDispatch: [
    { if: 'Duplicates in input', use: 'permutationsWithDuplicates (sort + used[i-1] guard).' },
    { if: 'Order does not matter', use: 'subsets or combinations.' },
    { if: 'Need only the next permutation', use: 'next_permutation (iterative).' },
    { if: 'Need permutation count only', use: 'N! or the multiset formula.' },
  ],

  steps: [
    { id: 0, title: 'Start with Empty Path', explanation: 'path=[], used=[false,false,false]. Every element is available for position 0.', invariant: 'used[i] true iff nums[i] is in path.', state: { array: [1, 2, 3], path: [], result: [], used: [false, false, false], action: 'Start. Path: [].' } },
    { id: 1, title: 'Pick 1', explanation: 'Loop over elements. Pick 1. Mark used[0]=true. path=[1].', invariant: 'Position 0 fixed to 1.', state: { array: [1, 2, 3], path: [1], result: [], used: [true, false, false], action: 'Pick 1. Mark used.' } },
    { id: 2, title: 'Pick 2', explanation: 'Recurse. Element 1 is used (skip). Pick 2. path=[1,2].', invariant: 'Position 1 fixed to 2.', state: { array: [1, 2, 3], path: [1, 2], result: [], used: [true, true, false], action: 'Pick 2. Mark used.' } },
    { id: 3, title: 'Pick 3 (Complete)', explanation: 'Pick 3. path=[1,2,3]. path.length === 3 → record.', invariant: 'Base case: full permutation.', state: { array: [1, 2, 3], path: [1, 2, 3], result: [[1, 2, 3]], used: [true, true, true], action: 'Complete! Add [1,2,3].' } },
    { id: 4, title: 'Backtrack 3', explanation: 'Remove 3, unmark used[2]. path=[1,2]. No other choice at position 2.', invariant: 'Undo last choice.', state: { array: [1, 2, 3], path: [1, 2], result: [[1, 2, 3]], used: [true, true, false], action: 'Backtrack 3.' } },
    { id: 5, title: 'Backtrack 2', explanation: 'Remove 2, unmark used[1]. path=[1]. Position 1 can now try 3.', invariant: 'All permutations starting [1,2] exhausted.', state: { array: [1, 2, 3], path: [1], result: [[1, 2, 3]], used: [true, false, false], action: 'Backtrack 2.' } },
    { id: 6, title: 'Pick 3 (Instead of 2)', explanation: 'Pick 3. path=[1,3].', invariant: 'Alternative at position 1.', state: { array: [1, 2, 3], path: [1, 3], result: [[1, 2, 3]], used: [true, false, true], action: 'Pick 3.' } },
    { id: 7, title: 'Pick 2 (Complete)', explanation: 'Pick 2. path=[1,3,2]. Record.', invariant: 'Second permutation starting with 1.', state: { array: [1, 2, 3], path: [1, 3, 2], result: [[1, 2, 3], [1, 3, 2]], used: [true, true, true], action: 'Add [1,3,2].' } },
    { id: 8, title: 'Backtrack to Start', explanation: 'Unwind 2, 3, 1. path=[], used=[false,false,false].', invariant: 'All permutations starting with 1 exhausted.', state: { array: [1, 2, 3], path: [], result: [[1, 2, 3], [1, 3, 2]], used: [false, false, false], action: 'Backtrack to [].' } },
    { id: 9, title: 'Pick 2 (New Branch)', explanation: 'Position 0 = 2. path=[2], used=[false,true,false].', invariant: 'New root branch.', state: { array: [1, 2, 3], path: [2], result: [[1, 2, 3], [1, 3, 2]], used: [false, true, false], action: 'Pick 2.' } },
    { id: 10, title: 'Pick 1', explanation: 'Path=[2,1], used=[true,true,false].', invariant: 'Position 1 = 1.', state: { array: [1, 2, 3], path: [2, 1], result: [[1, 2, 3], [1, 3, 2]], used: [true, true, false], action: 'Pick 1.' } },
    { id: 11, title: 'Pick 3 (Complete)', explanation: 'Path=[2,1,3]. Record.', invariant: 'Third permutation.', state: { array: [1, 2, 3], path: [2, 1, 3], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3]], used: [true, true, true], action: 'Add [2,1,3].' } },
    { id: 12, title: 'Pick 3 at Position 1', explanation: 'Backtrack to [2], pick 3. Path=[2,3].', invariant: 'Position 1 = 3.', state: { array: [1, 2, 3], path: [2, 3], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3]], used: [false, true, true], action: 'Pick 3.' } },
    { id: 13, title: 'Pick 1 (Complete)', explanation: 'Path=[2,3,1]. Record.', invariant: 'Fourth permutation.', state: { array: [1, 2, 3], path: [2, 3, 1], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1]], used: [true, true, true], action: 'Add [2,3,1].' } },
    { id: 14, title: 'Pick 3 at Position 0', explanation: 'Backtrack to root. Position 0 = 3. Path=[3].', invariant: 'Final root branch.', state: { array: [1, 2, 3], path: [3], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1]], used: [false, false, true], action: 'Pick 3.' } },
    { id: 15, title: 'Pick 1 then 2', explanation: 'Path=[3,1,2]. Record.', invariant: 'Fifth permutation.', state: { array: [1, 2, 3], path: [3, 1, 2], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2]], used: [true, false, true], action: 'Add [3,1,2].' } },
    { id: 16, title: 'Pick 2 then 1', explanation: 'Path=[3,2,1]. Record.', invariant: 'Sixth and final permutation.', state: { array: [1, 2, 3], path: [3, 2, 1], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], used: [true, true, true], action: 'Add [3,2,1].' } },
    { id: 17, title: 'Done', explanation: 'All 3! = 6 permutations generated.', invariant: 'result contains N! permutations.', state: { array: [1, 2, 3], path: [], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], used: [false, false, false], action: 'Done. 6 permutations.', found: true } },
  ],

  javaCode: `import java.util.*;

public class Permutations {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, new ArrayList<>(), new boolean[nums.length], result);
        return result;
    }

    private void backtrack(int[] nums, List<Integer> path, boolean[] used, List<List<Integer>> result) {
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, path, used, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}`,

  javaExplanation: [
    { line: 'if (path.size() == nums.length)', note: 'Base case: N choices made, full permutation.' },
    { line: 'if (used[i]) continue;', note: 'Cannot pick the same element twice in one path.' },
    { line: 'used[i] = true;', note: 'Mark before exploring deeper.' },
    { line: 'used[i] = false;', note: 'Crucial backtrack: unmark so the element can be used in a different branch.' },
  ],

  jsCode: `function permute(nums) {
  const result = [];
  const path = [];
  const used = Array(nums.length).fill(false);

  const backtrack = () => {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };

  backtrack();
  return result;
}`,

  complexity: { time: 'O(N · N!)', space: 'O(N)', aux: 'O(N)', explanation: 'N! permutations, each copied in O(N); recursion depth N.' },
  bruteForce: { time: 'O(N!)', space: 'O(N)', note: 'next_permutation / itertools.permutations are built-in alternatives.' },
  commonMistakes: [
    { title: 'Forgetting to unmark used', detail: 'The next branch thinks the element is still in use.' },
    { title: 'Not copying the path', detail: 'Stored references mutate when backtracking.' },
  ],
  edgeCases: ['Single element: [[x]].', 'Empty: [[]].', 'Duplicates: use permutationsWithDuplicates.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
    { level: 'Medium', title: 'Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
  ],
  quickRevision: ['Use a used array.', 'Base case: path.length === N.', 'Loop all elements, skip used.', 'Mark, push, recurse, pop, unmark.'],
};

// ============================================================
// PERMUTATIONS WITH DUPLICATES — Sort + Used Guard
// ============================================================
export const permutationsWithDuplicates = {
  id: 'permutations-with-duplicates',
  patternId: 'backtracking',
  title: 'Permutations II',
  subtitle: 'Sort + Used Guard for Duplicates',
  type: 'permutations-with-duplicates',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Permutations II',
    neetcode: 'Backtracking: Permutations II',
    leetcodeDiscuss: 'Archetype 9.2 variant: sort + skip if used[i-1] is false and nums equal',
    designGurus: 'Backtracking: unique permutations',
  },

  coreConcept: {
    what: 'Generate all unique permutations when the input contains duplicates.',
    why: 'Sorting groups equal values. At one position, if the previous identical value is unused, choosing the current copy would produce the same permutation as choosing the previous copy, so skip it. Formally: if used[i] or (i > 0 && nums[i] === nums[i-1] && !used[i-1]), skip.',
    when: 'Input may contain duplicates and output must contain unique permutations.',
    properties: [
      'Sort first.',
      'Skip condition: i > 0 && nums[i] === nums[i-1] && !used[i-1].',
      'The used[i-1] false check ensures the first copy is used before the second.',
      'Same skeleton as Permutations with one extra guard.',
    ],
  },

  intuition: {
    triggerWords: ['permutations II', 'unique permutations', 'duplicates in input'],
    inputShape: 'Array that may contain duplicates.',
    outputShape: 'All unique permutations.',
    whyNaiveFails: 'Plain Permutations generates duplicate permutations for equal values. A set-based dedup is slower and memory-heavy.',
    invariant: 'At every position, the first unused copy of each value is the only one that can be chosen; later copies are skipped until the first is used.',
    mentalModel: 'Sort so equal values are adjacent. At a given position, only the leftmost unused copy of a value can branch. The used[i-1] guard enforces this.',
  },

  patternRecognition: {
    clues: ['"Permutations II".', '"Unique permutations".', 'Input may contain duplicates.'],
    inputs: ['Array with possible duplicates'],
    constraints: ['O(N · N!) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Are there duplicates? If no, plain Permutations.',
      'Do you need unique outputs? Yes.',
      'Is the used[i-1] guard necessary? Yes — without it, duplicate values generate duplicate permutations.',
    ],
  },

  sampleInputs: [
    { input: '[1,1,2]', output: '[[1,1,2],[1,2,1],[2,1,1]]', shape: 'classic', note: '3 unique permutations, not 6.' },
    { input: '[1,2,3]', output: '6 permutations (same as plain)', shape: 'no duplicates', note: 'Guard never triggers.' },
    { input: '[1]', output: '[[1]]', shape: 'single', note: '1 permutation.' },
    { input: '[1,1]', output: '[[1,1]]', shape: 'all same', note: '1 unique permutation.' },
    { input: '[0,0,1]', output: '[[0,0,1],[0,1,0],[1,0,0]]', shape: 'two zeros', note: '3 unique.' },
    { input: '[]', output: '[[]]', shape: 'empty', note: '1 permutation.' },
    { input: '[1,1,2,2]', output: '6 unique permutations', shape: 'two pairs', note: '4!/(2!·2!) = 6.' },
  ],

  inputShapes: [
    'No duplicates → same as Permutations',
    'One duplicate pair → N!/2 unique permutations',
    'All same → 1 permutation',
    'Multiple duplicate groups → multiset formula N! / Π(count!)',
    'Empty → [[]]',
  ],

  subpatternDispatch: [
    { if: 'No duplicates', use: 'permutations.' },
    { if: 'Order does not matter', use: 'subsetsWithDuplicates.' },
    { if: 'Need k-combinations with duplicates', use: 'combinationSumII.' },
  ],

  steps: [
    { id: 0, title: 'Sort and Start', explanation: 'nums=[1,1,2]. sorted=[1,1,2]. path=[], used=[F,F,F].', invariant: 'Adjacent equal values.', state: { array: [1,1,2], path: [], result: [], used: [false,false,false], action: 'Start.' } },
    { id: 1, title: 'Pick first 1', explanation: 'i=0, used[0]=F. Pick 1. path=[1], used=[T,F,F].', invariant: 'Leftmost 1 used.', state: { array: [1,1,2], path: [1], result: [], used: [true,false,false], action: 'Pick 1.' } },
    { id: 2, title: 'Pick second 1', explanation: 'i=1, used[1]=F. i>0, nums[1]===nums[0], but used[0]=T so guard passes. Pick 1. path=[1,1].', invariant: 'First copy already used, so second copy is allowed.', state: { array: [1,1,2], path: [1,1], result: [], used: [true,true,false], action: 'Pick second 1.' } },
    { id: 3, title: 'Pick 2 → Complete', explanation: 'Pick 2. path=[1,1,2]. Record. Backtrack.', invariant: 'First unique permutation.', state: { array: [1,1,2], path: [1,1,2], result: [[1,1,2]], used: [true,true,true], action: 'Add [1,1,2].' } },
    { id: 4, title: 'Backtrack and Skip Second 1', explanation: 'Back to path=[1], used=[T,F,F]. Next i=1: nums[1]===nums[0] and used[0]=T? Wait — used[0] is true, so the guard "!used[i-1]" is false. So i=1 is allowed at this depth too? No: at this depth, used[0] is true (1 is in path), so the guard !used[0] is false and i=1 is allowed. But picking i=1 at this depth would duplicate [1,1,...] — actually used[0]=true means 1 is already used, so i=1 is the second copy and is allowed only because the first copy is used. The guard prevents picking the second copy when the first copy is NOT used.', invariant: 'Guard: skip if i>0 && equal && !used[i-1].', state: { array: [1,1,2], path: [1], result: [[1,1,2]], used: [true,false,false], action: 'Continue backtracking.' } },
    { id: 5, title: 'Backtrack to Root', explanation: 'Unwind all. path=[], used=[F,F,F].', invariant: 'Root level.', state: { array: [1,1,2], path: [], result: [[1,1,2]], used: [false,false,false], action: 'Backtrack to [].' } },
    { id: 6, title: 'Skip Duplicate Root 1', explanation: 'At root, i=1: nums[1]===nums[0] and used[0]=F. Guard skips i=1. This prevents duplicating every permutation that starts with 1.', invariant: 'This is the key duplicate-skipping guard.', state: { array: [1,1,2], path: [], result: [[1,1,2]], used: [false,false,false], action: 'Skip duplicate root 1.' } },
    { id: 7, title: 'Pick 2 at Root', explanation: 'i=2, pick 2. path=[2].', invariant: 'New root branch.', state: { array: [1,1,2], path: [2], result: [[1,1,2]], used: [false,false,true], action: 'Pick 2.' } },
    { id: 8, title: 'Pick 1 then 1', explanation: 'path=[2,1,1]. Record.', invariant: 'Second unique permutation.', state: { array: [1,1,2], path: [2,1,1], result: [[1,1,2],[2,1,1]], used: [true,true,true], action: 'Add [2,1,1].' } },
    { id: 9, title: 'Pick 1 then 2', explanation: 'Back to [1], try 2 then 1. path=[1,2,1]. Record.', invariant: 'Third unique permutation.', state: { array: [1,1,2], path: [1,2,1], result: [[1,1,2],[2,1,1],[1,2,1]], used: [true,true,true], action: 'Add [1,2,1].' } },
    { id: 10, title: 'Done', explanation: 'All 3 unique permutations found: [[1,1,2],[2,1,1],[1,2,1]].', invariant: 'result contains N!/(duplicates!) permutations.', state: { array: [1,1,2], path: [], result: [[1,1,2],[2,1,1],[1,2,1]], used: [false,false,false], action: 'Done. 3 permutations.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<Integer>> permuteUnique(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, new ArrayList<>(), new boolean[nums.length], result);
        return result;
    }

    private void backtrack(int[] nums, List<Integer> path, boolean[] used, List<List<Integer>> result) {
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, path, used, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(nums);', note: 'Adjacent equal values enable the duplicate guard.' },
    { line: 'if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;', note: 'Skip the second copy if the first copy is unused at this position.' },
    { line: 'if (used[i]) continue;', note: 'Cannot reuse an element in the same path.' },
  ],

  jsCode: `function permuteUnique(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  const path = [];
  const used = Array(nums.length).fill(false);

  const backtrack = () => {
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };

  backtrack();
  return result;
}`,

  complexity: { time: 'O(N · N!)', space: 'O(N)', aux: 'O(N)', explanation: 'Up to N! permutations, each copied in O(N).' },
  bruteForce: { time: 'O(N!)', space: 'O(N!)', note: 'Generate all permutations and deduplicate with a set.' },
  commonMistakes: [
    { title: 'Omitting the !used[i-1] check', detail: 'Without it, the second copy is skipped even when the first copy is still available, missing valid permutations.' },
    { title: 'Not sorting', detail: 'The guard requires equal values to be adjacent.' },
  ],
  edgeCases: ['No duplicates: same as Permutations.', 'All same: one permutation.', 'Empty: [[]].'],
  interviewQuestions: [
    { level: 'Medium', title: 'Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
  ],
  quickRevision: ['Sort.', 'Skip if used[i] or (equal sibling and !used[i-1]).', 'Mark, push, recurse, pop, unmark.'],
};

// ============================================================
// LETTER COMBINATIONS OF A PHONE NUMBER
// ============================================================
export const letterCombinations = {
  id: 'letter-combinations',
  patternId: 'backtracking',
  title: 'Letter Combinations of a Phone Number',
  subtitle: 'Cartesian Product of Digit-to-Letters',
  type: 'letter-combinations',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Recursion & Backtracking — Phone number letter combinations',
    neetcode: 'Backtracking: Letter Combinations of a Phone Number',
    leetcodeDiscuss: 'Archetype 9.5: String / expression building — Cartesian product',
    designGurus: 'Backtracking: phone number combinations',
  },

  coreConcept: {
    what: 'Given a string of digits 2–9, return all letter combinations that the number could represent, based on the standard phone keypad mapping.',
    why: 'Each digit maps to a small set of letters. The answer is the Cartesian product of these sets. At each digit position, loop over its letters, append, recurse to the next digit, then pop.',
    when: 'Cartesian product of multiple small sets, string building with fixed positions.',
    properties: [
      'Base case: path.length === digits.length.',
      'At each position, iterate over the mapped letters.',
      'Prune if digits is empty.',
      'Output size = product of mapping sizes.',
    ],
  },

  intuition: {
    triggerWords: ['phone number letter combinations', 'digit to letters', 'Cartesian product', 'all possible strings from digits'],
    inputShape: 'A string of digits 2–9.',
    outputShape: 'All letter combinations of the same length.',
    whyNaiveFails: 'Iterative building works but requires managing intermediate lists. Backtracking is uniform and naturally handles variable digit lengths.',
    invariant: 'At every node, path is a prefix of length `index` of some valid letter combination, and all prefixes of length index are represented.',
    mentalModel: 'A tree of branching factor equal to the mapping size at each digit. Leaves are the complete letter combinations.',
  },

  patternRecognition: {
    clues: ['"Phone number letter combinations".', '"All possible strings from digits".', '"Cartesian product".'],
    inputs: ['String of digits 2–9'],
    outputShape: 'Array of strings',
    constraints: ['O(4^N · N) time (N = number of digits)', 'O(N) space'],
    thirtySecondProtocol: [
      'Is the input empty? Return [].',
      'Is every digit in 2–9? Digits 0 and 1 have no letters.',
      'Do you need the actual strings or just the count? Count is the product of mapping sizes.',
    ],
  },

  sampleInputs: [
    { input: '"23"', output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]', shape: 'classic', note: '3 × 3 = 9 combinations.' },
    { input: '""', output: '[]', shape: 'empty', note: 'No digits → no combinations.' },
    { input: '"2"', output: '["a","b","c"]', shape: 'single digit', note: '3 combinations.' },
    { input: '"7"', output: '["p","q","r","s"]', shape: '4-letter digit', note: 'Digit 7 has 4 letters.' },
    { input: '"79"', output: '4 × 4 = 16 combinations', shape: '4-letter digits', note: 'Largest branching.' },
    { input: '"234"', output: '3 × 3 × 3 = 27 combinations', shape: 'three digits', note: 'Product grows quickly.' },
    { input: '"1"', output: '[]', shape: 'invalid digit', note: 'Digit 1 has no letters.' },
  ],

  inputShapes: [
    'Empty → []',
    'Single digit → its letters',
    'Digit 7 or 9 → 4 letters each',
    'Digits 2–6, 8 → 3 letters each',
    'Digit 0 or 1 → no letters (edge case)',
    'Long digit string → exponential output',
  ],

  subpatternDispatch: [
    { if: 'Input is a fixed-length array with fixed-size choices', use: 'Same Cartesian-product template.' },
    { if: 'Need permutations of a fixed set', use: 'permutations.' },
    { if: 'Need all subsets', use: 'subsets.' },
  ],

  steps: [
    { id: 0, title: 'Start at Digit 0', explanation: 'digits="23". Map: 2→"abc", 3→"def". path="", index=0.', invariant: 'Prefix length equals index.', state: { digits: '23', path: '', result: [], currentIdx: 0, action: 'Start.' } },
    { id: 1, title: 'Branch on "2"', explanation: 'Digit "2" maps to a, b, c. Try "a".', invariant: 'First position fixed.', state: { digits: '23', path: 'a', result: [], currentIdx: 1, action: 'Pick a.' } },
    { id: 2, title: 'Branch on "3"', explanation: 'Digit "3" maps to d, e, f. Try "d". path="ad". Record.', invariant: 'Complete combination.', state: { digits: '23', path: 'ad', result: ['ad'], currentIdx: 2, action: 'Record "ad".' } },
    { id: 3, title: 'Continue "3" Branches', explanation: 'Try "e" → "ae". Try "f" → "af". Backtrack to "a".', invariant: 'All combinations starting with "a".', state: { digits: '23', path: 'a', result: ['ad', 'ae', 'af'], currentIdx: 1, action: 'Record "ae", "af".' } },
    { id: 4, title: 'Try "b"', explanation: 'Back at position 0, pick "b". Then "d","e","f" → "bd","be","bf".', invariant: 'Second position-0 branch.', state: { digits: '23', path: 'b', result: ['ad', 'ae', 'af', 'bd', 'be', 'bf'], currentIdx: 1, action: 'Record "bd","be","bf".' } },
    { id: 5, title: 'Try "c"', explanation: 'Pick "c". Then "d","e","f" → "cd","ce","cf".', invariant: 'Final position-0 branch.', state: { digits: '23', path: 'c', result: ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf'], currentIdx: 1, action: 'Record "cd","ce","cf".' } },
    { id: 6, title: 'Done', explanation: 'All 9 combinations generated.', invariant: 'result length = product of mapping sizes.', state: { digits: '23', path: '', result: ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf'], currentIdx: 2, action: 'Done. 9 combinations.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    private static final String[] MAP = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    public List<String> letterCombinations(String digits) {
        List<String> result = new ArrayList<>();
        if (digits == null || digits.isEmpty()) return result;
        backtrack(digits, 0, new StringBuilder(), result);
        return result;
    }

    private void backtrack(String digits, int index, StringBuilder path, List<String> result) {
        if (index == digits.length()) {
            result.add(path.toString());
            return;
        }

        String letters = MAP[digits.charAt(index) - '0'];
        for (int i = 0; i < letters.length(); i++) {
            path.append(letters.charAt(i));
            backtrack(digits, index + 1, path, result);
            path.deleteCharAt(path.length() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (digits.isEmpty()) return result;', note: 'Empty input → empty output.' },
    { line: 'MAP[digits.charAt(index) - \'0\']', note: 'Look up the letters for the current digit.' },
    { line: 'path.append(...) / deleteCharAt(...)', note: 'StringBuilder with append and delete is the string equivalent of push/pop.' },
  ],

  jsCode: `function letterCombinations(digits) {
  if (!digits.length) return [];

  const map = {
    '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
    '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
  };

  const result = [];

  const backtrack = (index, path) => {
    if (index === digits.length) {
      result.push(path);
      return;
    }

    for (const ch of map[digits[index]]) {
      backtrack(index + 1, path + ch);
    }
  };

  backtrack(0, '');
  return result;
}`,

  complexity: { time: 'O(4^N · N)', space: 'O(N)', aux: 'O(N)', explanation: 'At most 4 letters per digit; N digits, each combination length N.' },
  bruteForce: { time: 'O(4^N)', space: 'O(4^N)', note: 'Build Cartesian product iteratively.' },
  commonMistakes: [
    { title: 'Forgetting the empty-string check', detail: 'Empty digits should return [], not [""].' },
    { title: 'Using a wrong digit mapping', detail: 'Digits 7 and 9 have 4 letters; others have 3.' },
  ],
  edgeCases: ['Empty digits: [].', 'Single digit: its letters.', 'Digit 1 or 0: no letters (edge case).'],
  interviewQuestions: [
    { level: 'Medium', title: 'Letter Combinations of a Phone Number', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
  ],
  quickRevision: ['Map digits to letters.', 'Base case: index === digits.length.', 'Loop letters, recurse, backtrack.', 'Empty digits → [].'],
};

// ============================================================
// PALINDROME PARTITIONING — Segmentation Backtracking
// ============================================================
export const palindromePartitioning = {
  id: 'palindrome-partitioning',
  patternId: 'backtracking',
  title: 'Palindrome Partitioning',
  subtitle: 'Cut the String into Palindromes',
  type: 'palindrome-partitioning',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Palindrome Partitioning',
    neetcode: 'Backtracking: Palindrome Partitioning',
    leetcodeDiscuss: 'Archetype 9.5: Segmentation — cut into valid pieces',
    designGurus: 'Backtracking: string segmentation',
  },

  coreConcept: {
    what: 'Partition a string into substrings such that every substring is a palindrome. Return all possible palindrome partitioning.',
    why: 'At each index, try every possible end position. If the substring is a palindrome, add it to the path, recurse from the next index, then remove it. This is "cut" backtracking: the decision is where to cut next.',
    when: 'String segmentation into valid pieces, word break style, palindrome partitioning.',
    properties: [
      'Base case: start === s.length.',
      'Try every end from start to s.length-1.',
      'Check palindrome before recursing.',
      'Output is a list of lists of strings.',
    ],
  },

  intuition: {
    triggerWords: ['palindrome partitioning', 'cut string into palindromes', 'all partitions', 'segmentation'],
    inputShape: 'A string.',
    outputShape: 'Array of partitions, each partition is an array of palindrome substrings.',
    whyNaiveFails: 'DP can find the minimum number of cuts, but enumerating all partitions requires backtracking.',
    invariant: 'At every node, path contains a sequence of palindromes that exactly cover s[0..start-1].',
    mentalModel: 'Imagine cutting the string at every possible position. A cut is valid only if the piece between the previous cut and this cut is a palindrome.',
  },

  patternRecognition: {
    clues: ['"Palindrome Partitioning".', '"Partition string into palindromes".', '"All possible partitions".'],
    inputs: ['String s'],
    constraints: ['O(N · 2^N) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Are we partitioning a string into valid pieces? Yes.',
      'Is the validity check O(N) or O(1)? Palindrome check is O(N) per substring, making total O(N² · 2^N) naive.',
      'Can you precompute palindrome table? Yes → O(N²) preprocessing makes each check O(1).',
    ],
  },

  sampleInputs: [
    { input: '"aab"', output: '[["a","a","b"],["aa","b"]]', shape: 'classic', note: 'Two partitions.' },
    { input: '"a"', output: '[["a"]]', shape: 'single char', note: 'One partition.' },
    { input: '"efe"', output: '[["e","f","e"],["efe"]]', shape: 'palindrome + singles', note: 'Two partitions.' },
    { input: '"abc"', output: '[["a","b","c"]]', shape: 'no palindromes', note: 'Only single-character partition.' },
    { input: '"aaa"', output: '[["a","a","a"],["a","aa"],["aa","a"],["aaa"]]', shape: 'all same', note: '4 partitions.' },
    { input: '"abacaba"', output: 'multiple partitions', shape: 'larger', note: 'Includes ["abacaba"] and many shorter cuts.' },
    { input: '""', output: '[[]]', shape: 'empty', note: 'One empty partition.' },
  ],

  inputShapes: [
    'Single character → one partition',
    'All distinct → only singles',
    'All same → many partitions',
    'Palindrome string → at least one whole-string partition',
    'Empty string → [[]]',
  ],

  subpatternDispatch: [
    { if: 'Need minimum cuts only', use: 'DP, not backtracking.' },
    { if: 'Need word break (dictionary)', use: 'Same segmentation skeleton with a word set.' },
    { if: 'Need all paths in a grid', use: 'wordSearch.' },
  ],

  steps: [
    { id: 0, title: 'Start at Index 0', explanation: 's="aab". path=[], start=0.', invariant: 'Path covers s[0..start-1].', state: { string: 'aab', path: [], result: [], currentIdx: 0, action: 'Start.' } },
    { id: 1, title: 'Cut at 0: "a"', explanation: 'Try end=0: substring "a" is a palindrome. Add "a". Recurse start=1.', invariant: 'First cut after index 0.', state: { string: 'aab', path: ['a'], result: [], currentIdx: 1, action: 'Cut "a".' } },
    { id: 2, title: 'Cut at 1: "a"', explanation: 'Try end=1: substring "a" is a palindrome. Add "a". Recurse start=2.', invariant: 'Second cut after index 1.', state: { string: 'aab', path: ['a','a'], result: [], currentIdx: 2, action: 'Cut second "a".' } },
    { id: 3, title: 'Cut at 2: "b"', explanation: 'Try end=2: substring "b" is a palindrome. Add "b". start=3 === s.length. Record ["a","a","b"].', invariant: 'Complete partition.', state: { string: 'aab', path: ['a','a','b'], result: [['a','a','b']], currentIdx: 3, action: 'Record ["a","a","b"].' } },
    { id: 4, title: 'Backtrack to Start=1', explanation: 'Remove "b", remove "a". Back at path=["a"], start=1. Try end=2: substring "ab" is not a palindrome. Prune.', invariant: 'Invalid segment pruned before recursing.', state: { string: 'aab', path: ['a'], result: [['a','a','b']], currentIdx: 1, action: '"ab" not palindrome.' } },
    { id: 5, title: 'Backtrack to Root', explanation: 'Remove "a". Back at path=[], start=0. Try end=1: substring "aa" is a palindrome. Add "aa".', invariant: 'Second partition branch.', state: { string: 'aab', path: ['aa'], result: [['a','a','b']], currentIdx: 2, action: 'Cut "aa".' } },
    { id: 6, title: 'Cut at 2: "b"', explanation: 'At start=2, try end=2: substring "b" is a palindrome. Add "b". Record ["aa","b"].', invariant: 'Second complete partition.', state: { string: 'aab', path: ['aa','b'], result: [['a','a','b'], ['aa','b']], currentIdx: 3, action: 'Record ["aa","b"].' } },
    { id: 7, title: 'Done', explanation: 'All partitions found.', invariant: 'result contains all valid partitions.', state: { string: 'aab', path: [], result: [['a','a','b'], ['aa','b']], currentIdx: 3, action: 'Done. 2 partitions.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> result = new ArrayList<>();
        backtrack(s, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(String s, int start, List<String> path, List<List<String>> result) {
        if (start == s.length()) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int end = start; end < s.length(); end++) {
            if (isPalindrome(s, start, end)) {
                path.add(s.substring(start, end + 1));
                backtrack(s, end + 1, path, result);
                path.remove(path.size() - 1);
            }
        }
    }

    private boolean isPalindrome(String s, int left, int right) {
        while (left < right) {
            if (s.charAt(left++) != s.charAt(right--)) return false;
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'if (start == s.length()) { result.add(...); return; }', note: 'Base case: entire string partitioned.' },
    { line: 'for (int end = start; end < s.length(); end++)', note: 'Try every possible cut endpoint.' },
    { line: 'if (isPalindrome(s, start, end))', note: 'Only recurse on palindrome segments.' },
  ],

  jsCode: `function partition(s) {
  const result = [];
  const path = [];

  const isPalindrome = (str, l, r) => {
    while (l < r) {
      if (str[l] !== str[r]) return false;
      l++;
      r--;
    }
    return true;
  };

  const backtrack = (start) => {
    if (start === s.length) {
      result.push([...path]);
      return;
    }

    for (let end = start; end < s.length; end++) {
      if (isPalindrome(s, start, end)) {
        path.push(s.slice(start, end + 1));
        backtrack(end + 1);
        path.pop();
      }
    }
  };

  backtrack(0);
  return result;
}`,

  complexity: { time: 'O(N · 2^N)', space: 'O(N)', aux: 'O(N)', explanation: 'Up to 2^N partitions; each palindrome check is O(N). Precomputing a palindrome table makes checks O(1).' },
  bruteForce: { time: 'O(N · 2^N)', space: 'O(N)', note: 'Try all 2^(N-1) cut positions and validate each partition.' },
  commonMistakes: [
    { title: 'Forgetting to check palindrome before recursing', detail: 'Recursing on non-palindromic segments produces invalid partitions.' },
    { title: 'Not copying path', detail: 'Stored references mutate during backtracking.' },
  ],
  edgeCases: ['Empty string: [[]].', 'Single char: [[s]].', 'All distinct: only singles.', 'All same: many partitions.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Palindrome Partitioning', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
    { level: 'Hard', title: 'Palindrome Partitioning II', url: 'https://leetcode.com/problems/palindrome-partitioning-ii/' },
  ],
  quickRevision: ['Cut at every end.', 'Check palindrome.', 'Recurse from end+1.', 'Backtrack the substring.'],
};

// ============================================================
// WORD SEARCH — Grid Backtracking
// ============================================================
export const wordSearch = {
  id: 'word-search',
  patternId: 'backtracking',
  title: 'Word Search',
  subtitle: 'Grid Backtracking (DFS + Marking)',
  type: 'word-search',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Word Search in a grid',
    neetcode: 'Backtracking: Word Search',
    leetcodeDiscuss: 'Archetype 9.4: Grid placement / path search — mark visited, backtrack',
    designGurus: 'Backtracking: word search on grid',
  },

  coreConcept: {
    what: 'Given a 2D board and a word, determine whether the word exists as a path of adjacent cells (horizontally or vertically). The same cell cannot be used more than once.',
    why: 'DFS from each cell. At each cell, check if the current character matches word[index]. If yes, mark the cell as visited (or temporarily replace it), recurse into the four neighbors for the next index, then unmark. This is backtracking with grid state.',
    when: 'Grid path search where cells cannot be reused, word existence, Boggle-style problems.',
    properties: [
      'Four-directional adjacency.',
      'Mark cell visited before recursing, unmark after.',
      'Base case: index === word.length.',
      'Try every starting cell.',
    ],
  },

  intuition: {
    triggerWords: ['word search in grid', 'find word in board', 'adjacent cells', 'path of characters'],
    inputShape: '2D character board and a target word.',
    outputShape: 'Boolean whether the word exists.',
    whyNaiveFails: 'BFS finds shortest paths but does not naturally track "no reuse of cell within one path" for arbitrary word lengths. DFS with backtracking handles reuse correctly.',
    invariant: 'At every recursion step, the current cell matches word[index] and all previously visited cells form a valid prefix path.',
    mentalModel: 'Walk through the grid matching characters one by one. If you hit a mismatch or a dead end, step back and try another direction.',
  },

  patternRecognition: {
    clues: ['"Word Search".', '"Find if word exists in board".', '"Adjacent cells, no reuse".'],
    inputs: ['2D board', 'Word string'],
    constraints: ['O(R · C · 4^L) time (L = word length)', 'O(L) space'],
    thirtySecondProtocol: [
      'Is the board 2D? Yes.',
      'Can cells be reused? No, within one path.',
      'Do you need all paths or existence? Existence → short-circuit on true.',
    ],
  },

  sampleInputs: [
    { input: 'board=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word="ABCCED"', output: 'true', shape: 'classic', note: 'Path: A→B→C→C→E→D.' },
    { input: 'board=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word="SEE"', output: 'true', shape: 'shorter', note: 'Path: S→E→E.' },
    { input: 'board=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word="ABCB"', output: 'false', shape: 'reuse required', note: 'B would need to be reused.' },
    { input: 'board=[["A"]], word="A"', output: 'true', shape: 'single cell', note: 'Matches.' },
    { input: 'board=[["A"]], word="B"', output: 'false', shape: 'mismatch', note: 'No match.' },
    { input: 'board=[["A"]], word="AA"', output: 'false', shape: 'single cell, word longer', note: 'Cannot reuse the single cell.' },
    { input: 'board=[["a"]]+..., word="a"', output: 'true', shape: 'lowercase', note: 'Case matters.' },
  ],

  inputShapes: [
    'Word longer than cells → false',
    'Word empty → true',
    'Single cell → match or not',
    'All same characters, long word → depends on path length',
    'Diagonal not allowed → four directions only',
    'Case-sensitive',
  ],

  subpatternDispatch: [
    { if: 'Need all paths, not just existence', use: 'backtrackingGraph (all paths).' },
    { if: 'Need shortest path in grid', use: 'BFS (gridTraversal).' },
    { if: 'Need word break in a string', use: 'palindromePartitioning skeleton.' },
  ],

  steps: [
    { id: 0, title: 'Try Cell (0,0)', explanation: 'board[0][0]="A" matches word[0]="A". Mark visited.', invariant: 'First character matched.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCCED', path: [[0,0]], result: [], currentIdx: 0, action: 'Match A at (0,0).' } },
    { id: 1, title: 'Move to (0,1)', explanation: 'Neighbor (0,1)="B" matches word[1]="B". Mark.', invariant: 'Path length 2.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCCED', path: [[0,0],[0,1]], result: [], currentIdx: 1, action: 'Match B at (0,1).' } },
    { id: 2, title: 'Move to (0,2)', explanation: '(0,2)="C" matches word[2]="C". Mark.', invariant: 'Path length 3.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCCED', path: [[0,0],[0,1],[0,2]], result: [], currentIdx: 2, action: 'Match C at (0,2).' } },
    { id: 3, title: 'Move to (1,2)', explanation: '(1,2)="C" matches word[3]="C". Mark.', invariant: 'Path length 4.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCCED', path: [[0,0],[0,1],[0,2],[1,2]], result: [], currentIdx: 3, action: 'Match C at (1,2).' } },
    { id: 4, title: 'Move to (2,2)', explanation: '(2,2)="E" matches word[4]="E". Mark.', invariant: 'Path length 5.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCCED', path: [[0,0],[0,1],[0,2],[1,2],[2,2]], result: [], currentIdx: 4, action: 'Match E at (2,2).' } },
    { id: 5, title: 'Move to (2,1)', explanation: '(2,1)="D" matches word[5]="D". index=6 === word.length. Return true!', invariant: 'Full word matched.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCCED', path: [[0,0],[0,1],[0,2],[1,2],[2,2],[2,1]], result: [], currentIdx: 5, action: 'Word found! Return true.', found: true } },
    { id: 6, title: 'Backtrack on Mismatch', explanation: 'If word were "ABCB", after "ABC" the next B cannot reuse (0,1); the recursion would backtrack and eventually return false.', invariant: 'Backtracking restores the board after each failed attempt.', state: { board: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word: 'ABCB', path: [], result: [], currentIdx: -1, action: 'No valid path → false.' } },
  ],

  javaCode: `class Solution {
    public boolean exist(char[][] board, String word) {
        int rows = board.length, cols = board[0].length;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (dfs(board, r, c, word, 0)) return true;
            }
        }
        return false;
    }

    private boolean dfs(char[][] board, int r, int c, String word, int index) {
        if (index == word.length()) return true;
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return false;
        if (board[r][c] != word.charAt(index)) return false;

        char temp = board[r][c];
        board[r][c] = '#';

        boolean found = dfs(board, r + 1, c, word, index + 1)
                     || dfs(board, r - 1, c, word, index + 1)
                     || dfs(board, r, c + 1, word, index + 1)
                     || dfs(board, r, c - 1, word, index + 1);

        board[r][c] = temp;
        return found;
    }
}`,

  javaExplanation: [
    { line: 'if (index == word.length()) return true;', note: 'Base case: all characters matched.' },
    { line: 'if (board[r][c] != word.charAt(index)) return false;', note: 'Mismatch → prune this branch.' },
    { line: 'char temp = board[r][c]; board[r][c] = \'#\';', note: 'Mark visited by temporarily replacing the character.' },
    { line: 'board[r][c] = temp;', note: 'Restore after exploring all directions.' },
  ],

  jsCode: `function exist(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  const dfs = (r, c, index) => {
    if (index === word.length) return true;
    if (r < 0 || c < 0 || r >= rows || c >= cols) return false;
    if (board[r][c] !== word[index]) return false;

    const temp = board[r][c];
    board[r][c] = '#';

    const found =
      dfs(r + 1, c, index + 1) ||
      dfs(r - 1, c, index + 1) ||
      dfs(r, c + 1, index + 1) ||
      dfs(r, c - 1, index + 1);

    board[r][c] = temp;
    return found;
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }

  return false;
}`,

  complexity: { time: 'O(R · C · 4^L)', space: 'O(L)', aux: 'O(L)', explanation: 'R×C starting cells, each with up to 4 choices per character; recursion depth L.' },
  bruteForce: { time: 'O(R · C · 4^L)', space: 'O(L)', note: 'Same asymptotic; no faster general algorithm for arbitrary word search.' },
  commonMistakes: [
    { title: 'Not marking visited', detail: 'Allows reusing the same cell, which is invalid.' },
    { title: 'Not restoring the board', detail: 'Leaves visited marks that break subsequent starting-cell attempts.' },
  ],
  edgeCases: ['Word longer than cells: false.', 'Empty word: true.', 'Single cell: match or not.', 'Diagonal adjacency: not allowed.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Word Search', url: 'https://leetcode.com/problems/word-search/' },
    { level: 'Hard', title: 'Word Search II', url: 'https://leetcode.com/problems/word-search-ii/' },
  ],
  quickRevision: ['Try every starting cell.', 'Match character.', 'Mark visited.', 'Recurse 4 directions.', 'Restore board.'],
};

// ============================================================
// N-QUEENS — Constraint Satisfaction Backtracking
// ============================================================
export const nQueens = {
  id: 'n-queens',
  patternId: 'backtracking',
  title: 'N-Queens',
  subtitle: 'Place, Constrain, Backtrack',
  type: 'n-queens',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'Step 7: N-Queens (constraint satisfaction)',
    neetcode: 'Backtracking: N-Queens',
    leetcodeDiscuss: 'Archetype 9.4: N-Queens — one per row, column/diagonal sets',
    designGurus: 'Backtracking: N-Queens',
  },

  coreConcept: {
    what: 'Place N queens on an N×N board so no two share a row, column, or diagonal.',
    why: 'Place one queen per row and track occupied columns and diagonals. A conflict can be rejected immediately instead of exploring the rest of that branch.',
    when: 'Constraint-satisfaction problems asking for all valid arrangements or one valid configuration.',
    properties: [
      'One queen per row eliminates row conflicts by construction.',
      'For cell (r, c), diagonals are identified by r - c and r + c.',
      'Backtrack by undoing every set insertion and board placement.',
      'Output size can be large; runtime is exponential in N.',
    ],
  },

  intuition: {
    triggerWords: ['N-Queens', 'place queens', 'no two attack', 'board placement', 'constraint satisfaction'],
    inputShape: 'Board size N.',
    outputShape: 'All valid board configurations, each as an array of N row strings.',
    whyNaiveFails: 'Trying all N^N placements and validating only at complete boards is exponentially slower. Constraint tracking prunes conflicts at the moment they occur.',
    invariant: 'At row r, all previously placed queens are conflict-free; columns, diagonals, and anti-diagonals reflect exactly the queens placed so far.',
    mentalModel: 'Place one queen per row. Check column and both diagonals. If safe, place and recurse. If not, try the next column. If no column works, backtrack.',
  },

  patternRecognition: {
    clues: ['Place items under pairwise conflict constraints.', 'Need all valid board configurations.', 'A partial assignment can be pruned immediately.'],
    inputs: ['Board size N'],
    constraints: ['O(N!) worst case', 'O(N²) board space'],
    thirtySecondProtocol: [
      'Are constraints pairwise and local? Yes → track sets per constraint type.',
      'Do you need all solutions or one? Both use the same skeleton.',
      'Is there a diagonal index formula? r - c and r + c.',
    ],
  },

  sampleInputs: [
    { input: 'N=1', output: '[["Q"]]', shape: 'trivial', note: 'One queen on 1×1.' },
    { input: 'N=4', output: '[".Q..","...Q","Q...","..Q."] and ["..Q.","Q...","...Q",".Q.."]', shape: 'classic', note: '2 solutions.' },
    { input: 'N=2', output: '[]', shape: 'impossible', note: 'No valid placement.' },
    { input: 'N=3', output: '[]', shape: 'impossible', note: 'No valid placement.' },
    { input: 'N=5', output: '10 solutions', shape: 'larger', note: '10 solutions.' },
    { input: 'N=8', output: '92 solutions', shape: 'larger', note: 'Classic 8-queens.' },
    { input: 'N=0', output: '[[]] or [] depending on contract', shape: 'edge case', note: 'Check problem statement.' },
  ],

  inputShapes: [
    'N=1 → one solution',
    'N=2,3 → no solutions',
    'N=4 → 2 solutions',
    'N=8 → 92 solutions',
    'N≥4 → always at least one solution',
  ],

  subpatternDispatch: [
    { if: 'Need only the count of solutions', use: 'N-Queens II (same skeleton, count instead of record).' },
    { if: 'Need placement on a Sudoku board', use: 'sudokuSolver.' },
    { if: 'Need path search on a grid', use: 'wordSearch.' },
  ],

  steps: [
    { id: 0, title: 'Try First Row', explanation: 'For N=4, place a queen in row 0, column 0. Columns and diagonals are occupied; recurse to row 1.', invariant: 'One queen per row; column and diagonal sets track conflicts.', state: { board: ['.Q..','....','....','....'], path: [0], result: [], currentIdx: 1, action: 'Place Q at (0,0).' } },
    { id: 1, title: 'Prune Conflicts', explanation: 'In row 1, columns 0 and 1 conflict with (0,0), so skip them. Column 2 is safe; place a queen and continue.', invariant: 'Conflict checking is O(1) via sets.', state: { board: ['.Q..','..Q.','....','....'], path: [0,2], result: [], currentIdx: 2, action: 'Skip attacked cells; place at (1,2).' } },
    { id: 2, title: 'Record Complete Board', explanation: 'A complete branch produces [".Q..","...Q","Q...","..Q."]. Save a copy, then backtrack to find the other solution ["..Q.","Q...","...Q",".Q.."].', invariant: 'Complete boards recorded once.', state: { board: ['.Q..','...Q','Q...','..Q.'], path: [], result: [['.Q..','...Q','Q...','..Q.'], ['..Q.','Q...','...Q','.Q..']], currentIdx: 4, action: 'Two valid arrangements for N=4.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        boolean[] columns = new boolean[n];
        boolean[] down = new boolean[2 * n - 1];
        boolean[] up = new boolean[2 * n - 1];
        place(0, n, board, columns, down, up, result);
        return result;
    }

    private void place(int row, int n, char[][] board, boolean[] columns, boolean[] down, boolean[] up, List<List<String>> result) {
        if (row == n) {
            List<String> solution = new ArrayList<>();
            for (char[] line : board) solution.add(new String(line));
            result.add(solution);
            return;
        }

        for (int col = 0; col < n; col++) {
            int d = row - col + n - 1;
            int u = row + col;
            if (columns[col] || down[d] || up[u]) continue;
            columns[col] = down[d] = up[u] = true;
            board[row][col] = 'Q';
            place(row + 1, n, board, columns, down, up, result);
            board[row][col] = '.';
            columns[col] = down[d] = up[u] = false;
        }
    }
}`,

  javaExplanation: [
    { line: 'int d = row - col + n - 1, u = row + col;', note: 'Cells on the same diagonal share one of these two indices.' },
    { line: 'if (columns[col] || down[d] || up[u]) continue;', note: 'Reject attacked squares before recursing.' },
    { line: 'columns[col] = down[d] = up[u] = false;', note: 'Undo the placement state after returning from the branch.' },
  ],

  jsCode: `function solveNQueens(n) {
  const result = [];
  const board = Array.from({ length: n }, () => Array(n).fill('.'));
  const columns = new Set();
  const down = new Set();
  const up = new Set();

  const place = (row) => {
    if (row === n) {
      result.push(board.map(r => r.join('')));
      return;
    }

    for (let col = 0; col < n; col++) {
      const d = row - col;
      const u = row + col;
      if (columns.has(col) || down.has(d) || up.has(u)) continue;

      columns.add(col);
      down.add(d);
      up.add(u);
      board[row][col] = 'Q';

      place(row + 1);

      board[row][col] = '.';
      columns.delete(col);
      down.delete(d);
      up.delete(u);
    }
  };

  place(0);
  return result;
}`,

  complexity: { time: 'O(N!) worst case', space: 'O(N²) including board/output; O(N) auxiliary', aux: 'O(N)', explanation: 'One queen per row reduces choices, but the number of valid partial arrangements is still exponential.' },
  bruteForce: { time: 'O(N^N)', space: 'O(N²)', note: 'Try every column choice for every row and validate conflicts only at complete boards.' },
  commonMistakes: [
    { title: 'Check only columns', detail: 'Both diagonals also conflict; index them with row-col and row+col.' },
    { title: 'Forget to undo a constraint', detail: 'A stale column or diagonal mark incorrectly prunes later branches.' },
    { title: 'Store a mutable board reference', detail: 'Copy rows when adding a solution.' },
  ],
  edgeCases: ['N=1: one solution.', 'N=2,3: no solutions.', 'N=4: two solutions.', 'N=8: 92 solutions.'],
  interviewQuestions: [
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
    { level: 'Hard', title: 'N-Queens II', url: 'https://leetcode.com/problems/n-queens-ii/' },
  ],
  quickRevision: ['One queen per row.', 'Track columns and two diagonal IDs.', 'Place, recurse, undo.', 'Copy complete boards.'],
};

// ============================================================
// SUDOKU SOLVER — Constraint-Pruned Backtracking
// ============================================================
export const sudokuSolver = {
  id: 'sudoku-solver',
  patternId: 'backtracking',
  title: 'Sudoku Solver',
  subtitle: 'Constraint-Pruned Backtracking',
  type: 'sudoku-solver',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'Step 7: Sudoku Solver (constraint satisfaction)',
    neetcode: 'Backtracking: Sudoku Solver',
    leetcodeDiscuss: 'Archetype 9.4: Constraint satisfaction — rows/cols/boxes sets',
    designGurus: 'Backtracking: Sudoku',
  },

  coreConcept: {
    what: 'Fill every empty cell of a 9×9 Sudoku board with digits 1–9 so that each digit appears exactly once in every row, column, and 3×3 box.',
    why: 'Three sets (rows, cols, boxes) make constraint checking O(1). Whenever we place a digit we update all three; on backtrack we remove it. This prunes invalid branches before recursing, making the search dramatically faster than pure brute-force.',
    when: 'Constraint-satisfaction puzzles where a placement must satisfy multiple independent constraints simultaneously.',
    properties: [
      'Three sets of size 9: rows[r], cols[c], boxes[(r//3)*3 + c//3].',
      'Pre-populate sets with the given clues before solving.',
      'Try digits 1–9 for each empty cell; skip if any set already contains that digit.',
      'Backtrack by removing from all three sets and resetting the cell to empty.',
    ],
  },

  intuition: {
    triggerWords: ['solve Sudoku', 'fill the board', 'unique in row/column/box', 'constraint satisfaction'],
    inputShape: '9×9 char board; "." marks empty cells, "1"–"9" are pre-filled clues.',
    outputShape: 'Solved board (mutated in place) or boolean success.',
    whyNaiveFails: 'Without constraint sets, every digit check scans the row, column, and box: O(27) per check. With sets, it is O(1).',
    invariant: 'At every recursion step, all placed digits satisfy row, column, and box uniqueness; the three sets reflect exactly the placed digits.',
    mentalModel: 'Fill one empty cell at a time. Try digits 1–9. Skip any digit that already appears in the cell\'s row, column, or box. If no digit works, backtrack.',
  },

  patternRecognition: {
    clues: ['"Solve a Sudoku" or "fill the board".', 'Each element must be unique in its row, column, and sub-grid.', 'The problem guarantees exactly one valid solution.'],
    inputs: ['9×9 char board with "." for empty cells'],
    constraints: ['Exactly one solution exists (per LeetCode 37 contract).'],
    thirtySecondProtocol: [
      'Are constraints threefold (row, col, box)? Yes → three sets.',
      'Is the board size fixed 9×9? Yes.',
      'Do you need to mutate the board or return a new one? Usually mutate.',
    ],
  },

  sampleInputs: [
    { input: 'Classic 9×9 puzzle', output: 'Solved board', shape: 'standard', note: 'LeetCode 37 contract: unique solution.' },
    { input: 'Empty 9×9 board', output: 'Any valid Sudoku (many solutions)', shape: 'underconstrained', note: 'Backtracking returns the first one.' },
    { input: 'Nearly filled board (one empty cell)', output: 'Trivial fill', shape: 'one empty', note: 'Only one digit fits.' },
    { input: 'Invalid board (duplicate in a row)', output: 'No solution (contract violation)', shape: 'invalid input', note: 'Not required by LeetCode 37.' },
    { input: '4×4 Sudoku variant', output: 'Different board size', shape: 'variant', note: 'Adjust box size and digit range.' },
  ],

  inputShapes: [
    'Unique solution → standard case',
    'Multiple solutions → first valid board returned',
    'One empty cell → trivial',
    'Invalid clue board → no solution (contract violation)',
    'Empty board → many solutions',
  ],

  subpatternDispatch: [
    { if: 'Need all solutions', use: 'Remove the early return and collect all boards.' },
    { if: 'Need N-Queens instead', use: 'nQueens.' },
    { if: 'Need word search', use: 'wordSearch.' },
  ],

  steps: [
    { id: 0, title: 'Pre-populate Constraint Sets', explanation: 'Scan the board and add every given digit to its row set, column set, and box set. This turns all future constraint checks into O(1) lookups.', invariant: 'Sets reflect the given clues.', state: { board: ['53..7....','6..195...','.98....6.','8...6...3','4..8.3..1','7...2...6','.6....28.','...419..5','....8..79'], action: 'Build rows/cols/boxes from clues.' } },
    { id: 1, title: 'Find Next Empty Cell', explanation: 'Scan row by row, left to right, for the first ".". If none exists, the board is solved — return true.', invariant: 'The first empty cell is the next decision point.', state: { board: 'partial board', action: 'Locate first empty cell (r, c).' } },
    { id: 2, title: 'Try Each Digit 1–9', explanation: 'For the empty cell (r, c), try digit d from "1" to "9". Compute boxIndex = (r//3)*3 + (c//3). If d is absent from rows[r], cols[c], and boxes[boxIndex], place d and add it to all three sets.', invariant: 'Only conflict-free digits are tried.', state: { board: 'partial board', action: 'Place d if no conflict.' } },
    { id: 3, title: 'Recurse and Backtrack', explanation: 'After placing d, recurse to solve the remaining empty cells. If the recursive call returns true, propagate true upward. Otherwise, remove d and try the next digit.', invariant: 'Backtracking restores the board and sets exactly.', state: { board: 'partial board', action: 'On failure: reset cell, remove d from sets.' } },
    { id: 4, title: 'Exhausted All Digits', explanation: 'If none of the nine digits leads to a solution, return false to trigger backtracking at the caller.', invariant: 'No digit works → backtrack up.', state: { board: 'partial board', action: 'Return false.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    private final Set<Character>[] rows = new HashSet[9];
    private final Set<Character>[] cols = new HashSet[9];
    private final Set<Character>[] boxes = new HashSet[9];

    public void solveSudoku(char[][] board) {
        for (int i = 0; i < 9; i++) {
            rows[i] = new HashSet<>();
            cols[i] = new HashSet<>();
            boxes[i] = new HashSet<>();
        }

        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++)
                if (board[r][c] != '.') {
                    char d = board[r][c];
                    int box = (r / 3) * 3 + (c / 3);
                    rows[r].add(d);
                    cols[c].add(d);
                    boxes[box].add(d);
                }

        solve(board);
    }

    private boolean solve(char[][] board) {
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] != '.') continue;
                int box = (r / 3) * 3 + (c / 3);
                for (char d = '1'; d <= '9'; d++) {
                    if (rows[r].contains(d) || cols[c].contains(d) || boxes[box].contains(d)) continue;
                    board[r][c] = d;
                    rows[r].add(d); cols[c].add(d); boxes[box].add(d);
                    if (solve(board)) return true;
                    board[r][c] = '.';
                    rows[r].remove(d); cols[c].remove(d); boxes[box].remove(d);
                }
                return false;
            }
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'private final Set<Character>[] rows/cols/boxes', note: 'O(1) containment checks replace O(N) board scans.' },
    { line: 'int box = (r / 3) * 3 + (c / 3);', note: 'Maps 9 non-overlapping 3×3 sub-grids to indices 0–8.' },
    { line: 'if (rows[r].contains(d) || ...)', note: 'Prune immediately: skip a digit that violates any constraint.' },
    { line: 'if (solve(board)) return true;', note: 'Propagate success upward; short-circuit as soon as complete.' },
    { line: 'board[r][c] = \'.\'; rows[r].remove(d); ...', note: 'Full backtrack: undo board change and all three sets.' },
  ],

  jsCode: `function solveSudoku(board) {
  const rows = Array.from({ length: 9 }, () => new Set());
  const cols = Array.from({ length: 9 }, () => new Set());
  const boxes = Array.from({ length: 9 }, () => new Set());

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const d = board[r][c];
      if (d !== '.') {
        const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        rows[r].add(d);
        cols[c].add(d);
        boxes[box].add(d);
      }
    }
  }

  const solve = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] !== '.') continue;
        const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);

        for (let d = 1; d <= 9; d++) {
          const ch = String(d);
          if (rows[r].has(ch) || cols[c].has(ch) || boxes[box].has(ch)) continue;
          board[r][c] = ch;
          rows[r].add(ch);
          cols[c].add(ch);
          boxes[box].add(ch);

          if (solve()) return true;

          board[r][c] = '.';
          rows[r].delete(ch);
          cols[c].delete(ch);
          boxes[box].delete(ch);
        }
        return false;
      }
    }
    return true;
  };

  solve();
  return board;
}`,

  complexity: { time: 'O(9^E) worst case where E = number of empty cells', space: 'O(E)', aux: 'O(1) board-fixed (3 sets of 9 each)', explanation: 'Constraint sets prune the vast majority of branches; practical runtime on valid puzzles is near-instant.' },
  bruteForce: { time: 'O(9^81)', space: 'O(81)', note: 'Without constraint tracking, every cell retries by scanning row, column, and box.' },
  commonMistakes: [
    { title: 'Forgetting to pre-populate the constraint sets', detail: 'Given clues become invisible to the checker, allowing invalid placements.' },
    { title: 'Wrong box index formula', detail: 'Correct formula is (row/3)*3 + (col/3).' },
    { title: 'Not backtracking all three sets', detail: 'Stale constraints block valid future placements.' },
  ],
  edgeCases: ['One empty cell: trivial.', 'Empty board: many solutions, first returned.', 'Invalid board: contract violation.'],
  interviewQuestions: [
    { level: 'Hard', title: 'Sudoku Solver', url: 'https://leetcode.com/problems/sudoku-solver/' },
    { level: 'Medium', title: 'Valid Sudoku', url: 'https://leetcode.com/problems/valid-sudoku/' },
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
  ],
  quickRevision: ['Pre-populate rows/cols/boxes sets.', 'Find first empty cell; try 1–9.', 'Skip if digit in any set.', 'Place + update sets + recurse.', 'On failure: reset and remove from sets.'],
};

// ============================================================
// GENERATE PARENTHESES — String Building Backtracking
// ============================================================
export const generateParentheses = {
  id: 'generate-parentheses',
  patternId: 'backtracking',
  title: 'Generate Parentheses',
  subtitle: 'String Building with Balance Constraint',
  type: 'generate-parentheses',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Step 7: Generate all balanced parentheses',
    neetcode: 'Backtracking: Generate Parentheses',
    leetcodeDiscuss: 'Archetype 9.5: String building — open/close counters',
    designGurus: 'Backtracking: balanced parentheses',
  },

  coreConcept: {
    what: 'Given n pairs of parentheses, generate all combinations of well-formed parentheses.',
    why: 'Track open and close counts. You can add "(" if open < n. You can add ")" if close < open. When path length equals 2n, record. This generates exactly the valid balanced strings without duplicates.',
    when: 'Generating all valid strings under a balance/count constraint, expression building.',
    inputShape: 'Integer n (number of pairs).',
    outputShape: 'Array of valid parenthesis strings.',
    whyNaiveFails: 'Generating all 2^(2n) strings and filtering valid ones is exponentially wasteful. The open/close counters prune invalid prefixes immediately.',
    invariant: 'At every node, the current prefix has open >= close (never more closing than opening parentheses), and open <= n, close <= n.',
    mentalModel: 'Build the string left to right. You have n opening and n closing parentheses. You may place an opening whenever fewer than n openings have been placed. You may place a closing only if more openings than closings have been placed.',
  },

  patternRecognition: {
    clues: ['"Generate all valid parentheses".', '"Balanced parentheses".', '"n pairs of parentheses".'],
    inputs: ['Integer n'],
    outputShape: 'Array of valid strings',
    constraints: ['O(4^n / √n) time (Catalan number)', 'O(n) space'],
    thirtySecondProtocol: [
      'Is there a balance constraint? Yes → track open and close counts.',
      'Can you add a closing without an opening? No → prune.',
      'Do you need the count only? Use the Catalan number formula.',
    ],
  },

  sampleInputs: [
    { input: 'n=1', output: '["()"]', shape: 'trivial', note: 'One pair.' },
    { input: 'n=2', output: '["(())","()()"]', shape: 'small', note: '2 valid strings.' },
    { input: 'n=3', output: '["((()))","(()())","(())()","()(())","()()()"]', shape: 'classic', note: '5 valid strings (Catalan C₃ = 5).' },
    { input: 'n=4', output: '14 valid strings', shape: 'larger', note: 'C₄ = 14.' },
    { input: 'n=0', output: '[""]', shape: 'zero pairs', note: 'Empty string is valid.' },
    { input: 'n=5', output: '42 valid strings', shape: 'larger', note: 'C₅ = 42.' },
  ],

  inputShapes: [
    'n=0 → [""]',
    'n=1 → ["()"]',
    'n=2 → 2 strings',
    'n=3 → 5 strings',
    'Output size = Catalan number Cₙ',
  ],

  subpatternDispatch: [
    { if: 'Need only the count', use: 'Catalan number formula.' },
    { if: 'Need valid parentheses check for a fixed string', use: 'Stack-based validity check.' },
    { if: 'Need all combinations of a fixed alphabet with counts', use: 'Same counter-based skeleton.' },
  ],

  steps: [
    { id: 0, title: 'Start with Empty String', explanation: 'n=3. path="", open=0, close=0.', invariant: 'open >= close always.', state: { n: 3, path: '', open: 0, close: 0, result: [], action: 'Start.' } },
    { id: 1, title: 'Open: "("', explanation: 'open=0 < 3 → can add "(". path="(", open=1, close=0.', invariant: 'First character must be "(".', state: { n: 3, path: '(', open: 1, close: 0, result: [], action: 'Add "(". open=1.' } },
    { id: 2, title: 'Open: "(("', explanation: 'open=1 < 3 → add "(". path="((", open=2, close=0.', invariant: 'Prefix is valid (more opens than closes).', state: { n: 3, path: '((', open: 2, close: 0, result: [], action: 'Add "(". open=2.' } },
    { id: 3, title: 'Open: "((("', explanation: 'open=2 < 3 → add "(". path="(((", open=3, close=0.', invariant: 'All opens used.', state: { n: 3, path: '(((', open: 3, close: 0, result: [], action: 'Add "(". open=3.' } },
    { id: 4, title: 'Close: "((()"', explanation: 'close=0 < open=3 → add ")". path="((()", open=3, close=1.', invariant: 'Closing allowed when close < open.', state: { n: 3, path: '((()', open: 3, close: 1, result: [], action: 'Add ")". close=1.' } },
    { id: 5, title: 'Close: "((())"', explanation: 'close=1 < 3 → add ")". path="((())", open=3, close=2.', invariant: 'Still more opens than closes.', state: { n: 3, path: '((())', open: 3, close: 2, result: [], action: 'Add ")". close=2.' } },
    { id: 6, title: 'Close: "((()))"', explanation: 'close=2 < 3 → add ")". path="((()))", length=6=2n. Record.', invariant: 'Complete valid string.', state: { n: 3, path: '((()))', open: 3, close: 3, result: ['((()))'], action: 'Record "((()))".' } },
    { id: 7, title: 'Backtrack and Try Alternatives', explanation: 'Backtrack to "(((" then try ")" earlier, then "(" later, etc. The open/close counters guarantee only valid prefixes are explored.', invariant: 'All Catalan C₃ = 5 strings generated.', state: { n: 3, path: '', open: 0, close: 0, result: ['((()))','(()())','(())()','()(())','()()()'], action: 'Done. 5 strings.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(n, 0, 0, new StringBuilder(), result);
        return result;
    }

    private void backtrack(int n, int open, int close, StringBuilder path, List<String> result) {
        if (path.length() == 2 * n) {
            result.add(path.toString());
            return;
        }

        if (open < n) {
            path.append('(');
            backtrack(n, open + 1, close, path, result);
            path.deleteCharAt(path.length() - 1);
        }

        if (close < open) {
            path.append(')');
            backtrack(n, open, close + 1, path, result);
            path.deleteCharAt(path.length() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (path.length() == 2 * n)', note: 'Base case: all 2n parentheses placed.' },
    { line: 'if (open < n)', note: 'Can add an opening parenthesis if fewer than n have been used.' },
    { line: 'if (close < open)', note: 'Can add a closing parenthesis only if more openings than closings exist.' },
  ],

  jsCode: `function generateParenthesis(n) {
  const result = [];

  const backtrack = (open, close, path) => {
    if (path.length === 2 * n) {
      result.push(path);
      return;
    }

    if (open < n) {
      backtrack(open + 1, close, path + '(');
    }

    if (close < open) {
      backtrack(open, close + 1, path + ')');
    }
  };

  backtrack(0, 0, '');
  return result;
}`,

  complexity: { time: 'O(4^n / √n)', space: 'O(n)', aux: 'O(n)', explanation: 'Catalan number of valid strings; each string has length 2n.' },
  bruteForce: { time: 'O(2^(2n) · n)', space: 'O(2^(2n))', note: 'Generate all 2^(2n) parenthesis strings and filter by validity.' },
  commonMistakes: [
    { title: 'Adding ")" when close > open', detail: 'Invalid prefix; must check close < open.' },
    { title: 'Not checking open < n', detail: 'Generates strings with more than n opening parentheses.' },
  ],
  edgeCases: ['n=0: [""].', 'n=1: ["()"].', 'Large n: output grows as Catalan number.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Generate Parentheses', url: 'https://leetcode.com/problems/generate-parentheses/' },
  ],
  quickRevision: ['Track open and close counts.', 'Add "(" if open < n.', 'Add ")" if close < open.', 'Record when length = 2n.'],
};

// ============================================================
// ATTACH IMPLEMENTATIONS
// ============================================================
attachImplementations(subsets, {
  pseudocode: `BACKTRACK(start, path):
  append a copy of path to result
  FOR i from start to N - 1:
    append nums[i] to path
    BACKTRACK(i + 1, path)
    remove last item from path`,
  python: `class Solution:
  def subsets(self, nums: list[int]) -> list[list[int]]:
    result = []
    def backtrack(start, path):
      result.append(path.copy())
      for index in range(start, len(nums)):
        path.append(nums[index])
        backtrack(index + 1, path)
        path.pop()
    backtrack(0, [])
    return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void backtrack(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& result) {
    result.push_back(path);
    for (int i = start; i < nums.size(); i++) {
      path.push_back(nums[i]);
      backtrack(nums, i + 1, path, result);
      path.pop_back();
    }
  }
public:
  vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> result; vector<int> path;
    backtrack(nums, 0, path, result);
    return result;
  }
};`,
});

attachImplementations(subsetsWithDuplicates, {
  pseudocode: `SORT nums
BACKTRACK(start, path):
  append a copy of path to result
  FOR i from start to N - 1:
    IF i > start AND nums[i] == nums[i - 1]: CONTINUE
    append nums[i]
    BACKTRACK(i + 1, path)
    remove last item`,
  python: `class Solution:
  def subsetsWithDup(self, nums: list[int]) -> list[list[int]]:
    nums.sort()
    result, path = [], []
    def backtrack(start):
      result.append(path.copy())
      for index in range(start, len(nums)):
        if index > start and nums[index] == nums[index - 1]:
          continue
        path.append(nums[index])
        backtrack(index + 1)
        path.pop()
    backtrack(0)
    return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
  void backtrack(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& result) {
    result.push_back(path);
    for (int i = start; i < nums.size(); i++) {
      if (i > start && nums[i] == nums[i - 1]) continue;
      path.push_back(nums[i]);
      backtrack(nums, i + 1, path, result);
      path.pop_back();
    }
  }
public:
  vector<vector<int>> subsetsWithDup(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result; vector<int> path;
    backtrack(nums, 0, path, result);
    return result;
  }
};`,
});

attachImplementations(combinations, {
  pseudocode: `BACKTRACK(start, path):
  IF path.length == k: record a copy; RETURN
  remainingSlots ← k - path.length
  FOR i from start to n - remainingSlots + 1:
    append i
    BACKTRACK(i + 1, path)
    remove last item`,
  python: `class Solution:
  def combine(self, n: int, k: int) -> list[list[int]]:
    result, path = [], []
    def backtrack(start):
      if len(path) == k:
        result.append(path.copy())
        return
      remaining = k - len(path)
      for i in range(start, n - remaining + 2):
        path.append(i)
        backtrack(i + 1)
        path.pop()
    backtrack(1)
    return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void backtrack(int n, int k, int start, vector<int>& path, vector<vector<int>>& result) {
    if ((int)path.size() == k) { result.push_back(path); return; }
    int remaining = k - path.size();
    for (int i = start; i <= n - remaining + 1; i++) {
      path.push_back(i);
      backtrack(n, k, i + 1, path, result);
      path.pop_back();
    }
  }
public:
  vector<vector<int>> combine(int n, int k) {
    vector<vector<int>> result; vector<int> path;
    backtrack(n, k, 1, path, result);
    return result;
  }
};`,
});

attachImplementations(combinationSum, {
  pseudocode: `SORT candidates
BACKTRACK(start, remain, path):
  IF remain == 0: record a copy; RETURN
  FOR i from start to N - 1:
    IF candidates[i] > remain: BREAK
    append candidates[i]
    BACKTRACK(i, remain - candidates[i], path)
    remove last item`,
  python: `class Solution:
  def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    result, path = [], []
    def backtrack(start, remain):
      if remain == 0:
        result.append(path.copy())
        return
      for index in range(start, len(candidates)):
        if candidates[index] > remain:
          break
        path.append(candidates[index])
        backtrack(index, remain - candidates[index])
        path.pop()
    backtrack(0, target)
    return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
  void backtrack(vector<int>& candidates, int start, int remain, vector<int>& path, vector<vector<int>>& result) {
    if (remain == 0) { result.push_back(path); return; }
    for (int i = start; i < candidates.size() && candidates[i] <= remain; i++) {
      path.push_back(candidates[i]);
      backtrack(candidates, i, remain - candidates[i], path, result);
      path.pop_back();
    }
  }
public:
  vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> result; vector<int> path;
    backtrack(candidates, 0, target, path, result);
    return result;
  }
};`,
});

attachImplementations(combinationSumII, {
  pseudocode: `SORT candidates
BACKTRACK(start, remain, path):
  IF remain == 0: record a copy; RETURN
  FOR i from start to N - 1:
    IF i > start AND candidates[i] == candidates[i - 1]: CONTINUE
    IF candidates[i] > remain: BREAK
    append candidates[i]
    BACKTRACK(i + 1, remain - candidates[i], path)
    remove last item`,
  python: `class Solution:
  def combinationSum2(self, candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    result, path = [], []
    def backtrack(start, remain):
      if remain == 0:
        result.append(path.copy())
        return
      for index in range(start, len(candidates)):
        if index > start and candidates[index] == candidates[index - 1]:
          continue
        if candidates[index] > remain:
          break
        path.append(candidates[index])
        backtrack(index + 1, remain - candidates[index])
        path.pop()
    backtrack(0, target)
    return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
  void backtrack(vector<int>& candidates, int start, int remain, vector<int>& path, vector<vector<int>>& result) {
    if (remain == 0) { result.push_back(path); return; }
    for (int i = start; i < candidates.size(); i++) {
      if (i > start && candidates[i] == candidates[i - 1]) continue;
      if (candidates[i] > remain) break;
      path.push_back(candidates[i]);
      backtrack(candidates, i + 1, remain - candidates[i], path, result);
      path.pop_back();
    }
  }
public:
  vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> result; vector<int> path;
    backtrack(candidates, 0, target, path, result);
    return result;
  }
};`,
});

attachImplementations(combinationSumIII, {
  pseudocode: `BACKTRACK(start, remain, path):
  IF path.length == k AND remain == 0: record a copy; RETURN
  IF path.length > k OR remain < 0: RETURN
  FOR i from start to 9:
    IF i > remain: BREAK
    append i
    BACKTRACK(i + 1, remain - i, path)
    remove last item`,
  python: `class Solution:
  def combinationSum3(self, k: int, n: int) -> list[list[int]]:
    result, path = [], []
    def backtrack(start, remain):
      if len(path) == k and remain == 0:
        result.append(path.copy())
        return
      if len(path) > k or remain < 0:
        return
      for i in range(start, 10):
        if i > remain:
          break
        path.append(i)
        backtrack(i + 1, remain - i)
        path.pop()
    backtrack(1, n)
    return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void backtrack(int k, int start, int remain, vector<int>& path, vector<vector<int>>& result) {
    if ((int)path.size() == k && remain == 0) { result.push_back(path); return; }
    if ((int)path.size() > k || remain < 0) return;
    for (int i = start; i <= 9 && i <= remain; i++) {
      path.push_back(i);
      backtrack(k, i + 1, remain - i, path, result);
      path.pop_back();
    }
  }
public:
  vector<vector<int>> combinationSum3(int k, int n) {
    vector<vector<int>> result; vector<int> path;
    backtrack(k, 1, n, path, result);
    return result;
  }
};`,
});

attachImplementations(permutations, {
  pseudocode: `BACKTRACK(path, used):
  IF path contains N elements: record a copy; RETURN
  FOR each index i:
    IF used[i]: CONTINUE
    mark used[i]; append nums[i]
    BACKTRACK(path, used)
    remove last item; unmark used[i]`,
  python: `class Solution:
  def permute(self, nums: list[int]) -> list[list[int]]:
    result, path, used = [], [], [False] * len(nums)
    def backtrack():
      if len(path) == len(nums):
        result.append(path.copy())
        return
      for index, value in enumerate(nums):
        if used[index]:
          continue
        used[index] = True
        path.append(value)
        backtrack()
        path.pop()
        used[index] = False
    backtrack()
    return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void backtrack(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& result) {
    if (path.size() == nums.size()) { result.push_back(path); return; }
    for (int i = 0; i < nums.size(); i++) {
      if (used[i]) continue;
      used[i] = true; path.push_back(nums[i]);
      backtrack(nums, used, path, result);
      path.pop_back(); used[i] = false;
    }
  }
public:
  vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> result; vector<int> path; vector<bool> used(nums.size(), false);
    backtrack(nums, used, path, result);
    return result;
  }
};`,
});

attachImplementations(permutationsWithDuplicates, {
  pseudocode: `SORT nums
BACKTRACK(path, used):
  IF path.length == N: record a copy; RETURN
  FOR i from 0 to N - 1:
    IF used[i]: CONTINUE
    IF i > 0 AND nums[i] == nums[i-1] AND NOT used[i-1]: CONTINUE
    mark used[i]; append nums[i]
    BACKTRACK(path, used)
    remove last item; unmark used[i]`,
  python: `class Solution:
  def permuteUnique(self, nums: list[int]) -> list[list[int]]:
    nums.sort()
    result, path, used = [], [], [False] * len(nums)
    def backtrack():
      if len(path) == len(nums):
        result.append(path.copy())
        return
      for index, value in enumerate(nums):
        if used[index]:
          continue
        if index > 0 and nums[index] == nums[index - 1] and not used[index - 1]:
          continue
        used[index] = True
        path.append(value)
        backtrack()
        path.pop()
        used[index] = False
    backtrack()
    return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
  void backtrack(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& result) {
    if (path.size() == nums.size()) { result.push_back(path); return; }
    for (int i = 0; i < nums.size(); i++) {
      if (used[i]) continue;
      if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
      used[i] = true; path.push_back(nums[i]);
      backtrack(nums, used, path, result);
      path.pop_back(); used[i] = false;
    }
  }
public:
  vector<vector<int>> permuteUnique(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result; vector<int> path; vector<bool> used(nums.size(), false);
    backtrack(nums, used, path, result);
    return result;
  }
};`,
});

attachImplementations(letterCombinations, {
  pseudocode: `IF digits is empty: RETURN []
MAP = {2:"abc",3:"def",4:"ghi",5:"jkl",6:"mno",7:"pqrs",8:"tuv",9:"wxyz"}
BACKTRACK(index, path):
  IF index == digits.length: record path; RETURN
  FOR each letter in MAP[digits[index]]:
    BACKTRACK(index + 1, path + letter)`,
  python: `class Solution:
  def letterCombinations(self, digits: str) -> list[str]:
    if not digits:
      return []
    mapping = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
               '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}
    result = []
    def backtrack(index, path):
      if index == len(digits):
        result.append(path)
        return
      for ch in mapping[digits[index]]:
        backtrack(index + 1, path + ch)
    backtrack(0, '')
    return result`,
  cpp: `#include <string>
#include <vector>
#include <unordered_map>
using namespace std;

class Solution {
  void backtrack(const string& digits, int index, string& path, vector<string>& result, const unordered_map<char, string>& mapping) {
    if (index == digits.size()) { result.push_back(path); return; }
    for (char ch : mapping.at(digits[index])) {
      path.push_back(ch);
      backtrack(digits, index + 1, path, result, mapping);
      path.pop_back();
    }
  }
public:
  vector<string> letterCombinations(string digits) {
    if (digits.empty()) return {};
    unordered_map<char, string> mapping = {
      {'2', "abc"}, {'3', "def"}, {'4', "ghi"}, {'5', "jkl"},
      {'6', "mno"}, {'7', "pqrs"}, {'8', "tuv"}, {'9', "wxyz"}
    };
    vector<string> result; string path;
    backtrack(digits, 0, path, result, mapping);
    return result;
  }
};`,
});

attachImplementations(palindromePartitioning, {
  pseudocode: `BACKTRACK(start, path):
  IF start == s.length: record a copy; RETURN
  FOR end from start to s.length - 1:
    IF isPalindrome(s, start, end):
      append s[start..end]
      BACKTRACK(end + 1, path)
      remove last item`,
  python: `class Solution:
  def partition(self, s: str) -> list[list[str]]:
    result, path = [], []
    def is_palindrome(left, right):
      while left < right:
        if s[left] != s[right]:
          return False
        left += 1
        right -= 1
      return True
    def backtrack(start):
      if start == len(s):
        result.append(path.copy())
        return
      for end in range(start, len(s)):
        if is_palindrome(start, end):
          path.append(s[start:end + 1])
          backtrack(end + 1)
          path.pop()
    backtrack(0)
    return result`,
  cpp: `#include <string>
#include <vector>
using namespace std;

class Solution {
  bool isPalindrome(const string& s, int l, int r) {
    while (l < r) if (s[l++] != s[r--]) return false;
    return true;
  }
  void backtrack(const string& s, int start, vector<string>& path, vector<vector<string>>& result) {
    if (start == s.size()) { result.push_back(path); return; }
    for (int end = start; end < s.size(); end++) {
      if (isPalindrome(s, start, end)) {
        path.push_back(s.substr(start, end - start + 1));
        backtrack(s, end + 1, path, result);
        path.pop_back();
      }
    }
  }
public:
  vector<vector<string>> partition(string s) {
    vector<vector<string>> result; vector<string> path;
    backtrack(s, 0, path, result);
    return result;
  }
};`,
});

attachImplementations(wordSearch, {
  pseudocode: `FOR each cell (r, c):
  IF DFS(r, c, 0): RETURN true
RETURN false

DFS(r, c, index):
  IF index == word.length: RETURN true
  IF out of bounds OR board[r][c] != word[index]: RETURN false
  mark board[r][c] as visited
  found ← DFS(r+1, c, index+1) OR DFS(r-1, c, index+1) OR DFS(r, c+1, index+1) OR DFS(r, c-1, index+1)
  unmark board[r][c]
  RETURN found`,
  python: `class Solution:
  def exist(self, board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])
    def dfs(r, c, index):
      if index == len(word):
        return True
      if r < 0 or c < 0 or r >= rows or c >= cols or board[r][c] != word[index]:
        return False
      temp = board[r][c]
      board[r][c] = '#'
      found = (dfs(r + 1, c, index + 1) or dfs(r - 1, c, index + 1)
               or dfs(r, c + 1, index + 1) or dfs(r, c - 1, index + 1))
      board[r][c] = temp
      return found
    for r in range(rows):
      for c in range(cols):
        if dfs(r, c, 0):
          return True
    return False`,
  cpp: `#include <vector>
#include <string>
using namespace std;

class Solution {
  bool dfs(vector<vector<char>>& board, int r, int c, const string& word, int index) {
    if (index == word.size()) return true;
    if (r < 0 || c < 0 || r >= board.size() || c >= board[0].size() || board[r][c] != word[index]) return false;
    char temp = board[r][c]; board[r][c] = '#';
    bool found = dfs(board, r + 1, c, word, index + 1) || dfs(board, r - 1, c, word, index + 1)
              || dfs(board, r, c + 1, word, index + 1) || dfs(board, r, c - 1, word, index + 1);
    board[r][c] = temp;
    return found;
  }
public:
  bool exist(vector<vector<char>>& board, string word) {
    for (int r = 0; r < board.size(); r++)
      for (int c = 0; c < board[0].size(); c++)
        if (dfs(board, r, c, word, 0)) return true;
    return false;
  }
};`,
});

attachImplementations(nQueens, {
  pseudocode: `PLACE(row):
  IF row == N: save board; RETURN
  FOR col from 0 to N - 1:
    IF col or either diagonal is occupied: CONTINUE
    mark column and diagonals; place queen
    PLACE(row + 1)
    remove queen; unmark column and diagonals`,
  python: `class Solution:
  def solveNQueens(self, n: int) -> list[list[str]]:
    result, board = [], [['.'] * n for _ in range(n)]
    columns, down, up = set(), set(), set()
    def place(row):
      if row == n:
        result.append([''.join(line) for line in board])
        return
      for col in range(n):
        d, u = row - col, row + col
        if col in columns or d in down or u in up:
          continue
        columns.add(col); down.add(d); up.add(u); board[row][col] = 'Q'
        place(row + 1)
        board[row][col] = '.'; columns.remove(col); down.remove(d); up.remove(u)
    place(0)
    return result`,
  cpp: `#include <vector>
#include <string>
using namespace std;

class Solution {
  void place(int row, int n, vector<string>& board, vector<bool>& columns,
             vector<bool>& down, vector<bool>& up, vector<vector<string>>& result) {
    if (row == n) { result.push_back(board); return; }
    for (int col = 0; col < n; col++) {
      int d = row - col + n - 1, u = row + col;
      if (columns[col] || down[d] || up[u]) continue;
      columns[col] = down[d] = up[u] = true; board[row][col] = 'Q';
      place(row + 1, n, board, columns, down, up, result);
      board[row][col] = '.'; columns[col] = down[d] = up[u] = false;
    }
  }
public:
  vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> result; vector<string> board(n, string(n, '.'));
    vector<bool> columns(n, false), down(2 * n - 1, false), up(2 * n - 1, false);
    place(0, n, board, columns, down, up, result);
    return result;
  }
};`,
});

attachImplementations(sudokuSolver, {
  pseudocode: `BUILD rows[9], cols[9], boxes[9] from given digits
SOLVE():
  FOR each cell (r, c):
    IF board[r][c] != '.': CONTINUE
    box ← (r // 3) * 3 + c // 3
    FOR d from 1 to 9:
      IF d in rows[r] or cols[c] or boxes[box]: CONTINUE
      place d; add to sets
      IF SOLVE(): RETURN true
      remove d; remove from sets
    RETURN false
  RETURN true`,
  python: `class Solution:
  def solveSudoku(self, board: list[list[str]]) -> None:
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
      for c in range(9):
        d = board[r][c]
        if d != '.':
          box = (r // 3) * 3 + c // 3
          rows[r].add(d); cols[c].add(d); boxes[box].add(d)
    def solve():
      for r in range(9):
        for c in range(9):
          if board[r][c] != '.':
            continue
          box = (r // 3) * 3 + c // 3
          for d in '123456789':
            if d in rows[r] or d in cols[c] or d in boxes[box]:
              continue
            board[r][c] = d
            rows[r].add(d); cols[c].add(d); boxes[box].add(d)
            if solve():
              return True
            board[r][c] = '.'
            rows[r].remove(d); cols[c].remove(d); boxes[box].remove(d)
          return False
      return True
    solve()`,
  cpp: `#include <vector>
#include <unordered_set>
using namespace std;

class Solution {
  unordered_set<char> rows[9], cols[9], boxes[9];
  bool solve(vector<vector<char>>& board) {
    for (int r = 0; r < 9; r++)
      for (int c = 0; c < 9; c++) {
        if (board[r][c] != '.') continue;
        int box = (r / 3) * 3 + (c / 3);
        for (char d = '1'; d <= '9'; d++) {
          if (rows[r].count(d) || cols[c].count(d) || boxes[box].count(d)) continue;
          board[r][c] = d; rows[r].insert(d); cols[c].insert(d); boxes[box].insert(d);
          if (solve(board)) return true;
          board[r][c] = '.'; rows[r].erase(d); cols[c].erase(d); boxes[box].erase(d);
        }
        return false;
      }
    return true;
  }
public:
  void solveSudoku(vector<vector<char>>& board) {
    for (int r = 0; r < 9; r++)
      for (int c = 0; c < 9; c++)
        if (board[r][c] != '.') {
          int box = (r / 3) * 3 + (c / 3);
          rows[r].insert(board[r][c]); cols[c].insert(board[r][c]); boxes[box].insert(board[r][c]);
        }
    solve(board);
  }
};`,
});

attachImplementations(generateParentheses, {
  pseudocode: `BACKTRACK(open, close, path):
  IF path.length == 2 * n: record path; RETURN
  IF open < n:
    BACKTRACK(open + 1, close, path + '(')
  IF close < open:
    BACKTRACK(open, close + 1, path + ')')`,
  python: `class Solution:
  def generateParenthesis(self, n: int) -> list[str]:
    result = []
    def backtrack(open_count, close_count, path):
      if len(path) == 2 * n:
        result.append(path)
        return
      if open_count < n:
        backtrack(open_count + 1, close_count, path + '(')
      if close_count < open_count:
        backtrack(open_count, close_count + 1, path + ')')
    backtrack(0, 0, '')
    return result`,
  cpp: `#include <string>
#include <vector>
using namespace std;

class Solution {
  void backtrack(int n, int open, int close, string& path, vector<string>& result) {
    if (path.size() == 2 * n) { result.push_back(path); return; }
    if (open < n) { path.push_back('('); backtrack(n, open + 1, close, path, result); path.pop_back(); }
    if (close < open) { path.push_back(')'); backtrack(n, open, close + 1, path, result); path.pop_back(); }
  }
public:
  vector<string> generateParenthesis(int n) {
    vector<string> result; string path;
    backtrack(n, 0, 0, path, result);
    return result;
  }
};`,
});

export const backtrackingSubPatterns = [
  subsets,
  subsetsWithDuplicates,
  combinations,
  combinationSum,
  combinationSumII,
  combinationSumIII,
  permutations,
  permutationsWithDuplicates,
  letterCombinations,
  palindromePartitioning,
  wordSearch,
  nQueens,
  sudokuSolver,
  generateParentheses,
];

export const backtrackingOverview = {
  id: 'backtracking',
  title: 'Backtracking',
  subtitle: 'Explore all possibilities, prune the bad ones',
  introduction:
    'Backtracking builds solutions incrementally, one choice at a time, and undoes each choice when it leads to a dead end. It is DFS on a decision tree: Choose → Explore → Unchoose. The pattern covers subset/combination enumeration, permutation generation, string segmentation, grid path search, constraint satisfaction (N-Queens, Sudoku), and balanced-string construction.',
  coreConcept: {
    what: 'Make a choice, explore it fully, undo the choice, try the next option.',
    why: 'Explores complex decision trees without exhausting memory, holding only the current path. Pruning rejects invalid partial states before they become full branches.',
    when: 'Permutations, combinations, subsets, N-Queens, Sudoku, word search, palindrome partitioning, balanced parentheses.',
  },
  whenToUse: [
    'The problem asks for ALL possible combinations, permutations, or arrangements.',
    'Constraints allow pruning on bad partial paths.',
    'The solution can be represented as a root-to-leaf path in a decision tree.',
  ],
  recognitionClues: [
    '"Generate all..."',
    '"Find all valid combinations..."',
    '"All permutations..."',
    '"Solve the puzzle..." (Sudoku, N-Queens)',
    '"Word search in grid"',
  ],
  importantProperties: [
    'Uses recursion with Choose → Explore → Unchoose.',
    'Path state + auxiliary state (used[], constraint sets, counters).',
    'Pruning is what separates backtracking from brute force.',
    'Copy the path when recording a result.',
  ],
  selectionGuide: [
    { question: 'Order matters and all elements are used?', answer: 'Permutations (used[] array). Duplicates? Add sort + used[i-1] guard.' },
    { question: 'Order does not matter and all subset sizes needed?', answer: 'Subsets (start index). Duplicates? Sort + skip siblings.' },
    { question: 'Fixed size k?', answer: 'Combinations (start index + base case path.length === k).' },
    { question: 'Target sum with reuse?', answer: 'Combination Sum (recurse with i).' },
    { question: 'Target sum without reuse, duplicates?', answer: 'Combination Sum II (i + 1 + sort + skip siblings).' },
    { question: 'Digits 1–9, exactly k, sum n?', answer: 'Combination Sum III.' },
    { question: 'Cut string into valid pieces?', answer: 'Palindrome Partitioning (segmentation skeleton).' },
    { question: 'Path search in a grid?', answer: 'Word Search (mark visited, recurse 4 directions, restore).' },
    { question: 'Pairwise conflict constraints on a board?', answer: 'N-Queens / Sudoku (constraint sets).' },
    { question: 'Balanced string with counts?', answer: 'Generate Parentheses (open/close counters).' },
  ],
  comparison: [
    { aspect: 'Subsets', when: 'Include/Exclude, all sizes', time: 'O(N · 2^N)', space: 'O(N)' },
    { aspect: 'Subsets with Duplicates', when: 'Unique subsets, duplicate input', time: 'O(N · 2^N)', space: 'O(N)' },
    { aspect: 'Combinations', when: 'Fixed size k', time: 'O(C(n,k) · k)', space: 'O(k)' },
    { aspect: 'Combination Sum', when: 'Target, reuse', time: 'O(N^(T/M))', space: 'O(T/M)' },
    { aspect: 'Combination Sum II', when: 'Target, no reuse, duplicates', time: 'O(2^N)', space: 'O(N)' },
    { aspect: 'Combination Sum III', when: 'Exactly k digits 1–9, sum n', time: 'O(C(9,k) · k)', space: 'O(k)' },
    { aspect: 'Permutations', when: 'Order matters, unique input', time: 'O(N · N!)', space: 'O(N)' },
    { aspect: 'Permutations II', when: 'Order matters, duplicates', time: 'O(N · N!)', space: 'O(N)' },
    { aspect: 'Letter Combinations', when: 'Cartesian product of digit letters', time: 'O(4^N · N)', space: 'O(N)' },
    { aspect: 'Palindrome Partitioning', when: 'Cut into palindromes', time: 'O(N · 2^N)', space: 'O(N)' },
    { aspect: 'Word Search', when: 'Grid path search', time: 'O(R·C·4^L)', space: 'O(L)' },
    { aspect: 'N-Queens', when: 'Board constraint satisfaction', time: 'O(N!)', space: 'O(N²)' },
    { aspect: 'Sudoku Solver', when: '9×9 constraint satisfaction', time: 'O(9^E) worst case', space: 'O(E)' },
    { aspect: 'Generate Parentheses', when: 'Balanced string with counts', time: 'O(4^n / √n)', space: 'O(n)' },
  ],
  commonMistakes: [
    { title: 'Not copying the path', detail: 'Use [...path] or new ArrayList<>(path) when recording; otherwise all results point to the same mutated array.' },
    { title: 'Forgetting to undo the choice', detail: 'If you do not pop from path or unmark used/constraints, the next branch is corrupted.' },
    { title: 'Wrong duplicate-skip condition', detail: 'Subsets/Combinations: skip if i > start && equal. Permutations: skip if equal sibling && !used[i-1]. Mixing them breaks the output.' },
    { title: 'Not sorting when duplicates are involved', detail: 'Duplicate guards require adjacent equal values.' },
    { title: 'Forgetting to prune', detail: 'Without base-case/pruning checks (remain < 0, length > k, close > open), the tree explodes.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Medium', title: 'Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
    { level: 'Medium', title: 'Combinations', url: 'https://leetcode.com/problems/combinations/' },
    { level: 'Medium', title: 'Combination Sum', url: 'https://leetcode.com/problems/combination-sum/' },
    { level: 'Medium', title: 'Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
    { level: 'Medium', title: 'Combination Sum III', url: 'https://leetcode.com/problems/combination-sum-iii/' },
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
    { level: 'Medium', title: 'Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
    { level: 'Medium', title: 'Letter Combinations of a Phone Number', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
    { level: 'Medium', title: 'Palindrome Partitioning', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
    { level: 'Medium', title: 'Word Search', url: 'https://leetcode.com/problems/word-search/' },
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
    { level: 'Hard', title: 'Sudoku Solver', url: 'https://leetcode.com/problems/sudoku-solver/' },
    { level: 'Medium', title: 'Generate Parentheses', url: 'https://leetcode.com/problems/generate-parentheses/' },
  ],
  quickRevision: [
    'Choose → Explore → Unchoose.',
    'Copy path when recording.',
    'Subsets: start index. Permutations: used[] array.',
    'Duplicates: sort + skip sibling (subsets) or !used[i-1] (permutations).',
    'Target: remain === 0 record, remain < 0 prune.',
    'Grid: mark visited, recurse, restore.',
    'Constraints: sets for columns/diagonals/boxes.',
    'Counters: open/close for parentheses.',
  ],
};