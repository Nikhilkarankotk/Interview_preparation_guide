import { attachImplementations } from './attachImplementations';

// ============================================================
// ARRAY TRAVERSAL — Find Max Element
// ============================================================
export const arrayTraversal = {
  id: 'array-traversal',
  patternId: 'arrays',
  title: 'Array Traversal',
  subtitle: 'Find the Maximum',
  type: 'array-traversal',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Iterate through the array once, keeping track of the maximum value seen so far.',
    why: 'It establishes the foundation for all array problems. Instead of comparing every pair (O(N²)), we maintain a running maximum (O(N)).',
    when: 'Finding the largest/smallest element, or when you need to process every element exactly once.',
    properties: [
      'Single pass through the array.',
      'O(1) auxiliary space.',
      'Requires updating the max when a larger element is found.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find the maximum/minimum element".',
      '"Return the largest number".',
    ],
    inputs: ['Array of numbers'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initial State',
      explanation: 'Array: [3, 1, 4, 1, 5, 9, 2]. We start by assuming the first element (3) is the maximum. WHY: We must initialize our running maximum with a valid element from the array so we have a baseline to compare against. Initializing with 0 would fail if all elements are negative.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 0, maxIdx: 0, action: 'Assume max is 3 (index 0).' },
    },
    {
      id: 1,
      title: 'Compare Index 1',
      explanation: 'Current value is 1. We compare 1 with our current max (3). 1 is not greater than 3. The maximum remains 3.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 1, maxIdx: 0, action: '1 < 3. Max remains at index 0.' },
    },
    {
      id: 2,
      title: 'New Maximum Found',
      explanation: 'Current value is 4. We compare 4 with our current max (3). 4 > 3. We update our maximum to 4. WHY: We have found a new largest element, so the old maximum is no longer relevant.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 2, maxIdx: 2, action: '4 > 3. New max is 4 (index 2).' },
    },
    {
      id: 3,
      title: 'Compare Index 3',
      explanation: 'Current value is 1. 1 is not greater than our current max (4). The maximum remains 4.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 3, maxIdx: 2, action: '1 < 4. Max remains at index 2.' },
    },
    {
      id: 4,
      title: 'New Maximum Found',
      explanation: 'Current value is 5. 5 > 4. We update our maximum to 5.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 4, maxIdx: 4, action: '5 > 4. New max is 5 (index 4).' },
    },
    {
      id: 5,
      title: 'New Maximum Found',
      explanation: 'Current value is 9. 9 > 5. We update our maximum to 9.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 5, maxIdx: 5, action: '9 > 5. New max is 9 (index 5).' },
    },
    {
      id: 6,
      title: 'Final Element',
      explanation: 'Current value is 2. 2 is not greater than 9. The maximum remains 9. The array is fully traversed, so 9 is our final answer.',
      state: { array: [3, 1, 4, 1, 5, 9, 2], currentIdx: 6, maxIdx: 5, action: '2 < 9. Max is 9. Done.', found: true },
    },
  ],

  pseudocode: `IF nums is empty:
    RETURN no value

    maxValue ← nums[0]
    FOR each value from index 1 to end:
        IF value > maxValue:
            maxValue ← value
    RETURN maxValue`,

  implementations: {
    python: `def find_max(nums: list[int]) -> int | None:
    if not nums:
        return None

    max_value = nums[0]
    for value in nums[1:]:
        if value > max_value:
            max_value = value
    return max_value`,
    cpp: `#include <vector>
#include <optional>
using namespace std;

optional<int> findMax(const vector<int>& nums) {
    if (nums.empty()) return nullopt;

    int maxValue = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        if (nums[i] > maxValue) {
            maxValue = nums[i];
        }
    }
    return maxValue;
}`,
  },

  javaCode: `public class MaxElement {
    public int findMax(int[] nums) {
        if (nums == null || nums.length == 0) return -1;
        
        int max = nums[0];
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] > max) {
                max = nums[i];
            }
        }
        return max;
    }
}`,

  javaExplanation: [
    { line: 'int max = nums[0];', note: 'Initialize max with the first element to handle negative numbers.' },
    { line: 'for (int i = 1; i < nums.length; i++)', note: 'Start loop from index 1, since we already checked index 0.' },
    { line: 'if (nums[i] > max)', note: 'Compare current element with running max.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We iterate through the array once, using only one variable.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(1)',
    note: 'Sort the array and pick the last element. Slower than O(N).',
  },

  commonMistakes: [
    { title: 'Initializing max to 0', detail: 'If the array contains all negative numbers, max will incorrectly remain 0. Initialize to `nums[0]` or `Integer.MIN_VALUE`.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Largest Element in an Array', url: 'https://www.geeksforgeeks.org/problems/largest-element-in-array4009/1' },
  ],

  quickRevision: [
    'max = nums[0]',
    'Loop from 1 to N.',
    'If nums[i] > max, update max.',
  ],
};

