import { attachImplementations } from './attachImplementations';

// ============================================================
// UNION FIND (OPTIMIZED) — Path Compression & Union by Rank/Size
// ============================================================
export const unionFindOptimized = {
  id: 'union-find-optimized',
  patternId: 'union-find',
  title: 'Union Find (Optimized)',
  subtitle: 'The Disjoint Set Union data structure',
  type: 'union-find-optimized',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Disjoint Set Union: parent, size/rank, path compression, union by size',
    neetcode: 'Union-Find core template: connectivity queries, cycle detection, component counting',
    leetcodeDiscuss: 'DSU canonical template: find with path compression, union by rank/size',
    designGurus: 'Pattern 17: Union-Find (Disjoint Set)',
  },

  coreConcept: {
    what: 'A data structure that maintains a collection of disjoint sets and supports two operations: find(x) returns the representative of x\'s set, and union(a, b) merges the sets containing a and b.',
    why: 'It answers "are these two elements in the same group?" and "merge these two groups" in nearly constant amortized time. Path compression flattens the tree on every find, and union by rank or size keeps the tree shallow.',
    when: 'Dynamic connectivity, undirected cycle detection, connected components, equivalence grouping, Kruskal\'s MST, and problems where edges are added over time.',
    properties: [
      'parent[i] points to the parent of i; the root points to itself.',
      'Path compression: after find(x), every visited node points directly to the root.',
      'Union by rank: attach the shorter tree under the taller tree.',
      'Union by size: attach the smaller tree under the larger tree. Size also gives component sizes for free.',
      'Amortized complexity per operation is O(α(N)) ≈ O(1), where α is the inverse Ackermann function.',
    ],
  },

  intuition: {
    triggerWords: ['connected components', 'are two nodes connected', 'merge groups', 'dynamic connections', 'detect cycle in an undirected graph', 'redundant edge', 'network connectivity', 'equivalence classes', 'Kruskal'],
    inputShape: 'n nodes plus a list of edges or connection pairs. Edges may be given as pairs, an adjacency matrix, or a grid.',
    outputShape: 'A component count, a boolean connectivity answer, a redundant edge, a group assignment, or a minimum cost.',
    whyNaiveFails: 'Running BFS/DFS after every edge addition is O(E(V + E)). Recomputing components from scratch each time is too slow when connections are added incrementally. DSU maintains connectivity in near O(1) per query.',
    invariant: 'parent[x] is either x itself (x is a root) or another node in the same set. find(x) always returns the unique root of the set containing x. union(a, b) returns false exactly when a and b already share the same root.',
    mentalModel: 'A forest of rooted trees. Each tree is one set. The root is the set ID. Path compression shortens every path you walk; union by rank/size prevents the forest from becoming a linked list.',
  },

  patternRecognition: {
    clues: ['"Connected components".', '"Redundant connection".', '"Accounts merge".', '"Friend circles".', '"Number of provinces".', '"Equations are satisfiable".', '"Smallest string with swaps".', '"Minimum operations to connect".'],
    inputs: ['Number of nodes N', 'List of edges or connections', 'Sometimes a grid or an adjacency matrix'],
    constraints: ['O(α(N)) per operation', 'O(N) space'],
    thirtySecondProtocol: [
      'Are we maintaining connectivity or equivalence under dynamic additions? If yes, DSU is a candidate.',
      'Is the graph undirected? DSU is natural for undirected connectivity. Directed reachability is usually not DSU.',
      'Do we need component sizes, ranks, or a count? Track size or count alongside parent.',
      'Is the input 1-indexed or 0-indexed? Allocate N + 1 if 1-indexed.',
      'Are the nodes implicit, such as characters or grid cells? Map them to integer IDs first.',
    ],
  },

  sampleInputs: [
    { input: 'n=1, edges=[]', output: '1 component', shape: 'trivial single node', note: 'Find(0)=0, one root only.' },
    { input: 'n=5, edges=[]', output: '5 components', shape: 'all isolated', note: 'Every node is its own root; no unions.' },
    { input: 'n=5, edges=[[0,1],[1,2],[2,3],[3,4]]', output: '1 component', shape: 'chain', note: 'Union by rank keeps depth shallow even on a chain.' },
    { input: 'n=5, edges=[[0,1],[0,2],[0,3],[0,4]]', output: '1 component', shape: 'star', note: 'Many equal-rank unions; rank[0] grows to 1.' },
    { input: 'n=4, edges=[[0,1],[1,2],[2,3],[3,0]]', output: '1 component, cycle at edge [3,0]', shape: 'cycle', note: 'Union fails on the closing edge.' },
    { input: 'n=3, edges=[[1,1]]', output: '1 component, cycle at self-loop [1,1]', shape: 'self-loop', note: 'find(1)==find(1), union returns false.' },
    { input: 'n=5, edges=[[0,1],[2,3]]', output: '3 components', shape: 'partial connectivity', note: 'Nodes 4 is its own component.' },
    { input: 'n=6, edges=[[0,1],[2,3],[4,5]]', output: '3 components of size 2', shape: 'disjoint pairs', note: 'Each pair forms its own tree.' },
    { input: 'n=5 (1-indexed), edges=[[1,2],[2,3],[4,5]]', output: '2 components', shape: '1-indexed nodes', note: 'Allocate parent of size n+1.' },
    { input: 'n=5, edges=[[0,1],[1,2],[1,3],[2,3]]', output: '1 component, cycle at [2,3]', shape: 'cycle with branching', note: 'Multiple paths to same node.' },
  ],

  inputShapes: [
    'Empty edges → each node is its own component',
    'Single chain 0-1-2-...-n-1 → one component, tests path compression',
    'Star graph 0 connected to all → tests union-by-rank growth',
    'Cycle → one union failure; useful for cycle detection tests',
    'Self-loop → union(x, x) returns false',
    'Disconnected pairs → many small components',
    '1-indexed vs 0-indexed → array size matters',
    'Parallel edges → second union is redundant',
  ],

  subpatternDispatch: [
    { if: 'Need cycle detection in an undirected graph', use: 'redundantConnection.' },
    { if: 'Need number of connected components', use: 'numberOfProvinces.' },
    { if: 'Need minimum cost to connect all nodes', use: 'kruskalMST.' },
    { if: 'Need to merge groups of strings or emails', use: 'accountsMerge or similarStringGroups.' },
    { if: 'Need to process equality and inequality constraints', use: 'satisfiabilityEquality.' },
    { if: 'Need to rearrange characters within connected index groups', use: 'smallestStringSwaps.' },
    { if: 'Need minimum operations to make a network connected', use: 'networkConnected.' },
    { if: 'Need to handle grid connectivity with slashes or regions', use: 'regionsCutBySlashes.' },
    { if: 'Need largest island after flipping one cell', use: 'makingALargeIsland.' },
    { if: 'Need minimum threshold to make cells connected', use: 'swimInRisingWater.' },
  ],

  steps: [
    { id: 0, title: 'Initialize Parent and Rank', explanation: 'We have 5 nodes (0 to 4). Initialize parent so each node points to itself, meaning each node is its own root. Initialize rank to all 0s. WHY: initially every node is an independent set. Rank tracks the upper bound on tree height so unions keep the forest balanced.', invariant: 'parent[i] === i for every i, so find(i) returns i immediately. rank[i] === 0 means every tree has height 0.', state: { nodes: [0, 1, 2, 3, 4], parent: [0, 1, 2, 3, 4], rank: [0, 0, 0, 0, 0], edges: [[0, 1], [2, 3], [1, 2]], currentEdge: null, action: 'Init. Parent = self, Rank = 0.' } },
    { id: 1, title: 'Union Edge (0, 1)', explanation: 'Edge (0, 1). find(0) returns 0, find(1) returns 1. Different roots. Both ranks are 0. Attach 1 under 0: parent[1] = 0. Rank[0] increases to 1. WHY: the tree containing 0 now has height 1.', invariant: 'Nodes 0 and 1 now share the same root, 0. find(0) === find(1) === 0.', state: { nodes: [0, 1, 2, 3, 4], parent: [0, 0, 2, 3, 4], rank: [1, 0, 0, 0, 0], edges: [[0, 1], [2, 3], [1, 2]], currentEdge: [0, 1], action: 'Union(0,1). Parent[1]=0, Rank[0]=1.' } },
    { id: 2, title: 'Union Edge (2, 3)', explanation: 'Edge (2, 3). find(2) returns 2, find(3) returns 3. Different roots. Both ranks are 0. Attach 3 under 2: parent[3] = 2. Rank[2] increases to 1.', invariant: 'Nodes 2 and 3 share root 2.', state: { nodes: [0, 1, 2, 3, 4], parent: [0, 0, 2, 2, 4], rank: [1, 0, 1, 0, 0], edges: [[0, 1], [2, 3], [1, 2]], currentEdge: [2, 3], action: 'Union(2,3). Parent[3]=2, Rank[2]=1.' } },
    { id: 3, title: 'Union Edge (1, 2)', explanation: 'Edge (1, 2). find(1) follows 1 -> 0, so root is 0. find(2) returns 2. Different roots. Rank[0] = 1, Rank[2] = 1. Equal, so attach 2 under 0: parent[2] = 0. Rank[0] becomes 2. WHY: attaching the equal-height tree under the existing tree keeps height minimal.', invariant: 'Nodes 0, 1, 2, 3 are now in one component rooted at 0.', state: { nodes: [0, 1, 2, 3, 4], parent: [0, 0, 0, 2, 4], rank: [2, 0, 1, 0, 0], edges: [[0, 1], [2, 3], [1, 2]], currentEdge: [1, 2], action: 'Union(1,2). Parent[2]=0, Rank[0]=2.' } },
    { id: 4, title: 'Path Compression: find(3)', explanation: 'find(3) follows 3 -> 2 -> 0. The root is 0. Path compression sets parent[3] = 0 directly. WHY: next find(3) is a single step instead of two.', invariant: 'Every node visited during find now points directly to the root, flattening the tree.', state: { nodes: [0, 1, 2, 3, 4], parent: [0, 0, 0, 0, 4], rank: [2, 0, 1, 0, 0], edges: [[0, 1], [2, 3], [1, 2]], currentEdge: null, action: 'Compress 3->0. Parent[3]=0.' } },
    { id: 5, title: 'Final Components', explanation: 'All edges processed. Roots are 0 (component {0, 1, 2, 3}) and 4 (component {4}). Number of connected components is 2.', invariant: 'Counting indices i with parent[i] === i gives the number of components.', state: { nodes: [0, 1, 2, 3, 4], parent: [0, 0, 0, 0, 4], rank: [2, 0, 1, 0, 0], edges: [[0, 1], [2, 3], [1, 2]], currentEdge: null, action: '2 components found.', found: true } },
  ],

  javaCode: `public class UnionFind {
    private int[] parent;
    private int[] rank;

    public UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }

    public int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }

    public boolean union(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX == rootY) return false;
        if (rank[rootX] > rank[rootY]) parent[rootY] = rootX;
        else if (rank[rootX] < rank[rootY]) parent[rootX] = rootY;
        else { parent[rootY] = rootX; rank[rootX]++; }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'parent[x] = find(parent[x]);', note: 'Path compression: every visited node points directly to the root.' },
    { line: 'if (rootX == rootY) return false;', note: 'Same root means same set. In cycle detection, this means the edge closes a cycle.' },
    { line: 'rank[rootX]++;', note: 'Union by rank: only increase rank when two equal-rank trees are merged.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(x, y) {
    const rootX = this.find(x), rootY = this.find(y);
    if (rootX === rootY) return false;
    if (this.rank[rootX] > this.rank[rootY]) this.parent[rootY] = rootX;
    else if (this.rank[rootX] < this.rank[rootY]) this.parent[rootX] = rootY;
    else { this.parent[rootY] = rootX; this.rank[rootX]++; }
    return true;
  }
}`,

  complexity: { time: 'O(α(N)) per operation, ≈ O(1)', space: 'O(N)', aux: 'O(N)', explanation: 'With path compression and union by rank, the amortized cost per operation is bounded by the inverse Ackermann function, which is at most 4 for practical inputs.' },
  bruteForce: { time: 'O(N) per connectivity query', space: 'O(N)', note: 'Run BFS or DFS to check connectivity each time. For dynamic edge additions, this becomes too slow.' },
  commonMistakes: [
    { title: 'Forgetting path compression', detail: 'Without it, the tree can become a linked list and find degrades to O(N).' },
    { title: 'Forgetting union by rank or size', detail: 'Without balancing, a sequence of adversarial unions can create a linear chain even with path compression.' },
    { title: 'Using find(u) == find(v) incorrectly', detail: 'Always call find before comparing roots. Comparing parent[u] == parent[v] is not sufficient.' },
    { title: 'Not handling 1-indexed nodes', detail: 'LeetCode problems often label nodes 1..N. Allocate parent of size N + 1.' },
  ],
  edgeCases: ['Single node: parent[0] = 0; one component.', 'No edges: N components.', 'Self-loop: union(x, x) returns false; cycle of length 1.', 'Duplicate edges: second union returns false.', 'Disconnected components: counting roots gives the count.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Number of Connected Components in an Undirected Graph', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
    { level: 'Hard', title: 'Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/' },
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
    { level: 'Hard', title: 'Making A Large Island', url: 'https://leetcode.com/problems/making-a-large-island/' },
    { level: 'Hard', title: 'Swim in Rising Water', url: 'https://leetcode.com/problems/swim-in-rising-water/' },
  ],
  quickRevision: ['parent[i] = i initially.', 'find(x): recursively find root, then compress.', 'union(a, b): compare roots, attach lower rank/size under higher.', 'count roots for components.', 'find(a) === find(b) means same set.'],
};

