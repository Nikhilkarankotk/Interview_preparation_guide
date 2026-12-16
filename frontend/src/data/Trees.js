export const validateBST = {
  id: 'validate-bst',
  patternId: 'trees',
  title: 'Validate a Binary Search Tree',
  subtitle: 'Carry Bounds Down the Tree',
  type: 'validate-bst',
  difficulty: 'Medium',

  // ── ENHANCED: Aligned with Striver A2Z "Validate BST" & NeetCode "Trees" ──
  coreConcept: {
    what: 'Every node must be strictly greater than all values in its left subtree and strictly smaller than all values in its right subtree.',
    why: 'Comparing only a node with its direct children misses violations deeper in a subtree. A descendant can satisfy its parent while violating a grandparent bound. Carrying an allowed (lower, upper) range down the recursion checks the entire ancestor chain — the "range propagation" mental model. At scale, this single O(N) pass replaces any approach that would re-walk ancestors.',
    when: 'The input is a binary tree and you must verify BST ordering, search paths, or enforce ancestor constraints. Also the foundation for "recover BST" (LC 99) and BST iterator problems.',
    properties: [
      'Use exclusive bounds (lower < val < upper) for the standard no-duplicates BST definition.',
      'A left child inherits the upper bound; a right child inherits the lower bound.',
      'An empty subtree is valid.',
      'Time is O(N); recursion uses O(H) stack space — but iterative inorder is also O(H) and avoids stack overflow on skewed trees.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Is this a valid BST?" — LeetCode 98, a Striver A2Z tree problem.',
      'A node may violate an ancestor bound despite fitting between its direct children.',
      'Search, insert, or delete in an ordered binary tree.',
      'Follow-up: "Recover the tree if exactly two nodes are swapped" — LeetCode 99.',
    ],
    inputs: ['Binary tree'],
    constraints: [
      'Clarify whether duplicates are allowed and where they belong (left or right).',
      'Node values may span the full 32-bit integer range; use wider sentinels or null checks.',
      'For very deep/skewed trees (N > ~10⁴), recursion in JS can overflow — use iterative inorder.',
    ],
  },

  // ── ENHANCED: 15-node tree with violation at depth 3 ──
  steps: [
    {
      id: 0,
      title: 'Set the Global Range at Root 10',
      explanation:
        '15-node tree: [10, 5, 15, 3, 7, 12, 20, 1, 4, 6, 14, 11, 13, 17, 25]. Begin at root 10 (idx 0) with range (-∞, +∞). WHY: The range encodes all ancestor constraints simultaneously — no need to walk back up the tree.',
      state: {
        tree: [10, 5, 15, 3, 7, 12, 20, 1, 4, 6, 14, 11, 13, 17, 25],
        currentIdx: 0,
        bounds: '(-∞, +∞)',
        visited: [],
        action: 'Check root 10 against the full range.',
      },
    },
    {
      id: 1,
      title: 'Narrow Range at Node 5',
      explanation:
        'Descend left to 5 (idx 1). Range becomes (-∞, 10) because 10 is the nearest ancestor with a stricter upper bound. Node 5 < 10 → valid. Descend right.',
      state: {
        tree: [10, 5, 15, 3, 7, 12, 20, 1, 4, 6, 14, 11, 13, 17, 25],
        currentIdx: 1,
        bounds: '(-∞, 10)',
        visited: [0],
        action: '5 < 10. Descend right, keep upper bound 10.',
      },
    },
    {
      id: 2,
      title: 'Narrow Range at Node 7',
      explanation:
        'Descend right to 7 (idx 4). Range becomes (5, 10): the lower bound 5 came from 7 being in 5\'s right subtree; the upper bound 10 came from 10\'s left subtree. Node 7 sits inside → valid. Descend right.',
      state: {
        tree: [10, 5, 15, 3, 7, 12, 20, 1, 4, 6, 14, 11, 13, 17, 25],
        currentIdx: 4,
        bounds: '(5, 10)',
        visited: [0, 1],
        action: '7 ∈ (5, 10). Descend right, lower bound becomes 7.',
      },
    },
    {
      id: 3,
      title: 'Catch the Ancestor Violation at 14',
      explanation:
        'Descend right to 14 (idx 10). Range becomes (7, 10). Node 14 > 7 (fits its parent 7) but 14 > 10 (violates the ancestor 10, since it is still inside 10\'s left subtree). Return false. WHY: This is exactly the case a naive parent-child check would miss — 14 > 7 passes the direct-parent test, but the ancestor bound (10) catches it.',
      state: {
        tree: [10, 5, 15, 3, 7, 12, 20, 1, 4, 6, 14, 11, 13, 17, 25],
        currentIdx: 10,
        bounds: '(7, 10)',
        visited: [0, 1, 4],
        action: '14 outside (7, 10). Return false.',
        found: true,
      },
    },
  ],

  // ── ENHANCED: JavaScript implementations ──
  jsCode: `// JavaScript — recursive range propagation (LC 98)
function isValidBST(root) {
  function validate(node, lower, upper) {
    if (!node) return true;
    if (node.val <= lower || node.val >= upper) return false;
    return validate(node.left, lower, node.val)
        && validate(node.right, node.val, upper);
  }
  return validate(root, -Infinity, Infinity);
}

// JavaScript — iterative inorder (strictly increasing check)
// Avoids recursion depth issues on skewed trees.
function isValidBSTIterative(root) {
  const stack = [];
  let curr = root;
  let prev = -Infinity;

  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    if (curr.val <= prev) return false;  // must be strictly increasing
    prev = curr.val;
    curr = curr.right;
  }
  return true;
}`,

  pseudocode: `FUNCTION isValid(node, lower, upper):
    IF node is null: RETURN true
    IF node.value <= lower OR node.value >= upper: RETURN false
    RETURN isValid(node.left, lower, node.value)
       AND isValid(node.right, node.value, upper)
RETURN isValid(root, -INFINITY, +INFINITY)`,

  implementations: {
    js: `// JavaScript — recursive range propagation
function isValidBST(root) {
  function validate(node, lower, upper) {
    if (!node) return true;
    if (node.val <= lower || node.val >= upper) return false;
    return validate(node.left, lower, node.val)
        && validate(node.right, node.val, upper);
  }
  return validate(root, -Infinity, Infinity);
}`,
    java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private boolean validate(TreeNode node, long lower, long upper) {
        if (node == null) return true;
        if (node.val <= lower || node.val >= upper) return false;
        return validate(node.left, lower, node.val)
            && validate(node.right, node.val, upper);
    }
}`,
    python: `class Solution:
    def isValidBST(self, root: TreeNode | None) -> bool:
        def validate(node, lower, upper):
            if node is None:
                return True
            if not lower < node.val < upper:
                return False
            return (validate(node.left, lower, node.val)
                    and validate(node.right, node.val, upper))
        return validate(root, float('-inf'), float('inf'))`,
    cpp: `#include <climits>
using namespace std;

class Solution {
    bool validate(TreeNode* node, long long lower, long long upper) {
        if (!node) return true;
        if (node->val <= lower || node->val >= upper) return false;
        return validate(node->left, lower, node->val)
            && validate(node->right, node->val, upper);
    }
public:
    bool isValidBST(TreeNode* root) {
        return validate(root, LLONG_MIN, LLONG_MAX);
    }
};`,
  },

  jsExplanation: [
    { line: 'validate(root, -Infinity, Infinity)', note: 'Use bounds wider than node values — or null checks — so integer extremes can still be valid nodes. Never use int sentinels.' },
    { line: 'node.val <= lower || node.val >= upper', note: 'Exclusive bounds reject duplicates in the standard BST definition.' },
    { line: 'validate(node.left, lower, node.val)', note: 'The current value becomes the strict upper bound for every descendant on the left.' },
    { line: 'if (curr.val <= prev) return false;', note: 'Iterative inorder: a BST\'s inorder traversal must be strictly increasing. O(H) space and avoids JS call-stack overflow on skewed trees.' },
  ],

  javaExplanation: [
    { line: 'validate(root, Long.MIN_VALUE, Long.MAX_VALUE)', note: 'Use bounds wider than node values so integer extremes can still be valid nodes.' },
    { line: 'node.val <= lower || node.val >= upper', note: 'Exclusive bounds reject duplicates in the standard BST definition.' },
    { line: 'validate(node.left, lower, node.val)', note: 'The current value becomes the strict upper bound for every descendant on the left.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation: 'Each node is checked once; the recursive call stack — or the iterative stack — is proportional to tree height. Balanced: O(log N); skewed: O(N). For N = 10⁵ on a skewed tree, the iterative inorder is mandatory in JS.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Checking only each node against its immediate children is also linear but incorrect because it misses ancestor-bound violations. A valid brute-force alternative is collecting the inorder traversal into an array and verifying it is strictly increasing — O(N) time and O(N) space.',
  },

  commonMistakes: [
    { title: 'Check only parent and child', detail: 'A deep descendant can violate a grandparent bound while still fitting relative to its parent. Always propagate ancestor bounds.' },
    { title: 'Use int sentinels', detail: 'An int sentinel rejects valid nodes at the integer limits. Use wider bounds (long/Infinity) or null checks.' },
    { title: 'Ignore duplicate policy', detail: 'Strict inequalities reject duplicates; change the bound convention only when the problem explicitly allows duplicates.' },
    { title: 'Recursion overflow on skewed trees', detail: 'JavaScript\'s call stack is limited. For very deep trees (N > ~10⁴), prefer the iterative inorder approach.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Validate Binary Search Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
    { level: 'Medium', title: 'Recover Binary Search Tree', url: 'https://leetcode.com/problems/recover-binary-search-tree/' },
    { level: 'Medium', title: 'Search in a Binary Search Tree', url: 'https://leetcode.com/problems/search-in-a-binary-search-tree/' },
    { level: 'Medium', title: 'Insert into a Binary Search Tree', url: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/' },
    { level: 'Medium', title: 'Binary Search Tree Iterator', url: 'https://leetcode.com/problems/binary-search-tree-iterator/' },
  ],

  quickRevision: [
    'Pass an allowed (lower, upper) range.',
    'Left tightens upper; right tightens lower.',
    'Use strict bounds unless duplicates are specified.',
    'Iterative inorder = strictly increasing check.',
    'O(N) time, O(H) space; iterative for deep trees.',
  ],
};

// ============================================================
// LOWEST COMMON ANCESTOR — Combine Results from Both Subtrees
// ============================================================
export const lowestCommonAncestor = {
  id: 'lowest-common-ancestor',
  patternId: 'trees',
  title: 'Lowest Common Ancestor',
  subtitle: 'Combine Results from Both Subtrees',
  type: 'lowest-common-ancestor',
  difficulty: 'Medium',

  coreConcept: {
    what: 'The LCA of two nodes is the deepest node that has both targets as descendants, with a node considered its own descendant.',
    why: 'A postorder recursion lets each subtree report whether it contains either target. The first node receiving a result from both sides is the answer. Mental model: each recursive call returns "I found one of the targets in my subtree" (or null). When both children return non-null, the current node is the branching point — the LCA. At scale this runs in a single O(N) pass regardless of tree depth.',
    when: 'Find the nearest shared ancestor in a general binary tree. A BST has a separate simpler O(H) solution using value ordering (LC 235).',
    properties: [
      'Recurse into both children — postorder is essential.',
      'If the current node is either target, return it immediately; its descendants cannot affect the LCA for this query.',
      'If left and right both return non-null, current is the LCA.',
      'The standard problem guarantees both targets exist; LC 1644 removes this guarantee and returns null if either is missing.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Lowest common ancestor" in a binary tree — LC 236, a Striver A2Z problem.',
      '"Lowest common ancestor" in a BST — LC 235, simpler value-based O(H) solution.',
      'Find the deepest shared branching point for two nodes.',
      'The input is not necessarily a BST.',
    ],
    inputs: ['Root and references to two nodes'],
    constraints: [
      'Clarify whether both target nodes are guaranteed to exist. If not, use the LC 1644 variant that tracks presence.',
      'Node values may be unique (LC 236) or duplicates may exist; use reference identity when target detection matters.',
      'For deep/skewed trees, recursion in JS can overflow — consider the iterative parent-map alternative.',
    ],
  },

  // ── ENHANCED: 15-node tree with LCA at depth 1 ──
  steps: [
    {
      id: 0,
      title: 'Start at Root 3, Search Both Subtrees',
      explanation:
        '15-node tree: [3, 5, 1, 6, 2, 0, 8, 7, 4, 9, 10, null, null, 11, 12, 13, 14]. Targets: 9 (idx 9) and 13 (idx 15). Root 3 (idx 0) is neither target, so we must explore BOTH subtrees — one target could be in the left subtree and the other in the right.',
      state: {
        tree: [3, 5, 1, 6, 2, 0, 8, 7, 4, 9, 10, null, null, 11, 12, 13, 14],
        currentIdx: 0,
        targets: [9, 13],
        visited: [],
        action: 'Search left (5) and right (1) from 3.',
      },
    },
    {
      id: 1,
      title: 'Descend Left: Node 5 Also Searches Both Sides',
      explanation:
        'Left recursion reaches 5 (idx 1). 5 is not a target, so it recurses into its left (6) and right (2). WHY: Both targets happen to live under 5 — one under 6, one under 2. The postorder combination at 5 will determine whether 5 is the LCA.',
      state: {
        tree: [3, 5, 1, 6, 2, 0, 8, 7, 4, 9, 10, null, null, 11, 12, 13, 14],
        currentIdx: 1,
        targets: [9, 13],
        visited: [0],
        action: '5 not target. Search left (6) and right (2).',
      },
    },
    {
      id: 2,
      title: 'Left Subtree Finds 13; Right Subtree Finds 9',
      explanation:
        'Under 6: descend 7 → 13. 13 is a target → return 13 immediately (its children 13/14 are not explored). Under 2: descend → 9. 9 is a target → return 9. Back at 5, left result = 13, right result = 9. WHY: Returning a target immediately is safe — its descendants cannot affect the LCA for this query.',
      state: {
        tree: [3, 5, 1, 6, 2, 0, 8, 7, 4, 9, 10, null, null, 11, 12, 13, 14],
        currentIdx: 7,
        targets: [9, 13],
        visited: [0, 1, 3, 7, 15, 4, 9],
        action: '13 found under 7; 9 found under 2. Both return to 5.',
      },
    },
    {
      id: 3,
      title: 'Combine at 5: Both Sides Returned → LCA = 5',
      explanation:
        'At node 5, left = 13 (non-null) and right = 9 (non-null). Both sides found a target → 5 is the lowest node whose subtrees contain both targets. Return 5. WHY: No deeper node can contain both targets because they are in opposite child subtrees of 5.',
      state: {
        tree: [3, 5, 1, 6, 2, 0, 8, 7, 4, 9, 10, null, null, 11, 12, 13, 14],
        currentIdx: 1,
        targets: [9, 13],
        visited: [0, 1, 3, 7, 15, 4, 9],
        result: 5,
        action: 'Both sides returned a target. LCA = 5.',
        found: true,
      },
    },
  ],

  jsCode: `// JavaScript — general binary tree LCA (LC 236)
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;

  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);

  // Both sides found a target → this node is the branching point
  if (left && right) return root;

  // Only one side found a target → propagate that candidate upward
  return left || right;
}