// ============================================================
// KADANE'S ALGORITHM — Max Subarray
// ============================================================
export const kadanesAlgorithm = {
  id: 'kadanes-algorithm',
  patternId: 'arrays',
  title: "Kadane's Algorithm",
  subtitle: 'Maximum Subarray Sum',
  type: 'kadanes-algorithm',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Find the contiguous subarray within a 1D array of numbers which has the largest sum.',
    why: 'We can compute the maximum subarray sum in O(N) by iterating through the array and keeping a running sum. If the running sum drops below 0, we reset it to 0 because a negative sum will only decrease any future subarray sum.',
    when: 'Maximum subarray, maximum circular subarray, or any problem asking for max sum of a contiguous subarray.',
    properties: [
      'Single pass through the array.',
      'O(1) space.',
      'Handles negative numbers gracefully.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find the contiguous subarray with the largest sum".',
      '"Maximum subarray".',
    ],
    inputs: ['Array of integers (positive and negative)'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initial State',
      explanation: 'Array: [-2, 1, -3, 4, -1, 2, 1, -5, 4]. We start by assuming the first element (-2) is the maximum. The running sum is also -2. WHY: We initialize with the first element rather than 0 to correctly handle arrays that contain only negative numbers.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 0, currSum: -2, maxSum: -2, action: 'Init with -2.' },
    },
    {
      id: 1,
      title: 'Restart or Extend?',
      explanation: 'Current value is 1. Extending the previous subarray gives (-2 + 1) = -1. Starting a new subarray gives just 1. Since 1 > -1, we restart our subarray at index 1. currSum = 1. maxSum updates to 1. WHY: A negative running sum will only drag down our future sums, so it is better to start fresh.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 1, currSum: 1, maxSum: 1, action: 'Restart subarray. Sum=1.' },
    },
    {
      id: 2,
      title: 'Extend Subarray',
      explanation: 'Current value is -3. Extending gives (1 - 3) = -2. Starting fresh gives -3. Since -2 > -3, we extend the current subarray. currSum = -2. maxSum remains 1.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 2, currSum: -2, maxSum: 1, action: 'Extend subarray. Sum=-2.' },
    },
    {
      id: 3,
      title: 'Restart Subarray',
      explanation: 'Current value is 4. Extending the current negative sum (-2 + 4) = 2. Starting fresh gives 4. Since 4 > 2, we restart again. currSum = 4. maxSum updates to 4. WHY: The previous prefix was negative, so dropping it yields a larger sum.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 3, currSum: 4, maxSum: 4, action: 'Restart. Sum=4.' },
    },
    {
      id: 4,
      title: 'Extend Subarray',
      explanation: 'Current value is -1. Extending gives (4 - 1) = 3. Starting fresh gives -1. Since 3 > -1, we extend. currSum = 3. maxSum remains 4.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 4, currSum: 3, maxSum: 4, action: 'Extend. Sum=3.' },
    },
    {
      id: 5,
      title: 'Extend Subarray',
      explanation: 'Current value is 2. Extending gives (3 + 2) = 5. Starting fresh gives 2. Since 5 > 2, we extend. currSum = 5. maxSum updates to 5.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 5, currSum: 5, maxSum: 5, action: 'Extend. Sum=5. New max!' },
    },
    {
      id: 6,
      title: 'Extend Subarray',
      explanation: 'Current value is 1. Extending gives (5 + 1) = 6. Starting fresh gives 1. Since 6 > 1, we extend. currSum = 6. maxSum updates to 6.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 6, currSum: 6, maxSum: 6, action: 'Extend. Sum=6. New max!' },
    },
    {
      id: 7,
      title: 'Extend Subarray',
      explanation: 'Current value is -5. Extending gives (6 - 5) = 1. Starting fresh gives -5. Since 1 > -5, we extend. currSum = 1. maxSum remains 6.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 7, currSum: 1, maxSum: 6, action: 'Extend. Sum=1.' },
    },
    {
      id: 8,
      title: 'Final Element',
      explanation: 'Current value is 4. Extending gives (1 + 4) = 5. Starting fresh gives 4. Since 5 > 4, we extend. currSum = 5. maxSum remains 6. The array is fully processed, so the maximum subarray sum is 6.',
      state: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4], currentIdx: 8, currSum: 5, maxSum: 6, action: 'Extend. Sum=5. Max remains 6.', found: true },
    },
  ],

  pseudocode: `currentSum ← nums[0]
maxSum ← nums[0]

FOR each value from index 1 to end:
    currentSum ← MAX(value, currentSum + value)
    maxSum ← MAX(maxSum, currentSum)

RETURN maxSum`,

  implementations: {
    python: `def max_subarray(nums: list[int]) -> int:
    current_sum = max_sum = nums[0]

    for value in nums[1:]:
        current_sum = max(value, current_sum + value)
        max_sum = max(max_sum, current_sum)

    return max_sum`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxSubArray(const vector<int>& nums) {
    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.size(); i++) {
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }
    return maxSum;
}`,
  },

  javaCode: `public class Kadane {
    public int maxSubArray(int[] nums) {
        int maxSum = nums[0];
        int currSum = nums[0];

        for (int i = 1; i < nums.length; i++) {
            // Either extend the existing subarray or start a new one
            currSum = Math.max(nums[i], currSum + nums[i]);
            maxSum = Math.max(maxSum, currSum);
        }
        return maxSum;
    }
}`,

  javaExplanation: [
    { line: 'int maxSum = nums[0];', note: 'Initialize with the first element, not 0, to handle all-negative arrays.' },
    { line: 'currSum = Math.max(nums[i], currSum + nums[i]);', note: 'If currSum is negative, it is better to start a new subarray at nums[i].' },
    { line: 'maxSum = Math.max(maxSum, currSum);', note: 'Update the global maximum.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We make a single pass through the array.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'Calculate the sum of every subarray and find the max.',
  },

  commonMistakes: [
    { title: 'Initializing maxSum to 0', detail: 'If all numbers are negative, the max sum should be the largest negative number, not 0.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Maximum Subarray', url: 'https://leetcode.com/problems/maximum-subarray/' },
    { level: 'Medium', title: 'Maximum Sum Circular Subarray', url: 'https://leetcode.com/problems/maximum-sum-circular-subarray/' },
  ],

  quickRevision: [
    'currSum = max(num, currSum + num)',
    'maxSum = max(maxSum, currSum)',
    'Return maxSum.',
  ],
};

// ============================================================
// ARRAY REVERSAL — Rotate Array
// ============================================================
export const arrayRotation = {
  id: 'array-rotation',
  patternId: 'arrays',
  title: 'Array Rotation',
  subtitle: 'The Three Reversals',
  type: 'array-rotation',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Rotate an array to the right by K steps in O(1) space.',
    why: 'Instead of shifting elements one by one (which takes O(N*K) time), we can reverse the whole array, then reverse the first K elements, and finally reverse the remaining elements.',
    when: 'Array rotation, or any problem requiring in-place permutation.',
    properties: [
      'O(N) time.',
      'O(1) space.',
      'Uses a helper reverse function.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Rotate the array by K steps".',
      '"In-place rotation".',
    ],
    inputs: ['Array', 'Integer K'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Original Array',
      explanation: 'Array: [1, 2, 3, 4, 5, 6, 7]. K = 3. We want to rotate right by 3 steps. WHY: Shifting elements one by one takes O(N*K) time. The reversal trick achieves O(N) time and O(1) space.',
      state: { array: [1, 2, 3, 4, 5, 6, 7], left: 0, right: 6, k: 3, action: 'Original array.' },
    },
    {
      id: 1,
      title: 'Reverse Entire Array (Swap 1)',
      explanation: 'We use two pointers (left=0, right=6). We swap the elements at these pointers: 1 and 7. The array becomes [7, 2, 3, 4, 5, 6, 1].',
      state: { array: [7, 2, 3, 4, 5, 6, 1], left: 1, right: 5, k: 3, action: 'Swap 1 and 7.' },
    },
    {
      id: 2,
      title: 'Reverse Entire Array (Swap 2)',
      explanation: 'Move pointers inward. Swap 2 and 6. Array becomes [7, 6, 3, 4, 5, 2, 1].',
      state: { array: [7, 6, 3, 4, 5, 2, 1], left: 2, right: 4, k: 3, action: 'Swap 2 and 6.' },
    },
    {
      id: 3,
      title: 'Reverse Entire Array (Swap 3)',
      explanation: 'Move pointers inward. Swap 3 and 5. Array becomes [7, 6, 5, 4, 3, 2, 1]. The middle element (4) remains in place. The first reversal is complete.',
      state: { array: [7, 6, 5, 4, 3, 2, 1], left: 3, right: 3, k: 3, action: 'Swap 3 and 5. Reversal done.' },
    },
    {
      id: 4,
      title: 'Reverse First K Elements',
      explanation: 'Now we reverse the first K (3) elements (indices 0 to 2). We reset pointers: left=0, right=2. We swap 7 and 5. Array becomes [5, 6, 7, 4, 3, 2, 1]. WHY: The first K elements are currently in reverse order of how they should appear.',
      state: { array: [5, 6, 7, 4, 3, 2, 1], left: 1, right: 1, k: 3, action: 'Swap 7 and 5. First K done.' },
    },
    {
      id: 5,
      title: 'Reverse Remaining Elements',
      explanation: 'Finally, we reverse the remaining elements (indices 3 to 6). We reset pointers: left=3, right=6. Swap 4 and 1. Array becomes [5, 6, 7, 1, 3, 2, 4]. WHY: These elements also appear in reverse order from their final expected positions.',
      state: { array: [5, 6, 7, 1, 3, 2, 4], left: 4, right: 5, k: 3, action: 'Swap 4 and 1.' },
    },
    {
      id: 6,
      title: 'Final Swap',
      explanation: 'Move pointers inward. Swap 3 and 2. Array becomes [5, 6, 7, 1, 2, 3, 4]. Pointers cross, so the third reversal is complete. The array is successfully rotated right by 3.',
      state: { array: [5, 6, 7, 1, 2, 3, 4], left: 5, right: 4, k: 3, action: 'Swap 3 and 2. Rotated!', found: true },
    },
  ],

  javaCode: `public class RotateArray {
    public void rotate(int[] nums, int k) {
        k = k % nums.length; // Handle cases where k > n
        
        reverse(nums, 0, nums.length - 1); // Reverse all
        reverse(nums, 0, k - 1);           // Reverse first k
        reverse(nums, k, nums.length - 1); // Reverse rest
    }

    private void reverse(int[] nums, int start, int end) {
        while (start < end) {
            int temp = nums[start];
            nums[start] = nums[end];
            nums[end] = temp;
            start++;
            end--;
        }
    }
}`,

  javaExplanation: [
    { line: 'k = k % nums.length;', note: 'If K is larger than the array length, rotating by K is the same as rotating by K % N.' },
    { line: 'reverse(nums, 0, nums.length - 1);', note: 'Step 1: Reverse the whole array.' },
    { line: 'reverse(nums, 0, k - 1);', note: 'Step 2: Reverse the first K elements.' },
    { line: 'reverse(nums, k, nums.length - 1);', note: 'Step 3: Reverse the remaining elements.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Each element is reversed at most twice. We use no extra space.',
  },

  bruteForce: {
    time: 'O(N * K)',
    space: 'O(1)',
    note: 'Rotate by 1 step K times. Or use an extra array (O(N) space).',
  },

  commonMistakes: [
    { title: 'Forgetting the modulo', detail: 'If K = 10 and array length is 7, rotating by 10 is the same as rotating by 3. Always do `k % n`.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Rotate Array', url: 'https://leetcode.com/problems/rotate-array/' },
  ],

  quickRevision: [
    'k % n.',
    'Reverse all.',
    'Reverse first K.',
    'Reverse rest.',
  ],
};

attachImplementations(arrayRotation, {
  pseudocode: `IF nums is empty: RETURN
