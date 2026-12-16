import { attachImplementations } from './attachImplementations';

// ============================================================
// SUBSETS — The Decision Tree (Include/Exclude)
// ============================================================
export const subsets = {
  id: 'subsets',
  patternId: 'backtracking',
  title: 'Subsets',
  subtitle: 'The Decision Tree',
  type: 'subsets',
  difficulty: 'Medium',

  coreConcept: {
    what: 'At every element, you make a binary decision: either INCLUDE it in the current subset, or EXCLUDE it.',
    why: 'Backtracking explores this decision tree. We add an element, explore all paths with it, then remove it (backtrack) and explore all paths without it.',
    when: 'Generating all combinations, permutations, or power sets where order does not matter.',
    properties: [
      'Every element is processed exactly once.',
      'The recursion tree has 2^N leaves (for N elements).',
      'Requires adding the current path to the result at EVERY node, not just leaves.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Generate all subsets / power set".',
      '"Find all combinations".',
      'The order of elements does not matter.',
    ],
    inputs: ['Array of unique integers'],
    constraints: ['O(N * 2^N) time', 'O(N) space (recursion stack)'],
  },

  steps: [
    {
      id: 0,
      title: 'Start with Empty Path',
      explanation: 'We begin the recursion at index 0. The current path is empty []. We add this empty subset to our result immediately. WHY: The empty set is always a valid subset.',
      state: { array: [1, 2, 3], path: [], result: [[]], currentIdx: 0, action: 'Start. Add [].' },
    },
    {
      id: 1,
      title: 'Include 1',
      explanation: 'We loop from index 0. We make the choice to INCLUDE the value 1. Path becomes [1]. We add it to the result. WHY: Every new path formed is a valid subset.',
      state: { array: [1, 2, 3], path: [1], result: [[], [1]], currentIdx: 0, action: 'Include 1. Add [1].' },
    },
    {
      id: 2,
      title: 'Include 2',
      explanation: 'We recurse deeper with the next start index (1). We INCLUDE the value 2. Path becomes [1, 2]. Add to result.',
      state: { array: [1, 2, 3], path: [1, 2], result: [[], [1], [1, 2]], currentIdx: 1, action: 'Include 2. Add [1, 2].' },
    },
    {
      id: 3,
      title: 'Include 3',
      explanation: 'We recurse deeper with start index 2. We INCLUDE the value 3. Path becomes [1, 2, 3]. Add to result.',
      state: { array: [1, 2, 3], path: [1, 2, 3], result: [[], [1], [1, 2], [1, 2, 3]], currentIdx: 2, action: 'Include 3. Add [1, 2, 3].' },
    },
    {
      id: 4,
      title: 'Backtrack 3',
      explanation: 'We recurse deeper, but the loop hits the end of the array. We return and BACKTRACK: remove the 3 from the path. Path goes back to [1, 2]. WHY: We must undo the choice to explore other branches from this level.',
      state: { array: [1, 2, 3], path: [1, 2], result: [[], [1], [1, 2], [1, 2, 3]], currentIdx: 2, action: 'Backtrack. Path -> [1, 2].' },
    },
    {
      id: 5,
      title: 'Backtrack 2',
      explanation: 'The loop at index 1 finishes. We return and BACKTRACK: remove the 2 from the path. Path goes back to [1]. WHY: We have exhausted all subsets that start with [1, 2].',
      state: { array: [1, 2, 3], path: [1], result: [[], [1], [1, 2], [1, 2, 3]], currentIdx: 1, action: 'Backtrack. Path -> [1].' },
    },
    {
      id: 6,
      title: 'Include 3 (from 1)',
      explanation: 'Still at the [1] level. The loop advances to the next index (2, value 3). We INCLUDE 3. Path becomes [1, 3]. Add to result.',
      state: { array: [1, 2, 3], path: [1, 3], result: [[], [1], [1, 2], [1, 2, 3], [1, 3]], currentIdx: 2, action: 'Include 3. Add [1, 3].' },
    },
    {
      id: 7,
      title: 'Backtrack to Empty',
      explanation: 'We backtrack again. Remove 3, then remove 1. Path is now back to []. WHY: We have exhausted all subsets that begin with 1. We must start exploring subsets that begin with 2.',
      state: { array: [1, 2, 3], path: [], result: [[], [1], [1, 2], [1, 2, 3], [1, 3]], currentIdx: 0, action: 'Backtrack. Path -> [].' },
    },
    {
      id: 8,
      title: 'Include 2 (New Branch)',
      explanation: 'The outer loop advances to index 1. We INCLUDE 2. Path becomes [2]. Add to result.',
      state: { array: [1, 2, 3], path: [2], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2]], currentIdx: 1, action: 'Include 2. Add [2].' },
    },
    {
      id: 9,
      title: 'Include 3 (from 2)',
      explanation: 'We recurse with start index 2. We INCLUDE 3. Path becomes [2, 3]. Add to result.',
      state: { array: [1, 2, 3], path: [2, 3], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3]], currentIdx: 2, action: 'Include 3. Add [2, 3].' },
    },
    {
      id: 10,
      title: 'Backtrack to 2',
      explanation: 'Loop finishes. Backtrack by removing 3. Path becomes [2].',
      state: { array: [1, 2, 3], path: [2], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3]], currentIdx: 1, action: 'Backtrack. Path -> [2].' },
    },
    {
      id: 11,
      title: 'Backtrack to Empty (Again)',
      explanation: 'We backtrack and remove 2. Path becomes []. WHY: We have exhausted all subsets that begin with 2.',
      state: { array: [1, 2, 3], path: [], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3]], currentIdx: 0, action: 'Backtrack. Path -> [].' },
    },
    {
      id: 12,
      title: 'Include 3 (Final Branch)',
      explanation: 'The outer loop advances to index 2. We INCLUDE 3. Path becomes [3]. Add to result.',
      state: { array: [1, 2, 3], path: [3], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]], currentIdx: 2, action: 'Include 3. Add [3].' },
    },
    {
      id: 13,
      title: 'End of Recursion',
      explanation: 'We backtrack all the way to the root. All 8 subsets (2^3) have been generated. The algorithm terminates.',
      state: { array: [1, 2, 3], path: [], result: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]], currentIdx: 3, action: 'Done. 8 subsets found.', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class Subsets {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        // Add the current path to the result at EVERY node
        result.add(new ArrayList<>(path));

        // Explore choices
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);                // 1. Include
            backtrack(nums, i + 1, path, result); // 2. Recurse
            path.remove(path.size() - 1);     // 3. Exclude (Backtrack)
        }
    }
}`,

  javaExplanation: [
    { line: 'result.add(new ArrayList<>(path));', note: 'We make a deep copy because `path` is mutated during backtracking.' },
    { line: 'path.add(nums[i]);', note: 'Make a choice: include the current element.' },
    { line: 'backtrack(nums, i + 1, path, result);', note: 'Explore all paths from this choice.' },
    { line: 'path.remove(path.size() - 1);', note: 'Undo the choice (backtrack) to try the next option.' },
  ],

  complexity: {
    time: 'O(N * 2^N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'There are 2^N subsets, and it takes O(N) to copy each subset into the result array. The recursion stack goes N levels deep.',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'Using bit manipulation (0 to 2^N - 1) to generate subsets is a valid non-recursive alternative.',
  },

  commonMistakes: [
    { title: 'Adding a reference instead of a copy', detail: 'If you do `result.add(path)`, all subsets will be empty because `path` is modified by reference.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Medium', title: 'Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
  ],

  quickRevision: [
    'Add current path to result.',
    'Loop from start to end.',
    'Add to path, recurse, remove from path.',
  ],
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

  coreConcept: {
    what: 'Generating all possible orderings of a set of elements.',
    why: 'Unlike subsets, order matters. We can generate permutations by picking an element, and then recursively finding permutations for the remaining elements.',
    when: 'When you need all possible orderings, and order matters.',
    properties: [
      'The recursion tree is N! (N factorial) nodes deep.',
      'We use a `used` boolean array to keep track of chosen elements.',
      'Every result will have exactly N elements.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Generate all permutations".',
      '"Find all possible arrangements".',
      'Order matters!',
    ],
    inputs: ['Array of unique integers'],
    constraints: ['O(N * N!) time', 'O(N) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Start with Empty Path',
      explanation: 'We begin with an empty path [] and all elements unmarked (used = [false, false, false]). WHY: Every element is available to be chosen at the first position.',
      state: { array: [1, 2, 3], path: [], result: [], used: [false, false, false], action: 'Start. Path: [].' },
    },
    {
      id: 1,
      title: 'Pick 1',
      explanation: 'We loop through available elements. We pick 1. We mark it as used so it cannot be picked again in this path. Path is [1].',
      state: { array: [1, 2, 3], path: [1], result: [], used: [true, false, false], action: 'Pick 1. Mark used.' },
    },
    {
      id: 2,
      title: 'Pick 2',
      explanation: 'We recurse. Element 1 is used, so we skip it. We pick 2. Mark it used. Path is [1, 2].',
      state: { array: [1, 2, 3], path: [1, 2], result: [], used: [true, true, false], action: 'Pick 2. Mark used.' },
    },
    {
      id: 3,
      title: 'Pick 3 (Complete)',
      explanation: 'We recurse. 1 and 2 are used. We pick 3. Path is [1, 2, 3]. The path size equals the array length, so we found a full permutation! Add to result.',
      state: { array: [1, 2, 3], path: [1, 2, 3], result: [[1, 2, 3]], used: [true, true, true], action: 'Complete! Add [1, 2, 3].' },
    },
    {
      id: 4,
      title: 'Backtrack 3',
      explanation: 'We return from the base case. We must undo the choice of 3: remove it from the path and unmark it as used. Path is [1, 2]. WHY: We need to explore other possibilities at the 3rd position (though none exist here).',
      state: { array: [1, 2, 3], path: [1, 2], result: [[1, 2, 3]], used: [true, true, false], action: 'Backtrack 3. Unmark.' },
    },
    {
      id: 5,
      title: 'Backtrack 2',
      explanation: 'The loop for the 2nd position finishes. We undo the choice of 2: remove it and unmark it. Path is [1].',
      state: { array: [1, 2, 3], path: [1], result: [[1, 2, 3]], used: [true, false, false], action: 'Backtrack 2. Unmark.' },
    },
    {
      id: 6,
      title: 'Pick 3 (Instead of 2)',
      explanation: 'Back at the [1] level, the loop advances. We pick 3 instead of 2. Mark used. Path is [1, 3].',
      state: { array: [1, 2, 3], path: [1, 3], result: [[1, 2, 3]], used: [true, false, true], action: 'Pick 3. Mark used.' },
    },
    {
      id: 7,
      title: 'Pick 2 (Complete)',
      explanation: 'We recurse. 1 and 3 are used. We pick 2. Path is [1, 3, 2]. Full permutation! Add to result.',
      state: { array: [1, 2, 3], path: [1, 3, 2], result: [[1, 2, 3], [1, 3, 2]], used: [true, true, true], action: 'Complete! Add [1, 3, 2].' },
    },
    {
      id: 8,
      title: 'Backtrack to Start',
      explanation: 'We backtrack 2, then 3, then 1. Path becomes empty and all elements are unmarked. WHY: We have exhausted all permutations starting with 1.',
      state: { array: [1, 2, 3], path: [], result: [[1, 2, 3], [1, 3, 2]], used: [false, false, false], action: 'Backtrack to [].' },
    },
    {
      id: 9,
      title: 'Pick 2 (New Branch)',
      explanation: 'The outer loop advances to the next element. We pick 2. Mark used. Path is [2].',
      state: { array: [1, 2, 3], path: [2], result: [[1, 2, 3], [1, 3, 2]], used: [false, true, false], action: 'Pick 2. Mark used.' },
    },
    {
      id: 10,
      title: 'Pick 1',
      explanation: 'We recurse. 2 is used. We pick 1. Path is [2, 1].',
      state: { array: [1, 2, 3], path: [2, 1], result: [[1, 2, 3], [1, 3, 2]], used: [true, true, false], action: 'Pick 1. Mark used.' },
    },
    {
      id: 11,
      title: 'Pick 3 (Complete)',
      explanation: 'We pick 3. Path is [2, 1, 3]. Full permutation! Add to result.',
      state: { array: [1, 2, 3], path: [2, 1, 3], result: [[1, 2, 3], [1, 3, 2], [2, 1, 3]], used: [true, true, true], action: 'Complete! Add [2, 1, 3].' },
    }
  ],

  javaCode: `import java.util.*;