// JavaScript — BST LCA (LC 235), O(H) value-based shortcut
function lowestCommonAncestorBST(root, p, q) {
  while (root) {
    if (p.val < root.val && q.val < root.val) root = root.left;
    else if (p.val > root.val && q.val > root.val) root = root.right;
    else return root;
  }
  return null;
}`,

  pseudocode: `FUNCTION lca(node, p, q):
    IF node is null OR node is p OR node is q:
        RETURN node
    leftResult ← lca(node.left, p, q)
    rightResult ← lca(node.right, p, q)
    IF leftResult is not null AND rightResult is not null:
        RETURN node
    RETURN leftResult if it is not null, otherwise rightResult`,

  implementations: {
    js: `// JavaScript — postorder evidence combination
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}`,
    java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`,
    python: `class Solution:
    def lowestCommonAncestor(self, root, p, q):
        if root is None or root is p or root is q:
            return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left is not None and right is not None:
            return root
        return left if left is not None else right`,
    cpp: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (!root || root == p || root == q) return root;
        TreeNode* left = lowestCommonAncestor(root->left, p, q);
        TreeNode* right = lowestCommonAncestor(root->right, p, q);
        if (left && right) return root;
        return left ? left : right;
    }
};`,
  },

  jsExplanation: [
    { line: 'if (!root || root === p || root === q)', note: 'An empty branch contributes nothing; a target returns itself as evidence to its parent. Compare node references, not values, when duplicates may exist.' },
    { line: 'if (left && right) return root;', note: 'Targets were found on opposite sides, so this node is their lowest common ancestor — no deeper node can contain both.' },
    { line: 'return left || right;', note: 'If only one side found a target, propagate that candidate upward. If the other target is an ancestor of this node, the ancestor will handle the combination.' },
    { line: 'if (p.val < root.val && q.val < root.val) root = root.left;', note: 'BST shortcut: if both targets are smaller than root, the LCA must be in the left subtree. Reduces O(N) recursion to O(H) iteration.' },
  ],

  javaExplanation: [
    { line: 'if (root == null || root == p || root == q)', note: 'An empty branch contributes nothing; a target returns itself as evidence to its parent.' },
    { line: 'if (left != null && right != null) return root;', note: 'Targets were found on opposite sides, so this node is their lowest common ancestor.' },
    { line: 'return left != null ? left : right;', note: 'If only one side found a target, propagate that candidate upward.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation: 'Each node is visited at most once and recursion depth is tree height. For a BST, the value-based shortcut runs in O(H) without visiting the whole tree. On a skewed 10⁵-node tree, recursion in JS can overflow — an iterative parent-map approach is the safe alternative.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Store both root-to-target paths, then compare their common prefix. This is a valid alternative but uses explicit path storage and two traversals.',
  },

  commonMistakes: [
    { title: 'Return too early when finding one target', detail: 'NeetCode warns: returning as soon as you find p or q without considering that the other target might be in a different subtree leads to wrong answers. The postorder combination at the parent is what identifies the LCA.' },
    { title: 'Use value equality when node identity matters', detail: 'Duplicate values can exist in a general tree; compare node references for target detection.' },
    { title: 'Assume BST ordering in a general tree', detail: 'The value-based left/right shortcut is only valid for a BST (LC 235), not the general LC 236 problem.' },
    { title: 'Skip the presence assumption', detail: 'This concise recursion returns the found target if the other target is absent (LC 1644). Validate both exist when the problem does not guarantee them.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Lowest Common Ancestor of a Binary Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
    { level: 'Medium', title: 'Lowest Common Ancestor of a Binary Search Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
    { level: 'Medium', title: 'Lowest Common Ancestor of a Binary Tree II', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/' },
    { level: 'Medium', title: 'Lowest Common Ancestor of a Binary Tree III', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/' },
    { level: 'Hard', title: 'Lowest Common Ancestor of a Binary Tree IV', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/' },
  ],

  quickRevision: [
    'Return a target when found.',
    'Recurse left and right (postorder).',
    'Both non-null → current node is LCA.',
    'Only one non-null → propagate upward.',
    'O(N) time, O(H) stack; BST shortcut is O(H).',
  ],
};

// ============================================================
// TREE DIAMETER — Postorder Height + Best Path
// ============================================================
export const treeDiameter = {
  id: 'tree-diameter',
  patternId: 'trees',
  title: 'Tree Diameter',
  subtitle: 'Postorder Height + Best Path',
  type: 'tree-diameter',
  difficulty: 'Easy',

  coreConcept: {
    what: 'The diameter is the longest path between any two nodes, measured in edges; the path may or may not pass through the root.',
    why: 'At each node, the longest path passing through it is left height plus right height. A postorder traversal computes child heights once while maintaining the global best. Mental model: every node "reports" its height upward, and on the way up it also checks "what is the longest path that bends at me?" — the global maximum across all nodes is the diameter. At scale this is a single O(N) pass, never O(N²).',
    when: 'A tree asks for a longest path or a quantity that can be combined from left and right subtree summaries.',
    properties: [
      'Compute child heights before the parent — postorder is mandatory.',
      'Update the answer at every node, not only the root.',
      'With null height 0 and leaf height 1, leftHeight + rightHeight counts path edges.',
      'Time is O(N); each node is visited exactly once.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Longest path between any two nodes" — LC 543, a Striver A2Z problem.',
      'A tree problem combines information from both child subtrees.',
      'The best answer may be entirely inside one subtree — the root is not necessarily part of the longest path.',
      'Follow-up: "What about an N-ary tree?" — Meta frequently asks this variant.',
      'General graph version: "Tree Diameter" (LC 1245) given as an edge list.',
    ],
    inputs: ['Binary tree', 'N-ary tree (variant)', 'Undirected tree as edge list (variant)'],
    constraints: [
      'Check whether the requested path length counts edges or nodes. LC 543 counts edges; LC 1245 also counts edges.',
      'On a skewed 10⁵-node tree, recursion in JS can overflow — use the iterative postorder variant.',
    ],
  },

  // ── ENHANCED: 15-node perfect tree ──
  steps: [
    {
      id: 0,
      title: 'Leaves Report Height 1',
      explanation:
        '15-node perfect tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]. Leaves 8–15 (indices 7–14) each have no children, so height = 1 and local candidate = 0 + 0 = 0. WHY: A leaf has no path through it; its height contribution to its parent is 1 (counting the leaf itself).',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        currentIdx: 7,
        heights: { 7: 1, 8: 1, 9: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1 },
        best: 0,
        action: 'Leaves 8–15: height 1, candidate 0.',
      },
    },
    {
      id: 1,
      title: 'Level 2: Nodes 4–7 Combine Two Leaves Each',
      explanation:
        'Node 4 (idx 3) sees left=1 (from 8) and right=1 (from 9). Candidate through 4 = 1+1 = 2. Height = 1 + max(1,1) = 2. Same for nodes 5 (idx 4), 6 (idx 5), 7 (idx 6). Global best = 2. WHY: Each node bends a candidate path; only the taller branch matters for going upward.',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        currentIdx: 3,
        heights: { 3: 2, 4: 2, 5: 2, 6: 2 },
        leftHeight: 1,
        rightHeight: 1,
        best: 2,
        action: 'Nodes 4–7: candidate 2, height 2. Best = 2.',
      },
    },
    {
      id: 2,
      title: 'Level 1: Nodes 2 and 3 Combine Height-2 Subtrees',
      explanation:
        'Node 2 (idx 1): left=2 (from 4), right=2 (from 5), candidate = 4, height = 3. Node 3 (idx 2): left=2 (from 6), right=2 (from 7), candidate = 4, height = 3. Global best = 4. WHY: The candidate path bends at node 2 — from deepest in 4\'s subtree to deepest in 5\'s subtree.',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        currentIdx: 1,
        heights: { 1: 3, 2: 3 },
        leftHeight: 2,
        rightHeight: 2,
        best: 4,
        action: 'Nodes 2 and 3: candidate 4, height 3. Best = 4.',
      },
    },
    {
      id: 3,
      title: 'Root 1: Combine Height-3 Subtrees → Best = 6',
      explanation:
        'Root 1 (idx 0): left=3 (from 2), right=3 (from 3), candidate = 6, height = 4. Global best = 6. Path: 8 → 4 → 2 → 1 → 3 → 6 → 12 (6 edges). WHY: The diameter is the global max over all bending points — here the root happens to be the best, but it could be any node.',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        currentIdx: 0,
        heights: { 0: 4 },
        leftHeight: 3,
        rightHeight: 3,
        best: 6,
        action: 'Through root: 3 + 3 = 6 edges. Best = 6.',
        found: true,
      },
    },
  ],

  jsCode: `// JavaScript — recursive postorder diameter (LC 543)