k ← k MOD length(nums)
REVERSE(nums, 0, N - 1)
REVERSE(nums, 0, k - 1)
REVERSE(nums, k, N - 1)`,
  python: `def rotate(nums: list[int], k: int) -> None:
    if not nums:
        return
    k %= len(nums)

    def reverse(left, right):
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1

    reverse(0, len(nums) - 1)
    reverse(0, k - 1)
    reverse(k, len(nums) - 1)`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
    void reverseRange(vector<int>& nums, int left, int right) {
        while (left < right) swap(nums[left++], nums[right--]);
    }
public:
    void rotate(vector<int>& nums, int k) {
        if (nums.empty()) return;
        k %= nums.size();
        reverseRange(nums, 0, nums.size() - 1);
        reverseRange(nums, 0, k - 1);
        reverseRange(nums, k, nums.size() - 1);
    }
};`,
});

export const nextPermutation = {
  id: 'next-permutation',
  patternId: 'arrays',
  title: 'Next Permutation',
  subtitle: 'Find the Next Lexicographic Arrangement In-Place',
  type: 'next-permutation',
  difficulty: 'Medium',
  coreConcept: {
    what: 'Transform a sequence into the next lexicographically greater permutation, wrapping to the smallest order if already maximal.',
    why: 'The longest non-increasing suffix is already maximal. Increasing the rightmost possible pivot and reversing the suffix creates the smallest larger permutation.',
    when: 'Generate permutations in sorted lexicographic order without storing all permutations.',
    properties: ['Scan from right to find first nums[i] < nums[i+1].', 'Swap pivot with rightmost suffix element greater than it.', 'Reverse the suffix to ascending order.', 'If no pivot exists, reverse the whole array.'],
  },
  patternRecognition: {
    clues: ['"Next permutation" or next lexicographic ordering.', 'Must modify the sequence in-place.', 'Need the immediate next arrangement, not any larger arrangement.'],
    inputs: ['Array of comparable values'],
    constraints: ['O(N) time and O(1) extra space.'],
  },
  steps: [
    { id: 0, title: 'Find the Pivot', explanation: 'For [1,2,7,4,3,1], scan from the right while values are non-increasing. The suffix [7,4,3,1] is maximal; the pivot is 2 at index 1.', state: { array: [1,2,7,4,3,1], currentIdx: 1, action: 'Pivot = 2; suffix is [7,4,3,1].' } },
    { id: 1, title: 'Swap with Successor', explanation: 'The rightmost suffix value greater than 2 is 3. Swap them: [1,3,7,4,2,1]. Choosing the rightmost greater value makes the increase as small as possible.', state: { array: [1,3,7,4,2,1], currentIdx: 4, action: 'Swap pivot 2 with rightmost larger value 3.' } },
    { id: 2, title: 'Reverse the Suffix', explanation: 'Reverse everything after the pivot. The suffix becomes ascending: [1,3,1,2,4,7], the smallest permutation greater than the original. If the entire input had been non-increasing, reversing all values would wrap to the first permutation.', state: { array: [1,3,1,2,4,7], currentIdx: 5, maxIdx: 1, action: 'Reverse suffix. Next permutation is [1,3,1,2,4,7].', found: true } },
  ],
  pseudocode: `i ← N - 2
WHILE i >= 0 AND nums[i] >= nums[i + 1]: i--
IF i >= 0:
    j ← N - 1
    WHILE nums[j] <= nums[i]: j--
    SWAP(nums[i], nums[j])
REVERSE(nums[i + 1 .. N - 1])`,
  implementations: {
    java: `class Solution {
    public void nextPermutation(int[] nums) {
        int pivot = nums.length - 2;
        while (pivot >= 0 && nums[pivot] >= nums[pivot + 1]) pivot--;
        if (pivot >= 0) {
            int successor = nums.length - 1;
            while (nums[successor] <= nums[pivot]) successor--;
            swap(nums, pivot, successor);
        }
        reverse(nums, pivot + 1, nums.length - 1);
    }
    private void reverse(int[] nums, int left, int right) {
        while (left < right) swap(nums, left++, right--);
    }
    private void swap(int[] nums, int left, int right) {
        int temp = nums[left]; nums[left] = nums[right]; nums[right] = temp;
    }
}`,
    python: `class Solution:
    def nextPermutation(self, nums: list[int]) -> None:
        pivot = len(nums) - 2
        while pivot >= 0 and nums[pivot] >= nums[pivot + 1]:
            pivot -= 1
        if pivot >= 0:
            successor = len(nums) - 1
            while nums[successor] <= nums[pivot]:
                successor -= 1
            nums[pivot], nums[successor] = nums[successor], nums[pivot]
        left, right = pivot + 1, len(nums) - 1
        while left < right:
            nums[left], nums[right] = nums[right], nums[left]
            left += 1
            right -= 1`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int pivot = (int)nums.size() - 2;
        while (pivot >= 0 && nums[pivot] >= nums[pivot + 1]) pivot--;
        if (pivot >= 0) {
            int successor = nums.size() - 1;
            while (nums[successor] <= nums[pivot]) successor--;
            swap(nums[pivot], nums[successor]);
        }
        reverse(nums.begin() + pivot + 1, nums.end());
    }
};`,
  },
  javaExplanation: [
    { line: 'while (pivot >= 0 && nums[pivot] >= nums[pivot + 1]) pivot--;', note: 'Find the rightmost position that can be increased.' },
    { line: 'while (nums[successor] <= nums[pivot]) successor--;', note: 'The rightmost larger suffix value is the smallest valid increase.' },
    { line: 'reverse(nums, pivot + 1, nums.length - 1);', note: 'The suffix is non-increasing before reversal, so reversal gives its smallest order.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'A few linear scans and in-place swaps.' },
  bruteForce: { time: 'O(N!)', space: 'O(N!)', note: 'Generate and sort all permutations, then locate the current one and return its successor.' },
  commonMistakes: [
    { title: 'Sort the entire array after swapping', detail: 'Only the suffix needs reversal because it is already in descending order.' },
    { title: 'Use the first larger suffix value', detail: 'Choose the rightmost value greater than pivot to minimize the increase.' },
    { title: 'Forget the fully descending case', detail: 'When no pivot exists, reverse the whole array to wrap to the smallest permutation.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Next Permutation', url: 'https://leetcode.com/problems/next-permutation/' },
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
  ],
  quickRevision: ['Find rightmost ascent pivot.', 'Swap with rightmost greater successor.', 'Reverse the suffix.', 'No pivot means reverse all.'],
};

export const majorityElement = {
  id: 'majority-element',
  patternId: 'arrays',
  title: 'Majority Element',
  subtitle: 'Boyer–Moore Voting',
  type: 'majority-element',
  difficulty: 'Easy',
  coreConcept: {
    what: 'Find a value occurring more than floor(N/2) times using a candidate and a vote balance.',
    why: 'Pairing each non-majority value with a majority occurrence cancels votes, but a true majority cannot be fully canceled.',
    when: 'The input guarantees a strict majority, or when candidate selection is followed by a verification pass.',
    properties: ['O(N) time, O(1) extra space.', 'When no majority is guaranteed, verify candidate frequency.', 'The algorithm identifies a candidate, not frequency in general.'],
  },
  patternRecognition: {
    clues: ['An element occurs more than half the array.', 'Need linear time and constant extra space.', 'A cancellation/voting invariant can eliminate pairs of different values.'],
    inputs: ['Array of integers'],
    constraints: ['Confirm whether the problem guarantees a majority element.'],
  },
  steps: [
    { id: 0, title: 'Start a Candidate', explanation: 'For [2,2,1,1,1,2,2], choose the first value 2 as candidate with count 1. Equal values add a vote; different values cancel one vote.', state: { array: [2,2,1,1,1,2,2], currentIdx: 0, maxIdx: 0, currSum: 1, action: 'Candidate=2, count=1.' } },
    { id: 1, title: 'Cancel Opposing Votes', explanation: 'The next 2 raises count to 2. Value 1 cancels a vote; the next 1 cancels the last vote, so count reaches 0. The next 1 starts a fresh candidate of 1.', state: { array: [2,2,1,1,1,2,2], currentIdx: 4, maxIdx: 4, currSum: 1, action: 'Previous votes cancel; candidate becomes 1.' } },
    { id: 2, title: 'Majority Survives', explanation: 'After the fifth value the count is zero. The sixth value 2 starts a new candidate; the seventh 2 adds another vote. Candidate 2 survives. It occurs four times, more than half of seven. Without a majority guarantee, count candidate occurrences in a second pass.', state: { array: [2,2,1,1,1,2,2], currentIdx: 6, maxIdx: 6, currSum: 1, maxSum: 4, action: 'Candidate 2 survives. Frequency is 4 of 7.', found: true } },
  ],
  pseudocode: `candidate ← NONE; count ← 0
