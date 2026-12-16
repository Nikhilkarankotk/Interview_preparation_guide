import { attachImplementations } from './attachImplementations';

// ============================================================
// A1. BFS TRAVERSAL
// ============================================================
export const bfsTraversal = {
  id: 'bfs-traversal',
  patternId: 'graphs',
  title: 'BFS Traversal',
  subtitle: 'Level-Order Search & Shortest Unweighted Path',
  type: 'bfs-traversal',
  difficulty: 'Easy',

  curriculumAlignment: {
    striver: 'Graph traversal: BFS from source, disconnected components, shortest path in unweighted graph',
    neetcode: 'Graph: BFS/DFS, connected components, shortest path in unweighted graph',
    leetcodeDiscuss: 'Type 1: BFS/DFS traversal and connectivity; Type 2: shortest path in unweighted graph',
    designGurus: 'Graph traversal: breadth-first search',
  },

  coreConcept: {
    what: 'Explore level by level using a queue. The first visit to a node gives the shortest unweighted distance from the source.',
    why: 'A queue processes nodes in non-decreasing distance order. The visited set prevents revisiting and guarantees each node is enqueued once.',
    when: 'Unweighted shortest path, connected components, level-order traversal, grid reachability, nearest-source distance.',
    properties: [
      'O(V + E) time, O(V) space.',
      'Queue + visited set.',
      'Mark visited on enqueue, not on dequeue.',
      'First visit to a node equals shortest unweighted distance.',
      'Process one queue layer per BFS iteration for level semantics.',
    ],
  },

  intuition: {
    triggerWords: [
      'shortest path, unweighted',
      'minimum number of edges',
      'minimum steps',
      'level-order',
      'connected components',
      'nearest source',
    ],
    inputShape: 'Unweighted graph as adjacency list, adjacency matrix, or grid.',
    outputShape: 'Distance, count of components, level groups, or reachability boolean.',
    whyNaiveFails: 'DFS can visit a far node before a near node, so DFS does not guarantee shortest path. BFS processes by distance layer.',
    invariant: 'When a node is dequeued, its distance is the shortest possible from the source. The queue contains all nodes at the current or next distance layer.',
    mentalModel: 'Ripples spreading outward from the source. All nodes at distance k are processed before any node at distance k + 1.',
  },

  patternRecognition: {
    clues: [
      '"Shortest path, unweighted".',
      '"Minimum number of edges".',
      '"Level-order" / "connected components".',
      '"Nearest zero or gate".',
    ],
    inputs: ['Graph or grid', 'Source node or source set'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Are edges unweighted? If yes, BFS gives shortest path. If weights vary, use Dijkstra.',
      'Do you need distance per node, or only reachability?',
      'Are there multiple sources? Enqueue all sources initially.',
      'Is the graph disconnected? Loop over all nodes if counting components.',
    ],
  },

  subpatternDispatch: [
    { if: 'Single source, shortest unweighted distance', use: 'This subpattern.' },
    { if: 'Multiple sources at distance 0', use: 'multiSourceBfs.' },
    { if: 'States are generated dynamically', use: 'stateSpaceBfs.' },
    { if: 'Grid is the graph', use: 'gridTraversal with BFS.' },
    { if: 'Weighted edges', use: 'dijkstra or bellmanFord.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Initialize',
      explanation: 'Graph: 0→[1,2], 1→[0,3], 2→[0,3], 3→[1,2,4], 4→[3]. Source 0. dist[0] = 0, queue = [0], all other distances unvisited.',
      invariant: 'Queue contains exactly the frontier nodes whose distance is already finalized. Source is at distance 0.',
      state: { nodes: [0,1,2,3,4], queue: [0], visited: [0], dist: { 0: 0 }, current: null, action: 'Enqueue source 0.' },
    },
    {
      id: 1,
      title: 'Pop 0 → expand',
      explanation: 'Neighbors 1 and 2 are unvisited. Mark both visited, enqueue them, and set distance = 1. Queue becomes [1, 2].',
      invariant: 'All nodes at distance 1 are now in the queue before any distance-2 node is discovered.',
      state: { nodes: [0,1,2,3,4], queue: [1,2], visited: [0,1,2], dist: { 0: 0, 1: 1, 2: 1 }, current: 0, action: 'Enqueue 1, 2 at dist 1.' },
    },
    {
      id: 2,
      title: 'Pop 1 → expand',
      explanation: 'Neighbors 0 (visited) and 3 (unvisited). Mark 3 visited, enqueue at distance 2. Queue becomes [2, 3].',
      invariant: 'Node 3 enters the queue only when first reached, so its distance is the shortest possible.',
      state: { nodes: [0,1,2,3,4], queue: [2,3], visited: [0,1,2,3], dist: { 0: 0, 1: 1, 2: 1, 3: 2 }, current: 1, action: 'Enqueue 3 at dist 2.' },
    },
    {
      id: 3,
      title: 'Pop 2 → skip',
      explanation: 'Neighbors 0 and 3 are already visited. Nothing to enqueue. Queue becomes [3].',
      invariant: 'Visited check prevents duplicate enqueue and keeps the queue size O(V).',
      state: { nodes: [0,1,2,3,4], queue: [3], visited: [0,1,2,3], dist: { 0: 0, 1: 1, 2: 1, 3: 2 }, current: 2, action: 'All neighbors visited. Skip.' },
    },
    {
      id: 4,
      title: 'Pop 3 → expand',
      explanation: 'Neighbors 1, 2 (visited), 4 (unvisited). Mark 4 visited, enqueue at distance 3.',
      invariant: 'Node 4 is at distance 3, which is one more than the distance of the node that discovered it.',
      state: { nodes: [0,1,2,3,4], queue: [4], visited: [0,1,2,3,4], dist: { 0: 0, 1: 1, 2: 1, 3: 2, 4: 3 }, current: 3, action: 'Enqueue 4 at dist 3.' },
    },
    {
      id: 5,
      title: 'Pop 4 → target',
      explanation: '4 is the target. Shortest distance from 0 to 4 is 3. Both 0→1→3→4 and 0→2→3→4 have length 3.',
      invariant: 'When target is dequeued, its distance is final; no shorter path can exist.',
      state: { nodes: [0,1,2,3,4], queue: [], visited: [0,1,2,3,4], dist: { 0: 0, 1: 1, 2: 1, 3: 2, 4: 3 }, current: 4, action: 'Return 3.', found: true },
    },
  ],

  javaCode: `public int bfs(int start, List<List<Integer>> adj, int target) {
    Queue<Integer> q = new LinkedList<>();
    int[] dist = new int[adj.size()];
    Arrays.fill(dist, -1);

    q.offer(start);
    dist[start] = 0;

    while (!q.isEmpty()) {
        int u = q.poll();
        if (u == target) {
            return dist[u];
        }

        for (int v : adj.get(u)) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.offer(v);
            }
        }
    }

    return -1;
}`,

  javaExplanation: [
    { line: 'dist[v] == -1', note: 'Unvisited check. Mark visited when enqueueing, not when dequeueing.' },
    { line: 'if (u == target) return dist[u];', note: 'First dequeue of target gives the shortest distance.' },
  ],

  jsCode: `function bfs(start, adj, target) {
  const dist = Array(adj.length).fill(-1);
  dist[start] = 0;

  const queue = [start];
  let head = 0;

  while (head < queue.length) {
    const u = queue[head++];

    if (u === target) {
      return dist[u];
    }

    for (const v of adj[u]) {
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        queue.push(v);
      }
    }
  }

  return -1;
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Each node is enqueued once and each edge is examined once.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Enumerate all simple paths from source to target and take the minimum length.',
  },

  commonMistakes: [
    { title: 'Marking visited on dequeue', detail: 'Causes duplicate queue entries and can make the queue much larger than V.' },
    { title: 'Using BFS on weighted graphs', detail: 'BFS ignores weights. Use Dijkstra for non-negative weights or Bellman-Ford for negative weights.' },
    { title: 'Using shift() inside a performance-critical BFS', detail: 'Array.shift() is O(n) per call. Use a head pointer or a deque.' },
  ],

  edgeCases: [
    'Start equals target: return 0.',
    'Target unreachable: return -1.',
    'Disconnected graph: BFS only reaches the source component.',
    'Self-loop: visited check skips it.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/', important: true },
    { level: 'Medium', title: 'Rotting Oranges', url: 'https://leetcode.com/problems/rotting-oranges/', important: true },
    { level: 'Hard', title: 'Word Ladder', url: 'https://leetcode.com/problems/word-ladder/', important: true },
  ],

  quickRevision: [
    'Queue + visited.',
    'Mark on enqueue.',
    'Level = distance.',
    'Skip weighted graphs.',
    'Use head pointer instead of shift().',
  ],
};

// ============================================================
// A2. DFS TRAVERSAL
// ============================================================
export const dfsTraversal = {
  id: 'dfs-traversal',
  patternId: 'graphs',
  title: 'DFS Traversal',
  subtitle: 'Depth-First Search',
  type: 'dfs-traversal',
  difficulty: 'Easy',

  curriculumAlignment: {
    striver: 'Graph traversal: DFS, connected components, path existence',
    neetcode: 'Graph: DFS traversal, connected components, path existence',
    leetcodeDiscuss: 'Type 1: DFS traversal, connectivity, flood fill',
    designGurus: 'Graph traversal: depth-first search',
  },

  coreConcept: {
    what: 'Explore as deep as possible along one path before backtracking.',
    why: 'Recursion or an explicit stack processes one path fully. DFS is the basis for cycle detection, topological sort, connected components, and backtracking.',
    when: 'Connected components, path existence, cycle detection, topological sort, backtracking, flood fill.',
    properties: [
      'O(V + E) time, O(V) space.',
      'Recursive or iterative stack.',
      'Visit order depends on adjacency order.',
      'Must loop over all nodes for disconnected components.',
      'Iterative DFS uses stack.pop(), not queue.shift().',
    ],
  },

  intuition: {
    triggerWords: [
      'does a path exist',
      'count connected components',
      'all paths',
      'flood fill',
      'explore all reachable nodes',
    ],
    inputShape: 'Graph as adjacency list or grid.',
    outputShape: 'Visit order, component count, path list, or boolean reachability.',
    whyNaiveFails: 'BFS can also find paths, but DFS uses O(V) stack space instead of O(V) queue space and naturally supports post-order processing and backtracking.',
    invariant: 'When dfs(u) returns, every node reachable from u that has not been visited before is now visited.',
    mentalModel: 'Walk until you hit a dead end, then backtrack to the most recent node with an unexplored neighbor.',
  },

  patternRecognition: {
    clues: [
      '"Does a path exist?".',
      '"Count connected components".',
      '"All paths".',
      '"Flood fill" / "region".',
    ],
    inputs: ['Graph or grid', 'Start node'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Do you need shortest path? If yes, BFS. If only reachability or components, DFS is fine.',
      'Is the graph deep? Recursion may overflow; use iterative stack.',
      'Are there disconnected components? Loop over every node.',
      'Do you need post-order or backtracking? DFS is the natural choice.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need reachability or component count', use: 'This subpattern.' },
    { if: 'Need all paths', use: 'backtrackingGraph.' },
    { if: 'Need cycle detection', use: 'cycleDetectionDirected or cycleDetectionUndirected.' },
    { if: 'Need topological order', use: 'topologicalSortDfs.' },
    { if: 'Need shortest path in unweighted graph', use: 'bfsTraversal.' },
  ],

  steps: [
    {
      id: 0,
      title: 'dfs(0)',
      explanation: 'Mark 0 visited. Neighbors 1 and 2. Explore 1 first.',
      invariant: 'The recursion stack contains the current path from the source. Visited nodes are never re-entered.',
      state: { nodes: [0,1,2,3,4], visited: [0], stack: [0], current: 0, action: 'Visit 0.' },
    },
    {
      id: 1,
      title: 'dfs(1)',
      explanation: 'From 0 to 1. Mark 1 visited. Neighbors 0 (skip) and 3. Explore 3.',
      invariant: 'Node 1 is on the recursion stack; its unvisited neighbor 3 is next.',
      state: { nodes: [0,1,2,3,4], visited: [0,1], stack: [0,1], current: 1, action: 'Visit 1.' },
    },
    {
      id: 2,
      title: 'dfs(3)',
      explanation: 'From 1 to 3. Mark 3 visited. Neighbors 1 (visited), 2, 4. Explore 2 first.',
      invariant: 'The stack is 0 → 1 → 3; node 3 has two unvisited neighbors, 2 and 4.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,3], stack: [0,1,3], current: 3, action: 'Visit 3.' },
    },
    {
      id: 3,
      title: 'dfs(2)',
      explanation: 'From 3 to 2. Mark 2 visited. Neighbors 0 and 3 are already visited. Return immediately.',
      invariant: 'Node 2 has no unvisited neighbors, so it finishes and backtracks to 3.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,3,2], stack: [0,1,3,2], current: 2, action: 'Visit 2, return.' },
    },
    {
      id: 4,
      title: 'dfs(4)',
      explanation: 'Back in 3, next neighbor 4. Mark 4 visited. No new neighbors. Return.',
      invariant: 'Node 4 finishes and backtracks to 3, which then finishes and backtracks to 1.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,3,2,4], stack: [0,1,3,4], current: 4, action: 'Visit 4.' },
    },
    {
      id: 5,
      title: 'Unwind to 0',
      explanation: 'Return to 1, then to 0. Neighbor 2 is already visited. DFS complete. All 5 nodes visited.',
      invariant: 'The outer loop would check other nodes, but all are already visited.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,3,2,4], stack: [], current: null, action: 'Done.', found: true },
    },
  ],

  javaCode: `public void dfs(int u, List<List<Integer>> adj, boolean[] visited) {
    visited[u] = true;

    for (int v : adj.get(u)) {
        if (!visited[v]) {
            dfs(v, adj, visited);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (!visited[v])', note: 'Guards against infinite recursion on cycles.' },
    { line: 'visited[u] = true;', note: 'Mark before exploring neighbors so the node is not re-entered.' },
  ],

  jsCode: `function dfsRecursive(u, adj, visited = new Set()) {
  visited.add(u);

  for (const v of adj[u]) {
    if (!visited.has(v)) {
      dfsRecursive(v, adj, visited);
    }
  }

  return visited;
}

function dfsIterative(start, adj) {
  const visited = new Set();
  const stack = [start];

  while (stack.length) {
    const u = stack.pop();

    if (visited.has(u)) {
      continue;
    }

    visited.add(u);

    for (let i = adj[u].length - 1; i >= 0; i--) {
      const v = adj[u][i];
      if (!visited.has(v)) {
        stack.push(v);
      }
    }
  }

  return visited;
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Recursion stack or explicit stack can grow to O(V). Each edge is examined once per endpoint.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Enumerate all paths and pick the one that satisfies the condition.',
  },

  commonMistakes: [
    { title: 'Missing visited set', detail: 'Infinite recursion on cycles.' },
    { title: 'Stack overflow on deep graphs', detail: 'Use iterative DFS with an explicit stack, or increase recursion limit in languages that support it.' },
    { title: 'Using shift() in iterative DFS', detail: 'shift() gives FIFO order, which is BFS. Use pop() for LIFO order.' },
  ],

  edgeCases: [
    'Disconnected graph: loop over all nodes to start DFS.',
    'Self-loop: visited check prevents recursion.',
    'Deep chain: recursion may overflow; iterative is safer.',
    'Empty graph: return immediately.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/', important: true },
    { level: 'Medium', title: 'Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/', important: true },
    { level: 'Medium', title: 'All Paths From Source to Target', url: 'https://leetcode.com/problems/all-paths-from-source-to-target/', important: true },
  ],

  quickRevision: [
    'Mark visited before recursing.',
    'Recurse neighbors.',
    'Backtrack naturally.',
    'Iterative: pop(), not shift().',
  ],
};

// ============================================================
// A3. GRID TRAVERSAL
// ============================================================
export const gridTraversal = {
  id: 'grid-traversal',
  patternId: 'graphs',
  title: 'Grid Traversal',
  subtitle: 'Treat the Grid as a Graph',
  type: 'grid-traversal',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: grid as graph, number of islands, flood fill',
    neetcode: 'Graph: Number of Islands, Pacific Atlantic Water Flow, Surrounded Regions',
    leetcodeDiscuss: 'Type 1: DFS/BFS on grid; Type 2: shortest path in binary matrix',
    designGurus: 'Graph traversal: grid DFS/BFS',
  },

  coreConcept: {
    what: 'Model each cell as a node. Four-directional or eight-directional adjacency defines edges.',
    why: 'Islands, regions, flood fill, and shortest matrix paths are grid graphs. The same BFS/DFS templates apply once you convert coordinates to neighbors.',
    when: '2D matrix about connected regions, shortest paths, boundary reachability.',
    properties: [
      '4-directional or 8-directional adjacency.',
      'Bounds check and obstacle check filter neighbors.',
      'BFS gives shortest path; DFS gives component/region marking.',
      'In-place marking can replace a visited array.',
      'Each cell is processed once.',
    ],
  },

  intuition: {
    triggerWords: [
      'number of islands',
      'shortest path in matrix',
      'surrounded regions',
      'flood fill',
      'connected region of 1s or same color',
    ],
    inputShape: '2D grid of cells, often with 0/1 or color values.',
    outputShape: 'Component count, shortest distance, modified grid, or region size.',
    whyNaiveFails: 'Scanning rows and columns independently cannot capture connectivity that snakes through the grid. BFS/DFS from each unvisited cell captures the full component.',
    invariant: 'When a cell is marked visited, every cell in its connected component will be reached exactly once during that traversal.',
    mentalModel: 'Each cell is a node. Moving up, down, left, or right is an edge. Obstacles are removed nodes.',
  },

  patternRecognition: {
    clues: [
      '"Number of islands".',
      '"Shortest path in matrix".',
      '"Surrounded regions".',
      '"Flood fill".',
      '"Connected component of 1s".',
    ],
    inputs: ['2D grid', 'Optional start cell'],
    constraints: ['O(R × C) time', 'O(R × C) space'],
    thirtySecondProtocol: [
      'Are cells connected 4-directionally or 8-directionally?',
      'Do you need shortest path? Use BFS. Component marking? DFS or BFS both fine.',
      'Can you mark visited in-place? Usually yes by changing the cell value.',
      'Do you need to start from boundary cells? Reverse the direction of thinking.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need component count or region marking', use: 'This subpattern with DFS or BFS.' },
    { if: 'Need shortest path in grid', use: 'BFS layer by layer, like multiSourceBfs.' },
    { if: 'Need to start from boundaries', use: 'Reverse BFS/DFS from boundary cells.' },
    { if: 'Need multi-source distance', use: 'multiSourceBfs.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Scan Grid',
      explanation: 'Grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]]. First unvisited 1 at (0,0). islandCount = 1. Start DFS from (0,0).',
      invariant: 'The outer scan finds a cell that belongs to a component not yet counted.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [0,0], visited: [[0,0]], action: 'Start island #1 at (0,0).' },
    },
    {
      id: 1,
      title: 'Expand (0,0)',
      explanation: 'Neighbors (0,1) = 1 and (1,0) = 1 are both unvisited. Visit them.',
      invariant: 'Mark each visited cell before expanding so it is not revisited.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [0,1], visited: [[0,0],[0,1],[1,0]], action: 'Visit (0,1), (1,0).' },
    },
    {
      id: 2,
      title: 'Expand (1,0)',
      explanation: 'Neighbors (0,0) visited, (2,0) = 1 unvisited. Visit (2,0).',
      invariant: 'The DFS stack now holds the boundary of the current component.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [2,0], visited: [[0,0],[0,1],[1,0],[2,0]], action: 'Visit (2,0).' },
    },
    {
      id: 3,
      title: 'Expand (2,0)',
      explanation: 'Neighbors (1,0) visited, (2,1) = 1 unvisited, (3,0) = 0 blocked. Visit (2,1).',
      invariant: 'Blocked cells are not nodes in the graph; they are filtered out by the bounds and obstacle check.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [2,1], visited: [[0,0],[0,1],[1,0],[2,0],[2,1]], action: 'Visit (2,1).' },
    },
    {
      id: 4,
      title: 'Expand (2,1)',
      explanation: 'Neighbors (2,0) visited, (3,1) = 1 unvisited. Visit (3,1).',
      invariant: 'Every newly visited cell is adjacent to a previously visited cell in the same component.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [3,1], visited: [[0,0],[0,1],[1,0],[2,0],[2,1],[3,1]], action: 'Visit (3,1).' },
    },
    {
      id: 5,
      title: 'Expand (3,1)',
      explanation: 'Neighbors (2,1) visited, (3,0) = 0, (3,2) = 1 unvisited. Visit (3,2).',
      invariant: 'The component grows until no unvisited 1-neighbor remains.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [3,2], visited: [[0,0],[0,1],[1,0],[2,0],[2,1],[3,1],[3,2]], action: 'Visit (3,2).' },
    },
    {
      id: 6,
      title: 'Expand (3,2)',
      explanation: 'Neighbors (3,1) visited, (2,2) = 0, (3,3) = 1 unvisited. Visit (3,3). Then return. Island #1 complete with 8 cells.',
      invariant: 'No unvisited neighbor remains for any cell in this component.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [3,3], visited: [[0,0],[0,1],[1,0],[2,0],[2,1],[3,1],[3,2],[3,3]], action: 'Island #1 complete: 8 cells.' },
    },
    {
      id: 7,
      title: 'Scan Continues',
      explanation: 'Next unvisited 1 is (0,3). islandCount = 2. Start DFS from (0,3).',
      invariant: 'A new unvisited 1 cannot be connected to the previous component; otherwise it would have been visited.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [0,3], visited: [[0,0],[0,1],[1,0],[2,0],[2,1],[3,1],[3,2],[3,3],[0,3]], action: 'Start island #2 at (0,3).' },
    },
    {
      id: 8,
      title: 'Expand (0,3)',
      explanation: 'Neighbor (1,3) = 1 unvisited. Visit (1,3). Then return. Island #2 has 2 cells.',
      invariant: 'The second component is fully explored from its first unvisited cell.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: [1,3], visited: [[0,0],[0,1],[1,0],[2,0],[2,1],[3,1],[3,2],[3,3],[0,3],[1,3]], action: 'Island #2 complete: 2 cells.' },
    },
    {
      id: 9,
      title: 'Done',
      explanation: 'All 1s visited. Total islands = 2.',
      invariant: 'The number of DFS starts equals the number of connected components.',
      state: { grid: [[1,1,0,1],[1,0,0,1],[1,1,0,0],[0,1,1,1]], current: null, visited: 'all 1s', action: 'Return 2.', found: true },
    },
  ],

  javaCode: `public int numIslands(char[][] grid) {
    int count = 0;

    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(grid, r, c);
            }
        }
    }

    return count;
}

