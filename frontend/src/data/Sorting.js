import { attachImplementations } from './attachImplementations';

// ============================================================
// MERGE SORT — Divide and Conquer
// ============================================================
export const mergeSort = {
  id: 'merge-sort',
  patternId: 'sorting',
  title: 'Merge Sort',
  subtitle: 'Divide and Conquer',
  type: 'merge-sort',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Divide the array into halves, recursively sort each half, and then merge the sorted halves back together.',
    why: 'It guarantees O(N log N) time complexity in all cases (best, average, worst) and is a stable sort.',
    when: 'When you need a guaranteed O(N log N) sort, or when sorting linked lists.',
    properties: [
      'Stable sort.',
      'Requires O(N) extra space for merging.',
      'Divides the problem into identical subproblems.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Sort an array in O(N log N)".',
      '"Sort a linked list".',
      'Count inversions in an array.',
    ],
    inputs: ['Array'],
    constraints: ['O(N log N) time', 'O(N) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initial Divide',
      explanation: 'Array: [38, 27, 43, 3]. We calculate mid = (0 + 3) / 2 = 1. We split the array into two halves: left subarray [38, 27] and right subarray [43, 3]. WHY: Merge sort uses divide-and-conquer. Splitting the array halves the problem size, eventually reaching single-element arrays which are inherently sorted.',
      state: { array: [38, 27, 43, 3], left: 0, right: 3, mid: 1, action: 'Split into [38, 27] and [43, 3].' },
    },
    {
      id: 1,
      title: 'Divide Left Half',
      explanation: 'We recurse on the left half [38, 27]. Mid = (0 + 1) / 2 = 0. We split it into [38] and [27].',
      state: { array: [38, 27, 43, 3], left: 0, right: 1, mid: 0, action: 'Split [38, 27] into [38] and [27].' },
    },
    {
      id: 2,
      title: 'Merge Left Half',
      explanation: 'Both [38] and [27] are base cases (size 1). We merge them. We compare 38 and 27. Since 27 < 38, we place 27 first, then 38. The left half is now sorted: [27, 38].',
      state: { array: [27, 38, 43, 3], left: 0, right: 1, mid: 0, action: 'Merged to [27, 38].' },
    },
    {
      id: 3,
      title: 'Divide Right Half',
      explanation: 'We recurse on the right half [43, 3] (indices 2 to 3). Mid = (2 + 3) / 2 = 2. We split it into [43] and [3].',
      state: { array: [27, 38, 43, 3], left: 2, right: 3, mid: 2, action: 'Split [43, 3] into [43] and [3].' },
    },
    {
      id: 4,
      title: 'Merge Right Half',
      explanation: 'We merge [43] and [3]. Compare 43 and 3. Since 3 < 43, we place 3 first, then 43. The right half is now sorted: [3, 43].',
      state: { array: [27, 38, 3, 43], left: 2, right: 3, mid: 2, action: 'Merged to [3, 43].' },
    },
    {
      id: 5,
      title: 'Compare Left and Right Halves (1)',
      explanation: 'Now we merge the two sorted halves: [27, 38] and [3, 43]. We use two pointers (i for left, j for right). Compare 27 and 3. 3 is smaller, so we place 3 in the temp array.',
      state: { array: [27, 38, 3, 43], left: 0, right: 3, mid: 1, action: 'Pick 3 (from right half).' },
    },
    {
      id: 6,
      title: 'Compare Left and Right Halves (2)',
      explanation: 'Compare 27 and 43. 27 is smaller, so we place 27 in the temp array.',
      state: { array: [27, 38, 3, 43], left: 0, right: 3, mid: 1, action: 'Pick 27 (from left half).' },
    },
    {
      id: 7,
      title: 'Compare Left and Right Halves (3)',
      explanation: 'Compare 38 and 43. 38 is smaller, so we place 38 in the temp array.',
      state: { array: [27, 38, 3, 43], left: 0, right: 3, mid: 1, action: 'Pick 38 (from left half).' },
    },
    {
      id: 8,
      title: 'Attach Remaining Elements',
      explanation: 'The left half is exhausted. The only remaining element is 43 from the right half. We copy 43 to the temp array.',
      state: { array: [27, 38, 3, 43], left: 0, right: 3, mid: 1, action: 'Pick 43 (from right half).' },
    },
    {
      id: 9,
      title: 'Final Sorted Array',
      explanation: 'We copy the sorted temp array [3, 27, 38, 43] back into the original array. The array is now fully sorted.',
      state: { array: [3, 27, 38, 43], left: null, right: null, mid: null, action: 'Merged! Array sorted.', found: true },
    },
  ],

  javaCode: `public class MergeSort {
    public void sort(int[] arr) {
        if (arr == null || arr.length <= 1) return;
        int[] temp = new int[arr.length];
        mergeSort(arr, temp, 0, arr.length - 1);
    }

    private void mergeSort(int[] arr, int[] temp, int left, int right) {
        if (left >= right) return;
        
        int mid = left + (right - left) / 2;
        mergeSort(arr, temp, left, mid);
        mergeSort(arr, temp, mid + 1, right);
        merge(arr, temp, left, mid, right);
    }

    private void merge(int[] arr, int[] temp, int left, int mid, int right) {
        for (int i = left; i <= right; i++) temp[i] = arr[i];
        
        int i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) {
            if (temp[i] <= temp[j]) arr[k++] = temp[i++];
            else arr[k++] = temp[j++];
        }
        while (i <= mid) arr[k++] = temp[i++];
    }
}`,

  javaExplanation: [
    { line: 'int mid = left + (right - left) / 2;', note: 'Find the middle point to divide the array.' },
    { line: 'mergeSort(arr, temp, left, mid);', note: 'Recursively sort the left half.' },
    { line: 'if (temp[i] <= temp[j]) arr[k++] = temp[i++];', note: 'Compare elements and merge in sorted order. The `<=` ensures stability.' },
  ],

  complexity: {
    time: 'O(N log N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'The array is divided log N times. Merging takes O(N) at each level.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'Bubble or Insertion sort, which are too slow for large arrays.',
  },

  commonMistakes: [
    { title: 'Not allocating a temp array', detail: 'Merging requires a temporary array to hold the combined elements without overwriting unprocessed data.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Sort an Array', url: 'https://leetcode.com/problems/sort-an-array/' },
    { level: 'Hard', title: 'Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
    { level: 'Hard', title: 'Count of Smaller Numbers After Self', url: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/' },
  ],

  quickRevision: [
    'Divide at mid.',
    'Recursively sort left and right.',
    'Merge two sorted halves into a temp array.',
    'Copy back to original.',
  ],
};

// ============================================================
// QUICK SORT — Partitioning
// ============================================================
export const quickSort = {
  id: 'quick-sort',
  patternId: 'sorting',
  title: 'Quick Sort',
  subtitle: 'The Partitioning',
  type: 'quick-sort',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Pick a pivot element, partition the array such that elements smaller than the pivot are on the left, and larger are on the right. Recursively sort the left and right partitions.',
    why: 'It is an in-place sorting algorithm (O(1) extra space) and is extremely fast in practice (O(N log N) average).',
    when: 'When you need an in-place sort, or when finding the Kth largest/smallest element (QuickSelect).',
    properties: [
      'In-place (no extra array needed).',
      'Not stable.',
      'Worst case is O(N²) if the pivot is poorly chosen.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Sort an array in-place".',
      '"Find the Kth largest element".',
    ],
    inputs: ['Array'],
    constraints: ['O(N log N) average time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Choose Pivot',
      explanation: 'Array: [10, 80, 30, 90, 40]. We pick the last element (40) as the pivot. We also initialize a pointer `i = -1` to track the boundary of elements smaller than the pivot. WHY: The pivot acts as the dividing line. We want all elements smaller than 40 to be on its left, and larger on its right.',
      state: { array: [10, 80, 30, 90, 40], left: 0, right: 4, pivot: 40, action: 'Pivot = 40. i = -1.' },
    },
    {
      id: 1,
      title: 'Compare 10 with Pivot',
      explanation: '`j = 0` (value 10). 10 < 40. We increment `i` (i becomes 0) and swap `arr[i]` with `arr[j]` (swapping 10 with itself). Array remains [10, 80, 30, 90, 40]. WHY: We are moving smaller elements to the left partition.',
      state: { array: [10, 80, 30, 90, 40], left: 0, right: 4, pivot: 40, action: '10 < 40. Swap.' },
    },
    {
      id: 2,
      title: 'Compare 80 with Pivot',
      explanation: '`j = 1` (value 80). 80 > 40. We do nothing. 80 stays on the right side of the partition.',
      state: { array: [10, 80, 30, 90, 40], left: 0, right: 4, pivot: 40, action: '80 > 40. Ignore.' },
    },
    {
      id: 3,
      title: 'Compare 30 with Pivot',
      explanation: '`j = 2` (value 30). 30 < 40. We increment `i` (i becomes 1) and swap `arr[i]` (80) with `arr[j]` (30). Array becomes [10, 30, 80, 90, 40]. WHY: We found a smaller element (30), so we swap it into the smaller-elements partition.',
      state: { array: [10, 30, 80, 90, 40], left: 0, right: 4, pivot: 40, action: '30 < 40. Swap 80 and 30.' },
    },
    {
      id: 4,
      title: 'Compare 90 with Pivot',
      explanation: '`j = 3` (value 90). 90 > 40. We do nothing. The loop ends.',
      state: { array: [10, 30, 80, 90, 40], left: 0, right: 4, pivot: 40, action: '90 > 40. Ignore.' },
    },
    {
      id: 5,
      title: 'Place Pivot in Correct Position',
      explanation: 'We swap the pivot (40) with the element at `i + 1` (80). Array becomes [10, 30, 40, 90, 80]. The pivot 40 is now at its exact sorted index (2). WHY: The pivot separates the smaller and larger elements.',
      state: { array: [10, 30, 40, 90, 80], left: 0, right: 4, pivot: 40, action: 'Swap pivot with 80. Pivot at index 2.' },
    },
    {
      id: 6,
      title: 'Recurse Left Partition',
      explanation: 'We recursively sort the left partition [10, 30]. The pivot is 30. 10 < 30, so they remain in order. Left partition sorted.',
      state: { array: [10, 30, 40, 90, 80], left: 0, right: 1, pivot: 30, action: 'Left partition sorted.' },
    },
    {
      id: 7,
      title: 'Recurse Right Partition',
      explanation: 'We recursively sort the right partition [90, 80]. The pivot is 80. 90 > 80, so we swap them to [80, 90]. Right partition sorted.',
      state: { array: [10, 30, 40, 80, 90], left: 3, right: 4, pivot: 80, action: 'Right partition sorted.' },
    },
    {
      id: 8,
      title: 'Final Sorted Array',
      explanation: 'All partitions are sorted. The array is fully sorted: [10, 30, 40, 80, 90].',
      state: { array: [10, 30, 40, 80, 90], left: null, right: null, pivot: null, action: 'Array sorted!', found: true },
    },
  ],

  javaCode: `public class QuickSort {
    public void sort(int[] arr) {
        quickSort(arr, 0, arr.length - 1);
    }

    private void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    private int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1; // Index of smaller element
        
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        swap(arr, i + 1, high);
        return i + 1;
    }

    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  javaExplanation: [
    { line: 'int pivot = arr[high];', note: 'Choose the last element as the pivot.' },
    { line: 'if (arr[j] < pivot) { i++; swap(arr, i, j); }', note: 'If current element is smaller than pivot, swap it to the left side.' },
    { line: 'swap(arr, i + 1, high);', note: 'Place the pivot in its correct sorted position.' },
  ],

  complexity: {
    time: 'O(N log N) avg, O(N²) worst',
    space: 'O(1)',
    aux: 'O(log N)',
    explanation: 'Space is O(log N) due to the recursion stack. Worst case happens if the pivot is always the smallest/largest.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'Selection sort.',
  },

  commonMistakes: [
    { title: 'Infinite recursion', detail: 'If the partition logic is flawed, the pivot might not move, causing infinite recursion. Ensure the pivot is swapped into place.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Sort an Array', url: 'https://leetcode.com/problems/sort-an-array/' },
    { level: 'Medium', title: 'Kth Largest Element in an Array', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
  ],

  quickRevision: [
    'Pick last element as pivot.',
    'Partition: smaller to left, larger to right.',
    'Recursively sort left and right.',
  ],
};

// ============================================================
// CYCLIC SORT — In-place Range Sorting
// ============================================================
export const cyclicSort = {
  id: 'cyclic-sort',
  patternId: 'sorting',
  title: 'Cyclic Sort',
  subtitle: 'The In-Place Swap',
  type: 'cyclic-sort',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Iterate through the array. If the current number is not at its correct index (where correct index = value - 1), swap it to its correct position.',
    why: 'If an array contains numbers from 1 to N (or 0 to N), we can sort it in O(N) time without using any extra space.',
    when: 'When the problem asks for missing numbers, duplicates, or the first missing positive, and the array contains a range of numbers.',
    properties: [
      'O(N) time complexity.',
      'O(1) space complexity.',
      'Modifies the array in-place.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Numbers are in range 1 to N".',
      '"Find the missing number".',
      '"Find all duplicates".',
    ],
    inputs: ['Array of integers within a specific range'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Start at Index 0',
      explanation: 'Array: [3, 1, 5, 4, 2]. We start at `i = 0`. The value is 3. The correct index for 3 is `3 - 1 = 2`. Since `i` (0) does not equal the correct index (2), we must swap. WHY: Every number N in the range 1 to N belongs at index N-1.',
      state: { array: [3, 1, 5, 4, 2], current: 0, action: 'Value 3 belongs at index 2. Swap.' },
    },
    {
      id: 1,
      title: 'Swap 3 and 5',
      explanation: 'We swap `arr[0]` (3) with `arr[2]` (5). The array becomes [5, 1, 3, 4, 2]. 3 is now in its correct position. We do NOT increment `i` yet.',
      state: { array: [5, 1, 3, 4, 2], current: 0, action: 'Swapped. 3 is home. Check index 0 again.' },
    },
    {
      id: 2,
      title: 'Index 0 has 5',
      explanation: 'Still at `i = 0`. The value is 5. The correct index for 5 is `5 - 1 = 4`. `i` (0) != 4, so we swap `arr[0]` (5) with `arr[4]` (2).',
      state: { array: [2, 1, 3, 4, 5], current: 0, action: 'Value 5 belongs at index 4. Swap.' },
    },
    {
      id: 3,
      title: 'Index 0 has 2',
      explanation: 'Still at `i = 0`. The value is 2. The correct index for 2 is `2 - 1 = 1`. `i` (0) != 1, so we swap `arr[0]` (2) with `arr[1]` (1).',
      state: { array: [1, 2, 3, 4, 5], current: 0, action: 'Value 2 belongs at index 1. Swap.' },
    },
    {
      id: 4,
      title: 'Check Index 0 (Correct)',
      explanation: 'Still at `i = 0`. The value is 1. The correct index for 1 is 0. `i` (0) == 0, so the element is in its correct place. We increment `i` to 1.',
      state: { array: [1, 2, 3, 4, 5], current: 1, action: '1 is home. Move to index 1.' },
    },
    {
      id: 5,
      title: 'Check Index 1',
      explanation: 'At `i = 1`, value is 2. Correct index is 1. It is already in place. Increment `i` to 2.',
      state: { array: [1, 2, 3, 4, 5], current: 2, action: '2 is home. Move to index 2.' },
    },
    {
      id: 6,
      title: 'Check Index 2',
      explanation: 'At `i = 2`, value is 3. Correct index is 2. It is already in place. Increment `i` to 3.',
      state: { array: [1, 2, 3, 4, 5], current: 3, action: '3 is home. Move to index 3.' },
    },
    {
      id: 7,
      title: 'Check Index 3',
      explanation: 'At `i = 3`, value is 4. Correct index is 3. It is already in place. Increment `i` to 4.',
      state: { array: [1, 2, 3, 4, 5], current: 4, action: '4 is home. Move to index 4.' },
    },
    {
      id: 8,
      title: 'Check Index 4 (End)',
      explanation: 'At `i = 4`, value is 5. Correct index is 4. It is in place. `i` increments to 5, which is out of bounds. The array is now fully sorted.',
      state: { array: [1, 2, 3, 4, 5], current: 5, action: 'Sorted!', found: true },
    },
  ],

  javaCode: `public class CyclicSort {
    public void sort(int[] nums) {
        int i = 0;
        while (i < nums.length) {
            int correct = nums[i] - 1;
            if (nums[i] > 0 && nums[i] <= nums.length && nums[i] != nums[correct]) {
                swap(nums, i, correct);
            } else {
                i++;
            }
        }
    }

    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  javaExplanation: [
    { line: 'int correct = nums[i] - 1;', note: 'Calculate the correct index for the current value.' },
    { line: 'if (nums[i] != nums[correct])', note: 'If the value is not already at its correct index, swap it.' },
    { line: 'else { i++; }', note: 'Only move to the next index if the current one is correct or if it\'s a duplicate/invalid.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Each element is either placed in its correct position or skipped, taking O(N) total swaps.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(1)',
    note: 'Standard sorting (Merge/Quick) or using a Hash Set (O(N) space).',
  },

  commonMistakes: [
    { title: 'Infinite loop', detail: 'If you increment `i` even when you perform a swap, you might skip the new element at index `i`. You must only increment `i` when the current element is correct.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Find All Numbers Disappeared in an Array', url: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/' },
    { level: 'Medium', title: 'Find the Duplicate Number', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
    { level: 'Hard', title: 'First Missing Positive', url: 'https://leetcode.com/problems/first-missing-positive/' },
  ],

  quickRevision: [
    'While i < N.',
    'correct = nums[i] - 1.',
    'If nums[i] != nums[correct], swap.',
    'Else, i++.',
  ],
};

// ============================================================
// CUSTOM SORTING — The Comparator
// ============================================================
export const customSort = {
  id: 'custom-sort',
  patternId: 'sorting',
  title: 'Custom Sorting',
  subtitle: 'The Comparator',
  type: 'custom-sort',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Define a custom comparison rule to determine the order of elements.',
    why: 'Standard sorting uses numerical or alphabetical order. Many problems require sorting based on a specific custom rule (e.g., largest number, string lengths, or custom priorities).',
    when: 'When you need to sort elements based on complex conditions.',
    properties: [
      'Uses `Arrays.sort()` with a custom `Comparator`.',
      'Comparator returns negative if a < b, 0 if a == b, positive if a > b.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Arrange numbers to form the largest number".',
      '"Sort by custom priority".',
    ],
    inputs: ['Array of objects/strings/numbers'],
    constraints: ['O(N log N) time'],
  },

  steps: [
    {
      id: 0,
      title: 'Convert to Strings',
      explanation: 'Given numbers [3, 30, 34, 5, 9]. We want to form the largest number. First, we convert them to strings: ["3", "30", "34", "5", "9"]. WHY: We cannot simply sort by numerical value (e.g., 9 > 34, but "9" + "34" = "934" is larger than "34" + "9" = "349"). String concatenation allows us to test the combinations directly.',
      state: { array: ['3', '30', '34', '5', '9'], action: 'Converted to strings.' },
    },
    {
      id: 1,
      title: 'Comparator Logic: 3 vs 30',
      explanation: 'We compare "3" and "30". We check "330" vs "303". Since "330" > "303", "3" should come BEFORE "30". WHY: The comparator chooses the order that results in the larger concatenated string.',
      state: { array: ['3', '30', '34', '5', '9'], action: '3 before 30 ("330" > "303").' },
    },
    {
      id: 2,
      title: 'Comparator Logic: 9 vs 5',
      explanation: 'We compare "9" and "5". "95" > "59", so "9" comes before "5".',
      state: { array: ['9', '5', '34', '3', '30'], action: '9 before 5 ("95" > "59").' },
    },
    {
      id: 3,
      title: 'Comparator Logic: 34 vs 3',
      explanation: 'We compare "34" and "3". "343" > "334", so "34" comes before "3".',
      state: { array: ['9', '5', '34', '3', '30'], action: '34 before 3 ("343" > "334").' },
    },
    {
      id: 4,
      title: 'Final Sorted Array',
      explanation: 'After sorting with this custom comparator, the array becomes ["9", "5", "34", "3", "30"]. WHY: This specific order guarantees that any adjacent pair `a, b` satisfies `a + b > b + a`, which is the condition for the lexicographically largest concatenation.',
      state: { array: ['9', '5', '34', '3', '30'], action: 'Sorted array.' },
    },
    {
      id: 5,
      title: 'Concatenate Result',
      explanation: 'We concatenate the sorted strings to form the final answer: "9534330".',
      state: { array: ['9', '5', '34', '3', '30'], action: 'Result: 9534330', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class LargestNumber {
    public String largestNumber(int[] nums) {
        String[] arr = new String[nums.length];
        for (int i = 0; i < nums.length; i++) {
            arr[i] = String.valueOf(nums[i]);
        }

        // Custom comparator
        Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b));

        // Edge case: if the largest number is 0
        if (arr[0].equals("0")) return "0";

        StringBuilder sb = new StringBuilder();
        for (String s : arr) sb.append(s);
        
        return sb.toString();
    }
}`,

  javaExplanation: [
    { line: 'String[] arr = new String[nums.length];', note: 'Convert integers to strings so we can concatenate them.' },
    { line: '(b + a).compareTo(a + b)', note: 'The custom rule: if "ba" is larger than "ab", then b should come before a.' },
    { line: 'if (arr[0].equals("0")) return "0";', note: 'Handle the case where the array only contains zeros.' },
  ],

  complexity: {
    time: 'O(N log N * L)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'Sorting takes O(N log N) comparisons. Each comparison compares strings of length L.',
  },

  bruteForce: {
    time: 'O(N!)',
    space: 'O(N)',
    note: 'Try all permutations of the array to find the largest concatenation.',
  },

  commonMistakes: [
    { title: 'Using Integer subtraction for comparator', detail: 'If comparing strings, `a - b` does not work. Use `(a + b).compareTo(b + a)`.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Largest Number', url: 'https://leetcode.com/problems/largest-number/' },
    { level: 'Medium', title: 'Custom Sort String', url: 'https://leetcode.com/problems/custom-sort-string/' },
  ],

  quickRevision: [
    'Convert to strings.',
    'Sort with custom comparator.',
    'Concatenate result.',
  ],
};

// ============================================================
// COUNTING SORT — O(N+K) Integer Sort
// ============================================================
export const countingSort = {
  id: 'counting-sort',
  patternId: 'sorting',
  title: 'Counting Sort',
  subtitle: 'O(N+K) Sort for Bounded Integers',
  type: 'counting-sort',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Count the frequency of each distinct integer value, then reconstruct the sorted array by scanning the frequency (count) array.',
    why: 'When values are bounded non-negative integers in the range [0, K], we can sort in O(N + K) time — no comparisons needed.',
    when: 'Sorting integers within a known, reasonably small range (e.g., grades 0-100, characters a-z, ages 0-120).',
    properties: [
      'Non-comparison-based sort.',
      'Stable when using the prefix-sum + backward-pass variant.',
      'Only works for bounded, non-negative integers.',
      'O(N + K) time and O(K) extra space.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Sort array of integers in range 0 to K".',
      '"Values are bounded (e.g., 0-9, 0-255)".',
      '"Sort characters in a string".',
    ],
    inputs: ['Array of bounded non-negative integers'],
    constraints: ['O(N + K) time', 'O(K) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Input Array',
      explanation: 'Array: [4, 2, 2, 8, 3, 3, 1]. The range is [1, 8], so K = 8. We create a count array of size K+1 = 9, initialized to all zeros. WHY: We need one counter cell for every possible value in the input range.',
      state: { array: [4,2,2,8,3,3,1], count: [0,0,0,0,0,0,0,0,0], output: [], action: 'Count array of size 9 initialized.' },
    },
    {
      id: 1,
      title: 'Build Count Array',
      explanation: 'Scan the input and increment count[value] for each element. After scanning: count = [0,1,2,2,1,0,0,0,1] (indices 0-8). count[1]=1, count[2]=2, count[3]=2, count[4]=1, count[8]=1. WHY: count[v] now holds the number of times value v appears in the input.',
      state: { array: [4,2,2,8,3,3,1], count: [0,1,2,2,1,0,0,0,1], output: [], action: 'Counted frequencies.' },
    },
    {
      id: 2,
      title: 'Accumulate (Prefix Sum)',
      explanation: 'Convert count into a prefix-sum array: count[i] += count[i-1]. Result: [0,1,3,5,6,6,6,6,7]. Now count[v] holds the number of elements that are ≤ v. WHY: This tells us the last valid position (1-indexed) for each value in the final sorted output.',
      state: { array: [4,2,2,8,3,3,1], count: [0,1,3,5,6,6,6,6,7], output: [], action: 'Prefix sums computed.' },
    },
    {
      id: 3,
      title: 'Place Elements Backward (Stable)',
      explanation: 'Scan the input right-to-left. For each element v: its sorted index = count[v]-1 (0-based). Place it there, then decrement count[v]. Processing [1]: count[1]=1 → place at index 0, decrement. Processing [3]: count[3]=5 → index 4. Processing [3]: count[3]=4 → index 3. Processing [8]: count[8]=7 → index 6. Processing [2]: count[2]=3 → index 2. Processing [2]: count[2]=2 → index 1. Processing [4]: count[4]=6 → index 5. WHY: Scanning backward preserves the relative order of equal elements (stability).',
      state: { array: [4,2,2,8,3,3,1], count: [0,0,1,3,5,6,6,6,6], output: [1,2,2,3,3,4,8], action: 'Elements placed. Output: [1,2,2,3,3,4,8].' },
    },
    {
      id: 4,
      title: 'Final Sorted Array',
      explanation: 'The output array [1, 2, 2, 3, 3, 4, 8] is the sorted result. Copy it back to the original array.',
      state: { array: [1,2,2,3,3,4,8], count: [0,0,1,3,5,6,6,6,6], output: [1,2,2,3,3,4,8], action: 'Sorted: [1, 2, 2, 3, 3, 4, 8].', found: true },
    },
  ],

  pseudocode: `K ← max value in array
count[0..K] ← all zeros
FOR each val in array: count[val]++
FOR i FROM 1 TO K: count[i] += count[i-1]   // prefix sum
output[0..N-1] ← empty
FOR i FROM N-1 DOWN TO 0:
  output[count[array[i]] - 1] ← array[i]
  count[array[i]]--
COPY output back to array`,

  implementations: {
    python: `def counting_sort(nums: list[int]) -> list[int]:
    if not nums:
        return nums
    max_val = max(nums)
    count = [0] * (max_val + 1)
    for v in nums:
        count[v] += 1
    # Prefix sum
    for i in range(1, len(count)):
        count[i] += count[i - 1]
    output = [0] * len(nums)
    # Stable: traverse right to left
    for v in reversed(nums):
        output[count[v] - 1] = v
        count[v] -= 1
    return output`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<int> countingSort(vector<int>& nums) {
    if (nums.empty()) return {};
    int maxVal = *max_element(nums.begin(), nums.end());
    vector<int> count(maxVal + 1, 0);
    for (int v : nums) count[v]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];
    vector<int> output(nums.size());
    for (int i = (int)nums.size() - 1; i >= 0; i--) {
        output[--count[nums[i]]] = nums[i];
    }
    return output;
}`,
    java: `import java.util.Arrays;

public class CountingSort {
    public int[] sort(int[] nums) {
        if (nums.length == 0) return nums;
        int max = Arrays.stream(nums).max().getAsInt();
        int[] count = new int[max + 1];
        for (int v : nums) count[v]++;
        for (int i = 1; i <= max; i++) count[i] += count[i - 1];
        int[] output = new int[nums.length];
        for (int i = nums.length - 1; i >= 0; i--) {
            output[--count[nums[i]]] = nums[i];
        }
        return output;
    }
}`,
  },

  javaCode: `import java.util.Arrays;

public class CountingSort {
    public int[] sort(int[] nums) {
        if (nums.length == 0) return nums;
        int max = Arrays.stream(nums).max().getAsInt();
        int[] count = new int[max + 1];

        // Step 1: count frequencies
        for (int v : nums) count[v]++;

        // Step 2: prefix sum → count[v] = number of elements <= v
        for (int i = 1; i <= max; i++) count[i] += count[i - 1];

        // Step 3: place elements backward (stable)
        int[] output = new int[nums.length];
        for (int i = nums.length - 1; i >= 0; i--) {
            output[--count[nums[i]]] = nums[i];
        }
        return output;
    }
}`,

  javaExplanation: [
    { line: 'int[] count = new int[max + 1];', note: 'Allocate K+1 cells for values 0..K.' },
    { line: 'for (int v : nums) count[v]++;', note: 'Frequency pass: count[v] = how many times v appears.' },
    { line: 'for (int i = 1; i <= max; i++) count[i] += count[i - 1];', note: 'Prefix-sum pass: count[v] becomes the last 1-based position of v in the sorted output.' },
    { line: 'for (int i = nums.length - 1; i >= 0; i--)', note: 'Traverse right-to-left so that equal elements keep their original relative order (stable sort).' },
    { line: 'output[--count[nums[i]]] = nums[i];', note: 'Decrement first to get the 0-based index, then place the element.' },
  ],

  complexity: {
    time: 'O(N + K)',
    space: 'O(K)',
    aux: 'O(N + K)',
    explanation: 'Three linear passes: frequency (O(N)), prefix sum (O(K)), placement (O(N)). Total O(N + K).',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(log N)',
    note: 'General comparison sort (Merge/Quick Sort).',
  },

  commonMistakes: [
    { title: 'Using Counting Sort for large K', detail: 'If K is very large (e.g., sorting 32-bit integers), the count array itself is O(K) ≈ 4 GB. Use Radix Sort instead.' },
    { title: 'Not doing a backward pass', detail: 'Scanning forward in the placement step makes the sort unstable. This matters when Counting Sort is used as a subroutine in Radix Sort.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Sort Colors (Dutch National Flag)', url: 'https://leetcode.com/problems/sort-colors/' },
    { level: 'Easy', title: 'Relative Sort Array', url: 'https://leetcode.com/problems/relative-sort-array/' },
    { level: 'Medium', title: 'Maximum Gap', url: 'https://leetcode.com/problems/maximum-gap/' },
  ],

  quickRevision: [
    'Count frequencies.',
    'Prefix sum → position of each value.',
    'Traverse right-to-left for stability.',
    'O(N + K) time, O(K) space.',
  ],
};

// ============================================================
// RADIX SORT — O(d*(N+K)) Integer Sort
// ============================================================
export const radixSort = {
  id: 'radix-sort',
  patternId: 'sorting',
  title: 'Radix Sort',
  subtitle: 'Sort by Digits, Least Significant First',
  type: 'radix-sort',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort integers digit-by-digit, starting from the least significant digit (LSD), using a stable counting sort on each digit pass.',
    why: 'By sorting one digit position at a time and relying on stability, the previous passes remain intact. After d passes (d = number of digits), the array is fully sorted.',
    when: 'Sorting large arrays of non-negative integers whose values are bounded (e.g., 32-bit integers can be sorted in 4 passes of base-256 counting sort).',
    properties: [
      'Non-comparison-based: no element comparisons.',
      'Requires a stable subroutine (Counting Sort).',
      'd passes, each O(N + 10) for base-10.',
      'Total: O(d * (N + K)) where K = base (10 for decimal).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Sort large integers in linear time".',
      '"Values fit in a fixed number of digits".',
      '"Maximum Gap" (a classic Radix Sort use-case).',
    ],
    inputs: ['Array of non-negative integers'],
    constraints: ['O(d * (N + K)) time', 'O(N + K) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Input and Overview',
      explanation: 'Array: [170, 45, 75, 90, 802, 24, 2, 66]. The largest element is 802, which has 3 digits. We will perform 3 counting sort passes (ones place, tens place, hundreds place). WHY: Sorting by least-significant digit first, with a stable sort, ensures higher passes never break the ordering established by lower passes.',
      state: { array: [170,45,75,90,802,24,2,66], pass: 0, digit: 'none', action: 'max=802, need 3 passes.' },
    },
    {
      id: 1,
      title: 'Pass 1 — Sort by Ones Digit',
      explanation: 'Extract the ones digit of each element: [0,5,5,0,2,4,2,6]. Run stable Counting Sort on this digit. Result: [170, 90, 802, 2, 24, 45, 75, 66]. WHY: Elements with the same ones digit keep their relative order because Counting Sort is stable.',
      state: { array: [170,90,802,2,24,45,75,66], pass: 1, digit: 'ones', action: 'After ones pass: [170,90,802,2,24,45,75,66].' },
    },
    {
      id: 2,
      title: 'Pass 2 — Sort by Tens Digit',
      explanation: 'Extract the tens digit: [7,9,0,0,2,4,7,6]. Run stable Counting Sort. Result: [802, 2, 24, 45, 66, 170, 75, 90]. WHY: Elements with tens digit 0 (802, 2) keep the order established in Pass 1; this is why stability is essential.',
      state: { array: [802,2,24,45,66,170,75,90], pass: 2, digit: 'tens', action: 'After tens pass: [802,2,24,45,66,170,75,90].' },
    },
    {
      id: 3,
      title: 'Pass 3 — Sort by Hundreds Digit',
      explanation: 'Extract the hundreds digit: [8,0,0,0,0,1,0,0]. Run stable Counting Sort. Result: [2, 24, 45, 66, 75, 90, 170, 802]. WHY: After sorting on the most significant digit, elements with hundreds digit 0 (2, 24, 45, 66, 75, 90) keep the order from Pass 2.',
      state: { array: [2,24,45,66,75,90,170,802], pass: 3, digit: 'hundreds', action: 'After hundreds pass: [2,24,45,66,75,90,170,802].', found: true },
    },
  ],

  pseudocode: `d ← number of digits in max(array)
exp ← 1  // 1 for ones, 10 for tens, 100 for hundreds ...
FOR pass FROM 1 TO d:
  COUNTING_SORT_BY_DIGIT(array, exp)
  exp ← exp * 10

COUNTING_SORT_BY_DIGIT(array, exp):
  digit_of(x) ← (x / exp) mod 10
  count[0..9] ← zeros
  FOR each x in array: count[digit_of(x)]++
  PREFIX_SUM(count)
  output[0..N-1] ← empty
  FOR i FROM N-1 DOWN TO 0:        // backward for stability
    d ← digit_of(array[i])
    output[--count[d]] ← array[i]
  COPY output → array`,

  implementations: {
    python: `def radix_sort(nums: list[int]) -> list[int]:
    if not nums:
        return nums
    max_val = max(nums)
    exp = 1
    while max_val // exp > 0:
        nums = _counting_sort_by_digit(nums, exp)
        exp *= 10
    return nums

def _counting_sort_by_digit(nums: list[int], exp: int) -> list[int]:
    n = len(nums)
    output = [0] * n
    count = [0] * 10
    for v in nums:
        count[(v // exp) % 10] += 1
    for i in range(1, 10):
        count[i] += count[i - 1]
    for i in range(n - 1, -1, -1):       # backward for stability
        d = (nums[i] // exp) % 10
        output[--count[d]] = nums[i]      # type: ignore
        count[d] -= 1
    return output`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

void countingSortByDigit(vector<int>& nums, int exp) {
    int n = nums.size();
    vector<int> output(n), count(10, 0);
    for (int v : nums) count[(v / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--)        // backward for stability
        output[--count[(nums[i] / exp) % 10]] = nums[i];
    nums = output;
}

void radixSort(vector<int>& nums) {
    if (nums.empty()) return;
    int maxVal = *max_element(nums.begin(), nums.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10)
        countingSortByDigit(nums, exp);
}`,
    java: `import java.util.Arrays;

public class RadixSort {
    public void sort(int[] nums) {
        if (nums.length == 0) return;
        int max = Arrays.stream(nums).max().getAsInt();
        for (int exp = 1; max / exp > 0; exp *= 10)
            countingSortByDigit(nums, exp);
    }

    private void countingSortByDigit(int[] nums, int exp) {
        int n = nums.length;
        int[] output = new int[n];
        int[] count = new int[10];

        for (int v : nums) count[(v / exp) % 10]++;
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];
        for (int i = n - 1; i >= 0; i--) {           // backward for stability
            int d = (nums[i] / exp) % 10;
            output[--count[d]] = nums[i];
        }
        System.arraycopy(output, 0, nums, 0, n);
    }
}`,
  },

  javaCode: `import java.util.Arrays;

public class RadixSort {
    public void sort(int[] nums) {
        if (nums.length == 0) return;
        int max = Arrays.stream(nums).max().getAsInt();
        for (int exp = 1; max / exp > 0; exp *= 10)
            countingSortByDigit(nums, exp);
    }

    private void countingSortByDigit(int[] nums, int exp) {
        int n = nums.length;
        int[] output = new int[n];
        int[] count = new int[10];   // digits 0-9

        // Count digit frequencies
        for (int v : nums) count[(v / exp) % 10]++;

        // Prefix sum → last position of each digit
        for (int i = 1; i < 10; i++) count[i] += count[i - 1];

        // Stable placement: backward pass
        for (int i = n - 1; i >= 0; i--) {
            int d = (nums[i] / exp) % 10;
            output[--count[d]] = nums[i];
        }
        System.arraycopy(output, 0, nums, 0, n);
    }
}`,

  javaExplanation: [
    { line: 'for (int exp = 1; max / exp > 0; exp *= 10)', note: 'Iterate through digit positions (ones, tens, hundreds…). The loop ends when exp exceeds the maximum value.' },
    { line: 'count[(v / exp) % 10]++', note: 'Extract the current digit: divide by exp to shift to ones place, then mod 10 to isolate the digit.' },
    { line: 'for (int i = n - 1; i >= 0; i--)', note: 'Backward pass is critical for stability — equal-digit elements preserve the order established by the previous pass.' },
    { line: 'output[--count[d]] = nums[i];', note: 'Place element at the correct sorted position and decrement the counter.' },
    { line: 'System.arraycopy(output, 0, nums, 0, n);', note: 'Copy sorted output back into the original array in-place.' },
  ],

  complexity: {
    time: 'O(d * (N + K))',
    space: 'O(N + K)',
    aux: 'O(N + K)',
    explanation: 'd digit passes, each running Counting Sort in O(N + K). For 32-bit integers in base 256, d = 4 and K = 256, giving roughly O(4N) ≈ O(N).',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(log N)',
    note: 'General comparison sort (Merge/Quick Sort).',
  },

  commonMistakes: [
    { title: 'Using an unstable subroutine', detail: 'Radix Sort is only correct if the per-digit sort is stable. An unstable sort on digit d would destroy the ordering from digit d-1.' },
    { title: 'Starting from the most significant digit (MSD) without a recursive split', detail: 'LSD Radix Sort (least significant first) is simpler and naturally iterative. MSD Radix Sort requires recursive partitioning per bucket.' },
    { title: 'Applying Radix Sort to negative numbers naively', detail: 'Extracting digits from negatives with % gives wrong results. Separate negatives, sort their absolute values, reverse, then merge with the sorted non-negatives.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Maximum Gap', url: 'https://leetcode.com/problems/maximum-gap/' },
    { level: 'Medium', title: 'Sort an Array', url: 'https://leetcode.com/problems/sort-an-array/' },
  ],

  quickRevision: [
    'Sort digit-by-digit, least significant first.',
    'Each pass = stable Counting Sort on that digit.',
    'd passes total (d = digits in max element).',
    'O(d*(N+K)) time, O(N+K) space.',
  ],
};

attachImplementations(mergeSort, {
  pseudocode: `MERGE_SORT(array):
  IF length <= 1: RETURN
  split at midpoint; sort both halves
  merge both sorted halves, choosing the left value on ties`,
  python: `def merge_sort(nums: list[int]) -> list[int]:
  if len(nums) <= 1:
    return nums
  mid = len(nums) // 2
  left = merge_sort(nums[:mid])
  right = merge_sort(nums[mid:])
  result, i, j = [], 0, 0
  while i < len(left) and j < len(right):
    if left[i] <= right[j]:
      result.append(left[i]); i += 1
    else:
      result.append(right[j]); j += 1
  return result + left[i:] + right[j:]`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void mergeSort(vector<int>& values, vector<int>& temp, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(values, temp, left, mid);
    mergeSort(values, temp, mid + 1, right);
    int i = left, j = mid + 1, out = left;
    while (i <= mid && j <= right) temp[out++] = values[i] <= values[j] ? values[i++] : values[j++];
    while (i <= mid) temp[out++] = values[i++];
    while (j <= right) temp[out++] = values[j++];
    for (int k = left; k <= right; k++) values[k] = temp[k];
  }
public:
  vector<int> sortArray(vector<int>& nums) {
    if (!nums.empty()) { vector<int> temp(nums.size()); mergeSort(nums, temp, 0, nums.size() - 1); }
    return nums;
  }
};`,
});

attachImplementations(quickSort, {
  pseudocode: `QUICKSORT(low, high):
  IF low >= high: RETURN
  pivotIndex ← PARTITION around final element
  QUICKSORT(low, pivotIndex - 1)
  QUICKSORT(pivotIndex + 1, high)`,
  python: `def quick_sort(nums: list[int]) -> None:
  def partition(low, high):
    pivot = nums[high]
    boundary = low - 1
    for index in range(low, high):
      if nums[index] < pivot:
        boundary += 1
        nums[boundary], nums[index] = nums[index], nums[boundary]
    boundary += 1
    nums[boundary], nums[high] = nums[high], nums[boundary]
    return boundary

  def sort(low, high):
    if low >= high:
      return
    pivot_index = partition(low, high)
    sort(low, pivot_index - 1)
    sort(pivot_index + 1, high)

  sort(0, len(nums) - 1)`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
  int partition(vector<int>& values, int low, int high) {
    int pivot = values[high], boundary = low - 1;
    for (int i = low; i < high; i++) if (values[i] < pivot) swap(values[++boundary], values[i]);
    swap(values[boundary + 1], values[high]);
    return boundary + 1;
  }
  void sortRange(vector<int>& values, int low, int high) {
    if (low >= high) return;
    int pivot = partition(values, low, high);
    sortRange(values, low, pivot - 1);
    sortRange(values, pivot + 1, high);
  }
public:
  vector<int> sortArray(vector<int>& nums) { sortRange(nums, 0, nums.size() - 1); return nums; }
};`,
});

attachImplementations(cyclicSort, {
  pseudocode: `i ← 0
WHILE i < N:
  correct ← nums[i] - 1
  IF nums[i] is in 1..N AND nums[i] != nums[correct]: swap into correct position
  ELSE: i ← i + 1`,
  python: `def cyclic_sort(nums: list[int]) -> None:
  index = 0
  while index < len(nums):
    correct = nums[index] - 1
    if 0 <= correct < len(nums) and nums[index] != nums[correct]:
      nums[index], nums[correct] = nums[correct], nums[index]
    else:
      index += 1`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

void cyclicSort(vector<int>& nums) {
  int index = 0;
  while (index < nums.size()) {
    int correct = nums[index] - 1;
    if (correct >= 0 && correct < nums.size() && nums[index] != nums[correct])
      swap(nums[index], nums[correct]);
    else
      index++;
  }
}`,
});

attachImplementations(customSort, {
  pseudocode: `convert numbers to strings
SORT strings by descending comparison of (a+b) and (b+a)
IF first string is "0": RETURN "0"
RETURN concatenation of sorted strings`,
  python: `from functools import cmp_to_key

class Solution:
  def largestNumber(self, nums: list[int]) -> str:
    values = list(map(str, nums))
    values.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else 1 if a + b < b + a else 0))
    result = ''.join(values)
    return '0' if result and result[0] == '0' else result`,
  cpp: `#include <vector>
#include <string>
#include <algorithm>
using namespace std;

class Solution {
public:
  string largestNumber(vector<int>& nums) {
    vector<string> values;
    for (int value : nums) values.push_back(to_string(value));
    sort(values.begin(), values.end(), [](const string& a, const string& b) { return a + b > b + a; });
    if (!values.empty() && values[0] == "0") return "0";
    string result;
    for (const string& value : values) result += value;
    return result;
  }
};`,
});

export const sortingSubPatterns = [mergeSort, quickSort, cyclicSort, customSort, countingSort, radixSort];

export const sortingOverview = {
  id: 'sorting',
  title: 'Sorting',
  subtitle: 'Organize data efficiently',
  introduction: 'Sorting is the process of arranging data in a specific order. While standard library sorts are powerful, understanding the underlying algorithms (Merge, Quick) and specialized techniques (Cyclic) is crucial for optimizing time and space complexity in interviews.',
  coreConcept: {
    what: 'Rearranging elements based on a defined comparison rule.',
    why: 'Sorted data enables faster searching (Binary Search), simplifies deduplication, and is often a prerequisite for other algorithms (Two Pointers).',
    when: 'Whenever data needs to be ordered, or when you can exploit the properties of sorted data.',
  },
  whenToUse: [
    'The problem requires ordered output.',
    'You need to perform O(log N) searches.',
    'You can use Two Pointers or Greedy techniques after sorting.',
  ],
  recognitionClues: [
    '"Sort the array".',
    '"Find the Kth element".',
    '"Arrange to form the largest number".',
  ],
  importantProperties: [
    'Merge Sort: Stable, O(N log N) guaranteed, O(N) space.',
    'Quick Sort: In-place, O(N log N) average, O(1) space.',
    'Cyclic Sort: O(N) time for continuous ranges.',
  ],
  comparison: [
    { aspect: 'Merge Sort', when: 'Stable sort, Linked List', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Quick Sort', when: 'In-place, fastest avg', time: 'O(N log N)', space: 'O(1)' },
    { aspect: 'Cyclic Sort', when: 'Range 1 to N', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Custom Sort', when: 'Custom rules', time: 'O(N log N)', space: 'O(N)' },
  ],
  commonMistakes: [
    { title: 'Forgetting Stability', detail: 'If relative order matters, you must use a stable sort like Merge Sort or TimSort (Java\'s default).' },
    { title: 'Using Cyclic Sort outside Range', detail: 'Cyclic sort only works if elements are in the range 0 to N or 1 to N.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Sort an Array', url: 'https://leetcode.com/problems/sort-an-array/' },
    { level: 'Medium', title: 'Kth Largest Element in an Array', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
    { level: 'Medium', title: 'Find All Numbers Disappeared in an Array', url: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/' },
    { level: 'Medium', title: 'Largest Number', url: 'https://leetcode.com/problems/largest-number/' },
  ],
};