FOR each value:
    IF count == 0: candidate ← value
    IF value == candidate: count++
    ELSE: count--
IF majority is not guaranteed: verify candidate count > N/2
RETURN candidate`,
  implementations: {
    java: `class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, count = 0;
        for (int value : nums) {
            if (count == 0) candidate = value;
            count += value == candidate ? 1 : -1;
        }
        return candidate;
    }
}`,
    python: `class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        candidate, count = None, 0
        for value in nums:
            if count == 0:
                candidate = value
            count += 1 if value == candidate else -1
        return candidate`,
    cpp: `#include <vector>
using namespace std;

class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0, count = 0;
        for (int value : nums) {
            if (count == 0) candidate = value;
            count += value == candidate ? 1 : -1;
        }
        return candidate;
    }
};`,
  },
  javaExplanation: [
    { line: 'if (count == 0) candidate = value;', note: 'When previous votes cancel completely, begin a new candidate group.' },
    { line: 'count += value == candidate ? 1 : -1;', note: 'Matching values support the candidate; non-matches cancel one vote.' },
  ],
  complexity: { time: 'O(N)', space: 'O(1)', aux: 'O(1)', explanation: 'One pass selects a candidate; an optional verification pass is also linear.' },
  bruteForce: { time: 'O(N^2)', space: 'O(1)', note: 'Count each value by scanning the array for every position.' },
  commonMistakes: [
    { title: 'Assume candidate always means majority', detail: 'Without the strict-majority guarantee, perform a second counting pass.' },
    { title: 'Reset candidate without zero balance', detail: 'Only replace the candidate when the vote balance reaches zero.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Majority Element', url: 'https://leetcode.com/problems/majority-element/' },
    { level: 'Medium', title: 'Majority Element II', url: 'https://leetcode.com/problems/majority-element-ii/' },
  ],
  quickRevision: ['Candidate with count zero starts a new vote.', 'Equal adds; different cancels.', 'Verify if no majority guarantee.', 'O(N) time, O(1) space.'],
};

// ============================================================
// SPIRAL TRAVERSAL — Spiral Order Matrix (LeetCode 54)
// ============================================================
export const spiralTraversal = {
  id: 'spiral-traversal',
  patternId: 'arrays',
  title: 'Spiral Order Matrix',
  subtitle: 'Traverse a 2D Matrix in Spiral Order',
  type: 'spiral-traversal',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Visit every element of an M×N matrix exactly once in a clockwise spiral, starting from the top-left corner.',
    why: 'By maintaining four boundaries (top, bottom, left, right) and shrinking them after each directional pass, we avoid any extra space for visited markers and handle rectangular matrices cleanly.',
    when: 'Matrix traversal problems, printing 2D arrays in spiral order, or generating a spiral matrix.',
    properties: [
      'Four boundaries shrink inward after each direction.',
      'O(M*N) time — every element is visited exactly once.',
      'O(1) extra space (excluding the output list).',
      'Works for non-square M×N matrices.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Traverse matrix in spiral order".',
      '"Return elements of a matrix in clockwise order".',
      '"Generate a spiral matrix".',
    ],
    inputs: ['M×N 2D integer matrix'],
    constraints: ['O(M*N) time', 'O(1) auxiliary space (output excluded)'],
  },

  steps: [
    {
      id: 0,
      title: 'Initial Boundaries',
      explanation: 'Matrix: [[1,2,3],[4,5,6],[7,8,9]]. Set top=0, bottom=2, left=0, right=2. We will collect elements by traversing right along top, down along right, left along bottom, and up along left, then shrink the boundaries.',
      state: { array: [1,2,3,4,5,6,7,8,9], currentIdx: 0, action: 'Init: top=0 bottom=2 left=0 right=2. Output=[].' },
    },
    {
      id: 1,
      title: 'Traverse Right Along Top Row',
      explanation: 'Walk left→right across row top (row 0): collect 1, 2, 3. Then increment top to 1 — the top row is fully consumed.',
      state: { array: [1,2,3,4,5,6,7,8,9], currentIdx: 2, action: 'Collect [1,2,3]. top→1.' },
    },
    {
      id: 2,
      title: 'Traverse Down Along Right Column',
      explanation: 'Walk top→bottom down column right (col 2): collect 6, 9. Then decrement right to 1.',
      state: { array: [1,2,3,4,5,6,7,8,9], currentIdx: 5, action: 'Collect [1,2,3,6,9]. right→1.' },
    },
    {
      id: 3,
      title: 'Traverse Left Along Bottom Row',
      explanation: 'Walk right→left across row bottom (row 2): collect 8, 7. Then decrement bottom to 1.',
      state: { array: [1,2,3,4,5,6,7,8,9], currentIdx: 7, action: 'Collect [1,2,3,6,9,8,7]. bottom→1.' },
    },
    {
      id: 4,
      title: 'Traverse Up Along Left Column',
      explanation: 'Walk bottom→top up column left (col 0): collect 4. Then increment left to 1.',
      state: { array: [1,2,3,4,5,6,7,8,9], currentIdx: 3, action: 'Collect [1,2,3,6,9,8,7,4]. left→1.' },
    },
    {
      id: 5,
      title: 'Inner Ring — Only Center Remains',
      explanation: 'Now top=1, bottom=1, left=1, right=1. The inner ring is a single cell. Walk right along top (row 1, col 1): collect 5. top becomes 2, which exceeds bottom=1, so the loop ends.',
      state: { array: [1,2,3,4,5,6,7,8,9], currentIdx: 4, action: 'Collect [1,2,3,6,9,8,7,4,5]. Done.', found: true },
    },
  ],

  pseudocode: `result ← []