// ============================================================
// REDUNDANT CONNECTION — Cycle Detection
// ============================================================
export const redundantConnection = {
  id: 'redundant-connection',
  patternId: 'union-find',
  title: 'Redundant Connection',
  subtitle: 'Cycle Detection with DSU',
  type: 'redundant-connection',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph cycle detection: DSU alternative to DFS',
    neetcode: 'Graph category: Redundant Connection',
    leetcodeDiscuss: 'DSU cycle detection: union returns false means the edge closes a cycle',
    designGurus: 'Pattern 17: Union-Find cycle detection',
  },

  coreConcept: {
    what: 'Find the edge that creates a cycle in an undirected graph.',
    why: 'Process edges one by one with DSU. The first edge whose endpoints already share the same root is exactly the edge that closes a cycle.',
    when: 'Redundant Connection, detecting cycles in dynamic undirected graphs.',
    properties: ['Initialize DSU with N nodes.', 'Iterate through edges in order.', 'If find(u) === find(v), the edge creates a cycle. Return it.', 'Otherwise union(u, v) and continue.'],
  },

  intuition: {
    triggerWords: ['redundant connection', 'detect cycle in an undirected graph', 'edge that creates a cycle', 'remove one edge to make it a tree'],
    inputShape: 'A list of undirected edges [u, v], typically 1-indexed.',
    outputShape: 'The redundant edge [u, v], or an empty array if none.',
    whyNaiveFails: 'DFS per edge is O(E(V + E)). DSU processes all edges in O(E α(N)).',
    invariant: 'Before processing each edge, the DSU represents exactly the connectivity of all previously processed edges. If find(u) === find(v), adding this edge cannot merge two different components, so it creates a cycle.',
    mentalModel: 'A tree has exactly V - 1 edges. The moment an edge connects two nodes that are already in the same tree, that edge is redundant.',
  },

  patternRecognition: {
    clues: ['"Redundant connection".', '"Detect cycle in an undirected graph".', '"Remove one edge to make it a tree".'],
    inputs: ['Number of nodes', 'List of undirected edges'],
    constraints: ['O(N α(N)) ≈ O(N) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Is the graph undirected? DSU cycle detection applies.',
      'Are edges given in a specific order? The first cycle-closing edge is the answer.',
      'Are nodes 1-indexed? Allocate N + 1.',
    ],
  },

  sampleInputs: [
    { input: 'edges=[[1,2],[2,3],[3,1]]', output: '[3,1]', shape: 'triangle cycle', note: 'Third edge closes the loop.' },
    { input: 'edges=[[1,2],[2,3],[3,4]]', output: '[]', shape: 'tree, no cycle', note: 'Every edge unions distinct components.' },
    { input: 'edges=[[1,2],[1,3],[3,2]]', output: '[3,2]', shape: 'triangle, different ordering', note: 'Cycle detected at edge [3,2].' },
    { input: 'edges=[[1,2],[1,3],[2,4],[3,5],[2,3]]', output: '[2,3]', shape: 'cycle deep in graph', note: 'Path 2-1-3 exists, edge [2,3] closes cycle.' },
    { input: 'edges=[[1,1]]', output: '[1,1]', shape: 'self-loop', note: 'union(1,1) returns false immediately.' },
    { input: 'edges=[[1,2],[1,2]]', output: '[1,2]', shape: 'parallel edges', note: 'Second edge is redundant.' },
    { input: 'edges=[[1,2],[2,3],[3,1],[1,4],[4,5],[5,1]]', output: '[3,1]', shape: 'multiple cycles', note: 'Return FIRST cycle edge, not the last.' },
    { input: 'edges=[[1,2],[2,3],[3,4],[4,2],[5,1],[2,5]]', output: '[4,2]', shape: 'cycle with tail', note: 'Nodes 5 connect after the cycle.' },
  ],

  inputShapes: [
    'Pure cycle (n edges, n nodes) → last edge is redundant',
    'Tree (n-1 edges) → no redundant edge, return empty',
    'Multiple cycles → first failing union in input order',
    'Parallel edges → second is redundant',
    'Self-loop → immediately redundant',
    'Cycle with branches → first closing edge still wins',
    'Deep cycle (long path closes) → union fails at closing edge',
    '1-indexed nodes → size n+1',
  ],

  subpatternDispatch: [
    { if: 'Need only to know whether a cycle exists', use: 'Union and count; if any union fails, a cycle exists.' },
    { if: 'Need the exact edge that closes the cycle', use: 'This subpattern.' },
    { if: 'The graph is directed', use: 'Directed cycle detection: Kahn or DFS 3-color, not DSU.' },
  ],

  steps: [
    { id: 0, title: 'Initialize Parent Array', explanation: 'Edges: [[1, 2], [1, 3], [2, 3]]. Nodes are 1-indexed, so use an array of size 4. parent = [0, 1, 2, 3]. Each node starts as its own root.', invariant: 'Every node is an independent component.', state: { parent: [0, 1, 2, 3], edges: [[1, 2], [1, 3], [2, 3]], currentEdge: null, action: 'Parent initialized: [0,1,2,3].' } },
    { id: 1, title: 'Process Edge (1, 2)', explanation: 'find(1) = 1, find(2) = 2. Different roots. Union them: parent[2] = 1. No cycle yet.', invariant: 'Nodes 1 and 2 are now in the same component.', state: { parent: [0, 1, 1, 3], edges: [[1, 2], [1, 3], [2, 3]], currentEdge: [1, 2], action: 'Union(1,2). Parent[2]=1.' } },
    { id: 2, title: 'Process Edge (1, 3)', explanation: 'find(1) = 1, find(3) = 3. Different roots. Union them: parent[3] = 1. No cycle yet.', invariant: 'Nodes 1, 2, 3 are now in one component rooted at 1.', state: { parent: [0, 1, 1, 1], edges: [[1, 2], [1, 3], [2, 3]], currentEdge: [1, 3], action: 'Union(1,3). Parent[3]=1.' } },
    { id: 3, title: 'Process Edge (2, 3) — Cycle', explanation: 'find(2) follows 2 -> 1, root is 1. find(3) follows 3 -> 1, root is 1. Both roots are 1. Since they already share the same root, adding edge (2, 3) creates a cycle. Return [2, 3].', invariant: 'find(u) === find(v) is the exact condition for an edge to close a cycle in an undirected graph.', state: { parent: [0, 1, 1, 1], edges: [[1, 2], [1, 3], [2, 3]], currentEdge: [2, 3], action: 'find(2)=1, find(3)=1. Cycle detected!', found: true } },
  ],

  javaCode: `public class RedundantConnection {
    public int[] findRedundantConnection(int[][] edges) {
        int n = edges.length;
        UnionFind uf = new UnionFind(n + 1);
        for (int[] edge : edges) {
            if (!uf.union(edge[0], edge[1])) return edge;
        }
        return new int[0];
    }
}`,

  javaExplanation: [
    { line: 'int n = edges.length;', note: 'For a valid tree, edges = N - 1. Here there are N edges, so N nodes.' },
    { line: 'if (!uf.union(edge[0], edge[1]))', note: 'Union returns false when the endpoints already share a root.' },
    { line: 'return edge;', note: 'This is the redundant edge that closes the cycle.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
  }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function findRedundantConnection(edges) {
  const uf = new UnionFind(edges.length + 1);
  for (const [u, v] of edges) if (!uf.union(u, v)) return [u, v];
  return [];
}`,

  complexity: { time: 'O(N α(N)) ≈ O(N)', space: 'O(N)', aux: 'O(N)', explanation: 'Each edge is processed once with near-constant DSU operations.' },
  bruteForce: { time: 'O(N²)', space: 'O(N)', note: 'For each edge, run DFS from one endpoint to check whether the other endpoint is reachable before adding the edge.' },
  commonMistakes: [
    { title: '1-based vs 0-based indexing', detail: 'LeetCode inputs are often 1-indexed. Use parent of size N + 1.' },
    { title: 'Returning immediately without processing order', detail: 'The problem asks for the edge that appears last in the input among those that create a cycle. Processing in order and returning the first failed union is correct.' },
  ],
  edgeCases: ['Parallel edges: the second parallel edge is redundant.', 'Self-loop: union(x, x) returns false; the self-loop is redundant.', 'Multiple cycles: the first edge that fails union in input order is the answer.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
    { level: 'Hard', title: 'Redundant Connection II', url: 'https://leetcode.com/problems/redundant-connection-ii/' },
  ],
  quickRevision: ['DSU with N + 1 nodes.', 'Process edges in order.', 'If union fails, return edge.', 'Otherwise union and continue.'],
};

// ============================================================
// NUMBER OF PROVINCES — Connected Components
// ============================================================
export const numberOfProvinces = {
  id: 'number-of-provinces',
  patternId: 'union-find',
  title: 'Number of Provinces',
  subtitle: 'Connected Components',
  type: 'number-of-provinces',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph connected components: DSU or DFS',
    neetcode: 'Graph category: Number of Provinces / Friend Circles',
    leetcodeDiscuss: 'DSU component counting: start with N components, decrement on successful union',
    designGurus: 'Pattern 17: Union-Find connected components',
  },

  coreConcept: {
    what: 'Find the total number of connected components in an undirected graph given as an adjacency matrix.',
    why: 'Start with N components. Every successful union of two different components reduces the component count by 1. The final count is the number of provinces.',
    when: 'Friend circles, connected cities, disjoint sets, connected components in an adjacency matrix.',
    properties: ['Initialize component count to N.', 'For every edge (i, j), if union(i, j) succeeds, decrement count.', 'Return the final count.', 'The adjacency matrix is symmetric; only scan j > i to avoid duplicate work.'],
  },

  intuition: {
    triggerWords: ['number of provinces', 'friend circles', 'connected components', 'adjacency matrix', 'groups of connected cities'],
    inputShape: 'An N × N adjacency matrix where isConnected[i][j] === 1 means i and j are connected.',
    outputShape: 'The number of connected components.',
    whyNaiveFails: 'DFS works in O(N²), but DSU also runs in O(N² α(N)) and directly maintains component counts without repeated traversals.',
    invariant: 'components is always N minus the number of successful unions so far. Each successful union merges exactly two previously distinct components.',
    mentalModel: 'Every successful union removes one boundary between two groups. Start with N boundaries and subtract one per merge.',
  },

  patternRecognition: {
    clues: ['"Number of provinces".', '"Friend circles".', '"Number of connected components".', '"Adjacency matrix of connections".'],
    inputs: ['Adjacency matrix'],
    constraints: ['O(N² α(N)) ≈ O(N²) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Is the input an adjacency matrix? Scan only j > i.',
      'Do you need only the count, or also component membership?',
      'Could DFS be simpler? For static graphs, DFS is fine. DSU is better when edges arrive dynamically.',
    ],
  },

  sampleInputs: [
    { input: 'isConnected=[[1]]', output: '1', shape: 'single node', note: 'Diagonal 1 means self-connected, 1 component.' },
    { input: 'isConnected=[[1,1],[1,1]]', output: '1', shape: 'fully connected pair', note: 'Union(0,1) succeeds, count 2→1.' },
    { input: 'isConnected=[[1,0],[0,1]]', output: '2', shape: 'no connections', note: 'Diagonal only, no off-diagonal 1s.' },
    { input: 'isConnected=[[1,1,0,0],[1,1,0,0],[0,0,1,1],[0,0,1,1]]', output: '2', shape: 'two disjoint pairs', note: 'Two successful unions, count 4→2.' },
    { input: 'isConnected=[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]]', output: '5', shape: 'all isolated', note: 'No off-diagonal 1s, 5 components.' },
    { input: 'isConnected=[[1,1,1],[1,1,1],[1,1,1]]', output: '1', shape: 'complete graph', note: '3 nodes fully connected, 1 component.' },
    { input: 'isConnected=[[1,1,0],[1,1,1],[0,1,1]]', output: '1', shape: 'chain 0-1-2', note: 'Transitive connection via node 1.' },
    { input: 'isConnected=[[1,0,1],[0,1,0],[1,0,1]]', output: '2', shape: 'pair + isolated', note: 'Nodes 0,2 form one component; node 1 alone.' },
  ],

  inputShapes: [
    'Diagonal-only matrix (identity) → N components',
    'All-ones matrix → 1 component',
    'Pairs (2x2 blocks) → N/2 components',
    'Chain (0-1-2-...-n-1) → 1 component',
    'Isolated middle node → count includes it',
    'Star graph (0 connected to all) → 1 component',
    'Clique of size k → 1 component for that clique',
    'Symmetric matrix → only upper triangle matters',
  ],

  subpatternDispatch: [
    { if: 'Static graph and only component count', use: 'DFS or BFS also works; DSU is equally valid.' },
    { if: 'Edges are added over time', use: 'DSU is required.' },
    { if: 'Need component sizes too', use: 'Union by size and track size at roots.' },
  ],

  steps: [
    { id: 0, title: 'Initialize Components', explanation: 'Adjacency matrix [[1,1,0,0], [1,1,0,0], [0,0,1,1], [0,0,1,1]]. Four nodes. Initially all four are separate provinces. parent = [0, 1, 2, 3], components = 4.', invariant: 'Each node is its own component; components === N.', state: { parent: [0, 1, 2, 3], components: 4, action: 'Init. Components = 4.' } },
    { id: 1, title: 'Check Edge (0, 1)', explanation: 'matrix[0][1] === 1. union(0, 1) succeeds. components becomes 3.', invariant: 'Nodes 0 and 1 are now one component; total components decreased by 1.', state: { parent: [0, 0, 2, 3], components: 3, action: 'Union(0,1). Components = 3.' } },
    { id: 2, title: 'Check Edge (2, 3)', explanation: 'Scan row 2, column 3: matrix[2][3] === 1. union(2, 3) succeeds. components becomes 2.', invariant: 'Nodes 2 and 3 form another component. Total components is now 2.', state: { parent: [0, 0, 2, 2], components: 2, action: 'Union(2,3). Components = 2.' } },
    { id: 3, title: 'Final Count', explanation: 'All relevant entries checked. The final number of provinces is 2.', invariant: 'components is the exact number of distinct roots.', state: { parent: [0, 0, 2, 2], components: 2, action: 'Done. Result = 2.', found: true } },
  ],

  javaCode: `public class NumberOfProvinces {
    public int findCircleNum(int[][] isConnected) {
        int n = isConnected.length;
        UnionFind uf = new UnionFind(n);
        int components = n;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (isConnected[i][j] == 1 && uf.union(i, j)) components--;
            }
        }
        return components;
    }
}`,

  javaExplanation: [
    { line: 'int components = n;', note: 'Start with N isolated nodes.' },
    { line: 'if (isConnected[i][j] == 1 && uf.union(i, j))', note: 'Only decrement when the edge connects two different components.' },
    { line: 'components--;', note: 'Each successful union reduces the component count by exactly 1.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function findCircleNum(isConnected) {
  const n = isConnected.length;
  const uf = new UnionFind(n);
  let components = n;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (isConnected[i][j] === 1 && uf.union(i, j)) components--;
    }
  }
  return components;
}`,

  complexity: { time: 'O(N² α(N)) ≈ O(N²)', space: 'O(N)', aux: 'O(N)', explanation: 'Scanning the matrix is O(N²). DSU operations are near O(1).' },
  bruteForce: { time: 'O(N²)', space: 'O(N)', note: 'DFS/BFS on the matrix, counting the number of times a new traversal starts.' },
  commonMistakes: [
    { title: 'Checking j from 0', detail: 'The matrix is symmetric. Scanning j > i avoids duplicate unions and halves the work.' },
    { title: 'Decrementing on every edge', detail: 'Only decrement when union returns true. Edges inside an existing component should not change the count.' },
  ],
  edgeCases: ['No connections: answer is N.', 'Fully connected: answer is 1.', 'Isolated node: contributes 1 component.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/' },
    { level: 'Medium', title: 'Number of Connected Components in an Undirected Graph', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
    { level: 'Easy', title: 'Find if Path Exists in Graph', url: 'https://leetcode.com/problems/find-if-path-exists-in-graph/' },
  ],
  quickRevision: ['Components = N.', 'Scan upper triangle of matrix.', 'Union when matrix entry is 1.', 'Decrement on successful union.'],
};