void dfs(char[][] grid, int r, int c) {
    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') {
        return;
    }

    grid[r][c] = '0';
    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,

  javaExplanation: [
    { line: 'grid[r][c] = \'0\';', note: 'In-place visited marking. No separate visited array needed.' },
    { line: 'if (grid[r][c] != \'1\') return;', note: 'Bounds and obstacle check combined.' },
  ],

  jsCode: `const GRID_DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

function numIslands(grid) {
  let count = 0;

  const dfs = (r, c) => {
    if (
      r < 0 ||
      c < 0 ||
      r >= grid.length ||
      c >= grid[0].length ||
      grid[r][c] !== '1'
    ) {
      return;
    }

    grid[r][c] = '0';

    for (const [dr, dc] of GRID_DIRS) {
      dfs(r + dr, c + dc);
    }
  };

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}`,

  complexity: {
    time: 'O(R × C)',
    space: 'O(R × C)',
    aux: 'O(R × C)',
    explanation: 'Each cell is visited at most once. Recursion depth can be O(R × C) in the worst case.',
  },

  bruteForce: {
    time: 'O((R × C) × components)',
    space: 'O(R × C)',
    note: 'Repeated scans without marking visited.',
  },

  commonMistakes: [
    { title: 'Not marking visited before expanding', detail: 'Causes duplicate visits and possible recursion loops.' },
    { title: 'Wrong direction set for 8-way', detail: 'Add diagonals only if the problem defines 8-directional adjacency.' },
    { title: 'Recursion overflow on large grids', detail: 'A snake-shaped island can have depth O(R × C). Use iterative BFS/DFS for large grids.' },
  ],

  edgeCases: [
    'Empty grid: return 0.',
    'All water: return 0.',
    'All land: one island.',
    'Single row or single column: bounds checks must handle it.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/', important: true },
    { level: 'Medium', title: 'Shortest Path in Binary Matrix', url: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/', important: true },
    { level: 'Medium', title: 'Surrounded Regions', url: 'https://leetcode.com/problems/surrounded-regions/', important: true },
  ],

  quickRevision: [
    'Direction array.',
    'Bounds + obstacle check.',
    'BFS shortest, DFS regions.',
    'Mark visited in-place.',
  ],
};

// ============================================================
// B1. TOPOLOGICAL SORT (KAHN'S)
// ============================================================
export const topologicalSortKahn = {
  id: 'topological-sort-kahn',
  patternId: 'graphs',
  title: "Topological Sort (Kahn's)",
  subtitle: 'Indegree-Based BFS Ordering',
  type: 'topological-sort-kahn',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: topological sort with Kahn, cycle detection, course schedule',
    neetcode: 'Graph: Course Schedule, Course Schedule II, Alien Dictionary',
    leetcodeDiscuss: 'Type 3: Topological sort; Type 4: cycle detection in directed graph',
    designGurus: 'Graph: topological sorting',
  },

  coreConcept: {
    what: 'A linear ordering of a DAG where u appears before v for every edge u → v.',
    why: 'Repeatedly remove indegree-0 nodes. If the queue empties before all nodes are processed, a cycle exists.',
    when: 'Course schedule, build order, alien dictionary, prerequisite resolution.',
    properties: [
      'O(V + E) time, O(V) space.',
      'Indegree array + queue.',
      'Cycle if processed count < V.',
      'Queue contents are all currently valid next choices.',
      'Queue size 1 at every step implies unique topological order.',
    ],
  },

  intuition: {
    triggerWords: [
      'prerequisites',
      'course schedule',
      'build order',
      'alien dictionary',
      'dependency ordering',
      'valid order',
    ],
    inputShape: 'Directed acyclic graph as edge list or adjacency list.',
    outputShape: 'A valid topological order, or empty if a cycle exists.',
    whyNaiveFails: 'Permutations are O(V!). The indegree invariant lets you process each node and edge once.',
    invariant: 'The queue contains exactly the unprocessed nodes whose remaining indegree is 0. The order contains nodes already removed in a valid topological sequence.',
    mentalModel: 'Peel the DAG from the sources inward. Every time a node is removed, its outgoing edges are deleted and target indegrees decrease.',
  },

  patternRecognition: {
    clues: [
      '"Prerequisites / course schedule".',
      '"Build order".',
      '"Alien dictionary".',
      '"Return any valid order".',
    ],
    inputs: ['Number of nodes', 'Directed edges'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Is the graph directed? If no, topological sort does not apply.',
      'Do you need an order, or only cycle validity?',
      'If order is needed, any order, lexicographically smallest, unique, or parallel rounds?',
      'Are there disconnected components? Enqueue all zero-indegree nodes initially.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need any valid topological order', use: 'This subpattern.' },
    { if: 'Need only cycle validity', use: 'Cycle detection with Kahn count === n.' },
    { if: 'Need lexicographically smallest order', use: 'Replace queue with min-heap.' },
    { if: 'Need parallel rounds', use: 'Process queue level by level.' },
    { if: 'Need shortest path in DAG', use: 'Topological order followed by DP relaxation.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Compute Indegrees',
      explanation: 'Edges: 0→1, 0→2, 1→3, 2→3, 3→4, 4→5. Indegree: [0,1,1,2,1,1]. Enqueue node 0, the only zero-indegree node.',
      invariant: 'Queue contains all nodes with no unmet prerequisites.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,1,1,2,1,1], queue: [0], order: [], action: 'Enqueue node 0.' },
    },
    {
      id: 1,
      title: 'Pop 0',
      explanation: 'Append 0 to order. Decrement neighbors 1 and 2 from 1 to 0. Both become available, so enqueue them. Queue = [1, 2].',
      invariant: 'Nodes 1 and 2 enter the queue exactly when their last prerequisite, 0, is removed.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,0,0,2,1,1], queue: [1,2], order: [0], action: 'Order=[0], queue=[1,2].' },
    },
    {
      id: 2,
      title: 'Pop 1',
      explanation: 'Append 1. Decrement 3 from 2 to 1. It is not zero yet, so node 3 remains blocked.',
      invariant: 'Node 3 still has one unprocessed prerequisite, node 2.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,0,0,1,1,1], queue: [2], order: [0,1], action: 'Order=[0,1].' },
    },
    {
      id: 3,
      title: 'Pop 2',
      explanation: 'Append 2. Decrement 3 from 1 to 0. Enqueue 3.',
      invariant: 'Node 3 enters when its remaining indegree becomes 0.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,0,0,0,1,1], queue: [3], order: [0,1,2], action: 'Order=[0,1,2], queue=[3].' },
    },
    {
      id: 4,
      title: 'Pop 3',
      explanation: 'Append 3. Decrement 4 from 1 to 0. Enqueue 4.',
      invariant: 'The order remains a valid topological prefix.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,0,0,0,0,1], queue: [4], order: [0,1,2,3], action: 'Order=[0,1,2,3], queue=[4].' },
    },
    {
      id: 5,
      title: 'Pop 4',
      explanation: 'Append 4. Decrement 5 from 1 to 0. Enqueue 5.',
      invariant: 'Only node 5 remains unprocessed.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,0,0,0,0,0], queue: [5], order: [0,1,2,3,4], action: 'Order=[0,1,2,3,4], queue=[5].' },
    },
    {
      id: 6,
      title: 'Pop 5 → Done',
      explanation: 'Append 5. Queue is empty. Processed 6 nodes equals V, so the graph is a DAG and the order is valid.',
      invariant: 'order.length === V is the exact certificate that no cycle exists.',
      state: { nodes: [0,1,2,3,4,5], indegree: [0,0,0,0,0,0], queue: [], order: [0,1,2,3,4,5], action: 'Return [0,1,2,3,4,5].', found: true },
    },
  ],

  javaCode: `public int[] topoSort(int n, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        adj.add(new ArrayList<>());
    }

    int[] indegree = new int[n];

    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        indegree[e[1]]++;
    }

    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < n; i++) {
        if (indegree[i] == 0) {
            q.offer(i);
        }
    }

    int[] order = new int[n];
    int index = 0;

    while (!q.isEmpty()) {
        int u = q.poll();
        order[index++] = u;

        for (int v : adj.get(u)) {
            if (--indegree[v] == 0) {
                q.offer(v);
            }
        }
    }

    return index == n ? order : new int[0];
}`,

  javaExplanation: [
    { line: 'if (--indegree[v] == 0)', note: 'Node becomes available when all prerequisites are processed.' },
    { line: 'return index == n ? order : new int[0];', note: 'Fewer than n processed nodes means a cycle exists.' },
  ],

  jsCode: `function topoSort(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indegree = Array(n).fill(0);

  for (const [u, v] of edges) {
    adj[u].push(v);
    indegree[v]++;
  }

  const queue = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) {
      queue.push(i);
    }
  }

  const order = [];
  let head = 0;

  while (head < queue.length) {
    const u = queue[head++];
    order.push(u);

    for (const v of adj[u]) {
      if (--indegree[v] === 0) {
        queue.push(v);
      }
    }
  }

  return order.length === n ? order : [];
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Each node and edge is processed once.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all permutations and verify that every edge goes forward.',
  },

  commonMistakes: [
    { title: 'Not checking cycle', detail: 'If order.length < n, the graph has a cycle and no complete topological order exists.' },
    { title: 'Reversing edge direction', detail: 'For [course, prerequisite], the edge is prerequisite → course.' },
    { title: 'Forgetting disconnected components', detail: 'Enqueue all zero-indegree nodes initially, not just node 0.' },
  ],

  edgeCases: [
    'No edges: every node is a valid source; any order is valid.',
    'Single node: return [0].',
    'Cycle: processed count will be less than n.',
    'Duplicate edges: indegree counts duplicates, but the algorithm still works if duplicates are consistent.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/', important: true },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/', important: true },
    { level: 'Hard', title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/', important: true },
  ],

  quickRevision: [
    'Indegree array.',
    'Queue zero-indegree nodes.',
    'Decrement neighbors.',
    'Cycle if count < V.',
    'Queue size 1 at every step means unique order.',
  ],
};

// ============================================================
// B2. TOPOLOGICAL SORT (DFS)
// ============================================================
export const topologicalSortDfs = {
  id: 'topological-sort-dfs',
  patternId: 'graphs',
  title: 'Topological Sort (DFS)',
  subtitle: 'Post-Order Reversal',
  type: 'topological-sort-dfs',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: topological sort using DFS',
    neetcode: 'Graph: Course Schedule II, DFS cycle detection',
    leetcodeDiscuss: 'Type 3: Topological sort with DFS; Type 4: 3-color DFS cycle detection',
    designGurus: 'Graph: topological sorting',
  },

  coreConcept: {
    what: 'DFS finishing order reversed gives a topological order.',
    why: 'A node finishes after all its descendants. Reversing post-order puts prerequisites before dependents. A 3-state DFS detects cycles.',
    when: 'Same as Kahn, but when DFS is already being used or recursion is natural.',
    properties: [
      'O(V + E) time, O(V) space.',
      '0 = unvisited, 1 = visiting (on stack), 2 = visited (finished).',
      'Cycle if a visiting neighbor is found.',
      'Post-order must be reversed.',
      'Loop over all nodes for disconnected components.',
    ],
  },

  intuition: {
    triggerWords: [
      'topological order using DFS',
      'cycle in directed graph',
      'post-order',
      'finish time',
    ],
    inputShape: 'Directed graph as adjacency list.',
    outputShape: 'Topological order, or empty if a cycle exists.',
    whyNaiveFails: 'Pre-order DFS can visit a node before its prerequisites. Post-order guarantees a node is appended only after all its descendants are processed.',
    invariant: 'After dfs(u) returns, every node reachable from u has been appended to the post-order list, and u is appended after all its descendants.',
    mentalModel: 'The recursion stack is the current dependency chain. Unwind from the bottom, writing nodes in finish order, then reverse.',
  },

  patternRecognition: {
    clues: [
      '"Topological order" using DFS.',
      '"Cycle in directed graph".',
      '"Post-order" / "finish time".',
    ],
    inputs: ['Directed graph', 'Adjacency list'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Is the graph directed? If no, DFS post-order does not give topological sort.',
      'Do you need cycle detection too? 3-state DFS gives both.',
      'Is recursion depth safe? If not, use iterative DFS or Kahn.',
    ],
  },

  subpatternDispatch: [
    { if: 'Graph is deep and recursion may overflow', use: 'Kahn\'s algorithm or iterative DFS.' },
    { if: 'Need only cycle detection', use: '3-state DFS without storing order.' },
    { if: 'Need any valid order and DFS is convenient', use: 'This subpattern.' },
  ],

  steps: [
    {
      id: 0,
      title: 'dfs(0) Start',
      explanation: 'state[0] = 1 (visiting). Neighbors 1 and 2. Explore 1 first.',
      invariant: 'state 1 means the node is on the current recursion stack.',
      state: { nodes: [0,1,2,3,4,5], state: [1,0,0,0,0,0], order: [], current: 0, action: 'Visit 0.' },
    },
    {
      id: 1,
      title: 'dfs(1)',
      explanation: 'state[1] = 1. Neighbor 3.',
      invariant: 'The recursion stack is 0 → 1.',
      state: { nodes: [0,1,2,3,4,5], state: [1,1,0,0,0,0], order: [], current: 1, action: 'Visit 1.' },
    },
    {
      id: 2,
      title: 'dfs(3)',
      explanation: 'state[3] = 1. Neighbor 4.',
      invariant: 'The stack is 0 → 1 → 3.',
      state: { nodes: [0,1,2,3,4,5], state: [1,1,0,1,0,0], order: [], current: 3, action: 'Visit 3.' },
    },
    {
      id: 3,
      title: 'dfs(4) → dfs(5)',
      explanation: 'state[4] = 1, then state[5] = 1. Node 5 has no neighbors, so it finishes first. state[5] = 2, order = [5].',
      invariant: 'Node 5 is the first finished node because it has no outgoing edges.',
      state: { nodes: [0,1,2,3,4,5], state: [1,1,0,1,1,2], order: [5], current: 5, action: 'Finish 5.' },
    },
    {
      id: 4,
      title: 'Finish 4, 3, 1',
      explanation: 'Unwind: 4 finishes, then 3 finishes, then 1 finishes. No back edge to a state-1 node has appeared, so no cycle.',
      invariant: 'A node finishes only after all its descendants are finished.',
      state: { nodes: [0,1,2,3,4,5], state: [1,2,0,2,2,2], order: [5,4,3,1], current: 1, action: 'Finish 4, 3, 1.' },
    },
    {
      id: 5,
      title: 'Back to 0, Explore 2',
      explanation: 'Neighbor 2 is unvisited. dfs(2). Its neighbor 3 is state 2 (finished), so no cycle. Node 2 finishes, then node 0 finishes.',
      invariant: 'A neighbor with state 2 is safe; a neighbor with state 1 would be a cycle.',
      state: { nodes: [0,1,2,3,4,5], state: [2,2,2,2,2,2], order: [5,4,3,1,2,0], current: 0, action: 'Post-order=[5,4,3,1,2,0].' },
    },
    {
      id: 6,
      title: 'Reverse',
      explanation: 'Reverse the post-order. Topological order: [0,2,1,3,4,5]. Every edge now goes from an earlier node to a later node.',
      invariant: 'Reversing the post-order is exactly the topological order when no cycle exists.',
      state: { nodes: [0,1,2,3,4,5], state: [2,2,2,2,2,2], order: [0,2,1,3,4,5], current: null, action: 'Done.', found: true },
    },
  ],

  javaCode: `public List<Integer> topoSortDFS(int n, List<List<Integer>> adj) {
    int[] state = new int[n];
    List<Integer> order = new ArrayList<>();

    for (int i = 0; i < n; i++) {
        if (state[i] == 0 && !dfs(i, adj, state, order)) {
            return List.of();
        }
    }

    Collections.reverse(order);
    return order;
}