top ← 0; bottom ← rows - 1
left ← 0; right ← cols - 1

WHILE top <= bottom AND left <= right:
    FOR col from left to right:  result.append(matrix[top][col])
    top++

    FOR row from top to bottom:  result.append(matrix[row][right])
    right--

    IF top <= bottom:
        FOR col from right to left:  result.append(matrix[bottom][col])
        bottom--

    IF left <= right:
        FOR row from bottom to top:  result.append(matrix[row][left])
        left++

RETURN result`,

  implementations: {
    python: `def spiralOrder(matrix: list[list[int]]) -> list[int]:
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        # Traverse right along the top row
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1

        # Traverse down along the right column
        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1

        # Traverse left along the bottom row (if still valid)
        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1

        # Traverse up along the left column (if still valid)
        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1

    return result`,
    cpp: `#include <vector>
using namespace std;

vector<int> spiralOrder(vector<vector<int>>& matrix) {
    vector<int> result;
    int top = 0, bottom = (int)matrix.size() - 1;
    int left = 0, right = (int)matrix[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++)
            result.push_back(matrix[top][col]);
        top++;

        for (int row = top; row <= bottom; row++)
            result.push_back(matrix[row][right]);
        right--;

        if (top <= bottom) {
            for (int col = right; col >= left; col--)
                result.push_back(matrix[bottom][col]);
            bottom--;
        }

        if (left <= right) {
            for (int row = bottom; row >= top; row--)
                result.push_back(matrix[row][left]);
            left++;
        }
    }
    return result;
}`,
    java: `import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> result = new ArrayList<>();
        int top = 0, bottom = matrix.length - 1;
        int left = 0, right = matrix[0].length - 1;

        while (top <= bottom && left <= right) {
            for (int col = left; col <= right; col++)
                result.add(matrix[top][col]);
            top++;

            for (int row = top; row <= bottom; row++)
                result.add(matrix[row][right]);
            right--;

            if (top <= bottom) {
                for (int col = right; col >= left; col--)
                    result.add(matrix[bottom][col]);
                bottom--;
            }

            if (left <= right) {
                for (int row = bottom; row >= top; row--)
                    result.add(matrix[row][left]);
                left++;
            }
        }
        return result;
    }
}`,
  },

  javaCode: `import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> result = new ArrayList<>();
        int top = 0, bottom = matrix.length - 1;
        int left = 0, right = matrix[0].length - 1;

        while (top <= bottom && left <= right) {
            for (int col = left; col <= right; col++)
                result.add(matrix[top][col]);
            top++;

            for (int row = top; row <= bottom; row++)
                result.add(matrix[row][right]);
            right--;

            if (top <= bottom) {
                for (int col = right; col >= left; col--)
                    result.add(matrix[bottom][col]);
                bottom--;
            }

            if (left <= right) {
                for (int row = bottom; row >= top; row--)
                    result.add(matrix[row][left]);
                left++;
            }
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'int top = 0, bottom = matrix.length - 1;', note: 'Four boundaries define the unvisited rectangle. They shrink inward with each layer.' },
    { line: 'while (top <= bottom && left <= right)', note: 'Loop until boundaries cross; handles both square and rectangular matrices.' },
    { line: 'for (int col = left; col <= right; col++) result.add(matrix[top][col]); top++;', note: 'Collect the top row left-to-right, then push the top boundary down.' },
    { line: 'if (top <= bottom)', note: 'Guard before traversing bottom row: if top surpassed bottom the matrix had only one row in this ring.' },
    { line: 'if (left <= right)', note: 'Guard before traversing left column: similarly protects single-column rings.' },
  ],

  complexity: {
    time: 'O(M*N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Every cell is appended to the result exactly once. The four boundary pointers use constant extra space.',
  },

  bruteForce: {
    time: 'O(M*N)',
    space: 'O(M*N)',
    note: 'Mark visited cells in a boolean matrix and simulate direction changes. Same time but O(M*N) extra space.',
  },

  commonMistakes: [
    { title: 'Skipping the inner boundary guards', detail: 'Without `if (top <= bottom)` before the bottom-row pass, a single-row rectangular matrix will double-collect its row.' },
    { title: 'Forgetting to guard the left-column pass', detail: 'Similarly, `if (left <= right)` prevents double-collecting a single column.' },
    { title: 'Off-by-one on the left-column loop', detail: 'The upward pass must stop at `top`, not `top - 1`, because top was already incremented after the top-row pass.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Spiral Matrix', url: 'https://leetcode.com/problems/spiral-matrix/' },
    { level: 'Medium', title: 'Spiral Matrix II', url: 'https://leetcode.com/problems/spiral-matrix-ii/' },
    { level: 'Medium', title: 'Spiral Matrix III', url: 'https://leetcode.com/problems/spiral-matrix-iii/' },
  ],

  quickRevision: [
    'Four boundaries: top, bottom, left, right.',
    'Right → Down → Left → Up, then shrink.',
    'Guard bottom/left passes for rectangular matrices.',
    'O(M*N) time, O(1) auxiliary space.',
  ],
};