// ============================================================
// KRUSKAL'S MST — Minimum Spanning Tree with DSU
// ============================================================
export const kruskalMST = {
  id: 'kruskal-mst',
  patternId: 'union-find',
  title: "Kruskal's MST",
  subtitle: 'Greedy + Union Find',
  type: 'kruskal-mst',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph: Minimum Spanning Tree — Kruskal\'s algorithm with DSU',
    neetcode: 'Advanced Graph: Minimum Spanning Tree',
    leetcodeDiscuss: 'Kruskal: sort edges by weight, union if different roots, stop after V - 1 edges',
    designGurus: 'Pattern 17: Union-Find for MST',
  },

  coreConcept: {
    what: 'Find the minimum-weight spanning tree of a connected weighted undirected graph by sorting edges by weight and greedily taking edges that do not form a cycle.',
    why: 'DSU answers the only question Kruskal needs: do these two endpoints already belong to the same tree? If not, include the edge and merge the trees. After V - 1 successful unions, the MST is complete.',
    when: 'Minimum cost to connect all nodes, network construction cost, clustering.',
    properties: ['Sort all edges by weight ascending.', 'Iterate edges and union endpoints if they are in different components.', 'Accumulate weight and count edges. Stop at V - 1 edges.', 'If fewer than V - 1 edges are chosen, the graph is disconnected.'],
  },

  intuition: {
    triggerWords: ['minimum spanning tree', 'minimum cost to connect all nodes', 'Kruskal', 'connect all cities with minimum cost', 'network cost'],
    inputShape: 'n nodes and weighted undirected edges [u, v, weight].',
    outputShape: 'Minimum total weight, or -1 if the graph is disconnected.',
    whyNaiveFails: 'Trying all spanning trees is exponential. Kruskal\'s greedy exchange argument guarantees the MST, and DSU makes cycle checks near O(1).',
    invariant: 'The chosen edges always form a forest, and every chosen edge is the minimum-weight edge crossing some cut. At termination, the forest has exactly one tree spanning all nodes.',
    mentalModel: 'Sort edges from cheapest to most expensive. Keep an edge unless it creates a cycle. This is exactly the greedy exchange property.',
  },

  patternRecognition: {
    clues: ['"Minimum spanning tree".', '"Minimum cost to connect all points".', '"Connect all cities with minimum cost".', '"Kruskal\'s algorithm".'],
    inputs: ['Number of nodes', 'Weighted undirected edges'],
    constraints: ['O(E log E) time for sorting', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Is the graph connected? If not, return -1 or 0 depending on the problem.',
      'Are weights non-negative? Kruskal works with negative weights too.',
      'Do you need the MST edges or only the total cost?',
      'Is the graph dense enough that Prim\'s algorithm might be better?',
    ],
  },

  sampleInputs: [
    { input: 'n=1, edges=[]', output: '0', shape: 'single node', note: 'No edges needed.' },
    { input: 'n=2, edges=[[0,1,5]]', output: '5', shape: 'single edge', note: 'Only one possible MST.' },
    { input: 'n=3, edges=[[0,1,1],[1,2,2],[0,2,3]]', output: '3', shape: 'triangle', note: 'Pick edges 1 and 2, skip 3.' },
    { input: 'n=4, edges=[[0,1,1],[1,2,2],[2,3,3],[0,3,4]]', output: '6', shape: 'cycle in edge list', note: 'Skip edge [0,3,4].' },
    { input: 'n=4, edges=[[0,1,1],[1,2,1]]', output: '-1', shape: 'disconnected graph', note: 'Only 2 edges, need 3 for MST.' },
    { input: 'n=5, edges=[[0,1,10],[0,2,20],[1,2,30],[3,4,5]]', output: '-1', shape: 'two components', note: 'No edge connects {0,1,2} to {3,4}.' },
    { input: 'n=4, edges=[[0,1,1],[0,1,2],[1,2,3]]', output: '4', shape: 'parallel edges', note: 'Cheaper parallel edge [0,1,1] chosen; [0,1,2] skipped.' },
    { input: 'n=4, edges=[[0,1,-5],[1,2,-2],[2,3,-3]]', output: '-10', shape: 'negative weights', note: 'Kruskal works with negative weights.' },
  ],

  inputShapes: [
    'Single node → cost 0',
    'Disconnected → return -1',
    'Complete graph → pick n-1 cheapest edges',
    'Chain of edges → all n-1 edges used',
    'Star with equal weights → any n-1 edges',
    'Parallel edges with different weights → only cheapest matters',
    'Negative weights → still works, no sorting break',
    'Cycle edges after MST complete → skipped',
  ],

  subpatternDispatch: [
    { if: 'Need only minimum cost to connect all nodes', use: 'This subpattern: Kruskal + DSU.' },
    { if: 'Graph is dense and adjacency matrix is given', use: 'Prim\'s algorithm with a heap may be simpler.' },
    { if: 'Need to detect whether the graph is connected', use: 'Count successful unions; if < n - 1, disconnected.' },
  ],

  steps: [
    { id: 0, title: 'Sort Edges by Weight', explanation: 'Edges: (0,1,4), (0,2,3), (1,2,1), (1,3,2), (2,3,5). Sorted: (1,2,1), (1,3,2), (0,2,3), (0,1,4), (2,3,5). DSU initialized with 4 nodes. totalWeight = 0, edgesUsed = 0.', invariant: 'Edges are processed in non-decreasing weight order. DSU starts with every node isolated.', state: { edges: [[1, 2, 1], [1, 3, 2], [0, 2, 3], [0, 1, 4], [2, 3, 5]], parent: [0, 1, 2, 3], totalWeight: 0, edgesUsed: 0, action: 'Sorted edges. Ready.' } },
    { id: 1, title: 'Take Edge (1, 2) weight 1', explanation: 'find(1) = 1, find(2) = 2. Different. Union: parent[2] = 1. totalWeight = 1, edgesUsed = 1.', invariant: 'Edge (1, 2) is the cheapest edge globally, so it is safe.', state: { edges: [[1, 2, 1], [1, 3, 2], [0, 2, 3], [0, 1, 4], [2, 3, 5]], parent: [0, 1, 1, 3], totalWeight: 1, edgesUsed: 1, action: 'Take (1,2) weight 1.' } },
    { id: 2, title: 'Take Edge (1, 3) weight 2', explanation: 'find(1) = 1, find(3) = 3. Different. Union: parent[3] = 1. totalWeight = 3, edgesUsed = 2.', invariant: 'The chosen edges form a forest without cycles.', state: { edges: [[1, 2, 1], [1, 3, 2], [0, 2, 3], [0, 1, 4], [2, 3, 5]], parent: [0, 1, 1, 1], totalWeight: 3, edgesUsed: 2, action: 'Take (1,3) weight 2.' } },
    { id: 3, title: 'Take Edge (0, 2) weight 3', explanation: 'find(0) = 0, find(2) follows 2 -> 1, root is 1. Different. Union: parent[0] = 1. totalWeight = 6, edgesUsed = 3.', invariant: 'edgesUsed === n - 1 === 3. The MST is complete.', state: { edges: [[1, 2, 1], [1, 3, 2], [0, 2, 3], [0, 1, 4], [2, 3, 5]], parent: [1, 1, 1, 1], totalWeight: 6, edgesUsed: 3, action: 'Take (0,2) weight 3. MST complete.', found: true } },
    { id: 4, title: 'Skip Remaining Edges', explanation: 'Edge (0, 1): find(0) = 1, find(1) = 1. Same root, so adding it would create a cycle. Skip. Edge (2, 3): same root. Skip. The total minimum weight is 6.', invariant: 'Once edgesUsed === n - 1, every further edge would close a cycle.', state: { edges: [[1, 2, 1], [1, 3, 2], [0, 2, 3], [0, 1, 4], [2, 3, 5]], parent: [1, 1, 1, 1], totalWeight: 6, edgesUsed: 3, action: 'Result: 6', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public int minimumCost(int n, int[][] edges) {
        Arrays.sort(edges, Comparator.comparingInt(edge -> edge[2]));
        UnionFind uf = new UnionFind(n);
        int totalWeight = 0, edgesUsed = 0;
        for (int[] edge : edges) {
            if (uf.union(edge[0], edge[1])) {
                totalWeight += edge[2];
                edgesUsed++;
                if (edgesUsed == n - 1) break;
            }
        }
        return edgesUsed == n - 1 ? totalWeight : -1;
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(edges, Comparator.comparingInt(edge -> edge[2]));', note: 'Kruskal requires processing edges from cheapest to most expensive.' },
    { line: 'if (uf.union(u, v))', note: 'Only take an edge if it connects two different components.' },
    { line: 'if (edgesUsed == n - 1) break;', note: 'A spanning tree has exactly n - 1 edges.' },
    { line: 'return edgesUsed == n - 1 ? totalWeight : -1;', note: 'If fewer than n - 1 edges were used, the graph is disconnected.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function minimumCost(n, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  let totalWeight = 0, edgesUsed = 0;
  for (const [u, v, w] of edges) {
    if (uf.union(u, v)) {
      totalWeight += w;
      edgesUsed++;
      if (edgesUsed === n - 1) break;
    }
  }
  return edgesUsed === n - 1 ? totalWeight : -1;
}`,

  complexity: { time: 'O(E log E)', space: 'O(V + E)', aux: 'O(V)', explanation: 'Sorting dominates. DSU operations are near O(1) amortized.' },
  bruteForce: { time: 'O(2^E)', space: 'O(V + E)', note: 'Enumerate all edge subsets of size V - 1 and pick the minimum-weight acyclic one.' },
  commonMistakes: [
    { title: 'Not sorting edges', detail: 'Kruskal\'s greedy correctness depends on processing edges in non-decreasing weight order.' },
    { title: 'Forgetting to check connectivity', detail: 'If edgesUsed < n - 1, the graph is disconnected. Return -1 or handle as required.' },
    { title: 'Using 1-indexed nodes with 0-indexed DSU', detail: 'Match the DSU size to the node labeling. If nodes are 1..n, allocate n + 1.' },
  ],
  edgeCases: ['n = 1: MST weight is 0; no edges needed.', 'Disconnected graph: return -1.', 'Duplicate edges with different weights: sorting handles them; the cheaper one is considered first.', 'Negative weights: Kruskal still works because the greedy exchange property does not require non-negative weights.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
    { level: 'Hard', title: 'Optimize Water Distribution in a Village', url: 'https://leetcode.com/problems/optimize-water-distribution-in-a-village/' },
    { level: 'Hard', title: 'Checking Existence of Edge Length Limited Paths', url: 'https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/' },
  ],
  quickRevision: ['Sort edges by weight.', 'Union endpoints if different roots.', 'Accumulate weight and count edges.', 'Stop at n - 1 edges.', 'If fewer, graph is disconnected.'],
};

// ============================================================
// ACCOUNTS MERGE — String Mapping + DSU
// ============================================================
export const accountsMerge = {
  id: 'accounts-merge',
  patternId: 'union-find',
  title: 'Accounts Merge',
  subtitle: 'String Mapping + DSU',
  type: 'accounts-merge',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'DSU: Accounts Merge with email-to-account mapping and union by size',
    neetcode: 'Graph category: Accounts Merge',
    leetcodeDiscuss: 'DSU + hash map: map emails to account indices, union accounts sharing emails',
    designGurus: 'Pattern 17: Union-Find equivalence grouping',
  },

  coreConcept: {
    what: 'Merge accounts that share at least one email. Each account is a node; shared emails create edges between accounts.',
    why: 'DSU treats each account as a node. For every email, if it was seen in another account, union the two accounts. After all unions, group emails by root and sort each group.',
    when: 'Accounts Merge, grouping records by shared keys, equivalence classes in string data.',
    properties: ['Map each email to the first account index that contains it.', 'If an email is seen again, union the current account with the mapped account.', 'After all unions, group emails by root and sort each group.', 'Prepend the account name from the root\'s original account.'],
  },

  intuition: {
    triggerWords: ['accounts merge', 'emails shared across accounts', 'group records by shared key', 'merge accounts with same email'],
    inputShape: 'A list of accounts where each account is [name, email1, email2, ...].',
    outputShape: 'Merged accounts, each with one name and sorted unique emails.',
    whyNaiveFails: 'Repeated pairwise comparison and merging is O(N²). DSU unions accounts in O(total emails α(N)) and groups once.',
    invariant: 'After processing all emails, two accounts are in the same DSU component if and only if they are connected through a chain of shared emails.',
    mentalModel: 'Build an implicit graph where nodes are accounts and edges are shared emails. DSU computes its connected components.',
  },

  patternRecognition: {
    clues: ['"Accounts merge".', '"Accounts share emails".', '"Merge accounts with common emails".', '"Group by shared key".'],
    inputs: ['List of accounts'],
    constraints: ['O(total emails α(N) + sorting) time', 'O(total emails) space'],
    thirtySecondProtocol: [
      'Are the nodes accounts and the edges shared emails? If yes, DSU is natural.',
      'Are the shared keys strings? Map them to account indices with a hash map.',
      'Do you need the names preserved? Use the root account\'s name.',
      'Should emails be sorted? Usually yes; sort each component.',
    ],
  },

  sampleInputs: [
    { input: 'accounts=[["John","a@a","b@b"]]', output: '[["John","a@a","b@b"]]', shape: 'single account', note: 'No merging needed.' },
    { input: 'accounts=[["John","a@a"],["John","b@b"]]', output: '2 separate accounts', shape: 'same name, no shared emails', note: 'Do NOT merge when no email overlap.' },
    { input: 'accounts=[["John","a@a","b@b"],["John","c@c"],["John","b@b","c@c"]]', output: '[["John","a@a","b@b","c@c"]]', shape: 'transitive sharing', note: 'Chained email sharing merges all three.' },
    { input: 'accounts=[["Alice","a@a"],["Bob","b@b"],["Alice","c@c"]]', output: '3 separate accounts', shape: 'same name, unrelated', note: 'No shared emails → no merge.' },
    { input: 'accounts=[["Mary","x@x"],["Mary","x@x"],["Mary","x@x"]]', output: '1 merged account', shape: 'exact duplicate emails', note: 'All union to same root.' },
    { input: 'accounts=[["John","j@j","a@a"],["Jane","a@a","b@b"],["Jim","b@b","j@j"]]', output: '1 merged account named "John"', shape: 'triangle of shared emails', note: 'Name comes from root, John (index 0).' },
    { input: 'accounts=[["A","a@a"],["B"],["C","a@a"]]', output: '[["A","a@a"],["B"],["C","a@a"]]→ actually merged to [["A","a@a"],["B"]]', shape: 'account with only name', note: 'Account B has no emails, stays separate.' },
  ],

  inputShapes: [
    'Single account → return unchanged',
    'Same name, different emails → stay separate',
    'Same email, different names → merge (name from root)',
    'Chain of shared emails → transitive merge',
    'Exact duplicate accounts → collapse to one',
    'Account with only name, no emails → isolated component',
    'All accounts share one email → one merged account',
    'Large graph of overlaps → union-find handles in O(T α(N))',
  ],

  subpatternDispatch: [
    { if: 'Need to group by shared strings', use: 'This subpattern: email-to-index map + DSU.' },
    { if: 'Need to group by shared characters or single characters', use: 'similarStringGroups or satisfiabilityEquality.' },
    { if: 'Need to rearrange characters within groups', use: 'smallestStringSwaps.' },
  ],

  steps: [
    { id: 0, title: 'Initialize DSU and Email Map', explanation: 'Accounts: [["John","a@a","b@b"], ["John","c@c"], ["John","b@b","c@c"]]. DSU has 3 nodes. emailToAccount map is empty. Process account 0: emails a@a and b@b mapped to 0.', invariant: 'Every email maps to exactly one account index. parent[i] = i initially.', state: { parent: [0, 1, 2], emailToAccount: { 'a@a': 0, 'b@b': 0 }, currentAccount: 0, action: 'Account 0 emails mapped.' } },
    { id: 1, title: 'Process Account 1', explanation: 'Account 1 has email c@c. Not seen before. Map c@c to 1. No union.', invariant: 'c@c is a new key, so it maps to account 1 with no merge.', state: { parent: [0, 1, 2], emailToAccount: { 'a@a': 0, 'b@b': 0, 'c@c': 1 }, currentAccount: 1, action: 'c@c mapped to 1.' } },
    { id: 2, title: 'Process Account 2', explanation: 'Account 2 has b@b and c@c. b@b is already mapped to account 0. Union accounts 2 and 0: parent[2] = 0. c@c is already mapped to account 1. Union accounts 2 and 1: parent[1] = 0. All three accounts are now one component.', invariant: 'Sharing any email forces the two accounts into the same DSU component.', state: { parent: [0, 0, 0], emailToAccount: { 'a@a': 0, 'b@b': 0, 'c@c': 1 }, currentAccount: 2, action: 'Union 2 with 0 and 1.' } },
    { id: 3, title: 'Group Emails by Root', explanation: 'Group emails by find(account): a@a -> root 0, b@b -> root 0, c@c -> root 0. All emails belong to component 0. Sort the emails: ["a@a", "b@b", "c@c"]. Prepend the name "John".', invariant: 'Each root\'s email group is the exact set of emails in that component.', state: { parent: [0, 0, 0], emailToAccount: { 'a@a': 0, 'b@b': 0, 'c@c': 1 }, groups: { 0: ['a@a', 'b@b', 'c@c'] }, action: 'All emails grouped under root 0.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<List<String>> accountsMerge(List<List<String>> accounts) {
        int n = accounts.size();
        UnionFind uf = new UnionFind(n);
        Map<String, Integer> emailToAccount = new HashMap<>();

        for (int i = 0; i < n; i++) {
            List<String> account = accounts.get(i);
            for (int j = 1; j < account.size(); j++) {
                String email = account.get(j);
                if (!emailToAccount.containsKey(email)) emailToAccount.put(email, i);
                else uf.union(i, emailToAccount.get(email));
            }
        }

        Map<Integer, List<String>> groups = new HashMap<>();
        for (Map.Entry<String, Integer> entry : emailToAccount.entrySet()) {
            int root = uf.find(entry.getValue());
            groups.computeIfAbsent(root, k -> new ArrayList<>()).add(entry.getKey());
        }

        List<List<String>> result = new ArrayList<>();
        for (Map.Entry<Integer, List<String>> entry : groups.entrySet()) {
            List<String> emails = entry.getValue();
            Collections.sort(emails);
            List<String> merged = new ArrayList<>();
            merged.add(accounts.get(entry.getKey()).get(0));
            merged.addAll(emails);
            result.add(merged);
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'Map<String, Integer> emailToAccount = new HashMap<>();', note: 'Maps each email to the first account index that contains it.' },
    { line: 'uf.union(i, emailToAccount.get(email));', note: 'If the email was seen before, the current account and the previous account belong to the same component.' },
    { line: 'int root = uf.find(accountIndex);', note: 'Group emails by their final component root.' },
    { line: 'Collections.sort(emails);', note: 'The problem requires emails in sorted order.' },
    { line: 'merged.add(accounts.get(root).get(0));', note: 'Use the original account name of the component root.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function accountsMerge(accounts) {
  const n = accounts.length;
  const uf = new UnionFind(n);
  const emailToAccount = new Map();

  for (let i = 0; i < n; i++) {
    for (let j = 1; j < accounts[i].length; j++) {
      const email = accounts[i][j];
      if (!emailToAccount.has(email)) emailToAccount.set(email, i);
      else uf.union(i, emailToAccount.get(email));
    }
  }

  const groups = new Map();
  for (const [email, accountIndex] of emailToAccount) {
    const root = uf.find(accountIndex);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(email);
  }

  const result = [];
  for (const [root, emails] of groups) {
    emails.sort();
    result.push([accounts[root][0], ...emails]);
  }
  return result;
}`,

  complexity: { time: 'O(T α(N) + T log T)', space: 'O(T)', aux: 'O(T)', explanation: 'T is total number of emails. Union operations are near O(1). Sorting emails inside components adds T log T.' },
  bruteForce: { time: 'O(N² * T)', space: 'O(T)', note: 'Repeatedly compare account pairs, merge when they share an email, and repeat until no merges occur.' },
  commonMistakes: [
    { title: 'Forgetting to union on duplicate emails', detail: 'Every repeated email must trigger a union between the current account and the mapped account.' },
    { title: 'Using the first email as the only key', detail: 'Any email in the account can create a connection. Iterate over all emails.' },
    { title: 'Not sorting each merged group', detail: 'The output requires each account\'s emails in lexicographical order.' },
    { title: 'Losing the account name', detail: 'Retrieve the name from the root account, not the current account.' },
  ],
  edgeCases: ['Accounts with only a name and no emails: they remain their own component with no emails.', 'Multiple accounts with the same name but different emails: they should not be merged unless they share an email.', 'Same email repeated within one account: the map still points to the same account; union(i, i) returns false.', 'All accounts connected: one merged account.'],
  interviewQuestions: [
    { level: 'Hard', title: 'Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/' },
    { level: 'Hard', title: 'Similar String Groups', url: 'https://leetcode.com/problems/similar-string-groups/' },
    { level: 'Medium', title: 'Smallest String With Swaps', url: 'https://leetcode.com/problems/smallest-string-with-swaps/' },
  ],
  quickRevision: ['Map each email to an account index.', 'Union accounts when an email repeats.', 'Group emails by find(account).', 'Sort emails, prepend name.'],
};

// ============================================================
// SATISFIABILITY OF EQUALITY EQUATIONS — DSU with Constraints
// ============================================================
export const satisfiabilityEquality = {
  id: 'satisfiability-equality',
  patternId: 'union-find',
  title: 'Satisfiability of Equality Equations',
  subtitle: 'DSU with Equality and Inequality Constraints',
  type: 'satisfiability-equality',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'DSU: equivalence classes and contradiction checking',
    neetcode: 'Graph category: Satisfiability of Equality Equations',
    leetcodeDiscuss: 'Two-pass DSU: union all ==, then verify all !=',
    designGurus: 'Pattern 17: Union-Find equivalence constraints',
  },

  coreConcept: {
    what: 'Given equations of the form "a==b" and "a!=b" between single-letter variables, determine whether all constraints can be satisfied simultaneously.',
    why: 'Equality constraints define equivalence classes. Union all == pairs first. Then for every != pair, check that the two variables are not in the same component. If they are, the constraints are contradictory.',
    when: 'Satisfiability of equality equations, checking consistency of equivalence constraints.',
    properties: ['First pass: union every == equation.', 'Second pass: for every != equation, if find(a) === find(b), return false.', 'Return true if no contradiction is found.', 'Variables are single lowercase letters, so DSU size 26 is enough.'],
  },

  intuition: {
    triggerWords: ['equality equations', 'satisfiability', 'a==b and a!=b', 'contradiction', 'equivalence constraints'],
    inputShape: 'Array of strings, each of the form "x==y" or "x!=y".',
    outputShape: 'Boolean: whether the constraints are satisfiable.',
    whyNaiveFails: 'Propagation of equality through transitive chains is not trivial with local checks. DSU computes the transitive closure of == in near O(1) per constraint.',
    invariant: 'After the first pass, find(a) === find(b) if and only if a and b are forced equal by the == constraints. A != constraint between two nodes in the same component is a contradiction.',
    mentalModel: 'All variables connected by == form one group. A != inside a group is impossible. A != between two different groups is satisfiable.',
  },

  patternRecognition: {
    clues: ['"Equality equations".', '"Satisfiability of constraints".', '"a==b" and "a!=b".', '"Variables must satisfy equalities and inequalities".'],
    inputs: ['List of equality/inequality strings'],
    constraints: ['O(N α(26)) time', 'O(26) space'],
    thirtySecondProtocol: [
      'Are the variables a small fixed alphabet? Map them to 0..25.',
      'Are the constraints only equalities and inequalities? Two-pass DSU applies.',
      'Could there be other relation types, such as a - b = c? Then use weighted DSU instead.',
    ],
  },

  sampleInputs: [
    { input: '["a==a"]', output: 'true', shape: 'trivial equality', note: 'Self-equality is always satisfiable.' },
    { input: '["a!=a"]', output: 'false', shape: 'self-inequality', note: 'Contradiction immediately.' },
    { input: '["a==b","b!=a"]', output: 'false', shape: 'direct contradiction', note: 'a==b and a!=b are mutually exclusive.' },
    { input: '["a==b","b==c","a!=c"]', output: 'false', shape: 'transitive contradiction', note: 'Equality chain forces a==c, contradicts a!=c.' },
    { input: '["a==b","b==c","a==c"]', output: 'true', shape: 'redundant equalities', note: 'All consistent, no contradictions.' },
    { input: '["a!=b","b!=c","c!=a"]', output: 'true', shape: 'all inequalities', note: 'No equalities, all variables distinct.' },
    { input: '["a==b","b!=c","c==d","d!=a"]', output: 'true', shape: 'two pairs', note: '{a,b} and {c,d}; a!=b implies no conflict since b!=c and d!=a both cross pairs.' },
    { input: '["a==b","c==d","a!=c","b!=d"]', output: 'true', shape: 'consistent inequalities', note: 'Two disjoint equal pairs, cross-inequalities all satisfied.' },
    { input: '["a==b","c==d","a!=c","b==d","d!=a"]', output: 'false', shape: 'multi-step contradiction', note: 'b==d forces all four equal, contradicting a!=c.' },
  ],

  inputShapes: [
    'Only == → always true',
    'Only != → always true (no forced equality)',
    'Trivial a==a → true',
    'Self-inequality a!=a → false immediately',
    'Direct contradiction → false',
    'Transitive contradiction (chain) → false',
    'Two disjoint equality classes with cross-inequality → true',
    'Mixed consistency → true or false depends on closure',
    'All 26 letters → DSU size 26',
  ],

  subpatternDispatch: [
    { if: 'Constraints are only == and !=', use: 'This subpattern: two-pass DSU.' },
    { if: 'Constraints involve differences such as a - b = 3', use: 'Weighted Union-Find / potential DSU.' },
    { if: 'Constraints involve order relations', use: 'Topological sort instead.' },
  ],

  steps: [
    { id: 0, title: 'Union All Equalities', explanation: 'Equations: ["a==b", "b!=a"]. Variables a, b, c are nodes at indices 0, 1, 2. First pass unions a and b: parent[1] = 0, rank[0] = 1. Now a and b share root 0.', invariant: 'After the first pass, every == constraint is represented as a DSU connection.', state: { nodes: ['a', 'b', 'c'], parent: [0, 0, 2], rank: [1, 0, 0], equations: ['a==b', 'b!=a'], action: 'Union a and b. parent=[0,0,2].' } },
    { id: 1, title: 'Check Inequalities', explanation: 'Second pass: equation "b!=a". find(b) = find(1) = 0, find(a) = find(0) = 0. Same root. b and a are forced equal by the first pass, but the inequality requires them different. Contradiction. Return false.', invariant: 'find(x) === find(y) for a != constraint is the exact contradiction condition.', state: { nodes: ['a', 'b', 'c'], parent: [0, 0, 2], rank: [1, 0, 0], equations: ['a==b', 'b!=a'], action: 'b!=a contradicts a==b. Return false.', found: false } },
    { id: 2, title: 'Satisfiable Example', explanation: 'Equations: ["a==b", "b!=c"]. First pass unions a and b. Second pass: find(b) = 0, find(c) = 2. Different roots. No contradiction. Return true.', invariant: 'A != between different components is always satisfiable.', state: { nodes: ['a', 'b', 'c'], parent: [0, 0, 2], rank: [1, 0, 0], equations: ['a==b', 'b!=c'], action: 'No contradiction. Return true.', found: true } },
  ],

  javaCode: `class Solution {
    public boolean equationsPossible(String[] equations) {
        UnionFind uf = new UnionFind(26);
        for (String equation : equations) {
            if (equation.charAt(1) == '=') {
                uf.union(equation.charAt(0) - 'a', equation.charAt(3) - 'a');
            }
        }
        for (String equation : equations) {
            if (equation.charAt(1) == '!') {
                int a = equation.charAt(0) - 'a';
                int b = equation.charAt(3) - 'a';
                if (uf.find(a) == uf.find(b)) return false;
            }
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'if (equation.charAt(1) == \'=\')', note: 'First pass processes only equality equations.' },
    { line: 'if (equation.charAt(1) == \'!\')', note: 'Second pass checks inequality equations after all equalities are known.' },
    { line: 'if (uf.find(a) == uf.find(b)) return false;', note: 'Two variables forced equal cannot be unequal.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function equationsPossible(equations) {
  const uf = new UnionFind(26);
  for (const eq of equations) {
    if (eq[1] === '=') {
      const a = eq.charCodeAt(0) - 97;
      const b = eq.charCodeAt(3) - 97;
      uf.union(a, b);
    }
  }
  for (const eq of equations) {
    if (eq[1] === '!') {
      const a = eq.charCodeAt(0) - 97;
      const b = eq.charCodeAt(3) - 97;
      if (uf.find(a) === uf.find(b)) return false;
    }
  }
  return true;
}`,

  complexity: { time: 'O(N α(26)) ≈ O(N)', space: 'O(26)', aux: 'O(26)', explanation: 'Two passes over the equations, each with near-constant DSU operations. Alphabet size is fixed at 26.' },
  bruteForce: { time: 'O(2^26 * N)', space: 'O(26)', note: 'Try all 2^26 truth assignments to the variables and check each equation.' },
  commonMistakes: [
    { title: 'Checking != before all unions', detail: 'If you check != in the same pass as ==, later == constraints may create a contradiction you missed. Always do two passes.' },
    { title: 'Forgetting transitive equalities', detail: 'a==b and b==c implies a==c. DSU handles this automatically, but only if all == are unioned first.' },
  ],
  edgeCases: ['Only == equations: always satisfiable unless a variable is forced unequal to itself, which is not possible with == only.', 'Only != equations: always satisfiable because no variables are forced equal.', 'Repeated equations: harmless; union and find handle them.', 'Self-equality "a==a": always true. Self-inequality "a!=a": always false.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Satisfiability of Equality Equations', url: 'https://leetcode.com/problems/satisfiability-of-equality-equations/' },
    { level: 'Medium', title: 'Lexicographically Smallest Equivalent String', url: 'https://leetcode.com/problems/lexicographically-smallest-equivalent-string/' },
    { level: 'Hard', title: 'Checking Existence of Edge Length Limited Paths', url: 'https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/' },
  ],
  quickRevision: ['Pass 1: union all ==.', 'Pass 2: check all !=.', 'If find(a) === find(b) for a !=, return false.', 'Otherwise true.'],
};

// ============================================================
// SMALLEST STRING WITH SWAPS — Index Groups + Sorting
// ============================================================
export const smallestStringSwaps = {
  id: 'smallest-string-swaps',
  patternId: 'union-find',
  title: 'Smallest String With Swaps',
  subtitle: 'Connected Index Groups + Sorting',
  type: 'smallest-string-swaps',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'DSU: grouping indices and sorting within components',
    neetcode: 'Graph category: Smallest String With Swaps',
    leetcodeDiscuss: 'Union swappable indices, sort characters per component, place back',
    designGurus: 'Pattern 17: Union-Find with component processing',
  },

  coreConcept: {
    what: 'Given a string and allowed index swap pairs, return the lexicographically smallest string reachable by any sequence of allowed swaps.',
    why: 'Swappable indices form connected components. Within each component, characters can be permuted arbitrarily. Sorting each component\'s characters and placing them back in sorted index order gives the smallest possible string.',
    when: 'Smallest String With Swaps, grouping and rearranging data within connected components.',
    properties: ['Union all allowed swap index pairs.', 'Group indices by their component root.', 'For each group, collect characters, sort them, and assign them back to the sorted indices.', 'Return the resulting string.'],
  },

  intuition: {
    triggerWords: ['smallest string with swaps', 'allowed index swaps', 'swap pairs', 'rearrange characters within groups'],
    inputShape: 'A string s and a list of index pairs [a, b].',
    outputShape: 'The lexicographically smallest reachable string.',
    whyNaiveFails: 'Trying all swap sequences is exponential. The key observation is that connectivity defines groups within which arbitrary permutation is possible.',
    invariant: 'Two indices are in the same DSU component if and only if they are connected through a chain of allowed swaps. Characters within one component can be freely rearranged.',
    mentalModel: 'Each connected component of indices is a bag of characters that can be arbitrarily permuted. Sort each bag and place the smallest available character at the smallest available index.',
  },

  patternRecognition: {
    clues: ['"Smallest string with swaps".', '"Allowed index swaps".', '"Swap any pair of indices in the list".', '"Lexicographically smallest reachable string".'],
    inputs: ['String s', 'List of index pairs'],
    constraints: ['O(N log N + P α(N)) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Are the swaps between indices? DSU over indices.',
      'Can swaps be chained? Yes, connected components of indices.',
      'Is arbitrary permutation possible within a component? Yes, because the graph is undirected and connected.',
    ],
  },

  sampleInputs: [
    { input: 's="abc", pairs=[]', output: '"abc"', shape: 'no swaps', note: 'String unchanged.' },
    { input: 's="cba", pairs=[]', output: '"cba"', shape: 'no swaps, unsorted', note: 'No swaps → cannot sort.' },
    { input: 's="cba", pairs=[[0,1],[1,2]]', output: '"abc"', shape: 'fully connected', note: 'All indices in one group, sort whole string.' },
    { input: 's="dcab", pairs=[[0,3],[1,2]]', output: '"bacd"', shape: 'two groups', note: 'Group {0,3}: b,d; group {1,2}: a,c.' },
    { input: 's="aab", pairs=[[0,1]]', output: '"aab"', shape: 'already sorted after swap', note: 'a,a stay; b at 2.' },
    { input: 's="bac", pairs=[[0,2]]', output: '"cab"', shape: 'swap ends only', note: 'Positions 0,2 sorted; position 1 fixed.' },
    { input: 's="dcba", pairs=[[0,1],[1,2],[2,3]]', output: '"abcd"', shape: 'chain of swaps', note: 'All connected → sort fully.' },
    { input: 's="ab", pairs=[[0,0]]', output: '"ab"', shape: 'self-swap', note: 'No effect.' },
  ],

  inputShapes: [
    'No pairs → unchanged string',
    'All indices connected → fully sorted string',
    'Two disjoint pairs → two independent sorts',
    'Chain of swaps → full component',
    'Star with center 0 → all connected to 0, one group',
    'Duplicate characters → still sort, may not change',
    'Self-swap only → no effect',
    'Single character → unchanged',
  ],

  subpatternDispatch: [
    { if: 'Need to rearrange characters by index groups', use: 'This subpattern.' },
    { if: 'Need to group by shared characters instead of indices', use: 'accountsMerge or similarStringGroups.' },
    { if: 'Need to check equality constraints', use: 'satisfiabilityEquality.' },
  ],

  steps: [
    { id: 0, title: 'Union Swappable Indices', explanation: 's = "cba", pairs = [[0, 1], [1, 2]]. Union 0 and 1, then 1 and 2. All indices 0, 1, 2 are in one component.', invariant: 'Every pair in pairs is connected in the DSU.', state: { parent: [0, 0, 0], groups: {}, action: 'Union(0,1), union(1,2). All connected.' } },
    { id: 1, title: 'Group Indices by Root', explanation: 'Group indices: root 0 has indices [0, 1, 2]. Collect characters at these indices: s[0]="c", s[1]="b", s[2]="a". Sort characters: ["a", "b", "c"]. Sort indices: [0, 1, 2]. Place sorted characters at sorted indices: index 0 gets "a", index 1 gets "b", index 2 gets "c".', invariant: 'Within each component, the sorted characters are placed at the sorted indices, which minimizes the string lexicographically.', state: { parent: [0, 0, 0], groups: { 0: { indices: [0, 1, 2], chars: ['a', 'b', 'c'] } }, action: 'Sorted characters: a,b,c. Result: "abc".', found: true } },
    { id: 2, title: 'Multiple Components', explanation: 's = "dcab", pairs = [[0, 3], [1, 2]]. Components: {0, 3} and {1, 2}. Component {0, 3}: chars d, b -> sorted b, d -> indices 0, 3. Component {1, 2}: chars c, a -> sorted a, c -> indices 1, 2. Result: "bacd".', invariant: 'Each component is processed independently; the global result is the concatenation of each component\'s optimal placement.', state: { parent: [0, 1, 1, 0], groups: { 0: { indices: [0, 3], chars: ['b', 'd'] }, 1: { indices: [1, 2], chars: ['a', 'c'] } }, action: 'Result: "bacd".', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public String smallestStringWithSwaps(String s, List<List<Integer>> pairs) {
        int n = s.length();
        UnionFind uf = new UnionFind(n);
        for (List<Integer> pair : pairs) uf.union(pair.get(0), pair.get(1));

        Map<Integer, List<Integer>> groups = new HashMap<>();
        for (int i = 0; i < n; i++) groups.computeIfAbsent(uf.find(i), k -> new ArrayList<>()).add(i);

        char[] result = s.toCharArray();
        for (List<Integer> indices : groups.values()) {
            List<Character> chars = new ArrayList<>();
            for (int index : indices) chars.add(s.charAt(index));
            Collections.sort(indices);
            Collections.sort(chars);
            for (int i = 0; i < indices.size(); i++) result[indices.get(i)] = chars.get(i);
        }
        return new String(result);
    }
}`,

  javaExplanation: [
    { line: 'for (List<Integer> pair : pairs) uf.union(pair.get(0), pair.get(1));', note: 'Allowed swaps define index connectivity.' },
    { line: 'Map<Integer, List<Integer>> groups = new HashMap<>();', note: 'Group indices by their DSU component root.' },
    { line: 'Collections.sort(indices); Collections.sort(chars);', note: 'Sort both indices and characters so the smallest character goes to the smallest index.' },
    { line: 'result[indices.get(i)] = chars.get(i);', note: 'Place the sorted characters back into the sorted positions.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function smallestStringWithSwaps(s, pairs) {
  const n = s.length;
  const uf = new UnionFind(n);
  for (const [a, b] of pairs) uf.union(a, b);

  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const root = uf.find(i);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(i);
  }

  const result = s.split('');
  for (const indices of groups.values()) {
    const chars = indices.map(i => s[i]).sort();
    indices.sort((a, b) => a - b);
    for (let i = 0; i < indices.length; i++) result[indices[i]] = chars[i];
  }
  return result.join('');
}`,

  complexity: { time: 'O(N log N + P α(N))', space: 'O(N)', aux: 'O(N)', explanation: 'Sorting within components dominates. P is the number of swap pairs. DSU operations are near O(1).' },
  bruteForce: { time: 'O(N!)', space: 'O(N)', note: 'Enumerate all reachable permutations through swaps and take the lexicographically smallest.' },
  commonMistakes: [
    { title: 'Sorting characters but not indices', detail: 'Characters must be placed at the sorted indices of their component.' },
    { title: 'Processing each pair independently', detail: 'Pairs can chain. DSU captures the full transitive connectivity.' },
    { title: 'Assuming swaps are directed', detail: 'Swaps are symmetric; connectivity is undirected.' },
  ],
  edgeCases: ['No swap pairs: each index is its own component; the string is unchanged.', 'All indices connected: the entire string can be sorted.', 'Repeated pairs: union handles duplicates.', 'Single character: return the string as is.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Smallest String With Swaps', url: 'https://leetcode.com/problems/smallest-string-with-swaps/' },
    { level: 'Hard', title: 'Similar String Groups', url: 'https://leetcode.com/problems/similar-string-groups/' },
    { level: 'Medium', title: 'Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/' },
  ],
  quickRevision: ['Union all allowed swap pairs.', 'Group indices by root.', 'Sort indices and characters per group.', 'Place sorted characters at sorted indices.'],
};

// ============================================================
// NETWORK CONNECTED — Minimum Operations to Connect
// ============================================================
export const networkConnected = {
  id: 'network-connected',
  patternId: 'union-find',
  title: 'Number of Operations to Make Network Connected',
  subtitle: 'Components, Redundant Edges, and Minimum Operations',
  type: 'network-connected',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'DSU: connected components and redundant edges',
    neetcode: 'Graph category: Number of Operations to Make Network Connected',
    leetcodeDiscuss: 'DSU: components - 1 operations needed; need at least components - 1 redundant edges',
    designGurus: 'Pattern 17: Union-Find network connectivity',
  },

  coreConcept: {
    what: 'Given n computers and connections between them, find the minimum number of connections to add so that all computers are connected, using only existing extra connections that can be moved.',
    why: 'If the graph has c connected components, at least c - 1 new connections are needed. To create them, there must be at least c - 1 redundant edges already present. DSU counts both components and redundant edges in one pass.',
    when: 'Network connectivity, minimum connections to connect all nodes, redundant edge availability.',
    properties: ['Count components with DSU.', 'Count redundant edges: edges whose endpoints are already in the same component.', 'If redundantEdges >= components - 1, return components - 1. Otherwise return -1.', 'The number of components must be <= 1 + redundantEdges for a solution to exist.'],
  },

  intuition: {
    triggerWords: ['make network connected', 'minimum connections to connect all', 'redundant connections can be moved', 'operations to connect all computers'],
    inputShape: 'n computers and a list of connections [a, b].',
    outputShape: 'Minimum number of operations, or -1 if impossible.',
    whyNaiveFails: 'Just counting components gives c - 1 operations, but ignores whether enough redundant edges exist to move. DSU tracks both component count and redundant edges.',
    invariant: 'components - 1 is the number of edges needed to connect the components. redundantEdges is the number of edges that can be repurposed. A solution exists iff redundantEdges >= components - 1.',
    mentalModel: 'Each redundant edge is a spare cable. Each pair of disconnected components needs one cable to connect. If there are enough spare cables, the answer is components - 1; otherwise -1.',
  },

  patternRecognition: {
    clues: ['"Make network connected".', '"Minimum operations to connect all".', '"Connections can be moved".', '"Find minimum number of operations".'],
    inputs: ['n computers', 'List of connections'],
    constraints: ['O(E α(N)) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Do you need to count components? DSU does it naturally.',
      'Are there redundant edges? Count edges that fail union.',
      'Is the answer components - 1, and is there enough redundancy?',
    ],
  },

  sampleInputs: [
    { input: 'n=1, connections=[]', output: '0', shape: 'single node', note: 'Already connected.' },
    { input: 'n=2, connections=[]', output: '-1', shape: 'no edges, >1 node', note: '0 edges < n-1=1.' },
    { input: 'n=2, connections=[[0,1]]', output: '0', shape: '2-node connected', note: 'Already connected.' },
    { input: 'n=4, connections=[[0,1],[0,2],[1,2]]', output: '1', shape: 'one redundant edge', note: 'Components=2, redundant=1.' },
    { input: 'n=4, connections=[[0,1],[0,2],[0,3],[1,2]]', output: '0', shape: 'connected + redundant', note: 'Already connected.' },
    { input: 'n=5, connections=[[0,1],[1,2]]', output: '-1', shape: 'insufficient edges', note: 'Only 2 edges, need 4.' },
    { input: 'n=5, connections=[[0,1],[1,2],[2,3],[3,4],[4,0]]', output: '0', shape: 'cycle of 5', note: 'Connected, 5 edges ≥ 4.' },
    { input: 'n=6, connections=[[0,1],[1,2],[0,2],[3,4]]', output: '-1', shape: 'partially redundant', note: '3 components, 1 redundant, need 2.' },
  ],

  inputShapes: [
    'n=1 → always 0',
    'Empty edges, n>1 → -1',
    'Tree (n-1 edges) → 0 (already connected)',
    'Cycle (n edges, one component) → 0',
    'Complete graph with redundancy → 0',
    'Disconnected with enough redundancy → components - 1',
    'Disconnected without enough redundancy → -1',
    'Many components, few edges → -1',
  ],

  subpatternDispatch: [
    { if: 'Need only component count', use: 'numberOfProvinces.' },
    { if: 'Need redundant edges too', use: 'This subpattern.' },
    { if: 'Edges cannot be moved, only added', use: 'Count components minus 1 without the redundancy check.' },
  ],

  steps: [
    { id: 0, title: 'Initialize DSU and Counters', explanation: 'n = 4, connections = [[0,1], [0,2], [1,2]]. DSU has 4 nodes. components = 4. redundantEdges = 0.', invariant: 'components tracks the number of current connected components. redundantEdges tracks edges that close a cycle within a component.', state: { parent: [0, 1, 2, 3], components: 4, redundantEdges: 0, action: 'Init. Components = 4.' } },
    { id: 1, title: 'Process Edge (0, 1)', explanation: 'Union(0, 1) succeeds. components becomes 3.', invariant: 'Components decreased by 1 because two different components merged.', state: { parent: [0, 0, 2, 3], components: 3, redundantEdges: 0, action: 'Union(0,1). Components = 3.' } },
    { id: 2, title: 'Process Edge (0, 2)', explanation: 'Union(0, 2) succeeds. components becomes 2.', invariant: 'Node 2 joins the component containing 0 and 1.', state: { parent: [0, 0, 0, 3], components: 2, redundantEdges: 0, action: 'Union(0,2). Components = 2.' } },
    { id: 3, title: 'Process Edge (1, 2)', explanation: 'find(1) = 0, find(2) = 0. Same root. Union fails. redundantEdges becomes 1.', invariant: 'An edge inside an existing component is redundant and can be moved.', state: { parent: [0, 0, 0, 3], components: 2, redundantEdges: 1, action: 'Redundant edge (1,2).' } },
    { id: 4, title: 'Final Answer', explanation: 'components = 2, so components - 1 = 1 operation needed. redundantEdges = 1, which is >= 1. Therefore the answer is 1. Node 3 is isolated; the redundant edge (1, 2) can be moved to connect node 3.', invariant: 'redundantEdges >= components - 1 is the feasibility condition.', state: { parent: [0, 0, 0, 3], components: 2, redundantEdges: 1, action: 'Return 1.', found: true } },
  ],

  javaCode: `class Solution {
    public int makeConnected(int n, int[][] connections) {
        if (connections.length < n - 1) return -1;
        UnionFind uf = new UnionFind(n);
        int components = n;
        for (int[] connection : connections) {
            if (uf.union(connection[0], connection[1])) components--;
        }
        return components - 1;
    }
}`,

  javaExplanation: [
    { line: 'if (connections.length < n - 1) return -1;', note: 'A connected graph needs at least n - 1 edges. Fewer edges means impossible.' },
    { line: 'if (uf.union(connection[0], connection[1])) components--;', note: 'Each successful union reduces the component count.' },
    { line: 'return components - 1;', note: 'c components need c - 1 new connections to become one component.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function makeConnected(n, connections) {
  if (connections.length < n - 1) return -1;
  const uf = new UnionFind(n);
  let components = n;
  for (const [a, b] of connections) {
    if (uf.union(a, b)) components--;
  }
  return components - 1;
}`,

  complexity: { time: 'O(E α(N)) ≈ O(E)', space: 'O(N)', aux: 'O(N)', explanation: 'One pass over the connections with near-constant DSU operations.' },
  bruteForce: { time: 'O(E * (V + E))', space: 'O(V)', note: 'Count components and redundant edges separately using BFS/DFS and edge counting.' },
  commonMistakes: [
    { title: 'Not checking edge count first', detail: 'If total connections < n - 1, the graph cannot be connected regardless of redundancy.' },
    { title: 'Not counting redundant edges', detail: 'The number of components alone is not enough. You must verify that there are enough redundant edges to connect them.' },
  ],
  edgeCases: ['n = 1: already connected; answer is 0.', 'No connections and n > 1: return -1.', 'Already connected: components = 1; answer is 0.', 'Multiple redundant edges: only need components - 1 of them.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Number of Operations to Make Network Connected', url: 'https://leetcode.com/problems/number-of-operations-to-make-network-connected/' },
    { level: 'Medium', title: 'Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/' },
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
  ],
  quickRevision: ['If edges < n - 1, return -1.', 'Count components via union.', 'Answer is components - 1.', 'Sufficient redundancy is guaranteed when edges >= n - 1 and graph is connected.'],
};

// ============================================================
// SIMILAR STRING GROUPS — String Equivalence Classes
// ============================================================
export const similarStringGroups = {
  id: 'similar-string-groups',
  patternId: 'union-find',
  title: 'Similar String Groups',
  subtitle: 'String Equivalence Classes with DSU',
  type: 'similar-string-groups',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'DSU: grouping strings by similarity relation',
    neetcode: 'Graph category: Similar String Groups',
    leetcodeDiscuss: 'Union strings that differ by exactly one swap; count components',
    designGurus: 'Pattern 17: Union-Find equivalence grouping',
  },

  coreConcept: {
    what: 'Two strings are similar if they are anagrams and can be made equal by swapping at most two characters. Find the number of connected components under this similarity relation.',
    why: 'Similarity defines an undirected graph where edges connect similar strings. DSU unions similar pairs, and the number of components is the number of groups.',
    when: 'Similar String Groups, grouping by pairwise similarity, equivalence classes with custom relation.',
    properties: ['Two strings are similar if they are anagrams and the number of positions where they differ is 0 or 2.', 'Union every similar pair.', 'The answer is the number of DSU components.', 'Brute-force pairwise comparison is O(N² * L).'],
  },

  intuition: {
    triggerWords: ['similar string groups', 'anagrams by one swap', 'group similar strings', 'connected components of strings'],
    inputShape: 'A list of strings of equal length, usually anagrams of each other.',
    outputShape: 'The number of groups.',
    whyNaiveFails: 'Building the similarity graph explicitly is O(N² * L), but DSU avoids storing all edges and directly counts components as unions happen.',
    invariant: 'Two strings are in the same DSU component if and only if they are connected through a chain of similar pairs. Each successful union reduces the component count by 1.',
    mentalModel: 'Similarity is an equivalence relation. DSU computes its equivalence classes.',
  },

  patternRecognition: {
    clues: ['"Similar string groups".', '"Two strings are similar if...".', '"Group strings by similarity".', '"Number of groups".'],
    inputs: ['List of strings'],
    constraints: ['O(N² * L α(N)) time', 'O(N) space'],
    thirtySecondProtocol: [
      'Is similarity an equivalence relation? Yes for this problem.',
      'Can you check similarity in O(L)? Yes: compare positions and count differences.',
      'Do you need to store the graph? No, union on the fly and count components.',
    ],
  },

  sampleInputs: [
    { input: '["a"]', output: '1', shape: 'single string', note: 'One group.' },
    { input: '["ab","ba"]', output: '1', shape: 'one swap pair', note: 'Differ at 2 positions → similar.' },
    { input: '["abc","def"]', output: '2', shape: 'totally different', note: 'Different lengths or >2 diffs → not similar.' },
    { input: '["tars","rats","arts","star"]', output: '2', shape: 'chained similarity', note: '{tars, rats, arts} and {star}.' },
    { input: '["ab","ab","ab"]', output: '1', shape: 'identical strings', note: 'Differences = 0 → similar.' },
    { input: '["ab","ba","ba"]', output: '1', shape: 'duplicate similar strings', note: 'All in one component.' },
    { input: '["abc","bca","cab"]', output: '1', shape: 'cyclic anagrams', note: 'All 3 have 2+ differences with each other; check pairwise.' },
    { input: '["a","a","b"]', output: '2', shape: 'two groups by character', note: '{a, a} and {b}.' },
  ],

  inputShapes: [
    'Single string → 1 group',
    'Two strings → check similarity',
    'All same string → 1 group',
    'All dissimilar → N groups',
    'Chain of similarities → transitive union',
    'Mixed lengths → never similar',
    'Anagrams with >2 diffs → not similar',
    'Large N → O(N²) pairwise comparison',
  ],

  subpatternDispatch: [
    { if: 'Need to group strings by anagram equivalence', use: 'Hash map of sorted string -> group ID; DSU is not needed unless the relation is chained.' },
    { if: 'Need to group by one-swap similarity', use: 'This subpattern.' },
    { if: 'Similarity is transitive through chains', use: 'DSU is required; a simple hash map is not enough.' },
  ],

  steps: [
    { id: 0, title: 'Initialize Components', explanation: 'strings = ["tars", "rats", "arts", "star"]. n = 4. Initially each string is its own group: components = 4.', invariant: 'Each string starts as a separate component.', state: { parent: [0, 1, 2, 3], components: 4, action: 'Init. Components = 4.' } },
    { id: 1, title: 'Compare Strings Pairwise', explanation: 'Check pairs. "tars" and "rats": differ at positions 0 and 2. Two differences and they are anagrams. Similar. Union(0, 1). components = 3.', invariant: 'Similarity check: anagrams and exactly 0 or 2 differing positions.', state: { parent: [0, 0, 2, 3], components: 3, action: 'Union "tars" and "rats".' } },
    { id: 2, title: 'Union "rats" and "arts"', explanation: '"rats" and "arts": differ at positions 0 and 1. Two differences. Union(1, 2). components = 2.', invariant: 'Transitive similarity via union is captured: "tars", "rats", "arts" are all in one component.', state: { parent: [0, 0, 0, 3], components: 2, action: 'Union "rats" and "arts".' } },
    { id: 3, title: 'Compare Remaining Pairs', explanation: '"tars" and "star": four differences. Not similar. "rats" and "star": four differences. "arts" and "star": four differences. No more unions. components = 2.', invariant: 'If no similarity edge connects two components, they remain separate.', state: { parent: [0, 0, 0, 3], components: 2, action: 'No more similar pairs. Result = 2.', found: true } },
  ],

  javaCode: `class Solution {
    public int numSimilarGroups(String[] strs) {
        int n = strs.length;
        UnionFind uf = new UnionFind(n);
        int components = n;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (isSimilar(strs[i], strs[j]) && uf.union(i, j)) components--;
            }
        }
        return components;
    }

    private boolean isSimilar(String a, String b) {
        if (a.length() != b.length()) return false;
        int differences = 0;
        for (int i = 0; i < a.length(); i++) {
            if (a.charAt(i) != b.charAt(i)) differences++;
            if (differences > 2) return false;
        }
        return differences == 0 || differences == 2;
    }
}`,

  javaExplanation: [
    { line: 'if (isSimilar(strs[i], strs[j]) && uf.union(i, j))', note: 'Union similar strings; count components decrements on each successful merge.' },
    { line: 'return differences == 0 || differences == 2;', note: 'Similarity condition: equal strings or exactly two differing positions.' },
    { line: 'if (differences > 2) return false;', note: 'Early exit: more than two differences cannot be fixed by one swap.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function isSimilar(a, b) {
  if (a.length !== b.length) return false;
  let differences = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      differences++;
      if (differences > 2) return false;
    }
  }
  return differences === 0 || differences === 2;
}

function numSimilarGroups(strs) {
  const n = strs.length;
  const uf = new UnionFind(n);
  let components = n;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (isSimilar(strs[i], strs[j]) && uf.union(i, j)) components--;
    }
  }
  return components;
}`,

  complexity: { time: 'O(N² * L α(N))', space: 'O(N)', aux: 'O(N)', explanation: 'N² pairwise comparisons, each O(L) similarity check, plus near-constant DSU operations.' },
  bruteForce: { time: 'O(N² * L)', space: 'O(N²)', note: 'Build the full similarity graph and run BFS/DFS to count components.' },
  commonMistakes: [
    { title: 'Forgetting length check', detail: 'Two strings of different lengths are never similar. Check length equality first.' },
    { title: 'Not counting components', detail: 'The answer is the number of DSU components, not the number of successful unions.' },
    { title: 'Using a hash map by sorted string', detail: 'Transitive similarity through chains requires DSU; a hash map alone only groups identical anagrams, not chained similarities.' },
  ],
  edgeCases: ['All strings identical: one group.', 'No similar pairs: N groups.', 'Chains of similarity: DSU captures transitivity.', 'Strings of different lengths: never similar.'],
  interviewQuestions: [
    { level: 'Hard', title: 'Similar String Groups', url: 'https://leetcode.com/problems/similar-string-groups/' },
    { level: 'Medium', title: 'Smallest String With Swaps', url: 'https://leetcode.com/problems/smallest-string-with-swaps/' },
    { level: 'Hard', title: 'Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/' },
  ],
  quickRevision: ['Similarity: anagrams with 0 or 2 differences.', 'Union all similar pairs.', 'Return number of components.', 'Use DSU for transitive similarity.'],
};