function diameterOfBinaryTree(root) {
  let diameter = 0;

  function height(node) {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    diameter = Math.max(diameter, left + right); // path bending at this node
    return 1 + Math.max(left, right);            // height in nodes for parent
  }

  height(root);
  return diameter;
}

// JavaScript — N-ary tree diameter variant (Meta follow-up)
// At each node, find the TWO tallest child heights and sum them.
function diameterOfNaryTree(root) {
  let diameter = 0;

  function height(node) {
    if (!node) return 0;
    let top1 = 0, top2 = 0;
    for (const child of node.children) {
      const h = height(child);
      if (h > top1) { top2 = top1; top1 = h; }
      else if (h > top2) { top2 = h; }
    }
    diameter = Math.max(diameter, top1 + top2);
    return 1 + top1;
  }

  height(root);
  return diameter;
}`,

  pseudocode: `diameter ← 0
FUNCTION height(node):
    IF node is null: RETURN 0
    leftHeight ← height(node.left)
    rightHeight ← height(node.right)
    diameter ← MAX(diameter, leftHeight + rightHeight)
    RETURN 1 + MAX(leftHeight, rightHeight)
height(root)
RETURN diameter`,

  implementations: {
    js: `// JavaScript — recursive postorder
function diameterOfBinaryTree(root) {
  let diameter = 0;
  function height(node) {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    diameter = Math.max(diameter, left + right);
    return 1 + Math.max(left, right);
  }
  height(root);
  return diameter;
}`,
    java: `class Solution {
    private int diameter;
    public int diameterOfBinaryTree(TreeNode root) {
        diameter = 0;
        height(root);
        return diameter;
    }
    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        int right = height(node.right);
        diameter = Math.max(diameter, left + right);
        return 1 + Math.max(left, right);
    }
}`,
    python: `class Solution:
    def diameterOfBinaryTree(self, root) -> int:
        diameter = 0
        def height(node):
            nonlocal diameter
            if node is None:
                return 0
            left = height(node.left)
            right = height(node.right)
            diameter = max(diameter, left + right)
            return 1 + max(left, right)
        height(root)
        return diameter`,
    cpp: `#include <algorithm>
