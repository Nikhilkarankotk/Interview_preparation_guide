import { attachImplementations } from './attachImplementations';

// ============================================================
// LINEAR RECURSION — Factorial
// ============================================================
export const linearRecursion = {
  id: 'linear-recursion',
  patternId: 'recursion',
  title: 'Linear Recursion',
  subtitle: 'The Call Stack',
  type: 'linear-recursion',
  difficulty: 'Easy',

  // ── ENHANCED: Aligned with Striver A2Z "Step 1.5 Learn Basic Recursion" ──
  // Striver's basic recursion set includes print N times, print 1..N, print N..1,
  // sum of first N, factorial of N, reverse an array, palindrome check, Fibonacci.
  // LeetCode's recursion guide classifies this as "TYPE 1 — LINEAR RECURSION:
  // one call per level (arrays, linked lists)" with two sub-patterns based on
  // WHERE the work happens: HEAD (work before recursive call) and TAIL
  // (work after recursive call returns).
  coreConcept: {
    what: 'A function that calls itself exactly once per execution, creating a single chain of calls.',
    why: 'It is the simplest form of recursion and perfectly models the call stack (LIFO). Each call waits for the next one to finish. Mental model: "trust the smaller call" — assume factorial(n-1) works perfectly, then multiply by n. This "Leap of Faith" is the key to thinking recursively without tracing every frame.',
    when: 'Calculating factorials, summing N numbers, traversing a linked list, or any problem with a clear "do this, then move to the next" structure.',
    properties: [
      'Base case stops the recursion.',
      'Recursive case moves closer to the base case by exactly one step.',
      'Space complexity is O(N) due to the call stack.',
      'Two sub-patterns: HEAD recursion (work before the call) and TAIL recursion (work after the call, often with an accumulator).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Calculate the factorial" — Striver basic recursion problem.',
      '"Sum of first N numbers" — Striver basic recursion problem.',
      '"Print 1 to N" / "Print N to 1" — classic head vs tail recursion distinction.',
      'A problem that can be reduced by 1 step at a time.',
      'A linked list or array where you process one element and recurse on the rest.',
    ],
    inputs: ['Integer N', 'Array / String / Linked List'],
    constraints: [
      'O(N) time and O(N) space for standard linear recursion.',
      'Tail recursion with an accumulator can be O(1) space in languages with tail-call optimization — but JavaScript engines do NOT reliably optimize tail calls.',
    ],
  },

  // ── ENHANCED: n = 10, deeper call stack trace ──
  steps: [
    {
      id: 0,
      title: 'Initial Call: fact(10)',
      explanation:
        'We call factorial(10). The function is pushed onto the call stack and becomes active. WHY: The stack keeps track of where we are in the program. Since it is the first call, the stack has only one frame. Leap of Faith: assume fact(9) will return the correct result.',
      state: {
        callStack: [{ name: 'fact(10)', returnValue: null, status: 'active' }],
        currentAction: 'Call fact(10)',
        result: null,
        action: 'fact(10) starts.',
      },
    },
    {
      id: 1,
      title: 'Descend: fact(10) → fact(9) → fact(8)',
      explanation:
        'fact(10) needs 9! to compute 10 × 9!. It pauses and calls fact(9). fact(9) pauses and calls fact(8). Three frames are on the stack. WHY: Each function cannot finish until the smaller subproblem is solved. The chain descends one step at a time — this is the defining "linear" property.',
      state: {
        callStack: [
          { name: 'fact(10)', returnValue: null, status: 'paused' },
          { name: 'fact(9)', returnValue: null, status: 'paused' },
          { name: 'fact(8)', returnValue: null, status: 'active' },
        ],
        currentAction: 'Call fact(8)',
        result: null,
        action: 'Stack depth = 3.',
      },
    },
    {
      id: 2,
      title: 'Descend Further: fact(7) → fact(6) → fact(5)',
      explanation:
        'The chain continues: fact(8) → fact(7) → fact(6) → fact(5). Six frames are on the stack. WHY: Each call pauses the current frame and pushes a new one. This is the O(N) space cost of linear recursion.',
      state: {
        callStack: [
          { name: 'fact(10)', returnValue: null, status: 'paused' },
          { name: 'fact(9)', returnValue: null, status: 'paused' },
          { name: 'fact(8)', returnValue: null, status: 'paused' },
          { name: 'fact(7)', returnValue: null, status: 'paused' },
          { name: 'fact(6)', returnValue: null, status: 'paused' },
          { name: 'fact(5)', returnValue: null, status: 'active' },
        ],
        currentAction: 'Call fact(5)',
        result: null,
        action: 'Stack depth = 6.',
      },
    },
    {
      id: 3,
      title: 'Base Case Hit: fact(1) Returns 1',
      explanation:
        'fact(2) pauses and calls fact(1). fact(1) hits the base case (n <= 1). It returns 1 immediately. WHY: We cannot break down the problem any further. The recursion stops here and begins to unwind. Ten frames were on the stack at the deepest point.',
      state: {
        callStack: [
          { name: 'fact(10)', returnValue: null, status: 'paused' },
          { name: 'fact(9)', returnValue: null, status: 'paused' },
          { name: 'fact(8)', returnValue: null, status: 'paused' },
          { name: 'fact(7)', returnValue: null, status: 'paused' },
          { name: 'fact(6)', returnValue: null, status: 'paused' },
          { name: 'fact(5)', returnValue: null, status: 'paused' },
          { name: 'fact(4)', returnValue: null, status: 'paused' },
          { name: 'fact(3)', returnValue: null, status: 'paused' },
          { name: 'fact(2)', returnValue: null, status: 'paused' },
          { name: 'fact(1)', returnValue: 1, status: 'returning' },
        ],
        currentAction: 'fact(1) returns 1',
        result: null,
        action: 'Base case reached at depth 10.',
      },
    },
    {
      id: 4,
      title: 'Unwind: fact(2) → fact(3) → fact(4)',
      explanation:
        'fact(1) pops. fact(2) resumes: 2 × 1 = 2. fact(2) pops. fact(3) resumes: 3 × 2 = 6. fact(3) pops. fact(4) resumes: 4 × 6 = 24. WHY: Each paused frame receives its child\'s return value and performs the combine step (multiplication). The "trust" placed in the child is now cashed in.',
      state: {
        callStack: [
          { name: 'fact(10)', returnValue: null, status: 'paused' },
          { name: 'fact(9)', returnValue: null, status: 'paused' },
          { name: 'fact(8)', returnValue: null, status: 'paused' },
          { name: 'fact(7)', returnValue: null, status: 'paused' },
          { name: 'fact(6)', returnValue: null, status: 'paused' },
          { name: 'fact(5)', returnValue: null, status: 'paused' },
          { name: 'fact(4)', returnValue: 24, status: 'returning' },
        ],
        currentAction: 'fact(4) returns 24',
        result: null,
        action: 'Unwinding through 2, 3, 4.',
      },
    },
    {
      id: 5,
      title: 'Unwind: fact(5) → fact(6) → fact(7)',
      explanation:
        'fact(5): 5 × 24 = 120. fact(6): 6 × 120 = 720. fact(7): 7 × 720 = 5040. The stack shrinks by three frames.',
      state: {
        callStack: [
          { name: 'fact(10)', returnValue: null, status: 'paused' },
          { name: 'fact(9)', returnValue: null, status: 'paused' },
          { name: 'fact(8)', returnValue: null, status: 'paused' },
          { name: 'fact(7)', returnValue: 5040, status: 'returning' },
        ],
        currentAction: 'fact(7) returns 5040',
        result: null,
        action: 'Unwinding through 5, 6, 7.',
      },
    },
    {
      id: 6,
      title: 'Unwind: fact(8) → fact(9) → fact(10)',
      explanation:
        'fact(8): 8 × 5040 = 40320. fact(9): 9 × 40320 = 362880. fact(10): 10 × 362880 = 3628800. The stack is now empty.',
      state: {
        callStack: [
          { name: 'fact(10)', returnValue: 3628800, status: 'returning' },
        ],
        currentAction: 'fact(10) returns 3628800',
        result: null,
        action: 'Unwinding through 8, 9, 10.',
      },
    },
    {
      id: 7,
      title: 'Final Result: 3628800',
      explanation:
        'fact(10) returns 3628800. The stack is empty. 10! = 3,628,800. WHY: Each frame did exactly one multiplication on the way back up — ten multiplications total.',
      state: {
        callStack: [],
        currentAction: 'fact(10) returns 3628800',
        result: 3628800,
        action: 'Result: 3628800',
        found: true,
      },
    },
  ],

  // ── ENHANCED: JavaScript implementations (standard + tail-recursive) ──
  jsCode: `// JavaScript — standard linear recursion (head recursion)
function factorial(n) {
  if (n <= 1) return 1;        // base case
  return n * factorial(n - 1); // recursive case (work AFTER the call)
}

// JavaScript — tail-recursive version with accumulator
// The recursive call is the LAST operation — no work remains after it.
// This is the "TAIL RECURSION" sub-pattern from LeetCode's guide.
function factorialTail(n, acc = 1) {
  if (n <= 1) return acc;
  return factorialTail(n - 1, acc * n);
}

// JavaScript — head recursion: print 1..N (work AFTER the call)
function print1ToN(n) {
  if (n === 0) return;
  print1ToN(n - 1);   // recurse first
  console.log(n);      // work after — prints in ascending order
}

// JavaScript — tail recursion: print N..1 (work BEFORE the call)
function printNTo1(n) {
  if (n === 0) return;
  console.log(n);      // work first
  printNTo1(n - 1);   // recurse after — prints in descending order
}`,

  pseudocode: `FACTORIAL(n):
  IF n <= 1: RETURN 1
  RETURN n * FACTORIAL(n - 1)`,
  implementations: {
    js: `// JavaScript — standard linear recursion
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
    java: `public class Factorial {
    public int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
}`,
    python: `class Solution:
    def factorial(self, n: int) -> int:
        if n <= 1:
            return 1
        return n * self.factorial(n - 1)`,
    cpp: `class Solution {
public:
    long long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
};`,
  },

  jsExplanation: [
    { line: 'if (n <= 1) return 1;', note: 'The base case stops the recursion. Without it, we get a RangeError: Maximum call stack size exceeded.' },
    { line: 'return n * factorial(n - 1);', note: 'The function calls itself with a smaller input, gradually moving toward the base case. This is HEAD recursion — the multiplication happens AFTER the recursive call returns.' },
    { line: 'return factorialTail(n - 1, acc * n);', note: 'TAIL recursion: the recursive call is the last operation. The accumulator carries the partial result. JavaScript engines do NOT reliably optimize tail calls, so this still uses O(N) stack — but the pattern is conceptually important and works in languages that do optimize.' },
    { line: 'print1ToN(n - 1); console.log(n);', note: 'HEAD recursion: work after the call → prints 1, 2, 3, ..., N in ascending order. The order of "work" vs "call" determines the output order.' },
  ],

  javaExplanation: [
    { line: 'if (n <= 1) return 1;', note: 'The base case stops the recursion. Without it, we get a StackOverflowError.' },
    { line: 'return n * factorial(n - 1);', note: 'The function calls itself with a smaller input, gradually moving toward the base case.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'We make N recursive calls. The call stack holds N frames at the deepest point. Tail recursion with an accumulator can be O(1) space in languages with tail-call optimization, but JavaScript does not reliably optimize tail calls — both versions use O(N) stack.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'An iterative loop would use O(1) space, but recursion is often cleaner to read. For very large N (> ~10⁴), the iterative version is mandatory in JavaScript.',
  },

  commonMistakes: [
    { title: 'Missing Base Case', detail: 'Forgetting the `if (n <= 1)` check will cause infinite recursion and a RangeError: Maximum call stack size exceeded.' },
    { title: 'Confusing head and tail recursion', detail: 'Head recursion does work BEFORE the call (prints N..1); tail recursion does work AFTER the call (prints 1..N). The order of output is the tell.' },
    { title: 'Assuming JavaScript optimizes tail calls', detail: 'ES6 includes tail-call optimization in the spec, but V8 (Node, Chrome) does not implement it. A "tail-recursive" JS function still uses O(N) stack.' },
  ],

  // ── ENHANCED: Striver A2Z basic recursion problems + LeetCode ──
  interviewQuestions: [
    { level: 'Easy', title: 'Factorial Trailing Zeroes', url: 'https://leetcode.com/problems/factorial-trailing-zeroes/' },
    { level: 'Easy', title: 'Sum of All Odd Length Subarrays', url: 'https://leetcode.com/problems/sum-of-all-odd-length-subarrays/' },
    { level: 'Easy', title: 'Reverse String', url: 'https://leetcode.com/problems/reverse-string/' },
    { level: 'Easy', title: 'Reverse Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' },
    { level: 'Easy', title: 'Fibonacci Number', url: 'https://leetcode.com/problems/fibonacci-number/' },
  ],

  quickRevision: [
    'Base case returns immediately.',
    'Recursive case calls self with smaller input.',
    'HEAD recursion: work BEFORE the call.',
    'TAIL recursion: work AFTER the call (accumulator).',
    'O(N) time and space; JS does not optimize tail calls.',
  ],
};

// ============================================================
// TREE RECURSION — Fibonacci
// ============================================================
export const treeRecursion = {
  id: 'tree-recursion',
  patternId: 'recursion',
  title: 'Tree Recursion',
  subtitle: 'Branching Paths',
  type: 'tree-recursion',
  difficulty: 'Medium',

  // ── ENHANCED: Aligned with Striver A2Z (Fibonacci is a basic recursion problem) ──
  // and LeetCode's guide: "TYPE 2 — TREE RECURSION: two or more calls per level
  // (binary trees)". The key insight from the recursion cheat sheet is the
  // three-step template: base case → branch into sub-paths → combine.
  coreConcept: {
    what: 'A function that calls itself multiple times per execution, creating a branching tree of calls.',
    why: 'It models problems where you have multiple choices at each step, like generating subsets, permutations, or calculating sequences. Mental model: the call tree is a binary tree — each node branches into two children, and the answer is combined from both subtrees (e.g., addition in Fibonacci).',
    when: 'Fibonacci, tree traversals, generating subsets/permutations, or any problem with overlapping subproblems (which usually leads to DP).',
    properties: [
      'The call stack depth is O(N) (the height of the call tree).',
      'The total number of calls is exponential (O(2^N) for Fibonacci without memoization).',
      'Overlapping subproblems: the same fib(k) is computed many times.',
      'Memoization or bottom-up DP reduces time to O(N) but changes the pattern to DP.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Calculate the Nth Fibonacci number" — Striver basic recursion problem.',
      '"Find all paths" / "Count paths in a grid".',
      'The function branches into two or more calls.',
      'A binary tree traversal — each node has two recursive calls.',
      'Climbing Stairs / way-count problems with branching choices.',
    ],
    inputs: ['Integer N', 'Binary Tree', 'Grid / 2D state space'],
    constraints: [
      'O(2^N) time for naive Fibonacci — memoization is O(N).',
      'O(N) space for the call stack (tree height).',
      'For N > ~40, naive recursion becomes impractically slow; for N > ~10⁴, the call stack overflows in JavaScript.',
    ],
  },

  // ── ENHANCED: fib(5) — 15 calls, full call tree trace ──
  steps: [
    {
      id: 0,
      title: 'Initial Call: fib(5)',
      explanation:
        'We call fib(5). It branches into fib(4) + fib(3). WHY: Tree recursion evaluates the left branch completely before the right branch. Think of the call tree as a binary tree where each node is a function call.',
      state: {
        callStack: [{ name: 'fib(5)', returnValue: null, status: 'active' }],
        currentAction: 'Call fib(5)',
        result: null,
        action: 'fib(5) branches into fib(4) and fib(3).',
      },
    },
    {
      id: 1,
      title: 'Left Branch: fib(5) → fib(4) → fib(3) → fib(2)',
      explanation:
        'fib(5) pauses to evaluate the left branch. fib(4) branches into fib(3) + fib(2). fib(3) branches into fib(2) + fib(1). Four frames on the stack. WHY: Each call pauses and pushes its left child first. The leftmost path reaches fib(2) at depth 3.',
      state: {
        callStack: [
          { name: 'fib(5)', returnValue: null, status: 'paused' },
          { name: 'fib(4)', returnValue: null, status: 'paused' },
          { name: 'fib(3)', returnValue: null, status: 'paused' },
          { name: 'fib(2)', returnValue: null, status: 'active' },
        ],
        currentAction: 'Call fib(2)',
        result: null,
        action: 'Leftmost path reaches fib(2).',
      },
    },
    {
      id: 2,
      title: 'fib(2) Base Cases: fib(1)=1, fib(0)=0 → fib(2)=1',
      explanation:
        'fib(2) calls fib(1) → returns 1. Then calls fib(0) → returns 0. fib(2) adds them: 1 + 0 = 1. fib(2) returns 1. WHY: This is the first "combine" step — both children returned, and the parent merges their results.',
      state: {
        callStack: [
          { name: 'fib(5)', returnValue: null, status: 'paused' },
          { name: 'fib(4)', returnValue: null, status: 'paused' },
          { name: 'fib(3)', returnValue: null, status: 'paused' },
          { name: 'fib(2)', returnValue: 1, status: 'returning' },
        ],
        currentAction: 'fib(2) returns 1',
        result: null,
        action: 'fib(2): 1 + 0 = 1.',
      },
    },
    {
      id: 3,
      title: 'fib(3) Right Branch: fib(1)=1 → fib(3)=2',
      explanation:
        'fib(3) has its left result (fib(2)=1). It now evaluates its right branch: fib(1) → returns 1. fib(3) adds them: 1 + 1 = 2. fib(3) returns 2. WHY: The right branch starts only after the left branch is fully resolved. This is depth-first evaluation.',
      state: {
        callStack: [
          { name: 'fib(5)', returnValue: null, status: 'paused' },
          { name: 'fib(4)', returnValue: null, status: 'paused' },
          { name: 'fib(3)', returnValue: 2, status: 'returning' },
        ],
        currentAction: 'fib(3) returns 2',
        result: null,
        action: 'fib(3): fib(2)+fib(1) = 1+1 = 2.',
      },
    },
    {
      id: 4,
      title: 'fib(4) Right Branch: fib(2) Recomputed → fib(4)=3',
      explanation:
        'fib(4) has its left result (fib(3)=2). It now evaluates its right branch: fib(2) → 1. NOTE: fib(2) was ALREADY computed under fib(3) — this is an overlapping subproblem. fib(4) adds: 2 + 1 = 3. fib(4) returns 3. WHY: This redundant recomputation is why naive tree recursion is O(2^N) and why memoization is needed.',
      state: {
        callStack: [
          { name: 'fib(5)', returnValue: null, status: 'paused' },
          { name: 'fib(4)', returnValue: 3, status: 'returning' },
        ],
        currentAction: 'fib(4) returns 3',
        result: null,
        action: 'fib(4): fib(3)+fib(2) = 2+1 = 3. fib(2) recomputed.',
      },
    },
    {
      id: 5,
      title: 'fib(5) Right Branch: fib(3) Recomputed → fib(5)=5',
      explanation:
        'fib(5) has its left result (fib(4)=3). It now evaluates its right branch: fib(3) → 2. NOTE: fib(3) was already computed under fib(4). fib(5) adds: 3 + 2 = 5. The stack is empty. WHY: The full call tree has 15 calls for fib(5) — the exponential blowup is visible even at this small N.',
      state: {
        callStack: [],
        currentAction: 'fib(5) returns 5',
        result: 5,
        action: 'Result: 5. Total calls: 15.',
        found: true,
      },
    },
  ],

  jsCode: `// JavaScript — naive tree recursion (O(2^N))
function fib(n) {
  if (n <= 1) return n;           // base case: fib(0)=0, fib(1)=1
  return fib(n - 1) + fib(n - 2); // two recursive calls — branching
}

// JavaScript — memoized version (O(N) time, O(N) space)
// This is the standard follow-up: cache overlapping subproblems.
function fibMemo(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n] !== undefined) return memo[n];
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// JavaScript — iterative (O(N) time, O(1) space)
// Avoids call-stack overflow for large N.
function fibIterative(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}`,

  pseudocode: `FIB(n):
  IF n <= 1: RETURN n
  RETURN FIB(n - 1) + FIB(n - 2)`,
  implementations: {
    js: `// JavaScript — naive tree recursion
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
    java: `public class Fibonacci {
    public int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}`,
    python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1:
            return n
        return self.fib(n - 1) + self.fib(n - 2)`,
    cpp: `class Solution {
public:
    int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
};`,
  },

  jsExplanation: [
    { line: 'if (n <= 1) return n;', note: 'Base cases: fib(0) = 0, fib(1) = 1.' },
    { line: 'return fib(n - 1) + fib(n - 2);', note: 'The function calls itself twice, creating a binary tree of calls. The combine step is addition.' },
    { line: 'if (memo[n] !== undefined) return memo[n];', note: 'Memoization caches results in a hash map. Each subproblem is solved once, reducing time from O(2^N) to O(N).' },
    { line: 'for (let i = 2; i <= n; i++) { [a, b] = [b, a + b]; }', note: 'Iterative Fibonacci uses O(1) space and avoids the call stack entirely — essential for N > ~10⁴ in JavaScript.' },
  ],

  javaExplanation: [
    { line: 'if (n <= 1) return n;', note: 'Base cases: fib(0) = 0, fib(1) = 1.' },
    { line: 'return fib(n - 1) + fib(n - 2);', note: 'The function calls itself twice, creating a binary tree of calls.' },
  ],

  complexity: {
    time: 'O(2^N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'The recursion tree has ~2^N nodes. The call stack depth is N (the tree height). Memoization reduces time to O(N) but requires O(N) space for the cache.',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'Memoization (DP) reduces time to O(N) by caching results. Iterative Fibonacci is O(N) time and O(1) space.',
  },

  commonMistakes: [
    { title: 'Not using Memoization', detail: 'If N is large (e.g., 40), the naive recursion will timeout because it recalculates the same subproblems repeatedly. Memoization or iterative DP is required.' },
    { title: 'Stack overflow for large N', detail: 'In JavaScript, fib(10000) will throw RangeError: Maximum call stack size exceeded. Use the iterative version or memoization with an explicit stack for large inputs.' },
    { title: 'Confusing tree recursion with divide & conquer', detail: 'Tree recursion branches into overlapping subproblems (fib(n-1) and fib(n-2) overlap). Divide & conquer splits into independent subproblems (merge sort halves never overlap).' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Fibonacci Number', url: 'https://leetcode.com/problems/fibonacci-number/' },
    { level: 'Easy', title: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/' },
    { level: 'Medium', title: 'Unique Paths', url: 'https://leetcode.com/problems/unique-paths/' },
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Generate Parentheses', url: 'https://leetcode.com/problems/generate-parentheses/' },
  ],

  quickRevision: [
    'Multiple recursive calls per execution.',
    'Call tree is exponential: O(2^N) for Fibonacci.',
    'Overlapping subproblems → memoization gives O(N).',
    'Iterative version avoids stack overflow in JS.',
    'Tree recursion ≠ divide & conquer (overlap vs independence).',
  ],
};

// ============================================================
// DIVIDE & CONQUER — Binary Search
// ============================================================
export const divideAndConquer = {
  id: 'divide-and-conquer',
  patternId: 'recursion',
  title: 'Divide & Conquer',
  subtitle: 'Divide, Solve, Combine',
  type: 'divide-and-conquer',
  difficulty: 'Medium',

  // ── ENHANCED: Aligned with Striver A2Z (Merge Sort in Step 2, Binary Search
  // in Step 6) and LeetCode's guide: "TYPE 3 — DIVIDE & CONQUER: split in half,
  // solve each, merge results." The template from the recursion cheat sheet:
  // base case → divide → conquer (recurse independently) → combine.
  coreConcept: {
    what: 'Divide the problem into smaller, independent subproblems, solve them recursively, and combine their results.',
    why: 'It drastically reduces time complexity (O(N) → O(log N) for Binary Search; O(N²) → O(N log N) for Merge Sort). Mental model: "divide the array in half, trust both halves to solve themselves, then merge their answers." The subproblems are INDEPENDENT — no overlap.',
    when: 'Binary Search, Merge Sort, Quick Sort, or when a problem can be split into independent chunks whose answers combine.',
    properties: [
      'The subproblems are independent — no overlapping work (unlike tree recursion).',
      'Requires a combine step (which may be trivial, as in Binary Search, or non-trivial, as in Merge Sort).',
      'Time is O(log N) for Binary Search or O(N log N) for Merge Sort.',
      'Recursion depth is O(log N) for balanced splits.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Sorted array" — Binary Search prerequisite.',
      '"Split the array in half" — Merge Sort / Quick Sort.',
      'The problem can be solved by combining solutions to independent smaller parts.',
      'Striver A2Z places Merge Sort in Step 2 (Sorting) and Binary Search in Step 6.',
      'A "search on answer" problem — binary search on the answer space.',
    ],
    inputs: ['Sorted Array', 'Unsorted Array (for sorting)', 'Integer range (for search-on-answer)'],
    constraints: [
      'O(log N) for Binary Search; O(N log N) for Merge Sort.',
      'Recursion depth is O(log N) — much safer than linear recursion for large N.',
      'JavaScript\'s Array.sort() is O(N log N) but uses a different algorithm internally.',
    ],
  },

  // ── ENHANCED: Larger array [1, 3, 5, 7, 9, 11, 13, 15, 17, 19], target = 13 ──
  steps: [
    {
      id: 0,
      title: 'Initial Call: bs(0, 9) — Mid = 4 (Value 9)',
      explanation:
        'Search for 13 in [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]. Left=0, Right=9. Mid = (0+9)/2 = 4. Value at index 4 is 9. Target 13 > 9 → discard the left half [1,3,5,7,9] and recurse on the right half. WHY: Binary Search halves the search space at every step — 10 elements become 5.',
      state: {
        callStack: [{ name: 'bs(0,9)', returnValue: null, status: 'active' }],
        currentAction: 'Check mid=4 (9 < 13) → go right',
        result: null,
        action: 'Mid is 9. Discard left half.',
      },
    },
    {
      id: 1,
      title: 'Divide: bs(5, 9) — Mid = 7 (Value 15)',
      explanation:
        'New range [5, 9]: elements [11, 13, 15, 17, 19]. Mid = (5+9)/2 = 7. Value at index 7 is 15. Target 13 < 15 → discard the right half [15,17,19] and recurse on the left half. WHY: The search space halves again — 5 elements become 2.',
      state: {
        callStack: [
          { name: 'bs(0,9)', returnValue: null, status: 'paused' },
          { name: 'bs(5,9)', returnValue: null, status: 'active' },
        ],
        currentAction: 'Check mid=7 (15 > 13) → go left',
        result: null,
        action: 'Mid is 15. Discard right half.',
      },
    },
    {
      id: 2,
      title: 'Divide: bs(5, 6) — Mid = 5 (Value 11)',
      explanation:
        'New range [5, 6]: elements [11, 13]. Mid = (5+6)/2 = 5. Value at index 5 is 11. Target 13 > 11 → discard the left half [11] and recurse on the right. New range is [6, 6] — a single element.',
      state: {
        callStack: [
          { name: 'bs(0,9)', returnValue: null, status: 'paused' },
          { name: 'bs(5,9)', returnValue: null, status: 'paused' },
          { name: 'bs(5,6)', returnValue: null, status: 'active' },
        ],
        currentAction: 'Check mid=5 (11 < 13) → go right',
        result: null,
        action: 'Mid is 11. Recurse on [6, 6].',
      },
    },
    {
      id: 3,
      title: 'Found: bs(6, 6) — Value 13 → Return 6',
      explanation:
        'Range [6, 6]: Mid = 6. Value at index 6 is 13. Target 13 == 13 → return index 6. WHY: The base case for "found" is an equality check at the middle. The search terminates in 4 calls instead of scanning 10 elements.',
      state: {
        callStack: [
          { name: 'bs(0,9)', returnValue: null, status: 'paused' },
          { name: 'bs(5,9)', returnValue: null, status: 'paused' },
          { name: 'bs(5,6)', returnValue: null, status: 'paused' },
          { name: 'bs(6,6)', returnValue: 6, status: 'returning' },
        ],
        currentAction: 'Value 13 at index 6. Return 6.',
        result: null,
        action: 'Found target 13 at index 6.',
        found: true,
      },
    },
    {
      id: 4,
      title: 'Unwind: Return 6 Up the Stack',
      explanation:
        'bs(6,6) returns 6. bs(5,6) receives 6 and returns it. bs(5,9) receives 6 and returns it. bs(0,9) receives 6 and returns it. The stack is empty. WHY: Each paused frame simply propagates the found index upward — the combine step is trivial (return the child\'s result unchanged).',
      state: {
        callStack: [],
        currentAction: 'Return 6',
        result: 6,
        action: 'Final result: index 6.',
        found: true,
      },
    },
  ],

  jsCode: `// JavaScript — recursive binary search
function search(nums, target) {
  function binarySearch(left, right) {
    if (left > right) return -1;             // base case: search space empty
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;     // base case: found
    if (nums[mid] < target) {
      return binarySearch(mid + 1, right);    // discard left half
    }
    return binarySearch(left, mid - 1);       // discard right half
  }
  return binarySearch(0, nums.length - 1);
}

// JavaScript — iterative binary search (O(1) space, no call stack)
function searchIterative(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,

  pseudocode: `BINARY_SEARCH(nums, left, right, target):
  IF left > right: RETURN -1
  mid ← left + (right - left) // 2
  IF nums[mid] == target: RETURN mid
  IF nums[mid] < target: RETURN search(mid + 1, right)
  RETURN search(left, mid - 1)`,
  implementations: {
    js: `// JavaScript — recursive binary search
function search(nums, target) {
  function binarySearch(left, right) {
    if (left > right) return -1;
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) return binarySearch(mid + 1, right);
    return binarySearch(left, mid - 1);
  }
  return binarySearch(0, nums.length - 1);
}`,
    java: `public class BinarySearch {
    public int search(int[] nums, int target) {
        return binarySearch(nums, 0, nums.length - 1, target);
    }
    private int binarySearch(int[] nums, int left, int right, int target) {
        if (left > right) return -1;
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) return binarySearch(nums, mid + 1, right, target);
        else return binarySearch(nums, left, mid - 1, target);
    }
}`,
    python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        def binary_search(left, right):
            if left > right:
                return -1
            mid = left + (right - left) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                return binary_search(mid + 1, right)
            return binary_search(left, mid - 1)
        return binary_search(0, len(nums) - 1)`,
    cpp: `#include <vector>
using namespace std;
class Solution {
    int searchRange(vector<int>& nums, int left, int right, int target) {
        if (left > right) return -1;
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) return searchRange(nums, mid + 1, right, target);
        return searchRange(nums, left, mid - 1, target);
    }
public:
    int search(vector<int>& nums, int target) {
        if (nums.empty()) return -1;
        return searchRange(nums, 0, nums.size() - 1, target);
    }
};`,
  },

  jsExplanation: [
    { line: 'if (left > right) return -1;', note: 'Base case: the search space is empty, target not found.' },
    { line: 'const mid = left + Math.floor((right - left) / 2);', note: 'Find the middle point. Use Math.floor for integer division in JavaScript — without it, mid becomes a float and nums[mid] is undefined.' },
    { line: 'return binarySearch(mid + 1, right);', note: 'Conquer the right half. The +1 is crucial — without it, left stays the same and you get infinite recursion.' },
    { line: 'while (left <= right) { ... }', note: 'Iterative version uses O(1) space and avoids the call stack entirely. Preferred for production code.' },
  ],

  javaExplanation: [
    { line: 'if (left > right) return -1;', note: 'Base case: the search space is empty, target not found.' },
    { line: 'int mid = left + (right - left) / 2;', note: 'Find the middle point to divide the space. This avoids overflow compared to (left + right) / 2.' },
    { line: 'return binarySearch(...)', note: 'Conquer the correct half recursively.' },
  ],

  complexity: {
    time: 'O(log N)',
    space: 'O(log N)',
    aux: 'O(log N)',
    explanation: 'The search space halves at each step. The call stack depth is log N. The iterative version is O(1) space.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(1)',
    note: 'Linear search, which checks every element. Binary Search requires a sorted array.',
  },

  commonMistakes: [
    { title: 'Using mid instead of mid+1 / mid-1', detail: 'If you recurse with the same boundaries, you will cause an infinite loop.' },
    { title: 'Forgetting Math.floor in JavaScript', detail: 'JavaScript division produces floats. Without Math.floor, mid becomes a float and nums[mid] is undefined.' },
    { title: 'Applying Binary Search to an unsorted array', detail: 'The algorithm assumes sorted order. Always verify the array is sorted before applying this pattern.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
    { level: 'Medium', title: 'Sort an Array (Merge Sort)', url: 'https://leetcode.com/problems/sort-an-array/' },
    { level: 'Medium', title: 'Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
    { level: 'Medium', title: 'Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
    { level: 'Medium', title: 'Koko Eating Bananas', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
  ],

  quickRevision: [
    'Divide into independent halves.',
    'Solve each half recursively.',
    'Combine results (trivial for BS, merge for MS).',
    'O(log N) or O(N log N).',
    'Use Math.floor for mid in JS.',
  ],
};

// ============================================================
// ATTACH IMPLEMENTATIONS
// ============================================================

attachImplementations(linearRecursion, {
  pseudocode: `FACTORIAL(n):
  IF n <= 1: RETURN 1
  RETURN n * FACTORIAL(n - 1)`,
  python: `class Solution:
    def factorial(self, n: int) -> int:
        if n <= 1:
            return 1
        return n * self.factorial(n - 1)`,
  cpp: `class Solution {
public:
    long long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
};`,
});

attachImplementations(treeRecursion, {
  pseudocode: `FIB(n):
  IF n <= 1: RETURN n
  RETURN FIB(n - 1) + FIB(n - 2)`,
  python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1:
            return n
        return self.fib(n - 1) + self.fib(n - 2)`,
  cpp: `class Solution {
public:
    int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
};`,
});