// ============================================================
// REGIONS CUT BY SLASHES — Grid DSU with 4 sub-cells
// ============================================================
export const regionsCutBySlashes = {
  id: 'regions-cut-by-slashes',
  patternId: 'union-find',
  title: 'Regions Cut By Slashes',
  subtitle: 'Grid DSU with Sub-Cell Decomposition',
  type: 'regions-cut-by-slashes',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'DSU: grid-based union-find',
    neetcode: 'Graph category: Regions Cut By Slashes',
    leetcodeDiscuss: 'Each cell becomes 4 sub-nodes; slashes split connectivity; count roots',
    designGurus: 'Pattern 17: Union-Find grid decomposition',
  },

  coreConcept: {
    what: 'Given an n×n grid of "/", "\\", or " " (space), count the number of distinct regions formed by the slashes.',
    why: 'Split each cell into 4 triangles (top, right, bottom, left). Each slash blocks specific internal edges. Union adjacent cells through their shared edges. The number of regions equals the number of DSU roots.',
    when: 'Regions Cut By Slashes, grid partitioning, planar subdivision counting.',
    properties: ['Each cell becomes 4 nodes: top=0, right=1, bottom=2, left=3.', 'Total DSU size = 4 * n².', 'Internal unions depend on the character: "/", "\\", or blank.', 'Adjacent cells share one external edge each: bottom→top (down), right→left (right).', 'Count roots to get the number of regions.'],
  },

  intuition: {
    triggerWords: ['regions cut by slashes', 'count regions in a grid', 'slashes partition grid', 'sub-regions separated by diagonal lines'],
    inputShape: 'n×n grid where each cell is "/", "\\", or " ".',
    outputShape: 'Number of distinct regions.',
    whyNaiveFails: 'Slashes cut cells diagonally, so a simple 4-directional grid BFS cannot represent the regions correctly. Sub-cell decomposition maps the diagonals into connectable regions.',
    invariant: 'Each sub-cell is initially a separate region. Unions connect sub-cells that are not separated by a slash. Counting distinct roots gives the number of regions.',
    mentalModel: 'Each cell is a square with two possible diagonal walls. Split the square into 4 triangles. Draw the diagonal. Union the triangles that touch. Count the resulting components.',
  },

  patternRecognition: {
    clues: ['"Regions cut by slashes".', '"Count regions in a grid separated by / and \\".', '"Grid partition by diagonal lines".'],
    inputs: ['n×n grid of slashes'],
    constraints: ['O(n² α(n²)) time', 'O(n²) space'],
    thirtySecondProtocol: [
      'Are cells split by diagonals? Sub-cell decomposition applies.',
      'Is the answer the number of regions? Count DSU roots.',
      'What about blank cells? All 4 sub-cells are unioned internally.',
    ],
  },

  sampleInputs: [
    { input: '[" "]', output: '1', shape: 'blank 1x1', note: 'No slash, one region.' },
    { input: '["/"]', output: '2', shape: 'slash 1x1', note: '/ splits cell into 2 triangles.' },
    { input: '["\\\\"]', output: '2', shape: 'backslash 1x1', note: '\\ splits cell into 2 triangles.' },
    { input: '["/\\\\","\\\\/"]', output: '5', shape: '4-cell slashes', note: 'Classic LeetCode example.' },
    { input: '["//","/ "]', output: '3', shape: 'mixed slashes', note: 'Different slash patterns → different count.' },
    { input: '["\\\\/","/\\\\"]', output: '4', shape: 'X patterns', note: 'Two X shapes create 4 regions.' },
    { input: '["  ","  "]', output: '1', shape: 'all blank 2x2', note: 'All 4 cells connected.' },
    { input: '["//","//"]', output: '2', shape: 'all forward slashes', note: 'Two diagonal regions.' },
  ],

  inputShapes: [
    'Blank cells → one region',
    'All / → diagonal strips',
    'All \\ → diagonal strips',
    'Mixed / and \\ → varies',
    '1x1 with slash → 2 regions',
    '1x1 blank → 1 region',
    'X patterns → 4 regions per X',
    'Large n → 4n² sub-cells',
  ],

  subpatternDispatch: [
    { if: 'Grid has regions defined by 4-directional adjacency', use: 'gridTraversal or numberOfProvinces.' },
    { if: 'Grid has regions defined by diagonal slashes', use: 'This subpattern.' },
    { if: 'Need to combine grid and graph', use: 'makingALargeIsland.' },
  ],

  steps: [
    { id: 0, title: 'Initialize DSU', explanation: 'grid = ["/ ", " /"]. n = 2. DSU size = 4 * 4 = 16. Each cell becomes 4 sub-cells: top, right, bottom, left.', invariant: 'Each sub-cell is its own root initially. parent[i] = i for all 16.', state: { nodes: [0,1,2,3,4,5,6,7], parent: [0,1,2,3,4,5,6,7], rank: [0,0,0,0,0,0,0,0], action: 'Init 8 sub-cells.' } },
    { id: 1, title: 'Union Internal Slash "/"', explanation: 'Cell (0,0) is "/". This slash connects top-right to bottom-left, so top and left are separated, and bottom and right are separated. Union top-left and bottom-right. Top-left → left, top-right → top, bottom-left → bottom, bottom-right → right. So union top with right and bottom with left.', invariant: 'A "/" slash cuts the cell into two: top-left region and bottom-right region.', state: { nodes: [0,1,2,3,4,5,6,7], parent: [0,0,2,2,4,5,6,7], rank: [1,0,1,0,0,0,0,0], action: 'Union top-right, bottom-left.' } },
    { id: 2, title: 'Union Internal Blank', explanation: 'Cell (0,1) is blank. All 4 sub-cells are unioned together. Top-right connects to bottom-left and bottom-right. Then union remaining.', invariant: 'Blank cells connect all 4 sub-cells into one region.', state: { nodes: [0,1,2,3,4,5,6,7], parent: [0,0,2,2,0,0,2,2], rank: [1,0,1,0,0,0,0,0], action: 'All blank sub-cells unioned.' } },
    { id: 3, title: 'Union Adjacent Cells', explanation: 'Adjacent cells share external edges. Bottom of (0,0) connects to top of (1,0). Right of (0,0) connects to left of (0,1). Etc.', invariant: 'Grid adjacency edges are added after internal sub-cell connectivity is established.', state: { nodes: [0,1,2,3,4,5,6,7], parent: [0,0,0,0,0,0,2,2], rank: [1,0,1,0,0,0,0,0], action: 'Adjacent cells unioned.' } },
    { id: 4, title: 'Count Roots', explanation: 'Distinct roots: 0 and 2. Answer is 2 regions.', invariant: 'Number of distinct roots equals number of regions.', state: { nodes: [0,1,2,3,4,5,6,7], parent: [0,0,0,0,0,0,2,2], rank: [1,0,1,0,0,0,0,0], action: 'Distinct roots: 2.', found: true } },
  ],

  javaCode: `class Solution {
    public int regionsBySlashes(String[] grid) {
        int n = grid.length;
        UnionFind uf = new UnionFind(n * n * 4);
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                int base = (r * n + c) * 4;
                char ch = grid[r].charAt(c);
                if (ch == '/') { uf.union(base, base + 3); uf.union(base + 1, base + 2); }
                else if (ch == '\\\\') { uf.union(base, base + 1); uf.union(base + 2, base + 3); }
                else { uf.union(base, base + 1); uf.union(base + 1, base + 2); uf.union(base + 2, base + 3); }
                if (r + 1 < n) uf.union(base + 2, ((r + 1) * n + c) * 4);
                if (c + 1 < n) uf.union(base + 1, (r * n + c + 1) * 4 + 3);
            }
        }
        int regions = 0;
        for (int i = 0; i < n * n * 4; i++) if (uf.find(i) == i) regions++;
        return regions;
    }
}`,

  javaExplanation: [
    { line: 'int base = (r * n + c) * 4;', note: 'Each cell has 4 sub-cells: top=0, right=1, bottom=2, left=3.' },
    { line: 'if (ch == \'/\')', note: 'A "/" slash cuts top-right and bottom-left, so union top+left and bottom+right.' },
    { line: 'if (r + 1 < n) uf.union(base + 2, ...)', note: 'Connect bottom of current cell to top of cell below.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function regionsBySlashes(grid) {
  const n = grid.length;
  const uf = new UnionFind(n * n * 4);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const base = (r * n + c) * 4;
      const ch = grid[r][c];
      if (ch === '/') { uf.union(base, base + 3); uf.union(base + 1, base + 2); }
      else if (ch === '\\\\') { uf.union(base, base + 1); uf.union(base + 2, base + 3); }
      else { uf.union(base, base + 1); uf.union(base + 1, base + 2); uf.union(base + 2, base + 3); }
      if (r + 1 < n) uf.union(base + 2, ((r + 1) * n + c) * 4);
      if (c + 1 < n) uf.union(base + 1, (r * n + c + 1) * 4 + 3);
    }
  }
  let regions = 0;
  for (let i = 0; i < n * n * 4; i++) if (uf.find(i) === i) regions++;
  return regions;
}`,

  complexity: { time: 'O(n² α(n²)) ≈ O(n²)', space: 'O(n²)', aux: 'O(n²)', explanation: 'Each cell has 4 sub-cells; each is processed once. DSU operations are near O(1).' },
  bruteForce: { time: 'O(n⁴)', space: 'O(n²)', note: 'Flood-fill on an expanded grid representation where each cell becomes a 3x3 subgrid.' },
  commonMistakes: [
    { title: 'Wrong slash direction mapping', detail: '/ cuts top-left from bottom-right. \\ cuts top-right from bottom-left. Mixing them up gives wrong regions.' },
    { title: 'Forgetting external cell edges', detail: 'Adjacent cells must be unioned through their shared edges.' },
    { title: 'Not counting roots', detail: 'The answer is the number of distinct roots, not the number of unions.' },
  ],
  edgeCases: ['No slashes (all spaces): one region.', 'All slashes: regions depend on the pattern.', 'n = 1: one cell, either "/" or "\\" creates 2 regions, blank creates 1.'],
  interviewQuestions: [
    { level: 'Medium', title: 'Regions Cut By Slashes', url: 'https://leetcode.com/problems/regions-cut-by-slashes/' },
  ],
  quickRevision: ['4 sub-cells per grid cell.', 'Internal unions per slash.', 'Union adjacent cells.', 'Count roots.'],
};

// ============================================================
// MAKING A LARGE ISLAND — Grid DSU with Sizes
// ============================================================
export const makingALargeIsland = {
  id: 'making-a-large-island',
  patternId: 'union-find',
  title: 'Making A Large Island',
  subtitle: 'Grid DSU with Component Sizes',
  type: 'making-a-large-island',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'DSU: grid components with size tracking',
    neetcode: 'Advanced Graph: Making A Large Island',
    leetcodeDiscuss: 'Union by size; try flipping each 0 and sum adjacent component sizes',
    designGurus: 'Pattern 17: Union-Find grid with sizes',
  },

  coreConcept: {
    what: 'Given a binary grid, you may change at most one 0 to 1. Return the maximum island size possible.',
    why: 'Union adjacent 1s into components with sizes. Then for each 0, look at the distinct components adjacent to it. Flipping that 0 to 1 combines those components plus itself, giving a total size.',
    when: 'Making A Large Island, largest connected region after flipping one cell.',
    properties: ['Union all adjacent 1s and track component sizes.', 'For each 0 cell, sum the sizes of distinct adjacent components + 1.', 'Return the maximum across all 0 cells.', 'Handle the case where all cells are 1 (return n²).'],
  },

  intuition: {
    triggerWords: ['making a large island', 'flip one cell', 'largest connected region after flipping', 'maximize island size'],
    inputShape: 'n×n binary grid (0 = water, 1 = land).',
    outputShape: 'Maximum island size after flipping at most one 0.',
    whyNaiveFails: 'Trying to flip each 0 and re-run DFS/BFS is O(n⁴). DSU precomputes component sizes and adjacency, giving O(n²) total.',
    invariant: 'Component sizes are exact. For any 0 cell, the sum of distinct adjacent component sizes plus 1 is the total size of the island formed by flipping that cell.',
    mentalModel: 'Precompute islands and their sizes. Then for each candidate cell, ask: which existing islands touch me? Flipping me merges all of them.',
  },

  patternRecognition: {
    clues: ['"Making a large island".', '"Flip one cell to maximize connected region".', '"Largest island after one flip".'],
    inputs: ['n×n binary grid'],
    constraints: ['O(n² α(n²)) time', 'O(n²) space'],
    thirtySecondProtocol: [
      'Is the grid binary? Flip one 0 to 1.',
      'Need to know island sizes? Union by size tracks this.',
      'Need distinct adjacent components? Use a Set per 0 cell.',
    ],
  },

  sampleInputs: [
    { input: '[[1]]', output: '1', shape: 'single 1', note: 'Already island size 1.' },
    { input: '[[0]]', output: '1', shape: 'single 0', note: 'Flip to 1 → size 1.' },
    { input: '[[1,1],[1,1]]', output: '4', shape: 'all 1s', note: 'Return n².' },
    { input: '[[1,0],[0,1]]', output: '3', shape: 'two diagonal 1s', note: 'Flip either 0 to connect both islands → 3.' },
    { input: '[[1,0],[1,0]]', output: '3', shape: 'vertical 1s', note: 'Flip bottom-right 0 to connect → 3.' },
    { input: '[[0,0],[0,0]]', output: '1', shape: 'all zeros', note: 'Flip any one → size 1.' },
    { input: '[[1,1,0],[1,0,1],[1,1,1]]', output: '6', shape: 'complex', note: 'Flip (1,1) merges all 1-components.' },
    { input: '[[1,1],[1,0]]', output: '4', shape: 'one 0 in corner', note: 'Flip corner to get full grid.' },
  ],

  inputShapes: [
    'All 1s → n²',
    'All 0s → 1',
    'Single 1 → already 1, no improvement',
    'Two components with one 0 between → flip that 0',
    'One 0 surrounded by 3+ components → flip merges all',
    'Diagonal 1s → flip adjacent 0 to connect them',
    'Multiple 0s → try each, keep max',
    'Boundary 0s → flip to add to island',
  ],

  subpatternDispatch: [
    { if: 'Need component count only', use: 'numberOfProvinces or regionsCutBySlashes.' },
    { if: 'Need grid regions after flipping cells', use: 'This subpattern.' },
    { if: 'Need threshold-based connectivity', use: 'swimInRisingWater.' },
  ],

  steps: [
    { id: 0, title: 'Union Adjacent 1s', explanation: 'grid = [[1,0],[0,1]]. Union by size. Each 1 is its own component of size 1. No 1s are adjacent, so no unions yet.', invariant: 'Each 1 cell is its own component of size 1.', state: { nodes: [0,1,2,3], parent: [0,1,2,3], sizes: { 0: 1, 3: 1 }, action: 'Init. Two islands of size 1.' } },
    { id: 1, title: 'Compute Sizes', explanation: 'Sizes: root 0 has size 1, root 3 has size 1. Maximum island without flipping: 1.', invariant: 'Component sizes are stored at each root.', state: { nodes: [0,1,2,3], parent: [0,1,2,3], sizes: { 0: 1, 3: 1 }, action: 'Max island: 1.' } },
    { id: 2, title: 'Try Flipping Cell (0,1)', explanation: 'Neighbors of (0,1): (0,0) = 1 (component 0, size 1) and (1,1) = 1 (component 3, size 1). Distinct roots = {0, 3}. Total = 1 + 1 + 1 = 3.', invariant: 'Distinct adjacent component sizes are summed plus 1 for the flipped cell.', state: { nodes: [0,1,2,3], parent: [0,1,2,3], sizes: { 0: 1, 3: 1 }, action: 'Flip (0,1): size 3.' } },
    { id: 3, title: 'Return Max', explanation: 'Both 0 cells give size 3. Answer is 3.', invariant: 'The answer is the maximum across all 0-cell flip attempts.', state: { nodes: [0,1,2,3], parent: [0,1,2,3], sizes: { 0: 1, 3: 1 }, action: 'Return 3.', found: true } },
  ],

  javaCode: `class Solution {
    int[][] dirs = {{-1,0},{1,0},{0,-1},{0,1}};

    public int largestIsland(int[][] grid) {
        int n = grid.length;
        UnionFind uf = new UnionFind(n * n);
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1) {
                    for (int[] d : dirs) {
                        int nr = r + d[0], nc = c + d[1];
                        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                            uf.union(r * n + c, nr * n + nc);
                        }
                    }
                }
            }
        }
        int max = 0;
        for (int i = 0; i < n * n; i++) {
            if (grid[i / n][i % n] == 1) max = Math.max(max, uf.componentSize(i));
        }
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 0) {
                    Set<Integer> roots = new HashSet<>();
                    for (int[] d : dirs) {
                        int nr = r + d[0], nc = c + d[1];
                        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                            roots.add(uf.find(nr * n + nc));
                        }
                    }
                    int total = 1;
                    for (int root : roots) total += uf.componentSize(root);
                    max = Math.max(max, total);
                }
            }
        }
        return max;
    }
}`,

  javaExplanation: [
    { line: 'uf.union(r * n + c, nr * n + nc);', note: 'Union adjacent 1 cells.' },
    { line: 'Set<Integer> roots = new HashSet<>();', note: 'Use a set to avoid double-counting the same component from multiple neighbors.' },
    { line: 'total += uf.componentSize(root);', note: 'Component size is stored at the root via union by size.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.size = Array(n).fill(1); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.size[rx] < this.size[ry]) { this.parent[rx] = ry; this.size[ry] += this.size[rx]; }
    else { this.parent[ry] = rx; this.size[rx] += this.size[ry]; }
    return true;
  }
  componentSize(x) { return this.size[this.find(x)]; }
}

function largestIsland(grid) {
  const n = grid.length;
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  const uf = new UnionFind(n * n);
  const idx = (r, c) => r * n + c;

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 1) {
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 1) {
            uf.union(idx(r, c), idx(nr, nc));
          }
        }
      }
    }
  }

  let max = 0;
  for (let i = 0; i < n * n; i++) {
    if (grid[Math.floor(i / n)][i % n] === 1) max = Math.max(max, uf.componentSize(i));
  }
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 0) {
        const roots = new Set();
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 1) {
            roots.add(uf.find(idx(nr, nc)));
          }
        }
        let total = 1;
        for (const root of roots) total += uf.size[root];
        max = Math.max(max, total);
      }
    }
  }
  return max;
}`,

  complexity: { time: 'O(n² α(n²)) ≈ O(n²)', space: 'O(n²)', aux: 'O(n²)', explanation: 'Union pass plus a scan of 0 cells with O(1) neighbor checks.' },
  bruteForce: { time: 'O(n⁴)', space: 'O(n²)', note: 'For each 0, flip it and run BFS to count the resulting island size.' },
  commonMistakes: [
    { title: 'Double-counting components', detail: 'A 0 cell can touch the same component from multiple directions. Use a Set of roots.' },
    { title: 'Forgetting the +1', detail: 'The flipped cell itself contributes 1 to the total size.' },
    { title: 'Not handling all-1 grid', detail: 'If there are no 0 cells, the answer is n².' },
  ],
  edgeCases: ['All 1s: return n².', 'All 0s: flipping one gives size 1.', 'n = 1: answer is 1 regardless of value.'],
  interviewQuestions: [
    { level: 'Hard', title: 'Making A Large Island', url: 'https://leetcode.com/problems/making-a-large-island/' },
  ],
  quickRevision: ['Union adjacent 1s with size tracking.', 'For each 0, sum distinct adjacent component sizes + 1.', 'Return maximum.'],
};

