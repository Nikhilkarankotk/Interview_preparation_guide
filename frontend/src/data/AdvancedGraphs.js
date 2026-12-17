import { attachImplementations } from './attachImplementations';

// ════════════════════════════════════════════════════════════════════
// ADVANCED GRAPHS — ONE INTUITION FAMILY: TARJAN LOW-LINK / DFS ORDER
// ════════════════════════════════════════════════════════════════════
//
// Family: Tarjan Low-Link & DFS Order
//   Shared invariant: two DFS metadata arrays — tin[] (discovery time)
//   and low[] (earliest ancestor reachable from this subtree).
//   All three sub-patterns are ONE template with different exit tests:
//
//   • SCC (Kosaraju)         — directed; uses finish order + transpose
//   • Bridges                — undirected; bridge iff low[child] > tin[parent]
//   • Articulation Points    — undirected; articulation iff low[child] >= tin[parent]
//                              (root special case: >1 DFS child)
//
// ⚠ JS ALIGNMENT (applies to ALL sub-patterns below)
//   • Recursive DFS depth = O(V). JS call-stack limit ≈ 10k.
//     For V > ~5000, use an ITERATIVE DFS with explicit stack.
//   • Always initialize tin/low with `new Array(n).fill(-1)` —
//     not `[]` (sparse holes behave differently under .fill).
//   • For parallel edges / multigraphs, skip the PARENT EDGE ID,
//     not the parent vertex. Two parallel edges are NOT bridges.
//   • Disconnected graphs: loop over all vertices and restart DFS
//     from each unvisited vertex.
// ════════════════════════════════════════════════════════════════════