boolean dfs(int u, List<List<Integer>> adj, int[] state, List<Integer> order) {
    state[u] = 1;

    for (int v : adj.get(u)) {
        if (state[v] == 1) {
            return false;
        }
        if (state[v] == 0 && !dfs(v, adj, state, order)) {
            return false;
        }
    }

    state[u] = 2;
    order.add(u);
    return true;
}`,

  javaExplanation: [
    { line: 'if (state[v] == 1) return false;', note: 'Back edge to a node currently on the recursion stack means a cycle.' },
    { line: 'Collections.reverse(order);', note: 'Post-order is reverse topological order.' },
  ],

  jsCode: `function topoSortDFS(n, adj) {
  const state = Array(n).fill(0);
  const order = [];
  let hasCycle = false;

  const dfs = (u) => {
    state[u] = 1;

    for (const v of adj[u]) {
      if (state[v] === 1) {
        hasCycle = true;
        return;
      }
      if (state[v] === 0) {
        dfs(v);
      }
    }

    state[u] = 2;
    order.push(u);
  };

  for (let i = 0; i < n; i++) {
    if (state[i] === 0) {
      dfs(i);
    }
  }

  return hasCycle ? [] : order.reverse();
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Each node and edge is visited once. Recursion stack can be O(V).',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all orderings and verify edge direction.',
  },

  commonMistakes: [
    { title: 'Forgetting to reverse post-order', detail: 'Post-order is reverse topological order.' },
    { title: 'Using only a visited boolean', detail: 'A boolean cannot distinguish a node on the current path from a finished node. Use 3 states.' },
    { title: 'Not looping over all nodes', detail: 'Disconnected components require starting DFS from every unvisited node.' },
  ],

  edgeCases: [
    'Disconnected DAG: outer loop handles each component.',
    'Self-loop: state[u] is 1 when the edge returns to itself, so a cycle is detected.',
    'Deep chain: recursion may overflow; use Kahn or iterative DFS.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/', important: true },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/', important: true },
  ],

  quickRevision: [
    '3 states.',
    'DFS post-order.',
    'Reverse.',
    'Back edge = cycle.',
  ],
};

// ============================================================
// C. UNION-FIND (DISJOINT SET)
// ============================================================
export const unionFind = {
  id: 'union-find',
  patternId: 'graphs',
  title: 'Union-Find (Disjoint Set)',
  subtitle: 'Path Compression + Union by Rank',
  type: 'union-find',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: disjoint set union, Kruskal, accounts merge',
    neetcode: 'Graph: Redundant Connection, Number of Provinces, Accounts Merge, Network Connected',
    leetcodeDiscuss: 'Type 4: Union-Find for dynamic connectivity and undirected cycle detection',
    designGurus: 'Graph: Union-Find',
  },

  coreConcept: {
    what: 'Maintain disjoint sets under union and find in near-constant amortized time.',
    why: 'Answers dynamic connectivity, cycle detection, and component counting without rebuilding the graph.',
    when: 'Redundant connection, provinces, accounts merge, Kruskal, network connectivity.',
    properties: [
      'O(α(n)) per operation, practically O(1).',
      'Path compression + union by rank or size.',
      'find(x) returns the root representative.',
      'union returns false if the endpoints already share a root, which means a cycle.',
      'Counting roots gives the number of components.',
    ],
  },

  intuition: {
    triggerWords: [
      'connected components',
      'redundant edge',
      'dynamic connectivity',
      'accounts merge',
      'are these connected',
      'merge groups',
    ],
    inputShape: 'n nodes and a list of undirected edges or connection pairs.',
    outputShape: 'Component count, boolean connectivity, redundant edge, or group membership.',
    whyNaiveFails: 'BFS/DFS per edge addition is O(E(V + E)). DSU maintains connectivity incrementally in near O(1) per query.',
    invariant: 'find(x) always returns the unique root of x\'s set. union(a, b) returns false exactly when a and b already share a root.',
    mentalModel: 'A forest of rooted trees. Each tree is a set; the root is the set ID. Path compression shortens paths; union by rank keeps trees shallow.',
  },

  patternRecognition: {
    clues: [
      '"Redundant edge".',
      '"Number of connected components".',
      '"Accounts merge".',
      '"Dynamic connectivity".',
      '"Kruskal".',
    ],
    inputs: ['n nodes', 'Edges or pairs'],
    constraints: ['O(α(n)) per operation', 'O(n) space'],
    thirtySecondProtocol: [
      'Are edges added dynamically and connectivity queried? DSU.',
      'Is the graph undirected? DSU handles undirected connectivity, not directed reachability.',
      'Do you need component sizes? Use union by size and track size at roots.',
      'Are nodes 1-indexed? Allocate n + 1.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need cycle detection in undirected graph', use: 'redundantConnection.' },
    { if: 'Need component count', use: 'numberOfProvinces.' },
    { if: 'Need MST', use: 'kruskal.' },
    { if: 'Need string or email grouping', use: 'accountsMerge or similarStringGroups.' },
    { if: 'Need constraint satisfiability', use: 'satisfiabilityEquality.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Initialize',
      explanation: '5 nodes (0–4). parent = [0,1,2,3,4], rank = [0,0,0,0,0]. Each node is its own root.',
      invariant: 'Every node is an independent set with tree height 0.',
      state: { parent: [0,1,2,3,4], rank: [0,0,0,0,0], action: 'Init 5 singleton sets.' },
    },
    {
      id: 1,
      title: 'union(0, 1)',
      explanation: 'find(0) = 0, find(1) = 1. Different roots. Attach 1 under 0. rank[0] becomes 1.',
      invariant: 'Nodes 0 and 1 now share root 0.',
      state: { parent: [0,0,2,3,4], rank: [1,0,0,0,0], action: 'Union 0-1. Set {0,1}.' },
    },
    {
      id: 2,
      title: 'union(2, 3)',
      explanation: 'find(2) = 2, find(3) = 3. Attach 3 under 2. rank[2] becomes 1.',
      invariant: 'Nodes 2 and 3 share root 2.',
      state: { parent: [0,0,2,2,4], rank: [1,0,1,0,0], action: 'Union 2-3. Set {2,3}.' },
    },
    {
      id: 3,
      title: 'union(1, 3)',
      explanation: 'find(1) = 0, find(3) = 2. Different roots. Rank[0] = 1, rank[2] = 1, tie. Attach 2 under 0. rank[0] becomes 2.',
      invariant: 'Nodes 0, 1, 2, 3 now share root 0.',
      state: { parent: [0,0,0,2,4], rank: [2,0,0,0,0], action: 'Union 0-2. Set {0,1,2,3}.' },
    },
    {
      id: 4,
      title: 'union(0, 3) → Cycle',
      explanation: 'find(0) = 0, find(3) follows 3 → 2 → 0, so root is 0. Same root. union returns false. Edge (0,3) creates a cycle.',
      invariant: 'find(u) === find(v) is the exact cycle condition in an undirected graph.',
      state: { parent: [0,0,0,2,4], rank: [2,0,0,0,0], action: 'Cycle detected on 0-3.' },
    },
    {
      id: 5,
      title: 'union(2, 4)',
      explanation: 'find(2) = 0, find(4) = 4. Different roots. Attach 4 under 0. All 5 nodes are now in one set.',
      invariant: 'Every node has root 0, so the number of components is 1.',
      state: { parent: [0,0,0,2,0], rank: [2,0,0,0,0], action: 'Union 0-4. Set {0,1,2,3,4}.' },
    },
    {
      id: 6,
      title: 'Done',
      explanation: 'All 5 nodes are in one set, and edge (0,3) was detected as a cycle. Path compression keeps find near O(1).',
      invariant: 'Counting roots gives the component count; union returning false gives the cycle edge.',
      state: { parent: [0,0,0,2,0], rank: [2,0,0,0,0], action: 'Complete.', found: true },
    },
  ],

  javaCode: `class UnionFind {
    int[] parent;
    int[] rank;

    UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
    }

    int find(int x) {
        return parent[x] == x ? x : (parent[x] = find(parent[x]));
    }

    boolean union(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);

        if (rootX == rootY) {
            return false;
        }

        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }

        return true;
    }
}`,

  javaExplanation: [
    { line: 'parent[x] = find(parent[x])', note: 'Path compression flattens the tree.' },
    { line: 'if (rootX == rootY) return false;', note: 'Same root means same set. In cycle detection, the edge is redundant.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);

    if (rootX === rootY) {
      return false;
    }

    if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }

    return true;
  }
}`,

  complexity: {
    time: 'O(α(n)) per operation, ≈ O(1)',
    space: 'O(n)',
    aux: 'O(n)',
    explanation: 'Path compression plus union by rank gives inverse Ackermann amortized time, at most 4 for practical inputs.',
  },

  bruteForce: {
    time: 'O(V + E) per query',
    space: 'O(V)',
    note: 'BFS/DFS to check connectivity or components each time.',
  },

  commonMistakes: [
    { title: 'No path compression', detail: 'find degrades to O(n) in the worst case.' },
    { title: 'No union by rank', detail: 'Trees can become tall even with path compression.' },
    { title: 'Comparing parent[x] instead of find(x)', detail: 'Only roots are stable. Always compare find(x) and find(y).' },
  ],

  edgeCases: [
    'Self-loop: union(x, x) returns false; it is a cycle of length 1.',
    'Duplicate edges: the second union returns false.',
    'Disconnected components: counting roots gives the count.',
    'Single node: parent[0] = 0; one component.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/', important: true },
    { level: 'Medium', title: 'Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/', important: true },
    { level: 'Medium', title: 'Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/', important: true },
  ],

  quickRevision: [
    'parent + rank.',
    'find compress.',
    'union rank.',
    'False union = cycle.',
  ],
};

// ============================================================
// D1. CYCLE DETECTION (DIRECTED)
// ============================================================
export const cycleDetectionDirected = {
  id: 'cycle-detection-directed',
  patternId: 'graphs',
  title: 'Cycle Detection (Directed)',
  subtitle: 'DFS + Recursion Stack',
  type: 'cycle-detection-directed',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: cycle detection in directed graph with DFS 3-color',
    neetcode: 'Graph: Course Schedule, Find Eventual Safe States',
    leetcodeDiscuss: 'Type 4: directed cycle detection; 3-color DFS',
    designGurus: 'Graph: cycle detection',
  },

  coreConcept: {
    what: 'Detect a cycle in a directed graph.',
    why: 'A back edge to a node currently on the recursion stack means a cycle exists.',
    when: 'Course schedule, deadlock, circular dependency.',
    properties: [
      'O(V + E) time, O(V) space.',
      '3-state DFS: 0 unvisited, 1 visiting, 2 finished.',
      'Cycle exists iff a back edge is found.',
      'A simple visited boolean is not enough; it cannot distinguish on-path from finished.',
    ],
  },

  intuition: {
    triggerWords: [
      'can all courses finish',
      'deadlock',
      'circular dependency',
      'cycle in directed graph',
    ],
    inputShape: 'Directed graph as adjacency list.',
    outputShape: 'Boolean cycle existence.',
    whyNaiveFails: 'An undirected parent-skipping DFS does not work for directed graphs because a visited neighbor that is not the parent is not necessarily a cycle; it may be a cross edge to a finished node.',
    invariant: 'state 1 means the node is on the current recursion path. Reaching a state-1 node from a descendant means a back edge, hence a cycle.',
    mentalModel: 'The recursion stack is the current directed path. If an edge points back into this path, the path closes into a cycle.',
  },

  patternRecognition: {
    clues: [
      '"Can all courses finish?".',
      '"Deadlock / circular dependency".',
      '"Cycle in directed graph".',
    ],
    inputs: ['Directed graph'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Is the graph directed? If no, use undirected cycle detection.',
      'Do you need only cycle existence, or also an order? 3-state DFS gives cycle; topological sort gives order.',
      'Is the graph disconnected? Loop over all nodes.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need cycle and topological order', use: 'topologicalSortDfs or topologicalSortKahn.' },
    { if: 'Need nodes that never reach a cycle', use: 'Reverse Kahn / eventual safe nodes.' },
    { if: 'Graph is undirected', use: 'cycleDetectionUndirected or unionFind.' },
  ],

  steps: [
    {
      id: 0,
      title: 'dfs(0) Start',
      explanation: 'state[0] = 1 (visiting). Neighbor 1.',
      invariant: 'Node 0 is on the recursion stack.',
      state: { nodes: [0,1,2,3,4], state: [1,0,0,0,0], current: 0, action: 'Visit 0.' },
    },
    {
      id: 1,
      title: 'dfs(1)',
      explanation: 'state[1] = 1. Neighbor 2.',
      invariant: 'Stack is 0 → 1.',
      state: { nodes: [0,1,2,3,4], state: [1,1,0,0,0], current: 1, action: 'Visit 1.' },
    },
    {
      id: 2,
      title: 'dfs(2)',
      explanation: 'state[2] = 1. Neighbor 3.',
      invariant: 'Stack is 0 → 1 → 2.',
      state: { nodes: [0,1,2,3,4], state: [1,1,1,0,0], current: 2, action: 'Visit 2.' },
    },
    {
      id: 3,
      title: 'dfs(3)',
      explanation: 'state[3] = 1. Neighbors 1 and 4.',
      invariant: 'Stack is 0 → 1 → 2 → 3. Node 1 is still on the stack.',
      state: { nodes: [0,1,2,3,4], state: [1,1,1,1,0], current: 3, action: 'Visit 3.' },
    },
    {
      id: 4,
      title: 'Back Edge Detected',
      explanation: 'From 3, neighbor 1 has state 1 (visiting). This is a back edge. Cycle 1 → 2 → 3 → 1 exists. Return true immediately.',
      invariant: 'A state-1 neighbor is always a back edge; a state-2 neighbor would be safe.',
      state: { nodes: [0,1,2,3,4], state: [1,1,1,1,0], current: 3, action: 'Back edge 3→1 → CYCLE.', found: true },
    },
    {
      id: 5,
      title: 'Done',
      explanation: 'Return true. Node 4 does not need to be visited.',
      invariant: 'One back edge is enough to prove a cycle.',
      state: { nodes: [0,1,2,3,4], state: [1,1,1,1,0], current: 3, action: 'Return true.', found: true },
    },
  ],

  javaCode: `public boolean hasCycle(int n, List<List<Integer>> adj) {
    int[] state = new int[n];

    for (int i = 0; i < n; i++) {
        if (state[i] == 0 && dfs(i, adj, state)) {
            return true;
        }
    }

    return false;
}

boolean dfs(int u, List<List<Integer>> adj, int[] state) {
    state[u] = 1;

    for (int v : adj.get(u)) {
        if (state[v] == 1) {
            return true;
        }
        if (state[v] == 0 && dfs(v, adj, state)) {
            return true;
        }
    }

    state[u] = 2;
    return false;
}`,

  javaExplanation: [
    { line: 'state[v] == 1', note: 'Back edge to a node on the current recursion stack.' },
    { line: 'state[u] = 2;', note: 'Mark finished so future visits do not re-explore it.' },
  ],

  jsCode: `function hasCycleDirected(n, adj) {
  const state = Array(n).fill(0);

  const dfs = (u) => {
    state[u] = 1;

    for (const v of adj[u]) {
      if (state[v] === 1) {
        return true;
      }
      if (state[v] === 0 && dfs(v)) {
        return true;
      }
    }

    state[u] = 2;
    return false;
  };

  for (let i = 0; i < n; i++) {
    if (state[i] === 0 && dfs(i)) {
      return true;
    }
  }

  return false;
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Each node and edge is processed once.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Enumerate all paths looking for a repeated node.',
  },

  commonMistakes: [
    { title: 'Using only a visited boolean', detail: 'Cannot distinguish a node on the current path from a finished node.' },
    { title: 'Skipping parent like undirected DFS', detail: 'Directed graphs have cross edges; parent skipping is not correct.' },
  ],

  edgeCases: [
    'Self-loop: state[u] is 1 when the edge returns to u, so a cycle is detected.',
    'Disconnected components: outer loop handles all nodes.',
    'DAG with shared descendants: shared state-2 nodes are safe.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/', important: true },
    { level: 'Medium', title: 'Find Eventual Safe States', url: 'https://leetcode.com/problems/find-eventual-safe-states/', important: true },
  ],

  quickRevision: [
    '3-state DFS.',
    'Back edge = cycle.',
    'Otherwise acyclic.',
  ],
};