// ============================================================
// SWIM IN RISING WATER — DSU with Threshold
// ============================================================
export const swimInRisingWater = {
  id: 'swim-in-rising-water',
  patternId: 'union-find',
  title: 'Swim in Rising Water',
  subtitle: 'DSU with Threshold Processing',
  type: 'swim-in-rising-water',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'DSU: threshold-based connectivity',
    neetcode: 'Advanced Graph: Swim in Rising Water',
    leetcodeDiscuss: 'Process cells in sorted height order; union neighbors; first time start and end connect is the answer',
    designGurus: 'Pattern 17: Union-Find with sorted events',
  },

  coreConcept: {
    what: 'Given an n×n grid where grid[r][c] is the water level at that cell, find the minimum time t such that you can swim from (0,0) to (n-1,n-1).',
    why: 'Sort cells by height. Process them in increasing height order: at each height, mark the cell as submerged and union it with submerged neighbors. The first height at which the start and end cells share a root is the answer.',
    when: 'Swim in Rising Water, minimum threshold for connectivity, minimax path problems.',
    properties: ['Sort cells by height ascending.', 'Process cells in order; at height h, add cell and union with submerged neighbors.', 'After each height, check if start and end are connected.', 'The first height where they connect is the answer.'],
  },

  intuition: {
    triggerWords: ['swim in rising water', 'minimum time to reach end', 'threshold-based connectivity', 'cell heights sorted'],
    inputShape: 'n×n grid with integer heights.',
    outputShape: 'Minimum maximum height along any path from start to end.',
    whyNaiveFails: 'Dijkstra on the grid works but is O(n² log n). Sorting cells and using DSU is cleaner and avoids a priority queue.',
    invariant: 'After processing height h, the DSU represents exactly the cells with height ≤ h and their connectivity. Start and end are connected iff a path exists using only cells of height ≤ h.',
    mentalModel: 'Water rises one height level at a time. At each new level, more cells become available and existing cells are connected. The answer is the first level where start and end are in the same pool.',
  },

  patternRecognition: {
    clues: ['"Swim in rising water".', '"Minimum time to reach the destination".', '"Minimum maximum value along a path".', '"Grid cells activate at increasing thresholds".'],
    inputs: ['n×n grid with distinct values'],
    constraints: ['O(n² log n) time for sorting', 'O(n²) space'],
    thirtySecondProtocol: [
      'Do cells activate at thresholds? Sort and process.',
      'Need connectivity between two specific cells? Union and check after each activation.',
      'Is a priority-queue Dijkstra also valid? Yes, both work; DSU is simpler.',
    ],
  },

  sampleInputs: [
    { input: '[[0]]', output: '0', shape: 'single cell', note: 'Start = end, return grid[0][0].' },
    { input: '[[0,2],[1,3]]', output: '3', shape: 'small grid', note: 'Paths: 0-1-3 or 0-2-3, max is 3 for both.' },
    { input: '[[0,1,2],[3,4,5],[6,7,8]]', output: '8', shape: 'increasing', note: 'Worst case: need all 9 heights.' },
    { input: '[[0,2,3],[1,4,5],[6,7,8]]', output: '5', shape: 'optimal path through middle', note: '0→1→2→3→4→5→8? Try paths.' },
    { input: '[[0,1],[2,3]]', output: '3', shape: '2x2', note: 'Both paths include 3.' },
    { input: '[[0,5,10],[1,6,11],[2,7,8]]', output: '7', shape: 'skewed', note: '0→1→2→7→8, max is 7.' },
    { input: '[[1,2],[0,3]]', output: '3', shape: 'start not at 0', note: 'Start at (0,0)=1; answer depends on paths.' },
    { input: '[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]]', output: '15', shape: '4x4 increasing', note: 'Worst case: all cells needed.' },
  ],

  inputShapes: [
    'n=1 → return grid[0][0]',
    'Strictly increasing → answer is n²-1',
    'Multiple low-value paths → early connection',
    'Unique start = unique end → always n-1',
    'Duplicate values → process in any order at that height',
    'All same value → answer is that value',
    'Start has high value → answer at least that',
    'End has high value → answer at least that',
  ],

  subpatternDispatch: [
    { if: 'Need to find minimum threshold for connectivity', use: 'This subpattern.' },
    { if: 'Need shortest path with positive weights', use: 'dijkstra.' },
    { if: 'Need to find minimum spanning tree', use: 'kruskalMST.' },
    { if: 'Need largest island after flipping', use: 'makingALargeIsland.' },
  ],

  steps: [
    { id: 0, title: 'Sort Cells by Height', explanation: 'grid = [[0,1,2],[3,4,5],[6,7,8]]. Sorted cells: 0, 1, 2, 3, 4, 5, 6, 7, 8. DSU has 9 nodes, all inactive.', invariant: 'Cells are processed in increasing height order. Initially no cells are submerged.', state: { nodes: [0,1,2,3,4,5,6,7,8], parent: [0,1,2,3,4,5,6,7,8], rank: [0,0,0,0,0,0,0,0,0], action: 'Sorted 9 cells.' } },
    { id: 1, title: 'Activate Height 0', explanation: 'Cell (0,0) with height 0 is submerged. It is the start. Its neighbors (0,1) and (1,0) are not yet submerged. Only (0,0) is active.', invariant: 'Active cells form the current water level. Only cells with height ≤ current level are active.', state: { nodes: [0,1,2,3,4,5,6,7,8], parent: [0,1,2,3,4,5,6,7,8], rank: [0,0,0,0,0,0,0,0,0], action: 'Activate (0,0).' } },
    { id: 2, title: 'Activate Height 1', explanation: 'Cell (0,1) with height 1 is submerged. Its active neighbor (0,0) is unioned. Now (0,0) and (0,1) share root 0.', invariant: 'When a cell activates, it unions with all already-active neighbors.', state: { nodes: [0,1,2,3,4,5,6,7,8], parent: [0,0,2,3,4,5,6,7,8], rank: [1,0,0,0,0,0,0,0,0], action: 'Activate (0,1).' } },
    { id: 3, title: 'Continue to Height 4', explanation: 'Cells (1,0), (0,2), (1,1), (2,0), (2,1) activate in order. At height 4, cell (1,1) is unioned with (0,1), (1,0), (1,2). Both start and end are not yet connected.', invariant: 'The growing connected component includes all cells reachable from start at this height.', state: { nodes: [0,1,2,3,4,5,6,7,8], parent: [0,0,0,0,0,0,0,0,8], rank: [2,0,0,0,0,0,0,0,0], action: 'Heights 2-4 processed.' } },
    { id: 4, title: 'Height 4 — Connect', explanation: 'At height 4, cells form component containing start (0,0). Continue to height 4 to activate (1,1), (0,2), (2,0), (2,1). Start component: {0, 1, 2, 3, 4, 6, 7}.', invariant: 'start = find(0). end = find(8).', state: { nodes: [0,1,2,3,4,5,6,7,8], parent: [0,0,0,0,0,5,0,0,8], rank: [2,0,0,0,0,0,0,0,0], action: 'Component: {0,1,2,3,4,6,7}.' } },
    { id: 5, title: 'Find Answer', explanation: 'As cells activate up to height 4, the start component grows. When (2,1) activates at height 7 and connects to (2,2) at height 8, then end connects at height 8. Total minimum time is 8.', invariant: 'The answer is the first height where find(0) === find(8).', state: { nodes: [0,1,2,3,4,5,6,7,8], parent: [0,0,0,0,0,0,0,0,0], rank: [3,0,0,0,0,0,0,0,0], action: 'Answer: 8.', found: true } },
  ],

  javaCode: `import java.util.*;

class Solution {
    public int swimInWater(int[][] grid) {
        int n = grid.length, total = n * n;
        Integer[] order = new Integer[total];
        for (int i = 0; i < total; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> grid[a / n][a % n] - grid[b / n][b % n]);
        UnionFind uf = new UnionFind(total);
        boolean[] active = new boolean[total];
        int[][] dirs = {{-1,0},{1,0},{0,-1},{0,1}};
        for (int cell : order) {
            int r = cell / n, c = cell % n;
            active[cell] = true;
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                    int ncell = nr * n + nc;
                    if (active[ncell]) uf.union(cell, ncell);
                }
            }
            if (uf.find(0) == uf.find(total - 1)) return grid[r][c];
        }
        return -1;
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(order, ...);', note: 'Sort cells by height so they can be activated in order.' },
    { line: 'active[cell] = true;', note: 'Mark the cell as submerged at its height.' },
    { line: 'if (uf.find(0) == uf.find(total - 1)) return grid[r][c];', note: 'First time start and end connect, we have the answer.' },
  ],

  jsCode: `class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); this.rank = Array(n).fill(0); }
  find(x) { if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); return this.parent[x]; }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
    return true;
  }
}

