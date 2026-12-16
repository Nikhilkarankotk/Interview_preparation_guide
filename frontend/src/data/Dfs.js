import { attachImplementations } from './attachImplementations';

// ============================================================
// TREE DFS (PRE-ORDER) — The Maze Runner
// ============================================================
export const treeDFS = {
  id: 'tree-dfs',
  patternId: 'dfs',
  title: 'Tree DFS (Pre-order)',
  subtitle: 'The Maze Runner',
  type: 'tree-dfs',
  difficulty: 'Easy',
  family: 'Tree DFS',
  subpattern: 'Pre-order traversal — visit node before children',

  coreConcept: {
    what:
      'Traverse a tree by going as deep as possible down one branch before exploring the next branch. Pre-order means the node is processed before its children.',
    why:
      'DFS uses the call stack to remember the exact root-to-current path. That path is the state you need for root-to-leaf sums, path copying, and recursive structural problems.',
    when:
      'When the answer depends on the path from the root to the current node, when you must visit every node, or when you need to copy/serialize a tree.',
    whenNotToUse: [
      'Shortest path in an unweighted graph — use BFS.',
      'Level-order output — use BFS.',
      'Problems with overlapping subproblems — use memoized DFS / DP.',
    ],
    properties: [
      'Root → Left → Right for pre-order.',
      'Uses recursion or an explicit stack.',
      'Space complexity is O(H) for recursion, where H is tree height.',
      'A skewed tree can make H = N, which risks JavaScript stack overflow.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Return the preorder / inorder / postorder traversal."',
      '"Find a root-to-leaf path."',
      '"Copy, invert, serialize, or validate a binary tree."',
      '"The answer depends on ancestors or the current path."',
    ],
    inputs: ['Binary tree', 'Tree node with left/right pointers'],
    outputs: [
      'Traversal order',
      'A path or list of paths',
      'A transformed tree',
      'A boolean or numeric aggregate',
    ],
    constraints: [
      'Time target usually O(N).',
      'Space target usually O(H), but iterative O(H) stack is safer for deep trees.',
      'If N is large and the tree may be skewed, prefer iterative DFS.',
    ],
    triageQuestions: [
      'Is the input a tree? If yes, DFS is a primary candidate.',
      'Does the answer depend on root-to-current path state? → top-down DFS.',
      'Does the answer depend on children aggregates? → bottom-up DFS.',
      'Does traversal order matter? → choose pre-order, in-order, or post-order.',
    ],
    decisionTree: `
Is the input a tree?
├─ No → this pattern is not the right starting point.
└─ Yes
   ├─ Does the problem ask for a traversal order?
   │  ├─ Process before children → Pre-order.
   │  ├─ Process between children → In-order (BST sorted order).
   │  └─ Process after children → Post-order.
   ├─ Does the answer depend on the root-to-current path?
   │  └─ Yes → Top-down DFS: pass running state (sum, max, path array).
   ├─ Does the answer depend on children results?
   │  └─ Yes → Bottom-up DFS: return height / diameter / validity.
   └─ Is the tree very deep or skewed?
      └─ Yes → Iterative DFS with an explicit stack.
`,
  },

  subPatterns: [
    {
      id: 'preorder',
      name: 'Pre-order DFS',
      trigger: 'Visit node before children; path copying, serialization, root-to-leaf prefix.',
      template: 'process(node); dfs(node.left); dfs(node.right);',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 144 Preorder Traversal', 'LC 257 Binary Tree Paths'],
    },
    {
      id: 'inorder',
      name: 'In-order DFS',
      trigger: 'BST sorted order, kth smallest, validate BST.',
      template: 'dfs(node.left); process(node); dfs(node.right);',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 94 Inorder Traversal', 'LC 230 Kth Smallest in BST'],
    },
    {
      id: 'postorder',
      name: 'Post-order DFS',
      trigger: 'Bottom-up aggregates: height, diameter, balanced tree, max path sum.',
      template: 'dfs(node.left); dfs(node.right); process(node);',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 145 Postorder Traversal', 'LC 543 Diameter of Binary Tree'],
    },
    {
      id: 'top-down',
      name: 'Top-down DFS',
      trigger: 'Pass a running sum, max, or path from root to children.',
      template: 'dfs(node, state); dfs(node.left, nextState); dfs(node.right, nextState);',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 112 Path Sum', 'LC 1448 Count Good Nodes'],
    },
    {
      id: 'bottom-up',
      name: 'Bottom-up DFS',
      trigger: 'Return an aggregate from children to parent.',
      template: 'left = dfs(node.left); right = dfs(node.right); return combine(left, right);',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 104 Maximum Depth', 'LC 124 Binary Tree Maximum Path Sum'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Start at Root 1',
      explanation:
        'We are at the root (1). In pre-order, we process the node immediately, then go left. WHY: pre-order is "Root, Left, Right". We push 1 onto the call stack and record it in the output.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 1,
        callStack: [1],
        currentPath: [1],
        output: [1],
        action: 'Visit 1 and push it onto the call stack.',
      },
    },
    {
      id: 1,
      title: 'Dive Left to 2',
      explanation:
        'We go to the left child (2). We process it immediately and push it onto the call stack. WHY: DFS must finish the entire left subtree before exploring the right subtree.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 2,
        callStack: [1, 2],
        currentPath: [1, 2],
        output: [1, 2],
        action: 'Visit 2 and push it onto the call stack.',
      },
    },
    {
      id: 2,
      title: 'Dive Left to 4 (Leaf)',
      explanation:
        'We go to the left child of 2, which is 4. We process 4 and push it. Node 4 has no children, so it is a leaf. The call stack now contains the entire active recursion path.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 4,
        callStack: [1, 2, 4],
        currentPath: [1, 2, 4],
        output: [1, 2, 4],
        action: 'Visit leaf 4.',
      },
    },
    {
      id: 3,
      title: 'Backtrack from 4 to 2',
      explanation:
        'Node 4 has no left or right child, so its recursive call returns. We pop 4 from the call stack and resume at its parent, 2. IMPORTANT: the output array keeps 4 because it was already visited; only the active path shrinks.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 2,
        callStack: [1, 2],
        currentPath: [1, 2],
        output: [1, 2, 4],
        action: 'Backtrack from 4 to 2.',
      },
    },
    {
      id: 4,
      title: 'Explore Right Child 5',
      explanation:
        'The left side of 2 is finished. We now explore its right child (5). We process 5 and push it onto the call stack. Node 5 is also a leaf.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 5,
        callStack: [1, 2, 5],
        currentPath: [1, 2, 5],
        output: [1, 2, 4, 5],
        action: 'Visit leaf 5.',
      },
    },
    {
      id: 5,
      title: 'Backtrack from 5 to 1',
      explanation:
        '5 is a leaf, so we backtrack: pop 5, return to 2, then pop 2 and return to 1. The entire left subtree of 1 is now complete.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 1,
        callStack: [1],
        currentPath: [1],
        output: [1, 2, 4, 5],
        action: 'Left subtree of 1 is complete; backtrack to 1.',
      },
    },
    {
      id: 6,
      title: 'Explore Right Child 3',
      explanation:
        'Now we explore the right child of 1, which is 3. We process 3 and push it. Node 3 is a leaf.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 3,
        callStack: [1, 3],
        currentPath: [1, 3],
        output: [1, 2, 4, 5, 3],
        action: 'Visit leaf 3.',
      },
    },
    {
      id: 7,
      title: 'Final Backtrack — Done',
      explanation:
        '3 is a leaf, so we pop 3 and then pop 1. The call stack is empty, and every node has been visited in pre-order: 1, 2, 4, 5, 3.',
      state: {
        treeLevelOrder: [1, 2, 3, 4, 5],
        currentVal: 1,
        callStack: [],
        currentPath: [],
        output: [1, 2, 4, 5, 3],
        action: 'Done. Preorder traversal complete.',
        found: true,
      },
    },
  ],

  jsCode: `const preorderTraversal = (root) => {
  const output = [];

  const visit = (node) => {
    if (node === null) return;
    output.push(node.val); // visit before children
    visit(node.left);
    visit(node.right);
  };

  visit(root);
  return output;
};`,

  jsIterativeCode: `const preorderTraversalIterative = (root) => {
  const output = [];
  const stack = [];
  let current = root;

  while (current !== null || stack.length > 0) {
    while (current !== null) {
      output.push(current.val); // visit before going left
      stack.push(current);
      current = current.left;
    }
    current = stack.pop();
    current = current.right;
  }

  return output;
};`,

  jsExplanation: [
    {
      line: 'if (node === null) return;',
      note: 'Base case: stop when we fall off a leaf. Use strict equality in JavaScript.',
    },
    {
      line: 'output.push(node.val);',
      note: 'Pre-order visits the node before its children.',
    },
    {
      line: 'visit(node.left);',
      note: 'Dive as deep as possible into the left subtree first.',
    },
    {
      line: 'visit(node.right);',
      note: 'Only after the left subtree is fully explored do we explore the right.',
    },
    {
      line: 'stack.push(current); current = current.left;',
      note: 'The iterative version replaces the call stack with an explicit stack to avoid recursion depth limits.',
    },
  ],

  javaCode: `public class TreeDFS {
    public void preorder(TreeNode root) {
        if (root == null) return;

        System.out.print(root.val + " ");
        preorder(root.left);
        preorder(root.right);
    }
}`,

  javaExplanation: [
    { line: 'if (root == null) return;', note: 'Base case: stop at a leaf child.' },
    { line: 'System.out.print(root.val + " ");', note: 'Process node first.' },
    { line: 'preorder(root.left);', note: 'Explore left subtree.' },
    { line: 'preorder(root.right);', note: 'Explore right subtree.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation:
      'Every node is visited once. The recursion stack and current path grow to at most the height H. For a skewed tree, H = N.',
  },

  bruteForce: {
    time: 'O(N * H)',
    space: 'O(N * H)',
    note:
      'A brute-force approach would materialize every root-to-leaf path as a separate array, then flatten or process them. That repeats node storage across paths and is O(NH) in the worst case. DFS computes the traversal in O(N) time with O(H) auxiliary space.',
  },

  edgeCases: [
    'Empty tree: root is null → return empty output.',
    'Single node: output is just that node.',
    'Skewed tree: recursion depth can reach N; use iterative code for large N.',
    'Tree with only left children or only right children.',
    'Duplicate values: traversal still works, but value-based search may need node identity.',
    'Complete binary tree vs array representation: array index formulas only work for complete trees.',
  ],

  commonMistakes: [
    {
      title: 'Forgetting the null base case',
      detail:
        'Without if (node === null) return, JavaScript throws on node.left of null.',
    },
    {
      title: 'Confusing the call stack with the output',
      detail:
        'The call stack is the active recursion path. The output is the visited sequence. Backtracking pops the stack but does not remove already-visited nodes from output.',
    },
    {
      title: 'Using recursion on a 10^5-node skewed tree',
      detail:
        'V8 has a call-stack limit. A skewed tree can trigger "Maximum call stack size exceeded"; use the iterative template.',
    },
    {
      title: 'Assuming an array index layout',
      detail:
        'A level-order array only represents a complete tree. Left/right child index formulas are not valid for arbitrary binary trees.',
    },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Binary Tree Preorder Traversal', url: 'https://leetcode.com/problems/binary-tree-preorder-traversal/' },
    { level: 'Easy', title: 'Binary Tree Inorder Traversal', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/' },
    { level: 'Easy', title: 'Binary Tree Postorder Traversal', url: 'https://leetcode.com/problems/binary-tree-postorder-traversal/' },
    { level: 'Easy', title: 'Maximum Depth of Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
    { level: 'Easy', title: 'Invert Binary Tree', url: 'https://leetcode.com/problems/invert-binary-tree/' },
    { level: 'Easy', title: 'Same Tree', url: 'https://leetcode.com/problems/same-tree/' },
    { level: 'Easy', title: 'Symmetric Tree', url: 'https://leetcode.com/problems/symmetric-tree/' },
    { level: 'Easy', title: 'Diameter of Binary Tree', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
    { level: 'Easy', title: 'Balanced Binary Tree', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
    { level: 'Medium', title: 'Binary Tree Paths', url: 'https://leetcode.com/problems/binary-tree-paths/' },
    { level: 'Medium', title: 'Lowest Common Ancestor of a Binary Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
    { level: 'Medium', title: 'Subtree of Another Tree', url: 'https://leetcode.com/problems/subtree-of-another-tree/' },
    { level: 'Medium', title: 'Validate Binary Search Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
    { level: 'Medium', title: 'Kth Smallest Element in a BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
    { level: 'Hard', title: 'Binary Tree Maximum Path Sum', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
    { level: 'Hard', title: 'Serialize and Deserialize Binary Tree', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
  ],

  quickRevision: [
    'Pre-order: process node, then left, then right.',
    'Recursive DFS uses the call stack; iterative DFS uses an explicit stack.',
    'Call stack ≠ output. Backtracking shrinks the active path only.',
    'O(N) time, O(H) space; skewed tree can overflow recursion.',
  ],
};

// ============================================================
// PATH SUM — The Treasure Hunt
// ============================================================
export const pathSum = {
  id: 'path-sum',
  patternId: 'dfs',
  title: 'Path Sum (Root-to-Leaf)',
  subtitle: 'The Treasure Hunt',
  type: 'path-sum',
  difficulty: 'Easy',
  family: 'Top-down Tree DFS',
  subpattern: 'Pass a running target down the recursion',

  coreConcept: {
    what:
      'Pass the remaining target sum from parent to child. At a leaf, the path is valid exactly when the remaining target equals the leaf value.',
    why:
      'DFS naturally maintains the root-to-current path in the call stack. Subtracting each node value avoids carrying a separate running sum and makes the leaf check a simple equality test.',
    when:
      'When the path must start at the root and end at a leaf, and the condition is additive or can be expressed as a running state.',
    whenNotToUse: [
      'The path can start and end anywhere — use prefix sums + HashMap (LC 437).',
      'The path can go through a node between two children — use bottom-up max-gain DFS (LC 124).',
      'You need all root-to-leaf paths — use backtracking with a path array.',
    ],
    properties: [
      'Top-down state passing.',
      'Must check only at leaf nodes.',
      'Negative values are allowed; do not prune based on remaining < 0.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Root-to-leaf path sum equals target."',
      '"Check if there is a path from root to a leaf."',
      '"Pass a running total down the tree."',
      '"Sum root to leaf numbers."',
    ],
    inputs: ['Binary tree', 'Target sum / running state'],
    outputs: ['Boolean existence', 'List of paths', 'Count of paths'],
    constraints: [
      'Time O(N), space O(H).',
      'Do not prune when remaining < 0 if values can be negative.',
      'Leaf-only check is critical.',
    ],
    triageQuestions: [
      'Must the path start at the root? If no, consider prefix sums or any-path DFS.',
      'Must the path end at a leaf? If no, the check location changes.',
      'Are node values allowed to be negative? If yes, do not prune early.',
      'Do you need one path, all paths, or a count? The template changes accordingly.',
    ],
    decisionTree: `
Does the path have to start at the root?
├─ Yes
│  ├─ Must it end at a leaf?
│  │  ├─ Yes → this pattern: subtract target, check at leaf.
│  │  └─ No → check at every node, but be careful about empty paths.
│  └─ Do you need all valid paths?
│     ├─ Yes → backtracking with path array and pathSum II.
│     └─ No → return boolean as soon as a leaf matches.
└─ No
   ├─ Path can start anywhere but must go downward → prefix sums + HashMap (LC 437).
   └─ Path can go between any two nodes → bottom-up max path sum (LC 124).
`,
  },

  subPatterns: [
    {
      id: 'existence',
      name: 'Root-to-leaf existence',
      trigger: 'Return true if any root-to-leaf path matches the target.',
      template: 'remaining = target - node.val; leaf ? remaining === 0 : recurse left/right.',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 112 Path Sum'],
    },
    {
      id: 'all-paths',
      name: 'All root-to-leaf paths',
      trigger: 'Return every path that matches the target.',
      template: 'path.push(node.val); leaf ? if (remaining === 0) result.push([...path]) : recurse; path.pop();',
      complexity: 'O(N * H) in the worst case for path copying',
      keyProblems: ['LC 113 Path Sum II', 'LC 257 Binary Tree Paths'],
    },
    {
      id: 'any-downward-path',
      name: 'Any downward path',
      trigger: 'Path can start at any node but must go downward.',
      template: 'prefix sum + HashMap of prefix counts (LC 437).',
      complexity: 'O(N) time / O(N) space',
      keyProblems: ['LC 437 Path Sum III'],
    },
    {
      id: 'any-node-to-node',
      name: 'Any node-to-node path',
      trigger: 'Path can connect two nodes through their LCA.',
      template: 'bottom-up max gain: left + node + right.',
      complexity: 'O(N) time / O(H) space',
      keyProblems: ['LC 124 Binary Tree Maximum Path Sum'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Start at Root 5 with Target 22',
      explanation:
        'We want a root-to-leaf path whose values sum to 22. At the root (5), subtract 5 from the target: 22 - 5 = 17. WHY: subtracting the current node reduces the problem to "is there a root-to-leaf path in this subtree with sum 17?"',
      state: {
        treeLevelOrder: [5, 4, 8, 11, null, 13, 4, 7, 2],
        currentVal: 5,
        remaining: 17,
        callStack: [5],
        currentPath: [5],
        action: 'Remaining target = 22 - 5 = 17.',
      },
    },
    {
      id: 1,
      title: 'Go Left to 4',
      explanation:
        'We move to the left child (4). The new remaining target is 17 - 4 = 13. The call stack records the active path 5 → 4.',
      state: {
        treeLevelOrder: [5, 4, 8, 11, null, 13, 4, 7, 2],
        currentVal: 4,
        remaining: 13,
        callStack: [5, 4],
        currentPath: [5, 4],
        action: 'Remaining target = 17 - 4 = 13.',
      },
    },
    {
      id: 2,
      title: 'Go Left to 11',
      explanation:
        'We move to the left child (11). The new remaining target is 13 - 11 = 2. Node 11 is not a leaf, so we do not check yet.',
      state: {
        treeLevelOrder: [5, 4, 8, 11, null, 13, 4, 7, 2],
        currentVal: 11,
        remaining: 2,
        callStack: [5, 4, 11],
        currentPath: [5, 4, 11],
        action: 'Remaining target = 13 - 11 = 2.',
      },
    },
    {
      id: 3,
      title: 'Check Left Leaf 7 — Fails',
      explanation:
        'We move to the left child (7). The remaining target becomes 2 - 7 = -5. Node 7 is a leaf. A valid path requires remaining === 0, but -5 is not 0, so this path fails. We must backtrack. WHY: the leaf check is what prevents a partial path like 5 → 4 → 11 from being counted.',
      state: {
        treeLevelOrder: [5, 4, 8, 11, null, 13, 4, 7, 2],
        currentVal: 7,
        remaining: -5,
        callStack: [5, 4, 11, 7],
        currentPath: [5, 4, 11, 7],
        action: 'Leaf 7: remaining -5 ≠ 0. This path fails.',
      },
    },
    {
      id: 4,
      title: 'Backtrack to 11',
      explanation:
        'We pop leaf 7 and return to its parent, 11. The remaining target is restored to 2. The failed path is not part of the active call stack anymore.',
      state: {
        treeLevelOrder: [5, 4, 8, 11, null, 13, 4, 7, 2],
        currentVal: 11,
        remaining: 2,
        callStack: [5, 4, 11],
        currentPath: [5, 4, 11],
        action: 'Backtrack to 11; remaining target = 2.',
      },
    },
    {
      id: 5,
      title: 'Check Right Leaf 2 — Found',
      explanation:
        'We move to the right child (2). The remaining target becomes 2 - 2 = 0. Node 2 is a leaf, and remaining === 0. Therefore the path 5 → 4 → 11 → 2 sums to 22. We return true immediately.',
      state: {
        treeLevelOrder: [5, 4, 8, 11, null, 13, 4, 7, 2],
        currentVal: 2,
        remaining: 0,
        callStack: [5, 4, 11, 2],
        currentPath: [5, 4, 11, 2],
        action: 'Leaf 2: remaining 0. Path found: 5 → 4 → 11 → 2.',
        found: true,
      },
    },
  ],

  jsCode: `const hasPathSum = (root, targetSum) => {
  if (root === null) return false;

  // A valid path must end at a leaf.
  if (root.left === null && root.right === null) {
    return targetSum === root.val;
  }

  const remaining = targetSum - root.val;
  return (
    hasPathSum(root.left, remaining) ||
    hasPathSum(root.right, remaining)
  );
};`,

  jsIterativeCode: `const hasPathSumIterative = (root, targetSum) => {
  if (root === null) return false;

  const stack = [[root, targetSum]];

  while (stack.length > 0) {
    const [node, remaining] = stack.pop();

    if (node.left === null && node.right === null && remaining === node.val) {
      return true;
    }

    const nextRemaining = remaining - node.val;

    if (node.left !== null) stack.push([node.left, nextRemaining]);
    if (node.right !== null) stack.push([node.right, nextRemaining]);
  }

  return false;
};`,

  jsExplanation: [
    {
      line: 'if (root === null) return false;',
      note: 'An empty tree has no root-to-leaf path.',
    },
    {
      line: 'if (root.left === null && root.right === null)',
      note: 'Only leaf nodes can end a valid root-to-leaf path.',
    },
    {
      line: 'return targetSum === root.val;',
      note: 'At a leaf, the remaining target must equal the leaf value.',
    },
    {
      line: 'const remaining = targetSum - root.val;',
      note: 'Pass the reduced target down; this is top-down state.',
    },
    {
      line: 'return hasPathSum(root.left, remaining) || hasPathSum(root.right, remaining);',
      note: 'Either subtree may contain the valid path. Short-circuiting avoids unnecessary work.',
    },
  ],

  javaCode: `public class PathSum {
    public boolean hasPathSum(TreeNode root, int targetSum) {
        if (root == null) return false;

        if (root.left == null && root.right == null) {
            return targetSum == root.val;
        }

        boolean left = hasPathSum(root.left, targetSum - root.val);
        boolean right = hasPathSum(root.right, targetSum - root.val);
        return left || right;
    }
}`,

  javaExplanation: [
    { line: 'if (root.left == null && root.right == null)', note: 'Check only at leaves.' },
    { line: 'return targetSum == root.val;', note: 'Leaf must consume the remaining target.' },
    { line: 'hasPathSum(root.left, targetSum - root.val);', note: 'Pass updated target.' },
    { line: 'return left || right;', note: 'Either subtree can succeed.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation:
      'In the worst case we visit every node. The recursion stack is bounded by tree height H.',
  },

  bruteForce: {
    time: 'O(N * H)',
    space: 'O(N * H)',
    note:
      'A brute-force solution would enumerate every root-to-leaf path as an explicit array, compute its sum, and compare. That copies path arrays and repeats work across shared prefixes. DFS with a running target computes the same check in O(N) time and O(H) space.',
  },

  edgeCases: [
    'Empty tree: no path, return false.',
    'Single node: valid only when target === root.val.',
    'Target = 0 with a single node of value 0.',
    'Negative node values: remaining can become negative; do not prune early.',
    'Path that matches at an internal node but not at a leaf: must not return true.',
    'Very deep tree: recursive solution may stack overflow; use iterative.',
  ],

  commonMistakes: [
    {
      title: 'Checking the sum at a null node',
      detail:
        'If you write if (root === null) return target === 0, an empty subtree can falsely satisfy a zero target.',
    },
    {
      title: 'Returning true at an internal node',
      detail:
        'A path like 5 → 4 → 11 may already sum to the target, but it is not a root-to-leaf path unless 11 is a leaf.',
    },
    {
      title: 'Pruning when remaining < 0',
      detail:
        'Negative values are allowed. A negative remaining can still become zero after positive descendants.',
    },
    {
      title: 'Using == instead of ===',
      detail:
        'JavaScript strict equality avoids type coercion surprises, especially with null/undefined checks.',
    },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Path Sum', url: 'https://leetcode.com/problems/path-sum/' },
    { level: 'Medium', title: 'Path Sum II', url: 'https://leetcode.com/problems/path-sum-ii/' },
    { level: 'Medium', title: 'Path Sum III', url: 'https://leetcode.com/problems/path-sum-iii/' },
    { level: 'Medium', title: 'Sum Root to Leaf Numbers', url: 'https://leetcode.com/problems/sum-root-to-leaf-numbers/' },
    { level: 'Easy', title: 'Binary Tree Paths', url: 'https://leetcode.com/problems/binary-tree-paths/' },
    { level: 'Medium', title: 'Count Good Nodes in Binary Tree', url: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/' },
    { level: 'Hard', title: 'Binary Tree Maximum Path Sum', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  ],

  quickRevision: [
    'Subtract current node from target before recursing.',
    'Check only at leaves: remaining === 0.',
    'Do not prune negative remaining values.',
    'Top-down state passing, O(N) time, O(H) space.',
  ],
};

// ============================================================
// GRID DFS (ISLAND COUNT) — The Flood Fill
// ============================================================
export const gridDFS = {
  id: 'grid-dfs',
  patternId: 'dfs',
  title: 'Grid DFS (Connected Components)',
  subtitle: 'The Flood Fill',
  type: 'grid-dfs',
  difficulty: 'Medium',
  family: 'Grid / Matrix DFS',
  subpattern: 'Flood-fill connected components in a 2D grid',

  coreConcept: {
    what:
      'Treat each grid cell as a graph node. DFS explores all cells connected to the current cell through valid neighbors.',
    why:
      'When you find an unvisited land cell, a DFS from that cell marks the entire connected component. Each component is counted once, and every cell is visited at most once.',
    when:
      'Counting islands or connected regions, flood fill, max area of a region, or exploring reachability in a 4-directional grid.',
    whenNotToUse: [
      'Shortest path in a grid — use BFS.',
      'Multi-source distance problems — use multi-source BFS.',
      'Word search with path constraints — DFS + backtracking with index and visited/unvisited logic.',
    ],
    properties: [
      'Usually marks visited cells in-place by changing "1" to "0".',
      'Explores four orthogonal directions.',
      'Base case: out of bounds or water.',
      'Recursion depth can be O(MN), so large grids may need iterative DFS.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Number of islands / connected components."',
      '"Flood fill / paint bucket."',
      '"Max area of an island."',
      '"Surrounded regions / enclosed regions."',
      '"Count cells reachable from the boundary."',
    ],
    inputs: ['2D grid of chars or ints', 'Start cell for flood fill'],
    outputs: ['Component count', 'Component size', 'Modified grid', 'Reachability'],
    constraints: [
      'Time O(MN), each cell visited once.',
      'Recursion space can be O(MN) in the worst case.',
      'For large grids, use iterative DFS or BFS.',
    ],
    triageQuestions: [
      'Is the input a 2D grid? If yes, consider DFS/BFS.',
      'Are connections 4-directional or 8-directional? Adjust directions.',
      'Do you need count, area, modification, or reachability?',
      'Can the grid be mutated, or must the input remain unchanged?',
    ],
    decisionTree: `
Is the input a 2D grid?
├─ No → not this pattern.
└─ Yes
   ├─ Count connected components?
   │  └─ Yes → scan grid; on unvisited land, count++ and flood-fill.
   ├─ Need the size of each component?
   │  └─ Yes → DFS returns the number of cells it visits.
   ├─ Need to modify a region?
   │  └─ Yes → flood fill with oldColor/newColor.
   ├─ Need boundary reachability?
   │  └─ Yes → start DFS/BFS from boundary cells.
   ├─ Is it a word/path search with constraints?
   │  └─ Yes → DFS + backtracking with index; do not sink permanently.
   └─ Is the grid very large?
      └─ Yes → iterative stack to avoid recursion overflow.
`,
  },

  subPatterns: [
    {
      id: 'count-components',
      name: 'Count connected components',
      trigger: 'Number of islands, number of closed islands.',
      template: 'scan; if land → count++ and sink via DFS.',
      complexity: 'O(MN) time / O(MN) recursion space',
      keyProblems: ['LC 200 Number of Islands', 'LC 1254 Number of Closed Islands'],
    },
    {
      id: 'max-area',
      name: 'Max component area',
      trigger: 'Largest island, maximum connected region.',
      template: 'DFS returns 1 + sum of DFS on valid neighbors.',
      complexity: 'O(MN) time / O(MN) space',
      keyProblems: ['LC 695 Max Area of Island'],
    },
    {
      id: 'flood-fill',
      name: 'Flood fill / recolor',
      trigger: 'Paint bucket, replace a connected color region.',
      template: 'if grid[r][c] !== oldColor return; set newColor; recurse.',
      complexity: 'O(MN) time / O(MN) space',
      keyProblems: ['LC 733 Flood Fill'],
    },
    {
      id: 'boundary-reachability',
      name: 'Boundary reachability',
      trigger: 'Cells that can reach the border / both oceans.',
      template: 'multi-source DFS/BFS from boundary cells.',
      complexity: 'O(MN) time / O(MN) space',
      keyProblems: ['LC 417 Pacific Atlantic Water Flow', 'LC 130 Surrounded Regions'],
    },
    {
      id: 'grid-backtracking',
      name: 'Grid DFS + backtracking',
      trigger: 'Word search, path with no revisiting and an index.',
      template: 'mark visited → recurse with index+1 → unmark visited.',
      complexity: 'O(MN * 4^L) worst case for word length L',
      keyProblems: ['LC 79 Word Search'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Scan Grid — Find First Land',
      explanation:
        'We scan row by row. At (0, 0) we find "1", which is unvisited land. This must be a new island, so we increment the island count to 1 and trigger DFS from (0, 0). WHY: DFS will mark every land cell in this connected component so the scan will not count it again.',
      state: {
        grid: [
          [1, 1, 0],
          [1, 0, 0],
          [0, 0, 1],
        ],
        row: 0,
        col: 0,
        islands: 1,
        callStack: [],
        action: 'Found land at (0,0). Islands = 1. Start DFS.',
      },
    },
    {
      id: 1,
      title: 'DFS: Sink (0, 0)',
      explanation:
        'DFS enters (0, 0). The first thing it does is mark the cell as visited by changing "1" to "0". This prevents infinite loops and prevents the outer scan from revisiting this cell.',
      state: {
        grid: [
          [0, 1, 0],
          [1, 0, 0],
          [0, 0, 1],
        ],
        row: 0,
        col: 0,
        islands: 1,
        callStack: [[0, 0]],
        action: 'Sink (0,0) and push onto the DFS call stack.',
      },
    },
    {
      id: 2,
      title: 'DFS: Explore Right (0, 1)',
      explanation:
        'The right neighbor (0, 1) is "1", so DFS recurses into it. We sink it and push it onto the call stack. The call stack now represents the active DFS path.',
      state: {
        grid: [
          [0, 0, 0],
          [1, 0, 0],
          [0, 0, 1],
        ],
        row: 0,
        col: 1,
        islands: 1,
        callStack: [[0, 0], [0, 1]],
        action: 'Sink (0,1) and recurse.',
      },
    },
    {
      id: 3,
      title: 'DFS: Explore Down (1, 0)',
      explanation:
        'The right neighbor of (0, 1) is out of bounds, and its down neighbor (1, 1) is "0", so (0, 1) returns. Back at (0, 0), the down neighbor (1, 0) is "1". We sink it and recurse. The call stack is now [[0,0], [1,0]].',
      state: {
        grid: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 1],
        ],
        row: 1,
        col: 0,
        islands: 1,
        callStack: [[0, 0], [1, 0]],
        action: 'Sink (1,0). The first island is now fully marked.',
      },
    },
    {
      id: 4,
      title: 'First Island Complete',
      explanation:
        'All neighbors of (1, 0) are either out of bounds or "0". DFS returns from (1, 0) and then from (0, 0). The call stack is empty. The first island has been completely sunk.',
      state: {
        grid: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 1],
        ],
        row: 1,
        col: 0,
        islands: 1,
        callStack: [],
        action: 'DFS complete. Island 1 is fully visited.',
      },
    },
    {
      id: 5,
      title: 'Scan Grid — Find Second Island',
      explanation:
        'The outer scan continues. Cells (0,1), (0,2), (1,0), (1,1), (1,2), (2,0), and (2,1) are all "0". At (2, 2) we find another "1". This is a new island, so islands becomes 2.',
      state: {
        grid: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 1],
        ],
        row: 2,
        col: 2,
        islands: 2,
        callStack: [],
        action: 'Found land at (2,2). Islands = 2. Start DFS.',
      },
    },
    {
      id: 6,
      title: 'DFS: Sink (2, 2)',
      explanation:
        'DFS enters (2, 2), sinks it to "0", and checks its four neighbors. All neighbors are out of bounds or water, so the DFS call returns immediately.',
      state: {
        grid: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
        ],
        row: 2,
        col: 2,
        islands: 2,
        callStack: [],
        action: 'Sink (2,2). No valid neighbors.',
      },
    },
    {
      id: 7,
      title: 'Done — Total Islands = 2',
      explanation:
        'The scan is complete and every land cell has been visited exactly once. The total number of islands is 2.',
      state: {
        grid: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
        ],
        row: 2,
        col: 2,
        islands: 2,
        callStack: [],
        action: 'Done. Total islands = 2.',
        found: true,
      },
    },
  ],

  jsCode: `const numIslands = (grid) => {
  if (!grid || grid.length === 0 || grid[0].length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  const sink = (r, c) => {
    if (
      r < 0 || r >= rows ||
      c < 0 || c >= cols ||
      grid[r][c] !== '1'
    ) {
      return;
    }

    grid[r][c] = '0'; // mark visited before recursing
    sink(r + 1, c);
    sink(r - 1, c);
    sink(r, c + 1);
    sink(r, c - 1);
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        islands++;
        sink(r, c);
      }
    }
  }

  return islands;
};`,

  jsIterativeCode: `const numIslandsIterative = (grid) => {
  if (!grid || grid.length === 0 || grid[0].length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let islands = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== '1') continue;

      islands++;
      grid[r][c] = '0';
      const stack = [[r, c]];

      while (stack.length > 0) {
        const [cr, cc] = stack.pop();

        for (const [dr, dc] of directions) {
          const nr = cr + dr;
          const nc = cc + dc;

          if (
            nr >= 0 && nr < rows &&
            nc >= 0 && nc < cols &&
            grid[nr][nc] === '1'
          ) {
            grid[nr][nc] = '0';
            stack.push([nr, nc]);
          }
        }
      }
    }
  }

  return islands;
};`,

  jsExplanation: [
    {
      line: 'if (!grid || grid.length === 0 || grid[0].length === 0) return 0;',
      note: 'Guard against empty grids before accessing grid[0].',
    },
    {
      line: 'grid[r][c] = \'0\';',
      note: 'Mark visited in-place before recursing; otherwise two adjacent land cells loop forever.',
    },
    {
      line: 'sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);',
      note: 'Explore the four orthogonal neighbors.',
    },
    {
      line: 'if (grid[r][c] === \'1\') { islands++; sink(r, c); }',
      note: 'The outer scan counts each connected component exactly once.',
    },
    {
      line: 'const stack = [[r, c]];',
      note: 'The iterative version uses an explicit stack to avoid recursion depth limits on large grids.',
    },
  ],

  javaCode: `public class NumberOfIslands {
    public int numIslands(char[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int count = 0;

        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }

    private void dfs(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length ||
            c < 0 || c >= grid[0].length ||
            grid[r][c] == '0') {
            return;
        }

        grid[r][c] = '0';
        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }
}`,

  javaExplanation: [
    { line: 'if (grid[i][j] == \'1\')', note: 'Unvisited land starts a new component.' },
    { line: 'grid[r][c] = \'0\';', note: 'Mark visited before recursing.' },
    { line: 'dfs(grid, r + 1, c);', note: 'Explore four directions.' },
  ],

  complexity: {
    time: 'O(MN)',
    space: 'O(MN)',
    aux: 'O(MN)',
    explanation:
      'Each cell is visited at most once. The recursion stack can grow to O(MN) in the worst case, for example a grid that is all land.',
  },

  bruteForce: {
    time: 'O((MN)^2)',
    space: 'O(MN)',
    note:
      'A naive brute-force approach could run a fresh graph search from every land cell without shared marking, causing repeated exploration of the same component. DFS with in-place marking visits each cell once, giving O(MN) time.',
  },

  edgeCases: [
    'Empty grid or grid with zero columns → return 0.',
    'Grid with no land → return 0.',
    'Grid with all land → one island; recursion can be O(MN) deep.',
    'Single row or single column.',
    'Land connectivity is 4-directional unless the problem says 8-directional.',
    'Grid values may be numbers 1/0 instead of chars "1"/"0"; adjust the comparison.',
    'Input mutation: the solution changes the grid. Clone it if the caller needs the original.',
  ],

  commonMistakes: [
    {
      title: 'Forgetting to mark visited before recursing',
      detail:
        'If you do not set grid[r][c] = "0" first, two adjacent land cells can recurse into each other forever.',
    },
    {
      title: 'Accessing grid[0] before checking empty',
      detail:
        'For an empty grid, grid[0].length throws. Guard with !grid || grid.length === 0 || grid[0].length === 0.',
    },
    {
      title: 'Using == instead of === for char comparison',
      detail:
        'In JavaScript, use grid[r][c] === "1" to avoid coercion surprises.',
    },
    {
      title: 'Assuming diagonal connectivity',
      detail:
        'Number of Islands uses four directions. Add diagonal directions only when the problem explicitly allows 8-directional connectivity.',
    },
    {
      title: 'Recursing on a 10^5-cell island',
      detail:
        'A giant all-land grid can exceed the call-stack limit. Use the iterative template for large grids.',
    },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
    { level: 'Medium', title: 'Max Area of Island', url: 'https://leetcode.com/problems/max-area-of-island/' },
    { level: 'Easy', title: 'Flood Fill', url: 'https://leetcode.com/problems/flood-fill/' },
    { level: 'Medium', title: 'Surrounded Regions', url: 'https://leetcode.com/problems/surrounded-regions/' },
    { level: 'Medium', title: 'Pacific Atlantic Water Flow', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
    { level: 'Medium', title: 'Number of Enclaves', url: 'https://leetcode.com/problems/number-of-enclaves/' },
    { level: 'Medium', title: 'Number of Closed Islands', url: 'https://leetcode.com/problems/number-of-closed-islands/' },
    { level: 'Easy', title: 'Island Perimeter', url: 'https://leetcode.com/problems/island-perimeter/' },
    { level: 'Medium', title: 'Word Search', url: 'https://leetcode.com/problems/word-search/' },
  ],

  quickRevision: [
    'Scan grid; on unvisited land, count++ and flood-fill.',
    'Mark visited in-place before recursing.',
    'Base case: out of bounds or water.',
    'O(MN) time; recursion space O(MN) worst case.',
    'Use iterative DFS for large all-land grids.',
  ],
};

// ============================================================
// GRAPH DFS (CONNECTED COMPONENTS) — The Ripple Explorer
// ============================================================
export const graphDFS = {
  id: 'graph-dfs',
  patternId: 'dfs',
  title: 'Graph DFS (Connected Components)',
  subtitle: 'The Ripple Explorer',
  type: 'graph-dfs',
  difficulty: 'Medium',
  family: 'Graph DFS',
  subpattern: 'Connected components / reachability / clone / cycle detection',

  coreConcept: {
    what:
      'Traverse a graph by going as deep as possible along each unvisited neighbor before backtracking. A visited set prevents cycles from causing infinite recursion.',
    why:
      'DFS from a start node visits every node reachable from that start. Therefore one DFS call identifies one connected component, or one reachable region in a directed graph.',
    when:
      'Counting connected components, checking reachability, cloning a graph, detecting cycles, or generating a DFS forest.',
    whenNotToUse: [
      'Shortest path in an unweighted graph — use BFS.',
      'Topological order of a DAG — Kahn BFS or DFS post-order; both work.',
      'Very deep graphs — iterative DFS avoids recursion limits.',
    ],
    properties: [
      'Requires a visited set for graphs; trees do not need one.',
      'Time O(V + E) with an adjacency list.',
      'Space O(V) for visited and recursion stack.',
      'For directed graphs, cycle detection also needs a recursion-stack set.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Number of connected components."',
      '"Clone graph."',
      '"Keys and rooms / reachability."',
      '"Detect a cycle in a directed or undirected graph."',
      '"DFS traversal of a graph."',
    ],
    inputs: ['Adjacency list', 'Edge list', 'Graph node with neighbors'],
    outputs: ['Component count', 'Reachability boolean', 'Cloned graph', 'Cycle boolean'],
    constraints: [
      'O(V + E) time with adjacency list.',
      'O(V) space for visited set and recursion stack.',
      'Disconnected graphs require a loop over all vertices.',
    ],
    triageQuestions: [
      'Is the input a general graph rather than a tree? If yes, a visited set is mandatory.',
      'Is the graph directed or undirected? Cycle detection logic differs.',
      'Do you need one component or all components?',
      'Is the graph deep enough to risk recursion overflow?',
    ],
    decisionTree: `
Is the input a graph (not a tree)?
├─ No → use tree DFS.
└─ Yes
   ├─ Count connected components?
   │  └─ Loop all vertices; if unvisited, components++ and DFS.
   ├─ Reachability from one source?
   │  └─ DFS from source with a visited set.
   ├─ Clone the graph?
   │  └─ DFS with old→new HashMap; clone neighbors recursively.
   ├─ Detect a cycle?
   │  ├─ Undirected → DFS with parent, or union-find.
   │  └─ Directed → DFS with visited + recursion-stack sets.
   ├─ Topological sort?
   │  └─ DFS post-order reversed, or Kahn BFS.
   └─ Graph is very deep?
      └─ Use iterative stack.
`,
  },

  subPatterns: [
    {
      id: 'components',
      name: 'Connected components',
      trigger: 'Count components, province count, number of connected components.',
      template: 'for each unvisited node: components++; dfs(node).',
      complexity: 'O(V + E) time / O(V) space',
      keyProblems: ['LC 323 Number of Connected Components', 'LC 547 Number of Provinces'],
    },
    {
      id: 'reachability',
      name: 'Reachability',
      trigger: 'Can you reach all nodes, keys and rooms, flood fill in a graph.',
      template: 'dfs(source, visited); count visited === V.',
      complexity: 'O(V + E) time / O(V) space',
      keyProblems: ['LC 841 Keys and Rooms'],
    },
    {
      id: 'clone-graph',
      name: 'Clone graph',
      trigger: 'Deep copy a graph with cycles.',
      template: 'map old→new; create copy; recursively clone neighbors.',
      complexity: 'O(V + E) time / O(V) space',
      keyProblems: ['LC 133 Clone Graph'],
    },
    {
      id: 'cycle-directed',
      name: 'Cycle detection in directed graph',
      trigger: 'Course schedule, directed cycle, prerequisite conflict.',
      template: 'visited set + recursion-stack set; back edge means cycle.',
      complexity: 'O(V + E) time / O(V) space',
      keyProblems: ['LC 207 Course Schedule', 'LC 210 Course Schedule II'],
    },
    {
      id: 'cycle-undirected',
      name: 'Cycle detection in undirected graph',
      trigger: 'Graph valid tree, redundant edge.',
      template: 'DFS with parent; visited neighbor ≠ parent means cycle.',
      complexity: 'O(V + E) time / O(V) space',
      keyProblems: ['LC 261 Graph Valid Tree', 'LC 684 Redundant Connection'],
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Start DFS at Node 0',
      explanation:
        'The graph has vertices 0–4 and edges 0–1, 1–2, and 3–4. We start at node 0, mark it visited, and push it onto the call stack. Since 0 is unvisited at the start, it begins a new component.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 0,
        visited: [0],
        callStack: [0],
        components: 0,
        action: 'Start DFS at 0; mark visited.',
      },
    },
    {
      id: 1,
      title: 'Visit Neighbor 1',
      explanation:
        'Node 0 has neighbor 1, which is unvisited. We recurse into 1, mark it visited, and push it onto the call stack.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 1,
        visited: [0, 1],
        callStack: [0, 1],
        components: 0,
        action: 'Visit neighbor 1.',
      },
    },
    {
      id: 2,
      title: 'Visit Neighbor 2',
      explanation:
        'Node 1 has neighbor 2, which is unvisited. We recurse into 2, mark it visited, and push it onto the call stack.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 2,
        visited: [0, 1, 2],
        callStack: [0, 1, 2],
        components: 0,
        action: 'Visit neighbor 2.',
      },
    },
    {
      id: 3,
      title: 'Backtrack — Component 1 Complete',
      explanation:
        'Node 2 has no unvisited neighbors, so it returns to 1. Node 1 has no other unvisited neighbors, so it returns to 0. Node 0 has no other unvisited neighbors. The first component {0, 1, 2} is complete, so components becomes 1.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 0,
        visited: [0, 1, 2],
        callStack: [],
        components: 1,
        action: 'Component {0,1,2} complete. Components = 1.',
      },
    },
    {
      id: 4,
      title: 'Start New Component at 3',
      explanation:
        'The outer loop moves to node 3. It is unvisited, so this is a new component. We increment components to 2 and start DFS from 3.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 3,
        visited: [0, 1, 2, 3],
        callStack: [3],
        components: 2,
        action: 'Node 3 unvisited. Components = 2. Start DFS.',
      },
    },
    {
      id: 5,
      title: 'Visit Neighbor 4',
      explanation:
        'Node 3 has neighbor 4, which is unvisited. We recurse into 4 and mark it visited.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 4,
        visited: [0, 1, 2, 3, 4],
        callStack: [3, 4],
        components: 2,
        action: 'Visit neighbor 4.',
      },
    },
    {
      id: 6,
      title: 'Done — Two Components',
      explanation:
        'Node 4 has no unvisited neighbors. DFS returns to 3, and the outer loop finishes. Every vertex has been visited exactly once, and the graph has 2 connected components.',
      state: {
        n: 5,
        edges: [[0, 1], [1, 2], [3, 4]],
        current: 4,
        visited: [0, 1, 2, 3, 4],
        callStack: [],
        components: 2,
        action: 'Done. Components = 2.',
        found: true,
      },
    },
  ],

  jsCode: `const countComponents = (n, edges) => {
  const graph = Array.from({ length: n }, () => []);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u); // undirected graph
  }

  const visited = new Set();
  let components = 0;

  const dfs = (node) => {
    visited.add(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
      }
    }
  };

  for (let node = 0; node < n; node++) {
    if (!visited.has(node)) {
      components++;
      dfs(node);
    }
  }

  return components;
};`,

  jsIterativeCode: `const countComponentsIterative = (n, edges) => {
  const graph = Array.from({ length: n }, () => []);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const visited = new Set();
  let components = 0;

  for (let start = 0; start < n; start++) {
    if (visited.has(start)) continue;

    components++;
    const stack = [start];
    visited.add(start);

    while (stack.length > 0) {
      const node = stack.pop();

      for (const neighbor of graph[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          stack.push(neighbor);
        }
      }
    }
  }

  return components;
};`,

  jsExplanation: [
    {
      line: 'const graph = Array.from({ length: n }, () => []);',
      note: 'Build an adjacency list. Each vertex maps to an array of neighbors.',
    },
    {
      line: 'visited.add(node);',
      note: 'Mark before exploring neighbors to avoid cycles and duplicate work.',
    },
    {
      line: 'if (!visited.has(neighbor)) dfs(neighbor);',
      note: 'The visited set is mandatory for general graphs.',
    },
    {
      line: 'for (let node = 0; node < n; node++) { ... }',
      note: 'The outer loop handles disconnected graphs; each unvisited node starts a new component.',
    },
    {
      line: 'const stack = [start];',
      note: 'The iterative version replaces recursion with an explicit stack.',
    },
  ],

  javaCode: `public class GraphDFS {
    public int countComponents(int n, int[][] edges) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        for (int[] edge : edges) {
            graph.get(edge[0]).add(edge[1]);
            graph.get(edge[1]).add(edge[0]);
        }

        boolean[] visited = new boolean[n];
        int components = 0;

        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                components++;
                dfs(graph, visited, i);
            }
        }

        return components;
    }

    private void dfs(List<List<Integer>> graph, boolean[] visited, int node) {
        visited[node] = true;
        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) dfs(graph, visited, neighbor);
        }
    }
}`,

  javaExplanation: [
    { line: 'visited[node] = true;', note: 'Mark before recursing.' },
    { line: 'for (int neighbor : graph.get(node))', note: 'Explore all neighbors.' },
    { line: 'if (!visited[i]) { components++; dfs(...); }', note: 'Outer loop for disconnected components.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation:
      'Each vertex is visited once and each edge is scanned once in an adjacency-list representation. The visited set and recursion stack are O(V).',
  },

  bruteForce: {
    time: 'O(V * (V + E))',
    space: 'O(V)',
    note:
      'A brute-force approach could run a full graph search from every vertex to test reachability or count components, repeating work. A single DFS forest with a global visited set is O(V + E).',
  },

  edgeCases: [
    'Empty graph: n = 0 → 0 components.',
    'No edges: each vertex is its own component.',
    'Disconnected graph: the outer loop is mandatory.',
    'Graph with cycles: visited set prevents infinite recursion.',
    'Self-loop: visited neighbor is already visited; handle cycle logic carefully.',
    'Directed vs undirected: do not add the reverse edge for directed graphs.',
    'Very deep graph: iterative DFS avoids call-stack overflow.',
  ],

  commonMistakes: [
    {
      title: 'Forgetting the visited set',
      detail:
        'A graph with a cycle will recurse forever without a visited set. Trees do not need one; graphs do.',
    },
    {
      title: 'Only starting DFS from node 0',
      detail:
        'Disconnected graphs require a loop over all vertices; otherwise you miss components.',
    },
    {
      title: 'Adding reverse edges for a directed graph',
      detail:
        'For undirected graphs add both directions. For directed graphs add only u → v.',
    },
    {
      title: 'Using recursion on a very deep graph',
      detail:
        'A graph with 10^5 nodes in a chain can exceed the JavaScript call-stack limit; use iterative DFS.',
    },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' },
    { level: 'Medium', title: 'Number of Connected Components in an Undirected Graph', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
    { level: 'Medium', title: 'Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/' },
    { level: 'Medium', title: 'Keys and Rooms', url: 'https://leetcode.com/problems/keys-and-rooms/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Medium', title: 'Graph Valid Tree', url: 'https://leetcode.com/problems/graph-valid-tree/' },
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
  ],

  quickRevision: [
    'Build adjacency list, then DFS with a visited set.',
    'Outer loop over all vertices for disconnected graphs.',
    'Each unvisited start = one new component.',
    'O(V + E) time, O(V) space.',
  ],
};

// ============================================================
// IMPLEMENTATION ATTACHMENTS
// ============================================================
attachImplementations(treeDFS, {
  pseudocode: `PREORDER(node):
  IF node is null: RETURN
  VISIT node
  PREORDER(node.left)
  PREORDER(node.right)`,
  javascript: `const preorderTraversal = (root) => {
  const output = [];
  const visit = (node) => {
    if (node === null) return;
    output.push(node.val);
    visit(node.left);
    visit(node.right);
  };
  visit(root);
  return output;
};`,
  python: `class Solution:
  def preorderTraversal(self, root):
    result = []
    def visit(node):
      if node is None:
        return
      result.append(node.val)
      visit(node.left)
      visit(node.right)
    visit(root)
    return result`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void preorder(TreeNode* node, vector<int>& result) {
    if (!node) return;
    result.push_back(node->val);
    preorder(node->left, result);
    preorder(node->right, result);
  }
public:
  vector<int> preorderTraversal(TreeNode* root) {
    vector<int> result;
    preorder(root, result);
    return result;
  }
};`,
});

attachImplementations(pathSum, {
  pseudocode: `FUNCTION hasPathSum(node, remaining):
  IF node is null: RETURN false
  IF node is a leaf: RETURN node.value == remaining
  remaining ← remaining - node.value
  RETURN hasPathSum(node.left, remaining)
      OR hasPathSum(node.right, remaining)`,
  javascript: `const hasPathSum = (root, targetSum) => {
  if (root === null) return false;
  if (root.left === null && root.right === null) {
    return targetSum === root.val;
  }
  const remaining = targetSum - root.val;
  return (
    hasPathSum(root.left, remaining) ||
    hasPathSum(root.right, remaining)
  );
};`,
  python: `class Solution:
  def hasPathSum(self, root, targetSum: int) -> bool:
    if root is None:
      return False
    if root.left is None and root.right is None:
      return targetSum == root.val
    remaining = targetSum - root.val
    return (
      self.hasPathSum(root.left, remaining)
      or self.hasPathSum(root.right, remaining)
    )`,
  cpp: `class Solution {
public:
  bool hasPathSum(TreeNode* root, int targetSum) {
    if (!root) return false;
    if (!root->left && !root->right) return targetSum == root->val;
    int remaining = targetSum - root->val;
    return hasPathSum(root->left, remaining)
        || hasPathSum(root->right, remaining);
  }
};`,
});

attachImplementations(gridDFS, {
  pseudocode: `count ← 0
FOR each cell:
  IF cell is land:
    count ← count + 1
    DFS(cell)

DFS(cell):
  IF out of bounds OR water: RETURN
  mark cell water
  DFS(each orthogonal neighbor)

RETURN count`,
  javascript: `const numIslands = (grid) => {
  if (!grid || grid.length === 0 || grid[0].length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  let islands = 0;

  const sink = (r, c) => {
    if (
      r < 0 || r >= rows ||
      c < 0 || c >= cols ||
      grid[r][c] !== '1'
    ) {
      return;
    }

    grid[r][c] = '0';
    sink(r + 1, c);
    sink(r - 1, c);
    sink(r, c + 1);
    sink(r, c - 1);
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        islands++;
        sink(r, c);
      }
    }
  }

  return islands;
};`,
  python: `class Solution:
  def numIslands(self, grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
      return 0
    rows, cols = len(grid), len(grid[0])

    def sink(row, col):
      if (
        row < 0 or row >= rows or
        col < 0 or col >= cols or
        grid[row][col] != '1'
      ):
        return
      grid[row][col] = '0'
      sink(row + 1, col)
      sink(row - 1, col)
      sink(row, col + 1)
      sink(row, col - 1)

    islands = 0
    for row in range(rows):
      for col in range(cols):
        if grid[row][col] == '1':
          islands += 1
          sink(row, col)
    return islands`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  void sink(vector<vector<char>>& grid, int row, int col) {
    if (row < 0 || row >= grid.size() ||
        col < 0 || col >= grid[0].size() ||
        grid[row][col] != '1') return;
    grid[row][col] = '0';
    sink(grid, row + 1, col);
    sink(grid, row - 1, col);
    sink(grid, row, col + 1);
    sink(grid, row, col - 1);
  }

public:
  int numIslands(vector<vector<char>>& grid) {
    if (grid.empty() || grid[0].empty()) return 0;
    int islands = 0;
    for (int r = 0; r < grid.size(); r++) {
      for (int c = 0; c < grid[0].size(); c++) {
        if (grid[r][c] == '1') {
          islands++;
          sink(grid, r, c);
        }
      }
    }
    return islands;
  }
};`,
});

attachImplementations(graphDFS, {
  pseudocode: `components ← 0
visited ← empty set

FUNCTION dfs(node):
  visited.add(node)
  FOR each neighbor of node:
    IF neighbor not in visited:
      dfs(neighbor)

FOR node in 0..n-1:
  IF node not in visited:
    components ← components + 1
    dfs(node)

RETURN components`,
  javascript: `const countComponents = (n, edges) => {
  const graph = Array.from({ length: n }, () => []);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const visited = new Set();
  let components = 0;

  const dfs = (node) => {
    visited.add(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) dfs(neighbor);
    }
  };

  for (let node = 0; node < n; node++) {
    if (!visited.has(node)) {
      components++;
      dfs(node);
    }
  }

  return components;
};`,
  python: `class Solution:
  def countComponents(self, n: int, edges: list[list[int]]) -> int:
    graph = [[] for _ in range(n)]
    for u, v in edges:
      graph[u].append(v)
      graph[v].append(u)

    visited = set()
    components = 0

    def dfs(node):
      visited.add(node)
      for neighbor in graph[node]:
        if neighbor not in visited:
          dfs(neighbor)

    for node in range(n):
      if node not in visited:
        components += 1
        dfs(node)

    return components`,
  cpp: `class Solution {
  void dfs(int node, const vector<vector<int>>& graph, vector<bool>& visited) {
    visited[node] = true;
    for (int neighbor : graph[node]) {
      if (!visited[neighbor]) dfs(neighbor, graph, visited);
    }
  }

public:
  int countComponents(int n, vector<vector<int>>& edges) {
    vector<vector<int>> graph(n);
    for (auto& e : edges) {
      graph[e[0]].push_back(e[1]);
      graph[e[1]].push_back(e[0]);
    }

    vector<bool> visited(n, false);
    int components = 0;

    for (int node = 0; node < n; node++) {
      if (!visited[node]) {
        components++;
        dfs(node, graph, visited);
      }
    }

    return components;
  }
};`,
});

// ============================================================
// DFS GROUP EXPORTS
// ============================================================
export const dfsSubPatterns = [treeDFS, pathSum, gridDFS, graphDFS];

export const dfsOverview = {
  id: 'dfs',
  title: 'Depth-First Search (DFS)',
  subtitle: 'Dive deep into paths, trees, connected components, and graphs',
  introduction:
    'Depth-First Search explores as far as possible along each branch before backtracking. It uses the call stack or an explicit stack. DFS is the primary tool for root-to-leaf path problems, tree traversals, connected components in grids and graphs, cloning graphs, and cycle detection. It is not the right tool for shortest path in an unweighted graph; BFS is.',
  coreConcept: {
    what:
      'Going as deep as possible along one path before trying another, while using recursion or an explicit stack to remember where to backtrack.',
    why:
      'DFS naturally maintains the active path. That makes it ideal for problems whose state depends on ancestors or on the current component.',
    when:
      'Tree traversals, root-to-leaf path sums, grid connected components, graph connected components, clone graph, cycle detection, backtracking.',
  },
  whenToUse: [
    'The problem asks for a root-to-leaf path or an ancestor-dependent value.',
    'You need to count connected components in a grid or graph.',
    'You need to clone a graph or detect a cycle.',
    'You need to explore all possibilities with backtracking.',
  ],
  whenNotToUse: [
    'Shortest path in an unweighted graph — BFS.',
    'Level-order output — BFS.',
    'Memoized overlapping subproblems — use DP.',
  ],
  recognitionClues: [
    '"Root-to-leaf path"',
    '"Number of islands"',
    '"Connected components"',
    '"Clone graph"',
    '"Cycle detection"',
    '"Permutations / subsets" — DFS + backtracking',
  ],
  importantProperties: [
    'Uses recursion or an explicit stack (LIFO).',
    'Space is O(H) for trees and O(V) for graphs.',
    'Does not guarantee shortest paths.',
    'A visited set is mandatory for general graphs.',
    'Deep graphs and skewed trees can overflow the JavaScript call stack.',
  ],
  decisionTree: `
Is the structure a tree, grid, or graph?
├─ Tree
│  ├─ Path-dependent answer → top-down DFS.
│  ├─ Child-aggregate answer → bottom-up DFS.
│  └─ Traversal order matters → pre/in/post-order.
├─ Grid
│  ├─ Count components → DFS sink.
│  ├─ Max area → DFS return count.
│  ├─ Boundary reachability → multi-source DFS/BFS.
│  └─ Word search → DFS + backtracking.
└─ Graph
   ├─ Components → DFS forest with visited set.
   ├─ Clone → DFS with old→new map.
   ├─ Cycle → visited + recursion stack / parent.
   └─ Topological sort → DFS post-order reversed or Kahn BFS.
`,
  comparison: [
    {
      aspect: 'Tree DFS traversal',
      when: 'Visit every node; path, copy, serialize',
      time: 'O(N)',
      space: 'O(H)',
    },
    {
      aspect: 'Top-down path DFS',
      when: 'Root-to-leaf sum, good nodes',
      time: 'O(N)',
      space: 'O(H)',
    },
    {
      aspect: 'Grid DFS',
      when: 'Connected components, flood fill, area',
      time: 'O(MN)',
      space: 'O(MN) worst-case recursion',
    },
    {
      aspect: 'Graph DFS',
      when: 'Components, clone, cycle, reachability',
      time: 'O(V + E)',
      space: 'O(V)',
    },
  ],
  commonMistakes: [
    {
      title: 'Infinite loops in grids or graphs',
      detail:
        'Always mark a cell or node as visited before recursing into its neighbors.',
    },
    {
      title: 'Forgetting the null base case',
      detail:
        'Tree DFS must check node === null before accessing left/right.',
    },
    {
      title: 'Confusing call stack with output',
      detail:
        'Backtracking shrinks the active path; it does not remove already-visited nodes from the output.',
    },
    {
      title: 'Recursing on deep structures',
      detail:
        'JavaScript call-stack limits can be hit on skewed trees, giant islands, or deep graphs. Use iterative DFS.',
    },
    {
      title: 'Checking root-to-leaf conditions at internal nodes',
      detail:
        'Path Sum must check only at leaves; otherwise a partial path can falsely satisfy the target.',
    },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Path Sum', url: 'https://leetcode.com/problems/path-sum/' },
    { level: 'Easy', title: 'Maximum Depth of Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
    { level: 'Easy', title: 'Invert Binary Tree', url: 'https://leetcode.com/problems/invert-binary-tree/' },
    { level: 'Medium', title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
    { level: 'Medium', title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Max Area of Island', url: 'https://leetcode.com/problems/max-area-of-island/' },
    { level: 'Medium', title: 'Subsets', url: 'https://leetcode.com/problems/subsets/' },
    { level: 'Hard', title: 'Binary Tree Maximum Path Sum', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  ],
};