// ============================================================
// D2. CYCLE DETECTION (UNDIRECTED)
// ============================================================
export const cycleDetectionUndirected = {
  id: 'cycle-detection-undirected',
  patternId: 'graphs',
  title: 'Cycle Detection (Undirected)',
  subtitle: 'DFS + Parent Tracking',
  type: 'cycle-detection-undirected',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: cycle detection in undirected graph with DFS or DSU',
    neetcode: 'Graph: Graph Valid Tree, Redundant Connection',
    leetcodeDiscuss: 'Type 4: undirected cycle detection with DFS parent or Union-Find',
    designGurus: 'Graph: cycle detection',
  },

  coreConcept: {
    what: 'Detect a cycle in an undirected graph.',
    why: 'An edge to a visited non-parent neighbor means a cycle. Union-Find also detects cycles by checking whether endpoints already share a root.',
    when: 'Graph Valid Tree, Redundant Connection, detecting cycles in undirected graphs.',
    properties: [
      'O(V + E) time, O(V) space.',
      'Skip the parent edge.',
      'A tree iff connected and no cycle.',
      'Union-Find is an alternative O(E α(V)) approach.',
    ],
  },

  intuition: {
    triggerWords: [
      'graph valid tree',
      'does edge create cycle',
      'undirected cycle',
      'redundant connection',
    ],
    inputShape: 'Undirected graph as adjacency list or edge list.',
    outputShape: 'Boolean cycle existence.',
    whyNaiveFails: 'In an undirected graph, every tree edge appears twice (u → v and v → u). Without skipping the parent, every edge looks like a cycle.',
    invariant: 'If a neighbor v is visited and v is not the parent of u, then the edge (u, v) closes a cycle.',
    mentalModel: 'DFS builds a spanning tree. Any non-tree edge in an undirected graph connects a node to an ancestor or a previously visited node, which creates a cycle.',
  },

  patternRecognition: {
    clues: [
      '"Graph valid tree".',
      '"Does edge create cycle?".',
      '"Redundant connection".',
    ],
    inputs: ['Undirected graph'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Is the graph undirected? Parent-skipping DFS applies.',
      'Are edges given dynamically? Union-Find may be simpler.',
      'Is the graph disconnected? A valid tree must be connected and have exactly V - 1 edges.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need cycle detection only', use: 'This subpattern.' },
    { if: 'Need the redundant edge', use: 'redundantConnection with Union-Find.' },
    { if: 'Need to check if graph is a valid tree', use: 'Check connected + no cycle, or edges === V - 1 and Union-Find succeeds for all.' },
  ],

  steps: [
    {
      id: 0,
      title: 'dfs(0, -1)',
      explanation: 'Start DFS at 0 with no parent. visited[0] = true. Neighbors 1 and 4.',
      invariant: 'The parent parameter records the node we came from, so we can skip the reverse edge.',
      state: { nodes: [0,1,2,3,4], visited: [0], parent: [-1,-1,-1,-1,-1], current: 0, action: 'Visit 0.' },
    },
    {
      id: 1,
      title: 'dfs(1, 0)',
      explanation: 'From 0 to 1. parent[1] = 0. Neighbors 0 (parent, skip) and 2.',
      invariant: 'The edge 1 → 0 is skipped because it is the parent edge.',
      state: { nodes: [0,1,2,3,4], visited: [0,1], parent: [-1,0,-1,-1,-1], current: 1, action: 'Visit 1.' },
    },
    {
      id: 2,
      title: 'dfs(2, 1)',
      explanation: 'From 1 to 2. parent[2] = 1. Neighbors 1 (parent, skip) and 3.',
      invariant: 'The DFS path is 0 → 1 → 2.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,2], parent: [-1,0,1,-1,-1], current: 2, action: 'Visit 2.' },
    },
    {
      id: 3,
      title: 'dfs(3, 2)',
      explanation: 'From 2 to 3. parent[3] = 2. Neighbors 2 (parent, skip) and 4.',
      invariant: 'The DFS path is 0 → 1 → 2 → 3.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,2,3], parent: [-1,0,1,2,-1], current: 3, action: 'Visit 3.' },
    },
    {
      id: 4,
      title: 'dfs(4, 3)',
      explanation: 'From 3 to 4. parent[4] = 3. Neighbors 3 (parent, skip) and 0.',
      invariant: 'The DFS path is 0 → 1 → 2 → 3 → 4. Node 0 is visited and is not the parent of 4.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,2,3,4], parent: [-1,0,1,2,3], current: 4, action: 'Visit 4.' },
    },
    {
      id: 5,
      title: 'Cycle Found',
      explanation: 'At 4, neighbor 0 is visited and 0 ≠ parent[4] = 3. The edge 4 → 0 creates the cycle 0 → 1 → 2 → 3 → 4 → 0.',
      invariant: 'A visited non-parent neighbor is the exact cycle condition in an undirected graph.',
      state: { nodes: [0,1,2,3,4], visited: [0,1,2,3,4], parent: [-1,0,1,2,3], current: 4, action: 'Back edge 4→0 → CYCLE.', found: true },
    },
  ],

  javaCode: `public boolean hasCycle(int n, List<List<Integer>> adj) {
    boolean[] visited = new boolean[n];

    for (int i = 0; i < n; i++) {
        if (!visited[i] && dfs(i, -1, adj, visited)) {
            return true;
        }
    }

    return false;
}

boolean dfs(int u, int parent, List<List<Integer>> adj, boolean[] visited) {
    visited[u] = true;

    for (int v : adj.get(u)) {
        if (v == parent) {
            continue;
        }
        if (visited[v] || dfs(v, u, adj, visited)) {
            return true;
        }
    }

    return false;
}`,

  javaExplanation: [
    { line: 'if (v == parent) continue;', note: 'Ignore the edge back to the parent.' },
    { line: 'if (visited[v] || dfs(v, u, adj, visited))', note: 'Visited non-parent neighbor means a cycle.' },
  ],

  jsCode: `function hasCycleUndirected(n, adj) {
  const visited = Array(n).fill(false);

  const dfs = (u, parent) => {
    visited[u] = true;

    for (const v of adj[u]) {
      if (v === parent) {
        continue;
      }
      if (visited[v] || dfs(v, u)) {
        return true;
      }
    }

    return false;
  };

  for (let i = 0; i < n; i++) {
    if (!visited[i] && dfs(i, -1)) {
      return true;
    }
  }

  return false;
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Each edge is examined twice, once from each endpoint.',
  },

  bruteForce: {
    time: 'O(E × (V + E))',
    space: 'O(V)',
    note: 'Remove each edge and check whether the endpoints are still connected.',
  },

  commonMistakes: [
    { title: 'Not skipping parent', detail: 'Every tree edge looks like a cycle.' },
    { title: 'Using directed cycle detection', detail: 'Directed 3-color DFS is incorrect for undirected graphs.' },
  ],

  edgeCases: [
    'Parallel edges: the second parallel edge is a cycle.',
    'Self-loop: visited[u] is true and u is not the parent, so a cycle is detected.',
    'Disconnected components: outer loop handles all components.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Graph Valid Tree', url: 'https://leetcode.com/problems/graph-valid-tree/', important: true },
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/', important: true },
  ],

  quickRevision: [
    'DFS parent.',
    'Skip parent.',
    'Visited non-parent = cycle.',
  ],
};

// ============================================================
// E1. DIJKSTRA
// ============================================================
export const dijkstra = {
  id: 'dijkstra',
  patternId: 'graphs',
  title: 'Dijkstra',
  subtitle: 'Shortest Path (Non-Negative)',
  type: 'dijkstra',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: Dijkstra with priority queue, shortest path in weighted graph',
    neetcode: 'Advanced Graph: Network Delay Time, Path With Minimum Effort',
    leetcodeDiscuss: 'Type 2: Shortest path with non-negative weights; Dijkstra + heap',
    designGurus: 'Graph: shortest path with Dijkstra',
  },

  coreConcept: {
    what: 'Shortest path from a single source in a non-negative weighted graph.',
    why: 'A min-heap greedily pops the smallest tentative distance. The popped node\'s distance is final because any alternative path would have to go through a node with an even smaller distance that would have been popped earlier.',
    when: 'Weighted graphs with non-negative weights, network delay, minimum effort path.',
    properties: [
      'O((V + E) log V).',
      'Min-heap of (distance, node).',
      'Skip outdated heap entries.',
      'Does not work with negative weights.',
    ],
  },

  intuition: {
    triggerWords: [
      'shortest path weighted non-negative',
      'network delay time',
      'minimum effort',
      'cheapest path with positive weights',
    ],
    inputShape: 'Weighted directed or undirected graph with non-negative weights.',
    outputShape: 'Distance array from source, or minimum distance to a target.',
    whyNaiveFails: 'BFS ignores weights. Bellman-Ford is O(VE). Dijkstra is faster on non-negative weights by finalizing nodes in increasing distance order.',
    invariant: 'When a node is popped with distance d, no shorter path to it can exist. Every unprocessed node has distance at least d.',
    mentalModel: 'Expand outward from the source in order of total cost. Once a node is popped, its cost is locked.',
  },

  patternRecognition: {
    clues: [
      '"Shortest path, weighted, non-negative".',
      '"Network delay time".',
      '"Minimum effort path".',
    ],
    inputs: ['Weighted graph', 'Source'],
    constraints: ['O((V + E) log V) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Are weights non-negative? If yes, Dijkstra. If negative, Bellman-Ford.',
      'Do you need all distances or one target? Either works.',
      'Is the graph dense? Array-based Dijkstra O(V²) may be faster for very dense small graphs.',
    ],
  },

  subpatternDispatch: [
    { if: 'Negative weights or negative cycle detection', use: 'bellmanFord.' },
    { if: 'Need all pairs shortest path on small dense graph', use: 'floydWarshall.' },
    { if: 'Unweighted graph', use: 'bfsTraversal.' },
    { if: 'DAG with weighted edges', use: 'Topological order + DP relaxation is O(V + E).' },
  ],

  steps: [
    {
      id: 0,
      title: 'Init',
      explanation: 'Source A = 0. dist = [0, ∞, ∞, ∞, ∞]. Min-heap = [(0, A)].',
      invariant: 'Source is at distance 0; all other nodes are tentatively unreachable.',
      state: { distances: [0, null, null, null, null], queue: [[0, 'A']], current: null, action: 'Init PQ.' },
    },
    {
      id: 1,
      title: 'Pop A(0)',
      explanation: 'Relax A→B weight 4: dist[B] = 4. Relax A→C weight 2: dist[C] = 2. Both are first-time discoveries.',
      invariant: 'All outgoing edges of A are relaxed once, and dist[A] is final.',
      state: { distances: [0, 4, 2, null, null], queue: [[2,'C'],[4,'B']], current: 'A', action: 'Relax B=4, C=2.' },
    },
    {
      id: 2,
      title: 'Pop C(2)',
      explanation: 'C→B weight 1: 2 + 1 = 3 < 4, update B = 3. C→D weight 8: dist[D] = 10. C→E weight 10: dist[E] = 12.',
      invariant: 'A shorter path to B is found through C, so B\'s tentative distance improves before B is finalized.',
      state: { distances: [0, 3, 2, 10, 12], queue: [[3,'B'],[4,'B'],[10,'D'],[12,'E']], current: 'C', action: 'Improve B=3, set D=10, E=12.' },
    },
    {
      id: 3,
      title: 'Pop B(3)',
      explanation: 'B→D weight 5: 3 + 5 = 8 < 10, update D = 8.',
      invariant: 'D\'s distance improves again, but D has not been popped, so the update is valid.',
      state: { distances: [0, 3, 2, 8, 12], queue: [[4,'B'],[8,'D'],[10,'D'],[12,'E']], current: 'B', action: 'Improve D=8.' },
    },
    {
      id: 4,
      title: 'Pop B(4) — Stale',
      explanation: '4 > dist[B] = 3. This heap entry is outdated from before B was improved. Skip.',
      invariant: 'A stale entry has a distance larger than the current best for that node and can be ignored.',
      state: { distances: [0, 3, 2, 8, 12], queue: [[8,'D'],[10,'D'],[12,'E']], current: 'B', action: 'Stale, skip.' },
    },
    {
      id: 5,
      title: 'Pop D(8)',
      explanation: 'D→E weight 2: 8 + 2 = 10 < 12, update E = 10.',
      invariant: 'D is finalized at 8 because no node with distance less than 8 remains in the heap.',
      state: { distances: [0, 3, 2, 8, 10], queue: [[10,'D'],[10,'E'],[12,'E']], current: 'D', action: 'Improve E=10.' },
    },
    {
      id: 6,
      title: 'Pop D(10) — Stale',
      explanation: '10 > dist[D] = 8. Skip.',
      invariant: 'Stale entries do not affect final distances.',
      state: { distances: [0, 3, 2, 8, 10], queue: [[10,'E'],[12,'E']], current: 'D', action: 'Stale, skip.' },
    },
    {
      id: 7,
      title: 'Pop E(10) — Finalize',
      explanation: 'E has no unvisited neighbors that improve. E is finalized at 10. Heap still contains stale (12, E).',
      invariant: 'Finalized nodes never improve later because their distance is the global minimum among unprocessed nodes.',
      state: { distances: [0, 3, 2, 8, 10], queue: [[12,'E']], current: 'E', action: 'E finalized.' },
    },
    {
      id: 8,
      title: 'Pop E(12) — Stale',
      explanation: '12 > dist[E] = 10. Skip. Heap is empty.',
      invariant: 'All reachable nodes have been finalized.',
      state: { distances: [0, 3, 2, 8, 10], queue: [], current: 'E', action: 'PQ empty.' },
    },
    {
      id: 9,
      title: 'Done',
      explanation: 'Shortest distances: A = 0, B = 3 (A→C→B), C = 2, D = 8 (A→C→B→D), E = 10 (A→C→B→D→E).',
      invariant: 'The distance array is final for all reachable nodes.',
      state: { distances: [0, 3, 2, 8, 10], queue: [], current: null, action: 'Return [0,3,2,8,10].', found: true },
    },
  ],

  javaCode: `public int[] dijkstra(int n, List<List<int[]>> adj, int source) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[source] = 0;

    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, source});

    while (!pq.isEmpty()) {
        int[] current = pq.poll();
        int d = current[0];
        int u = current[1];

        if (d > dist[u]) {
            continue;
        }

        for (int[] edge : adj.get(u)) {
            int v = edge[0];
            int w = edge[1];

            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }

    return dist;
}`,

  javaExplanation: [
    { line: 'if (d > dist[u]) continue;', note: 'Skip stale heap entries.' },
    { line: 'if (dist[u] + w < dist[v])', note: 'Relax only when a shorter path is found.' },
  ],

  jsCode: `function dijkstra(n, adj, source) {
  const dist = Array(n).fill(Infinity);
  dist[source] = 0;

  const heap = [[0, source]];

  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0]);
    const [d, u] = heap.shift();

    if (d > dist[u]) {
      continue;
    }

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        heap.push([dist[v], v]);
      }
    }
  }

  return dist;
}`,

  complexity: {
    time: 'O((V + E) log V)',
    space: 'O(V + E)',
    aux: 'O(V + E)',
    explanation: 'The heap dominates. Each edge can cause one heap push.',
  },

  bruteForce: {
    time: 'O(V²)',
    space: 'O(V)',
    note: 'Array-based min selection without a heap.',
  },

  commonMistakes: [
    { title: 'Using Dijkstra with negative weights', detail: 'Dijkstra is invalid for negative weights. Use Bellman-Ford.' },
    { title: 'Not skipping stale entries', detail: 'Processes outdated paths unnecessarily but does not change correctness.' },
    { title: 'Using shift() on a large heap', detail: 'Array.shift() is O(n). Use a real min-heap implementation or a sorted structure.' },
  ],

  edgeCases: [
    'Source has no outgoing edges: other distances remain Infinity.',
    'Disconnected graph: unreachable nodes remain Infinity.',
    'Zero-weight edges: Dijkstra still works.',
    'Multiple edges between the same pair: relaxation handles the minimum.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Network Delay Time', url: 'https://leetcode.com/problems/network-delay-time/', important: true },
    { level: 'Medium', title: 'Path With Minimum Effort', url: 'https://leetcode.com/problems/path-with-minimum-effort/', important: true },
  ],

  quickRevision: [
    'dist = Infinity.',
    'Min-heap.',
    'Skip stale.',
    'Relax neighbors.',
  ],
};

// ============================================================
// E2. BELLMAN-FORD
// ============================================================
export const bellmanFord = {
  id: 'bellman-ford',
  patternId: 'graphs',
  title: 'Bellman-Ford',
  subtitle: 'Shortest Path with Negative Weights',
  type: 'bellman-ford',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'Graph: Bellman-Ford, negative weights, negative cycle detection',
    neetcode: 'Advanced Graph: Cheapest Flights Within K Stops (bounded relaxation)',
    leetcodeDiscuss: 'Type 2: Shortest path with negative weights; V-1 relaxation passes',
    designGurus: 'Graph: Bellman-Ford',
  },

  coreConcept: {
    what: 'Shortest path with negative weights, and negative cycle detection.',
    why: 'Relax all edges V - 1 times. An extra pass that still finds an improvement indicates a negative cycle.',
    when: 'Negative weights, bounded-hop shortest path, negative cycle detection.',
    properties: [
      'O(V × E) time, O(V) space.',
      'V - 1 relaxation passes.',
      'N-th pass detects a negative cycle.',
      'Early exit if no changes occur.',
      'For bounded-hop problems, use a copy of dist per iteration.',
    ],
  },

  intuition: {
    triggerWords: [
      'negative edge weights',
      'cheapest flights within K stops',
      'negative cycle',
      'bounded hop shortest path',
    ],
    inputShape: 'Edge list with possibly negative weights.',
    outputShape: 'Distance array, or a signal that a negative cycle exists.',
    whyNaiveFails: 'Dijkstra breaks on negative edges because a node finalized at a small distance can later be improved through a negative edge. Bellman-Ford does not finalize prematurely.',
    invariant: 'After i passes, dist[v] is the shortest path to v using at most i edges. After V - 1 passes, it is the shortest path using at most V - 1 edges, which is optimal in a graph without negative cycles.',
    mentalModel: 'Repeatedly allow one more edge in the path. After V - 1 rounds, every simple path has been considered. One more round checks whether a negative cycle allows unlimited improvement.',
  },

  patternRecognition: {
    clues: [
      '"Negative edge weights".',
      '"Cheapest flights within K stops".',
      '"Negative cycle".',
      '"At most K edges".',
    ],
    inputs: ['Edge list', 'Source'],
    constraints: ['O(V × E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Are weights negative? If yes, Bellman-Ford or SPFA.',
      'Is there a hop limit K? Use K + 1 passes with a copied distance array per pass.',
      'Do you need negative cycle detection? Run the N-th pass.',
    ],
  },

  subpatternDispatch: [
    { if: 'Non-negative weights and no hop limit', use: 'dijkstra.' },
    { if: 'DAG with weighted edges', use: 'Topological order + DP is O(V + E).' },
    { if: 'Hop limit K', use: 'Bellman-Ford with K + 1 passes and a copy per pass.' },
    { if: 'All-pairs shortest path on small dense graph', use: 'floydWarshall.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Init',
      explanation: 'Source A = 0, dist = [0, ∞, ∞, ∞]. V - 1 = 3 passes needed.',
      invariant: 'dist[v] is the shortest path using at most 0 edges: only the source is reachable.',
      state: { distances: [0, null, null, null], edges: [['A','B',4],['A','C',2],['C','B',-1],['B','D',2],['C','D',8]], pass: 0, action: 'Init.' },
    },
    {
      id: 1,
      title: 'Pass 1: A→B',
      explanation: '0 + 4 = 4 < ∞, so dist[B] = 4.',
      invariant: 'After considering edge A→B, B has a path using at most 1 edge.',
      state: { distances: [0, 4, null, null], edges: 'same', pass: 1, action: 'B=4.' },
    },
    {
      id: 2,
      title: 'Pass 1: A→C',
      explanation: '0 + 2 = 2 < ∞, so dist[C] = 2.',
      invariant: 'C is reachable using 1 edge.',
      state: { distances: [0, 4, 2, null], edges: 'same', pass: 1, action: 'C=2.' },
    },
    {
      id: 3,
      title: 'Pass 1: C→B',
      explanation: '2 + (-1) = 1 < 4, so dist[B] = 1. The negative edge shrinks the path to B.',
      invariant: 'After considering C→B, B\'s best path uses 2 edges and has weight 1.',
      state: { distances: [0, 1, 2, null], edges: 'same', pass: 1, action: 'B=1 (via C).' },
    },
    {
      id: 4,
      title: 'Pass 1: B→D',
      explanation: '1 + 2 = 3 < ∞, so dist[D] = 3.',
      invariant: 'D is reachable with 3 edges and total weight 3.',
      state: { distances: [0, 1, 2, 3], edges: 'same', pass: 1, action: 'D=3.' },
    },
    {
      id: 5,
      title: 'Pass 1: C→D',
      explanation: '2 + 8 = 10 > 3, no update.',
      invariant: 'The existing path to D is already better.',
      state: { distances: [0, 1, 2, 3], edges: 'same', pass: 1, action: 'Pass 1 done.' },
    },
    {
      id: 6,
      title: 'Pass 2: No Changes',
      explanation: 'All edges produce no improvement. Early exit.',
      invariant: 'No path using 2 edges improves any distance, so no path using more edges can improve either.',
      state: { distances: [0, 1, 2, 3], edges: 'same', pass: 2, action: 'Converged.' },
    },
    {
      id: 7,
      title: 'Negative Cycle Check',
      explanation: 'Final pass over all edges: no edge can still relax. No negative cycle. Return dist = [0, 1, 2, 3].',
      invariant: 'An improvement on the N-th pass is the exact negative-cycle certificate.',
      state: { distances: [0, 1, 2, 3], edges: 'same', pass: 3, action: 'No neg cycle. Done.', found: true },
    },
  ],

  javaCode: `public int[] bellmanFord(int n, int[][] edges, int source) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[source] = 0;

    for (int i = 0; i < n - 1; i++) {
        boolean changed = false;

        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int w = edge[2];

            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                changed = true;
            }
        }

        if (!changed) {
            break;
        }
    }

    for (int[] edge : edges) {
        int u = edge[0];
        int v = edge[1];
        int w = edge[2];

        if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
            return new int[]{-1};
        }
    }

    return dist;
}`,

  javaExplanation: [
    { line: 'for (int i = 0; i < n - 1; i++)', note: 'V - 1 passes are sufficient for shortest simple paths.' },
    { line: 'if (!changed) break;', note: 'Early exit when the distances have converged.' },
    { line: 'for (int[] edge : edges)', note: 'N-th pass detects a negative cycle.' },
  ],

  jsCode: `function bellmanFord(n, edges, source) {
  const dist = Array(n).fill(Infinity);
  dist[source] = 0;

  for (let i = 0; i < n - 1; i++) {
    let changed = false;

    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }

    if (!changed) {
      break;
    }
  }

  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      return null;
    }
  }

  return dist;
}`,

  complexity: {
    time: 'O(V × E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'V - 1 passes, each over E edges, plus one cycle-check pass.',
  },

  bruteForce: {
    time: 'O(V × E)',
    space: 'O(V)',
    note: 'Same asymptotic for general negative weights.',
  },

  commonMistakes: [
    { title: 'Skipping the N-th pass', detail: 'You cannot detect a negative cycle without it.' },
    { title: 'In-place relaxation for bounded hops', detail: 'Cheapest Flights Within K Stops requires a copy of dist per iteration so each pass only allows one additional edge.' },
  ],

  edgeCases: [
    'Negative cycle: N-th pass improves a distance, so return a signal.',
    'Source unreachable to some nodes: their distance stays Infinity.',
    'Zero-weight edges: handled normally.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Cheapest Flights Within K Stops', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', important: true },
  ],

  quickRevision: [
    'V - 1 passes.',
    'Relax all edges.',
    'N-th pass checks negative cycle.',
    'Copy dist for hop-limited problems.',
  ],
};

// ============================================================
// E3. FLOYD-WARSHALL
// ============================================================
export const floydWarshall = {
  id: 'floyd-warshall',
  patternId: 'graphs',
  title: 'Floyd-Warshall',
  subtitle: 'All-Pairs Shortest Path',
  type: 'floyd-warshall',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'Graph: Floyd-Warshall all-pairs shortest path',
    neetcode: 'Advanced Graph: Find the City With the Smallest Number of Neighbors',
    leetcodeDiscuss: 'Type 2: All-pairs shortest path; DP with intermediate node k',
    designGurus: 'Graph: Floyd-Warshall',
  },

  coreConcept: {
    what: 'Shortest paths between all pairs of nodes.',
    why: 'Dynamic programming over intermediate nodes: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).',
    when: 'All-pairs shortest path on small dense graphs, city threshold distance.',
    properties: [
      'O(V³) time, O(V²) space.',
      'The intermediate node k must be the outermost loop.',
      'Handles negative weights but not negative cycles.',
      'A negative cycle exists if dist[i][i] < 0 for some i.',
    ],
  },

  intuition: {
    triggerWords: [
      'all-pairs shortest path',
      'city threshold distance',
      'shortest path between every pair',
      'small V',
    ],
    inputShape: 'Adjacency matrix or edge list on a small graph.',
    outputShape: 'V × V distance matrix.',
    whyNaiveFails: 'Running Dijkstra from every node is O(V × (V + E) log V), which is worse than V³ on small dense graphs and cannot handle negative weights.',
    invariant: 'After processing intermediate node k, dist[i][j] is the shortest path from i to j that uses only intermediate nodes from {0, ..., k}.',
    mentalModel: 'Allow one more intermediate node at each step. After k = V - 1, every possible intermediate node has been allowed.',
  },

  patternRecognition: {
    clues: [
      '"All-pairs shortest path".',
      '"City threshold distance".',
      '"Shortest path between every pair".',
    ],
    inputs: ['Small V graph', 'Edge list or adjacency matrix'],
    constraints: ['O(V³) time', 'O(V²) space'],
    thirtySecondProtocol: [
      'Is V small, typically <= 400? Floyd-Warshall is fine.',
      'Do you need all pairs, or only from one source? One source → Dijkstra or Bellman-Ford.',
      'Are there negative weights? Floyd-Warshall handles them, but check for negative cycles.',
    ],
  },

  subpatternDispatch: [
    { if: 'One source, non-negative weights', use: 'dijkstra.' },
    { if: 'One source, negative weights', use: 'bellmanFord.' },
    { if: 'All pairs, small dense graph', use: 'This subpattern.' },
    { if: 'All pairs on sparse graph', use: 'Dijkstra from every node.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Init Matrix',
      explanation: 'Diagonal 0, direct edges use their weight, others are ∞.',
      invariant: 'Before any intermediate nodes, dist[i][j] is the direct edge weight or ∞.',
      state: { dist: [[0,3,5,Infinity],[Infinity,0,1,4],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: null, action: 'Init.' },
    },
    {
      id: 1,
      title: 'k = 0',
      explanation: 'No node has an incoming path through 0 except the diagonal, so no improvements.',
      invariant: 'Allowing intermediate node 0 changes nothing.',
      state: { dist: [[0,3,5,Infinity],[Infinity,0,1,4],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 0, action: 'k=0, no updates.' },
    },
    {
      id: 2,
      title: 'k = 1: dist[0][2]',
      explanation: '0→1→2: 3 + 1 = 4 < 5, so dist[0][2] = 4.',
      invariant: 'Paths through intermediate node 1 are now allowed.',
      state: { dist: [[0,3,4,Infinity],[Infinity,0,1,4],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 1, action: '0→2 improved to 4.' },
    },
    {
      id: 3,
      title: 'k = 1: dist[0][3]',
      explanation: '0→1→3: 3 + 4 = 7 < ∞, so dist[0][3] = 7.',
      invariant: 'Node 3 is now reachable from 0 through node 1.',
      state: { dist: [[0,3,4,7],[Infinity,0,1,4],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 1, action: '0→3 set to 7.' },
    },
    {
      id: 4,
      title: 'k = 2: dist[0][3]',
      explanation: '0→2→3: 4 + 2 = 6 < 7, so dist[0][3] = 6.',
      invariant: 'Intermediate node 2 improves the path to 3.',
      state: { dist: [[0,3,4,6],[Infinity,0,1,4],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 2, action: '0→3 improved to 6.' },
    },
    {
      id: 5,
      title: 'k = 2: dist[1][3]',
      explanation: '1→2→3: 1 + 2 = 3 < 4, so dist[1][3] = 3.',
      invariant: 'The path from 1 to 3 via 2 is better than the direct edge.',
      state: { dist: [[0,3,4,6],[Infinity,0,1,3],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 2, action: '1→3 improved to 3.' },
    },
    {
      id: 6,
      title: 'k = 3',
      explanation: 'Node 3 has no outgoing edges, so no improvements.',
      invariant: 'Allowing node 3 as an intermediate changes nothing.',
      state: { dist: [[0,3,4,6],[Infinity,0,1,3],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 3, action: 'k=3, no updates.' },
    },
    {
      id: 7,
      title: 'Done',
      explanation: 'Shortest 0→3 is 6 via 0→1→2→3. The matrix contains all-pairs shortest paths.',
      invariant: 'After all k, every possible intermediate node has been allowed.',
      state: { dist: [[0,3,4,6],[Infinity,0,1,3],[Infinity,Infinity,0,2],[Infinity,Infinity,Infinity,0]], k: 3, action: 'Done.', found: true },
    },
  ],

  javaCode: `public int[][] floydWarshall(int n, int[][] edges) {
    int[][] dist = new int[n][n];

    for (int i = 0; i < n; i++) {
        Arrays.fill(dist[i], Integer.MAX_VALUE / 2);
        dist[i][i] = 0;
    }

    for (int[] edge : edges) {
        dist[edge[0]][edge[1]] = Math.min(dist[edge[0]][edge[1]], edge[2]);
    }

    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }

    return dist;
}`,

  javaExplanation: [
    { line: 'for (int k = 0; k < n; k++)', note: 'Intermediate node must be the outermost loop.' },
    { line: 'dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);', note: 'Allow intermediate node k.' },
  ],

  jsCode: `function floydWarshall(n, edges) {
  const dist = Array.from({ length: n }, () => Array(n).fill(Infinity));

  for (let i = 0; i < n; i++) {
    dist[i][i] = 0;
  }

  for (const [u, v, w] of edges) {
    dist[u][v] = Math.min(dist[u][v], w);
  }

  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }

  return dist;
}`,

  complexity: {
    time: 'O(V³)',
    space: 'O(V²)',
    aux: 'O(V²)',
    explanation: 'Three nested loops over V.',
  },

  bruteForce: {
    time: 'O(V³)',
    space: 'O(V²)',
    note: 'Same asymptotic; Floyd-Warshall is the standard optimal APSP for general weights.',
  },

  commonMistakes: [
    { title: 'Wrong loop order', detail: 'k must be outermost for the DP invariant to hold.' },
    { title: 'Not checking for negative cycles', detail: 'After the algorithm, if dist[i][i] < 0 for any i, a negative cycle exists.' },
  ],

  edgeCases: [
    'Disconnected graph: unreachable pairs remain Infinity.',
    'Negative weights: Floyd-Warshall handles them, but negative cycles break shortest path semantics.',
    'Self-loops: a negative self-loop is a negative cycle.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Find the City With the Smallest Number of Neighbors at a Threshold Distance', url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/', important: true },
  ],

  quickRevision: [
    'Distance matrix.',
    'k outer, i, j inner.',
    'min over intermediate.',
    'Check dist[i][i] < 0 for negative cycle.',
  ],
};

// ============================================================
// F1. KRUSKAL
// ============================================================
export const kruskal = {
  id: 'kruskal',
  patternId: 'graphs',
  title: "Kruskal's Algorithm",
  subtitle: 'Minimum Spanning Tree',
  type: 'kruskal',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: Kruskal MST with DSU',
    neetcode: 'Advanced Graph: Min Cost to Connect All Points',
    leetcodeDiscuss: 'Type 4: Union-Find for MST; sort edges greedily',
    designGurus: 'Graph: minimum spanning tree with Kruskal',
  },

  coreConcept: {
    what: 'Build an MST by sorting edges and adding each edge if it does not form a cycle.',
    why: 'Greedy plus Union-Find cycle checking guarantees the minimum total weight.',
    when: 'Connect all nodes at minimum cost, edge-list input, sparse graphs.',
    properties: [
      'O(E log E) time, O(V) space.',
      'Sort edges by weight ascending.',
      'Stop after V - 1 successful unions.',
      'If fewer than V - 1 edges are chosen, the graph is disconnected.',
    ],
  },

  intuition: {
    triggerWords: [
      'minimum cost to connect all points',
      'connecting cities',
      'minimum spanning tree',
      'Kruskal',
    ],
    inputShape: 'n nodes and weighted undirected edges [u, v, weight].',
    outputShape: 'Minimum total weight, or -1 if disconnected.',
    whyNaiveFails: 'Trying all spanning trees is exponential. The greedy exchange argument guarantees Kruskal\'s MST.',
    invariant: 'The chosen edges always form a forest, and every chosen edge is the cheapest edge crossing some cut. After V - 1 unions, the forest is a spanning tree.',
    mentalModel: 'Process edges from cheapest to most expensive. Keep an edge unless it closes a cycle. This is the greedy exchange property.',
  },

  patternRecognition: {
    clues: [
      '"Minimum cost to connect all points".',
      '"Connecting cities".',
      '"Minimum spanning tree".',
    ],
    inputs: ['n nodes', 'Weighted undirected edges'],
    constraints: ['O(E log E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Is the graph connected? If not, return -1.',
      'Do you need the MST edges or only the cost?',
      'Is the graph dense? Prim\'s algorithm may be better for dense graphs.',
    ],
  },

  subpatternDispatch: [
    { if: 'Dense graph with adjacency matrix or complete graph', use: 'prim.' },
    { if: 'Need only connectivity, not MST weight', use: 'Union-Find component count.' },
    { if: 'Graph is disconnected', use: 'Return -1 after fewer than V - 1 unions.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Sort Edges',
      explanation: 'Sorted: (0,1,1), (1,2,2), (2,3,3), (0,3,4), (3,4,5), (4,5,6), (2,5,7). parent = [0,1,2,3,4,5]. cost = 0.',
      invariant: 'Edges are processed in non-decreasing weight order.',
      state: { edges: [[0,1,1],[1,2,2],[2,3,3],[0,3,4],[3,4,5],[4,5,6],[2,5,7]], parent: [0,1,2,3,4,5], mst: [], cost: 0, action: 'Sorted.' },
    },
    {
      id: 1,
      title: 'Pick (0,1,1)',
      explanation: 'find(0) = 0, find(1) = 1. Different roots. Union: parent[1] = 0. cost = 1.',
      invariant: 'The cheapest edge globally is always safe to include.',
      state: { edges: 'same', parent: [0,0,2,3,4,5], mst: [[0,1,1]], cost: 1, action: 'Union 0-1.' },
    },
    {
      id: 2,
      title: 'Pick (1,2,2)',
      explanation: 'find(1) = 0, find(2) = 2. Different roots. Union: parent[2] = 0. cost = 3.',
      invariant: 'The chosen edges form a forest without cycles.',
      state: { edges: 'same', parent: [0,0,0,3,4,5], mst: [[0,1,1],[1,2,2]], cost: 3, action: 'Union 0-2.' },
    },
    {
      id: 3,
      title: 'Pick (2,3,3)',
      explanation: 'find(2) = 0, find(3) = 3. Different roots. Union: parent[3] = 0. cost = 6.',
      invariant: 'Three edges chosen; forest has one component {0,1,2,3}.',
      state: { edges: 'same', parent: [0,0,0,0,4,5], mst: [[0,1,1],[1,2,2],[2,3,3]], cost: 6, action: 'Union 0-3.' },
    },
    {
      id: 4,
      title: 'Pick (0,3,4) → Cycle',
      explanation: 'find(0) = 0, find(3) = 0. Same root. Adding (0,3) would create cycle 0→1→2→3→0. Skip.',
      invariant: 'An edge whose endpoints share a root is redundant for the MST.',
      state: { edges: 'same', parent: [0,0,0,0,4,5], mst: 'same', cost: 6, action: 'Cycle 0-1-2-3-0, skip.' },
    },
    {
      id: 5,
      title: 'Pick (3,4,5)',
      explanation: 'find(3) = 0, find(4) = 4. Different roots. Union: parent[4] = 0. cost = 11.',
      invariant: 'Component size grows to 5.',
      state: { edges: 'same', parent: [0,0,0,0,0,5], mst: 'same + [[3,4,5]]', cost: 11, action: 'Union 0-4.' },
    },
    {
      id: 6,
      title: 'Pick (4,5,6)',
      explanation: 'find(4) = 0, find(5) = 5. Different roots. Union: parent[5] = 0. cost = 17. 5 edges = V - 1, stop.',
      invariant: 'A spanning tree on 6 nodes has exactly 5 edges.',
      state: { edges: 'same', parent: [0,0,0,0,0,0], mst: '5 edges', cost: 17, action: 'MST complete.' },
    },
    {
      id: 7,
      title: 'Done',
      explanation: 'MST edges: (0,1), (1,2), (2,3), (3,4), (4,5). Total cost = 17. Edge (2,5,7) was never needed.',
      invariant: 'cost is the minimum spanning tree weight.',
      state: { edges: 'same', parent: [0,0,0,0,0,0], mst: '5 edges', cost: 17, action: 'Return 17.', found: true },
    },
  ],

  javaCode: `public int kruskal(int n, int[][] edges) {
    Arrays.sort(edges, (a, b) -> a[2] - b[2]);
    UnionFind uf = new UnionFind(n);

    int cost = 0;
    int used = 0;

    for (int[] edge : edges) {
        if (uf.union(edge[0], edge[1])) {
            cost += edge[2];
            used++;

            if (used == n - 1) {
                break;
            }
        }
    }

    return used == n - 1 ? cost : -1;
}`,

  javaExplanation: [
    { line: 'uf.union(edge[0], edge[1])', note: 'Returns false if the edge would form a cycle.' },
    { line: 'if (used == n - 1) break;', note: 'MST is complete after V - 1 edges.' },
  ],

  jsCode: `function kruskal(n, edges, UnionFindClass) {
  edges.sort((a, b) => a[2] - b[2]);

  const uf = new UnionFindClass(n);
  let cost = 0;
  let used = 0;

  for (const [u, v, w] of edges) {
    if (uf.union(u, v)) {
      cost += w;
      used++;

      if (used === n - 1) {
        break;
      }
    }
  }

  return used === n - 1 ? cost : -1;
}`,

  complexity: {
    time: 'O(E log E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Sorting dominates. DSU operations are near O(1).',
  },

  bruteForce: {
    time: 'O(2^E)',
    space: 'O(E)',
    note: 'Try all edge subsets of size V - 1 and take the minimum acyclic one.',
  },

  commonMistakes: [
    { title: 'Not sorting edges', detail: 'Kruskal\'s greedy correctness depends on non-decreasing weight order.' },
    { title: 'Not checking connectivity', detail: 'If used < n - 1, the graph is disconnected; return -1.' },
  ],

  edgeCases: [
    'n = 1: MST weight is 0.',
    'Disconnected graph: return -1.',
    'Duplicate edges: sorting handles them.',
    'Negative weights: Kruskal still works.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/', important: true },
  ],

  quickRevision: [
    'Sort.',
    'Union-Find.',
    'Add if union succeeds.',
    'Stop at V - 1.',
  ],
};

// ============================================================
// F2. PRIM
// ============================================================
export const prim = {
  id: 'prim',
  patternId: 'graphs',
  title: "Prim's Algorithm",
  subtitle: 'Minimum Spanning Tree',
  type: 'prim',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: Prim MST with priority queue',
    neetcode: 'Advanced Graph: Min Cost to Connect All Points',
    leetcodeDiscuss: 'Type 4: MST with Prim; grow from one node',
    designGurus: 'Graph: minimum spanning tree with Prim',
  },

  coreConcept: {
    what: 'Grow the MST from one node using a min-heap of crossing edges.',
    why: 'Always pick the cheapest edge connecting the current tree to an unvisited node.',
    when: 'Dense graphs, adjacency-list input, implicit complete graphs.',
    properties: [
      'O(E log V) time, O(V + E) space.',
      'Min-heap of (weight, node).',
      'Skip already-visited nodes.',
      'Push edge weights, not cumulative path costs.',
    ],
  },

  intuition: {
    triggerWords: [
      'minimum spanning tree',
      'connecting cities minimum cost',
      'grow tree from one node',
    ],
    inputShape: 'Weighted undirected graph, often adjacency list or distance matrix.',
    outputShape: 'Minimum total cost, or -1 if disconnected.',
    whyNaiveFails: 'For dense graphs, Kruskal\'s E log E sorting can be slower than Prim\'s E log V with adjacency. Prim is also natural for implicit complete graphs.',
    invariant: 'The heap contains all edges from the current tree to unvisited nodes. Popping the minimum gives the cheapest safe extension of the tree.',
    mentalModel: 'Maintain a tree and a frontier. Repeatedly add the cheapest edge crossing from the tree to a new node.',
  },

  patternRecognition: {
    clues: [
      '"Minimum spanning tree".',
      '"Connecting cities min cost".',
      '"Dense graph".',
    ],
    inputs: ['Weighted graph', 'Start node'],
    constraints: ['O(E log V) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Is the graph dense? Prim is often better than Kruskal.',
      'Is the graph implicit, like all-points distance? Prim can generate edges on the fly.',
      'Do you need the MST edges or only the cost?',
    ],
  },

  subpatternDispatch: [
    { if: 'Edge list and sparse graph', use: 'kruskal.' },
    { if: 'Dense graph or implicit complete graph', use: 'This subpattern.' },
    { if: 'Need shortest path, not MST', use: 'dijkstra.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Start A',
      explanation: 'Min-heap = [(0, A)]. visited = [false, false, false, false, false]. cost = 0.',
      invariant: 'The heap contains all edges from the current tree to unvisited nodes.',
      state: { visited: [false,false,false,false,false], queue: [[0,'A']], cost: 0, current: null, action: 'Init PQ.' },
    },
    {
      id: 1,
      title: 'Pop A(0)',
      explanation: 'Visit A. Push A→B weight 2 and A→C weight 3.',
      invariant: 'The cheapest crossing edge is chosen, and A joins the tree.',
      state: { visited: [true,false,false,false,false], queue: [[2,'B'],[3,'C']], cost: 0, current: 'A', action: 'Visit A.' },
    },
    {
      id: 2,
      title: 'Pop B(2)',
      explanation: 'Visit B. Push B→C weight 1 and B→D weight 4.',
      invariant: 'B joins the tree through the cheapest edge from A.',
      state: { visited: [true,true,false,false,false], queue: [[1,'C'],[3,'C'],[4,'D']], cost: 2, current: 'B', action: 'Visit B. Cost=2.' },
    },
    {
      id: 3,
      title: 'Pop C(1 via B)',
      explanation: 'Cheapest edge. Visit C. Push C→D weight 2 and C→E weight 5.',
      invariant: 'C joins through B→C, which is cheaper than A→C.',
      state: { visited: [true,true,true,false,false], queue: [[2,'D'],[3,'C'],[4,'D'],[5,'E']], cost: 3, current: 'C', action: 'Visit C. Cost=3.' },
    },
    {
      id: 4,
      title: 'Pop D(2 via C)',
      explanation: 'Visit D. Push D→E weight 1.',
      invariant: 'D joins through C→D.',
      state: { visited: [true,true,true,true,false], queue: [[1,'E'],[3,'C'],[4,'D'],[5,'E']], cost: 5, current: 'D', action: 'Visit D. Cost=5.' },
    },
    {
      id: 5,
      title: 'Pop E(1 via D)',
      explanation: 'Visit E. All 5 nodes visited. Remaining heap entries point to visited nodes and will be skipped.',
      invariant: 'All nodes are in the tree; the MST is complete.',
      state: { visited: [true,true,true,true,true], queue: [[3,'C'],[4,'D'],[5,'E']], cost: 6, current: 'E', action: 'Visit E. Cost=6.' },
    },
    {
      id: 6,
      title: 'Skip Stale',
      explanation: '(3, C), (4, D), and (5, E) all point to visited nodes and are skipped.',
      invariant: 'Stale crossing edges are ignored because their endpoints are already in the tree.',
      state: { visited: [true,true,true,true,true], queue: [], cost: 6, current: 'E', action: 'Skip stale.' },
    },
    {
      id: 7,
      title: 'Done',
      explanation: 'MST edges: A–B (2), B–C (1), C–D (2), D–E (1). Total cost = 6.',
      invariant: 'cost is the minimum spanning tree weight.',
      state: { visited: [true,true,true,true,true], queue: [], cost: 6, current: null, action: 'Return 6.', found: true },
    },
  ],

  javaCode: `public int prim(int n, List<List<int[]>> adj) {
    boolean[] visited = new boolean[n];
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, 0});

    int cost = 0;
    int count = 0;

    while (!pq.isEmpty() && count < n) {
        int[] current = pq.poll();
        int weight = current[0];
        int u = current[1];

        if (visited[u]) {
            continue;
        }

        visited[u] = true;
        cost += weight;
        count++;

        for (int[] edge : adj.get(u)) {
            if (!visited[edge[0]]) {
                pq.offer(new int[]{edge[1], edge[0]});
            }
        }
    }

    return count == n ? cost : -1;
}`,

  javaExplanation: [
    { line: 'if (visited[u]) continue;', note: 'Skip a node that is already in the tree.' },
    { line: 'pq.offer(new int[]{edge[1], edge[0]});', note: 'Push edge weight, not cumulative distance.' },
  ],

  jsCode: `function prim(n, adj) {
  const visited = Array(n).fill(false);
  const heap = [[0, 0]];
  let cost = 0;
  let count = 0;

  while (heap.length && count < n) {
    heap.sort((a, b) => a[0] - b[0]);
    const [weight, u] = heap.shift();

    if (visited[u]) {
      continue;
    }

    visited[u] = true;
    cost += weight;
    count++;

    for (const [v, w] of adj[u]) {
      if (!visited[v]) {
        heap.push([w, v]);
      }
    }
  }

  return count === n ? cost : -1;
}`,

  complexity: {
    time: 'O(E log V)',
    space: 'O(V + E)',
    aux: 'O(V + E)',
    explanation: 'Heap operations cost log V.',
  },

  bruteForce: {
    time: 'O(V²)',
    space: 'O(V)',
    note: 'Array-based min selection without a heap.',
  },

  commonMistakes: [
    { title: 'Confusing Prim with Dijkstra', detail: 'Prim pushes edge weights, not cumulative distances.' },
    { title: 'Not skipping visited nodes', detail: 'Causes duplicate processing and incorrect cost.' },
  ],

  edgeCases: [
    'n = 1: cost 0.',
    'Disconnected graph: count < n, return -1.',
    'Zero-weight edges: handled normally.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/', important: true },
  ],

  quickRevision: [
    'Min-heap of edge weights.',
    'Visited set.',
    'Pop, skip visited, add cost, push neighbors.',
  ],
};

// ============================================================
// G1. BIPARTITE
// ============================================================
export const bipartite = {
  id: 'bipartite',
  patternId: 'graphs',
  title: 'Bipartite Graph',
  subtitle: '2-Coloring',
  type: 'bipartite',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: bipartite check with BFS/DFS 2-coloring',
    neetcode: 'Graph: Is Graph Bipartite?, Possible Bipartition',
    leetcodeDiscuss: 'Type 5: Bipartite, 2-group conflict, odd cycle detection',
    designGurus: 'Graph: bipartite graph',
  },

  coreConcept: {
    what: 'Check if a graph can be 2-colored such that no two adjacent nodes share a color.',
    why: 'A graph is bipartite if and only if it has no odd cycle. BFS or DFS coloring detects a conflict when adjacent nodes have the same color.',
    when: 'Is Graph Bipartite, Possible Bipartition, 2-coloring with conflict.',
    properties: [
      'O(V + E) time, O(V) space.',
      'Color array initialized to -1.',
      'Conflict if a neighbor has the same color.',
      'Outer loop handles disconnected components.',
    ],
  },

  intuition: {
    triggerWords: [
      'is graph bipartite',
      '2-coloring',
      'odd cycle',
      'two groups with conflicts',
      'possible bipartition',
    ],
    inputShape: 'Undirected graph as adjacency list or conflict pairs.',
    outputShape: 'Boolean: whether a valid 2-coloring exists.',
    whyNaiveFails: 'Brute force over 2^V colorings is exponential. BFS/DFS coloring is linear because each component has only two possible colorings once the first node\'s color is fixed.',
    invariant: 'Every edge connects nodes of different colors. If an edge connects same-colored nodes, no 2-coloring exists.',
    mentalModel: 'Color the graph like a checkerboard. Any odd cycle forces the start node to have both colors, which is impossible.',
  },

  patternRecognition: {
    clues: [
      '"Is Graph Bipartite?".',
      '"2-coloring".',
      '"Odd cycle".',
      '"Possible Bipartition".',
    ],
    inputs: ['Undirected graph'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Can nodes be split into two groups with no internal edges? Bipartite check.',
      'Is the graph disconnected? Loop over every uncolored node.',
      'Are there self-loops? A self-loop is an odd cycle of length 1.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need odd cycle detection', use: 'This subpattern.' },
    { if: 'Need directed cycle detection', use: 'cycleDetectionDirected.' },
    { if: 'Graph is a tree', use: 'Always bipartite.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Init',
      explanation: 'colors = [-1, -1, -1, -1, -1]. No node is colored yet.',
      invariant: 'All nodes are uncolored.',
      state: { nodes: [0,1,2,3,4], colors: [-1,-1,-1,-1,-1], queue: [], action: 'Uncolored.' },
    },
    {
      id: 1,
      title: 'Start BFS at 0',
      explanation: 'color[0] = 0, queue = [0].',
      invariant: 'Node 0 is colored 0; its neighbors must be color 1.',
      state: { nodes: [0,1,2,3,4], colors: [0,-1,-1,-1,-1], queue: [0], action: 'Color 0=0.' },
    },
    {
      id: 2,
      title: 'Pop 0',
      explanation: 'Neighbors 1 and 4 are uncolored, so color them 1 and enqueue.',
      invariant: 'All neighbors of 0 are now color 1.',
      state: { nodes: [0,1,2,3,4], colors: [0,1,-1,-1,1], queue: [1,4], action: 'Color 1=1, 4=1.' },
    },
    {
      id: 3,
      title: 'Pop 1',
      explanation: 'Neighbor 0 already color 0, which is different from color[1] = 1, so it is fine. Neighbor 2 is uncolored, so color it 0.',
      invariant: 'Edge 1 → 0 has different colors; edge 1 → 2 will also have different colors after coloring.',
      state: { nodes: [0,1,2,3,4], colors: [0,1,0,-1,1], queue: [4,2], action: 'Color 2=0.' },
    },
    {
      id: 4,
      title: 'Pop 4',
      explanation: 'Neighbor 0 already color 0, which is fine. Neighbor 3 is uncolored, so color it 0.',
      invariant: 'Node 3 is reached from 4 and must have the opposite color.',
      state: { nodes: [0,1,2,3,4], colors: [0,1,0,0,1], queue: [2,3], action: 'Color 3=0.' },
    },
    {
      id: 5,
      title: 'Pop 2',
      explanation: 'Neighbor 3 has color 0, and node 2 also has color 0. Same color on an edge. Conflict. The odd cycle 0→1→2→3→4→0 cannot be 2-colored.',
      invariant: 'Same-colored adjacent nodes prove the graph is not bipartite.',
      state: { nodes: [0,1,2,3,4], colors: [0,1,0,0,1], queue: [3], action: 'Conflict on 2-3 → not bipartite.', found: true },
    },
    {
      id: 6,
      title: 'Done',
      explanation: 'Return false. The graph is NOT bipartite.',
      invariant: 'One conflict is enough to prove non-bipartiteness.',
      state: { nodes: [0,1,2,3,4], colors: [0,1,0,0,1], queue: [3], action: 'Return false.', found: true },
    },
  ],

  javaCode: `public boolean isBipartite(int[][] graph) {
    int n = graph.length;
    int[] color = new int[n];
    Arrays.fill(color, -1);

    for (int i = 0; i < n; i++) {
        if (color[i] != -1) {
            continue;
        }

        Queue<Integer> q = new LinkedList<>();
        q.offer(i);
        color[i] = 0;

        while (!q.isEmpty()) {
            int u = q.poll();

            for (int v : graph[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.offer(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }

    return true;
}`,

  javaExplanation: [
    { line: 'if (color[i] != -1) continue;', note: 'Start BFS from every uncolored component.' },
    { line: 'else if (color[v] == color[u]) return false;', note: 'Same-colored adjacent nodes mean an odd cycle.' },
  ],

  jsCode: `function isBipartite(graph) {
  const n = graph.length;
  const color = Array(n).fill(-1);

  for (let i = 0; i < n; i++) {
    if (color[i] !== -1) {
      continue;
    }

    color[i] = 0;
    const queue = [i];
    let head = 0;

    while (head < queue.length) {
      const u = queue[head++];

      for (const v of graph[u]) {
        if (color[v] === -1) {
          color[v] = 1 - color[u];
          queue.push(v);
        } else if (color[v] === color[u]) {
          return false;
        }
      }
    }
  }

  return true;
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Each node and edge is processed once.',
  },

  bruteForce: {
    time: 'O(2^V)',
    space: 'O(V)',
    note: 'Try all 2-colorings and check every edge.',
  },

  commonMistakes: [
    { title: 'Forgetting disconnected components', detail: 'The outer loop must start BFS for every uncolored node.' },
    { title: 'Using directed cycle detection', detail: 'Bipartite is about undirected 2-coloring, not directed cycles.' },
  ],

  edgeCases: [
    'Tree: always bipartite.',
    'Self-loop: conflict immediately; not bipartite.',
    'Disconnected graph: each component must be bipartite.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Is Graph Bipartite?', url: 'https://leetcode.com/problems/is-graph-bipartite/', important: true },
    { level: 'Hard', title: 'Possible Bipartition', url: 'https://leetcode.com/problems/possible-bipartition/', important: true },
  ],

  quickRevision: [
    'Color array -1.',
    'BFS color opposite.',
    'Same color neighbor = false.',
  ],
};

// ============================================================
// G2. MULTI-SOURCE BFS
// ============================================================
export const multiSourceBfs = {
  id: 'multi-source-bfs',
  patternId: 'graphs',
  title: 'Multi-Source BFS',
  subtitle: 'Shortest Distance to Nearest Source',
  type: 'multi-source-bfs',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: multi-source BFS on grids and graphs',
    neetcode: 'Graph: Rotting Oranges, 01 Matrix, Walls and Gates',
    leetcodeDiscuss: 'Type 2: shortest distance to nearest source; enqueue all sources at distance 0',
    designGurus: 'Graph: multi-source BFS',
  },

  coreConcept: {
    what: 'BFS from multiple sources simultaneously. The first visit gives the nearest-source distance.',
    why: 'All sources are enqueued at distance 0. Level-order processing guarantees that a node is first reached by the nearest source.',
    when: 'Rotting Oranges, 01 Matrix, Walls and Gates, nearest zero or gate.',
    properties: [
      'O(R × C) time, O(R × C) space.',
      'Queue all sources at distance 0.',
      'Standard grid BFS afterward.',
      'Each cell is processed once.',
    ],
  },

  intuition: {
    triggerWords: [
      'nearest zero',
      'nearest gate',
      'rotting oranges',
      'minimum time to infect all',
      'distance to nearest source',
    ],
    inputShape: 'Grid or graph with multiple source cells.',
    outputShape: 'Distance to nearest source for every cell, or time until all cells are reached.',
    whyNaiveFails: 'Running BFS from each source is O(sources × R × C), which can be O((R × C)²). Multi-source BFS processes all sources together in one pass.',
    invariant: 'The queue contains cells at the current distance layer from the nearest source. All cells at distance k are processed before any cell at distance k + 1.',
    mentalModel: 'Drop all sources at time 0. At each time step, every source spreads one step outward. The first time a cell is reached is its nearest-source distance.',
  },

  patternRecognition: {
    clues: [
      '"Nearest zero or gate".',
      '"Rotting oranges" / "minimum time to infect all".',
      '"Distance to nearest source".',
    ],
    inputs: ['2D grid with multiple sources'],
    constraints: ['O(R × C) time', 'O(R × C) space'],
    thirtySecondProtocol: [
      'Are there multiple sources? Enqueue all of them at distance 0.',
      'Do you need distance to nearest source? Multi-source BFS.',
      'Do you need time until all cells are reached? Count BFS layers.',
    ],
  },

  subpatternDispatch: [
    { if: 'Single source', use: 'bfsTraversal or gridTraversal with BFS.' },
    { if: 'Weighted graph with multiple sources', use: 'Dijkstra with all sources at distance 0.' },
    { if: 'Need component count', use: 'gridTraversal or BFS/DFS.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Init Sources',
      explanation: 'Grid: [[2,1,1],[1,1,1],[0,1,2]] where 2 = source, 1 = fresh, 0 = blocked. Queue = [(0,0), (2,2)], minute = 0.',
      invariant: 'All sources are at distance 0 and in the queue before any fresh cell is processed.',
      state: { grid: [[2,1,1],[1,1,1],[0,1,2]], queue: [[0,0],[2,2]], minute: 0, action: 'Enqueue sources.' },
    },
    {
      id: 1,
      title: 'Minute 0 → 1',
      explanation: 'From (0,0): rot (0,1) and (1,0). From (2,2): rot (1,2) and (2,1). The new queue has 4 cells.',
      invariant: 'All cells at distance 1 from the nearest source are now in the queue.',
      state: { grid: [[2,2,1],[2,1,2],[0,2,2]], queue: [[0,1],[1,0],[1,2],[2,1]], minute: 1, action: '4 fresh cells rot.' },
    },
    {
      id: 2,
      title: 'Minute 1 → 2',
      explanation: 'From (0,1): rot (0,2). From (1,0): (1,1) is still fresh, so rot it. From (1,2) and (2,1): (1,1) is already queued. Queue becomes [(0,2), (1,1)].',
      invariant: 'Cells at distance 2 are processed after all distance-1 cells.',
      state: { grid: [[2,2,2],[2,2,2],[0,2,2]], queue: [[0,2],[1,1]], minute: 2, action: '2 more cells rot.' },
    },
    {
      id: 3,
      title: 'Minute 2 → expand',
      explanation: 'From (0,2) and (1,1): no new fresh cells remain. Queue empties.',
      invariant: 'All reachable fresh cells have been rotted.',
      state: { grid: [[2,2,2],[2,2,2],[0,2,2]], queue: [], minute: 2, action: 'No new fresh.' },
    },
    {
      id: 4,
      title: 'Done',
      explanation: 'All 6 fresh cells rotted in 2 minutes. Return 2.',
      invariant: 'minute is the maximum distance from any cell to its nearest source.',
      state: { grid: [[2,2,2],[2,2,2],[0,2,2]], queue: [], minute: 2, action: 'Return 2.', found: true },
    },
  ],

  javaCode: `public int orangesRotting(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int fresh = 0;
    int minutes = 0;

    Queue<int[]> q = new LinkedList<>();

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) {
                q.offer(new int[]{r, c});
            } else if (grid[r][c] == 1) {
                fresh++;
            }
        }
    }

    int[][] dirs = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    while (!q.isEmpty() && fresh > 0) {
        int size = q.size();
        minutes++;

        for (int i = 0; i < size; i++) {
            int[] current = q.poll();

            for (int[] d : dirs) {
                int nr = current[0] + d[0];
                int nc = current[1] + d[1];

                if (
                    nr >= 0 &&
                    nr < rows &&
                    nc >= 0 &&
                    nc < cols &&
                    grid[nr][nc] == 1
                ) {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.offer(new int[]{nr, nc});
                }
            }
        }
    }

    return fresh == 0 ? minutes : -1;
}`,

  javaExplanation: [
    { line: 'int size = q.size();', note: 'Snapshot the current layer so only this minute\'s cells are processed.' },
    { line: 'return fresh == 0 ? minutes : -1;', note: 'If fresh remains, some cells are unreachable.' },
  ],

  jsCode: `function multiSourceBfs(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [];
  let fresh = 0;
  let minutes = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);
      } else if (grid[r][c] === 1) {
        fresh++;
      }
    }
  }

  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  let head = 0;

  while (head < queue.length && fresh > 0) {
    const size = queue.length - head;
    minutes++;

    for (let i = 0; i < size; i++) {
      const [r, c] = queue[head++];

      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;

        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          grid[nr][nc] === 1
        ) {
          grid[nr][nc] = 2;
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
  }

  return fresh === 0 ? minutes : -1;
}`,

  complexity: {
    time: 'O(R × C)',
    space: 'O(R × C)',
    aux: 'O(R × C)',
    explanation: 'Each cell is processed once.',
  },

  bruteForce: {
    time: 'O(sources × R × C)',
    space: 'O(R × C)',
    note: 'Run BFS separately from each source.',
  },

  commonMistakes: [
    { title: 'Running BFS per source', detail: 'Enqueue all sources at distance 0 and run one BFS.' },
    { title: 'Not snapshotting layer size', detail: 'Processing newly added cells in the same layer gives the wrong minute count.' },
  ],

  edgeCases: [
    'No fresh cells: return 0.',
    'No sources: fresh cells are unreachable, return -1.',
    'Blocked cells: treated as obstacles.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Rotting Oranges', url: 'https://leetcode.com/problems/rotting-oranges/', important: true },
    { level: 'Medium', title: '01 Matrix', url: 'https://leetcode.com/problems/01-matrix/', important: true },
    { level: 'Medium', title: 'Walls and Gates', url: 'https://leetcode.com/problems/walls-and-gates/', important: true },
  ],

  quickRevision: [
    'Enqueue all sources.',
    'BFS +1 distance.',
    'First visit = nearest source.',
  ],
};