function swimInWater(grid) {
  const n = grid.length, total = n * n;
  const cells = [];
  for (let i = 0; i < total; i++) cells.push([grid[Math.floor(i / n)][i % n], i]);
  cells.sort((a, b) => a[0] - b[0]);

  const uf = new UnionFind(total);
  const active = Array(total).fill(false);
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];

  for (const [height, cell] of cells) {
    const r = Math.floor(cell / n), c = cell % n;
    active[cell] = true;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
        const ncell = nr * n + nc;
        if (active[ncell]) uf.union(cell, ncell);
      }
    }
    if (uf.find(0) === uf.find(total - 1)) return height;
  }
  return -1;
}`,

  complexity: { time: 'O(n² log n)', space: 'O(n²)', aux: 'O(n²)', explanation: 'Sorting cells dominates. DSU operations are near O(1).' },
  bruteForce: { time: 'O(n² log n)', space: 'O(n²)', note: 'Dijkstra with minimax path also gives the same answer.' },
  commonMistakes: [
    { title: 'Processing cells in wrong order', detail: 'Cells must be processed in increasing height order.' },
    { title: 'Forgetting to mark cells active', detail: 'Only active cells can be unioned with their neighbors.' },
    { title: 'Checking end connectivity before processing all cells at a height', detail: 'A safer approach is to check after each cell activation.' },
  ],
  edgeCases: ['n = 1: answer is grid[0][0].', 'All cells same height: answer is that height.', 'Start height is the answer if start and end are adjacent.'],
  interviewQuestions: [
    { level: 'Hard', title: 'Swim in Rising Water', url: 'https://leetcode.com/problems/swim-in-rising-water/' },
    { level: 'Medium', title: 'Path With Minimum Effort', url: 'https://leetcode.com/problems/path-with-minimum-effort/' },
  ],
  quickRevision: ['Sort cells by height.', 'Activate in order.', 'Union with active neighbors.', 'First height where start and end connect.'],
};

attachImplementations(unionFindOptimized, {
  pseudocode: `FIND(x):
  IF parent[x] != x:
    parent[x] ← FIND(parent[x])
  RETURN parent[x]

