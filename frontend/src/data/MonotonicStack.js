// ============================================================
// MONOTONIC STACK — SUBPATTERNS
// ============================================================

export const monotonicStackSubPatterns = [
  // 1. NEXT GREATER ELEMENT
  {
    id: 'ms-next-greater',
    patternId: 'monotonic-stack',
    title: 'Next Greater Element',
    subtitle: 'The Waiting Line',
    name: 'Next Greater Element (NGE)',
    type: 'next-greater-element',
    difficulty: 'Medium',
    description: 'For each i, find the first j > i with nums[j] > nums[i]; return value, index, or distance.',
    coreConcept: {
      what: 'Use a decreasing stack of indices to wait for the first greater element to the right.',
      why: 'Brute-force right-scans are O(n²). A decreasing stack resolves each index exactly once when a larger value arrives.',
      when: 'Nearest greater element on the right; span/distance variants; histogram and contribution subpatterns build on this.',
      properties: [
        'Stack stores indices, values decreasing bottom → top.',
        'Each index pushed once and popped at most once → O(n).',
        'Equal handling decided by strict `>` vs non-strict `>=` in the while condition.',
      ],
    },
    patternRecognition: {
      clues: ['"Next greater element"', '"Nearest larger number to the right"', '"Monotonic relationship to the right"'],
      inputs: ['Array of numbers, duplicates possible'],
      constraints: ['O(n) time preferred; O(n) space'],
    },
    inputSignals: ['Linear array; answer depends on elements strictly to the right.', 'Duplicates present — decide strict vs non-strict.', 'Output length equals input length.'],
    outputSignals: ['Per-index next greater value, index, or distance; -1/0/null for missing.'],
    constraintSignals: ['n up to 10⁵; O(n²) scan is too slow.', 'Stack must store indices when distance/position is needed.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Linear array; answer depends on elements strictly to the right.' },
      { order: 2, label: 'Output shape', text: 'Same-length array of next greater values (or indices/distances) with -1 for none.' },
      { order: 3, label: 'Brute force', text: 'For each i scan j > i until nums[j] > nums[i]; O(n²) worst case.' },
      { order: 4, label: 'Bottleneck', text: 'Same suffix re-scanned repeatedly; a larger element dominates all earlier smaller ones.' },
      { order: 5, label: 'Key insight', text: 'Maintain a decreasing stack of indices; when current > top, current is the next greater for the popped index.' },
      { order: 6, label: 'State', text: 'Stack of indices (values decreasing bottom→top), result array initialised to -1.' },
      { order: 7, label: 'Dry run', text: 'nums=[2,1,2,4,3] → push 0; push 1; i=2 pops 1 (ans[1]=2), push 2; i=3 pops 2 (ans[2]=4), pops 0 (ans[0]=4), push 3; i=4 push 4; remaining -1 → [4,2,4,-1,-1].' },
      { order: 8, label: 'Template', text: 'while (stack.length && nums[i] > nums[stack[stack.length-1]]) result[stack.pop()] = nums[i]; stack.push(i);' },
      { order: 9, label: 'Variants', text: 'Strict vs non-strict; return index; return distance; circular array (2n pass).' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty, single, all equal, strictly decreasing/increasing. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Use stack[stack.length-1] for peek; initialise with Array(n).fill(-1); avoid shift().' },
    ],
    steps: [
      { id: 0, title: 'Start the waiting line', explanation: 'i=0 val=2. Push index 0. Stack [0]. Every element waits for a greater element to its right.', state: { array: [2,1,2,4,3], currentIdx: 0, stack: [0], result: [null,null,null,null,null], action: 'Push 0.' } },
      { id: 1, title: 'Smaller arrives', explanation: 'i=1 val=1 < top value 2. Cannot resolve index 0. Push 1. Stack [0,1]. Stack stays strictly decreasing.', state: { array: [2,1,2,4,3], currentIdx: 1, stack: [0,1], result: [null,null,null,null,null], action: '1 < 2. Push 1.' } },
      { id: 2, title: 'Resolver arrives — part 1', explanation: 'i=2 val=2 > top value 1. Pop index 1, set result[1]=2.', state: { array: [2,1,2,4,3], currentIdx: 2, stack: [0], result: [null,2,null,null,null], action: 'Pop 1 → ans[1]=2.' } },
      { id: 3, title: 'Resolver arrives — part 2', explanation: 'Still i=2 val=2. Top value 2 is equal — not strictly greater — stop popping. Push 2. Stack [0,2].', state: { array: [2,1,2,4,3], currentIdx: 2, stack: [0,2], result: [null,2,null,null,null], action: '2 == 2. Push 2.' } },
      { id: 4, title: 'Big resolver arrives', explanation: 'i=3 val=4 > top value 2. Pop 2 → result[2]=4. Stack [0].', state: { array: [2,1,2,4,3], currentIdx: 3, stack: [0], result: [null,2,4,null,null], action: 'Pop 2 → ans[2]=4.' } },
      { id: 5, title: 'Keep popping', explanation: 'Still i=3 val=4 > top value 2. Pop 0 → result[0]=4. Stack [].', state: { array: [2,1,2,4,3], currentIdx: 3, stack: [], result: [4,2,4,null,null], action: 'Pop 0 → ans[0]=4.' } },
      { id: 6, title: 'Push the resolver', explanation: 'Stack empty. Push index 3. Stack [3].', state: { array: [2,1,2,4,3], currentIdx: 3, stack: [3], result: [4,2,4,null,null], action: 'Push 3.' } },
      { id: 7, title: 'Smaller arrives again', explanation: 'i=4 val=3 < top value 4. Push 4. Stack [3,4].', state: { array: [2,1,2,4,3], currentIdx: 4, stack: [3,4], result: [4,2,4,null,null], action: 'Push 4.' } },
      { id: 8, title: 'End — finalise', explanation: 'Remaining indices [3,4] keep -1. Result [4,2,4,-1,-1].', state: { array: [2,1,2,4,3], currentIdx: 4, stack: [3,4], result: [4,2,4,-1,-1], action: 'End.', found: true } },
    ],
    template: `function nextGreater(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class NextGreaterElement {
    public int[] nextGreaterElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < nums.length; i++) {
            while (!stack.isEmpty() && nums[i] > nums[stack.peek()]) {
                result[stack.pop()] = nums[i];
            }
            stack.push(i);
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'Arrays.fill(result, -1);', note: 'Default -1 for unresolved indices.' },
      { line: 'while (!stack.isEmpty() && nums[i] > nums[stack.peek()])', note: 'Current element resolves every smaller pending index.' },
      { line: 'stack.push(i);', note: 'Push current index to wait for its own next greater.' },
    ],
    implementations: {
      javascript: `function nextGreater(nums) {
  const result = new Array(nums.length).fill(-1);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] nextGreaterElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < nums.length; i++) {
            while (!stack.isEmpty() && nums[i] > nums[stack.peek()]) result[stack.pop()] = nums[i];
            stack.push(i);
        }
        return result;
    }
}`,
      python: `class Solution:
    def nextGreater(self, nums: list[int]) -> list[int]:
        result = [-1] * len(nums)
        stack = []
        for i, v in enumerate(nums):
            while stack and v > nums[stack[-1]]:
                result[stack.pop()] = v
            stack.append(i)
        return result`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> nextGreater(vector<int>& nums) {
        vector<int> result(nums.size(), -1);
        stack<int> st;
        for (int i = 0; i < (int)nums.size(); i++) {
            while (!st.empty() && nums[i] > nums[st.top()]) {
                result[st.top()] = nums[i]; st.pop();
            }
            st.push(i);
        }
        return result;
    }
};`,
      pseudocode: `result ← array of -1; stack ← empty
FOR i in 0..N-1:
  WHILE stack not empty AND nums[i] > nums[stack.top]:
    result[pop(stack)] ← nums[i]
  push i
RETURN result`,
    },
    variants: [
      { id: 'ms-nge-strict', name: 'Strictly greater', text: 'Pop when current > top.' },
      { id: 'ms-nge-equal', name: 'Greater or equal', text: 'Pop when current >= top.' },
      { id: 'ms-nge-index', name: 'Return index', text: 'Store i in result instead of nums[i].' },
      { id: 'ms-nge-distance', name: 'Return distance', text: 'Store i - popped in result.' },
    ],
    edgeCases: ['Empty → [].', 'Single → [-1].', 'All equal → all -1 when strict.', 'Strictly decreasing → all -1.', 'Strictly increasing → last index unresolved.'],
    jsCaveats: ['Peek with stack[stack.length - 1]; avoid shift() (O(n)).', 'Use Array(n).fill(-1) — do not rely on sparse arrays.', 'Compare numbers directly; avoid string coercion.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Each index pushed once and popped at most once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Scan right per index.' },
    commonMistakes: [
      { title: 'Using <= instead of <', detail: 'Strict vs non-strict changes whether equal values resolve each other.' },
      { title: 'Storing values instead of indices', detail: 'Distance and position variants need indices.' },
    ],
    interviewQuestions: [
      { level: 'Medium', title: 'Next Greater Element I', url: 'https://leetcode.com/problems/next-greater-element-i/' },
      { level: 'Medium', title: 'Next Greater Element II', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
    ],
    quickRevision: ['Stack stores indices.', 'Pop while current > top.', 'Push current.', 'Leftovers stay -1.'],
  },

  // 2. NEXT SMALLER ELEMENT
  {
    id: 'ms-next-smaller',
    patternId: 'monotonic-stack',
    title: 'Next Smaller Element',
    subtitle: 'The First Drop',
    name: 'Next Smaller Element (NSE)',
    type: 'next-smaller-element',
    difficulty: 'Medium',
    description: 'For each i, find the first j > i with nums[j] < nums[i]; return value, index, or distance.',
    coreConcept: {
      what: 'Use an increasing stack of indices to wait for the first smaller element to the right.',
      why: 'Mirror of NGE with the comparison reversed. A smaller element dominates larger ones for all future positions.',
      when: 'Nearest smaller element on the right; building blocks for contribution and stock-buy variants.',
      properties: ['Stack values increasing bottom → top.', 'Pop when current < top.', 'Strict vs non-strict controlled by `<` vs `<=`.'],
    },
    patternRecognition: {
      clues: ['"Next smaller element"', '"Nearest smaller to the right"', '"First element smaller"'],
      inputs: ['Array of numbers'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Relationship to the right is "smaller".', 'Output length equals input length.'],
    outputSignals: ['Next smaller value, index, or distance per position, -1 for none.'],
    constraintSignals: ['O(n²) scan too slow at n ≥ 10⁴.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Linear array; answer depends on smaller elements to the right.' },
      { order: 2, label: 'Output shape', text: 'Same-length array of next smaller values or -1.' },
      { order: 3, label: 'Brute force', text: 'Per-index right scan until smaller found → O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Smaller element shadows larger ones; repeated scans.' },
      { order: 5, label: 'Key insight', text: 'Increasing stack of indices; when current < top, current is the next smaller for the popped index.' },
      { order: 6, label: 'State', text: 'Stack of indices (values increasing bottom→top), result filled with -1.' },
      { order: 7, label: 'Dry run', text: 'nums=[4,2,1,3]: push 0; i=1 pop 0 (ans[0]=2), push 1; i=2 pop 1 (ans[1]=1), push 2; i=3 push 3 → [2,1,-1,-1].' },
      { order: 8, label: 'Template', text: 'while (stack.length && nums[i] < nums[stack[stack.length-1]]) result[stack.pop()] = nums[i]; stack.push(i);' },
      { order: 9, label: 'Variants', text: 'Strict vs non-strict; index; distance; circular.' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty, single, all equal, monotone. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Same array template; ensure comparison direction is `<` not `>`.' },
    ],
    steps: [
      { id: 0, title: 'Start', explanation: 'nums=[4,2,1,3]. Push 0 (val 4). Stack [0].', state: { array: [4,2,1,3], currentIdx: 0, stack: [0], result: [null,null,null,null], action: 'Push 0.' } },
      { id: 1, title: 'Resolve index 0', explanation: 'i=1 val=2 < 4. Pop 0, set result[0]=2. Push 1.', state: { array: [4,2,1,3], currentIdx: 1, stack: [1], result: [2,null,null,null], action: '2 < 4. Pop 0.' } },
      { id: 2, title: 'Resolve index 1', explanation: 'i=2 val=1 < 2. Pop 1, set result[1]=1. Push 2.', state: { array: [4,2,1,3], currentIdx: 2, stack: [2], result: [2,1,null,null], action: '1 < 2. Pop 1.' } },
      { id: 3, title: 'Push last', explanation: 'i=3 val=3 > top 1. Push 3. Stack [2,3].', state: { array: [4,2,1,3], currentIdx: 3, stack: [2,3], result: [2,1,null,null], action: 'Push 3.' } },
      { id: 4, title: 'End — finalise', explanation: 'Remaining indices stay -1. Result [2,1,-1,-1].', state: { array: [4,2,1,3], currentIdx: 3, stack: [2,3], result: [2,1,-1,-1], action: 'End.', found: true } },
    ],
    template: `function nextSmaller(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[i] < nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class NextSmallerElement {
    public int[] nextSmallerElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < nums.length; i++) {
            while (!stack.isEmpty() && nums[i] < nums[stack.peek()]) {
                result[stack.pop()] = nums[i];
            }
            stack.push(i);
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'while (!stack.isEmpty() && nums[i] < nums[stack.peek()])', note: 'Reversed comparison from NGE — current is smaller.' },
      { line: 'result[stack.pop()] = nums[i];', note: 'Current value is the next smaller for the popped index.' },
    ],
    implementations: {
      javascript: `function nextSmaller(nums) {
  const result = new Array(nums.length).fill(-1);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] < nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] nextSmallerElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < nums.length; i++) {
            while (!stack.isEmpty() && nums[i] < nums[stack.peek()]) result[stack.pop()] = nums[i];
            stack.push(i);
        }
        return result;
    }
}`,
      python: `class Solution:
    def nextSmaller(self, nums: list[int]) -> list[int]:
        result = [-1] * len(nums)
        stack = []
        for i, v in enumerate(nums):
            while stack and v < nums[stack[-1]]:
                result[stack.pop()] = v
            stack.append(i)
        return result`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> nextSmaller(vector<int>& nums) {
        vector<int> result(nums.size(), -1);
        stack<int> st;
        for (int i = 0; i < (int)nums.size(); i++) {
            while (!st.empty() && nums[i] < nums[st.top()]) {
                result[st.top()] = nums[i]; st.pop();
            }
            st.push(i);
        }
        return result;
    }
};`,
      pseudocode: `result ← array of -1; stack ← empty
FOR i in 0..N-1:
  WHILE stack not empty AND nums[i] < nums[stack.top]:
    result[pop(stack)] ← nums[i]
  push i
RETURN result`,
    },
    variants: [
      { id: 'ms-nse-strict', name: 'Strictly smaller', text: 'Pop when current < top.' },
      { id: 'ms-nse-equal', name: 'Smaller or equal', text: 'Pop when current <= top.' },
      { id: 'ms-nse-index', name: 'Return index', text: 'Store i instead of value.' },
    ],
    edgeCases: ['Empty → [].', 'All equal → all -1 when strict.', 'Strictly increasing → all -1.', 'Strictly decreasing → every position resolves.'],
    jsCaveats: ['Do not confuse with Previous Smaller — that scans right-to-left.', 'Use the same `stack[stack.length-1]` peek.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Amortised O(1) per element.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Right-scan per element.' },
    commonMistakes: [{ title: 'Wrong comparison direction', detail: 'NSE pops on `<`; NGE pops on `>`. Equal handling still configurable.' }],
    interviewQuestions: [
      { level: 'Medium', title: 'Next Greater Element I', url: 'https://leetcode.com/problems/next-greater-element-i/' },
      { level: 'Medium', title: 'Final Prices With a Special Discount in a Shop', url: 'https://leetcode.com/problems/final-prices-with-a-special-discount-in-a-shop/' },
    ],
    quickRevision: ['Increasing stack.', 'Pop on current < top.', 'Push current.', 'Leftovers -1.'],
  },

  // 3. PREVIOUS GREATER ELEMENT
  {
    id: 'ms-previous-greater',
    patternId: 'monotonic-stack',
    title: 'Previous Greater Element',
    subtitle: 'The Last Taller Wall',
    name: 'Previous Greater Element (PGE)',
    type: 'previous-greater-element',
    difficulty: 'Medium',
    description: 'For each i, find the nearest j < i with nums[j] > nums[i]; return -1 when absent.',
    coreConcept: {
      what: 'Traverse right-to-left with a decreasing stack; the top after popping is the previous greater.',
      why: 'Backward scanning is O(n²); a decreasing stack lets each index be pushed and popped once.',
      when: 'Nearest greater element to the left; building blocks for boundary/contribution problems.',
      properties: ['Right-to-left traversal.', 'Decreasing stack values bottom → top.', 'Pop while nums[i] >= top for strict greater.'],
    },
    patternRecognition: {
      clues: ['"Previous greater element"', '"Nearest greater to the left"', '"First element to the left that is greater"'],
      inputs: ['Array of numbers'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Relationship to the left is "greater".', 'Output length equals input length.'],
    outputSignals: ['Previous greater value (or index/distance) per position, -1 for none.'],
    constraintSignals: ['O(n²) backward scan too slow.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Array; we look backward from each index.' },
      { order: 2, label: 'Output shape', text: 'Same-length array of previous greater values or -1.' },
      { order: 3, label: 'Brute force', text: 'For each i, scan j = i-1 down to 0 until nums[j] > nums[i]; O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'A greater element closer to i shadows all earlier smaller elements.' },
      { order: 5, label: 'Key insight', text: 'Traverse right-to-left with a decreasing stack; after popping smaller-or-equal elements, the stack top is the previous greater for index i.' },
      { order: 6, label: 'State', text: 'Stack of indices (values decreasing bottom→top), result filled with -1.' },
      { order: 7, label: 'Dry run', text: 'nums=[2,1,2,4,3] right-to-left: i=4 push 4; i=3: 3<4 → PGE=4, push 3; i=2: 2<3 pop, 2<4 → PGE=4, push 2; i=1: 1<2 → PGE=2, push 1; i=0: 2>=1 pop, 2>=2 pop, stack empty → -1. Result: [-1, 2, 4, 4, 4] (strict).' },
      { order: 8, label: 'Template', text: 'for i = n-1..0: while (stack.length && nums[i] >= nums[top]) pop; result[i] = top ? nums[top] : -1; push i.' },
      { order: 9, label: 'Variants', text: 'Strict vs non-strict; return index; return distance.' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty, single, duplicates. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Use `i >= 0` in the loop to avoid underflow; strictness decided by `>=` vs `>`.' },
    ],
    steps: [
      { id: 0, title: 'Start right-to-left', explanation: 'nums=[2,1,2,4,3]. i=4 val=3. Stack empty → PGE[4]=-1. Push 4.', state: { array: [2,1,2,4,3], currentIdx: 4, stack: [4], result: [null,null,null,null,-1], action: 'Push 4.' } },
      { id: 1, title: 'i=3 val=4', explanation: 'Top value 3 <= 4 → pop 4. Stack empty → PGE[3]=-1. Push 3.', state: { array: [2,1,2,4,3], currentIdx: 3, stack: [3], result: [null,null,null,-1,-1], action: 'Pop 4. Push 3.' } },
      { id: 2, title: 'i=2 val=2', explanation: 'Top value 4 > 2 → stop popping. PGE[2]=4. Push 2.', state: { array: [2,1,2,4,3], currentIdx: 2, stack: [3,2], result: [null,null,4,-1,-1], action: 'PGE[2]=4. Push 2.' } },
      { id: 3, title: 'i=1 val=1', explanation: 'Top value 2 > 1 → stop. PGE[1]=2. Push 1.', state: { array: [2,1,2,4,3], currentIdx: 1, stack: [3,2,1], result: [null,2,4,-1,-1], action: 'PGE[1]=2. Push 1.' } },
      { id: 4, title: 'i=0 val=2', explanation: 'Pop 1 (1 <= 2), pop 2 (2 >= 2 strict). Pop 4 (4 > 2 → stop). PGE[0]=4. Push 0.', state: { array: [2,1,2,4,3], currentIdx: 0, stack: [3,0], result: [4,2,4,-1,-1], action: 'PGE[0]=4. End.', found: true } },
    ],
    template: `function previousGreater(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && nums[i] >= nums[stack[stack.length - 1]]) stack.pop();
    result[i] = stack.length ? nums[stack[stack.length - 1]] : -1;
    stack.push(i);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class PreviousGreaterElement {
    public int[] previousGreaterElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = nums.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && nums[i] >= nums[stack.peek()]) stack.pop();
            result[i] = stack.isEmpty() ? -1 : nums[stack.peek()];
            stack.push(i);
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'for (int i = nums.length - 1; i >= 0; i--)', note: 'Right-to-left traversal exposes left neighbors as stack top.' },
      { line: 'while (!stack.isEmpty() && nums[i] >= nums[stack.peek()]) stack.pop();', note: 'Discard dominated indices; remaining top is the previous greater.' },
      { line: 'result[i] = stack.isEmpty() ? -1 : nums[stack.peek()];', note: 'Record the top value or -1.' },
    ],
    implementations: {
      javascript: `function previousGreater(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && nums[i] >= nums[stack[stack.length - 1]]) stack.pop();
    result[i] = stack.length ? nums[stack[stack.length - 1]] : -1;
    stack.push(i);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] previousGreaterElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = nums.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && nums[i] >= nums[stack.peek()]) stack.pop();
            result[i] = stack.isEmpty() ? -1 : nums[stack.peek()];
            stack.push(i);
        }
        return result;
    }
}`,
      python: `class Solution:
    def previousGreater(self, nums: list[int]) -> list[int]:
        result = [-1] * len(nums)
        stack = []
        for i in range(len(nums) - 1, -1, -1):
            while stack and nums[i] >= nums[stack[-1]]:
                stack.pop()
            result[i] = nums[stack[-1]] if stack else -1
            stack.append(i)
        return result`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> previousGreater(vector<int>& nums) {
        vector<int> result(nums.size(), -1);
        stack<int> st;
        for (int i = (int)nums.size() - 1; i >= 0; i--) {
            while (!st.empty() && nums[i] >= nums[st.top()]) st.pop();
            result[i] = st.empty() ? -1 : nums[st.top()];
            st.push(i);
        }
        return result;
    }
};`,
      pseudocode: `result ← array of -1; stack ← empty
FOR i from N-1 DOWN TO 0:
  WHILE stack not empty AND nums[i] >= nums[stack.top]:
    pop(stack)
  result[i] ← stack empty ? -1 : nums[stack.top]
  push(stack, i)
RETURN result`,
    },
    variants: [
      { id: 'ms-pge-strict', name: 'Strictly greater', text: 'Pop while nums[i] >= top.' },
      { id: 'ms-pge-equal', name: 'Greater or equal', text: 'Pop while nums[i] > top.' },
    ],
    edgeCases: ['First element always -1.', 'Duplicates: strict vs non-strict changes resolution.', 'Strictly increasing → all -1.', 'Strictly decreasing → all previous elements.'],
    jsCaveats: ['Use `i >= 0`, not `i > 0`.', 'Do not confuse with NGE — PGE scans right-to-left and checks before pushing.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Each index pushed and popped once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Backward scan per index.' },
    commonMistakes: [{ title: 'Wrong loop direction', detail: 'PGE scans right-to-left; left-to-right produces NGE.' }],
    interviewQuestions: [
      { level: 'Medium', title: '132 Pattern', url: 'https://leetcode.com/problems/132-pattern/' },
      { level: 'Hard', title: 'Maximum Width Ramp', url: 'https://leetcode.com/problems/maximum-width-ramp/' },
    ],
    quickRevision: ['Right-to-left.', 'Decreasing stack.', 'Pop <= current.', 'Top is previous greater.'],
  },

  // 4. PREVIOUS SMALLER ELEMENT (comma fixed)
  {
    id: 'ms-previous-smaller',
    patternId: 'monotonic-stack',
    title: 'Previous Smaller Element',
    subtitle: 'The Last Shorter Step',
    name: 'Previous Smaller Element (PSE)',
    type: 'previous-smaller-element',
    difficulty: 'Medium',
    description: 'For each i, find the nearest j < i with nums[j] < nums[i]; return -1 when absent.',
    coreConcept: {
      what: 'Traverse right-to-left with an increasing stack; the top after popping is the previous smaller.',
      why: 'Mirror of PGE with the comparison reversed. A smaller element dominates larger ones to its right.',
      when: 'Nearest smaller to the left; building block for contribution sums and 132-pattern style problems.',
      properties: ['Right-to-left traversal.', 'Increasing stack values bottom → top.', 'Pop while nums[i] <= top for strict smaller.'],
    },
    patternRecognition: {
      clues: ['"Previous smaller element"', '"Nearest smaller to the left"', '"First element to the left that is smaller"'],
      inputs: ['Array of numbers'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Relationship to the left is "smaller".', 'Output length equals input length.'],
    outputSignals: ['Previous smaller value (or index/distance) per position, -1 for none.'],
    constraintSignals: ['O(n²) backward scan too slow.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Array; we look backward for smaller elements.' },
      { order: 2, label: 'Output shape', text: 'Same-length array of previous smaller values or -1.' },
      { order: 3, label: 'Brute force', text: 'Backward scan per index → O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Smaller element dominates larger elements to its right for PSE queries.' },
      { order: 5, label: 'Key insight', text: 'Right-to-left with increasing stack; pop while current <= top; the remaining top is the previous smaller.' },
      { order: 6, label: 'State', text: 'Stack of indices (values increasing bottom→top), result filled with -1.' },
      { order: 7, label: 'Dry run', text: 'nums=[3,1,2,4] right-to-left: i=3 push 3; i=2 pop 3 (4>2), empty → -1, push 2; i=1 pop 2 (2>=1), empty → -1, push 1; i=0 top 1 < 3 → PSE[0]=1, push 0. Result [1,-1,-1,-1].' },
      { order: 8, label: 'Template', text: 'for i = n-1..0: while (stack.length && nums[i] <= nums[top]) pop; result[i] = top ? nums[top] : -1; push i.' },
      { order: 9, label: 'Variants', text: 'Strict vs non-strict; index; distance.' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty, single, duplicates. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Right-to-left finds previous because stack exposes elements to the right; use `<=` pop for strict smaller.' },
    ],
    steps: [
      { id: 0, title: 'Start right-to-left', explanation: 'nums=[3,1,2,4]. i=3 val=4. Stack empty → PSE[3]=-1. Push 3.', state: { array: [3,1,2,4], currentIdx: 3, stack: [3], result: [null,null,null,-1], action: 'Push 3.' } },
      { id: 1, title: 'i=2 val=2', explanation: 'Top value 4 >= 2 → pop 3. Stack empty → PSE[2]=-1. Push 2.', state: { array: [3,1,2,4], currentIdx: 2, stack: [2], result: [null,null,-1,-1], action: 'Pop 3. Push 2.' } },
      { id: 2, title: 'i=1 val=1', explanation: 'Top value 2 >= 1 → pop 2. Stack empty → PSE[1]=-1. Push 1.', state: { array: [3,1,2,4], currentIdx: 1, stack: [1], result: [null,-1,-1,-1], action: 'Pop 2. Push 1.' } },
      { id: 3, title: 'i=0 val=3', explanation: 'Top value 1 < 3 → stop. PSE[0]=1. Push 0. Result: [1,-1,-1,-1].', state: { array: [3,1,2,4], currentIdx: 0, stack: [1,0], result: [1,-1,-1,-1], action: 'PSE[0]=1. End.', found: true } },
    ],
    template: `function previousSmaller(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && nums[i] <= nums[stack[stack.length - 1]]) stack.pop();
    result[i] = stack.length ? nums[stack[stack.length - 1]] : -1;
    stack.push(i);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class PreviousSmallerElement {
    public int[] previousSmallerElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = nums.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && nums[i] <= nums[stack.peek()]) stack.pop();
            result[i] = stack.isEmpty() ? -1 : nums[stack.peek()];
            stack.push(i);
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'for (int i = nums.length - 1; i >= 0; i--)', note: 'Right-to-left makes elements to the right visible as stack top.' },
      { line: 'while (!stack.isEmpty() && nums[i] <= nums[stack.peek()]) stack.pop();', note: 'Discard elements that are >= current; remaining top is previous smaller.' },
    ],
    implementations: {
      javascript: `function previousSmaller(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && nums[i] <= nums[stack[stack.length - 1]]) stack.pop();
    result[i] = stack.length ? nums[stack[stack.length - 1]] : -1;
    stack.push(i);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] previousSmallerElement(int[] nums) {
        int[] result = new int[nums.length];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = nums.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && nums[i] <= nums[stack.peek()]) stack.pop();
            result[i] = stack.isEmpty() ? -1 : nums[stack.peek()];
            stack.push(i);
        }
        return result;
    }
}`,
      python: `class Solution:
    def previousSmaller(self, nums: list[int]) -> list[int]:
        result = [-1] * len(nums)
        stack = []
        for i in range(len(nums) - 1, -1, -1):
            while stack and nums[i] <= nums[stack[-1]]:
                stack.pop()
            result[i] = nums[stack[-1]] if stack else -1
            stack.append(i)
        return result`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> previousSmaller(vector<int>& nums) {
        vector<int> result(nums.size(), -1);
        stack<int> st;
        for (int i = (int)nums.size() - 1; i >= 0; i--) {
            while (!st.empty() && nums[i] <= nums[st.top()]) st.pop();
            result[i] = st.empty() ? -1 : nums[st.top()];
            st.push(i);
        }
        return result;
    }
};`,
      pseudocode: `result ← array of -1; stack ← empty
FOR i from N-1 DOWN TO 0:
  WHILE stack not empty AND nums[i] <= nums[stack.top]:
    pop(stack)
  result[i] ← stack empty ? -1 : nums[stack.top]
  push(stack, i)
RETURN result`,
    },
    variants: [
      { id: 'ms-pse-strict', name: 'Strictly smaller', text: 'Pop while nums[i] <= top.' },
      { id: 'ms-pse-equal', name: 'Smaller or equal', text: 'Pop while nums[i] < top.' },
    ],
    edgeCases: ['First element -1.', 'Strictly increasing → every element has a previous smaller.', 'Strictly decreasing → all -1.'],
    jsCaveats: ['Same right-to-left loop; use `<=` for strict.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Amortised O(1).' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Backward scan per index.' },
    commonMistakes: [{ title: 'Wrong stack ordering', detail: 'PSE uses an increasing stack; decreasing produces previous greater.' }],
    interviewQuestions: [
      { level: 'Medium', title: 'Sum of Subarray Minimums', url: 'https://leetcode.com/problems/sum-of-subarray-minimums/' },
      { level: 'Medium', title: 'Online Stock Span', url: 'https://leetcode.com/problems/online-stock-span/' },
    ],
    quickRevision: ['Right-to-left.', 'Increasing stack.', 'Pop <= current.', 'Top is previous smaller.'],
  },

  // 5. CIRCULAR NEXT GREATER / SMALLER
  {
    id: 'ms-circular',
    patternId: 'monotonic-stack',
    title: 'Circular Next Greater Element',
    subtitle: 'The 2×N Wrap-Around',
    name: 'Circular Next Greater / Smaller',
    type: 'circular-next-greater',
    difficulty: 'Medium',
    description: 'Next greater (or smaller) in a circular array; wrap around to the beginning after the end.',
    coreConcept: {
      what: 'Double the traversal length using index modulo; push only on the first pass to avoid duplicates.',
      why: 'A circular array lets the second half resolve the first half’s unresolved elements, so we run 2n iterations.',
      when: 'Circular dependency, wrap-around lookups, next greater element II.',
      properties: ['Loop 2n times; index access via i % n.', 'Stack holds original indices 0…n-1.', 'Push only when i < n.', 'Unresolved elements stay -1.'],
    },
    patternRecognition: {
      clues: ['"Circular array"', '"Wrap around"', '"Next Greater Element II"'],
      inputs: ['Circular array of integers'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Problem states elements after the end wrap back to the start.', 'Last element may be resolved by an earlier element.'],
    outputSignals: ['Same-length array with circular next greater/smaller values or -1.'],
    constraintSignals: ['Do not literally double the array unless memory allows; 2n loop suffices.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Circular array; every index has an infinite right side that wraps.' },
      { order: 2, label: 'Output shape', text: 'Same-length array of circular next greater values or -1.' },
      { order: 3, label: 'Brute force', text: 'For each element, scan up to n clockwise positions → O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Naive scans repeat elements already evaluated.' },
      { order: 5, label: 'Key insight', text: 'Run 2n iterations with i % n; the extra n iterations resolve wrap-around cases.' },
      { order: 6, label: 'State', text: 'Stack of original indices; push only when i < n; result initialised to -1.' },
      { order: 7, label: 'Dry run', text: 'nums=[1,2,1], n=3: i=0 push 0; i=1 pop 0 (ans[0]=2), push 1; i=2 push 2; i=3 (val 1) no pop; i=4 (val 2) pop 2 (ans[2]=2), top 1 has equal 2 → stop. Result [2,-1,2].' },
      { order: 8, label: 'Template', text: 'for (let i = 0; i < 2*n; i++) { const v = nums[i%n]; while (stack.length && v > nums[top]) result[pop]=v; if (i<n) push i; }' },
      { order: 9, label: 'Variants', text: 'Circular next smaller (reverse comparison); circular previous greater/smaller (traverse 2n in reverse).' },
      { order: 10, label: 'Edge cases & complexity', text: 'All equal → all -1. Strictly increasing → many wrap-around resolutions. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Do not push during the second pass (i >= n). Use `i % n` consistently for reads.' },
    ],
    steps: [
      { id: 0, title: 'Init', explanation: 'nums=[1,2,1], n=3. result=[-1,-1,-1]. Loop i=0..5, access nums[i%3].', state: { array: [1,2,1], currentIdx: 0, stack: [], result: [-1,-1,-1], action: 'Init.' } },
      { id: 1, title: 'i=0', explanation: 'nums[0%3]=1. Push 0. Stack [0].', state: { array: [1,2,1], currentIdx: 0, stack: [0], result: [-1,-1,-1], action: 'Push 0.' } },
      { id: 2, title: 'i=1', explanation: 'nums[1%3]=2 > nums[0]=1. Pop 0, result[0]=2. Push 1. Stack [1].', state: { array: [1,2,1], currentIdx: 1, stack: [1], result: [2,-1,-1], action: 'Pop 0. Push 1.' } },
      { id: 3, title: 'i=2', explanation: 'nums[2%3]=1 < nums[1]=2. Push 2 (i < n). Stack [1,2].', state: { array: [1,2,1], currentIdx: 2, stack: [1,2], result: [2,-1,-1], action: 'Push 2.' } },
      { id: 4, title: 'i=3 (second pass)', explanation: 'nums[3%3]=1 == nums[2]=1 → no pop. i >= n → no push. Stack [1,2].', state: { array: [1,2,1], currentIdx: 3, stack: [1,2], result: [2,-1,-1], action: 'No push.' } },
      { id: 5, title: 'i=4', explanation: 'nums[4%3]=2 > nums[2]=1 → pop 2, result[2]=2. Top 1 equal 2 → stop. No push.', state: { array: [1,2,1], currentIdx: 4, stack: [1], result: [2,-1,2], action: 'Pop 2 → ans[2]=2.' } },
      { id: 6, title: 'i=5', explanation: 'nums[5%3]=1 < nums[1]=2 → no pop. No push. End. Result [2,-1,2].', state: { array: [1,2,1], currentIdx: 5, stack: [1], result: [2,-1,2], action: 'End.', found: true } },
    ],
    template: `function nextGreaterCircular(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < 2 * n; i++) {
    const v = nums[i % n];
    while (stack.length && v > nums[stack[stack.length - 1]]) result[stack.pop()] = v;
    if (i < n) stack.push(i);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class NextGreaterCircular {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            while (!stack.isEmpty() && nums[i % n] > nums[stack.peek()]) result[stack.pop()] = nums[i % n];
            if (i < n) stack.push(i);
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'for (int i = 0; i < 2 * n; i++)', note: 'Double loop length to simulate wrap-around.' },
      { line: 'nums[i % n]', note: 'Modulo maps second half onto original indices.' },
      { line: 'if (i < n) stack.push(i);', note: 'Only first pass pushes; second pass only resolves.' },
    ],
    implementations: {
      javascript: `function nextGreaterCircular(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < 2 * n; i++) {
    const v = nums[i % n];
    while (stack.length && v > nums[stack[stack.length - 1]]) result[stack.pop()] = v;
    if (i < n) stack.push(i);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            while (!stack.isEmpty() && nums[i % n] > nums[stack.peek()]) result[stack.pop()] = nums[i % n];
            if (i < n) stack.push(i);
        }
        return result;
    }
}`,
      python: `class Solution:
    def nextGreaterElements(self, nums: list[int]) -> list[int]:
        n = len(nums)
        result = [-1] * n
        stack = []
        for i in range(2 * n):
            v = nums[i % n]
            while stack and v > nums[stack[-1]]:
                result[stack.pop()] = v
            if i < n:
                stack.append(i)
        return result`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> nextGreaterElements(vector<int>& nums) {
        int n = nums.size();
        vector<int> result(n, -1);
        stack<int> st;
        for (int i = 0; i < 2 * n; i++) {
            while (!st.empty() && nums[i % n] > nums[st.top()]) {
                result[st.top()] = nums[i % n]; st.pop();
            }
            if (i < n) st.push(i);
        }
        return result;
    }
};`,
      pseudocode: `result ← array of -1 length N; stack ← empty
FOR i in 0..2N-1:
  WHILE stack not empty AND nums[i%N] > nums[stack.top]:
    result[pop(stack)] ← nums[i%N]
  IF i < N: push(stack, i)
RETURN result`,
    },
    variants: [
      { id: 'ms-circular-nge', name: 'Circular next greater', text: 'Pop when current > top.' },
      { id: 'ms-circular-nse', name: 'Circular next smaller', text: 'Pop when current < top.' },
      { id: 'ms-circular-pge', name: 'Circular previous greater', text: 'Traverse 2n in reverse; pop on >=.' },
    ],
    edgeCases: ['Single → [-1].', 'All equal → all -1.', 'Strictly increasing → many wrap-around resolutions.'],
    jsCaveats: ['Never push during the second pass (i >= n).', 'Always read via nums[i % n].'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: '2n iterations, each index pushed once and popped at most once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Clockwise scan up to n positions.' },
    commonMistakes: [
      { title: 'Pushing during second pass', detail: 'Duplicate indices cause out-of-range results; guard with `if (i < n)`.' },
      { title: 'Using i instead of i % n', detail: 'Second pass overflows the array; always modulo.' },
    ],
    interviewQuestions: [
      { level: 'Medium', title: 'Next Greater Element II', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
      { level: 'Medium', title: 'Next Greater Element I', url: 'https://leetcode.com/problems/next-greater-element-i/' },
    ],
    quickRevision: ['2n loop.', 'Modulo for reads.', 'Push only first n.', 'Leftovers -1.'],
  },

  // 6. DAILY TEMPERATURES (restored 9 steps)
  {
    id: 'ms-daily-temperatures',
    patternId: 'monotonic-stack',
    title: 'Daily Temperatures',
    subtitle: 'The Countdown',
    name: 'Distance to Next Greater (Daily Temperatures)',
    type: 'daily-temperatures',
    difficulty: 'Medium',
    description: 'For each day, find how many days until a warmer temperature; 0 if none.',
    coreConcept: {
      what: 'Same monotonic stack as NGE, but store the index difference instead of the value.',
      why: 'Once you know the next greater index, distance = i - poppedIndex. O(n) with the same template.',
      when: 'Temporal distance to a boundary; next greater element with position output.',
      properties: ['Stack stores indices.', 'Result stores distance (i - popped).', 'Unresolved days stay 0.'],
    },
    patternRecognition: {
      clues: ['"How many days until a warmer temperature"', '"Distance to next greater"'],
      inputs: ['Array of daily integers'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Output is distance/count, not the value itself.', 'The boundary condition is a greater future value.'],
    outputSignals: ['Same-length array of non-negative distances; 0 when no boundary exists.'],
    constraintSignals: ['O(n²) per-day scans too slow.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Array of temperatures; each position looks right for a warmer day.' },
      { order: 2, label: 'Output shape', text: 'Same-length array of distances; 0 for unresolved.' },
      { order: 3, label: 'Brute force', text: 'Per-day forward scan until warmer → O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Repeated forward scans; each warmer day resolves many previous days at once.' },
      { order: 5, label: 'Key insight', text: 'Same NGE stack; when warmer day arrives, distance = i - poppedIndex.' },
      { order: 6, label: 'State', text: 'Stack of indices; result stores distances; initialised to 0.' },
      { order: 7, label: 'Dry run', text: 'temps=[73,74,75,71,69,72]: i=1 pops 0 → ans[0]=1; i=2 pops 1 → ans[1]=1; i=5 pops 4 → ans[4]=1, pops 3 → ans[3]=2. Result [1,1,0,2,1,0].' },
      { order: 8, label: 'Template', text: 'while (stack.length && temps[i] > temps[top]) { const p = stack.pop(); result[p] = i - p; } stack.push(i);' },
      { order: 9, label: 'Variants', text: 'Distance to next smaller (reverse comparison); previous distance (right-to-left).' },
      { order: 10, label: 'Edge cases & complexity', text: 'No warmer → 0. Single → 0. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Do not return the temperature; return `i - poppedIndex`.' },
    ],
    steps: [
      { id: 0, title: 'Day 0', explanation: 'temps=[73,74,75,71,69,72]. Push 0. Stack [0].', state: { array: [73,74,75,71,69,72], currentIdx: 0, stack: [0], result: [0,0,0,0,0,0], action: 'Push 0.' } },
      { id: 1, title: 'Warmer resolves Day 0', explanation: 'i=1 val=74 > 73 → pop 0, result[0]=1-0=1. Push 1.', state: { array: [73,74,75,71,69,72], currentIdx: 1, stack: [1], result: [1,0,0,0,0,0], action: 'Pop 0 → ans[0]=1.' } },
      { id: 2, title: 'Day 2', explanation: 'i=2 val=75 > 74 → pop 1, result[1]=2-1=1. Push 2.', state: { array: [73,74,75,71,69,72], currentIdx: 2, stack: [2], result: [1,1,0,0,0,0], action: 'Pop 1 → ans[1]=1.' } },
      { id: 3, title: 'Colder days', explanation: 'i=3 val=71 < 75 → push 3. Stack [2,3].', state: { array: [73,74,75,71,69,72], currentIdx: 3, stack: [2,3], result: [1,1,0,0,0,0], action: 'Push 3.' } },
      { id: 4, title: 'Even colder', explanation: 'i=4 val=69 < 71 → push 4. Stack [2,3,4]. Values 75,71,69 strictly decreasing.', state: { array: [73,74,75,71,69,72], currentIdx: 4, stack: [2,3,4], result: [1,1,0,0,0,0], action: 'Push 4.' } },
      { id: 5, title: 'Resolving Day 4', explanation: 'i=5 val=72 > 69 → pop 4, ans[4]=5-4=1. Stack [2,3].', state: { array: [73,74,75,71,69,72], currentIdx: 5, stack: [2,3], result: [1,1,0,0,1,0], action: 'Pop 4 → ans[4]=1.' } },
      { id: 6, title: 'Resolving Day 3', explanation: 'Still i=5 val=72 > 71 → pop 3, ans[3]=5-3=2. Stack [2].', state: { array: [73,74,75,71,69,72], currentIdx: 5, stack: [2], result: [1,1,0,2,1,0], action: 'Pop 3 → ans[3]=2.' } },
      { id: 7, title: 'Stop and push', explanation: '72 < 75 (top index 2) → stop. Push 5. Stack [2,5].', state: { array: [73,74,75,71,69,72], currentIdx: 5, stack: [2,5], result: [1,1,0,2,1,0], action: '72 < 75. Push 5.' } },
      { id: 8, title: 'End — finalise', explanation: 'Indices 2 and 5 never found warmer days → stay 0. Result [1,1,0,2,1,0].', state: { array: [73,74,75,71,69,72], currentIdx: 5, stack: [2,5], result: [1,1,0,2,1,0], action: 'End.', found: true } },
    ],
    template: `function dailyTemperatures(temps) {
  const n = temps.length;
  const result = new Array(n).fill(0);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const p = stack.pop();
      result[p] = i - p;
    }
    stack.push(i);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class DailyTemperatures {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] result = new int[temperatures.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < temperatures.length; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prev = stack.pop();
                result[prev] = i - prev;
            }
            stack.push(i);
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'int prev = stack.pop();', note: 'Index of the colder day.' },
      { line: 'result[prev] = i - prev;', note: 'Distance in days; not the temperature value.' },
    ],
    implementations: {
      javascript: `function dailyTemperatures(temps) {
  const result = new Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const p = stack.pop();
      result[p] = i - p;
    }
    stack.push(i);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] result = new int[temperatures.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < temperatures.length; i++) {
            while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
                int prev = stack.pop();
                result[prev] = i - prev;
            }
            stack.push(i);
        }
        return result;
    }
}`,
      python: `class Solution:
    def dailyTemperatures(self, temps: list[int]) -> list[int]:
        result = [0] * len(temps)
        stack = []
        for i, t in enumerate(temps):
            while stack and t > temps[stack[-1]]:
                p = stack.pop()
                result[p] = i - p
            stack.append(i)
        return result`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temps) {
        vector<int> result(temps.size(), 0);
        stack<int> st;
        for (int i = 0; i < (int)temps.size(); i++) {
            while (!st.empty() && temps[i] > temps[st.top()]) {
                int p = st.top(); st.pop();
                result[p] = i - p;
            }
            st.push(i);
        }
        return result;
    }
};`,
      pseudocode: `result ← array of 0; stack ← empty indices
FOR i in 0..N-1:
  WHILE stack not empty AND temps[i] > temps[stack.top]:
    p ← pop(stack)
    result[p] ← i - p
  push(stack, i)
RETURN result`,
    },
    variants: [
      { id: 'ms-dt-strict', name: 'Strictly greater', text: 'Pop when current > top.' },
      { id: 'ms-dt-equal', name: 'Greater or equal', text: 'Pop when current >= top.' },
      { id: 'ms-dt-previous', name: 'Previous distance', text: 'Traverse right-to-left for distance to previous greater.' },
    ],
    edgeCases: ['No warmer day → 0.', 'Single day → [0].', 'All equal → all 0.'],
    jsCaveats: ['Return `i - poppedIndex`, not `temps[i]`.', 'Initialise with Array(n).fill(0), not with nulls.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Each index pushed once and popped at most once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Forward scan per day.' },
    commonMistakes: [{ title: 'Returning the temperature', detail: 'Compute `i - prev`, not `temps[i]`.' }],
    interviewQuestions: [
      { level: 'Medium', title: 'Daily Temperatures', url: 'https://leetcode.com/problems/daily-temperatures/' },
      { level: 'Medium', title: 'Next Greater Element I', url: 'https://leetcode.com/problems/next-greater-element-i/' },
    ],
    quickRevision: ['Stack of indices.', 'Pop on warmer day.', 'Distance = i - popped.', '0 if unresolved.'],
  },

  // 7. ONLINE STOCK SPAN (normalized: array + index stack + result spans)
  {
    id: 'ms-stock-span',
    patternId: 'monotonic-stack',
    title: 'Online Stock Span',
    subtitle: 'The Accumulating Span',
    name: 'Online Stock Span',
    type: 'stock-span',
    difficulty: 'Medium',
    description: 'For each price arriving one at a time, return the count of consecutive previous days with price <= today.',
    coreConcept: {
      what: 'Stack of indices with cached span in result; pop and absorb spans of days whose price <= today.',
      why: 'Each popped day’s span merges into today’s span. Storing indices + result spans makes each day O(1) amortised.',
      when: 'Online/streaming span queries; any "how many consecutive days" problem.',
      properties: ['Stack monotonically decreasing by price.', 'Start span = 1 each day.', 'Pop while array[top] <= current price.', 'Store accumulated span in result[i].'],
    },
    patternRecognition: {
      clues: ['"Online stock span"', '"Consecutive days price was <= today"', '"Span" queries arriving one at a time'],
      inputs: ['Stream of integers (prices)'],
      constraints: ['O(1) amortised per query; O(n) total space'],
    },
    inputSignals: ['Online: queries arrive one at a time, no random access.', 'Output is a count (span).'],
    outputSignals: ['Integer span per call; total O(n) across all calls.'],
    constraintSignals: ['Brute force O(n) per query → O(n²) total too slow.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'A stream of prices arriving one per call.' },
      { order: 2, label: 'Output shape', text: 'An integer span per query.' },
      { order: 3, label: 'Brute force', text: 'Store all prices; scan backward until a strictly greater price → O(n) per query.' },
      { order: 4, label: 'Bottleneck', text: 'Each popped day would be re-scanned on every future query unless its count is cached.' },
      { order: 5, label: 'Key insight', text: 'Cache the span in result[i]; when today’s price is >= a cached price, absorb its span and skip its days.' },
      { order: 6, label: 'State', text: 'Stack of indices with decreasing prices; result array stores accumulated spans.' },
      { order: 7, label: 'Dry run', text: 'Prices [100,80,60,70,60,75,85]: spans [1,1,1,2,1,4,6].' },
      { order: 8, label: 'Template', text: 'span=1; while (stack.length && array[top] <= price) span += result[stack.pop()]; result[i]=span; stack.push(i); return span;' },
      { order: 9, label: 'Variants', text: 'Strict < vs <=; streaming vs offline; multiple spans per query.' },
      { order: 10, label: 'Edge cases & complexity', text: 'First call → 1. All increasing → span = day number. All decreasing → span = 1. O(1) amortised, O(n) total.' },
      { order: 11, label: 'JS caveat', text: 'Store indices + span in result; do NOT store raw prices only. Use `<=` for pop condition.' },
    ],
    steps: [
      { id: 0, title: 'Day 1 (100)', explanation: 'Stack empty → span = 1. result[0]=1. Push 0. Stack [0].', state: { array: [100,80,60,70,60,75,85], currentIdx: 0, stack: [0], result: [1,null,null,null,null,null,null], action: 'Push 0. span=1.' } },
      { id: 1, title: 'Day 2 (80)', explanation: '80 < 100 → no pop. span = 1. result[1]=1. Push 1. Stack [0,1].', state: { array: [100,80,60,70,60,75,85], currentIdx: 1, stack: [0,1], result: [1,1,null,null,null,null,null], action: '80 < 100. Push 1. span=1.' } },
      { id: 2, title: 'Day 3 (60)', explanation: '60 < 80 → no pop. span = 1. result[2]=1. Push 2. Stack [0,1,2].', state: { array: [100,80,60,70,60,75,85], currentIdx: 2, stack: [0,1,2], result: [1,1,1,null,null,null,null], action: '60 < 80. Push 2. span=1.' } },
      { id: 3, title: 'Day 4 (70)', explanation: '70 >= 60 (top index 2) → pop 2, absorb result[2]=1 → span=2. 70 < 80 (top index 1) → stop. result[3]=2. Push 3. Stack [0,1,3].', state: { array: [100,80,60,70,60,75,85], currentIdx: 3, stack: [0,1,3], result: [1,1,1,2,null,null,null], action: 'Pop 2 → span=2. Push 3.' } },
      { id: 4, title: 'Day 5 (60)', explanation: '60 < 70 → no pop. span = 1. result[4]=1. Push 4. Stack [0,1,3,4].', state: { array: [100,80,60,70,60,75,85], currentIdx: 4, stack: [0,1,3,4], result: [1,1,1,2,1,null,null], action: '60 < 70. Push 4. span=1.' } },
      { id: 5, title: 'Day 6 (75)', explanation: '75 >= 60 (index 4) → pop 4, +1 → span=2. 75 >= 70 (index 3) → pop 3, +2 → span=4. 75 < 80 (index 1) → stop. result[5]=4. Push 5. Stack [0,1,5].', state: { array: [100,80,60,70,60,75,85], currentIdx: 5, stack: [0,1,5], result: [1,1,1,2,1,4,null], action: 'Pop 4, 3 → span=4. Push 5.' } },
      { id: 6, title: 'Day 7 (85)', explanation: 'Pop 5 (+4 → 5), pop 1 (+1 → 6). 85 < 100 (index 0) → stop. result[6]=6. Push 6. Stack [0,6]. Result [1,1,1,2,1,4,6].', state: { array: [100,80,60,70,60,75,85], currentIdx: 6, stack: [0,6], result: [1,1,1,2,1,4,6], action: 'Pop 5, 1 → span=6. End.', found: true } },
    ],
    template: `class StockSpanner {
  constructor() { this.stack = []; this.result = []; }
  next(price) {
    let span = 1;
    const i = this.result.length;
    this.array = this.array || [];
    this.array.push(price);
    while (this.stack.length && this.array[this.stack[this.stack.length - 1]] <= price) {
      span += this.result[this.stack.pop()];
    }
    this.result.push(span);
    this.stack.push(i);
    return span;
  }
}`,
    javaCode: `import java.util.*;
class StockSpanner {
    private final Deque<Integer> stack = new ArrayDeque<>();
    private final List<Integer> prices = new ArrayList<>();
    private final List<Integer> spans = new ArrayList<>();
    public int next(int price) {
        int span = 1;
        int i = prices.size();
        prices.add(price);
        while (!stack.isEmpty() && prices.get(stack.peek()) <= price) {
            span += spans.get(stack.pop());
        }
        spans.add(span);
        stack.push(i);
        return span;
    }
}`,
    javaExplanation: [
      { line: 'private final Deque<Integer> stack', note: 'Stores indices of unresolved days.' },
      { line: 'prices.get(stack.peek()) <= price', note: 'Pop all days whose price <= today; absorb spans.' },
      { line: 'span += spans.get(stack.pop());', note: 'Merge the popped day’s span into today’s span.' },
    ],
    implementations: {
      javascript: `class StockSpanner {
  constructor() { this.stack = []; this.result = []; this.array = []; }
  next(price) {
    let span = 1;
    const i = this.array.length;
    this.array.push(price);
    while (this.stack.length && this.array[this.stack[this.stack.length - 1]] <= price) {
      span += this.result[this.stack.pop()];
    }
    this.result.push(span);
    this.stack.push(i);
    return span;
  }
}`,
      java: `import java.util.*;
class StockSpanner {
    private final Deque<Integer> stack = new ArrayDeque<>();
    private final List<Integer> prices = new ArrayList<>();
    private final List<Integer> spans = new ArrayList<>();
    public int next(int price) {
        int span = 1;
        int i = prices.size();
        prices.add(price);
        while (!stack.isEmpty() && prices.get(stack.peek()) <= price) span += spans.get(stack.pop());
        spans.add(span);
        stack.push(i);
        return span;
    }
}`,
      python: `class StockSpanner:
    def __init__(self):
        self.stack = []
        self.prices = []
        self.spans = []
    def next(self, price: int) -> int:
        span = 1
        i = len(self.prices)
        self.prices.append(price)
        while self.stack and self.prices[self.stack[-1]] <= price:
            span += self.spans[self.stack.pop()]
        self.spans.append(span)
        self.stack.append(i)
        return span`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class StockSpanner {
    stack<int> st;
    vector<int> prices, spans;
public:
    int next(int price) {
        int span = 1, i = prices.size();
        prices.push_back(price);
        while (!st.empty() && prices[st.top()] <= price) {
            span += spans[st.top()]; st.pop();
        }
        spans.push_back(span);
        st.push(i);
        return span;
    }
};`,
      pseudocode: `next(price):
  span ← 1
  i ← len(prices); prices.append(price)
  WHILE stack not empty AND prices[stack.top] <= price:
    span ← span + spans[pop(stack)]
  spans.append(span); push(stack, i)
  RETURN span`,
    },
    variants: [
      { id: 'ms-span-strict', name: 'Strictly less', text: 'Pop while top.price < price instead of <=.' },
      { id: 'ms-span-offline', name: 'Offline span', text: 'Process full array at once with monotonic stack.' },
    ],
    edgeCases: ['First call → 1.', 'All increasing → span grows with day.', 'All decreasing → span 1 always.'],
    jsCaveats: ['Do not store raw prices without spans.', 'Use `<=` for the pop condition.', 'Initialise span = 1 before the while loop.'],
    complexity: { time: 'O(1) amortised per call', space: 'O(n)', aux: 'O(n)', explanation: 'Each price pushed and popped at most once across all calls.' },
    bruteForce: { time: 'O(n) per query, O(n²) total', space: 'O(n)', note: 'Backward scan per query.' },
    commonMistakes: [
      { title: 'Using strict <', detail: 'Problem asks for "less than or equal" → use `<=` when popping.' },
      { title: 'Storing raw prices', detail: 'Without cached spans, each query is O(n).' },
    ],
    interviewQuestions: [
      { level: 'Medium', title: 'Online Stock Span', url: 'https://leetcode.com/problems/online-stock-span/' },
      { level: 'Medium', title: 'Daily Temperatures', url: 'https://leetcode.com/problems/daily-temperatures/' },
    ],
    quickRevision: ['Stack of indices + spans.', 'Start span = 1.', 'Pop while top.price <= price.', 'Add spans; push result.'],
  },

  // 8. LARGEST RECTANGLE (restored 11 steps)
  {
    id: 'ms-largest-rectangle',
    patternId: 'monotonic-stack',
    title: 'Largest Rectangle',
    subtitle: 'The Skyline',
    name: 'Largest Rectangle in Histogram',
    type: 'largest-rectangle',
    difficulty: 'Hard',
    description: 'Find the largest rectangular area under a histogram.',
    coreConcept: {
      what: 'Each bar’s maximal rectangle is bounded by the first shorter bar on each side. Increasing stack finds these boundaries in O(n).',
      why: 'Brute-force left/right expansion per bar is O(n²). A monotonic stack resolves right boundaries on pop and left boundaries via the new stack top.',
      when: 'Histogram area, maximal rectangle in matrix, skyline problems.',
      properties: ['Stack stores indices with increasing heights.', 'Sentinel 0 at the end forces resolution.', 'Width = current index - new stack top - 1 (or i if stack empty).', 'Track running max area.'],
    },
    patternRecognition: {
      clues: ['"Largest rectangle in histogram"', '"Maximal rectangle in matrix"', '"Skyline"'],
      inputs: ['Array of non-negative bar heights'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Non-negative integer heights.', 'Area metric — product of height × width.'],
    outputSignals: ['Single integer: maximum rectangle area.'],
    constraintSignals: ['O(n²) per-bar expansion too slow at n ≥ 10⁴.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Array of non-negative heights forming a histogram.' },
      { order: 2, label: 'Output shape', text: 'Single number — maximum rectangle area.' },
      { order: 3, label: 'Brute force', text: 'For each bar, expand left and right until shorter bar; O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Boundary search repeats per bar; dominated bars waste work.' },
      { order: 5, label: 'Key insight', text: 'Increasing stack: when a shorter bar arrives, it is the right boundary for the popped bars, and the new stack top is the left boundary.' },
      { order: 6, label: 'State', text: 'Stack of indices (values increasing bottom→top). Sentinel 0 appended to force final pops. Track maxArea.' },
      { order: 7, label: 'Dry run', text: 'heights=[2,1,5,6,2,3] → at i=4 (h=2): pop 6 → area 6, pop 5 → area 10. Sentinel 0 at i=6 resolves remaining. Max 10.' },
      { order: 8, label: 'Template', text: 'for (let i = 0; i <= n; i++) { const h = i === n ? 0 : heights[i]; while (stack.length && h < heights[top]) { const height = heights[stack.pop()]; const width = stack.length ? i - stack[top] - 1 : i; maxArea = Math.max(maxArea, height * width); } stack.push(i); }' },
      { order: 9, label: 'Variants', text: 'Maximal rectangle in binary matrix (histogram per row); skyline sum.' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty → 0. Strictly increasing needs sentinel. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Loop to `i <= n` for the sentinel. Width when stack empty is `i`, not `i - 0 - 1`.' },
    ],
    steps: [
      { id: 0, title: 'Start with First Bar', explanation: 'Heights: [2,1,5,6,2,3]. Index 0 h=2. Stack empty → push 0. Stack [0]. Every bar is a potential left boundary.', state: { array: [2,1,5,6,2,3], currentIdx: 0, stack: [0], maxArea: 0, action: 'Push 0 (h=2).' } },
      { id: 1, title: 'Shorter Bar — Pop and Calculate', explanation: 'i=1 h=1 < 2. Index 1 is right boundary for h=2. Pop 0. Width=1, Area=2. maxArea=2.', state: { array: [2,1,5,6,2,3], currentIdx: 1, stack: [], maxArea: 2, action: '1 < 2. Pop 0 → Area=2.' } },
      { id: 2, title: 'Push New Left Boundary', explanation: 'Stack empty → push 1. Stack [1]. Shorter bar can extend further left.', state: { array: [2,1,5,6,2,3], currentIdx: 1, stack: [1], maxArea: 2, action: 'Push 1 (h=1).' } },
      { id: 3, title: 'Increasing Heights', explanation: 'i=2 h=5 >1 push 2; i=3 h=6 >5 push 3. Stack [1,2,3]. Taller bars are valid right extensions.', state: { array: [2,1,5,6,2,3], currentIdx: 3, stack: [1,2,3], maxArea: 2, action: 'Push 2, 3.' } },
      { id: 4, title: 'Right Boundary Found', explanation: 'i=4 h=2 < 6 (top 3). Pop 3: height6, left boundary top2, width=4-2-1=1, Area=6. maxArea=6.', state: { array: [2,1,5,6,2,3], currentIdx: 4, stack: [1,2], maxArea: 6, action: '2 < 6. Pop 3 → Area=6.' } },
      { id: 5, title: 'Keep Popping', explanation: 'Still i=4 h=2 < 5 (top 2). Pop 2: height5, left boundary 1, width=4-1-1=2, Area=10. maxArea=10.', state: { array: [2,1,5,6,2,3], currentIdx: 4, stack: [1], maxArea: 10, action: '2 < 5. Pop 2 → Area=10.' } },
      { id: 6, title: 'Push Current Bar', explanation: '2 > 1 (top1) → stop. Push 4. Stack [1,4].', state: { array: [2,1,5,6,2,3], currentIdx: 4, stack: [1,4], maxArea: 10, action: 'Push 4 (h=2).' } },
      { id: 7, title: 'Last Bar', explanation: 'i=5 h=3 > 2 → push 5. Stack [1,4,5].', state: { array: [2,1,5,6,2,3], currentIdx: 5, stack: [1,4,5], maxArea: 10, action: 'Push 5 (h=3).' } },
      { id: 8, title: 'The Sentinel 0', explanation: 'i=6 sentinel h=0 < 3. Pop 5: height3, left4, width=6-4-1=1, Area=3. maxArea=10.', state: { array: [2,1,5,6,2,3], currentIdx: 6, stack: [1,4], maxArea: 10, action: '0 < 3. Pop 5 → Area=3.' } },
      { id: 9, title: 'Resolving Remaining Bars', explanation: 'Still h=0 < 2 (top4). Pop 4: height2, left1, width=6-1-1=4, Area=8. maxArea=10.', state: { array: [2,1,5,6,2,3], currentIdx: 6, stack: [1], maxArea: 10, action: '0 < 2. Pop 4 → Area=8.' } },
      { id: 10, title: 'Final Calculation', explanation: 'Still h=0 < 1 (top1). Pop 1: height1, stack empty, width=6, Area=6. maxArea=10. Done.', state: { array: [2,1,5,6,2,3], currentIdx: 6, stack: [], maxArea: 10, action: '0 < 1. Pop 1 → Area=6. Done.', found: true } },
    ],
    template: `function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;
  const n = heights.length;
  for (let i = 0; i <= n; i++) {
    const h = i === n ? 0 : heights[i];
    while (stack.length && h < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`,
    javaCode: `import java.util.*;
public class LargestRectangle {
    public int largestRectangleArea(int[] heights) {
        Deque<Integer> stack = new ArrayDeque<>();
        int maxArea = 0;
        for (int i = 0; i <= heights.length; i++) {
            int h = i == heights.length ? 0 : heights[i];
            while (!stack.isEmpty() && h < heights[stack.peek()]) {
                int height = heights[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}`,
    javaExplanation: [
      { line: 'for (int i = 0; i <= heights.length; i++)', note: 'Sentinel pass at i === n resolves remaining bars.' },
      { line: 'while (!stack.isEmpty() && h < heights[stack.peek()])', note: 'Current bar is right boundary for popped bars.' },
      { line: 'int width = stack.isEmpty() ? i : i - stack.peek() - 1;', note: 'Left boundary is new stack top; empty stack means bar spans from 0.' },
    ],
    implementations: {
      javascript: `function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;
  const n = heights.length;
  for (let i = 0; i <= n; i++) {
    const h = i === n ? 0 : heights[i];
    while (stack.length && h < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`,
      java: `import java.util.*;
class Solution {
    public int largestRectangleArea(int[] heights) {
        Deque<Integer> stack = new ArrayDeque<>();
        int maxArea = 0;
        for (int i = 0; i <= heights.length; i++) {
            int h = i == heights.length ? 0 : heights[i];
            while (!stack.isEmpty() && h < heights[stack.peek()]) {
                int height = heights[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            stack.push(i);
        }
        return maxArea;
    }
}`,
      python: `class Solution:
    def largestRectangleArea(self, heights: list[int]) -> int:
        stack, best = [], 0
        n = len(heights)
        for i in range(n + 1):
            h = 0 if i == n else heights[i]
            while stack and h < heights[stack[-1]]:
                height = heights[stack.pop()]
                width = i if not stack else i - stack[-1] - 1
                best = max(best, height * width)
            stack.append(i)
        return best`,
      cpp: `#include <vector>
#include <algorithm>
#include <stack>
using namespace std;
class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        stack<int> st;
        int best = 0, n = heights.size();
        for (int i = 0; i <= n; i++) {
            int h = i == n ? 0 : heights[i];
            while (!st.empty() && h < heights[st.top()]) {
                int height = heights[st.top()]; st.pop();
                int width = st.empty() ? i : i - st.top() - 1;
                best = max(best, height * width);
            }
            st.push(i);
        }
        return best;
    }
};`,
      pseudocode: `stack ← empty; best ← 0
FOR i in 0..N inclusive:
  h ← 0 if i == N else heights[i]
  WHILE stack not empty AND h < heights[stack.top]:
    height ← heights[pop(stack)]
    width ← i if stack empty else i - stack.top - 1
    best ← MAX(best, height * width)
  push(stack, i)
RETURN best`,
    },
    variants: [
      { id: 'ms-lr-histogram', name: 'Histogram rectangle', text: 'As shown.' },
      { id: 'ms-lr-matrix', name: 'Maximal rectangle in matrix', text: 'Build running histogram per row and apply this logic.' },
    ],
    edgeCases: ['Empty → 0.', 'Strictly increasing → sentinel resolves all.', 'All equal → single area of height × n.'],
    jsCaveats: ['Loop to `i <= n` for sentinel.', 'Empty-stack width is `i` (bar spans from start), not `i - 0 - 1`.', 'Do not forget the sentinel.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Each bar pushed and popped once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Expand per bar.' },
    commonMistakes: [
      { title: 'Forgetting sentinel', detail: 'Increasing arrays never pop without trailing 0.' },
      { title: 'Empty-stack width off-by-one', detail: 'Use `i`, not `i - 1`.' },
    ],
    interviewQuestions: [
      { level: 'Hard', title: 'Largest Rectangle in Histogram', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
      { level: 'Hard', title: 'Maximal Rectangle', url: 'https://leetcode.com/problems/maximal-rectangle/' },
    ],
    quickRevision: ['Increasing stack.', 'Sentinel 0.', 'Pop → width = i - newTop - 1.', 'Empty → width = i.'],
  },

  // 9. TRAPPING RAIN WATER (expanded & fixed per-index water + empty-stack break)
  {
    id: 'ms-trapping-rain-water',
    patternId: 'monotonic-stack',
    title: 'Trapping Rain Water',
    subtitle: 'Resolve Basins with a Decreasing Stack',
    name: 'Trapping Rain Water (Monotonic Stack)',
    type: 'trapping-rain-water',
    difficulty: 'Hard',
    description: 'Compute trapped water using a decreasing stack that pops basin floors when a taller wall arrives.',
    coreConcept: {
      what: 'Decreasing stack of indices; when a taller right wall arrives, pop the basin floor and add bounded water.',
      why: 'Each basin forms between a taller left wall (new stack top) and current right wall. Popping the bottom finalises that basin.',
      when: 'Histogram-shaped terrain trapping water; also solved via two pointers (O(1) space) or prefix/suffix max.',
      properties: ['Stack stores indices with non-increasing heights.', 'On pop, left wall = new stack top.', 'Bounded height = min(leftHeight, rightHeight) - bottomHeight.', 'Width = right - left - 1.'],
    },
    patternRecognition: {
      clues: ['"How much water can be trapped?"', 'Each position bounded by left and right maxima.', 'Histogram-shaped terrain.'],
      inputs: ['Array of non-negative heights'],
      constraints: ['O(n) expected; O(1) space possible with two pointers'],
    },
    inputSignals: ['Non-negative heights forming valleys.', 'Water depends on both sides.'],
    outputSignals: ['Single integer: total trapped water.'],
    constraintSignals: ['O(n²) per-position scan too slow.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Non-negative heights; valleys trap water between taller bars.' },
      { order: 2, label: 'Output shape', text: 'Single integer — total trapped water.' },
      { order: 3, label: 'Brute force', text: 'Per position, find left/right max; add min − height → O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Left/right max scans repeat; deeper valleys need multiple scans.' },
      { order: 5, label: 'Key insight', text: 'Decreasing stack; when a taller right wall arrives, pop the basin bottom. The new stack top is the left wall. Bounded height = min(left, right) − bottom.' },
      { order: 6, label: 'State', text: 'Stack of indices (non-increasing heights). Track per-index water in result and total in water.' },
      { order: 7, label: 'Dry run', text: 'heights=[4,2,0,3,2,5]: at height 3, pop 0 (+2 at index2), pop 2 (+1 each index1,2) → [0,1,3,0,0,0], total 4. At height 5, pop 2 (+1 index4), pop 3 (+1 each index1..4) → [0,2,4,1,2,0], total 9. Pop 0 breaks (no left wall).' },
      { order: 8, label: 'Template', text: 'for right: while (stack && height[right] > height[top]) { bottom = pop; if (stack.empty()) break; left = stack.top; width = right - left - 1; bounded = min(height[left], height[right]) - height[bottom]; water += width * bounded; } push right.' },
      { order: 9, label: 'Variants', text: 'Two-pointer O(1) space (maintain leftMax/rightMax). Prefix/suffix max arrays O(n) space.' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty → 0. Monotonic → 0. Single peak → 0. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'After popping bottom, check stack empty before using new top. Break if empty — no left wall.' },
    ],
    steps: [
      { id: 0, title: 'Build left wall stack', explanation: 'heights=[4,2,0,3,2,5]. i=0 h4 push0; i=1 h2<4 push1; i=2 h0<2 push2. Stack [0,1,2] heights 4,2,0 non-increasing. No right wall yet.', state: { array: [4,2,0,3,2,5], currentIdx: 2, stack: [0,1,2], result: [0,0,0,0,0,0], water: 0, action: 'Wait for right wall.' } },
      { id: 1, title: 'Close basins at height 3', explanation: 'i=3 h3 > 0 (top2). Pop bottom2: left1(h2), right3(h3), width=1 (index2), bounded=min(2,3)-0=2 → +2 (index2). Pop bottom1: left0(h4), right3(h3), width=2 (indices1,2), bounded=min(4,3)-2=1 → +2 (indices1,2 each +1). Per-index [0,1,3,0,0,0], total 4. 3 < 4 stop. Push 3.', state: { array: [4,2,0,3,2,5], currentIdx: 3, stack: [0,3], result: [0,1,3,0,0,0], water: 4, action: 'Closed 2+2=4 units.' } },
      { id: 2, title: 'Push right wall 3', explanation: 'Stack [0,3]. i=4 h2 < 3 → push 4. Stack [0,3,4].', state: { array: [4,2,0,3,2,5], currentIdx: 4, stack: [0,3,4], result: [0,1,3,0,0,0], water: 4, action: 'Push 4 (h=2).' } },
      { id: 3, title: 'Close remaining at height 5', explanation: 'i=5 h5 > 2 (top4). Pop 4: left3(h3), right5(h5), width=1 (index4), bounded=min(3,5)-2=1 → +1 (index4). Pop 3: left0(h4), right5(h5), width=4 (indices1..4), bounded=min(4,5)-3=1 → +4 (each +1). Per-index [0,2,4,1,2,0], total 9.', state: { array: [4,2,0,3,2,5], currentIdx: 5, stack: [0], result: [0,2,4,1,2,0], water: 9, action: 'Pop 4, 3 → water=9.' } },
      { id: 4, title: 'Pop edge bar 0 — break (no left wall)', explanation: 'Still i=5 h5 > 4 (top0). Pop 0 as bottom; stack empty → break because there is no left wall. Push 5. Stack [5]. Trapped water cannot be added at boundary.', state: { array: [4,2,0,3,2,5], currentIdx: 5, stack: [5], result: [0,2,4,1,2,0], water: 9, action: 'Pop 0 → stack empty, break. Push 5.', found: true } },
    ],
    template: `function trap(height) {
  const stack = [];
  let water = 0;
  for (let right = 0; right < height.length; right++) {
    while (stack.length && height[right] > height[stack[stack.length - 1]]) {
      const bottom = stack.pop();
      if (stack.length === 0) break;
      const left = stack[stack.length - 1];
      const width = right - left - 1;
      const bounded = Math.min(height[left], height[right]) - height[bottom];
      water += width * bounded;
    }
    stack.push(right);
  }
  return water;
}`,
    javaCode: `import java.util.*;
public class TrappingRainWater {
    public int trap(int[] height) {
        int water = 0;
        Deque<Integer> stack = new ArrayDeque<>();
        for (int right = 0; right < height.length; right++) {
            while (!stack.isEmpty() && height[right] > height[stack.peek()]) {
                int bottom = stack.pop();
                if (stack.isEmpty()) break;
                int left = stack.peek();
                int width = right - left - 1;
                int bounded = Math.min(height[left], height[right]) - height[bottom];
                water += width * bounded;
            }
            stack.push(right);
        }
        return water;
    }
}`,
    javaExplanation: [
      { line: 'int bottom = stack.pop();', note: 'Popped bar is the basin floor.' },
      { line: 'if (stack.isEmpty()) break;', note: 'No left wall → cannot trap water.' },
      { line: 'int width = right - left - 1;', note: 'Exclude both walls.' },
      { line: 'Math.min(height[left], height[right]) - height[bottom]', note: 'Shorter wall caps water level.' },
    ],
    implementations: {
      javascript: `function trap(height) {
  const stack = [];
  let water = 0;
  for (let right = 0; right < height.length; right++) {
    while (stack.length && height[right] > height[stack[stack.length - 1]]) {
      const bottom = stack.pop();
      if (stack.length === 0) break;
      const left = stack[stack.length - 1];
      const width = right - left - 1;
      const bounded = Math.min(height[left], height[right]) - height[bottom];
      water += width * bounded;
    }
    stack.push(right);
  }
  return water;
}`,
      java: `import java.util.*;
class Solution {
    public int trap(int[] height) {
        int water = 0;
        Deque<Integer> stack = new ArrayDeque<>();
        for (int right = 0; right < height.length; right++) {
            while (!stack.isEmpty() && height[right] > height[stack.peek()]) {
                int bottom = stack.pop();
                if (stack.isEmpty()) break;
                int left = stack.peek();
                int width = right - left - 1;
                int bounded = Math.min(height[left], height[right]) - height[bottom];
                water += width * bounded;
            }
            stack.push(right);
        }
        return water;
    }
}`,
      python: `class Solution:
    def trap(self, height: list[int]) -> int:
        stack, water = [], 0
        for right, h in enumerate(height):
            while stack and h > height[stack[-1]]:
                bottom = stack.pop()
                if not stack: break
                left = stack[-1]
                width = right - left - 1
                bounded = min(height[left], h) - height[bottom]
                water += width * bounded
            stack.append(right)
        return water`,
      cpp: `#include <vector>
#include <algorithm>
#include <stack>
using namespace std;
class Solution {
public:
    int trap(vector<int>& height) {
        stack<int> st;
        int water = 0;
        for (int right = 0; right < (int)height.size(); right++) {
            while (!st.empty() && height[right] > height[st.top()]) {
                int bottom = st.top(); st.pop();
                if (st.empty()) break;
                int left = st.top();
                int width = right - left - 1;
                int bounded = min(height[left], height[right]) - height[bottom];
                water += width * bounded;
            }
            st.push(right);
        }
        return water;
    }
};`,
      pseudocode: `stack ← empty; water ← 0
FOR right in 0..N-1:
  WHILE stack not empty AND height[right] > height[stack.top]:
    bottom ← pop(stack)
    IF stack empty: BREAK
    left ← stack.top
    width ← right - left - 1
    bounded ← MIN(height[left], height[right]) - height[bottom]
    water ← water + width * bounded
  push(stack, right)
RETURN water`,
    },
    variants: [
      { id: 'ms-trap-stack', name: 'Stack-based', text: 'O(n) space; resolves basins.' },
      { id: 'ms-trap-two-pointer', name: 'Two-pointer', text: 'O(1) space; maintains leftMax/rightMax.' },
      { id: 'ms-trap-prefix', name: 'Prefix/suffix arrays', text: 'O(n) space; compute max on each side first.' },
    ],
    edgeCases: ['Empty → 0.', 'Monotonic array → 0.', 'Single peak → 0.'],
    jsCaveats: ['After popping bottom, break immediately if stack empty.', 'Width excludes walls: `right - left - 1`.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Each bar pushed once and popped once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Per-position left/right max scan.' },
    commonMistakes: [
      { title: 'Using popped index as left wall', detail: 'After popping bottom, the new stack top is the left wall.' },
      { title: 'Forgetting to exclude walls', detail: 'Width is `right - left - 1`.' },
    ],
    interviewQuestions: [
      { level: 'Hard', title: 'Trapping Rain Water', url: 'https://leetcode.com/problems/trapping-rain-water/' },
      { level: 'Hard', title: 'Trapping Rain Water II', url: 'https://leetcode.com/problems/trapping-rain-water-ii/' },
    ],
    quickRevision: ['Decreasing stack.', 'Pop bottom on taller right wall.', 'New top is left wall.', 'Water += width × bounded height.', 'Break if stack empty.'],
  },

  // 10. CONTRIBUTION
  {
    id: 'ms-contribution',
    patternId: 'monotonic-stack',
    title: 'Sum of Subarray Minimums',
    subtitle: 'Count Subarrays per Element',
    name: 'Contribution (Sum of Subarray Minimums / Ranges)',
    type: 'sum-subarray-mins',
    difficulty: 'Medium',
    description: 'Each element contributes to all subarrays where it is the minimum (or maximum). Count those subarrays and multiply.',
    coreConcept: {
      what: 'Use previous-smaller (strict) and next-smaller (non-strict) stacks to count subarrays where each element is the minimum.',
      why: 'Enumerating subarrays is O(n²). Contribution counting is O(n) with two monotonic passes.',
      when: 'Sum of subarray minimums/maximums, sum of subarray ranges.',
      properties: ['Two passes: left-to-right for previous, right-to-left for next.', 'Strict on one side, non-strict on the other prevents double-counting duplicates.', 'Contribution = value × leftCount × rightCount.'],
    },
    patternRecognition: {
      clues: ['"Sum of subarray minimums"', '"Sum of subarray ranges"', 'Aggregate over all subarrays of min/max.'],
      inputs: ['Array of integers'],
      constraints: ['O(n) expected; modulo 10⁹+7 common'],
    },
    inputSignals: ['Output is a sum over all subarrays of a function of min/max.'],
    outputSignals: ['Single integer sum (often modulo 10⁹+7).'],
    constraintSignals: ['O(n²) subarray enumeration too slow at n ≥ 10⁴.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Array; we need an aggregate over all subarrays.' },
      { order: 2, label: 'Output shape', text: 'Single integer — sum of mins, maxes, or ranges.' },
      { order: 3, label: 'Brute force', text: 'Enumerate all subarrays and compute min/max → O(n²) or O(n³).' },
      { order: 4, label: 'Bottleneck', text: 'Subarray enumeration is quadratic.' },
      { order: 5, label: 'Key insight', text: 'Each element is the minimum of (i − prevSmaller) × (nextSmaller − i) subarrays.' },
      { order: 6, label: 'State', text: 'Two monotonic stack passes: previous smaller (non-strict) and next smaller (strict).' },
      { order: 7, label: 'Dry run', text: 'nums=[3,1,2,4]. prevSmaller=[-1,-1,1,2], nextSmaller=[1,4,4,4]. Contributions: 3×1×1=9, 1×2×3=6, 2×1×2=4, 4×1×1=4 → total 23.' },
      { order: 8, label: 'Template', text: 'prevSmaller[i] via left-to-right; nextSmaller[i] via right-to-left; total += nums[i] * (i - prev[i]) * (next[i] - i).' },
      { order: 9, label: 'Variants', text: 'Sum of maximums (reverse comparisons). Sum of ranges = sum(max) − sum(min).' },
      { order: 10, label: 'Edge cases & complexity', text: 'All equal: strict on one side prevents double-counting. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'Apply % MOD after each multiplication; JS numbers lose precision above 2⁵³-1.' },
    ],
    steps: [
      { id: 0, title: 'Left pass — prevSmaller', explanation: 'nums=[3,1,2,4]. Pop while nums[i] <= top. prev[i]=top or -1. Push i. End: prev=[-1,-1,1,2], stack [3] (index3? Actually stack after pass [1? let us track: i0 push0; i1 val1 <=3 pop0, stack empty prev1=-1 push1; i2 val2 <=1? no prev2=1 push2; i3 val4<=2? no prev3=2 push3] → stack [1,2,3]? Wait val at1=1,2=2,4=4 increasing; yes stack [1,2,3].)', state: { array: [3,1,2,4], currentIdx: 3, stack: [1,2,3], result: [-1,-1,1,2], resultLabel: 'prevSmaller', action: 'Left pass done.' } },
      { id: 1, title: 'Right pass — nextSmaller', explanation: 'Right-to-left, pop while nums[i] < top (strict). next[i]=top or n. End: next=[1,4,4,4].', state: { array: [3,1,2,4], currentIdx: 0, stack: [1], result: [1,4,4,4], resultLabel: 'nextSmaller', action: 'Right pass done.' } },
      { id: 2, title: 'Compute contributions', explanation: 'i0: 3*(0-(-1))*(1-0)=9; i1: 1*(1-(-1))*(4-1)=6; i2: 2*(2-1)*(4-2)=4; i3: 4*(3-2)*(4-3)=4. Total 23.', state: { array: [3,1,2,4], currentIdx: 3, stack: [], result: [9,6,4,4], resultLabel: 'contributions', total: 23, action: 'Total = 23.', found: true } },
    ],
    template: `function sumSubarrayMins(nums) {
  const MOD = 1e9 + 7;
  const n = nums.length;
  const prev = new Array(n), next = new Array(n);
  const stack1 = [];
  for (let i = 0; i < n; i++) {
    while (stack1.length && nums[i] <= nums[stack1[stack1.length - 1]]) stack1.pop();
    prev[i] = stack1.length ? stack1[stack1.length - 1] : -1;
    stack1.push(i);
  }
  const stack2 = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack2.length && nums[i] < nums[stack2[stack2.length - 1]]) stack2.pop();
    next[i] = stack2.length ? stack2[stack2.length - 1] : n;
    stack2.push(i);
  }
  let total = 0;
  for (let i = 0; i < n; i++) {
    const left = i - prev[i], right = next[i] - i;
    total = (total + nums[i] * left % MOD * right) % MOD;
  }
  return total;
}`,
    javaCode: `import java.util.*;
public class SumSubarrayMins {
    public int sumSubarrayMins(int[] nums) {
        final long MOD = 1_000_000_007L;
        int n = nums.length;
        int[] prev = new int[n], next = new int[n];
        Arrays.fill(prev, -1); Arrays.fill(next, n);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && nums[i] <= nums[st.peek()]) st.pop();
            prev[i] = st.isEmpty() ? -1 : st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && nums[i] < nums[st.peek()]) st.pop();
            next[i] = st.isEmpty() ? n : st.peek();
            st.push(i);
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            long left = i - prev[i], right = next[i] - i;
            total = (total + ((long) nums[i] * left % MOD) * right) % MOD;
        }
        return (int) total;
    }
}`,
    javaExplanation: [
      { line: 'nums[i] <= nums[st.peek()]', note: 'Non-strict on left pass; equal pops so earlier equal becomes boundary.' },
      { line: 'nums[i] < nums[st.peek()]', note: 'Strict on right pass; prevents double-counting duplicates.' },
      { line: '((long) nums[i] * left % MOD) * right % MOD', note: 'Long arithmetic avoids overflow; modulo after each multiplication.' },
    ],
    implementations: {
      javascript: `function sumSubarrayMins(nums) {
  const MOD = 1e9 + 7;
  const n = nums.length;
  const prev = new Array(n), next = new Array(n);
  const stack1 = [];
  for (let i = 0; i < n; i++) {
    while (stack1.length && nums[i] <= nums[stack1[stack1.length - 1]]) stack1.pop();
    prev[i] = stack1.length ? stack1[stack1.length - 1] : -1;
    stack1.push(i);
  }
  const stack2 = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack2.length && nums[i] < nums[stack2[stack2.length - 1]]) stack2.pop();
    next[i] = stack2.length ? stack2[stack2.length - 1] : n;
    stack2.push(i);
  }
  let total = 0;
  for (let i = 0; i < n; i++) {
    const left = i - prev[i], right = next[i] - i;
    total = (total + nums[i] * left % MOD * right) % MOD;
  }
  return total;
}`,
      java: `import java.util.*;
class Solution {
    public int sumSubarrayMins(int[] nums) {
        final long MOD = 1_000_000_007L;
        int n = nums.length;
        int[] prev = new int[n], next = new int[n];
        Arrays.fill(prev, -1); Arrays.fill(next, n);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && nums[i] <= nums[st.peek()]) st.pop();
            prev[i] = st.isEmpty() ? -1 : st.peek();
            st.push(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && nums[i] < nums[st.peek()]) st.pop();
            next[i] = st.isEmpty() ? n : st.peek();
            st.push(i);
        }
        long total = 0;
        for (int i = 0; i < n; i++) {
            long left = i - prev[i], right = next[i] - i;
            total = (total + ((long) nums[i] * left % MOD) * right) % MOD;
        }
        return (int) total;
    }
}`,
      python: `class Solution:
    def sumSubarrayMins(self, nums: list[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        prev = [-1] * n
        next_ = [n] * n
        st = []
        for i in range(n):
            while st and nums[i] <= nums[st[-1]]: st.pop()
            prev[i] = st[-1] if st else -1
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and nums[i] < nums[st[-1]]: st.pop()
            next_[i] = st[-1] if st else n
            st.append(i)
        total = 0
        for i in range(n):
            total = (total + nums[i] * (i - prev[i]) * (next_[i] - i)) % MOD
        return total`,
      cpp: `#include <vector>
#include <stack>
using namespace std;
class Solution {
public:
    int sumSubarrayMins(vector<int>& nums) {
        const long long MOD = 1e9 + 7;
        int n = nums.size();
        vector<int> prev(n, -1), next(n, n), st;
        for (int i = 0; i < n; i++) {
            while (!st.empty() && nums[i] <= nums[st.back()]) st.pop_back();
            prev[i] = st.empty() ? -1 : st.back();
            st.push_back(i);
        }
        st.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.empty() && nums[i] < nums[st.back()]) st.pop_back();
            next[i] = st.empty() ? n : st.back();
            st.push_back(i);
        }
        long long total = 0;
        for (int i = 0; i < n; i++) {
            long long left = i - prev[i], right = next[i] - i;
            total = (total + ((long long) nums[i] * left % MOD) * right) % MOD;
        }
        return (int) total;
    }
};`,
      pseudocode: `prev ← array of -1; next ← array of N
FOR i in 0..N-1:
  WHILE stack AND nums[i] <= nums[top]: pop
  prev[i] ← top or -1
  push i
Clear stack
FOR i N-1 DOWN TO 0:
  WHILE stack AND nums[i] < nums[top]: pop
  next[i] ← top or N
  push i
total ← 0
FOR i in 0..N-1:
  total ← (total + nums[i] * (i - prev[i]) * (next[i] - i)) % MOD
RETURN total`,
    },
    variants: [
      { id: 'ms-contrib-min', name: 'Sum of subarray minimums', text: 'As shown.' },
      { id: 'ms-contrib-max', name: 'Sum of subarray maximums', text: 'Reverse comparisons: prev-greater and next-greater.' },
      { id: 'ms-contrib-range', name: 'Sum of subarray ranges', text: 'Sum(max) − sum(min).' },
    ],
    edgeCases: ['All equal: strict on one side prevents double count.', 'Negative values: contribution logic still holds.', 'Large result: apply modulo after each multiplication.'],
    jsCaveats: ['Apply % MOD after each multiplication.', 'Use `<=` on one side and `<` on the other for duplicates.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Two linear stack passes.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Enumerate subarrays with running min.' },
    commonMistakes: [
      { title: 'Same strictness on both sides', detail: 'Causes duplicate counts. Use `<=` on left, `<` on right.' },
      { title: 'Overflow in JS', detail: 'Apply modulo after each multiplication.' },
    ],
    interviewQuestions: [
      { level: 'Medium', title: 'Sum of Subarray Minimums', url: 'https://leetcode.com/problems/sum-of-subarray-minimums/' },
      { level: 'Medium', title: 'Sum of Subarray Ranges', url: 'https://leetcode.com/problems/sum-of-subarray-ranges/' },
      { level: 'Hard', title: 'Maximum of Minimum for Every Window Size', url: 'https://leetcode.com/problems/maximum-of-minimum-for-every-window-size/' },
    ],
    quickRevision: ['Two monotonic passes.', 'Strict on one side, non-strict on the other.', 'Contribution = value × leftCount × rightCount.', 'Modulo per multiply.'],
  },

  // 11. MONOTONIC DEQUE (with accurate head expiry at i=4)
  {
    id: 'ms-deque',
    patternId: 'monotonic-stack',
    title: 'Sliding Window Maximum',
    subtitle: 'The Moving Window',
    name: 'Monotonic Deque (Sliding Window Maximum)',
    type: 'sliding-window-max',
    difficulty: 'Hard',
    description: 'Maintain a decreasing deque of indices; front is the window maximum.',
    coreConcept: {
      what: 'Deque of indices maintained in decreasing value order; new element pops from the back, expired elements drop from the front.',
      why: 'Heap gives O(n log n); this deque gives O(n) for fixed-size windows because each element enters/leaves once.',
      when: 'Fixed-size window extrema; sliding window min/max; windowed aggregation.',
      properties: ['Deque of indices, values decreasing.', 'Front removal when index leaves window (head++).', 'Back removal when smaller than new element.', 'Use a head pointer in JS (avoid shift).'],
    },
    patternRecognition: {
      clues: ['"Sliding window maximum"', '"Max in every window of size k"', 'Fixed window size with extrema'],
      inputs: ['Array and window size k'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Fixed-size sliding window.', 'Output is the max (or min) of each window.'],
    outputSignals: ['Array of window extrema of length n - k + 1.'],
    constraintSignals: ['O(n log n) heap or O(nk) scan may be too slow for large inputs.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Array and window size k; windows slide left-to-right.' },
      { order: 2, label: 'Output shape', text: 'Array of maxima (or minima) per window.' },
      { order: 3, label: 'Brute force', text: 'Per window, scan k elements → O(nk).' },
      { order: 4, label: 'Bottleneck', text: 'Overlapping windows recompute the same extrema.' },
      { order: 5, label: 'Key insight', text: 'Decreasing deque of indices; front is the window maximum. New elements pop from back while smaller.' },
      { order: 6, label: 'State', text: 'Deque of indices (values decreasing front→back). Track a `head` pointer for O(1) front removal in JS.' },
      { order: 7, label: 'Dry run', text: 'nums=[1,3,-1,-3,5,3,6,7], k=3 → windows max: [3,3,5,5,6,7].' },
      { order: 8, label: 'Template', text: 'while (head < deque.length && deque[head] <= i - k) head++; while (deque.length > head && nums[deque[last]] <= nums[i]) deque.pop(); deque.push(i); if (i >= k-1) result.push(nums[deque[head]]).' },
      { order: 9, label: 'Variants', text: 'Sliding minimum (reverse comparison). Variable window (different pattern).' },
      { order: 10, label: 'Edge cases & complexity', text: 'k=1 → output is nums. k=n → one max. O(n) time, O(k) space.' },
      { order: 11, label: 'JS caveat', text: 'Avoid shift() — use head pointer. Front expiry check is `deque[head] <= i - k`.' },
    ],
    steps: [
      { id: 0, title: 'i=0 (1)', explanation: 'Deque empty. Push 0. Deque [0], head=0. Window not full yet.', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 0, deque: [0], head: 0, result: [], action: 'Push 0.' } },
      { id: 1, title: 'i=1 (3)', explanation: 'Pop back 0 (1 <= 3). Push 1. Deque [1], head=0.', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 1, deque: [1], head: 0, result: [], action: 'Pop 0. Push 1.' } },
      { id: 2, title: 'i=2 (-1)', explanation: '-1 <= 3 → stop. Push 2. Deque [1,2], head=0. First full window (i >= k-1): front index1 val3 → result [3].', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 2, deque: [1,2], head: 0, result: [3], action: 'Window max=3.' } },
      { id: 3, title: 'i=3 (-3)', explanation: '-3 <= -1 → stop. Push 3. Deque [1,2,3], head=0. Window max = nums[1]=3. Result [3,3].', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 3, deque: [1,2,3], head: 0, result: [3,3], action: 'Window max=3.' } },
      { id: 4, title: 'i=4 (5) — expire front + pop back', explanation: 'Expire: deque[head=0]=1 <= 4-3=1 → head++ (index1 expired, dimmed). Active [2,3]. Pop back 3(-3<=5), pop 2(-1<=5). Active empty. Push 4. Deque [1,4], head=1. Result max=nums[4]=5 → [3,3,5].', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 4, deque: [1,4], head: 1, result: [3,3,5], action: 'Expire 1 (head=1); pop 3,2; push 4.' } },
      { id: 5, title: 'i=5 (3)', explanation: 'Expire: deque[head=1]=4 <= 5-3=2? no. 3 <=5 back? no. Push 5. Deque [1,4,5], head=1. Active [4,5]. Window max=nums[4]=5 → [3,3,5,5].', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 5, deque: [1,4,5], head: 1, result: [3,3,5,5], action: 'Push 5. Window max=5.' } },
      { id: 6, title: 'i=6 (6)', explanation: 'Expire: deque[1]=4 <= 3? no. Pop back 5(3<=6), pop 4(5<=6). Active empty. Push 6. Deque [1,6], head=1. Window max=nums[6]=6 → [3,3,5,5,6].', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 6, deque: [1,6], head: 1, result: [3,3,5,5,6], action: 'Pop 5,4. Push 6. max=6.' } },
      { id: 7, title: 'i=7 (7)', explanation: 'Expire: deque[1]=6 <= 4? no. Pop back 6(6<=7). Push 7. Deque [1,7], head=1. Window max=7. Result [3,3,5,5,6,7].', state: { array: [1,3,-1,-3,5,3,6,7], currentIdx: 7, deque: [1,7], head: 1, result: [3,3,5,5,6,7], action: 'Pop 6. Push 7. End.', found: true } },
    ],
    template: `function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    while (head < deque.length && deque[head] <= i - k) head++;
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[head]]);
  }
  return result;
}`,
    javaCode: `import java.util.*;