using namespace std;
class Solution {
    int diameter = 0;
    int height(TreeNode* node) {
        if (!node) return 0;
        int left = height(node->left);
        int right = height(node->right);
        diameter = max(diameter, left + right);
        return 1 + max(left, right);
    }
public:
    int diameterOfBinaryTree(TreeNode* root) {
        diameter = 0;
        height(root);
        return diameter;
    }
};`,
  },

  jsExplanation: [
    { line: 'const left = height(node.left); const right = height(node.right);', note: 'Postorder ensures both child summaries are available before processing this node.' },
    { line: 'diameter = Math.max(diameter, left + right);', note: 'Consider a path whose highest point (bending point) is this node. This update happens at every node, not just the root.' },
    { line: 'return 1 + Math.max(left, right);', note: 'Return the height in nodes so the parent can form its candidate path. Only the taller branch matters for going upward.' },
    { line: 'diameter = Math.max(diameter, top1 + top2);', note: 'N-ary variant: sum the two tallest child heights instead of just left + right. This is the Meta follow-up.' },
  ],

  javaExplanation: [
    { line: 'int left = height(node.left); int right = height(node.right);', note: 'Postorder ensures both child summaries are available before processing this node.' },
    { line: 'diameter = Math.max(diameter, left + right);', note: 'Consider a path whose highest point is this node.' },
    { line: 'return 1 + Math.max(left, right);', note: 'Return the height in nodes so the parent can form its candidate path.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation: 'Each node is visited once and the call stack follows tree height. Balanced: O(log N); skewed: O(N). On a 10⁵-node skewed tree, recursion in JS can overflow — an iterative postorder with an explicit stack is the safe alternative.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(H)',
    note: 'Recompute subtree heights independently at every node. Correct but wasteful — each height calculation is O(subtree size).',
  },

  commonMistakes: [
    { title: 'Return the root height as the diameter', detail: 'The longest path can be entirely inside a subtree; maintain a global best at every node.' },
    { title: 'Mix edge and node counts', detail: 'With null height 0 and leaf height 1, left + right counts path edges. This matches LC 543. If the problem counts nodes, you need an offset.' },
    { title: 'Only check the root', detail: 'The "bending point" can be any node. The global maximum must be updated at every node during postorder.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Diameter of Binary Tree', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
    { level: 'Medium', title: 'Tree Diameter (undirected edge list)', url: 'https://leetcode.com/problems/tree-diameter/' },
    { level: 'Easy', title: 'Maximum Depth of Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
    { level: 'Easy', title: 'Balanced Binary Tree', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
    { level: 'Hard', title: 'Binary Tree Maximum Path Sum', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  ],

  quickRevision: [
    'Postorder: get child heights first.',
    'Candidate through node = left height + right height.',
    'Update global best at every node.',
    'Return 1 + max child height.',
    'N-ary variant: sum the two tallest child heights.',
  ],
};

// ============================================================
// KTH SMALLEST IN A BST — Inorder Is Sorted Order
// ============================================================
export const kthSmallestBST = {
  id: 'kth-smallest-bst',
  patternId: 'trees',
  title: 'Kth Smallest in a BST',
  subtitle: 'Inorder Is Sorted Order',
  type: 'kth-smallest-bst',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Inorder traversal of a BST visits values in ascending order, so the kth visited node is the kth smallest.',
    why: 'The BST ordering invariant turns a tree selection problem into an ordered traversal. An iterative stack can stop as soon as k nodes are visited — you don\'t need the full traversal. Mental model: the BST is a sorted array "folded" into a tree; inorder traversal is how you "unfold" it. At scale, early stopping keeps the work at O(H+k), not O(N).',
    when: 'Select a rank from a BST. For frequent insert/delete and repeated rank queries, augment the BST with subtree sizes (the LeetCode follow-up).',
    properties: [
      'Inorder order is nondecreasing for a BST.',
      'Early stop avoids traversing nodes larger than the answer.',
      'Time O(H + k), stack space O(H).',
      'With subtree-size augmentation, each query is O(H).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Kth smallest element in a BST" — LC 230, in Striver\'s A2Z list.',
      'Order statistic over a BST.',
      'Inorder traversal produces sorted order — this is the fundamental BST property.',
      'Follow-up: "What if the BST is modified frequently?" → subtree-size augmentation.',
    ],
    inputs: ['BST root', '1-based rank k'],
    constraints: [
      'Assume 1 <= k <= node count; handle invalid k according to the problem contract.',
      'Follow-up: for frequent modifications, augment each node with the size of its subtree to achieve O(H) per query.',
      'On a skewed 10⁵-node BST, recursion in JS can overflow — the iterative stack version handles this cleanly.',
    ],
  },

  // ── ENHANCED: 15-node perfect BST, k = 10 ──
  steps: [
    {
      id: 0,
      title: 'Descend the Left Spine',
      explanation:
        '15-node perfect BST: [8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15]. k = 10. Push root 8 and descend left: 8 → 4 → 2 → 1. Stack = [8, 4, 2, 1], current = null. WHY: The leftmost node is always the minimum — the left spine holds the smallest unvisited values.',
      state: {
        tree: [8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15],
        currentIdx: 7,
        bounds: 'stack: [8, 4, 2, 1]',
        visited: [],
        action: 'Descend left to the smallest value.',
      },
    },
    {
      id: 1,
      title: 'Visit 1–7 (7 Nodes Visited, k = 3 Remaining)',
      explanation:
        'Pop 1 (k=9), then 2 (k=8), push 3 and pop it (k=7), pop 4 (k=6), push 5 and pop it (k=5), pop 6 (k=4), push 7 and pop it (k=3). Seven nodes visited, k is now 3. WHY: Inorder visits values in strictly ascending order — early stopping is valid because no later node can be smaller than the kth one.',
      state: {
        tree: [8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15],
        currentIdx: 10,
        bounds: 'stack: [8] | visited: 1–7',
        visited: [7, 3, 8, 1, 9, 4, 10],
        action: '7 nodes visited. k = 3 remaining.',
      },
    },
    {
      id: 2,
      title: 'Visit 8 and 9 (k = 1 Remaining)',
      explanation:
        'Pop 8 (k=2), then push 12 and descend to 9. Pop 9 (k=1). Nine nodes visited. WHY: The iterative stack pushes right subtrees lazily — we only descend into 12\'s subtree because we have not yet reached k.',
      state: {
        tree: [8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15],
        currentIdx: 5,
        bounds: 'stack: [12, 10] | visited: 1–9',
        visited: [7, 3, 8, 1, 9, 4, 10, 0, 11],
        action: 'Visited 8 and 9. k = 1 remaining.',
      },
    },
    {
      id: 3,
      title: 'Visit 10 → Return 10',
      explanation:
        'Pop 10 (k=0). Return 10 immediately. WHY: 10 is the 10th node visited in inorder, which by BST ordering is the 10th smallest value. We never touch nodes 11–15.',
      state: {
        tree: [8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15],
        currentIdx: 5,
        bounds: 'k reached 0',
        visited: [7, 3, 8, 1, 9, 4, 10, 0, 11, 5],
        targets: [10],
        result: 10,
        action: '10th inorder value is 10. Return 10.',
        found: true,
      },
    },
  ],

  jsCode: `// JavaScript — iterative inorder with early stop (LC 230)