// ============================================================
// G3. STATE-SPACE BFS
// ============================================================
export const stateSpaceBfs = {
  id: 'state-space-bfs',
  patternId: 'graphs',
  title: 'State-Space BFS',
  subtitle: 'Shortest Path in Implicit State Graph',
  type: 'state-space-bfs',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'Graph: BFS on implicit state graphs, word ladder',
    neetcode: 'Graph: Word Ladder, Open the Lock, Minimum Genetic Mutation',
    leetcodeDiscuss: 'Type 2: shortest transformations; BFS with visited states',
    designGurus: 'Graph: state-space search with BFS',
  },

  coreConcept: {
    what: 'BFS over dynamically generated states. Each transition is an edge.',
    why: 'The state graph is unweighted and implicit. BFS finds the minimum number of transformations.',
    when: 'Word Ladder, Open the Lock, Genetic Mutation, minimum operations to reach a target state.',
    properties: [
      'O(states × transitions) time.',
      'Visited set of states.',
      'Neighbor generation on the fly.',
      'Level count equals number of transformations.',
    ],
  },

  intuition: {
    triggerWords: [
      'minimum transformations',
      'word ladder',
      'lock combinations',
      'genetic mutation',
      'minimum operations to reach target state',
    ],
    inputShape: 'Start state, target state, and a neighbor generator.',
    outputShape: 'Minimum number of transitions, or -1 if unreachable.',
    whyNaiveFails: 'The state graph may be huge or implicit. Enumerating all paths is exponential. BFS with a visited set explores each state once.',
    invariant: 'When a state is first enqueued, its step count is the minimum number of transitions from the start.',
    mentalModel: 'Each state is a node. Each legal one-step change is an edge. BFS explores states in order of number of changes.',
  },

  patternRecognition: {
    clues: [
      '"Minimum transformations".',
      '"Word ladder" / "lock combinations".',
      '"One character change at a time".',
    ],
    inputs: ['Start state', 'Target state', 'Neighbor generator'],
    constraints: ['O(states × transitions) time', 'O(states) space'],
    thirtySecondProtocol: [
      'Are states discrete and transitions unweighted? BFS.',
      'Is the state space huge? Generate neighbors on the fly instead of building the graph.',
      'Is the target unreachable? Return -1 after BFS exhausts reachable states.',
    ],
  },

  subpatternDispatch: [
    { if: 'States are fixed-size strings and neighbors are one-character changes', use: 'This subpattern.' },
    { if: 'States are integer lock combinations', use: 'Same BFS with digit operations.' },
    { if: 'Weighted transitions', use: 'Dijkstra or 0-1 BFS depending on weights.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Init',
      explanation: 'Start "hit", target "cog". visited = {hit}, queue = [hit], steps = 1.',
      invariant: 'The queue contains states at the current transformation count.',
      state: { queue: ['hit'], visited: ['hit'], steps: 1, action: 'Init.' },
    },
    {
      id: 1,
      title: 'Level 1: hit → hot',
      explanation: '"hit" → "hot" by one character change. Enqueue "hot". steps = 2.',
      invariant: 'All states at transformation count 2 are in the queue before any count-3 state.',
      state: { queue: ['hot'], visited: ['hit','hot'], steps: 2, action: 'Enqueue "hot".' },
    },
    {
      id: 2,
      title: 'Level 2: hot → dot, lot',
      explanation: '"hot" → "dot" and "lot". Enqueue both. steps = 3.',
      invariant: 'Transformation count increases by 1 per BFS layer.',
      state: { queue: ['dot','lot'], visited: ['hit','hot','dot','lot'], steps: 3, action: 'Enqueue "dot","lot".' },
    },
    {
      id: 3,
      title: 'Level 3: dot → dog, lot → log',
      explanation: '"dot" → "dog"; "lot" → "log". Enqueue both. steps = 4.',
      invariant: 'Visited prevents revisiting "hot" or "hit".',
      state: { queue: ['dog','log'], visited: ['hit','hot','dot','lot','dog','log'], steps: 4, action: 'Enqueue "dog","log".' },
    },
    {
      id: 4,
      title: 'Level 4: dog → cog',
      explanation: '"dog" → "cog" is the target. Found. Return steps + 1 = 5. Path: hit → hot → dot → dog → cog.',
      invariant: 'The first time the target is generated, the number of transformations is minimal.',
      state: { queue: [], visited: 'all', steps: 5, action: 'Target found. Return 5.', found: true },
    },
  ],

  javaCode: `public int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> dictionary = new HashSet<>(wordList);

    if (!dictionary.contains(endWord)) {
        return 0;
    }

    Queue<String> queue = new LinkedList<>();
    queue.offer(beginWord);

    Set<String> visited = new HashSet<>();
    visited.add(beginWord);

    int steps = 1;

    while (!queue.isEmpty()) {
        int size = queue.size();

        for (int i = 0; i < size; i++) {
            String word = queue.poll();

            if (word.equals(endWord)) {
                return steps;
            }

            for (int j = 0; j < word.length(); j++) {
                char[] chars = word.toCharArray();

                for (char c = 'a'; c <= 'z'; c++) {
                    chars[j] = c;
                    String next = new String(chars);

                    if (dictionary.contains(next) && visited.add(next)) {
                        queue.offer(next);
                    }
                }
            }
        }

        steps++;
    }

    return 0;
}`,

  javaExplanation: [
    { line: 'visited.add(next)', note: 'Prevents revisiting generated states.' },
    { line: 'if (word.equals(endWord)) return steps;', note: 'First reach of target is minimal.' },
  ],

  jsCode: `function stateSpaceBfs(start, target, getNeighbors) {
  if (start === target) {
    return 0;
  }

  const visited = new Set([start]);
  let queue = [start];
  let steps = 0;

  while (queue.length) {
    const next = [];

    for (const state of queue) {
      for (const neighbor of getNeighbors(state)) {
        if (neighbor === target) {
          return steps + 1;
        }

        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          next.push(neighbor);
        }
      }
    }

    queue = next;
    steps++;
  }

  return -1;
}`,

  complexity: {
    time: 'O(states × transitions)',
    space: 'O(states)',
    aux: 'O(states)',
    explanation: 'Each state is enqueued once and its neighbors generated once.',
  },

  bruteForce: {
    time: 'O(states!)',
    space: 'O(states)',
    note: 'Enumerate all state permutations.',
  },

  commonMistakes: [
    { title: 'No visited set', detail: 'Infinite loops and exponential blowup.' },
    { title: 'Not checking target before enqueue', detail: 'Target should be checked when generated, not only when dequeued.' },
  ],

  edgeCases: [
    'Start equals target: return 0.',
    'Target not in dictionary: return 0.',
    'No path exists: BFS exhausts reachable states and returns -1 or 0.',
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Word Ladder', url: 'https://leetcode.com/problems/word-ladder/', important: true },
    { level: 'Medium', title: 'Open the Lock', url: 'https://leetcode.com/problems/open-the-lock/', important: true },
    { level: 'Medium', title: 'Minimum Genetic Mutation', url: 'https://leetcode.com/problems/minimum-genetic-mutation/', important: true },
  ],

  quickRevision: [
    'Visited states.',
    'Generate neighbors.',
    'BFS levels = steps.',
  ],
};