public class SlidingWindowMaximum {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> deque = new ArrayDeque<>();
        int[] result = new int[nums.length - k + 1];
        int idx = 0;
        for (int i = 0; i < nums.length; i++) {
            while (!deque.isEmpty() && deque.peek() <= i - k) deque.poll();
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) deque.pollLast();
            deque.offer(i);
            if (i >= k - 1) result[idx++] = nums[deque.peek()];
        }
        return result;
    }
}`,
    javaExplanation: [
      { line: 'while (!deque.isEmpty() && deque.peek() <= i - k) deque.poll();', note: 'Remove expired front index.' },
      { line: 'while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) deque.pollLast();', note: 'Remove smaller elements from back.' },
      { line: 'result[idx++] = nums[deque.peek()];', note: 'Front is the window maximum.' },
    ],
    implementations: {
      javascript: `function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    while (head < deque.length && deque[head] <= i - k) head++;
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[head]]);
  }
  return result;
}`,
      java: `import java.util.*;
class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> deque = new ArrayDeque<>();
        int[] result = new int[nums.length - k + 1];
        int idx = 0;
        for (int i = 0; i < nums.length; i++) {
            while (!deque.isEmpty() && deque.peek() <= i - k) deque.poll();
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) deque.pollLast();
            deque.offer(i);
            if (i >= k - 1) result[idx++] = nums[deque.peek()];
        }
        return result;
    }
}`,
      python: `from collections import deque