UNION(x, y):
  rootX ← FIND(x)
  rootY ← FIND(y)
  IF rootX == rootY: RETURN false
  IF rank[rootX] < rank[rootY]: swap rootX, rootY
  parent[rootY] ← rootX
  IF rank[rootX] == rank[rootY]: rank[rootX]++
  RETURN true`,
  python: `class UnionFind:
  def __init__(self, size: int):
    self.parent = list(range(size))
    self.rank = [0] * size

  def find(self, node: int) -> int:
    if self.parent[node] != node:
      self.parent[node] = self.find(self.parent[node])
    return self.parent[node]

  def union(self, first: int, second: int) -> bool:
    root_a, root_b = self.find(first), self.find(second)
    if root_a == root_b:
      return False
    if self.rank[root_a] < self.rank[root_b]:
      root_a, root_b = root_b, root_a
    self.parent[root_b] = root_a
    if self.rank[root_a] == self.rank[root_b]:
      self.rank[root_a] += 1
    return True`,
  cpp: `#include <algorithm>
#include <vector>
using namespace std;

class UnionFind {
  vector<int> parent, rank;
public:
  UnionFind(int size) : parent(size), rank(size, 0) {
    for (int i = 0; i < size; i++) parent[i] = i;
  }

  int find(int node) {
    return parent[node] == node ? node : parent[node] = find(parent[node]);
  }

  bool unite(int a, int b) {
    a = find(a);
    b = find(b);
    if (a == b) return false;
    if (rank[a] < rank[b]) swap(a, b);
    parent[b] = a;
    if (rank[a] == rank[b]) rank[a]++;
    return true;
  }
};`,
});

attachImplementations(redundantConnection, {
  pseudocode: `initialize Union-Find for labels 1..N
FOR each edge (u, v):
  IF FIND(u) == FIND(v): RETURN edge
  UNION(u, v)
RETURN empty`,
  python: `class Solution:
  def findRedundantConnection(self, edges: list[list[int]]) -> list[int]:
    parent = list(range(len(edges) + 1))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    for left, right in edges:
      root_left, root_right = find(left), find(right)
      if root_left == root_right:
        return [left, right]
      parent[root_right] = root_left
    return []`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  vector<int> findRedundantConnection(vector<vector<int>>& edges) {
    vector<int> parent(edges.size() + 1);
    for (int i = 0; i < parent.size(); i++) parent[i] = i;
    for (auto& edge : edges) {
      int a = find(parent, edge[0]);
      int b = find(parent, edge[1]);
      if (a == b) return edge;
      parent[b] = a;
    }
    return {};
  }
};`,
});

attachImplementations(numberOfProvinces, {
  pseudocode: `parent[i] ← i for every city; components ← N
FOR i from 0 to N - 1:
  FOR j from i + 1 to N - 1:
    IF connected[i][j] == 1 AND UNION(i, j) succeeds: components--
RETURN components`,
  python: `class Solution:
  def findCircleNum(self, isConnected: list[list[int]]) -> int:
    n = len(isConnected)
    parent = list(range(n))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    components = n
    for row in range(n):
      for col in range(row + 1, n):
        if isConnected[row][col]:
          root_a, root_b = find(row), find(col)
          if root_a != root_b:
            parent[root_b] = root_a
            components -= 1
    return components`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  int findCircleNum(vector<vector<int>>& connected) {
    int n = connected.size(), components = n;
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int i = 0; i < n; i++) {
      for (int j = i + 1; j < n; j++) {
        if (connected[i][j]) {
          int a = find(parent, i);
          int b = find(parent, j);
          if (a != b) { parent[b] = a; components--; }
        }
      }
    }
    return components;
  }
};`,
});

attachImplementations(kruskalMST, {
  pseudocode: `sort edges by weight ascending
initialize DSU with N nodes
totalWeight ← 0; edgesUsed ← 0
FOR each edge (u, v, weight):
  IF UNION(u, v) succeeds:
    totalWeight += weight
    edgesUsed++
    IF edgesUsed == N - 1: BREAK
RETURN totalWeight if edgesUsed == N - 1, otherwise -1`,
  python: `class Solution:
  def minimumCost(self, n: int, edges: list[list[int]]) -> int:
    edges.sort(key=lambda edge: edge[2])
    parent = list(range(n))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    total_weight = 0
    edges_used = 0
    for u, v, weight in edges:
      root_u, root_v = find(u), find(v)
      if root_u != root_v:
        parent[root_v] = root_u
        total_weight += weight
        edges_used += 1
        if edges_used == n - 1:
          break
    return total_weight if edges_used == n - 1 else -1`,
  cpp: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  int minimumCost(int n, vector<vector<int>>& edges) {
    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    int totalWeight = 0, edgesUsed = 0;
    for (auto& edge : edges) {
      int a = find(parent, edge[0]);
      int b = find(parent, edge[1]);
      if (a != b) {
        parent[b] = a;
        totalWeight += edge[2];
        edgesUsed++;
        if (edgesUsed == n - 1) break;
      }
    }
    return edgesUsed == n - 1 ? totalWeight : -1;
  }
};`,
});

attachImplementations(accountsMerge, {
  pseudocode: `map each email to the first account index containing it
FOR each account:
  FOR each email in account:
    IF email already mapped: UNION(current account, mapped account)
    ELSE: map email to current account
group emails by FIND(account)
FOR each group:
  sort emails
  prepend account name from the group root
RETURN groups`,
  python: `class Solution:
  def accountsMerge(self, accounts: list[list[str]]) -> list[list[str]]:
    n = len(accounts)
    parent = list(range(n))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    email_to_account = {}
    for i, account in enumerate(accounts):
      for email in account[1:]:
        if email in email_to_account:
          root_a, root_b = find(i), find(email_to_account[email])
          if root_a != root_b:
            parent[root_b] = root_a
        else:
          email_to_account[email] = i
    groups = {}
    for email, account_index in email_to_account.items():
      root = find(account_index)
      groups.setdefault(root, []).append(email)
    result = []
    for root, emails in groups.items():
      emails.sort()
      result.append([accounts[root][0]] + emails)
    return result`,
  cpp: `#include <algorithm>
#include <string>
#include <vector>
#include <unordered_map>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) {
    int n = accounts.size();
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    unordered_map<string, int> emailToAccount;
    for (int i = 0; i < n; i++) {
      for (int j = 1; j < accounts[i].size(); j++) {
        const string& email = accounts[i][j];
        if (emailToAccount.count(email)) {
          int a = find(parent, i);
          int b = find(parent, emailToAccount[email]);
          if (a != b) parent[b] = a;
        } else {
          emailToAccount[email] = i;
        }
      }
    }
    unordered_map<int, vector<string>> groups;
    for (auto& [email, index] : emailToAccount) groups[find(parent, index)].push_back(email);
    vector<vector<string>> result;
    for (auto& [root, emails] : groups) {
      sort(emails.begin(), emails.end());
      vector<string> merged;
      merged.push_back(accounts[root][0]);
      merged.insert(merged.end(), emails.begin(), emails.end());
      result.push_back(merged);
    }
    return result;
  }
};`,
});

attachImplementations(satisfiabilityEquality, {
  pseudocode: `initialize DSU for 26 lowercase letters
FOR each equation with '==': UNION(first, last)
FOR each equation with '!=':
  IF FIND(first) == FIND(last): RETURN false
RETURN true`,
  python: `class Solution:
  def equationsPossible(self, equations: list[str]) -> bool:
    parent = list(range(26))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    for equation in equations:
      if equation[1] == '=':
        a = ord(equation[0]) - ord('a')
        b = ord(equation[3]) - ord('a')
        root_a, root_b = find(a), find(b)
        if root_a != root_b:
          parent[root_b] = root_a
    for equation in equations:
      if equation[1] == '!':
        a = ord(equation[0]) - ord('a')
        b = ord(equation[3]) - ord('a')
        if find(a) == find(b):
          return False
    return True`,
  cpp: `#include <string>
#include <vector>
#include <numeric>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  bool equationsPossible(vector<string>& equations) {
    vector<int> parent(26);
    iota(parent.begin(), parent.end(), 0);
    for (const string& equation : equations) {
      if (equation[1] == '=') {
        int a = equation[0] - 'a';
        int b = equation[3] - 'a';
        int rootA = find(parent, a);
        int rootB = find(parent, b);
        if (rootA != rootB) parent[rootB] = rootA;
      }
    }
    for (const string& equation : equations) {
      if (equation[1] == '!') {
        int a = equation[0] - 'a';
        int b = equation[3] - 'a';
        if (find(parent, a) == find(parent, b)) return false;
      }
    }
    return true;
  }
};`,
});

attachImplementations(smallestStringSwaps, {
  pseudocode: `initialize DSU for string indices
FOR each pair (a, b): UNION(a, b)
group indices by FIND(index)
FOR each group:
  sort indices
  collect and sort characters at those indices
  place sorted characters at sorted indices
RETURN result string`,
  python: `class Solution:
  def smallestStringWithSwaps(self, s: str, pairs: list[list[int]]) -> str:
    n = len(s)
    parent = list(range(n))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    for a, b in pairs:
      root_a, root_b = find(a), find(b)
      if root_a != root_b:
        parent[root_b] = root_a
    groups = {}
    for i in range(n):
      root = find(i)
      groups.setdefault(root, []).append(i)
    result = list(s)
    for indices in groups.values():
      chars = sorted(s[index] for index in indices)
      sorted_indices = sorted(indices)
      for position, char in zip(sorted_indices, chars):
        result[position] = char
    return ''.join(result)`,
  cpp: `#include <algorithm>
#include <string>
#include <vector>
#include <unordered_map>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  string smallestStringWithSwaps(string s, vector<vector<int>>& pairs) {
    int n = s.size();
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    for (auto& pair : pairs) {
      int a = find(parent, pair[0]);
      int b = find(parent, pair[1]);
      if (a != b) parent[b] = a;
    }
    unordered_map<int, vector<int>> groups;
    for (int i = 0; i < n; i++) groups[find(parent, i)].push_back(i);
    string result = s;
    for (auto& [root, indices] : groups) {
      vector<char> chars;
      for (int index : indices) chars.push_back(s[index]);
      sort(indices.begin(), indices.end());
      sort(chars.begin(), chars.end());
      for (int i = 0; i < indices.size(); i++) result[indices[i]] = chars[i];
    }
    return result;
  }
};`,
});