public class Permutations {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, new ArrayList<>(), used, result);
        return result;
    }

    private void backtrack(int[] nums, List<Integer> path, boolean[] used, List<List<Integer>> result) {
        // Base case: full permutation
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }

        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue; // Skip already used elements

            used[i] = true;              // 1. Make choice
            path.add(nums[i]);
            
            backtrack(nums, path, used, result); // 2. Recurse
            
            used[i] = false;             // 3. Undo choice
            path.remove(path.size() - 1);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (path.size() == nums.length)', note: 'Base case: we have made N choices, so we have a full permutation.' },
    { line: 'if (used[i]) continue;', note: 'We cannot pick the same element twice in one path.' },
    { line: 'used[i] = true;', note: 'Mark the element as used before exploring deeper.' },
    { line: 'used[i] = false;', note: 'Crucial for backtracking: unmark it so it can be used in a different branch.' },
  ],

  complexity: {
    time: 'O(N * N!)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'There are N! permutations, and copying each into the result takes O(N). The recursion depth is N.',
  },

  bruteForce: {
    time: 'O(N!)',
    space: 'O(N)',
    note: 'Using C++ `next_permutation` or Python `itertools.permutations` is faster and uses built-in libraries.',
  },

  commonMistakes: [
    { title: 'Forgetting to unmark used', detail: 'If you don\'t set `used[i] = false` after the recursive call, the next branch will think the element is still in use.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
    { level: 'Medium', title: 'Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
  ],

  quickRevision: [
    'Use a `used` array.',
    'Base case: path size == N.',
    'Loop all elements, skip if used.',
    'Mark used, add to path, recurse.',
    'Unmark used, remove from path.',
  ],
};

// ============================================================
// COMBINATION SUM — The Pruning
// ============================================================
export const combinationSum = {
  id: 'combination-sum',
  patternId: 'backtracking',
  title: 'Combination Sum',
  subtitle: 'The Pruning',
  type: 'combination-sum',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Finding combinations that sum to a target, where elements can be reused.',
    why: 'We recursively subtract the current element from the target. If the target hits 0, we found a valid combination. If it goes below 0, we PRUNE the branch (stop early).',
    when: 'When there is a target sum, and you need to generate combinations with pruning.',
    properties: [
      'Elements can be reused (stay at the same index).',
      'Pruning saves massive amounts of time.',
      'Sorting the array helps prune earlier.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Combination sum".',
      '"Target sum".',
      'Elements can be reused.',
    ],
    inputs: ['Array of positive integers', 'Target integer'],
    constraints: ['O(N^(T/M)) time (T = target, M = min element)', 'O(T/M) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Start with Target 5',
      explanation: 'We start with an empty path [] and a remaining target of 5. The current start index is 0 (value 2). WHY: The start index ensures we do not generate duplicate combinations in different orders.',
      state: { array: [2, 3, 5], target: 5, path: [], result: [], currentIdx: 0, action: 'Start. Target: 5.' },
    },
    {
      id: 1,
      title: 'Pick 2',
      explanation: 'We include 2. The remaining target becomes 5 - 2 = 3. Path is [2].',
      state: { array: [2, 3, 5], target: 3, path: [2], result: [], currentIdx: 0, action: 'Pick 2. Remain: 3.' },
    },
    {
      id: 2,
      title: 'Pick 2 Again',
      explanation: 'We can reuse 2. We include 2 again. The remaining target becomes 3 - 2 = 1. Path is [2, 2].',
      state: { array: [2, 3, 5], target: 1, path: [2, 2], result: [], currentIdx: 0, action: 'Pick 2. Remain: 1.' },
    },
    {
      id: 3,
      title: 'Prune Target 1',
      explanation: 'We try to pick 2 again. The remaining target becomes 1 - 2 = -1. Since the target is negative, no combination here can succeed. We PRUNE this entire branch immediately and do not recurse further. WHY: Pruning prevents exploring infinitely deep and invalid paths.',
      state: { array: [2, 3, 5], target: -1, path: [2, 2, 2], result: [], currentIdx: 0, action: 'Prune! Target -1.' },
    },
    {
      id: 4,
      title: 'Backtrack & Try 3',
      explanation: 'We backtrack to the path [2, 2] (target 1). We try the next number in the array, which is 3. Target becomes 1 - 3 = -2. We prune immediately.',
      state: { array: [2, 3, 5], target: -2, path: [2, 2, 3], result: [], currentIdx: 1, action: 'Prune! Target -2.' },
    },
    {
      id: 5,
      title: 'Backtrack to [2]',
      explanation: 'We backtrack up to the path [2] (target 3). We try the next number, 3. The remaining target becomes 3 - 3 = 0. We have found a valid combination!',
      state: { array: [2, 3, 5], target: 0, path: [2, 3], result: [[2, 3]], currentIdx: 1, action: 'Found [2, 3]! Remain: 0.' },
    },
    {
      id: 6,
      title: 'Backtrack to Root',
      explanation: 'We backtrack up to the empty path [] (target 5). We have exhausted all combinations starting with 2. We move to the next start index (1, value 3).',
      state: { array: [2, 3, 5], target: 5, path: [], result: [[2, 3]], currentIdx: 1, action: 'Backtrack. Try 3.' },
    },
    {
      id: 7,
      title: 'Pick 3',
      explanation: 'We include 3. The remaining target becomes 5 - 3 = 2. Path is [3].',
      state: { array: [2, 3, 5], target: 2, path: [3], result: [[2, 3]], currentIdx: 1, action: 'Pick 3. Remain: 2.' },
    },
    {
      id: 8,
      title: 'Prune Next 3',
      explanation: 'We try to include 3 again. Target becomes 2 - 3 = -1. Prune. Because the array is sorted, we know all further numbers will also be too large.',
      state: { array: [2, 3, 5], target: -1, path: [3, 3], result: [[2, 3]], currentIdx: 1, action: 'Prune! Target -1.' },
    },
    {
      id: 9,
      title: 'Backtrack to Root (Again)',
      explanation: 'We backtrack to the empty path [] (target 5). We move to the next start index (2, value 5).',
      state: { array: [2, 3, 5], target: 5, path: [], result: [[2, 3]], currentIdx: 2, action: 'Backtrack. Try 5.' },
    },
    {
      id: 10,
      title: 'Pick 5',
      explanation: 'We include 5. The remaining target becomes 5 - 5 = 0. We found another valid combination!',
      state: { array: [2, 3, 5], target: 0, path: [5], result: [[2, 3], [5]], currentIdx: 2, action: 'Found [5]! Remain: 0.' },
    },
    {
      id: 11,
      title: 'End of Array',
      explanation: 'We backtrack to the root. The loop finishes. The algorithm terminates. The final result is [[2, 3], [5]].',
      state: { array: [2, 3, 5], target: 5, path: [], result: [[2, 3], [5]], currentIdx: 3, action: 'Done. 2 combinations found.', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class CombinationSum {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        Arrays.sort(candidates); // Sort to enable pruning
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int remain, int start, List<Integer> path, List<List<Integer>> result) {
        // Base cases
        if (remain == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        if (remain < 0) return; // Prune

        for (int i = start; i < candidates.length; i++) {
            path.add(candidates[i]);
            // Stay at 'i' because we can reuse the same number
            backtrack(candidates, remain - candidates[i], i, path, result);
            path.remove(path.size() - 1); // Backtrack
        }
    }
}`,

  javaExplanation: [
    { line: 'if (remain < 0) return;', note: 'Pruning: if the remaining target drops below 0, this path can never succeed.' },
    { line: 'backtrack(..., remain - candidates[i], i, ...);', note: 'Pass `i` instead of `i+1` so the same number can be reused.' },
    { line: 'path.remove(path.size() - 1);', note: 'Standard backtracking cleanup.' },
  ],

  complexity: {
    time: 'O(N^(T/M))',
    space: 'O(T/M)',
    aux: 'O(T/M)',
    explanation: 'Where T is the target and M is the minimum element. The recursion tree is fairly wide because we can reuse elements.',
  },

  bruteForce: {
    time: 'O(N^T)',
    space: 'O(T)',
    note: 'Without pruning, the recursion tree explores all possible combinations of the array.',
  },

  commonMistakes: [
    { title: 'Passing i + 1 instead of i', detail: 'If you pass `i + 1`, you cannot reuse the same element, which changes the problem to Combination Sum III.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Combination Sum', url: 'https://leetcode.com/problems/combination-sum/' },
    { level: 'Medium', title: 'Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
    { level: 'Medium', title: 'Combination Sum III', url: 'https://leetcode.com/problems/combination-sum-iii/' },
  ],

  quickRevision: [
    'Sort array.',
    'Base case: remain == 0 (add to result).',
    'Base case: remain < 0 (prune).',
    'Recurse with `i` (reuse) or `i+1` (no reuse).',
  ],
};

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

attachImplementations(permutations, {
  pseudocode: `BACKTRACK(path, used):
  IF path contains N elements: append a copy; RETURN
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

attachImplementations(combinationSum, {
  pseudocode: `SORT candidates
BACKTRACK(start, remaining, path):
  IF remaining == 0: append a copy; RETURN
  IF remaining < 0: RETURN
  FOR i from start to N - 1:
    append candidates[i]
    BACKTRACK(i, remaining - candidates[i], path)
    remove last item`,
  python: `class Solution:
  def combinationSum(self, candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    result, path = [], []
    def backtrack(start, remaining):
      if remaining == 0:
        result.append(path.copy())
        return
      for index in range(start, len(candidates)):
        value = candidates[index]
        if value > remaining:
          break
        path.append(value)
        backtrack(index, remaining - value)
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

export const subsetsWithDuplicates = {
  id: 'subsets-with-duplicates',
  patternId: 'backtracking',
  title: 'Subsets with Duplicates',
  subtitle: 'Sort, Then Skip Sibling Duplicates',
  type: 'subsets-with-duplicates',
  difficulty: 'Medium',
  coreConcept: {
    what: 'Generate every distinct subset when the input contains repeated values.',
    why: 'Sorting groups equal values together. At one recursion depth, choosing the same value again would create a duplicate subset, so skip equal sibling choices.',
    when: 'The result must contain unique combinations/subsets despite duplicate input values.',
    properties: ['Sort before recursion.', 'Skip nums[i] == nums[i-1] only when i > start.', 'Do not skip equal values at different recursion depths; both may belong in one subset.', 'Time is O(N*2^N) including output copying.'],
  },
  patternRecognition: {
    clues: ['"Unique subsets" or "Subsets II".', 'Input contains duplicate values but output combinations must be unique.', 'Sibling choices can lead to identical branches.'],
    inputs: ['Array that may contain duplicates'],
    constraints: ['Output order is usually unrestricted; sort only to make duplicate handling systematic.'],
  },
  steps: [
    { id: 0, title: 'Sort the Input', explanation: 'Input [1,2,2] becomes [1,2,2]. Sorting places duplicate choices next to each other so the recursion can skip repeated siblings.', state: { array: [1,2,2], path: [], result: [[]], currentIdx: 0, action: 'Start with the empty subset.' } },
    { id: 1, title: 'Choose the First 2', explanation: 'At the branch after choosing 1, select the first 2 and recurse. The path [1,2] is valid; from this deeper level, the second 2 may be selected to form [1,2,2].', state: { array: [1,2,2], path: [1,2], result: [[],[1],[1,2],[1,2,2]], currentIdx: 1, action: 'Equal values are allowed at a deeper level.' } },
    { id: 2, title: 'Skip Duplicate Sibling', explanation: 'Back at the same depth, the second 2 would reproduce the subset branch already generated by the first 2. Because i > start and nums[i] == nums[i-1], skip this sibling. Final unique subsets: [], [1], [1,2], [1,2,2], [2], [2,2].', state: { array: [1,2,2], path: [], result: [[],[1],[1,2],[1,2,2],[2],[2,2]], currentIdx: 3, action: 'Skip duplicate sibling; six unique subsets remain.', found: true } },
  ],
  pseudocode: `SORT nums
BACKTRACK(start, path):
    append a copy of path to result
    FOR i from start to N - 1:
        IF i > start AND nums[i] == nums[i - 1]: CONTINUE
        append nums[i]
        BACKTRACK(i + 1, path)
        remove last item`,
  implementations: {
    java: `import java.util.*;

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
  },
  javaExplanation: [
    { line: 'Arrays.sort(nums);', note: 'Adjacent equal values make same-depth duplicate choices detectable.' },
    { line: 'if (i > start && nums[i] == nums[i - 1]) continue;', note: 'Skip only equal siblings; deeper recursion may still choose repeated copies.' },
    { line: 'result.add(new ArrayList<>(path));', note: 'Save a snapshot because path is mutated during backtracking.' },
  ],
  complexity: { time: 'O(N * 2^N)', space: 'O(N)', aux: 'O(N)', explanation: 'There can be O(2^N) outputs, each copied in O(N); recursion depth is N.' },
  bruteForce: { time: 'O(N * 2^N)', space: 'O(N * 2^N)', note: 'Generate all index subsets, then deduplicate with a set of value sequences.' },
  commonMistakes: [
    { title: 'Skip duplicates at every depth', detail: 'That incorrectly prevents selecting multiple copies, such as [2,2]. Skip only when i > start.' },
    { title: 'Forget to sort first', detail: 'The adjacent-sibling check depends on equal values being next to each other.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Subsets II', url: 'https://leetcode.com/problems/subsets-ii/' },
    { level: 'Medium', title: 'Combination Sum II', url: 'https://leetcode.com/problems/combination-sum-ii/' },
    { level: 'Medium', title: 'Permutations II', url: 'https://leetcode.com/problems/permutations-ii/' },
  ],
  quickRevision: ['Sort input.', 'At one depth skip duplicate siblings.', 'Use i > start, not global dedup.', 'Copy path at each node.'],
};

export const nQueens = {
  id: 'n-queens',
  patternId: 'backtracking',
  title: 'N-Queens',
  subtitle: 'Place, Constrain, Backtrack',
  type: 'n-queens',
  difficulty: 'Hard',
  coreConcept: {
    what: 'Place N queens on an N×N board so no two share a row, column, or diagonal.',
    why: 'Place one queen per row and track occupied columns and diagonals; a conflict can be rejected immediately instead of exploring the rest of that branch.',
    when: 'A constraint-satisfaction problem asks for all valid arrangements or one valid configuration.',
    properties: ['One queen per row makes row conflicts impossible by construction.', 'For cell (r,c), diagonals are identified by r-c and r+c.', 'Backtrack by undoing every set insertion and board placement.', 'Output size can be large; runtime is exponential in N.'],
  },
  patternRecognition: {
    clues: ['Place items under pairwise conflict constraints.', 'Need all valid board configurations.', 'A partial assignment can be pruned as soon as it violates a constraint.'],
    inputs: ['Board size N'],
    constraints: ['Return all boards; N=0 behavior depends on problem contract.'],
  },
  steps: [
    { id: 0, title: 'Try the First Row', explanation: 'For N=4, place a queen in row 0, column 0. Columns and diagonals are now occupied; recurse to row 1.', state: { array: [0,1,2,3], path: [0], result: [], currentIdx: 1, action: 'Place Q at (0,0).' } },
    { id: 1, title: 'Prune Conflicts', explanation: 'In row 1, columns 0 and 1 conflict with the queen at (0,0), so they are skipped. Column 2 is safe; place a queen and continue. Dead ends unwind by removing the queen and releasing its column/diagonals.', state: { array: [0,1,2,3], path: [0,2], result: [], currentIdx: 2, action: 'Skip attacked cells; place at (1,2).' } },
    { id: 2, title: 'Record a Complete Board', explanation: 'A complete branch produces a board such as [".Q..","...Q","Q...","..Q."]. Save a copy, then backtrack to find the other solution ["..Q.","Q...","...Q",".Q.."].', state: { array: [0,1,2,3], path: [], result: [['.Q..','...Q','Q...','..Q.'],['..Q.','Q...','...Q','.Q..']], currentIdx: 4, action: 'Two valid arrangements for N=4.', found: true } },
  ],
  pseudocode: `PLACE(row):
    IF row == N: save board; RETURN
    FOR col from 0 to N - 1:
        IF col or either diagonal is occupied: CONTINUE
        mark column and diagonals; place queen
        PLACE(row + 1)
        remove queen; unmark column and diagonals`,
  implementations: {
    java: `import java.util.*;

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
            result.add(solution); return;
        }
        for (int col = 0; col < n; col++) {
            int d = row - col + n - 1, u = row + col;
            if (columns[col] || down[d] || up[u]) continue;
            columns[col] = down[d] = up[u] = true; board[row][col] = 'Q';
            place(row + 1, n, board, columns, down, up, result);
            board[row][col] = '.'; columns[col] = down[d] = up[u] = false;
        }
    }
}`,
    python: `class Solution:
    def solveNQueens(self, n: int) -> list[list[str]]:
        result, board = [], [['.'] * n for _ in range(n)]
        columns, down, up = set(), set(), set()
        def place(row):
            if row == n:
                result.append([''.join(line) for line in board])
                return
            for col in range(n):
                diagonal_down, diagonal_up = row - col, row + col
                if col in columns or diagonal_down in down or diagonal_up in up:
                    continue
                columns.add(col); down.add(diagonal_down); up.add(diagonal_up)
                board[row][col] = 'Q'
                place(row + 1)
                board[row][col] = '.'
                columns.remove(col); down.remove(diagonal_down); up.remove(diagonal_up)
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
  },
  javaExplanation: [
    { line: 'int d = row - col + n - 1, u = row + col;', note: 'Cells on the same diagonal share one of these two indices.' },
    { line: 'if (columns[col] || down[d] || up[u]) continue;', note: 'Reject an attacked square before recursing.' },
    { line: 'columns[col] = down[d] = up[u] = false;', note: 'Undo the placement state after returning from the branch.' },
  ],
  complexity: { time: 'O(N!) worst case', space: 'O(N^2) including board/output; O(N) auxiliary', aux: 'O(N)', explanation: 'One queen per row reduces choices, but the number of valid partial arrangements is still exponential.' },
  bruteForce: { time: 'O(N^N)', space: 'O(N^2)', note: 'Try every column choice for every row and validate conflicts only at complete boards.' },
  commonMistakes: [
    { title: 'Check only columns', detail: 'Both diagonals also conflict; index them with row-col and row+col.' },
    { title: 'Forget to undo a constraint', detail: 'A stale column or diagonal mark incorrectly prunes later branches.' },
    { title: 'Store a mutable board reference', detail: 'Copy rows when adding a solution because the board is reused during backtracking.' },
  ],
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

  patternRecognition: {
    clues: [
      '"Solve a Sudoku" or "fill the board".',
      'Each element must be unique in its row, column, and sub-grid.',
      'The problem guarantees exactly one valid solution.',
    ],
    inputs: ['9×9 char board; \'.\' marks empty cells, \'1\'–\'9\' are pre-filled clues'],
    constraints: ['Exactly one solution exists (per LeetCode 37 contract).'],
  },

  steps: [
    {
      id: 0,
      title: 'Pre-populate Constraint Sets',
      explanation: 'Before trying any empty cell, scan the board and add every given digit to its row set, column set, and box set. This turns all future constraint checks into O(1) set lookups.',
      state: { board: 'initial 9×9 board', action: 'Build rows[9], cols[9], boxes[9] from given clues.' },
    },
    {
      id: 1,
      title: 'Find the Next Empty Cell',
      explanation: 'Scan row by row, left to right, for the first \'.\'. If none exists, the board is solved — return true.',
      state: { board: 'partial board', action: 'Locate first empty cell (r, c).' },
    },
    {
      id: 2,
      title: 'Try Each Digit 1–9',
      explanation: 'For the empty cell (r, c), try digit d from \'1\' to \'9\'. Compute boxIndex = (r//3)*3 + (c//3). If d is absent from rows[r], cols[c], and boxes[boxIndex], place d and add it to all three sets.',
      state: { board: 'partial board', action: 'If d not in rows[r] ∪ cols[c] ∪ boxes[box]: place d, recurse.' },
    },
    {
      id: 3,
      title: 'Recurse and Backtrack',
      explanation: 'After placing d, recurse to solve the remaining empty cells. If the recursive call returns true, propagate true upward. Otherwise, remove d from the board and from all three constraint sets (backtrack), then try the next digit.',
      state: { board: 'partial board', action: 'On failure: board[r][c]=\'.\', remove d from sets, try next d.' },
    },
    {
      id: 4,
      title: 'Exhausted All Digits',
      explanation: 'If none of the nine digits leads to a solution, return false to trigger backtracking at the caller. For a valid Sudoku puzzle this branch is never reached at the root.',
      state: { board: 'partial board', action: 'No digit worked → return false (backtrack up).', found: true },
    },
  ],

  pseudocode: `BUILD rows[9], cols[9], boxes[9] from given digits
SOLVE():
  FOR each cell (r, c) in row-major order:
    IF board[r][c] != '.': CONTINUE
    box ← (r // 3) * 3 + c // 3
    FOR digit d from '1' to '9':
      IF d IN rows[r] OR cols[c] OR boxes[box]: CONTINUE
      place d; add d to rows[r], cols[c], boxes[box]
      IF SOLVE(): RETURN true
      remove d from board and all three sets
    RETURN false          // no digit worked → backtrack
  RETURN true             // no empty cell found → solved`,

  implementations: {
    python: `class Solution:
    def solveSudoku(self, board: list[list[str]]) -> None:
        rows  = [set() for _ in range(9)]
        cols  = [set() for _ in range(9)]
        boxes = [set() for _ in range(9)]

        # Pre-populate constraint sets
        for r in range(9):
            for c in range(9):
                digit = board[r][c]
                if digit != '.':
                    box = (r // 3) * 3 + (c // 3)
                    rows[r].add(digit)
                    cols[c].add(digit)
                    boxes[box].add(digit)

        def solve() -> bool:
            for r in range(9):
                for c in range(9):
                    if board[r][c] != '.':
                        continue
                    box = (r // 3) * 3 + (c // 3)
                    for digit in '123456789':
                        if digit in rows[r] or digit in cols[c] or digit in boxes[box]:
                            continue
                        # Place
                        board[r][c] = digit
                        rows[r].add(digit); cols[c].add(digit); boxes[box].add(digit)
                        if solve():
                            return True
                        # Backtrack
                        board[r][c] = '.'
                        rows[r].remove(digit); cols[c].remove(digit); boxes[box].remove(digit)
                    return False   # no digit worked for this cell
            return True            # all cells filled

        solve()`,
    cpp: `#include <vector>
#include <unordered_set>
using namespace std;

class Solution {
    unordered_set<char> rows[9], cols[9], boxes[9];

    bool solve(vector<vector<char>>& board) {
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] != '.') continue;
                int box = (r / 3) * 3 + (c / 3);
                for (char d = '1'; d <= '9'; d++) {
                    if (rows[r].count(d) || cols[c].count(d) || boxes[box].count(d))
                        continue;
                    board[r][c] = d;
                    rows[r].insert(d); cols[c].insert(d); boxes[box].insert(d);
                    if (solve(board)) return true;
                    board[r][c] = '.';
                    rows[r].erase(d); cols[c].erase(d); boxes[box].erase(d);
                }
                return false;
            }
        }
        return true;
    }
public:
    void solveSudoku(vector<vector<char>>& board) {
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++)
                if (board[r][c] != '.') {
                    int box = (r / 3) * 3 + (c / 3);
                    rows[r].insert(board[r][c]);
                    cols[c].insert(board[r][c]);
                    boxes[box].insert(board[r][c]);
                }
        solve(board);
    }
};`,
    java: `import java.util.*;

class Solution {
    private final Set<Character>[] rows  = new HashSet[9];
    private final Set<Character>[] cols  = new HashSet[9];
    private final Set<Character>[] boxes = new HashSet[9];

    public void solveSudoku(char[][] board) {
        for (int i = 0; i < 9; i++) {
            rows[i]  = new HashSet<>();
            cols[i]  = new HashSet<>();
            boxes[i] = new HashSet<>();
        }
        // Pre-populate constraint sets
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++)
                if (board[r][c] != '.') {
                    char d = board[r][c];
                    int box = (r / 3) * 3 + (c / 3);
                    rows[r].add(d); cols[c].add(d); boxes[box].add(d);
                }
        solve(board);
    }

    private boolean solve(char[][] board) {
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] != '.') continue;
                int box = (r / 3) * 3 + (c / 3);
                for (char d = '1'; d <= '9'; d++) {
                    if (rows[r].contains(d) || cols[c].contains(d) || boxes[box].contains(d))
                        continue;
                    board[r][c] = d;
                    rows[r].add(d); cols[c].add(d); boxes[box].add(d);
                    if (solve(board)) return true;
                    board[r][c] = '.';
                    rows[r].remove(d); cols[c].remove(d); boxes[box].remove(d);
                }
                return false;   // no digit worked → backtrack
            }
        }
        return true;            // no empty cell found → solved
    }
}`,
  },

  javaCode: `import java.util.*;

class Solution {
    private final Set<Character>[] rows  = new HashSet[9];
    private final Set<Character>[] cols  = new HashSet[9];
    private final Set<Character>[] boxes = new HashSet[9];

    public void solveSudoku(char[][] board) {
        for (int i = 0; i < 9; i++) {
            rows[i]  = new HashSet<>();
            cols[i]  = new HashSet<>();
            boxes[i] = new HashSet<>();
        }
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++)
                if (board[r][c] != '.') {
                    char d = board[r][c];
                    int box = (r / 3) * 3 + (c / 3);
                    rows[r].add(d); cols[c].add(d); boxes[box].add(d);
                }
        solve(board);
    }

    private boolean solve(char[][] board) {
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                if (board[r][c] != '.') continue;
                int box = (r / 3) * 3 + (c / 3);
                for (char d = '1'; d <= '9'; d++) {
                    if (rows[r].contains(d) || cols[c].contains(d) || boxes[box].contains(d))
                        continue;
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
    { line: 'private final Set<Character>[] rows/cols/boxes', note: 'O(1) containment checks replace O(N) board scans for each digit candidate.' },
    { line: 'int box = (r / 3) * 3 + (c / 3);', note: 'Maps the 9 non-overlapping 3×3 sub-grids to indices 0–8.' },
    { line: 'if (rows[r].contains(d) || ...)', note: 'Prune immediately: skip a digit that would violate any of the three constraints.' },
    { line: 'if (solve(board)) return true;', note: 'Propagate success upward; short-circuit as soon as the board is complete.' },
    { line: 'board[r][c] = \'.\'; rows[r].remove(d); ...', note: 'Full backtrack: undo the board change and remove from all three constraint sets.' },
  ],

  complexity: {
    time: 'O(9^E) worst case where E = number of empty cells',
    space: 'O(E)',
    aux: 'O(1) board-fixed (3 sets of 9 each)',
    explanation: 'The constraint sets prune the vast majority of branches; practical runtime on valid 9×9 puzzles is near-instant. Worst-case is still exponential but heavily bounded by the 9-digit alphabet and three simultaneous constraints.',
  },

  bruteForce: {
    time: 'O(9^81)',
    space: 'O(81)',
    note: 'Without constraint tracking, every empty cell is retried by scanning the row, column, and box on every call — O(27) per digit check instead of O(1).',
  },

  commonMistakes: [
    { title: 'Forgetting to pre-populate the constraint sets', detail: 'If you only add to sets during the solve phase, the given clues are invisible to the checker and invalid placements will be accepted.' },
    { title: 'Wrong box index formula', detail: 'The correct formula is (row/3)*3 + (col/3). Using row*3+col or similar gives overlapping indices.' },
    { title: 'Not backtracking all three sets', detail: 'Removing the digit from the board but forgetting to remove from rows, cols, or boxes leaves a stale constraint that blocks valid future placements.' },
    { title: 'Returning false after the loops instead of inside', detail: 'The `return false` must be inside the outer loops (after trying all 9 digits for one cell) so the function correctly backtracks at the first unsolvable cell rather than declaring failure only after visiting all cells.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Sudoku Solver', url: 'https://leetcode.com/problems/sudoku-solver/' },
    { level: 'Medium', title: 'Valid Sudoku', url: 'https://leetcode.com/problems/valid-sudoku/' },
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
  ],

  quickRevision: [
    'Pre-populate rows/cols/boxes sets from clues.',
    'Find first empty cell; try digits 1–9.',
    'Skip if digit is in row, col, or box set.',
    'Place digit + update 3 sets + recurse.',
    'On failure: reset cell, remove from 3 sets.',
    'Return true when no empty cell remains.',
  ],
};

export const backtrackingSubPatterns = [subsets, subsetsWithDuplicates, permutations, combinationSum, nQueens, sudokuSolver];

export const backtrackingOverview = {
  id: 'backtracking',
  title: 'Backtracking',
  subtitle: 'Explore all possibilities, prune the bad ones',
  introduction: 'Backtracking is an algorithmic technique for solving problems recursively by trying to build a solution incrementally, one piece at a time, and removing those solutions that fail to satisfy the constraints of the problem at any point in time. It is essentially a refined brute-force search.',
  coreConcept: {
    what: 'Making a choice, exploring it fully, and then undoing the choice to try the next option.',
    why: 'It allows you to explore complex decision trees (combinations, permutations, puzzles) without running out of memory, as it only holds the current path in memory.',
    when: 'Permutations, combinations, subsets, N-Queens, Sudoku Solver.',
  },
  whenToUse: [
    'The problem asks for ALL possible combinations or arrangements.',
    'There are constraints that allow you to PRUNE (stop early) on bad paths.',
    'The solution can be represented as a path from root to leaf in a decision tree.',
  ],
  recognitionClues: [
    '"Generate all..."',
    '"Find all valid combinations..."',
    '"Solve the puzzle..." (Sudoku, N-Queens)',
  ],
  importantProperties: [
    'Uses recursion.',
    'Standard template: Choose -> Explore -> Un-choose.',
    'State is maintained via the recursion stack and path array.',
  ],
  comparison: [
    { aspect: 'Subsets', when: 'Include/Exclude', time: 'O(N * 2^N)', space: 'O(N)' },
    { aspect: 'Permutations', when: 'Order matters', time: 'O(N * N!)', space: 'O(N)' },
    { aspect: 'Combination Sum', when: 'Target sum + Reuse', time: 'O(N^(T/M))', space: 'O(T/M)' },
  ],
  commonMistakes: [
    { title: 'Not copying the path', detail: 'When you add to the result, use `new ArrayList<>(path)` instead of `path`, otherwise all results will point to the same empty array.' },
    { title: 'Forgetting to undo the choice', detail: 'If you don\'t remove the last element from the path (or unmark used), the next branch will be corrupted.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
    { level: 'Medium', title: 'Combination Sum', url: 'https://leetcode.com/problems/combination-sum/' },
    { level: 'Hard', title: 'N-Queens', url: 'https://leetcode.com/problems/n-queens/' },
  ],
};