class Solution:
    def maxSlidingWindow(self, nums: list[int], k: int) -> list[int]:
        dq = deque()
        result = []
        for i, v in enumerate(nums):
            while dq and dq[0] <= i - k: dq.popleft()
            while dq and nums[dq[-1]] <= v: dq.pop()
            dq.append(i)
            if i >= k - 1: result.append(nums[dq[0]])
        return result`,
      cpp: `#include <vector>
#include <deque>
using namespace std;
class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq;
        vector<int> result;
        for (int i = 0; i < (int)nums.size(); i++) {
            while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
            dq.push_back(i);
            if (i >= k - 1) result.push_back(nums[dq.front()]);
        }
        return result;
    }
};`,
      pseudocode: `deque ← empty; result ← empty
FOR i in 0..N-1:
  WHILE deque not empty AND deque.front <= i - k: pop_front
  WHILE deque not empty AND nums[deque.back] <= nums[i]: pop_back
  push_back(i)
  IF i >= k - 1: result.append(nums[deque.front])
RETURN result`,
    },
    variants: [
      { id: 'ms-deque-max', name: 'Sliding window maximum', text: 'Decreasing deque, front is max.' },
      { id: 'ms-deque-min', name: 'Sliding window minimum', text: 'Increasing deque, front is min.' },
    ],
    edgeCases: ['k = 0 or k > n → invalid; return [].', 'All equal → first element stays until expiry.', 'Strictly increasing → deque shrinks to one.'],
    jsCaveats: ['Avoid shift(); use head pointer.', 'Expiry check: `deque[head] <= i - k`, not `i - k < deque[head]`.'],
    complexity: { time: 'O(n)', space: 'O(k)', aux: 'O(k)', explanation: 'Each index enters and leaves the deque once.' },
    bruteForce: { time: 'O(nk)', space: 'O(1)', note: 'Per-window scan.' },
    commonMistakes: [
      { title: 'Using shift()', detail: 'O(n) per operation; use head pointer instead.' },
      { title: 'Wrong expiry check', detail: 'Use `<=` and compare against `i - k`.' },
    ],
    interviewQuestions: [
      { level: 'Hard', title: 'Sliding Window Maximum', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
      { level: 'Medium', title: 'Sliding Window Median', url: 'https://leetcode.com/problems/sliding-window-median/' },
    ],
    quickRevision: ['Decreasing deque.', 'Head pointer for front.', 'Pop back while smaller.', 'Front is max.'],
  },

  // 12. MONOTONIC STACK ON LINKED LIST (normalized array + index stack)
  {
    id: 'ms-linked-list',
    patternId: 'monotonic-stack',
    title: 'Remove Nodes From Linked List',
    subtitle: 'Filter Dominated Nodes',
    name: 'Monotonic Stack on Linked List',
    type: 'remove-nodes-linked-list',
    difficulty: 'Medium',
    description: 'Remove nodes that have a greater node somewhere to their right using a decreasing stack.',
    coreConcept: {
      what: 'Traverse the list once with a decreasing stack of indices; pop smaller nodes when a greater value arrives; rebuild from the stack.',
      why: 'Brute-force would re-scan the list for each node. Stack-based single pass is O(n).',
      when: 'Linked-list problems involving nearest greater/smaller resolution; remove-node problems.',
      properties: ['Stack of indices, decreasing values.', 'Pop smaller nodes on arrival of greater.', 'Rebuild by reversing the stack.'],
    },
    patternRecognition: {
      clues: ['"Remove nodes from linked list"', '"Remove nodes with a greater node to their right"'],
      inputs: ['Singly linked list'],
      constraints: ['O(n) expected'],
    },
    inputSignals: ['Linked list with values; removal based on lookahead.'],
    outputSignals: ['Head of modified list.'],
    constraintSignals: ['O(n²) per-node scan too slow.'],
    intuition: [
      { order: 1, label: 'Input shape', text: 'Singly linked list; we delete nodes dominated by a later greater node.' },
      { order: 2, label: 'Output shape', text: 'Head of the modified list.' },
      { order: 3, label: 'Brute force', text: 'For each node, traverse right to check for a greater → O(n²).' },
      { order: 4, label: 'Bottleneck', text: 'Repeated forward scans; each node compares with the whole suffix.' },
      { order: 5, label: 'Key insight', text: 'Decreasing stack of indices; when current > top value, pop top (it is removed). Push current. Finally rebuild.' },
      { order: 6, label: 'State', text: 'Stack of indices, decreasing values.' },
      { order: 7, label: 'Dry run', text: '[5,2,13,3,8] → push 0(5),1(2); 13 pops 1,0 → stack [2]; 3 push [2,3]; 8 pops 3 → [2,4]. Rebuild values 13 → 8.' },
      { order: 8, label: 'Template', text: 'for each i: while (stack && array[top] < array[i]) pop; push i; rebuild from stack in reverse.' },
      { order: 9, label: 'Variants', text: 'Remove greater-to-left (traverse right-to-left or reverse list). Strict vs non-strict.' },
      { order: 10, label: 'Edge cases & complexity', text: 'Empty → null. Strictly increasing → only last remains. Strictly decreasing → all kept. O(n) time, O(n) space.' },
      { order: 11, label: 'JS caveat', text: 'When rebuilding, set node.next = null before linking to avoid cycles. Save next pointer before mutating.' },
    ],
    steps: [
      { id: 0, title: 'Push 5', explanation: 'array=[5,2,13,3,8]. i=0 val5. Stack empty → push 0. Stack [0].', state: { array: [5,2,13,3,8], currentIdx: 0, stack: [0], action: 'Push 0 (val 5).' } },
      { id: 1, title: 'Push 2', explanation: 'i=1 val2 <= top5 → no pop. Push 1. Stack [0,1].', state: { array: [5,2,13,3,8], currentIdx: 1, stack: [0,1], action: 'Push 1 (val 2).' } },
      { id: 2, title: '13 pops everything', explanation: 'i=2 val13 > 2 pop 1; >5 pop 0. Push 2. Stack [2].', state: { array: [5,2,13,3,8], currentIdx: 2, stack: [2], action: 'Pop 1, 0. Push 2 (val 13).' } },
      { id: 3, title: 'Push 3', explanation: 'i=3 val3 <= 13 → no pop. Push 3. Stack [2,3].', state: { array: [5,2,13,3,8], currentIdx: 3, stack: [2,3], action: 'Push 3 (val 3).' } },
      { id: 4, title: '8 pops 3', explanation: 'i=4 val8 > 3 pop 3; 8 <= 13 stop. Push 4. Stack [2,4]. Rebuild: 13 → 8.', state: { array: [5,2,13,3,8], currentIdx: 4, stack: [2,4], action: 'Pop 3. Push 4. End.', found: true } },
    ],
    template: `function removeNodes(head) {
  if (!head) return null;
  const stack = [];
  let current = head;
  while (current) {
    while (stack.length && stack[stack.length - 1].val < current.val) stack.pop();
    stack.push(current);
    current = current.next;
  }
  let newHead = stack.pop();
  newHead.next = null;
  while (stack.length) {
    const node = stack.pop();
    node.next = newHead;
    newHead = node;
  }
  return newHead;
}`,
    javaCode: `import java.util.*;