function kthSmallest(root, k) {
  const stack = [];
  let node = root;

  while (node || stack.length) {
    while (node) {
      stack.push(node);
      node = node.left;        // descend to smallest unvisited
    }
    node = stack.pop();        // visit
    if (--k === 0) return node.val;
    node = node.right;         // move to right subtree
  }
  return -1; // invalid k
}

// Follow-up: augment BST with subtree size for O(H) per query
// Node structure: { val, left, right, size }
// After insert/delete, update size = 1 + size(left) + size(right) on the path.
function kthSmallestAugmented(root, k) {
  let node = root;
  while (node) {
    const leftSize = node.left ? node.left.size : 0;
    if (k === leftSize + 1) return node.val;
    if (k <= leftSize) node = node.left;
    else { k -= leftSize + 1; node = node.right; }
  }
  return -1;
}`,

  pseudocode: `stack ← empty; node ← root
WHILE node is not null OR stack not empty:
    WHILE node is not null: push node; node ← node.left
    node ← pop stack; k ← k - 1
    IF k == 0: RETURN node.value
    node ← node.right`,

  implementations: {
    js: `// JavaScript — iterative inorder with early stop
function kthSmallest(root, k) {
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) { stack.push(node); node = node.left; }
    node = stack.pop();
    if (--k === 0) return node.val;
    node = node.right;
  }
  return -1;
}`,
    java: `import java.util.ArrayDeque;