// ============================================================
// LEADERS IN ARRAY — Striver A2Z / GFG Classic
// ============================================================
export const leadersInArray = {
  id: 'leaders-in-array',
  patternId: 'arrays',
  title: 'Leaders in an Array',
  subtitle: 'Right-to-Left Maximum Scan',
  type: 'leaders-in-array',
  difficulty: 'Easy',

  coreConcept: {
    what: 'An element is a leader if it is strictly greater than every element to its right. Find all leaders in O(N) time.',
    why: 'Traversing from right to left lets us maintain a running maximum of everything seen so far. Any element that exceeds this maximum is a leader, and we update the maximum.',
    when: '"Find all dominant elements", "elements larger than all to their right", or any right-suffix maximum problem.',
    properties: [
      'The rightmost element is always a leader (nothing to its right).',
      'Traverse right to left; maintain current suffix maximum.',
      'O(N) time, O(1) auxiliary space.',
      'Result is naturally in reverse order; reverse it at the end if needed.',
    ],
  },

  patternRecognition: {
    clues: [
      '"An element is a leader if all elements to its right are smaller".',
      '"Find all elements greater than every subsequent element".',
      '"Dominant elements in an array".',
    ],
    inputs: ['Array of integers'],
    constraints: ['O(N) time', 'O(1) auxiliary space'],
  },

  steps: [
    {
      id: 0,
      title: 'Start from the Right',
      explanation: 'Array: [16, 17, 4, 3, 5, 2]. The rightmost element is always a leader. Set maxRight = 2. leaders = [2].',
      state: { array: [16,17,4,3,5,2], currentIdx: 5, maxIdx: 5, action: 'maxRight=2. leaders=[2].' },
    },
    {
      id: 1,
      title: 'Check Index 4 (value=5)',
      explanation: 'Value 5 > maxRight (2). 5 is a leader. Update maxRight = 5. leaders = [2, 5].',
      state: { array: [16,17,4,3,5,2], currentIdx: 4, maxIdx: 4, action: '5 > 2. Leader! maxRight=5. leaders=[2,5].' },
    },
    {
      id: 2,
      title: 'Check Index 3 (value=3)',
      explanation: 'Value 3 is NOT > maxRight (5). Not a leader. maxRight stays 5.',
      state: { array: [16,17,4,3,5,2], currentIdx: 3, maxIdx: 4, action: '3 < 5. Not a leader.' },
    },
    {
      id: 3,
      title: 'Check Index 2 (value=4)',
      explanation: 'Value 4 is NOT > maxRight (5). Not a leader. maxRight stays 5.',
      state: { array: [16,17,4,3,5,2], currentIdx: 2, maxIdx: 4, action: '4 < 5. Not a leader.' },
    },
    {
      id: 4,
      title: 'Check Index 1 (value=17)',
      explanation: 'Value 17 > maxRight (5). 17 is a leader. Update maxRight = 17. leaders = [2, 5, 17].',
      state: { array: [16,17,4,3,5,2], currentIdx: 1, maxIdx: 1, action: '17 > 5. Leader! maxRight=17. leaders=[2,5,17].' },
    },
    {
      id: 5,
      title: 'Check Index 0 (value=16)',
      explanation: 'Value 16 is NOT > maxRight (17). Not a leader. Array fully traversed. Reverse the collected leaders to get left-to-right order: [17, 5, 2].',
      state: { array: [16,17,4,3,5,2], currentIdx: 0, maxIdx: 1, action: '16 < 17. Not a leader. Result: [17,5,2].', found: true },
    },
  ],

  pseudocode: `leaders ← []
maxRight ← nums[N - 1]
leaders.append(maxRight)           // last element always a leader

FOR i from N - 2 down to 0:
    IF nums[i] > maxRight:
        maxRight ← nums[i]
        leaders.append(nums[i])

REVERSE(leaders)                   // restore left-to-right order
RETURN leaders`,

  implementations: {
    python: `def find_leaders(nums: list[int]) -> list[int]:
    if not nums:
        return []

    leaders = []
    max_right = nums[-1]
    leaders.append(max_right)  # last element is always a leader

    for i in range(len(nums) - 2, -1, -1):
        if nums[i] > max_right:
            max_right = nums[i]
            leaders.append(nums[i])

    leaders.reverse()  # restore left-to-right order
    return leaders

# Example: find_leaders([16, 17, 4, 3, 5, 2]) → [17, 5, 2]`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<int> findLeaders(const vector<int>& nums) {
    if (nums.empty()) return {};

    vector<int> leaders;
    int maxRight = nums.back();
    leaders.push_back(maxRight);

    for (int i = (int)nums.size() - 2; i >= 0; i--) {
        if (nums[i] > maxRight) {
            maxRight = nums[i];
            leaders.push_back(nums[i]);
        }
    }

    reverse(leaders.begin(), leaders.end());
    return leaders;
}

// Example: findLeaders({16, 17, 4, 3, 5, 2}) → {17, 5, 2}`,
    java: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Solution {
    public List<Integer> findLeaders(int[] nums) {
        List<Integer> leaders = new ArrayList<>();
        if (nums == null || nums.length == 0) return leaders;

        int maxRight = nums[nums.length - 1];
        leaders.add(maxRight);  // last element is always a leader

        for (int i = nums.length - 2; i >= 0; i--) {
            if (nums[i] > maxRight) {
                maxRight = nums[i];
                leaders.add(nums[i]);
            }
        }

        Collections.reverse(leaders);  // restore left-to-right order
        return leaders;
    }
}`,
  },

  javaCode: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Solution {
    public List<Integer> findLeaders(int[] nums) {
        List<Integer> leaders = new ArrayList<>();
        if (nums == null || nums.length == 0) return leaders;

        int maxRight = nums[nums.length - 1];
        leaders.add(maxRight);  // last element is always a leader

        for (int i = nums.length - 2; i >= 0; i--) {
            if (nums[i] > maxRight) {
                maxRight = nums[i];
                leaders.add(nums[i]);
            }
        }

        Collections.reverse(leaders);
        return leaders;
    }
}`,

  javaExplanation: [
    { line: 'int maxRight = nums[nums.length - 1];', note: 'The last element has nothing to its right, so it is always a leader. Initialize the running suffix maximum with it.' },
    { line: 'for (int i = nums.length - 2; i >= 0; i--)', note: 'Traverse right to left so the suffix maximum is always known.' },
    { line: 'if (nums[i] > maxRight)', note: 'An element is a leader only if it strictly exceeds everything to its right.' },
    { line: 'Collections.reverse(leaders);', note: 'Leaders were collected right-to-left; reverse for left-to-right output order.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Single right-to-left pass with one variable. Reversing the output list is O(K) where K ≤ N.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'For each element, scan every element to its right to verify it is the largest. Two nested loops.',
  },

  commonMistakes: [
    { title: 'Using >= instead of >', detail: 'A leader must be strictly greater than all elements to its right. Equal values do not qualify.' },
    { title: 'Forgetting the last element', detail: 'The rightmost element is always a leader regardless of its value. Initialize max with it.' },
    { title: 'Traversing left to right', detail: 'Left-to-right traversal requires knowing all elements to the right, forcing O(N²). Right-to-left keeps a running max in O(N).' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Leaders in an Array', url: 'https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1' },
    { level: 'Medium', title: 'Find All Numbers Disappeared in an Array', url: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/' },
  ],

  quickRevision: [
    'Last element is always a leader.',
    'Traverse right to left, track suffix maximum.',
    'If nums[i] > maxRight: it is a leader, update maxRight.',
    'Reverse the result list at the end.',
    'O(N) time, O(1) auxiliary space.',
  ],
};

export const arraysSubPatterns = [arrayTraversal, kadanesAlgorithm, arrayRotation, nextPermutation, majorityElement, spiralTraversal, leadersInArray];

export const arraysOverview = {
  id: 'arrays',
  title: 'Arrays',
  subtitle: 'The foundation of sequence problems',
  introduction: 'An array is a collection of elements stored in contiguous memory locations. It is the most fundamental data structure in programming. Mastering array traversal, prefix sums, and in-place manipulations is essential for almost every other algorithm.',
  coreConcept: {
    what: 'A fixed-size, ordered collection of elements.',
    why: 'Arrays provide O(1) random access by index, making them extremely fast for lookups.',
    when: 'Almost always, unless you specifically need fast insertions/deletions (Linked Lists) or key-value lookups (Hash Maps).',
  },
  whenToUse: [
    'The input is already an array or list.',
    'You need fast access by index.',
    'You need to iterate through elements in order.',
  ],
  recognitionClues: [
    '"Return an array/list".',
    '"Contiguous subarray".',
    '"Rotate / Reverse".',
  ],
  importantProperties: [
    'O(1) access by index.',
    'O(N) insertion/deletion (requires shifting).',
    'Fixed size (in languages like Java/C++).',
  ],
  comparison: [
    { aspect: 'Traversal', when: 'Find Max/Min', time: 'O(N)', space: 'O(1)' },
    { aspect: "Kadane's", when: 'Max Subarray', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Rotation', when: 'In-place rotate', time: 'O(N)', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'Off-by-one errors', detail: 'Remember arrays are 0-indexed. The last element is at `arr.length - 1`.' },
    { title: 'Out of Bounds', detail: 'Always check `i < arr.length`.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Largest Element in an Array', url: 'https://leetcode.com/problems/largest-number/' },
    { level: 'Medium', title: 'Maximum Subarray', url: 'https://leetcode.com/problems/maximum-subarray/' },
    { level: 'Medium', title: 'Rotate Array', url: 'https://leetcode.com/problems/rotate-array/' },
    { level: 'Medium', title: 'Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
  ],
};