public class RemoveNodesFromLinkedList {
    public ListNode removeNodes(ListNode head) {
        if (head == null) return null;
        Deque<ListNode> stack = new ArrayDeque<>();
        ListNode cur = head;
        while (cur != null) {
            while (!stack.isEmpty() && stack.peek().val < cur.val) stack.pop();
            stack.push(cur);
            cur = cur.next;
        }
        ListNode newHead = stack.pop();
        newHead.next = null;
        while (!stack.isEmpty()) {
            ListNode node = stack.pop();
            node.next = newHead;
            newHead = node;
        }
        return newHead;
    }
}`,
    javaExplanation: [
      { line: 'while (!stack.isEmpty() && stack.peek().val < cur.val) stack.pop();', note: 'Current value dominates smaller nodes to its left → remove them.' },
      { line: 'ListNode newHead = stack.pop();', note: 'First node of the new list.' },
      { line: 'while (!stack.isEmpty()) { ... }', note: 'Rebuild by popping and prepending; preserves original relative order.' },
    ],
    implementations: {
      javascript: `function removeNodes(head) {
  if (!head) return null;
  const stack = [];
  let current = head;
  while (current) {
    while (stack.length && stack[stack.length - 1].val < current.val) stack.pop();
    stack.push(current);
    current = current.next;
  }
  let newHead = stack.pop();
  newHead.next = null;
  while (stack.length) {
    const node = stack.pop();
    node.next = newHead;
    newHead = node;
  }
  return newHead;
}`,
      java: `import java.util.*;