import java.util.Deque;
class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode node = root;
        while (node != null || !stack.isEmpty()) {
            while (node != null) { stack.push(node); node = node.left; }
            node = stack.pop();
            if (--k == 0) return node.val;
            node = node.right;
        }
        return -1;
    }
}`,
    python: `class Solution:
    def kthSmallest(self, root, k: int) -> int:
        stack, node = [], root
        while node or stack:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            k -= 1
            if k == 0:
                return node.val
            node = node.right
        return -1`,
    cpp: `#include <vector>
using namespace std;
class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        vector<TreeNode*> stack;
        TreeNode* node = root;
        while (node || !stack.empty()) {
            while (node) { stack.push_back(node); node = node->left; }
            node = stack.back(); stack.pop_back();
            if (--k == 0) return node->val;
            node = node->right;
        }
        return -1;
    }
};`,
  },

  jsExplanation: [
    { line: 'while (node) { stack.push(node); node = node.left; }', note: 'Push the left spine so the next pop is the smallest unvisited value.' },
    { line: 'if (--k === 0) return node.val;', note: 'Count visited nodes in sorted inorder order and stop at rank k. Early stop gives O(H+k) instead of O(N).' },
    { line: 'const leftSize = node.left ? node.left.size : 0;', note: 'Follow-up: subtree-size augmentation lets you skip entire subtrees in O(1), reducing each query to O(H).' },
  ],

  javaExplanation: [
    { line: 'while (node != null) { stack.push(node); node = node.left; }', note: 'Push the left spine so the next pop is the smallest unvisited value.' },
    { line: 'if (--k == 0) return node.val;', note: 'Count visited nodes in sorted inorder order and stop at rank k.' },
  ],

  complexity: {
    time: 'O(H + k)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation: 'The traversal descends at most one path and visits k nodes before returning. With subtree-size augmentation, each query is O(H) — important for the follow-up. On a skewed BST, the iterative stack avoids JS call-stack overflow.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(N)',
    note: 'Traverse every node into an array, sort it, and select index k-1. Correct but ignores the BST ordering entirely.',
  },

  commonMistakes: [
    { title: 'Return the kth node in preorder', detail: 'Only inorder traversal of a BST is sorted. Preorder and postorder do not preserve the ordering.' },
    { title: 'Use zero-based k accidentally', detail: 'The interview problem usually defines k as 1-based.' },
    { title: 'Ignore the follow-up', detail: 'The LeetCode follow-up asks about frequent modifications. Mention subtree-size augmentation — it is the expected answer.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Kth Smallest Element in a BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
    { level: 'Medium', title: 'Binary Search Tree Iterator', url: 'https://leetcode.com/problems/binary-search-tree-iterator/' },
    { level: 'Easy', title: 'Minimum Absolute Difference in BST', url: 'https://leetcode.com/problems/minimum-absolute-difference-in-bst/' },
    { level: 'Easy', title: 'Balanced Binary Tree', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
  ],

  quickRevision: [
    'BST inorder is sorted.',
    'Use iterative stack for O(H) space.',
    'Decrement k on each visit; stop at 0.',
    'Follow-up: augment subtree sizes for O(H) queries.',
  ],
};

// ============================================================
// BALANCED BINARY TREE — Height Plus Validity
// ============================================================
export const balancedTree = {
  id: 'balanced-binary-tree',
  patternId: 'trees',
  title: 'Balanced Binary Tree',
  subtitle: 'Height Plus Validity',
  type: 'balanced-binary-tree',
  difficulty: 'Easy',

  coreConcept: {
    what: 'A binary tree is height-balanced when every node\'s left and right subtree heights differ by at most one.',
    why: 'A postorder traversal can return subtree height while propagating an invalid sentinel as soon as an imbalance is found. Mental model: every node reports "my height" and "am I balanced?" in one bottom-up pass — if any child is already unbalanced, the parent immediately knows the whole tree is unbalanced and can short-circuit. At scale this is a single O(N) pass, never O(N²).',
    when: 'Check whether recursive operations can remain logarithmic, or combine a balance predicate with subtree height.',
    properties: [
      'Height is computed bottom-up (postorder).',
      'Return -1 (or a sentinel) to signal an unbalanced subtree.',
      'Time O(N), recursion space O(H).',
      'An iterative bottom-up version avoids recursion stack overflow on skewed trees.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Every node\'s two subtree heights must differ by no more than one" — LC 110, a Striver A2Z problem.',
      'A naive solution recomputes heights at every node → O(N²).',
      'The parent needs both height and validity from its children.',
      'Follow-up: "Can you do it iteratively?" — yes, with a reverse-level-order stack.',
    ],
    inputs: ['Binary tree'],
    constraints: [
      'A skewed tree can make recursion depth O(N) — consider the iterative alternative.',
      'For N = 10⁵ on a skewed tree, the recursive version can overflow the JS call stack.',
    ],
  },

  // ── ENHANCED: 13-node tree, imbalance detected at node 5 (depth 1) ──
  steps: [
    {
      id: 0,
      title: 'Leaves Report Height 1',
      explanation:
        '13-node tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 11, null, null, null, null, 10, null, null, null, null, null, 12, 13]. Leaves 10 (idx 15), 9 (idx 8), 6 (idx 5), 7 (idx 6), 12 (idx 21), 13 (idx 22) each have height 1. WHY: A leaf has no children, so its height is 1 and it is trivially balanced.',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 11, null, null, null, null, 10, null, null, null, null, null, 12, 13],
        currentIdx: 7,
        visited: [15, 8, 5, 6, 21, 22],
        action: 'Leaves 10, 9, 6, 7, 12, 13 → height 1.',
      },
    },
    {
      id: 1,
      title: 'Node 8 and 11 Are Balanced; Node 4 Is Balanced; Node 5 Is UNBALANCED',
      explanation:
        'Node 8 (idx 7): left=1 (from 10), right=0, diff=1, height 2 — balanced. Node 11 (idx 10): left=1 (from 12), right=1 (from 13), height 2 — balanced. Node 4 (idx 3): left=2 (from 8), right=1 (from 9), diff=1, height 3 — balanced. Node 5 (idx 4): left=0 (no left child), right=2 (from 11), diff=2 → UNBALANCED. Return -1. WHY: The local height condition must hold at every node — 5 fails |0 - 2| <= 1.',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 11, null, null, null, null, 10, null, null, null, null, null, 12, 13],
        currentIdx: 4,
        leftHeight: 0,
        rightHeight: 2,
        visited: [15, 8, 5, 6, 21, 22, 7, 10, 3],
        action: 'Node 5: left=0, right=2 → diff 2. Return -1.',
        found: true,
      },
    },
    {
      id: 2,
      title: 'Propagate -1 Up: 2 → 1 → -1',
      explanation:
        'Node 2 (idx 1) sees its left child (5) returned -1 → immediately return -1. Node 1 (idx 0) sees its left child (2) returned -1 → immediately return -1. The whole tree is unbalanced. WHY: The sentinel short-circuits — once an imbalance is detected, no ancestor needs to compute its own height difference. This is what keeps the solution O(N).',
      state: {
        tree: [1, 2, 3, 4, 5, 6, 7, 8, 9, null, 11, null, null, null, null, 10, null, null, null, null, null, 12, 13],
        currentIdx: 0,
        visited: [15, 8, 5, 6, 21, 22, 7, 10, 3, 4, 1, 0],
        result: false,
        action: 'Propagate -1: 5 → 2 → 1. Tree is unbalanced.',
        found: true,
      },
    },
  ],

  jsCode: `// JavaScript — recursive postorder (return -1 for unbalanced)
