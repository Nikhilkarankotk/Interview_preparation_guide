import { attachImplementations } from './attachImplementations';

// ============================================================
// LEVEL ORDER TRAVERSAL — The Layer Cake
// ============================================================
export const levelOrder = {
  id: 'level-order',
  patternId: 'bfs',
  title: 'Level Order Traversal',
  subtitle: 'The Layer Cake',
  type: 'level-order',
  difficulty: 'Medium',

  // ── ENHANCED: Aligned with NeetCode "Trees" & Striver "Level Order Traversal (BFS)" ──
  coreConcept: {
    what: 'Traverse a tree level by level, from top to bottom, left to right.',
    why: 'A Queue (FIFO) maintains the order of nodes. By processing all nodes currently in the queue before adding their children, we naturally process the tree layer by layer. This is the canonical BFS on a tree.',
    when: 'When you need to process a tree level by level (e.g., right side view, average of levels, zigzag traversal), or find the minimum depth of a tree.',
    properties: [
      'Uses a Queue (FIFO) — in JavaScript, use a head pointer instead of Array.shift() for O(1) dequeue.',
      'We take a snapshot of the queue size at the start of each level.',
      'The queue size tells us exactly how many nodes are in the current level.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Level order traversal" — LeetCode 102.',
      '"Minimum depth of a binary tree" — LeetCode 111.',
      '"Right side view of a tree" — LeetCode 199.',
      '"Average of levels in a binary tree" — LeetCode 637.',
      '"Zigzag level order traversal" — LeetCode 103.',
    ],
    inputs: ['Binary Tree'],
    constraints: ['O(N) time', 'O(N) space — the queue holds at most one full level'],
  },

  // ── ENHANCED: Step-by-step intuition with deeper "WHY" at each step ──
  steps: [
    {
      id: 0,
      title: 'Initialize Queue',
      explanation:
        'We start by pushing the root node (3) into the queue. WHY: BFS always starts at the root and explores outwards. The queue will manage the order of nodes to visit. In JavaScript, we avoid Array.shift() because it is O(n); instead, we use a head pointer to achieve O(1) dequeue.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 3,
        queue: [3],
        level: 0,
        result: [],
        action: 'Push root to queue.',
      },
    },
    {
      id: 1,
      title: 'Level 0: Snapshot Size',
      explanation:
        'We enter the while loop. We take a snapshot of the queue size: levelSize = 1. WHY: This snapshot is critical. As we process node 3, we will add its children to the queue. If we did not snapshot the size, our loop would accidentally process the children in the same level. This is the single most important line in level-order BFS — Striver and NeetCode both emphasize this "size snapshot" technique.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 3,
        queue: [3],
        level: 0,
        result: [],
        action: 'Level 0 size = 1.',
      },
    },
    {
      id: 2,
      title: 'Level 0: Process Node 3',
      explanation:
        'We dequeue 3 (via head pointer). We add 3 to our current level list. Since 3 has a left (9) and right (20) child, we enqueue both. The queue now holds the nodes for Level 1.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 3,
        queue: [9, 20],
        level: 0,
        result: [[3]],
        action: 'Dequeue 3, enqueue 9 and 20.',
      },
    },
    {
      id: 3,
      title: 'Level 1: Snapshot Size',
      explanation:
        'Level 0 is complete and added to the result. The queue now has 2 nodes. We snapshot the size: levelSize = 2. These are the nodes for Level 1.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 9,
        queue: [9, 20],
        level: 1,
        result: [[3]],
        action: 'Level 1 size = 2.',
      },
    },
    {
      id: 4,
      title: 'Level 1: Process Node 9',
      explanation: 'We dequeue 9. 9 has no children, so we do nothing else. The levelSize was 2, so the for-loop continues to the next node in this level.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 9,
        queue: [20],
        level: 1,
        result: [[3]],
        action: 'Dequeue 9. No children.',
      },
    },
    {
      id: 5,
      title: 'Level 1: Process Node 20',
      explanation:
        'We dequeue 20. 20 has left (15) and right (7) children. We enqueue both. The levelSize was 2, so the for-loop ends. We add [9, 20] to the result.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 20,
        queue: [15, 7],
        level: 1,
        result: [[3], [9, 20]],
        action: 'Dequeue 20, enqueue 15 and 7.',
      },
    },
    {
      id: 6,
      title: 'Level 2: Snapshot Size',
      explanation: 'Level 1 is complete. The queue has 2 nodes (15, 7). We snapshot the size: levelSize = 2.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 15,
        queue: [15, 7],
        level: 2,
        result: [[3], [9, 20]],
        action: 'Level 2 size = 2.',
      },
    },
    {
      id: 7,
      title: 'Level 2: Process Nodes',
      explanation: 'We dequeue 15 (no children). We dequeue 7 (no children). We add [15, 7] to the result.',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 7,
        queue: [],
        level: 2,
        result: [[3], [9, 20], [15, 7]],
        action: 'Dequeue 15 and 7.',
      },
    },
    {
      id: 8,
      title: 'Final Result',
      explanation: 'The queue is empty. The while loop terminates. The final result is [[3], [9, 20], [15, 7]].',
      state: {
        tree: [3, 9, 20, null, null, 15, 7],
        currentVal: 7,
        queue: [],
        level: 2,
        result: [[3], [9, 20], [15, 7]],
        action: 'Done.',
        found: true,
      },
    },
  ],

  // ── ENHANCED: JavaScript-safe implementation using head pointer (O(1) dequeue) ──
  javaCode: `// JavaScript implementation — avoid Array.shift() (O(n))
// Use a head pointer for O(1) dequeue.
function levelOrder(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  let head = 0;                      // O(1) dequeue via head pointer

  while (head < queue.length) {      // queue is "empty" when head reaches length
    const levelSize = queue.length - head;  // snapshot current level size
    const currentLevel = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];    // dequeue in O(1)
      currentLevel.push(node.val);

      if (node.left)  queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(currentLevel);
  }
  return result;
}`,

  javaExplanation: [
    { line: 'let head = 0;', note: 'JavaScript Array.shift() is O(n). A head pointer gives O(1) dequeue, keeping BFS at O(N) overall.' },
    { line: 'const levelSize = queue.length - head;', note: 'Snapshot the size! This tells us exactly how many nodes are in the current level.' },
    { line: 'for (let i = 0; i < levelSize; i++)', note: 'Process exactly the number of nodes in this level.' },
    { line: 'queue.push(node.left);', note: 'Enqueue children at the back for the next level.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation:
      'Each node is processed exactly once. The queue holds at most one full level, which is O(N) in the worst case. Using a head pointer instead of Array.shift() ensures O(1) dequeue.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'Calculate the height of the tree, then recursively print each level by passing the current level.',
  },

  commonMistakes: [
    {
      title: 'Not taking a level size snapshot',
      detail: 'If you just loop while the queue is not empty, you will process children immediately, mixing levels together. Always snapshot queue.length - head at the start of each level.',
    },
    {
      title: 'Using Array.shift() in JavaScript',
      detail: 'Array.shift() is O(n) because it reindexes all remaining elements. Use a head pointer (or a proper Deque) to keep BFS at O(N).',
    },
  ],

  // ── ENHANCED: Expanded problem list (Striver + NeetCode + top sites) ──
  interviewQuestions: [
    { level: 'Medium', title: 'Binary Tree Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
    { level: 'Medium', title: 'Binary Tree Zigzag Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
    { level: 'Medium', title: 'Binary Tree Right Side View', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
    { level: 'Easy', title: 'Average of Levels in Binary Tree', url: 'https://leetcode.com/problems/average-of-levels-in-binary-tree/' },
    { level: 'Easy', title: 'Minimum Depth of Binary Tree', url: 'https://leetcode.com/problems/minimum-depth-of-binary-tree/' },
    { level: 'Medium', title: 'Find Largest Value in Each Tree Row', url: 'https://leetcode.com/problems/find-largest-value-in-each-tree-row/' },
  ],

  quickRevision: [
    'Use a Queue (head pointer in JS).',
    'While queue not empty:',
    '  Snapshot size = queue.length - head.',
    '  Dequeue `size` elements, enqueue children.',
    '  Append current level to result.',
  ],
};

// ============================================================
// SHORTEST PATH — The Grid Runner
// ============================================================
export const shortestPath = {
  id: 'shortest-path',
  patternId: 'bfs',
  title: 'Shortest Path in Matrix',
  subtitle: 'The Grid Runner',
  type: 'shortest-path',
  difficulty: 'Medium',

  // ── ENHANCED: Aligned with NeetCode "Graphs" & Striver "BFS on Grid" ──
  coreConcept: {
    what: 'Find the shortest path from the top-left to the bottom-right of a grid.',
    why: 'BFS explores the grid layer by layer. The first time we reach the destination, we are guaranteed to have taken the shortest path because all edges have a weight of 1. This is the classic single-source shortest path on an unweighted graph.',
    when: 'Grid problems, mazes, finding minimum steps to reach a target. Also applies to any unweighted graph where you need the shortest path.',
    properties: [
      'Queue stores coordinates (row, col) and optionally distance.',
      'We track distance either inside the queue or by processing levels.',
      '8-directional or 4-directional movement.',
      'Mark cells as visited immediately when enqueuing to avoid duplicates.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Shortest path in binary matrix" — LeetCode 1091.',
      '"Minimum steps to reach target" — general phrasing.',
      'Grid with obstacles (0 = open, 1 = blocked).',
      '"Nearest exit from entrance in maze" — LeetCode 1926.',
    ],
    inputs: ['2D Grid / Matrix (binary)', 'Unweighted graph'],
    constraints: ['O(N*M) time', 'O(N*M) space — each cell visited at most once'],
  },

  // ── ENHANCED: More detailed steps with grid state and "WHY" ──
  steps: [
    {
      id: 0,
      title: 'Initialize Queue',
      explanation:
        'Grid is 3x3. We start at (0,0) with distance 1. We enqueue (0,0,1) and mark (0,0) as visited by setting it to 1. WHY: Marking visited immediately prevents enqueuing the same cell multiple times, which saves memory and time. This is a critical BFS invariant.',
      state: {
        grid: [[0, 0, 0], [1, 1, 0], [1, 1, 0]],
        blockedCells: [[1, 0], [1, 1], [2, 0], [2, 1]],
        row: 0,
        col: 0,
        queue: [{ r: 0, c: 0, dist: 1 }],
        action: 'Start at (0,0) dist=1.',
      },
    },
    {
      id: 1,
      title: 'Explore (0,0)',
      explanation:
        'We dequeue (0,0,1). We check its neighbors. Right is (0,1) which is 0 (open). We enqueue (0,1,2) and mark it 1. Down is (1,0) which is 1 (wall), so we skip it. The visited-marking happens at enqueue time, not dequeue time.',
      state: {
        grid: [[1, 1, 0], [1, 1, 0], [1, 1, 0]],
        blockedCells: [[1, 0], [1, 1], [2, 0], [2, 1]],
        row: 0,
        col: 1,
        queue: [{ r: 0, c: 1, dist: 2 }],
        action: 'Enqueue (0,1) dist=2.',
      },
    },
    {
      id: 2,
      title: 'Take the Diagonal',
      explanation:
        'We dequeue (0,1,2). The right cell (0,2) is open, but the diagonal cell (1,2) is also open and reaches the target route sooner. Enqueue (1,2,3) and mark it visited. The down cell (1,1) is blocked.',
      state: {
        grid: [[1, 1, 0], [1, 1, 1], [1, 1, 0]],
        blockedCells: [[1, 0], [1, 1], [2, 0], [2, 1]],
        row: 1,
        col: 2,
        queue: [{ r: 1, c: 2, dist: 3 }],
        action: 'Enqueue diagonal (1,2) at distance 3.',
      },
    },
    {
      id: 3,
      title: 'Continue to the Target',
      explanation:
        'We dequeue (1,2,3). Its down neighbor (2,2) is open, so enqueue (2,2,4) and mark it visited. The route now uses four cells including the start.',
      state: {
        grid: [[1, 1, 0], [1, 1, 1], [1, 1, 1]],
        blockedCells: [[1, 0], [1, 1], [2, 0], [2, 1]],
        row: 2,
        col: 2,
        queue: [{ r: 2, c: 2, dist: 4 }],
        action: 'Enqueue (2,2) at distance 4.',
      },
    },
    {
      id: 4,
      title: 'Reached Target',
      explanation:
        'We dequeue (2,2,4), the bottom-right cell. Return 4. BFS explores paths in increasing number of steps, so the first time the target is dequeued its distance is shortest.',
      state: {
        grid: [[1, 1, 0], [1, 1, 1], [1, 1, 1]],
        blockedCells: [[1, 0], [1, 1], [2, 0], [2, 1]],
        row: 2,
        col: 2,
        queue: [],
        distance: 4,
        action: 'Target reached. Return 4.',
        found: true,
      },
    },
  ],

  // ── ENHANCED: JavaScript implementation with head pointer ──
  javaCode: `// JavaScript — shortest path in binary matrix (8-directional)
function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;

  const dirs = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1],
  ];

  const queue = [[0, 0, 1]]; // [row, col, distance]
  let head = 0;
  grid[0][0] = 1; // mark visited immediately

  while (head < queue.length) {
    const [r, c, dist] = queue[head++];

    if (r === n - 1 && c === n - 1) return dist;

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0) {
        grid[nr][nc] = 1; // mark visited at enqueue time
        queue.push([nr, nc, dist + 1]);
      }
    }
  }
  return -1;
}`,

  javaExplanation: [
    { line: 'const queue = [[0, 0, 1]];', note: 'Store row, col, and distance in the queue.' },
    { line: 'grid[nr][nc] = 1;', note: 'Mark as visited IMMEDIATELY when enqueuing to prevent processing the same cell multiple times.' },
    { line: 'if (r === n - 1 && c === n - 1)', note: 'If we reach the target, the distance stored is the shortest.' },
    { line: 'let head = 0;', note: 'Use a head pointer instead of Array.shift() for O(1) dequeue.' },
  ],

  complexity: {
    time: 'O(N*M)',
    space: 'O(N*M)',
    aux: 'O(N*M)',
    explanation: 'Each cell is visited at most once. The queue can hold up to N*M cells.',
  },

  bruteForce: {
    time: 'O(4^(N*M))',
    space: 'O(N*M)',
    note: 'DFS exploring every possible path will result in exponential time.',
  },

  commonMistakes: [
    {
      title: 'Marking visited after dequeuing',
      detail: 'If you only mark visited when you pop from the queue, you will enqueue the same cell multiple times, wasting memory and time. Always mark at enqueue time.',
    },
    {
      title: 'Using Array.shift() in JavaScript',
      detail: 'Array.shift() is O(n). Use a head pointer for O(1) dequeue, especially on large grids.',
    },
    {
      title: 'Forgetting to check the start/end cells',
      detail: 'If grid[0][0] or grid[n-1][n-1] is 1 (blocked), return -1 immediately.',
    },
  ],

  // ── ENHANCED: Expanded problem list ──
  interviewQuestions: [
    { level: 'Medium', title: 'Shortest Path in Binary Matrix', url: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/' },
    { level: 'Medium', title: '01 Matrix', url: 'https://leetcode.com/problems/01-matrix/' },
    { level: 'Medium', title: 'Nearest Exit from Entrance in Maze', url: 'https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/' },
    { level: 'Medium', title: 'Snakes and Ladders', url: 'https://leetcode.com/problems/snakes-and-ladders/' },
    { level: 'Hard', title: 'Shortest Path in a Grid with Obstacles Elimination', url: 'https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/' },
  ],

  quickRevision: [
    'Queue stores (r, c, dist).',
    'Mark visited when enqueuing to queue.',
    'Check bounds and obstacles.',
    'Use head pointer for O(1) dequeue in JS.',
  ],
};

// ============================================================
// MULTI-SOURCE BFS — Rotting Oranges
// ============================================================
export const multiSourceBFS = {
  id: 'multi-source-bfs',
  patternId: 'bfs',
  title: 'Multi-Source BFS',
  subtitle: 'The Infection',
  type: 'multi-source-bfs',
  difficulty: 'Medium',

  // ── ENHANCED: Mental model from NeetCode's "Dropping Multiple Pebbles" ──
  coreConcept: {
    what: 'Start BFS from multiple sources simultaneously by enqueuing all starting points at the very beginning.',
    why: 'Instead of running BFS from each source separately (which would be O(k * N*M)), we can simulate all sources spreading at the same time in a single BFS pass. Since all sources start at distance 0, the first source to reach any cell must be the nearest one. Think of dropping multiple pebbles into a pond — ripples expand outward and merge; every point is reached by the nearest pebble first.[reference:1]',
    when: 'When you have multiple starting points and need to find the shortest distance to a target, or simulate a spreading process (infection, fire, flood fill).',
    properties: [
      'Queue is initialized with ALL sources at distance 0.',
      'Nodes are processed level by level to track time/distance.',
      'Initial sources have a distance of 0.',
      'Each BFS level corresponds to one unit of time (or one unit of distance).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Rotting Oranges" — LeetCode 994.',
      '"01 Matrix" (distance to nearest 0) — LeetCode 542.',
      '"Walls and Gates" — LeetCode 286 (premium).',
      '"As Far from Land as Possible" — LeetCode 1162.',
      '"Map of Highest Peak" — LeetCode 1765.',
      'Multiple points spreading at the same speed simultaneously.',
    ],
    inputs: ['2D Grid', 'Graph with multiple source nodes'],
    constraints: ['O(N*M) time — each cell visited at most once', 'O(N*M) space — queue may hold many cells'],
  },

  // ── ENHANCED: Step-by-step with explicit level/time tracking ──
  steps: [
    {
      id: 0,
      title: 'Find All Sources',
      explanation:
        'We scan the grid. We find one rotten orange at (0,0). We enqueue it. We also count the fresh oranges (value 1): there are 6. WHY: Enqueuing all sources at once allows them to spread simultaneously. This is the defining step of multi-source BFS.',
      state: {
        grid: [[2, 1, 1], [1, 1, 0], [0, 1, 1]],
        queue: [{ r: 0, c: 0 }],
        fresh: 6,
        time: 0,
        action: 'Enqueue (0,0). Fresh=6.',
      },
    },
    {
      id: 1,
      title: 'Time 0: Process Level',
      explanation:
        'We snapshot the queue size (1). We dequeue (0,0). It infects its neighbors: right to (0,1) and down to (1,0). We change them to 2, decrement fresh to 4, and enqueue them. This whole level represents 1 minute of spreading.',
      state: {
        grid: [[2, 2, 1], [2, 1, 0], [0, 1, 1]],
        queue: [{ r: 0, c: 1 }, { r: 1, c: 0 }],
        fresh: 4,
        time: 1,
        action: 'Infect right and down.',
      },
    },
    {
      id: 2,
      title: 'Time 1: Process (0,1)',
      explanation:
        'We enter the next minute. We snapshot the queue size (2). We dequeue (0,1). It infects its right neighbor (0,2). fresh becomes 3.',
      state: {
        grid: [[2, 2, 2], [2, 1, 0], [0, 1, 1]],
        queue: [{ r: 1, c: 0 }, { r: 0, c: 2 }],
        fresh: 3,
        time: 2,
        action: 'Infect (0,2).',
      },
    },
    {
      id: 3,
      title: 'Time 1: Process (1,0)',
      explanation:
        'Still processing the same minute. We dequeue (1,0). It infects its right neighbor (1,1). fresh becomes 2. This minute is complete.',
      state: {
        grid: [[2, 2, 2], [2, 2, 0], [0, 1, 1]],
        queue: [{ r: 0, c: 2 }, { r: 1, c: 1 }],
        fresh: 2,
        time: 2,
        action: 'Infect (1,1).',
      },
    },
    {
      id: 4,
      title: 'Time 2: Process (0,2)',
      explanation: 'Next minute. Snapshot size (2). Dequeue (0,2). It has no valid fresh neighbors.',
      state: {
        grid: [[2, 2, 2], [2, 2, 0], [0, 1, 1]],
        queue: [{ r: 1, c: 1 }],
        fresh: 2,
        time: 3,
        action: 'No neighbors.',
      },
    },
    {
      id: 5,
      title: 'Time 2: Process (1,1)',
      explanation: 'Dequeue (1,1). It infects its down neighbor (2,1). fresh becomes 1.',
      state: {
        grid: [[2, 2, 2], [2, 2, 0], [0, 2, 1]],
        queue: [{ r: 2, c: 1 }],
        fresh: 1,
        time: 3,
        action: 'Infect (2,1).',
      },
    },
    {
      id: 6,
      title: 'Time 3: Process (2,1)',
      explanation: 'Next minute. Snapshot size (1). Dequeue (2,1). It infects its right neighbor (2,2). fresh becomes 0.',
      state: {
        grid: [[2, 2, 2], [2, 2, 0], [0, 2, 2]],
        queue: [{ r: 2, c: 2 }],
        fresh: 0,
        time: 4,
        action: 'Infect (2,2).',
      },
    },
    {
      id: 7,
      title: 'All Oranges Rotten',
      explanation:
        'The last fresh orange at (2,2) is infected during the fourth level of spread. The current level completes and increments time to 4; the loop then stops because fresh == 0. Return 4. If any fresh oranges remained, we would return -1.',
      state: {
        grid: [[2, 2, 2], [2, 2, 0], [0, 2, 2]],
        queue: [{ r: 2, c: 2 }],
        fresh: 0,
        time: 4,
        action: 'All rotten! Time=4.',
        found: true,
      },
    },
  ],

  // ── ENHANCED: JavaScript implementation with head pointer ──
  javaCode: `// JavaScript — multi-source BFS (Rotting Oranges)
function orangesRotting(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let fresh = 0;

  // Step 1: Find ALL sources and count fresh oranges
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);          // enqueue every rotten orange
      } else if (grid[r][c] === 1) {
        fresh++;
      }
    }
  }

  if (fresh === 0) return 0;          // no fresh oranges → 0 minutes

  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  let head = 0;
  let time = 0;

  // Step 2: BFS level by level — each level = 1 minute
  while (head < queue.length && fresh > 0) {
    const levelSize = queue.length - head;
    for (let i = 0; i < levelSize; i++) {
      const [r, c] = queue[head++];

      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;

        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2;           // mark rotten immediately
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
    time++;                           // one full level = one minute
  }

  return fresh === 0 ? time : -1;     // if fresh remain, impossible
}`,

  javaExplanation: [
    { line: 'if (grid[r][c] === 2) queue.push([r, c]);', note: 'Enqueue ALL rotten oranges into the queue at the start — this is the "multi-source" initialization.' },
    { line: 'while (head < queue.length && fresh > 0)', note: 'Stop early if there are no fresh oranges left. The condition fresh > 0 also stops unnecessary level processing.' },
    { line: 'const levelSize = queue.length - head;', note: 'Process level by level to simulate 1 minute of spreading. Each level corresponds to one unit of time.' },
    { line: 'return fresh === 0 ? time : -1;', note: 'If any fresh oranges remain, they are unreachable — return -1.' },
  ],

  complexity: {
    time: 'O(N*M)',
    space: 'O(N*M)',
    aux: 'O(N*M)',
    explanation: 'Each cell is visited at most once. The queue may hold O(N*M) cells in the worst case.',
  },

  bruteForce: {
    time: 'O((N*M)²)',
    space: 'O(N*M)',
    note: 'Run BFS from each rotten orange individually and take the maximum time. This is what multi-source BFS optimizes.',
  },

  commonMistakes: [
    {
      title: 'Not checking `fresh` at the end',
      detail: 'If there are still fresh oranges left (unreachable), return -1.',
    },
    {
      title: 'Forgetting to initialize the queue with ALL sources',
      detail: 'If you only start from one rotten orange, you will not simulate simultaneous spreading. Scan the entire grid first and enqueue every source.',
    },
    {
      title: 'Not tracking time correctly',
      detail: 'Increment time only after processing a complete level (all nodes at the current distance). This is the level-order BFS "size snapshot" pattern.',
    },
  ],

  // ── ENHANCED: Expanded problem list ──
  interviewQuestions: [
    { level: 'Medium', title: 'Rotting Oranges', url: 'https://leetcode.com/problems/rotting-oranges/' },
    { level: 'Medium', title: '01 Matrix', url: 'https://leetcode.com/problems/01-matrix/' },
    { level: 'Medium', title: 'As Far from Land as Possible', url: 'https://leetcode.com/problems/as-far-from-land-as-possible/' },
    { level: 'Medium', title: 'Map of Highest Peak', url: 'https://leetcode.com/problems/map-of-highest-peak/' },
    { level: 'Hard', title: 'Walls and Gates', url: 'https://leetcode.com/problems/walls-and-gates/' },
    { level: 'Medium', title: 'Pacific Atlantic Water Flow', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
  ],

  quickRevision: [
    'Enqueue ALL sources at distance 0.',
    'Process level by level (size snapshot).',
    'Each level = 1 unit of time/distance.',
    'Infect neighbors and update fresh count.',
    'If fresh remain at end, return -1.',
  ],
};

// ============================================================
// ATTACH IMPLEMENTATIONS (pseudocode + Python + C++)
// ============================================================

attachImplementations(levelOrder, {
  pseudocode: `IF root is null: RETURN []
queue ← [root]; head ← 0
WHILE head < queue.length:
  levelSize ← queue.length - head
  currentLevel ← []
  FOR i ← 0 TO levelSize - 1:
    node ← queue[head++]
    currentLevel.append(node.val)
    IF node.left: queue.push(node.left)
    IF node.right: queue.push(node.right)
  result.append(currentLevel)
RETURN result`,
  python: `from collections import deque

class Solution:
    def levelOrder(self, root):
        if not root:
            return []
        result = []
        queue = deque([root])
        while queue:
            level = []
            for _ in range(len(queue)):
                node = queue.popleft()
                level.append(node.val)
                if node.left:  queue.append(node.left)
                if node.right: queue.append(node.right)
            result.append(level)
        return result`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> result;
        if (!root) return result;
        queue<TreeNode*> pending;
        pending.push(root);
        while (!pending.empty()) {
            int levelSize = pending.size();
            vector<int> level;
            while (levelSize--) {
                TreeNode* node = pending.front(); pending.pop();
                level.push_back(node->val);
                if (node->left)  pending.push(node->left);
                if (node->right) pending.push(node->right);
            }
            result.push_back(level);
        }
        return result;
    }
};`,
});

attachImplementations(shortestPath, {
  pseudocode: `IF grid is empty OR start/end is blocked: RETURN -1
queue ← [(0, 0, 1)]; mark start visited
WHILE queue not empty:
  (row, col, distance) ← dequeue
  IF destination: RETURN distance
  FOR each of 8 neighboring cells:
    IF in bounds, open, and unvisited:
      mark visited; enqueue with distance + 1
RETURN -1`,
  python: `from collections import deque

class Solution:
    def shortestPathBinaryMatrix(self, grid: list[list[int]]) -> int:
        if not grid or grid[0][0] or grid[-1][-1]:
            return -1
        n = len(grid)
        queue = deque([(0, 0, 1)])
        grid[0][0] = 1
        directions = [(dr, dc) for dr in (-1, 0, 1)
                                   for dc in (-1, 0, 1) if dr or dc]
        while queue:
            row, col, distance = queue.popleft()
            if row == n - 1 and col == n - 1:
                return distance
            for dr, dc in directions:
                nr, nc = row + dr, col + dc
                if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:
                    grid[nr][nc] = 1
                    queue.append((nr, nc, distance + 1))
        return -1`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
    int shortestPathBinaryMatrix(vector<vector<int>>& grid) {
        int n = grid.size();
        if (n == 0 || grid[0][0] || grid[n - 1][n - 1]) return -1;

        queue<vector<int>> pending;
        pending.push({0, 0, 1});
        grid[0][0] = 1;

        int directions[8][2] = {
            {-1,-1}, {-1,0}, {-1,1},
            {0,-1},           {0,1},
            {1,-1},  {1,0},   {1,1}
        };

        while (!pending.empty()) {
            vector<int> current = pending.front(); pending.pop();
            int row = current[0], col = current[1], distance = current[2];
            if (row == n - 1 && col == n - 1) return distance;

            for (auto& direction : directions) {
                int nr = row + direction[0], nc = col + direction[1];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {
                    grid[nr][nc] = 1;
                    pending.push({nr, nc, distance + 1});
                }
            }
        }
        return -1;
    }
};`,
});

attachImplementations(multiSourceBFS, {
  pseudocode: `queue ← ALL rotten cells at distance 0
fresh ← count of fresh cells; minutes ← 0
WHILE queue not empty AND fresh > 0:
  process one whole queue level:
    FOR each cell in current level:
      rot each adjacent fresh cell; fresh ← fresh - 1
      enqueue newly rotten cells
  minutes ← minutes + 1
RETURN minutes if fresh == 0, otherwise -1`,
  python: `from collections import deque

class Solution:
    def orangesRotting(self, grid: list[list[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        queue = deque((r, c) for r in range(rows)
                             for c in range(cols) if grid[r][c] == 2)
        fresh = sum(value == 1 for row in grid for value in row)
        minutes = 0

        while queue and fresh:
            for _ in range(len(queue)):
                row, col = queue.popleft()
                for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                    nr, nc = row + dr, col + dc
                    if (0 <= nr < rows and 0 <= nc < cols
                            and grid[nr][nc] == 1):
                        grid[nr][nc] = 2
                        fresh -= 1
                        queue.append((nr, nc))
            minutes += 1

        return minutes if fresh == 0 else -1`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int rows = grid.size(), cols = grid[0].size();
        int fresh = 0, minutes = 0;
        queue<pair<int,int>> pending;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 2) pending.push({r, c});
                else if (grid[r][c] == 1) fresh++;
            }
        }

        while (!pending.empty() && fresh) {
            int levelSize = pending.size();
            while (levelSize--) {
                auto [r, c] = pending.front(); pending.pop();
                for (auto [dr, dc] : vector<pair<int,int>>{
                        {1,0}, {-1,0}, {0,1}, {0,-1}}) {
                    int nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                            && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        pending.push({nr, nc});
                    }
                }
            }
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }
};`,
});

// ============================================================
// EXPORTS & OVERVIEW
// ============================================================

export const bfsSubPatterns = [levelOrder, shortestPath, multiSourceBFS];

export const bfsOverview = {
  id: 'bfs',
  title: 'Breadth-First Search (BFS)',
  subtitle: 'Explore level by level to find shortest paths',
  introduction:
    'Breadth-First Search (BFS) is a fundamental graph traversal algorithm. It explores all neighbors at the present depth prior to moving on to the nodes at the next depth level. This makes it the perfect algorithm for finding the shortest path in unweighted graphs and for processing trees level by level. Both Striver and NeetCode treat BFS as a core pattern for trees, grids, and graphs, with the "level size snapshot" as the single most important implementation detail.',

  coreConcept: {
    what: 'Exploring a graph or tree layer by layer, using a Queue (FIFO).',
    why: 'Because it explores all nodes at distance d before distance d+1, the first time it reaches a target, it is guaranteed to be the shortest path.',
    when: 'Shortest path, level order traversal, multi-source spreading, connected components, bipartite checking.',
  },

  whenToUse: [
    'Finding the shortest path in an unweighted graph or grid (e.g., LeetCode 1091, 994, 542).',
    'Processing a tree level by level (e.g., LeetCode 102, 103, 199).',
    'Simulating a spreading process (rotten oranges, fire, flood fill).',
    'Finding the minimum number of steps to reach a target (e.g., Word Ladder — LeetCode 127).',
  ],

  recognitionClues: [
    '"Shortest path" / "Minimum steps" — BFS is the go-to for unweighted graphs.',
    '"Level order" — tree BFS.',
    '"Rotting oranges" / "Walls and gates" — multi-source BFS.',
    '"Distance to nearest 0" — multi-source BFS from all 0s.',
    '"Connected components" — BFS or DFS both work.',
  ],

  importantProperties: [
    'Uses a Queue (FIFO). In JavaScript, use a head pointer instead of Array.shift() for O(1) dequeue.',
    'Guarantees shortest path in unweighted graphs.',
    'Mark nodes as visited when enqueuing (not when dequeuing) to avoid duplicates.',
    'Take a size snapshot at the start of each level: levelSize = queue.length - head.',
  ],

  comparison: [
    { aspect: 'Level Order (Tree)', when: 'Tree levels', time: 'O(N)', space: 'O(N)' },
    { aspect: 'Shortest Path (Grid)', when: 'Grid maze / unweighted graph', time: 'O(N*M)', space: 'O(N*M)' },
    { aspect: 'Multi-Source', when: 'Multiple origins spreading simultaneously', time: 'O(N*M)', space: 'O(N*M)' },
  ],

  commonMistakes: [
    {
      title: 'Using a Stack instead of Queue',
      detail: 'Using a Stack (LIFO) turns BFS into DFS, which will not find the shortest path.',
    },
    {
      title: 'Marking visited late (after dequeue)',
      detail: 'Mark a node as visited as soon as you enqueue it, otherwise you might enqueue it multiple times.',
    },
    {
      title: 'Using Array.shift() in JavaScript',
      detail: 'Array.shift() is O(n). Use a head pointer for O(1) dequeue — otherwise BFS degrades to O(V² + E).',
    },
    {
      title: 'Not snapshotting the level size',
      detail: 'Without a size snapshot, you will mix levels together. Always snapshot queue.length - head at the start of each level.',
    },
  ],

  // ── ENHANCED: Comprehensive problem list from Striver, NeetCode, and LeetCode ──
  interviewQuestions: [
    // Level Order (Trees)
    { level: 'Medium', title: 'Binary Tree Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
    { level: 'Medium', title: 'Binary Tree Zigzag Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
    { level: 'Medium', title: 'Binary Tree Right Side View', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
    { level: 'Easy', title: 'Minimum Depth of Binary Tree', url: 'https://leetcode.com/problems/minimum-depth-of-binary-tree/' },

    // Shortest Path (Grids & Graphs)
    { level: 'Medium', title: 'Shortest Path in Binary Matrix', url: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/' },
    { level: 'Medium', title: 'Nearest Exit from Entrance in Maze', url: 'https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/' },
    { level: 'Hard', title: 'Word Ladder', url: 'https://leetcode.com/problems/word-ladder/' },
    { level: 'Hard', title: 'Shortest Path in a Grid with Obstacles Elimination', url: 'https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/' },

    // Multi-Source BFS
    { level: 'Medium', title: 'Rotting Oranges', url: 'https://leetcode.com/problems/rotting-oranges/' },
    { level: 'Medium', title: '01 Matrix', url: 'https://leetcode.com/problems/01-matrix/' },
    { level: 'Medium', title: 'As Far from Land as Possible', url: 'https://leetcode.com/problems/as-far-from-land-as-possible/' },
    { level: 'Medium', title: 'Map of Highest Peak', url: 'https://leetcode.com/problems/map-of-highest-peak/' },
  ],

  // ── NEW: Pattern triage guide (NeetCode-style) ──
  triageGuide: {
    title: '30-Second Pattern Triage',
    signals: [
      { signal: 'Sorted array?', pattern: 'Binary Search or Two Pointers (not BFS)' },
      { signal: 'Contiguous subarray?', pattern: 'Sliding Window' },
      { signal: 'Shortest path / minimum steps in unweighted graph?', pattern: 'BFS' },
      { signal: 'Level-by-level tree processing?', pattern: 'BFS (Level Order)' },
      { signal: 'Multiple spreading sources?', pattern: 'Multi-Source BFS' },
      { signal: '"Connected components" / "islands"?', pattern: 'BFS or DFS (both valid)' },
    ],
  },
};