class Solution {
    public ListNode removeNodes(ListNode head) {
        if (head == null) return null;
        Deque<ListNode> stack = new ArrayDeque<>();
        ListNode cur = head;
        while (cur != null) {
            while (!stack.isEmpty() && stack.peek().val < cur.val) stack.pop();
            stack.push(cur);
            cur = cur.next;
        }
        ListNode newHead = stack.pop();
        newHead.next = null;
        while (!stack.isEmpty()) {
            ListNode node = stack.pop();
            node.next = newHead;
            newHead = node;
        }
        return newHead;
    }
}`,
      python: `class Solution:
    def removeNodes(self, head):
        if not head: return None
        stack = []
        cur = head
        while cur:
            while stack and stack[-1].val < cur.val: stack.pop()
            stack.append(cur)
            cur = cur.next
        new_head = stack.pop()
        new_head.next = None
        while stack:
            node = stack.pop()
            node.next = new_head
            new_head = node
        return new_head`,
      cpp: `#include <stack>
using namespace std;
class Solution {
public:
    ListNode* removeNodes(ListNode* head) {
        if (!head) return nullptr;
        stack<ListNode*> st;
        ListNode* cur = head;
        while (cur) {
            while (!st.empty() && st.top()->val < cur->val) st.pop();
            st.push(cur);
            cur = cur->next;
        }
        ListNode* newHead = st.top(); st.pop();
        newHead->next = nullptr;
        while (!st.empty()) {
            ListNode* node = st.top(); st.pop();
            node->next = newHead;
            newHead = node;
        }
        return newHead;
    }
};`,
      pseudocode: `IF head is null: RETURN null