// ============================================================
// G4. CLONE GRAPH
// ============================================================
export const cloneGraph = {
  id: 'clone-graph',
  patternId: 'graphs',
  title: 'Clone Graph',
  subtitle: 'Deep Copy via HashMap',
  type: 'clone-graph',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: clone graph with DFS/BFS and hash map',
    neetcode: 'Graph: Clone Graph',
    leetcodeDiscuss: 'Type 1: traversal with map for cycles',
    designGurus: 'Graph: deep copy with cycles',
  },

  coreConcept: {
    what: 'Deep-copy a connected undirected graph that may contain cycles.',
    why: 'A hash map from original node to clone breaks cycles. When a node is encountered again, return its existing clone instead of recursing.',
    when: 'Clone Graph, deep copy with references and cycles.',
    properties: [
      'O(V + E) time, O(V) space.',
      'Map original → clone.',
      'DFS or BFS.',
      'Check map before recursing.',
    ],
  },

  intuition: {
    triggerWords: [
      'clone graph',
      'deep copy with cycles',
      'copy nodes and references',
    ],
    inputShape: 'Graph node with a neighbors list.',
    outputShape: 'Deep copy of the graph.',
    whyNaiveFails: 'A naive recursive copy without a map loops forever on cycles and creates duplicate nodes for shared neighbors.',
    invariant: 'Every original node has exactly one clone in the map. If a node is encountered again, its clone is already in the map and is reused.',
    mentalModel: 'Create a clone when first seeing a node. For each neighbor, recursively get its clone and attach it. The map prevents recreating clones for already-seen nodes.',
  },

  patternRecognition: {
    clues: [
      '"Clone graph".',
      '"Deep copy with cycles".',
      '"Copy nodes and their neighbors".',
    ],
    inputs: ['Graph node'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Are there cycles? The map is required.',
      'Do you need BFS or DFS? Both work; BFS may avoid recursion depth.',
      'Are node values unique? Usually yes; map by node reference or value.',
    ],
  },

  subpatternDispatch: [
    { if: 'Deep recursion may overflow', use: 'BFS with a queue and map.' },
    { if: 'Graph is a tree', use: 'Simple recursion without a map.' },
    { if: 'Need topological sort, not copy', use: 'topologicalSortKahn or topologicalSortDfs.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Start dfs(1)',
      explanation: 'map = {}. Start from node 1.',
      invariant: 'No nodes are cloned yet.',
      state: { map: {}, current: 1, action: 'Start.' },
    },
    {
      id: 1,
      title: 'Clone 1',
      explanation: 'Create clone 1\'. map = {1: 1\'}. Explore neighbors 2 and 4.',
      invariant: 'Node 1 has exactly one clone in the map.',
      state: { map: { '1': "1'" }, current: 1, action: 'Clone 1.' },
    },
    {
      id: 2,
      title: 'Clone 2',
      explanation: 'dfs(2): create 2\'. map = {1: 1\', 2: 2\'}. Neighbor 1 is already cloned, so reuse 1\'. Explore 3.',
      invariant: 'The map breaks the cycle when neighbor 1 is encountered again.',
      state: { map: { '1': "1'", '2': "2'" }, current: 2, action: 'Clone 2.' },
    },
    {
      id: 3,
      title: 'Clone 3',
      explanation: 'dfs(3): create 3\'. map = {1: 1\', 2: 2\', 3: 3\'}. Neighbor 2 is already cloned, so reuse 2\'. Explore 4.',
      invariant: 'Shared neighbors reuse existing clones.',
      state: { map: { '1': "1'", '2': "2'", '3': "3'" }, current: 3, action: 'Clone 3.' },
    },
    {
      id: 4,
      title: 'Clone 4',
      explanation: 'dfs(4): create 4\'. Neighbors 1 and 3 are both already cloned, so reuse 1\' and 3\'. Return.',
      invariant: 'Every edge in the original graph has a corresponding edge between clones.',
      state: { map: { '1': "1'", '2': "2'", '3': "3'", '4': "4'" }, current: 4, action: 'Clone 4.' },
    },
    {
      id: 5,
      title: 'Wire All',
      explanation: 'Unwind: 4\'→[1\',3\']; 3\'→[2\',4\']; 2\'→[1\',3\']; 1\'→[2\',4\']. Return 1\'.',
      invariant: 'The cloned graph is structurally identical to the original.',
      state: { map: { '1': "1'", '2': "2'", '3': "3'", '4': "4'" }, current: 1, action: 'Return 1\'.', found: true },
    },
  ],

  javaCode: `public Node cloneGraph(Node node) {
    if (node == null) {
        return null;
    }

    Map<Node, Node> map = new HashMap<>();
    return dfs(node, map);
}

Node dfs(Node node, Map<Node, Node> map) {
    if (map.containsKey(node)) {
        return map.get(node);
    }

    Node clone = new Node(node.val);
    map.put(node, clone);

    for (Node neighbor : node.neighbors) {
        clone.neighbors.add(dfs(neighbor, map));
    }

    return clone;
}`,

  javaExplanation: [
    { line: 'if (map.containsKey(node)) return map.get(node);', note: 'Reuse the existing clone to break cycles.' },
    { line: 'map.put(node, clone);', note: 'Register the clone before recursing to handle cycles.' },
  ],

  jsCode: `function cloneGraph(node) {
  if (!node) {
    return null;
  }

  const map = new Map();

  const dfs = (u) => {
    if (map.has(u)) {
      return map.get(u);
    }

    const clone = { val: u.val, neighbors: [] };
    map.set(u, clone);

    for (const v of u.neighbors) {
      clone.neighbors.push(dfs(v));
    }

    return clone;
  };

  return dfs(node);
}`,

  complexity: {
    time: 'O(V + E)',
    space: 'O(V)',
    aux: 'O(V)',
    explanation: 'Each node is cloned once and each edge is traversed once.',
  },

  bruteForce: {
    time: 'O(V²)',
    space: 'O(V)',
    note: 'Copy all nodes first, then scan pairs to wire edges.',
  },

  commonMistakes: [
    { title: 'Not checking map before recursion', detail: 'Infinite recursion on cycles.' },
    { title: 'Putting node in map after recursion', detail: 'Cycles will recurse before the clone is registered. Register before recursing.' },
  ],

  edgeCases: [
    'Null graph: return null.',
    'Single node with no neighbors: return a clone with empty neighbors.',
    'Cycle: map breaks the cycle.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/', important: true },
  ],

  quickRevision: [
    'Map original → clone.',
    'DFS or BFS.',
    'Check map first.',
  ],
};