attachImplementations(networkConnected, {
  pseudocode: `IF edge count < N - 1: RETURN -1
initialize DSU; components ← N
FOR each connection (u, v):
  IF UNION(u, v) succeeds: components--
RETURN components - 1`,
  python: `class Solution:
  def makeConnected(self, n: int, connections: list[list[int]]) -> int:
    if len(connections) < n - 1:
      return -1
    parent = list(range(n))
    components = n
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    for a, b in connections:
      root_a, root_b = find(a), find(b)
      if root_a != root_b:
        parent[root_b] = root_a
        components -= 1
    return components - 1`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
public:
  int makeConnected(int n, vector<vector<int>>& connections) {
    if (connections.size() < n - 1) return -1;
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    int components = n;
    for (auto& connection : connections) {
      int a = find(parent, connection[0]);
      int b = find(parent, connection[1]);
      if (a != b) { parent[b] = a; components--; }
    }
    return components - 1;
  }
};`,
});

attachImplementations(similarStringGroups, {
  pseudocode: `initialize DSU with N strings; components ← N
FOR i from 0 to N - 1:
  FOR j from i + 1 to N - 1:
    IF similar(strs[i], strs[j]) AND UNION(i, j) succeeds: components--
RETURN components`,
  python: `class Solution:
  def numSimilarGroups(self, strs: list[str]) -> int:
    n = len(strs)
    parent = list(range(n))
    components = n
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    def is_similar(a: str, b: str) -> bool:
      if len(a) != len(b):
        return False
      differences = 0
      for char_a, char_b in zip(a, b):
        if char_a != char_b:
          differences += 1
          if differences > 2:
            return False
      return differences == 0 or differences == 2
    for i in range(n):
      for j in range(i + 1, n):
        if is_similar(strs[i], strs[j]):
          root_i, root_j = find(i), find(j)
          if root_i != root_j:
            parent[root_j] = root_i
            components -= 1
    return components`,
  cpp: `#include <string>
#include <vector>
using namespace std;

class Solution {
  int find(vector<int>& parent, int node) {
    return parent[node] == node ? node : parent[node] = find(parent, parent[node]);
  }
  bool isSimilar(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    int differences = 0;
    for (int i = 0; i < a.size(); i++) {
      if (a[i] != b[i]) {
        differences++;
        if (differences > 2) return false;
      }
    }
    return differences == 0 || differences == 2;
  }
public:
  int numSimilarGroups(vector<string>& strs) {
    int n = strs.size();
    vector<int> parent(n);
    for (int i = 0; i < n; i++) parent[i] = i;
    int components = n;
    for (int i = 0; i < n; i++) {
      for (int j = i + 1; j < n; j++) {
        if (isSimilar(strs[i], strs[j])) {
          int a = find(parent, i);
          int b = find(parent, j);
          if (a != b) { parent[b] = a; components--; }
        }
      }
    }
    return components;
  }
};`,
});

attachImplementations(regionsCutBySlashes, {
  pseudocode: `initialize DSU of size 4 * n² (4 sub-cells per cell: top=0, right=1, bottom=2, left=3)
FOR each cell (r, c):
  base ← (r * n + c) * 4
  IF ch == "/":
    UNION(base+0, base+3); UNION(base+1, base+2)
  ELSE IF ch == "\\":
    UNION(base+0, base+1); UNION(base+2, base+3)
  ELSE (blank):
    UNION all 4 sub-cells together
  IF r+1 < n: UNION(base+2, ((r+1) * n + c) * 4)
  IF c+1 < n: UNION(base+1, (r * n + c + 1) * 4 + 3)
count distinct roots`,
  python: `class Solution:
  def regionsBySlashes(self, grid: list[str]) -> int:
    n = len(grid)
    parent = list(range(n * n * 4))
    def find(node):
      if parent[node] != node:
        parent[node] = find(parent[node])
      return parent[node]
    def union(a, b):
      ra, rb = find(a), find(b)
      if ra != rb:
        parent[rb] = ra
    for r in range(n):
      for c in range(n):
        base = (r * n + c) * 4
        ch = grid[r][c]
        if ch == '/':
          union(base + 0, base + 3)
          union(base + 1, base + 2)
        elif ch == '\\\\':
          union(base + 0, base + 1)
          union(base + 2, base + 3)
        else:
          union(base + 0, base + 1)
          union(base + 1, base + 2)
          union(base + 2, base + 3)
        if r + 1 < n:
          union(base + 2, ((r + 1) * n + c) * 4 + 0)
        if c + 1 < n:
          union(base + 1, (r * n + c + 1) * 4 + 3)
    return sum(1 for i in range(n * n * 4) if find(i) == i)`,
  cpp: `#include <string>
#include <vector>
using namespace std;

class Solution {
  vector<int> parent;
  int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
  void unite(int a, int b) { a = find(a); b = find(b); if (a != b) parent[b] = a; }
public:
  int regionsBySlashes(vector<string>& grid) {
    int n = grid.size();
    parent.resize(n * n * 4);
    for (int i = 0; i < n * n * 4; i++) parent[i] = i;
    for (int r = 0; r < n; r++) {
      for (int c = 0; c < n; c++) {
        int base = (r * n + c) * 4;
        char ch = grid[r][c];
        if (ch == '/') { unite(base, base + 3); unite(base + 1, base + 2); }
        else if (ch == '\\\\') { unite(base, base + 1); unite(base + 2, base + 3); }
        else { unite(base, base + 1); unite(base + 1, base + 2); unite(base + 2, base + 3); }
        if (r + 1 < n) unite(base + 2, ((r + 1) * n + c) * 4);
        if (c + 1 < n) unite(base + 1, (r * n + c + 1) * 4 + 3);
      }
    }
    int regions = 0;
    for (int i = 0; i < n * n * 4; i++) if (find(i) == i) regions++;
    return regions;
  }
};`,
});

attachImplementations(makingALargeIsland, {
  pseudocode: `initialize DSU with sizes
FOR each cell that is 1: union with adjacent 1s
compute max existing island size
FOR each cell that is 0:
  collect distinct roots of adjacent 1s
  total = 1 + sum of component sizes for those roots
  max = max(max, total)
RETURN max`,
  python: `class Solution:
  def largestIsland(self, grid: list[list[int]]) -> int:
    n = len(grid)
    parent = list(range(n * n))
    size = [1] * (n * n)
    def find(x):
      if parent[x] != x:
        parent[x] = find(parent[x])
      return parent[x]
    def union(a, b):
      ra, rb = find(a), find(b)
      if ra == rb: return
      if size[ra] < size[rb]:
        ra, rb = rb, ra
      parent[rb] = ra
      size[ra] += size[rb]
    dirs = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    for r in range(n):
      for c in range(n):
        if grid[r][c] == 1:
          for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 1:
              union(r * n + c, nr * n + nc)
    best = 0
    for i in range(n * n):
      if grid[i // n][i % n] == 1:
        best = max(best, size[find(i)])
    for r in range(n):
      for c in range(n):
        if grid[r][c] == 0:
          roots = set()
          for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 1:
              roots.add(find(nr * n + nc))
          total = 1 + sum(size[root] for root in roots)
          best = max(best, total)
    return best`,
  cpp: `#include <vector>
#include <unordered_set>
using namespace std;

class Solution {
  vector<int> parent, size;
  int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
  void unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return;
    if (size[a] < size[b]) swap(a, b);
    parent[b] = a; size[a] += size[b];
  }
public:
  int largestIsland(vector<vector<int>>& grid) {
    int n = grid.size();
    parent.resize(n * n); size.assign(n * n, 1);
    for (int i = 0; i < n * n; i++) parent[i] = i;
    int dirs[4][2] = {{-1,0},{1,0},{0,-1},{0,1}};
    for (int r = 0; r < n; r++) for (int c = 0; c < n; c++) if (grid[r][c] == 1) {
      for (auto& d : dirs) {
        int nr = r + d[0], nc = c + d[1];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 1) {
          unite(r * n + c, nr * n + nc);
        }
      }
    }
    int best = 0;
    for (int i = 0; i < n * n; i++) if (grid[i / n][i % n] == 1) best = max(best, size[find(i)]);
    for (int r = 0; r < n; r++) for (int c = 0; c < n; c++) if (grid[r][c] == 0) {
      unordered_set<int> roots;
      for (auto& d : dirs) {
        int nr = r + d[0], nc = c + d[1];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 1) {
          roots.insert(find(nr * n + nc));
        }
      }
      int total = 1;
      for (int root : roots) total += size[root];
      best = max(best, total);
    }
    return best;
  }
};`,
});

attachImplementations(swimInRisingWater, {
  pseudocode: `sort cells by height
initialize DSU with all cells inactive
FOR each (height, cell) in sorted order:
  activate cell
  FOR each active neighbor: UNION(cell, neighbor)
  IF FIND(0) == FIND(n*n - 1): RETURN height
RETURN -1`,
  python: `class Solution:
  def swimInWater(self, grid: list[list[int]]) -> int:
    n = len(grid)
    total = n * n
    cells = sorted((grid[r][c], r, c) for r in range(n) for c in range(n))
    parent = list(range(total))
    active = [False] * total
    def find(x):
      if parent[x] != x:
        parent[x] = find(parent[x])
      return parent[x]
    def union(a, b):
      ra, rb = find(a), find(b)
      if ra != rb: parent[rb] = ra
    dirs = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    for height, r, c in cells:
      cell = r * n + c
      active[cell] = True
      for dr, dc in dirs:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n:
          ncell = nr * n + nc
          if active[ncell]:
            union(cell, ncell)
      if find(0) == find(total - 1):
        return height
    return -1`,
  cpp: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
  vector<int> parent;
  int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
public:
  int swimInWater(vector<vector<int>>& grid) {
    int n = grid.size(), total = n * n;
    vector<pair<int, int>> cells;
    for (int i = 0; i < total; i++) cells.push_back({grid[i / n][i % n], i});
    sort(cells.begin(), cells.end());
    parent.resize(total);
    for (int i = 0; i < total; i++) parent[i] = i;
    vector<bool> active(total, false);
    int dirs[4][2] = {{-1,0},{1,0},{0,-1},{0,1}};
    for (auto& [height, cell] : cells) {
      int r = cell / n, c = cell % n;
      active[cell] = true;
      for (auto& d : dirs) {
        int nr = r + d[0], nc = c + d[1];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
          int ncell = nr * n + nc;
          if (active[ncell]) {
            int ra = find(cell), rb = find(ncell);
            if (ra != rb) parent[rb] = ra;
          }
        }
      }
      if (find(0) == find(total - 1)) return height;
    }
    return -1;
  }
};`,
});

export const unionFindSubPatterns = [
  unionFindOptimized,
  redundantConnection,
  numberOfProvinces,
  kruskalMST,
  accountsMerge,
  satisfiabilityEquality,
  smallestStringSwaps,
  networkConnected,
  similarStringGroups,
  regionsCutBySlashes,
  makingALargeIsland,
  swimInRisingWater,
];

export const unionFindOverview = {
  id: 'union-find',
  title: 'Union Find',
  subtitle: 'Dynamic connectivity, disjoint sets, and equivalence classes',
  introduction:
    'Union Find (Disjoint Set Union, DSU) maintains a collection of disjoint sets and supports two operations: find(x) returns the representative of x\'s set, and union(a, b) merges the sets containing a and b. Path compression makes find nearly O(1) amortized, and union by rank or size keeps trees shallow. The pattern covers connectivity queries, cycle detection, component counting, equivalence grouping, MST construction, constraint satisfiability, and grid decompositions.',
  coreConcept: {
    what: 'A forest of rooted trees where each tree represents one set and the root is the set representative.',
    why: 'It answers "are these two elements connected?" and "merge these two groups" in near-constant amortized time, even when edges are added dynamically.',
    when: 'Connected components, cycle detection in undirected graphs, Kruskal\'s MST, equivalence grouping, network connectivity, constraint consistency, grid regions.',
  },
  whenToUse: [
    'The problem asks about connectivity or equivalence under dynamic additions.',
    'You need to detect cycles in an undirected graph.',
    'You need to count connected components or component sizes.',
    'You need to group items that share a transitive relation, such as shared emails or similar strings.',
    'You need to build a minimum spanning tree (Kruskal).',
    'You need to process grid cells whose regions are defined by diagonal walls or thresholds.',
  ],
  recognitionClues: [
    '"Connected components"', '"Redundant connection"', '"Friend circles / Number of provinces"',
    '"Accounts merge"', '"Equations are satisfiable"', '"Smallest string with swaps"',
    '"Minimum cost to connect all points"', '"Number of operations to make network connected"',
    '"Similar string groups"', '"Regions cut by slashes"', '"Making a large island"', '"Swim in rising water"',
  ],
  importantProperties: [
    'Path compression flattens trees on every find.',
    'Union by rank or size keeps tree height O(log N).',
    'Amortized operation time is O(α(N)) ≈ O(1).',
    'find(a) === find(b) is the exact connectivity test.',
    'union returns false exactly when the endpoints already share a component, which is the cycle condition.',
    'Counting nodes with parent[i] === i gives the number of components.',
  ],
  selectionGuide: [
    { question: 'Need to check if two nodes are connected?', answer: 'Call find(a) === find(b).' },
    { question: 'Need to count connected components?', answer: 'Start with N and decrement on every successful union, or count nodes with parent[i] === i.' },
    { question: 'Need to detect a cycle in an undirected graph?', answer: 'Process edges with union. If union returns false, the edge closes a cycle.' },
    { question: 'Need minimum cost to connect all nodes?', answer: 'Sort edges by weight and run Kruskal with DSU. Stop after N - 1 unions.' },
    { question: 'Need to group strings or emails by a transitive relation?', answer: 'Map items to indices, union related items, then group by root.' },
    { question: 'Need to check equality and inequality constraints?', answer: 'Two-pass DSU: union all equalities first, then check that no inequality connects nodes in the same component.' },
    { question: 'Need to rearrange characters within connected index groups?', answer: 'Union index pairs, group indices by root, sort indices and characters per group, and place them back.' },
    { question: 'Need to count redundant edges or minimum operations to connect a network?', answer: 'Count components and redundant edges. Answer is components - 1 if enough redundant edges exist.' },
    { question: 'Need to count regions in a grid split by diagonal slashes?', answer: 'Split each cell into 4 sub-cells, union internal and external edges, count roots.' },
    { question: 'Need the largest island after flipping one cell?', answer: 'Union adjacent 1s with size tracking, then try flipping each 0 and sum distinct adjacent component sizes.' },
    { question: 'Need minimum threshold to connect two cells?', answer: 'Sort cells by value, process in order, union with active neighbors, return first height where start and end connect.' },
  ],
  comparison: [
    { aspect: 'Union Find', when: 'Dynamic connectivity, component counting, cycle detection, MST, equivalence grouping', time: 'O(α(N)) per op', space: 'O(N)' },
    { aspect: 'BFS/DFS', when: 'Static connectivity, component traversal', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Topological Sort', when: 'Directed dependency ordering', time: 'O(V + E)', space: 'O(V)' },
  ],
  coverageMatrix: [
    { problem: 'Redundant Connection', family: 'Cycle detection', source: 'NeetCode, LeetCode Discuss' },
    { problem: 'Number of Provinces', family: 'Connected components', source: 'Striver, NeetCode, LeetCode Discuss' },
    { problem: 'Number of Connected Components', family: 'Connected components', source: 'NeetCode, LeetCode Discuss' },
    { problem: 'Accounts Merge', family: 'String mapping + DSU', source: 'Striver, NeetCode' },
    { problem: 'Satisfiability of Equality Equations', family: 'Equality/inequality constraints', source: 'NeetCode' },
    { problem: 'Smallest String With Swaps', family: 'Index groups + sorting', source: 'LeetCode Discuss' },
    { problem: 'Min Cost to Connect All Points', family: 'Kruskal MST', source: 'Striver, NeetCode' },
    { problem: 'Number of Operations to Make Network Connected', family: 'Components + redundant edges', source: 'NeetCode' },
    { problem: 'Similar String Groups', family: 'String equivalence classes', source: 'LeetCode Hard list' },
    { problem: 'Making A Large Island', family: 'Grid DSU with component sizes', source: 'LeetCode Hard list' },
    { problem: 'Swim in Rising Water', family: 'DSU with threshold / binary search', source: 'LeetCode Hard list' },
    { problem: 'Regions Cut By Slashes', family: 'Grid DSU with 4 sub-cells per cell', source: 'LeetCode Discuss' },
  ],
  advancedVariations: [
    { name: 'Grid DSU (Making A Large Island, Regions Cut By Slashes)', when: 'The graph is implicit on a 2D grid. Map each cell to an ID and union adjacent cells that belong together.', approach: 'Flatten the grid index: id = row * cols + col. Union valid neighbors. Component sizes come from union by size.', source: 'LeetCode Hard list' },
    { name: 'DSU with Threshold Processing (Swim in Rising Water)', when: 'Need the minimum threshold at which two cells become connected.', approach: 'Sort cells by value, activate in order, union with active neighbors, check connectivity.', source: 'LeetCode Hard list' },
    { name: 'Weighted Union-Find', when: 'Constraints involve differences such as value[a] - value[b] = d.', approach: 'Track a weight or potential from each node to its parent. find updates the potential along the path.', source: 'Advanced DSU template' },
    { name: 'Union by Size for Component Sizes', when: 'Need to know the size of each component, not just its root.', approach: 'Maintain a size array at roots. After union, size[root] is the total number of nodes in the component.', source: 'NeetCode DSU template, LeetCode Discuss' },
  ],
  commonMistakes: [
    { title: 'Forgetting path compression', detail: 'Without it, find degrades to O(N) in the worst case.' },
    { title: 'Forgetting union by rank or size', detail: 'Without balancing, adversarial unions can create a linked list.' },
    { title: 'Comparing parent[x] instead of find(x)', detail: 'Only roots are stable. Always compare find(x) and find(y).' },
    { title: 'Off-by-one indexing', detail: '1-indexed node labels require a DSU of size N + 1.' },
    { title: 'Using DSU for directed graphs', detail: 'DSU tracks undirected connectivity. Directed reachability is not an equivalence relation and requires BFS/DFS or topological sort.' },
    { title: 'Checking constraints in the wrong order', detail: 'For equality/inequality problems, union all equalities before checking inequalities.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
    { level: 'Medium', title: 'Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/' },
    { level: 'Medium', title: 'Number of Connected Components in an Undirected Graph', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
    { level: 'Hard', title: 'Accounts Merge', url: 'https://leetcode.com/problems/accounts-merge/' },
    { level: 'Medium', title: 'Satisfiability of Equality Equations', url: 'https://leetcode.com/problems/satisfiability-of-equality-equations/' },
    { level: 'Medium', title: 'Smallest String With Swaps', url: 'https://leetcode.com/problems/smallest-string-with-swaps/' },
    { level: 'Medium', title: 'Number of Operations to Make Network Connected', url: 'https://leetcode.com/problems/number-of-operations-to-make-network-connected/' },
    { level: 'Hard', title: 'Similar String Groups', url: 'https://leetcode.com/problems/similar-string-groups/' },
    { level: 'Hard', title: 'Making A Large Island', url: 'https://leetcode.com/problems/making-a-large-island/' },
    { level: 'Hard', title: 'Swim in Rising Water', url: 'https://leetcode.com/problems/swim-in-rising-water/' },
    { level: 'Medium', title: 'Regions Cut By Slashes', url: 'https://leetcode.com/problems/regions-cut-by-slashes/' },
    { level: 'Medium', title: 'Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
  ],
  quickRevision: [
    'parent[i] = i initially; rank/size = 0 or 1.',
    'find(x): compress path to root.',
    'union(a, b): attach lower rank/size under higher.',
    'find(a) === find(b) means same component.',
    'union returning false means cycle.',
    'Count roots for component count.',
    'Kruskal: sort edges, union, stop at N - 1.',
    'Equality constraints: union all ==, then check all !=.',
    'String grouping: map to indices, union, group by root.',
    'Network operations: components - 1 if enough redundant edges, else -1.',
    'Grid DSU: split each cell into sub-cells, union internal and external.',
    'Threshold DSU: sort cells by value, activate and union in order.',
  ],
};