stack ← empty
cur ← head
WHILE cur != null:
  WHILE stack not empty AND stack.top.val < cur.val: pop
  push(cur)
  cur ← cur.next
newHead ← pop(stack)
newHead.next ← null
WHILE stack not empty:
  node ← pop(stack)
  node.next ← newHead
  newHead ← node
RETURN newHead`,
    },
    variants: [
      { id: 'ms-ll-right', name: 'Remove nodes with greater node to the right', text: 'As shown.' },
      { id: 'ms-ll-left', name: 'Remove nodes with greater node to the left', text: 'Reverse the list first or traverse right-to-left.' },
    ],
    edgeCases: ['Empty → null.', 'Strictly increasing → only last remains.', 'Strictly decreasing → all kept.'],
    jsCaveats: ['Set node.next = null before linking during rebuild.', 'Save next pointer before mutating during traversal.'],
    complexity: { time: 'O(n)', space: 'O(n)', aux: 'O(n)', explanation: 'Each node pushed and popped once.' },
    bruteForce: { time: 'O(n²)', space: 'O(1)', note: 'Scan rest of list per node.' },
    commonMistakes: [
      { title: 'Forgetting to null out the tail', detail: 'Unlinked node keeps old next pointer → cycles in output.' },
      { title: 'Losing next reference', detail: 'Save `current.next` before popping/mutating.' },
    ],
    interviewQuestions: [
      { level: 'Medium', title: 'Remove Nodes From Linked List', url: 'https://leetcode.com/problems/remove-nodes-from-linked-list/' },
      { level: 'Medium', title: 'Reverse Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' },
    ],
    quickRevision: ['Decreasing stack.', 'Pop smaller on greater arrival.', 'Rebuild by prepending.', 'Set tail.next = null.'],
  },
];

// ============================================================
// PATTERN OVERVIEW (comparison keys fixed: aspect, when, time, space)
// ============================================================

export const monotonicStackOverview = {
  id: 'monotonic-stack',
  title: 'Monotonic Stack',
  subtitle: 'Find next greater/smaller elements in O(N) time',
  introduction:
    'A Monotonic Stack keeps its elements in strictly or non-strictly increasing/decreasing order. '
    + 'When a new element breaks that order, we pop until the invariant is restored. '
    + 'Each popped element has just found its boundary — the current element. '
    + 'The same mechanism extends to deques (sliding-window extrema) and linked-list filtering.',
  coreConcept: {
    what: 'A stack (or deque) whose elements are maintained monotonically; pops reveal each element’s boundary.',
    why: 'Naive nearest-greater/smaller scans are O(n²). A monotonic stack eliminates dominated candidates so each element is pushed and popped at most once, giving O(n).',
    when: 'Next/previous greater/smaller element, span/distance queries, histogram area, trapped water, subarray contribution sums, sliding-window extrema, linked-list filtering.',
  },
  whenToUse: [
    'You need the nearest element satisfying a comparison (greater/smaller) on the left or right.',
    'The answer for each element is determined by a boundary element.',
    'Dominated elements can be discarded without affecting future answers.',
    'You see “next greater”, “previous smaller”, “span”, “histogram”, “trapping water”, “subarray contribution”, “sliding window max”, or “remove nodes”.',
  ],
  recognitionClues: [
    '“Next greater element” / “next smaller element”',
    '“Previous greater” / “previous smaller”',
    '“How many days until a warmer temperature?”',
    '“Online stock span”',
    '“Largest rectangle in histogram”',
    '“Trapping rain water”',
    '“Sum of subarray minimums” / “sum of subarray ranges”',
    '“Sliding window maximum” / “sliding window minimum”',
    '“Remove nodes from linked list”',
  ],
  importantProperties: [
    'Store indices, not values, unless the problem explicitly needs only values.',
    'Decreasing stack → next/previous greater. Increasing stack → next/previous smaller.',
    'Left-to-right traversal resolves right-side boundaries; right-to-left resolves left-side boundaries.',
    'A sentinel (0 for histogram, -Infinity for maximum) can force final resolution.',
    'A deque (head pointer in JS) extends the pattern to sliding-window extrema.',
    'Amortised O(n) time, O(n) space (O(k) for deque).',
  ],
  comparison: [
    { aspect: 'Next Greater (NGE)', when: 'Find first larger element to the right', time: 'O(n)', space: 'O(n)', subpattern: 'Next Greater Element', direction: 'right', stackOrder: 'decreasing' },
    { aspect: 'Next Smaller (NSE)', when: 'Find first smaller element to the right', time: 'O(n)', space: 'O(n)', subpattern: 'Next Smaller Element', direction: 'right', stackOrder: 'increasing' },
    { aspect: 'Previous Greater (PGE)', when: 'Find nearest greater element to the left', time: 'O(n)', space: 'O(n)', subpattern: 'Previous Greater Element', direction: 'left', stackOrder: 'decreasing (R→L)' },
    { aspect: 'Previous Smaller (PSE)', when: 'Find nearest smaller element to the left', time: 'O(n)', space: 'O(n)', subpattern: 'Previous Smaller Element', direction: 'left', stackOrder: 'increasing (R→L)' },
    { aspect: 'Circular Next Greater', when: 'Next greater with wrap-around', time: 'O(n)', space: 'O(n)', subpattern: 'Circular Next Greater', direction: 'wrap', stackOrder: 'decreasing (2n)' },
    { aspect: 'Daily Temperatures', when: 'Distance to next warmer day', time: 'O(n)', space: 'O(n)', subpattern: 'Daily Temperatures', direction: 'right', stackOrder: 'decreasing' },
    { aspect: 'Online Stock Span', when: 'Consecutive days price <= today', time: 'O(n) amortised', space: 'O(n)', subpattern: 'Online Stock Span', direction: 'online', stackOrder: 'decreasing' },
    { aspect: 'Largest Rectangle', when: 'Max histogram rectangle area', time: 'O(n)', space: 'O(n)', subpattern: 'Largest Rectangle', direction: 'both', stackOrder: 'increasing' },
    { aspect: 'Trapping Rain Water', when: 'Total trapped water in valleys', time: 'O(n)', space: 'O(n)', subpattern: 'Trapping Rain Water', direction: 'both', stackOrder: 'decreasing' },
    { aspect: 'Subarray Contribution', when: 'Sum of subarray min/max/ranges', time: 'O(n)', space: 'O(n)', subpattern: 'Sum of Subarray Minimums', direction: 'both', stackOrder: 'increasing' },
    { aspect: 'Sliding Window Maximum', when: 'Max in each window of size k', time: 'O(n)', space: 'O(k)', subpattern: 'Sliding Window Maximum', direction: 'window', stackOrder: 'decreasing deque' },
    { aspect: 'Linked List Filter', when: 'Remove nodes with greater to right', time: 'O(n)', space: 'O(n)', subpattern: 'Remove Nodes From Linked List', direction: 'right', stackOrder: 'decreasing' },
  ],
  commonMistakes: [
    { title: 'Using values instead of indices', detail: 'Distances, widths, and positions require indices. Always push the index unless the problem is purely value-based.' },
    { title: 'Forgetting strict vs non-strict comparisons', detail: 'Decide whether equal values should pop. Stock Span uses <=; Daily Temperatures uses >. For contribution sums, use strict on one side and non-strict on the other.' },
    { title: 'Using shift() on a deque', detail: 'In JavaScript, Array.prototype.shift() is O(n). Use a head pointer for monotonic deque problems like Sliding Window Maximum.' },
    { title: 'Forgetting the sentinel in histogram problems', detail: 'Largest Rectangle needs a 0 at the end to pop remaining bars. Without it, increasing arrays leave unresolved bars.' },
    { title: 'Losing the tail in linked-list rebuild', detail: 'Set node.next = null before linking; otherwise the old next pointer creates cycles or stale tails.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Next Greater Element I', url: 'https://leetcode.com/problems/next-greater-element-i/' },
    { level: 'Medium', title: 'Next Greater Element II', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
    { level: 'Medium', title: 'Daily Temperatures', url: 'https://leetcode.com/problems/daily-temperatures/' },
    { level: 'Medium', title: 'Online Stock Span', url: 'https://leetcode.com/problems/online-stock-span/' },
    { level: 'Medium', title: 'Sum of Subarray Minimums', url: 'https://leetcode.com/problems/sum-of-subarray-minimums/' },
    { level: 'Medium', title: 'Sum of Subarray Ranges', url: 'https://leetcode.com/problems/sum-of-subarray-ranges/' },
    { level: 'Medium', title: 'Remove Nodes From Linked List', url: 'https://leetcode.com/problems/remove-nodes-from-linked-list/' },
    { level: 'Hard', title: 'Largest Rectangle in Histogram', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
    { level: 'Hard', title: 'Trapping Rain Water', url: 'https://leetcode.com/problems/trapping-rain-water/' },
    { level: 'Hard', title: 'Sliding Window Maximum', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
    { level: 'Hard', title: 'Maximal Rectangle', url: 'https://leetcode.com/problems/maximal-rectangle/' },
    { level: 'Hard', title: 'Maximum of Minimum for Every Window Size', url: 'https://leetcode.com/problems/maximum-of-minimum-for-every-window-size/' },
  ],
};

// ============================================================
// PROBLEMS (separate from subpatterns)
// ============================================================

export const monotonicStackProblems = [
  { subpatternId: 'ms-next-greater', leetcode: ['496', '503'], slug: 'next-greater-element' },
  { subpatternId: 'ms-next-smaller', leetcode: ['1475'], slug: 'next-smaller-element' },
  { subpatternId: 'ms-previous-greater', leetcode: ['456', '962'], slug: 'previous-greater-element' },
  { subpatternId: 'ms-previous-smaller', leetcode: ['907', '901'], slug: 'previous-smaller-element' },
  { subpatternId: 'ms-circular', leetcode: ['503'], slug: 'circular-next-greater' },
  { subpatternId: 'ms-daily-temperatures', leetcode: ['739'], slug: 'daily-temperatures' },
  { subpatternId: 'ms-stock-span', leetcode: ['901'], slug: 'online-stock-span' },
  { subpatternId: 'ms-largest-rectangle', leetcode: ['84', '85'], slug: 'largest-rectangle-in-histogram' },
  { subpatternId: 'ms-trapping-rain-water', leetcode: ['42', '407'], slug: 'trapping-rain-water' },
  { subpatternId: 'ms-contribution', leetcode: ['907', '2104'], slug: 'sum-of-subarray-minimums' },
  { subpatternId: 'ms-deque', leetcode: ['239'], slug: 'sliding-window-maximum' },
  { subpatternId: 'ms-linked-list', leetcode: ['2487', '206'], slug: 'remove-nodes-from-linked-list' },
];

// Legacy exports
export const nextGreaterElement = monotonicStackSubPatterns.find(p => p.id === 'ms-next-greater');
export const dailyTemperatures = monotonicStackSubPatterns.find(p => p.id === 'ms-daily-temperatures');
export const largestRectangle = monotonicStackSubPatterns.find(p => p.id === 'ms-largest-rectangle');
export const trappingRainWater = monotonicStackSubPatterns.find(p => p.id === 'ms-trapping-rain-water');
export const circularNextGreater = monotonicStackSubPatterns.find(p => p.id === 'ms-circular');
export const stockSpan = monotonicStackSubPatterns.find(p => p.id === 'ms-stock-span');