// ============================================================
// G5. BACKTRACKING ON GRAPHS
// ============================================================
export const backtrackingGraph = {
  id: 'backtracking-graph',
  patternId: 'graphs',
  title: 'Backtracking on Graphs',
  subtitle: 'All Paths, Word Search',
  type: 'backtracking-graph',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: all paths, backtracking on graphs and grids',
    neetcode: 'Graph: All Paths From Source to Target, Word Search',
    leetcodeDiscuss: 'Type 1: all paths and constrained path enumeration',
    designGurus: 'Graph: backtracking',
  },

  coreConcept: {
    what: 'Explore all paths by adding a choice, recursing, and undoing the choice on return.',
    why: 'Add/remove visited handles cycles and reuse constraints. The path list is maintained incrementally.',
    when: 'All paths, word search, constrained path enumeration.',
    properties: [
      'O(paths × path length) time in the worst case.',
      'Visited add on entry, remove on exit.',
      'Prune early when the partial path cannot lead to a solution.',
      'Path copy on save to avoid mutation.',
    ],
  },

  intuition: {
    triggerWords: [
      'all paths from source to target',
      'word search in grid',
      'enumerate all valid paths',
      'constrained path',
    ],
    inputShape: 'Graph or grid, source, target, optional constraints.',
    outputShape: 'List of all valid paths or boolean existence.',
    whyNaiveFails: 'BFS cannot enumerate all paths efficiently because the same node can be part of many paths. Backtracking maintains path state and undoes choices.',
    invariant: 'The current path is a valid simple path from the source to the current node. Visited contains exactly the nodes on the current path.',
    mentalModel: 'Walk forward, try every possible next step, and when stuck or at the target, step back and try the next option.',
  },

  patternRecognition: {
    clues: [
      '"All paths from source to target".',
      '"Word search in grid".',
      '"Enumerate all valid paths".',
    ],
    inputs: ['Graph or grid', 'Source and target'],
    constraints: ['Exponential worst-case', 'O(path length) space'],
    thirtySecondProtocol: [
      'Do you need all paths or only one? All paths → backtracking.',
      'Are cycles possible? Use a visited set that is added/removed.',
      'Can you prune? For example, word search can stop when characters mismatch.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need shortest path', use: 'BFS.' },
    { if: 'Need all paths in a DAG', use: 'This subpattern; DAG has no cycles so no visited removal is strictly needed, but it is still good practice.' },
    { if: 'Need component marking', use: 'DFS without backtracking.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Start dfs(0)',
      explanation: 'path = [0], visited = {0}. Try neighbor 1.',
      invariant: 'The path contains only the source.',
      state: { nodes: [0,1,2,3,4], path: [0], visited: [0], result: [], action: 'Start at 0.' },
    },
    {
      id: 1,
      title: 'Explore 1',
      explanation: 'path = [0,1], visited = {0,1}. Neighbor 3.',
      invariant: 'Path is a valid simple path.',
      state: { nodes: [0,1,2,3,4], path: [0,1], visited: [0,1], result: [], action: 'Visit 1.' },
    },
    {
      id: 2,
      title: 'Explore 3',
      explanation: 'path = [0,1,3], visited = {0,1,3}. Neighbor 4.',
      invariant: 'No node is repeated in the path.',
      state: { nodes: [0,1,2,3,4], path: [0,1,3], visited: [0,1,3], result: [], action: 'Visit 3.' },
    },
    {
      id: 3,
      title: 'Reach 4 — Save Path',
      explanation: 'path = [0,1,3,4]. 4 is the target. Save a copy [0,1,3,4] to result. Backtrack.',
      invariant: 'Saving a copy prevents later mutations from corrupting the result.',
      state: { nodes: [0,1,2,3,4], path: [0,1,3,4], visited: [0,1,3,4], result: [[0,1,3,4]], action: 'Save path 1.' },
    },
    {
      id: 4,
      title: 'Backtrack to 0',
      explanation: 'Remove 4, 3, and 1 from path and visited. path = [0], visited = {0}. Try neighbor 2.',
      invariant: 'Undoing restores the exact state before trying a different branch.',
      state: { nodes: [0,1,2,3,4], path: [0], visited: [0], result: [[0,1,3,4]], action: 'Backtrack to 0.' },
    },
    {
      id: 5,
      title: 'Explore 2',
      explanation: 'path = [0,2], visited = {0,2}. Neighbor 3.',
      invariant: 'A new branch starts from 0 with a clean visited set.',
      state: { nodes: [0,1,2,3,4], path: [0,2], visited: [0,2], result: [[0,1,3,4]], action: 'Visit 2.' },
    },
    {
      id: 6,
      title: 'Explore 3',
      explanation: 'path = [0,2,3], visited = {0,2,3}. Neighbor 4.',
      invariant: 'Path remains simple.',
      state: { nodes: [0,1,2,3,4], path: [0,2,3], visited: [0,2,3], result: [[0,1,3,4]], action: 'Visit 3.' },
    },
    {
      id: 7,
      title: 'Reach 4 — Save Path',
      explanation: 'path = [0,2,3,4]. 4 is the target. Save [0,2,3,4]. Backtrack all the way.',
      invariant: 'Both valid paths from 0 to 4 have been enumerated.',
      state: { nodes: [0,1,2,3,4], path: [0,2,3,4], visited: [0,2,3,4], result: [[0,1,3,4],[0,2,3,4]], action: 'Save path 2.' },
    },
    {
      id: 8,
      title: 'Done',
      explanation: 'All simple paths from 0 to 4: [[0,1,3,4], [0,2,3,4]].',
      invariant: 'Result contains every valid path exactly once.',
      state: { nodes: [0,1,2,3,4], path: [0], visited: [0], result: [[0,1,3,4],[0,2,3,4]], action: 'Done.', found: true },
    },
  ],

  javaCode: `public List<List<Integer>> allPaths(int[][] graph) {
    List<List<Integer>> result = new ArrayList<>();
    List<Integer> path = new ArrayList<>();
    path.add(0);
    dfs(0, graph, path, result);
    return result;
}

void dfs(int u, int[][] graph, List<Integer> path, List<List<Integer>> result) {
    if (u == graph.length - 1) {
        result.add(new ArrayList<>(path));
        return;
    }

    for (int v : graph[u]) {
        path.add(v);
        dfs(v, graph, path, result);
        path.remove(path.size() - 1);
    }
}`,

  javaExplanation: [
    { line: 'result.add(new ArrayList<>(path));', note: 'Copy the path before saving it; otherwise later mutations corrupt it.' },
    { line: 'path.remove(path.size() - 1);', note: 'Undo the choice when backtracking.' },
  ],

  jsCode: `function allPaths(source, target, adj) {
  const result = [];
  const path = [source];
  const visited = new Set([source]);

  const dfs = (u) => {
    if (u === target) {
      result.push([...path]);
      return;
    }

    for (const v of adj[u]) {
      if (visited.has(v)) {
        continue;
      }

      visited.add(v);
      path.push(v);
      dfs(v);
      path.pop();
      visited.delete(v);
    }
  };

  dfs(source);
  return result;
}`,

  complexity: {
    time: 'O(paths × path length)',
    space: 'O(path length)',
    aux: 'O(path length)',
    explanation: 'Depends on the number of valid paths and their lengths.',
  },

  bruteForce: {
    time: 'O(2^V)',
    space: 'O(V)',
    note: 'Enumerate all subsets or paths.',
  },

  commonMistakes: [
    { title: 'Not removing visited on backtrack', detail: 'Prevents exploring alternate paths that share nodes.' },
    { title: 'Saving the path reference instead of a copy', detail: 'Later backtracking mutates the saved path.' },
  ],

  edgeCases: [
    'Source equals target: save the path and return.',
    'No path exists: result is empty.',
    'Graph with cycles: visited removal allows different simple paths through the same node.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'All Paths From Source to Target', url: 'https://leetcode.com/problems/all-paths-from-source-to-target/', important: true },
    { level: 'Medium', title: 'Word Search', url: 'https://leetcode.com/problems/word-search/', important: true },
  ],

  quickRevision: [
    'Add choice.',
    'Recurse.',
    'Undo choice.',
    'Prune early.',
    'Copy path on save.',
  ],
};