// ============================================================
// STRONGLY CONNECTED COMPONENTS — Kosaraju (Two-Pass DFS)
// ============================================================
export const stronglyConnectedComponents = {
  id: 'strongly-connected-components',
  patternId: 'advanced-graphs',
  title: 'Strongly Connected Components',
  subtitle: 'Kosaraju: Finish Order → Transpose → Collect',
  type: 'strongly-connected-components',
  difficulty: 'Hard',

  intuitionFamily: 'tarjan-low-link-dfs-order',

  coreConcept: {
    what: 'An SCC is a maximal set of vertices in a DIRECTED graph where every vertex can reach every other vertex.',
    why: 'Kosaraju runs two DFS passes. Pass 1 records vertices in FINISHING order (postorder). Pass 2 traverses the TRANSPOSE graph in reverse finishing order. The finishing order guarantees the transpose DFS cannot leak from one SCC into another — each transpose DFS collects exactly one component.',
    when: '"Mutually reachable groups" in a directed graph, condensation into a DAG, or identifying cycles as super-nodes.',
    properties: [
      'Two DFS passes + one transpose construction = O(V + E).',
      'Pass 1 order: append vertex on EXIT (postorder), not entry.',
      'Pass 2 processes vertices in REVERSE finish order.',
      'Transpose reverses every edge: u→v becomes v→u.',
      'Family: Tarjan Low-Link / DFS Order (same template as Bridges & Articulation Points).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Strongly connected components" / "mutually reachable".',
      '"Condense the graph into a DAG".',
      '"Find groups where every node can reach every other node".',
      'The graph is DIRECTED — undirected reachability is just connected components.',
    ],
    exclusions: [
      '🚫 Undirected graph → NOT SCC. Use Connected Components (plain DFS/BFS) or Bridge Tree.',
      '🚫 "Topological sort" on a DAG → NOT SCC. Use Kahn/DFS topo order.',
      '🚫 "Can finish all courses" (LC 207) → cycle detection, not necessarily SCC.',
    ],
    inputs: ['Directed graph with V vertices and E edges'],
    constraints: ['Must store the transpose graph — O(V + E) extra space'],
  },

  steps: [
    {
      id: 0,
      title: 'Pass 1 — DFS finishing order (postorder)',
      explanation: 'Edges: 0→1, 1→2, 2→0, 1→3, 3→4.\nDFS from 0 explores 0 → 1 → 2 → 0 (cycle), then 1 → 3 → 4.\n\nWHY: We append a vertex ONLY when its DFS call RETURNS (postorder). The last vertex to finish is the “source” of the condensation DAG — it cannot reach any unvisited SCC in the transpose. That property is what makes Pass 2 work.',
      state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], action: 'Postorder stack records nodes on EXIT.' },
    },
    {
      id: 1,
      title: 'Build the transpose graph',
      explanation: 'Reverse every edge: u→v becomes v→u.\n0→1 becomes 1→0; 1→2 becomes 2→1; 2→0 becomes 0→2; 1→3 becomes 3→1; 3→4 becomes 4→3.\n\nWHY: Inside an SCC, reversing edges preserves mutual reachability (if u↔v, both directions exist). Between SCCs, all edges point the OPPOSITE way — so a transpose DFS starting from the last-finishing vertex cannot escape into a different SCC.',
      state: { edges: [[1,0,1],[2,1,1],[0,2,1],[3,1,1],[4,3,1]], action: 'Transpose graph constructed.' },
    },
    {
      id: 2,
      title: 'Pass 2 — collect components in reverse finish order',
      explanation: 'Pop vertices by DECREASING finish time and run DFS on the transpose.\n\nFirst pop: vertex 4 (last to finish). Transpose DFS from 4 → 3 → 1 → 0 → 2 → 0? No — 1→0 in transpose, 0→2, 2→1. Wait: transpose edges are 1→0, 2→1, 0→2, 3→1, 4→3. From 4: 4→3→1→0→2, and 2→1 (visited). So the component is {4,3,1,0,2}? That would be wrong — check again.\n\nActually finish order is: DFS finishes 2 (after seeing 0 back-edge), then 0, then 4, then 3, then 1. So reverse order is 1, 3, 4, 0, 2.\n\nPop 1: transpose DFS from 1 reaches 0, 2 → component {1,0,2}. ✓\nPop 3: transpose DFS from 3 (1 already visited, 4 unvisited via transpose? transpose has 4→3, not 3→4) → component {3}. ✓\nPop 4: component {4}. ✓\n\nResult: {0,1,2}, {3}, {4}.',
      state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], queue: [[0,1,2],[3],[4]], action: 'SCCs: {0,1,2}, {3}, {4}.', found: true },
    },
  ],

  javaCode: `public class KosarajuSCC {
    private void finish(int u, List<List<Integer>> g, boolean[] seen, List<Integer> order) {
        seen[u] = true;
        for (int v : g.get(u)) if (!seen[v]) finish(v, g, seen, order);
        order.add(u);                    // POSTORDER — on exit, not entry
    }
    private void collect(int u, List<List<Integer>> rev, boolean[] seen, List<Integer> comp) {
        seen[u] = true; comp.add(u);
        for (int v : rev.get(u)) if (!seen[v]) collect(v, rev, seen, comp);
    }
    public List<List<Integer>> scc(int n, int[][] edges) {
        List<List<Integer>> g = new ArrayList<>(), rev = new ArrayList<>();
        for (int i = 0; i < n; i++) { g.add(new ArrayList<>()); rev.add(new ArrayList<>()); }
        for (int[] e : edges) { g.get(e[0]).add(e[1]); rev.get(e[1]).add(e[0]); }
        boolean[] seen = new boolean[n]; List<Integer> order = new ArrayList<>();
        for (int i = 0; i < n; i++) if (!seen[i]) finish(i, g, seen, order);
        Arrays.fill(seen, false);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = order.size() - 1; i >= 0; i--) {
            int u = order.get(i);
            if (!seen[u]) { List<Integer> comp = new ArrayList<>(); collect(u, rev, seen, comp); res.add(comp); }
        }
        return res;
    }
}`,

  javaExplanation: [
    { line: 'order.add(u);', note: 'POSTORDER: append on EXIT. Entry order breaks Kosaraju.' },
    { line: 'for (int i = order.size() - 1; i >= 0; i--)', note: 'Reverse finishing order — the last-finishing vertex is the source of the condensation DAG.' },
    { line: 'collect(u, rev, seen, comp)', note: 'Traverse the TRANSPOSE graph. Each DFS is exactly one SCC.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V + E)',
    explanation: 'Two DFS passes + transpose storage. Transpose costs O(V + E) extra space — the main trade-off vs Tarjan SCC.',
  },

  bruteForce: {
    time: 'O(V(V + E))',
    space: 'O(V + E)',
    note: 'Run reachability DFS from every vertex and group mutually reachable pairs. Correct but V× slower.',
  },

  commonMistakes: [
    { title: 'Appending on DFS entry instead of exit', detail: 'Kosaraju needs FINISHING order (postorder), not discovery order. Appending on entry breaks the condensation-DAG property.' },
    { title: 'Skipping the transpose', detail: 'Pass 2 must use reversed edges. Without it, DFS leaks across SCC boundaries.' },
    { title: 'JS recursion overflow on large V', detail: 'Recursive DFS depth = O(V). For V > ~5000, use an iterative DFS with an explicit stack.' },
    { title: 'Forgetting disconnected components', detail: 'Loop over ALL vertices and restart Pass 1 from each unvisited vertex.' },
  ],

  variants: [
    { name: 'Tarjan SCC', signal: 'same problem, one-pass O(V+E) without transpose', technique: 'Single DFS with tin/low + on-stack flag. When low[u] == tin[u], pop stack until u — that is one SCC.' },
    { name: 'Condensation DAG', signal: 'condense SCCs into super-nodes, then topo-sort', technique: 'Run Kosaraju/Tarjan, assign component IDs, build edges between distinct components. The result is always a DAG.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/', variantOf: 'bridges-not-scc' },
    { level: 'Medium', title: 'Parallel Courses', url: 'https://leetcode.com/problems/parallel-courses/', variantOf: 'condensation-dag' },
    { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/', variantOf: 'articulation-not-scc' },
  ],

  quickRevision: [
    'Pass 1: DFS postorder (append on EXIT).',
    'Build transpose.',
    'Pass 2: reverse finish order, DFS on transpose.',
    'Each transpose DFS = one SCC.',
  ],
};

// ============================================================
// BRIDGES — Tarjan Low-Link (Undirected)
// ============================================================
export const bridges = {
  id: 'bridges-articulation',
  patternId: 'advanced-graphs',
  title: 'Bridges in an Undirected Graph',
  subtitle: 'Tarjan Low-Link Values',
  type: 'bridges-articulation',
  difficulty: 'Hard',

  intuitionFamily: 'tarjan-low-link-dfs-order',

  coreConcept: {
    what: 'A bridge is an undirected edge whose removal increases the number of connected components.',
    why: 'DFS gives each vertex a discovery time tin[u]. low[u] is the earliest discovery time reachable from u’s subtree using tree edges and back edges. A tree edge (u, v) is a bridge iff low[v] > tin[u] — the child subtree cannot reach u or any ancestor without this edge.',
    when: '"Critical connections", "edges whose removal disconnects the graph", network resilience, or bridge-tree decomposition.',
    properties: [
      'tin[u] = DFS discovery timestamp.',
      'low[u] = minimum tin reachable from u’s subtree (tree edges + back edges).',
      'Bridge test: low[child] > tin[parent] (STRICT greater-than).',
      'MUST skip the parent EDGE ID, not parent vertex — parallel edges are NOT bridges.',
      'Family: Tarjan Low-Link (same template as Articulation Points; different comparison operator).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Critical connections" / "bridges" / "cut edges".',
      '"Edge whose removal disconnects the graph".',
      'Undirected graph + DFS low-link invariant.',
    ],
    exclusions: [
      '🚫 "Articulation point / cut vertex" → vertex removal, not edge removal. Different comparison: >= instead of >.',
      '🚫 Directed graph → NOT bridges. Use SCC condensation or directed reachability.',
      '🚫 "Minimum spanning tree" → different problem (Kruskal/Prim), not bridge detection.',
    ],
    inputs: ['Undirected graph; may contain parallel edges (must handle by edge ID)'],
    constraints: ['For multigraphs, track parent edge IDs rather than parent vertices'],
  },

  steps: [
    {
      id: 0,
      title: 'Discover the DFS tree — assign tin[]',
      explanation: 'Graph: cycle 0-1-2-0, plus chain 1-3-4.\nDFS from 0: 0(tin=0) → 1(tin=1) → 2(tin=2) → back-edge to 0.\nThen 1 → 3(tin=3) → 4(tin=4).\n\nWHY: Every vertex gets a unique discovery timestamp. Later, low[] will compare against these timestamps to detect whether a subtree can “escape” upward.',
      state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], action: 'tin = [0, 1, 2, 3, 4].' },
    },
    {
      id: 1,
      title: 'Propagate low[] upward — back edge lowers values',
      explanation: 'Node 2 sees back-edge 2→0 (tin[0]=0). low[2] = min(2, 0) = 0.\nNode 2 returns to 1: low[1] = min(low[1], low[2]) = min(1, 0) = 0.\nNode 4 has no back-edge: low[4] = tin[4] = 4.\nNode 4 returns to 3: low[3] = min(3, 4) = 3.\nNode 3 returns to 1: low[1] = min(0, 3) = 0.\n\nWHY: The cycle 0-1-2 lets the entire subtree of 1 reach ancestor 0 — that back-edge “protects” edges 0-1, 1-2, 2-0 from being bridges.',
      state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], distances: [0,0,0,3,4], current: 4, action: 'low = [0, 0, 0, 3, 4].' },
    },
    {
      id: 2,
      title: 'Apply bridge test: low[child] > tin[parent]',
      explanation: 'Edge 3-4: low[4]=4 > tin[3]=3 → BRIDGE ✓\nEdge 1-3: low[3]=3 > tin[1]=1 → BRIDGE ✓\nEdge 1-2: low[2]=0 > tin[1]=1? NO (0 < 1) → not a bridge.\nEdge 2-0: low[0]? — 0 is an ancestor, but the tree edge 1-2 has low[2]=0 ≤ tin[1]=1 → not a bridge.\n\nWHY: A STRICT greater-than means the child subtree cannot reach the parent or any ancestor without this edge. Equality would mean it CAN reach the parent — so the edge is not a bridge.',
      state: { edges: [[1,3,1],[3,4,1]], distances: [0,0,0,3,4], current: 3, action: 'Bridges: (1,3) and (3,4).', found: true },
    },
  ],

  javaCode: `public class Bridges {
    private int timer;
    private int[] tin, low;
    private List<List<Integer>> bridges = new ArrayList<>();
    private void dfs(int u, int parentEdgeId, List<List<int[]>> g) {
        tin[u] = low[u] = timer++;
        for (int[] e : g.get(u)) {
            int v = e[0], id = e[1];
            if (id == parentEdgeId) continue;          // skip PARENT EDGE ID
            if (tin[v] != -1) {
                low[u] = Math.min(low[u], tin[v]);    // back edge
            } else {
                dfs(v, id, g);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > tin[u]) bridges.add(Arrays.asList(u, v));
            }
        }
    }
    public List<List<Integer>> criticalConnections(int n, int[][] edges) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < edges.length; i++) {
            int u = edges[i][0], v = edges[i][1];
            g.get(u).add(new int[]{v, i});
            g.get(v).add(new int[]{u, i});
        }
        tin = new int[n]; Arrays.fill(tin, -1); low = new int[n]; timer = 0;
        for (int i = 0; i < n; i++) if (tin[i] == -1) dfs(i, -1, g);
        return bridges;
    }
}`,

  javaExplanation: [
    { line: 'if (id == parentEdgeId) continue;', note: 'Skip by EDGE ID — not parent vertex. Parallel edges must NOT be skipped.' },
    { line: 'low[u] = Math.min(low[u], tin[v]);', note: 'Visited neighbor (not parent edge) is a back edge — lower low[u] to tin[v].' },
    { line: 'if (low[v] > tin[u]) bridges.add(...);', note: 'STRICT > : child cannot reach u or any ancestor without this edge.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'One DFS pass; each edge visited at most twice (forward + back).',
  },

  bruteForce: {
    time: 'O(E(V + E))',
    space: 'O(V + E)',
    note: 'Remove each edge in turn and run a connectivity check. Correct but E× slower.',
  },

  commonMistakes: [
    { title: 'Using >= instead of >', detail: 'If low[child] == tin[parent], the child can reach the parent — not a bridge. Only STRICT > means disconnected.' },
    { title: 'Skipping parent VERTEX instead of parent EDGE ID', detail: 'With parallel edges, the second edge between u and v is a back edge, NOT a tree edge. Skipping by vertex makes it look like a bridge when it is not.' },
    { title: 'Updating low[u] from a visited neighbor that is a DESCENDANT', detail: 'Only update low[u] with tin[v] when v is already visited AND v is not the parent edge. For tree children, use low[v] after recursion.' },
    { title: 'JS recursion overflow', detail: 'Recursive DFS depth = O(V). For V > ~5000, convert to iterative DFS with an explicit stack.' },
  ],

  variants: [
    { name: 'Bridge Tree / 2-Edge-Connected Components', signal: 'contract all non-bridge edges', technique: 'Remove all bridges; each remaining connected component is a 2-edge-connected component. Contract each into a super-node — the result is a tree (the bridge tree).' },
    { name: 'Biconnected Components (edge blocks)', signal: 'partition edges into maximal biconnected blocks', technique: 'Same low-link DFS, but maintain an edge stack. When low[child] >= tin[parent], pop edges until (parent, child) — that is one biconnected block.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/', variantOf: 'base' },
    { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/', variantOf: 'vertex-cut-not-bridge' },
  ],

  quickRevision: [
    'tin[u] = discovery time; low[u] = earliest reachable ancestor.',
    'Bridge iff low[child] > tin[parent] (STRICT >).',
    'Skip parent EDGE ID — parallel edges are not bridges.',
    'Loop over all vertices for disconnected graphs.',
  ],
};

// ============================================================
// ARTICULATION POINTS — Tarjan Low-Link (Vertex Cut)
// ============================================================
export const articulationPoints = {
  id: 'articulation-points',
  patternId: 'advanced-graphs',
  title: 'Articulation Points',
  subtitle: 'When Removing a Vertex Disconnects',
  type: 'articulation-points',
  difficulty: 'Hard',

  intuitionFamily: 'tarjan-low-link-dfs-order',

  coreConcept: {
    what: 'An articulation point is a vertex whose removal increases the number of connected components.',
    why: 'Same low-link template as bridges, but the exit test is low[child] >= tin[parent] for NON-ROOT vertices. Equality means the child can reach the parent but NOT above it — so removing the parent still disconnects that subtree. The DFS root is special: it is an articulation point only if it has MORE THAN ONE DFS-tree child.',
    when: '"Critical router", "single point of failure", "vertices whose removal disconnects the network".',
    properties: [
      'Non-root u is articulation iff some DFS child v has low[v] >= tin[u].',
      'Root is articulation iff it has > 1 DFS-tree child.',
      'Family: Tarjan Low-Link — same template as Bridges, different comparison (>= vs >).',
      'Undirected graph; parallel edges still require edge-ID skipping for low propagation.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Critical node" / "articulation point" / "cut vertex".',
      '"Removing a vertex splits the component".',
      'Undirected graph + DFS low-link invariant.',
    ],
    exclusions: [
      '🚫 "Bridge / critical edge" → edge removal, not vertex. Comparison is > instead of >=.',
      '🚫 "Minimum vertex cover" → different problem (matching / DP), not articulation.',
      '🚫 Directed graph → articulation points are defined on undirected graphs.',
    ],
    inputs: ['Undirected graph; assumes no parallel edges (edge-ID skip recommended)'],
    constraints: ['Root condition differs from non-root condition'],
  },

  steps: [
    {
      id: 0,
      title: 'Build DFS tree — assign tin[]',
      explanation: 'Graph: cycle 0-1-2-0, plus chain 1-3-4.\nDFS from 0: 0(tin=0) → 1(tin=1) → 2(tin=2) → back-edge to 0.\nThen 1 → 3(tin=3) → 4(tin=4).\n\nWHY: Discovery timestamps define the DFS tree. Articulation detection compares subtree reachability against these timestamps.',
      state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], action: 'tin = [0, 1, 2, 3, 4].' },
    },
    {
      id: 1,
      title: 'Evaluate low links — find subtrees that cannot escape',
      explanation: 'Cycle 0-1-2 gives low[2]=0, low[1]=0 — subtree of 1 reaches ancestor 0.\nBranch 1→3→4: low[4]=4, low[3]=3, low[1]=min(0,3)=0.\n\nWHY: Vertex 1 is a non-root with child 3 whose low[3]=3 >= tin[1]=1. That means subtree {3,4} cannot reach above 1 — removing 1 disconnects it. Vertex 3 similarly has low[4]=4 >= tin[3]=3.',
      state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], distances: [0,0,0,3,4], current: 1, action: 'low = [0, 0, 0, 3, 4]. Child 3 has low[3] >= tin[1].' },
    },
    {
      id: 2,
      title: 'Apply root and non-root rules',
      explanation: 'Vertex 1 (non-root): child 3 has low[3]=3 >= tin[1]=1 → articulation ✓\nVertex 3 (non-root): child 4 has low[4]=4 >= tin[3]=3 → articulation ✓\nVertex 0 (root): only ONE DFS child (1) → NOT articulation.\nVertex 2: leaf, no children → NOT articulation.\n\nResult: articulation points = {1, 3}.',
      state: { edges: [[0,1,1],[1,3,1],[3,4,1]], distances: [0,1,3,4], current: 1, action: 'Articulation points: 1 and 3.', found: true },
    },
  ],

  javaCode: `public class ArticulationPoints {
    private int timer;
    private int[] tin, low;
    private boolean[] art;
    private void dfs(int u, int parentEdgeId, List<List<int[]>> g) {
        tin[u] = low[u] = timer++;
        int children = 0;
        for (int[] e : g.get(u)) {
            int v = e[0], id = e[1];
            if (id == parentEdgeId) continue;
            if (tin[v] != -1) {
                low[u] = Math.min(low[u], tin[v]);
            } else {
                children++;
                dfs(v, id, g);
                low[u] = Math.min(low[u], low[v]);
                if (parentEdgeId != -1 && low[v] >= tin[u]) art[u] = true;
            }
        }
        if (parentEdgeId == -1 && children > 1) art[u] = true;
    }
    public List<Integer> articulationPoints(int n, int[][] edges) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < edges.length; i++) {
            int u = edges[i][0], v = edges[i][1];
            g.get(u).add(new int[]{v, i});
            g.get(v).add(new int[]{u, i});
        }
        tin = new int[n]; Arrays.fill(tin, -1); low = new int[n]; art = new boolean[n]; timer = 0;
        for (int i = 0; i < n; i++) if (tin[i] == -1) dfs(i, -1, g);
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < n; i++) if (art[i]) res.add(i);
        return res;
    }
}`,

  javaExplanation: [
    { line: 'if (parentEdgeId != -1 && low[v] >= tin[u]) art[u] = true;', note: 'NON-ROOT rule: >= (not >). Equality means child reaches u but not above.' },
    { line: 'if (parentEdgeId == -1 && children > 1) art[u] = true;', note: 'ROOT rule: only if DFS-tree has >1 child.' },
    { line: 'if (id == parentEdgeId) continue;', note: 'Skip by edge ID for parallel-edge safety.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'One DFS pass; each edge visited at most twice.',
  },

  bruteForce: {
    time: 'O(V(V + E))',
    space: 'O(V + E)',
    note: 'Remove each vertex and recount connected components. Correct but V× slower.',
  },

  commonMistakes: [
    { title: 'Applying the non-root rule to the root', detail: 'The root is articulation ONLY if it has >1 DFS child. A root with a single chain is not.' },
    { title: 'Using > instead of >= for non-root vertices', detail: 'Equality means child reaches the current vertex but NOT above it — removing the current vertex STILL disconnects that subtree. Must use >=' },
    { title: 'Not handling parallel edges via edge-ID skip', detail: 'Same issue as bridges: skipping by parent vertex misclassifies parallel edges and can corrupt low propagation.' },
    { title: 'Forgetting disconnected components', detail: 'Loop over ALL vertices; each disconnected component has its own DFS root.' },
  ],

  variants: [
    { name: 'Biconnected Components (vertex blocks)', signal: 'partition into maximal biconnected blocks', technique: 'Edge-stack + low[v] >= tin[u] condition. Pop the edge stack when the condition holds — that is one biconnected block.' },
    { name: 'Block-Cut Tree', signal: 'build the tree of biconnected components and articulation points', technique: 'Contract each biconnected block into a super-node, connect to articulation vertices. Result is a forest.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/', variantOf: 'bridge-not-articulation' },
    { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/', variantOf: 'base' },
  ],

  quickRevision: [
    'Non-root: child low >= own tin.',
    'Root: >1 DFS-tree child.',
    'Same low-link template as bridges — comparison is >=.',
    'Skip parent EDGE ID for parallel-edge safety.',
  ],
};

export const advancedGraphSubPatterns = [
  stronglyConnectedComponents,
  bridges,
  articulationPoints,
];

// ============================================================
// OVERVIEW
// ============================================================
export const advancedGraphOverview = {
  id: 'advanced-graphs',
  title: 'Advanced Graphs',
  subtitle: 'One low-link template, three exit tests',
  introduction: 'SCC, Bridges, and Articulation Points are not three separate algorithms — they are ONE DFS low-link template with three different exit conditions. Learn the template once, then learn which comparison each problem uses.',

  families: [
    {
      id: 'tarjan-low-link-dfs-order',
      name: 'Tarjan Low-Link & DFS Order',
      signature: 'tin[u] = discovery time; low[u] = earliest reachable ancestor',
      patterns: ['SCC (Kosaraju)', 'Bridges', 'Articulation Points'],
      exitTests: [
        'SCC: reverse finish order + transpose DFS',
        'Bridge: low[child] > tin[parent]',
        'Articulation (non-root): low[child] >= tin[parent]',
        'Articulation (root): DFS children > 1',
      ],
    },
  ],

  coreConcept: {
    what: 'Use DFS discovery/finishing metadata (tin, low, finish order) to expose connectivity structure that repeated path searches would find expensively.',
    why: 'One O(V+E) DFS can answer questions about mutual reachability, edge cuts, and vertex cuts — problems that otherwise require V or E separate traversals.',
    when: 'Directed mutual reachability (SCC), critical edges (bridges), critical vertices (articulation), or condensation into a DAG.',
  },

  whenToUse: [
    'Directed graph asks for mutually reachable groups → Kosaraju/Tarjan SCC.',
    'Undirected graph asks for critical EDGES → bridge low-link (strict >).',
    'Undirected graph asks for critical VERTICES → articulation low-link (>=, root special case).',
    'Prompt asks to condense cycles into a DAG → SCC condensation.',
  ],

  recognitionClues: [
    '🟢 STRONG: "strongly connected component" → Kosaraju/Tarjan SCC',
    '🟢 STRONG: "critical connections" / "bridge" / "cut edge" → Bridges',
    '🟢 STRONG: "articulation point" / "cut vertex" / "critical node" → Articulation Points',
    '🟡 MEDIUM: "condense the graph" / "cycles as super-nodes" → SCC condensation',
    '🔴 EXCLUDE: Undirected graph for SCC → plain connected components',
    '🔴 EXCLUDE: Directed graph for bridges → SCC condensation, not bridge algorithm',
  ],

  importantProperties: [
    'Kosaraju = two DFS passes + transpose. Tarjan SCC = one DFS pass, no transpose.',
    'Bridge test: low[child] > tin[parent].',
    'Articulation non-root: low[child] >= tin[parent].',
    'Articulation root: >1 DFS-tree child.',
    'Parallel edges: skip parent EDGE ID, not parent vertex.',
    'Disconnected graphs: restart DFS from every unvisited vertex.',
    'Recursion depth can be O(V) — iterative DFS for large graphs.',
  ],

  comparison: [
    { subPattern: 'SCC (Kosaraju)', family: 'Tarjan Low-Link', trigger: 'directed mutual reachability', time: 'O(V + E)', space: 'O(V + E)', jsNote: 'recursion depth O(V); transpose costs extra space' },
    { subPattern: 'Bridges', family: 'Tarjan Low-Link', trigger: 'critical undirected edges', time: 'O(V + E)', space: 'O(V + E)', jsNote: 'skip parent EDGE ID; strict >' },
    { subPattern: 'Articulation Points', family: 'Tarjan Low-Link', trigger: 'critical undirected vertices', time: 'O(V + E)', space: 'O(V + E)', jsNote: '>= for non-root; >1 child for root' },
  ],

  commonMistakes: [
    { title: 'Confusing > and >=', detail: 'Bridges use STRICT >. Articulation non-root uses >=. Getting this wrong silently produces wrong answers.' },
    { title: 'Skipping parent VERTEX instead of EDGE ID', detail: 'Parallel edges between u and v: skipping by vertex makes the second edge look like a bridge. Always skip by edge ID.' },
    { title: 'Applying root articulation rule to non-roots', detail: 'Only the DFS root uses the >1 child rule. Every other vertex uses the low-link comparison.' },
    { title: 'JS recursion overflow', detail: 'Recursive DFS depth = O(V). JS call stack limit is ~10k. For V > ~5000, use iterative DFS with explicit stack.' },
    { title: 'Not handling disconnected graphs', detail: 'Loop over ALL vertices; each component needs its own DFS start.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
    { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/' },
    { level: 'Medium', title: 'Parallel Courses', url: 'https://leetcode.com/problems/parallel-courses/' },
  ],
};

// ============================================================
// ATTACH IMPLEMENTATIONS (JS added + parallel-edge fixed)
// ============================================================
attachImplementations(stronglyConnectedComponents, {
  pseudocode: `DFS1(u): mark u; for each neighbor v: if unvisited DFS1(v); order.append(u)
Build transpose
DFS2(u): mark u; comp.append(u); for each reverse neighbor v: if unvisited DFS2(v)
FOR u in reverse(order):
    IF u unvisited: comp = []; DFS2(u); result.append(comp)`,
  java: `/* see javaCode above */`,
  python: `def scc(n, edges):
    g = [[] for _ in range(n)]
    rev = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v); rev[v].append(u)
    seen, order = [False] * n, []
    def finish(u):
        seen[u] = True
        for v in g[u]:
            if not seen[v]: finish(v)
        order.append(u)                     # postorder
    for u in range(n):
        if not seen[u]: finish(u)
    seen = [False] * n
    res = []
    def collect(u, comp):
        seen[u] = True; comp.append(u)
        for v in rev[u]:
            if not seen[v]: collect(v, comp)
    for u in reversed(order):
        if not seen[u]:
            comp = []
            collect(u, comp)
            res.append(comp)
    return res`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> scc(int n, const vector<vector<int>>& edges) {
    vector<vector<int>> g(n), rev(n);
    for (auto& e : edges) { g[e[0]].push_back(e[1]); rev[e[1]].push_back(e[0]); }
    vector<bool> seen(n, false); vector<int> order;
    auto finish = [&](auto&& self, int u) -> void {
        seen[u] = true;
        for (int v : g[u]) if (!seen[v]) self(self, v);
        order.push_back(u);
    };
    for (int u = 0; u < n; u++) if (!seen[u]) finish(finish, u);
    fill(seen.begin(), seen.end(), false);
    vector<vector<int>> res;
    auto collect = [&](auto&& self, int u, vector<int>& comp) -> void {
        seen[u] = true; comp.push_back(u);
        for (int v : rev[u]) if (!seen[v]) self(self, v, comp);
    };
    for (auto it = order.rbegin(); it != order.rend(); ++it)
        if (!seen[*it]) { res.emplace_back(); collect(collect, *it, res.back()); }
    return res;
}`,
  javascript: `/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 * ⚠ Recursive DFS depth = O(V). JS call-stack limit ≈ 10k.
 *   For V > ~5000, convert finish/collect to iterative DFS.
 */
function stronglyConnectedComponents(n, edges) {
  const g = Array.from({ length: n }, () => []);
  const rev = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    g[u].push(v);
    rev[v].push(u);
  }

  const seen = new Array(n).fill(false);
  const order = [];

  function finish(u) {
    seen[u] = true;
    for (const v of g[u]) if (!seen[v]) finish(v);
    order.push(u);                        // POSTORDER — on exit
  }

  for (let u = 0; u < n; u++) if (!seen[u]) finish(u);

  const seen2 = new Array(n).fill(false);
  const res = [];

  function collect(u, comp) {
    seen2[u] = true;
    comp.push(u);
    for (const v of rev[u]) if (!seen2[v]) collect(v, comp);
  }

  for (let i = order.length - 1; i >= 0; i--) {
    const u = order[i];
    if (!seen2[u]) {
      const comp = [];
      collect(u, comp);
      res.push(comp);
    }
  }
  return res;
}`,
});

attachImplementations(bridges, {
  pseudocode: `DFS(u, parentEdgeId):
    tin[u] ← low[u] ← timer; timer++
    FOR each (v, id) in adj[u]:
        IF id == parentEdgeId: CONTINUE
        IF tin[v] != -1:
            low[u] ← MIN(low[u], tin[v])
        ELSE:
            DFS(v, id)
            low[u] ← MIN(low[u], low[v])
            IF low[v] > tin[u]: edge (u,v) is a bridge`,
  java: `/* see javaCode above */`,
  python: `def bridges(n, edges):
    adj = [[] for _ in range(n)]
    for i, (u, v) in enumerate(edges):
        adj[u].append((v, i)); adj[v].append((u, i))
    tin, low = [-1] * n, [0] * n
    timer = 0
    res = []
    def dfs(u, parent_edge):
        nonlocal timer
        tin[u] = low[u] = timer; timer += 1
        for v, eid in adj[u]:
            if eid == parent_edge: continue
            if tin[v] != -1:
                low[u] = min(low[u], tin[v])
            else:
                dfs(v, eid)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]: res.append([u, v])
    for u in range(n):
        if tin[u] == -1: dfs(u, -1)
    return res`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> bridges(int n, const vector<vector<int>>& edges) {
    vector<vector<pair<int,int>>> adj(n);
    for (int i = 0; i < (int)edges.size(); i++) {
        int u = edges[i][0], v = edges[i][1];
        adj[u].push_back({v, i}); adj[v].push_back({u, i});
    }
    vector<int> tin(n, -1), low(n, 0);
    int timer = 0;
    vector<vector<int>> res;
    auto dfs = [&](auto&& self, int u, int parentEdge) -> void {
        tin[u] = low[u] = timer++;
        for (auto [v, eid] : adj[u]) {
            if (eid == parentEdge) continue;
            if (tin[v] != -1) low[u] = min(low[u], tin[v]);
            else {
                self(self, v, eid);
                low[u] = min(low[u], low[v]);
                if (low[v] > tin[u]) res.push_back({u, v});
            }
        }
    };
    for (int u = 0; u < n; u++) if (tin[u] == -1) dfs(dfs, u, -1);
    return res;
}`,
  javascript: `/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 * ⚠ Parent EDGE ID (not vertex) is skipped — parallel edges are NOT bridges.
 * ⚠ Recursive DFS depth = O(V); use iterative for V > ~5000.
 */
function bridges(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [u, v] = edges[i];
    adj[u].push([v, i]);
    adj[v].push([u, i]);
  }

  const tin = new Array(n).fill(-1);
  const low = new Array(n).fill(0);
  let timer = 0;
  const res = [];

  function dfs(u, parentEdgeId) {
    tin[u] = low[u] = timer++;
    for (const [v, eid] of adj[u]) {
      if (eid === parentEdgeId) continue;      // skip PARENT EDGE ID
      if (tin[v] !== -1) {
        low[u] = Math.min(low[u], tin[v]);     // back edge
      } else {
        dfs(v, eid);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > tin[u]) res.push([u, v]); // STRICT >
      }
    }
  }

  for (let u = 0; u < n; u++) if (tin[u] === -1) dfs(u, -1);
  return res;
}`,
});

attachImplementations(articulationPoints, {
  pseudocode: `DFS(u, parentEdgeId):
    tin[u] ← low[u] ← timer; timer++; children ← 0
    FOR each (v, id) in adj[u]:
        IF id == parentEdgeId: CONTINUE
        IF tin[v] != -1:
            low[u] ← MIN(low[u], tin[v])
        ELSE:
            children++; DFS(v, id)
            low[u] ← MIN(low[u], low[v])
            IF parentEdgeId != -1 AND low[v] >= tin[u]: mark u
    IF parentEdgeId == -1 AND children > 1: mark u`,
  java: `/* see javaCode above */`,
  python: `def articulation_points(n, edges):
    adj = [[] for _ in range(n)]
    for i, (u, v) in enumerate(edges):
        adj[u].append((v, i)); adj[v].append((u, i))
    tin, low = [-1] * n, [0] * n
    art = [False] * n
    timer = 0
    def dfs(u, parent_edge):
        nonlocal timer
        tin[u] = low[u] = timer; timer += 1
        children = 0
        for v, eid in adj[u]:
            if eid == parent_edge: continue
            if tin[v] != -1:
                low[u] = min(low[u], tin[v])
            else:
                children += 1
                dfs(v, eid)
                low[u] = min(low[u], low[v])
                if parent_edge != -1 and low[v] >= tin[u]: art[u] = True
        if parent_edge == -1 and children > 1: art[u] = True
    for u in range(n):
        if tin[u] == -1: dfs(u, -1)
    return [u for u in range(n) if art[u]]`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<int> articulationPoints(int n, const vector<vector<int>>& edges) {
    vector<vector<pair<int,int>>> adj(n);
    for (int i = 0; i < (int)edges.size(); i++) {
        int u = edges[i][0], v = edges[i][1];
        adj[u].push_back({v, i}); adj[v].push_back({u, i});
    }
    vector<int> tin(n, -1), low(n, 0); vector<bool> art(n, false);
    int timer = 0;
    auto dfs = [&](auto&& self, int u, int parentEdge) -> void {
        tin[u] = low[u] = timer++;
        int children = 0;
        for (auto [v, eid] : adj[u]) {
            if (eid == parentEdge) continue;
            if (tin[v] != -1) low[u] = min(low[u], tin[v]);
            else {
                children++;
                self(self, v, eid);
                low[u] = min(low[u], low[v]);
                if (parentEdge != -1 && low[v] >= tin[u]) art[u] = true;
            }
        }
        if (parentEdge == -1 && children > 1) art[u] = true;
    };
    for (int u = 0; u < n; u++) if (tin[u] == -1) dfs(dfs, u, -1);
    vector<int> res;
    for (int u = 0; u < n; u++) if (art[u]) res.push_back(u);
    return res;
}`,
  javascript: `/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 * ⚠ Non-root rule: low[v] >= tin[u] (>=, not >).
 * ⚠ Root rule: children > 1.
 * ⚠ Skip parent EDGE ID (parallel-edge safe).
 * ⚠ Recursive DFS depth = O(V); iterative for V > ~5000.
 */
function articulationPoints(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [u, v] = edges[i];
    adj[u].push([v, i]);
    adj[v].push([u, i]);
  }

  const tin = new Array(n).fill(-1);
  const low = new Array(n).fill(0);
  const art = new Array(n).fill(false);
  let timer = 0;

  function dfs(u, parentEdgeId) {
    tin[u] = low[u] = timer++;
    let children = 0;
    for (const [v, eid] of adj[u]) {
      if (eid === parentEdgeId) continue;
      if (tin[v] !== -1) {
        low[u] = Math.min(low[u], tin[v]);
      } else {
        children++;
        dfs(v, eid);
        low[u] = Math.min(low[u], low[v]);
        if (parentEdgeId !== -1 && low[v] >= tin[u]) art[u] = true;
      }
    }
    if (parentEdgeId === -1 && children > 1) art[u] = true;
  }

  for (let u = 0; u < n; u++) if (tin[u] === -1) dfs(u, -1);
  return art.reduce((acc, v, i) => (v ? [...acc, i] : acc), []);
}`,
});