attachImplementations(divideAndConquer, {
  pseudocode: `BINARY_SEARCH(nums, left, right, target):
  IF left > right: RETURN -1
  mid ← left + (right - left) // 2
  IF nums[mid] == target: RETURN mid
  IF nums[mid] < target: RETURN search(mid + 1, right)
  RETURN search(left, mid - 1)`,
  python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        def binary_search(left, right):
            if left > right:
                return -1
            mid = left + (right - left) // 2
            if nums[mid] == target:
                return mid
            if nums[mid] < target:
                return binary_search(mid + 1, right)
            return binary_search(left, mid - 1)
        return binary_search(0, len(nums) - 1)`,
  cpp: `#include <vector>
using namespace std;
class Solution {
    int searchRange(vector<int>& nums, int left, int right, int target) {
        if (left > right) return -1;
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) return searchRange(nums, mid + 1, right, target);
        return searchRange(nums, left, mid - 1, target);
    }
public:
    int search(vector<int>& nums, int target) {
        if (nums.empty()) return -1;
        return searchRange(nums, 0, nums.size() - 1, target);
    }
};`,
});

// ============================================================
// EXPORTS & OVERVIEW
// ============================================================

export const recursionSubPatterns = [linearRecursion, treeRecursion, divideAndConquer];

export const recursionOverview = {
  id: 'recursion',
  title: 'Recursion',
  subtitle: 'Solving problems by breaking them down',
  introduction:
    'Recursion is a technique where a function calls itself to solve smaller instances of the same problem. It relies on the call stack to remember previous states. Every recursive function must have a base case and a recursive case. Striver\'s A2Z sheet places recursion at the very beginning (Step 1.5: 9 basic problems) and again as a full pattern-wise module (Step 7: 25 problems). LeetCode\'s recursion guide classifies problems into three types — linear, tree, and divide & conquer — and emphasizes the "Leap of Faith" (trust the smaller call) plus three questions: What is the base case? What does one recursive call do? How do I combine the result?',

  coreConcept: {
    what: 'A function calling itself to solve subproblems.',
    why: 'It provides an elegant way to solve complex, self-similar problems like tree traversals, sorting, and combinatorics.',
    when: 'When a problem can be broken down into identical, smaller subproblems.',
  },

  whenToUse: [
    'Trees and graphs (DFS).',
    'Divide and conquer algorithms (Merge Sort, Quick Sort, Binary Search).',
    'Backtracking (Subsets, Permutations).',
    'Linked list / array processing one element at a time.',
    'Problems that can be reduced by exactly one step per call.',
  ],

  recognitionClues: [
    '"Calculate the Nth..." — linear or tree recursion.',
    '"Traverse the tree" — tree recursion.',
    '"Split the array in half" — divide & conquer.',
    '"Find all combinations" — backtracking (a tree-recursion variant).',
    'The problem has a clear "do this, then move to the next" or "branch into choices" structure.',
  ],

  importantProperties: [
    'Base case: stops the recursion.',
    'Recursive case: calls itself with smaller input — must move TOWARD the base case.',
    'Space complexity is O(N) or O(log N) depending on pattern, due to the call stack.',
    'The "Leap of Faith": assume the recursive call works correctly on the smaller problem, then combine.',
    'Head vs tail recursion: does the work happen BEFORE or AFTER the recursive call?',
  ],

  comparison: [
    { aspect: 'Linear', when: 'Factorial, Linked List, Sum N', time: 'O(N)', space: 'O(N)' },
    { aspect: 'Tree', when: 'Fibonacci, DFS, Subsets', time: 'O(2^N) naive; O(N) with DP', space: 'O(N)' },
    { aspect: 'Divide & Conquer', when: 'Binary Search, Merge Sort', time: 'O(log N) or O(N log N)', space: 'O(log N)' },
  ],

  // ── NEW: Scaling notes for large inputs in JavaScript ──
  scalingNotes: {
    title: 'Handling Large Inputs in Interviews (JavaScript)',
    points: [
      'JavaScript engines handle roughly 5,000–30,000 recursive calls before throwing RangeError: Maximum call stack size exceeded. Firefox\'s limit is around 5,000–7,000 frames; V8 (Node/Chrome) is higher but still finite.',
      'Linear recursion on N = 10⁵ will overflow the JS call stack. Use an iterative loop instead — the space drops from O(N) to O(1).',
      'Tree recursion on N = 40 for Fibonacci already takes ~10⁹ calls (seconds to minutes). Memoization or bottom-up DP reduces to O(N). For N > 10⁴, even memoized recursion can overflow — use iterative DP.',
      'Divide & conquer recursion depth is O(log N) — even for N = 10⁹, the stack depth is only ~30. Binary Search is safe for enormous arrays. Merge Sort\'s recursion depth is also O(log N), so it is stack-safe.',
      'JavaScript does NOT reliably optimize tail calls. A "tail-recursive" function still uses O(N) stack. Do not rely on tail-call optimization in production.',
      'When an interviewer asks "what if N is 10⁶?", the expected answer is: linear recursion → iterative; tree recursion → memoization or iterative DP; divide & conquer → already O(log N) depth, safe.',
    ],
  },

  commonMistakes: [
    { title: 'Missing Base Case', detail: 'Leads to infinite recursion and RangeError: Maximum call stack size exceeded.' },
    { title: 'Not Moving Towards Base Case', detail: 'If the recursive call doesn\'t reduce the input size, it will never hit the base case.' },
    { title: 'Confusing tree recursion with divide & conquer', detail: 'Tree recursion branches into overlapping subproblems; divide & conquer splits into independent subproblems. The memoization question separates them.' },
    { title: 'Assuming JS optimizes tail calls', detail: 'ES6 specifies tail-call optimization, but V8 does not implement it. Tail-recursive JS still uses O(N) stack.' },
  ],

  // ── ENHANCED: Striver A2Z + NeetCode + LeetCode problem list ──
  interviewQuestions: [
    { level: 'Easy', title: 'Fibonacci Number', url: 'https://leetcode.com/problems/fibonacci-number/' },
    { level: 'Easy', title: 'Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
    { level: 'Easy', title: 'Reverse Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' },
    { level: 'Easy', title: 'Reverse String', url: 'https://leetcode.com/problems/reverse-string/' },
    { level: 'Medium', title: 'Sort an Array (Merge Sort)', url: 'https://leetcode.com/problems/sort-an-array/' },
    { level: 'Medium', title: 'Pow(x, n)', url: 'https://leetcode.com/problems/powx-n/' },
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Medium', title: 'Permutations', url: 'https://leetcode.com/problems/permutations/' },
    { level: 'Medium', title: 'Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
    { level: 'Medium', title: 'Koko Eating Bananas', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
  ],

  // ── NEW: Pattern triage for recursion ──
  triageGuide: {
    title: '30-Second Recursion Pattern Triage',
    signals: [
      { signal: 'One call per level, reduce by 1?', pattern: 'LINEAR RECURSION — factorial, sum N, linked list' },
      { signal: 'Work before the call → forward order?', pattern: 'HEAD RECURSION (print N..1)' },
      { signal: 'Work after the call → reverse order?', pattern: 'TAIL RECURSION (print 1..N, accumulator)' },
      { signal: 'Two or more calls per level, overlapping subproblems?', pattern: 'TREE RECURSION — Fibonacci, DFS, subsets' },
      { signal: 'Split in half, independent subproblems, combine?', pattern: 'DIVIDE & CONQUER — Binary Search, Merge Sort' },
      { signal: 'Sorted array + find target / boundary?', pattern: 'DIVIDE & CONQUER (Binary Search)' },
      { signal: 'N > 10⁴ and deep recursion?', pattern: 'Convert to iterative — JS stack limit' },
    ],
  },
};