// ============================================================
// ATTACH IMPLEMENTATIONS (ALL 18)
// ============================================================
const attachAll = [
  [bfsTraversal, { pseudocode: 'queue + visited; level order', python: 'from collections import deque', cpp: 'queue<int> q;' }],
  [dfsTraversal, { pseudocode: 'dfs(u): visited; for v: if !visited dfs(v)', python: 'def dfs(u):', cpp: 'void dfs(int u)' }],
  [gridTraversal, { pseudocode: 'dirs; dfs/BFS grid', python: 'def numIslands(grid):', cpp: 'int numIslands()' }],
  [topologicalSortKahn, { pseudocode: 'indegree; queue; decrement', python: 'def topoSort(n, edges):', cpp: 'vector<int> topoSort()' }],
  [topologicalSortDfs, { pseudocode: '3-state DFS; post-order reverse', python: 'def topoSortDFS():', cpp: 'vector<int> topoSortDFS()' }],
  [unionFind, { pseudocode: 'parent/rank; find compress; union', python: 'class UnionFind:', cpp: 'struct UnionFind' }],
  [cycleDetectionDirected, { pseudocode: '3-state DFS back edge', python: 'def hasCycle(n, adj):', cpp: 'bool hasCycle()' }],
  [cycleDetectionUndirected, { pseudocode: 'DFS skip parent', python: 'def hasCycle(n, adj):', cpp: 'bool hasCycle()' }],
  [dijkstra, { pseudocode: 'dist; min-heap; relax', python: 'import heapq', cpp: 'priority_queue' }],
  [bellmanFord, { pseudocode: 'V-1 relax; Nth check', python: 'def bellmanFord():', cpp: 'vector<int> bellmanFord()' }],
  [floydWarshall, { pseudocode: 'k i j DP matrix', python: 'def floydWarshall():', cpp: 'vector<vector<int>>' }],
  [kruskal, { pseudocode: 'sort edges; UF union', python: 'def kruskal():', cpp: 'int kruskal()' }],
  [prim, { pseudocode: 'min-heap weights; visited', python: 'import heapq', cpp: 'priority_queue' }],
  [bipartite, { pseudocode: 'color -1; BFS opposite', python: 'def isBipartite():', cpp: 'bool isBipartite()' }],
  [multiSourceBfs, { pseudocode: 'enqueue all sources; BFS', python: 'def multiSource():', cpp: 'int orangesRotting()' }],
  [stateSpaceBfs, { pseudocode: 'visited states; generate neighbors', python: 'def ladderLength():', cpp: 'int ladderLength()' }],
  [cloneGraph, { pseudocode: 'map original→clone; DFS', python: 'def cloneGraph():', cpp: 'Node* cloneGraph()' }],
  [backtrackingGraph, { pseudocode: 'path add/remove; visited', python: 'def allPaths():', cpp: 'vector<vector<int>>' }],
];

attachAll.forEach(([pattern, impl]) => attachImplementations(pattern, impl));

// ============================================================
// EXPORTS
// ============================================================
export const graphSubPatterns = [
  bfsTraversal,
  dfsTraversal,
  gridTraversal,
  topologicalSortKahn,
  topologicalSortDfs,
  unionFind,
  cycleDetectionDirected,
  cycleDetectionUndirected,
  dijkstra,
  bellmanFord,
  floydWarshall,
  kruskal,
  prim,
  bipartite,
  multiSourceBfs,
  stateSpaceBfs,
  cloneGraph,
  backtrackingGraph,
];

export const graphOverview = {
  id: 'graphs',
  title: 'Graph Patterns',
  subtitle: 'Traverse networks, resolve dependencies, and find shortest paths',
  introduction:
    'Graphs are non-linear structures of nodes connected by edges. Interview problems map to five recognition-first types: traversal and connectivity (BFS/DFS), shortest paths, dependency ordering (topological sort), dynamic connectivity (Union-Find), and 2-coloring (bipartite). This file covers all five plus the multi-source, state-space, cloning, and backtracking variations that appear across Striver, NeetCode, and LeetCode discuss guides.',
  coreConcept: {
    what: 'A collection of nodes connected by edges.',
    why: 'Model real-world networks: social media, maps, dependency graphs, grids.',
    when: 'Shortest path, connectivity, cycle detection, spanning trees, 2-coloring.',
  },
  whenToUse: [
    'The problem involves a network or relationships.',
    'You need to find the shortest or cheapest path.',
    'You need to detect cycles or resolve dependencies.',
    'You need to connect all nodes with minimum cost.',
    'You need dynamic connectivity or component counting.',
    'You need to split nodes into two conflict-free groups.',
  ],
  recognitionClues: [
    '"Shortest path"',
    '"Minimum spanning tree"',
    '"Course schedule"',
    '"Network delay"',
    '"Number of islands"',
    '"Is Graph Bipartite"',
    '"Word ladder"',
    '"Redundant connection"',
  ],
  importantProperties: [
    'Can be directed or undirected.',
    'Can be weighted or unweighted.',
    'BFS/DFS for traversal; Dijkstra/Bellman-Ford/Floyd-Warshall for shortest paths; Union-Find for connectivity; Kruskal/Prim for MST.',
    'Always check for disconnected components.',
    'BFS marks visited on enqueue; DFS marks visited before recursing.',
    'In JS, avoid Array.shift() for large queues; use a head pointer or a deque.',
  ],
  comparison: [
    { aspect: 'BFS Traversal', when: 'Unweighted shortest / levels', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'DFS Traversal', when: 'Components / paths', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Grid Traversal', when: '2D connectivity', time: 'O(R × C)', space: 'O(R × C)' },
    { aspect: "Kahn's Topo", when: 'DAG ordering / cycle', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'DFS Topo', when: 'DAG ordering', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Union-Find', when: 'Dynamic connectivity', time: 'O(α(n))', space: 'O(n)' },
    { aspect: 'Cycle (Directed)', when: 'Back edge', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Cycle (Undirected)', when: 'Parent check', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Dijkstra', when: 'Weighted shortest (non-neg)', time: 'O((V + E) log V)', space: 'O(V + E)' },
    { aspect: 'Bellman-Ford', when: 'Negative weights / neg cycle', time: 'O(V × E)', space: 'O(V)' },
    { aspect: 'Floyd-Warshall', when: 'All-pairs shortest', time: 'O(V³)', space: 'O(V²)' },
    { aspect: "Kruskal's", when: 'MST edge list', time: 'O(E log E)', space: 'O(V)' },
    { aspect: "Prim's", when: 'MST adjacency / dense', time: 'O(E log V)', space: 'O(V + E)' },
    { aspect: 'Bipartite', when: '2-coloring / odd cycle', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Multi-Source BFS', when: 'Nearest source distance', time: 'O(R × C)', space: 'O(R × C)' },
    { aspect: 'State-Space BFS', when: 'Min transformations', time: 'O(states × transitions)', space: 'O(states)' },
    { aspect: 'Clone Graph', when: 'Deep copy cycles', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Backtracking Graph', when: 'All paths / word search', time: 'Exponential', space: 'O(path length)' },
  ],
  selectionGuide: [
    {
      question: 'Need shortest path in an unweighted graph?',
      answer: 'BFS. Layer order guarantees the minimum number of edges.',
    },
    {
      question: 'Need shortest path with non-negative weights?',
      answer: 'Dijkstra with a min-heap. Skip stale entries.',
    },
    {
      question: 'Need shortest path with negative weights?',
      answer: 'Bellman-Ford. V - 1 passes; N-th pass detects a negative cycle.',
    },
    {
      question: 'Need all-pairs shortest path on a small dense graph?',
      answer: 'Floyd-Warshall. k must be the outermost loop.',
    },
    {
      question: 'Need to order tasks with dependencies?',
      answer: 'Topological sort. Kahn gives any order; min-heap gives lexicographically smallest; queue size 1 at every step means unique.',
    },
    {
      question: 'Need dynamic connectivity or component count?',
      answer: 'Union-Find with path compression and union by rank.',
    },
    {
      question: 'Need minimum spanning tree?',
      answer: 'Kruskal for edge lists; Prim for dense or implicit graphs.',
    },
    {
      question: 'Need to check 2-coloring or odd cycle?',
      answer: 'BFS/DFS coloring with a color array initialized to -1.',
    },
    {
      question: 'Need distance to nearest source from multiple sources?',
      answer: 'Multi-source BFS: enqueue all sources at distance 0.',
    },
    {
      question: 'Need minimum transformations between states?',
      answer: 'State-space BFS with a visited set and neighbor generator.',
    },
    {
      question: 'Need to deep-copy a graph with cycles?',
      answer: 'DFS or BFS with a map from original node to clone.',
    },
    {
      question: 'Need to enumerate all paths?',
      answer: 'Backtracking with path and visited add/remove.',
    },
  ],
  commonMistakes: [
    { title: 'Using Dijkstra for negative weights', detail: 'Use Bellman-Ford instead.' },
    { title: 'Missing disconnected components', detail: 'Loop over all nodes for BFS/DFS start.' },
    { title: 'Not skipping parent in undirected DFS', detail: 'Causes false cycle detection.' },
    { title: 'Wrong loop order in Floyd-Warshall', detail: 'Intermediate node k must be outermost.' },
    { title: 'Running BFS per source in multi-source', detail: 'Enqueue all sources at once.' },
    { title: 'Using Array.shift() in JS queues', detail: 'shift() is O(n) per call. Use a head pointer for BFS or an explicit stack for DFS.' },
    { title: 'Saving path by reference in backtracking', detail: 'Push [...path] or new ArrayList<>(path), not the mutable path object.' },
    { title: 'Recursion overflow on deep graphs', detail: 'Use iterative DFS/BFS or Kahn when depth may be O(V) or larger.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/', important: true },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/', important: true },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/', important: true },
    { level: 'Medium', title: 'Network Delay Time', url: 'https://leetcode.com/problems/network-delay-time/', important: true },
    { level: 'Medium', title: 'Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/', important: true },
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/', important: true },
    { level: 'Medium', title: 'Is Graph Bipartite?', url: 'https://leetcode.com/problems/is-graph-bipartite/', important: true },
    { level: 'Medium', title: 'Rotting Oranges', url: 'https://leetcode.com/problems/rotting-oranges/', important: true },
    { level: 'Medium', title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/', important: true },
    { level: 'Hard', title: 'Word Ladder', url: 'https://leetcode.com/problems/word-ladder/', important: true },
    { level: 'Hard', title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/', important: true },
    { level: 'Hard', title: 'Cheapest Flights Within K Stops', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/', important: true },
  ],
};