function isBalanced(root) {
  function height(node) {
    if (!node) return 0;
    const left = height(node.left);
    if (left === -1) return -1;           // short-circuit: left already unbalanced
    const right = height(node.right);
    if (right === -1 || Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
  }
  return height(root) !== -1;
}

// JavaScript — iterative bottom-up (avoids recursion depth issues)
function isBalancedIterative(root) {
  if (!root) return true;
  const stack = [root];
  const order = [];
  while (stack.length) {
    const node = stack.pop();
    order.push(node);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  // Process in reverse order (bottom-up)
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const leftH = node.left ? node.left._h : 0;
    const rightH = node.right ? node.right._h : 0;
    if (Math.abs(leftH - rightH) > 1) return false;
    node._h = 1 + Math.max(leftH, rightH);
  }
  return true;
}`,

  pseudocode: `HEIGHT(node):
    IF node is null: RETURN 0
    left ← HEIGHT(node.left); IF left == -1: RETURN -1
    right ← HEIGHT(node.right); IF right == -1: RETURN -1
    IF ABS(left - right) > 1: RETURN -1
    RETURN 1 + MAX(left, right)
RETURN HEIGHT(root) != -1`,

  implementations: {
    js: `// JavaScript — recursive postorder
function isBalanced(root) {
  function height(node) {
    if (!node) return 0;
    const left = height(node.left);
    if (left === -1) return -1;
    const right = height(node.right);
    if (right === -1 || Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
  }
  return height(root) !== -1;
}`,
    java: `class Solution {
    public boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }
    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        if (left == -1) return -1;
        int right = height(node.right);
        if (right == -1 || Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    }
}`,
    python: `class Solution:
    def isBalanced(self, root) -> bool:
        def height(node):
            if node is None:
                return 0
            left = height(node.left)
            if left == -1:
                return -1
            right = height(node.right)
            if right == -1 or abs(left - right) > 1:
                return -1
            return 1 + max(left, right)
        return height(root) != -1`,
    cpp: `#include <algorithm>
#include <cstdlib>
using namespace std;
class Solution {
    int height(TreeNode* node) {
        if (!node) return 0;
        int left = height(node->left);
        if (left == -1) return -1;
        int right = height(node->right);
        if (right == -1 || abs(left - right) > 1) return -1;
        return 1 + max(left, right);
    }
public:
    bool isBalanced(TreeNode* root) { return height(root) != -1; }
};`,
  },

  jsExplanation: [
    { line: 'if (left === -1) return -1;', note: 'Propagate an already-detected imbalance upward without reprocessing other subtrees — this short-circuit is what keeps the solution O(N).' },
    { line: 'if (Math.abs(left - right) > 1) return -1;', note: 'The local height condition must hold at every node, not just the root.' },
    { line: 'node._h = 1 + Math.max(leftH, rightH);', note: 'Iterative variant: store height on the node itself and process nodes bottom-up from a reversed traversal order.' },
  ],

  javaExplanation: [
    { line: 'if (left == -1) return -1;', note: 'Propagate an already-detected imbalance upward.' },
    { line: 'if (Math.abs(left - right) > 1) return -1;', note: 'The local height condition must hold at every node.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(H)',
    aux: 'O(H)',
    explanation: 'Each node is visited once; recursive stack follows tree height. The iterative version uses an explicit O(N) order array plus O(H) stack, still O(N) space overall.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(H)',
    note: 'At every node, independently recompute left and right subtree heights. This visits each subtree many times.',
  },

  commonMistakes: [
    { title: 'Check only the root heights', detail: 'Every subtree must be balanced, not only the root\'s two child heights. The sentinel must propagate from any node.' },
    { title: 'Recompute height repeatedly', detail: 'Return height and validity in one postorder traversal for O(N) time. Do not call a separate height function at each node.' },
    { title: 'Recursion overflow on skewed trees', detail: 'JavaScript\'s call stack is limited. Use the iterative bottom-up version for very deep trees.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Balanced Binary Tree', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
    { level: 'Easy', title: 'Maximum Depth of Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
    { level: 'Easy', title: 'Minimum Depth of Binary Tree', url: 'https://leetcode.com/problems/minimum-depth-of-binary-tree/' },
    { level: 'Medium', title: 'Diameter of Binary Tree', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
  ],

  quickRevision: [
    'Postorder height.',
    'Difference <= 1 at every node.',
    'Propagate -1 on imbalance (short-circuit).',
    'O(N), not O(N²).',
    'Iterative bottom-up avoids stack overflow.',
  ],
};

// ============================================================
// EXPORTS & OVERVIEW
// ============================================================

export const treesSubPatterns = [
  validateBST,
  lowestCommonAncestor,
  treeDiameter,
  kthSmallestBST,
  balancedTree,
];

export const treesOverview = {
  id: 'trees',
  title: 'Trees & Binary Search Trees',
  subtitle: 'Recursive structure, ordered search, and subtree summaries',
  introduction:
    'Tree interview problems often become simpler once each recursive call has a precise contract: validate a range, return a target candidate, or summarize subtree height. Striver\'s A2Z sheet covers this territory systematically — binary tree traversals, balanced/diameter checks, LCA, and k-th smallest in BST. NeetCode groups Trees as 15 essential problems with DFS, BFS, and tree construction as the key patterns. The patterns here complement the traversal and path-sum material in DFS.',

  coreConcept: {
    what: 'A tree is a recursively defined structure: each node is a root of smaller subtrees.',
    why: 'Choosing what a recursive call returns lets parent nodes combine local results into a global answer. The return value is the "contract" — validate with it, propagate evidence with it, or summarize height with it.',
    when: 'The input is hierarchical, ordered as a BST, or asks about paths and subtree properties.',
  },

  whenToUse: [
    'A node has left/right children or parent-child relationships.',
    'The answer depends on ancestor constraints (BST validation, LCA).',
    'A result combines information from multiple subtrees (diameter, balance).',
    'The problem asks for search, ordering, depth, balance, or common ancestors.',
    'A BST property (inorder sorted, left < node < right) can be exploited for selection.',
  ],

  recognitionClues: [
    '"Validate BST" or ordered search — range propagation.',
    '"Lowest common ancestor" — postorder evidence combination.',
    '"Diameter / balanced / maximum depth" — postorder height summary.',
    '"Kth smallest in BST" — inorder traversal with early stop.',
    'A recursive answer can be summarized for the parent.',
  ],

  importantProperties: [
    'Define the recursive return value before coding — the "contract" drives correctness.',
    'BST validity needs ancestor bounds, not only parent comparisons.',
    'Postorder is natural when a parent needs child results.',
    'Recursive space is O(H): O(log N) for balanced trees, O(N) when skewed.',
    'Clarify duplicate policy and whether path length counts edges or nodes.',
    'For very deep trees in JavaScript, prefer iterative equivalents (inorder stack, bottom-up balance check) to avoid call-stack overflow.',
  ],

  comparison: [
    { aspect: 'BST Bounds', when: 'Validate ordered ancestor constraints', time: 'O(N)', space: 'O(H)' },
    { aspect: 'LCA', when: 'Combine target evidence from both sides', time: 'O(N)', space: 'O(H)' },
    { aspect: 'Tree DP (diameter/balance)', when: 'Combine left/right subtree summaries', time: 'O(N)', space: 'O(H)' },
    { aspect: 'BST Selection', when: 'Rank query via inorder or subtree sizes', time: 'O(H+k)', space: 'O(H)' },
  ],

  // ── NEW: Scaling notes for large inputs ──
  scalingNotes: {
    title: 'Handling Large Inputs in Interviews',
    points: [
      'All five patterns run in O(N) — each node is visited exactly once. The recursive stack is O(H), which is O(log N) for balanced trees and O(N) for skewed trees.',
      'JavaScript\'s call stack is limited (~10⁴–10⁵ frames depending on engine). For N > 10⁴ on a skewed tree, use the iterative equivalents: inorder stack for kth-smallest / validate-BST, explicit stack for balance, and head-pointer BFS when mixing with breadth-first patterns.',
      'For repeated rank queries on a BST (kth-smallest follow-up), subtree-size augmentation gives O(H) per query instead of O(H+k) — critical when k is large and queries are many.',
      'When the tree is given as an edge list (e.g., LC 1245 Tree Diameter), convert to adjacency list first. The same postorder logic applies on the resulting rooted tree, or use two BFS passes for the undirected version.',
      'State-space discipline: never allocate new arrays inside the recursive call — pass accumulators (diameter, best) through closure variables or objects to keep memory at O(H).',
    ],
  },

  commonMistakes: [
    { title: 'Forget ancestor constraints', detail: 'A node can satisfy its parent and still violate a higher ancestor (validate BST).' },
    { title: 'Do not state the recursive contract', detail: 'Ambiguous return values make tree recursions hard to prove and easy to break.' },
    { title: 'Ignore skewed trees', detail: 'Recursive depth can be O(N), not always O(log N). Use iterative variants when depth is a concern.' },
    { title: 'Return too early in LCA', detail: 'Finding one target is not enough — the postorder combination at the parent is what identifies the LCA.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Binary Tree Inorder Traversal', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/' },
    { level: 'Medium', title: 'Validate Binary Search Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
    { level: 'Medium', title: 'Lowest Common Ancestor of a Binary Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
    { level: 'Easy', title: 'Diameter of Binary Tree', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
    { level: 'Medium', title: 'Kth Smallest Element in a BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
    { level: 'Easy', title: 'Balanced Binary Tree', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
    { level: 'Medium', title: 'Binary Tree Maximum Path Sum', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
  ],

  triageGuide: {
    title: '30-Second Tree Pattern Triage',
    signals: [
      { signal: 'Ordered ancestor constraint?', pattern: 'Validate BST — range propagation' },
      { signal: 'Deepest shared ancestor of two nodes?', pattern: 'LCA — postorder evidence combination' },
      { signal: 'Longest path between any two nodes?', pattern: 'Diameter — postorder height + global best' },
      { signal: 'Rank / order statistic in a BST?', pattern: 'Inorder traversal or subtree-size augmentation' },
      { signal: 'Every subtree height difference <= 1?', pattern: 'Balanced — postorder height + sentinel' },
      { signal: 'Need frequent kth-smallest queries with inserts/deletes?', pattern: 'Augment BST with subtree sizes' },
    ],
  },
};