import { attachImplementations } from './attachImplementations';

export const stronglyConnectedComponents = {
  id: 'strongly-connected-components',
  patternId: 'advanced-graphs',
  title: 'Strongly Connected Components',
  subtitle: 'Kosaraju: Finish Order, Reverse, Collect',
  type: 'strongly-connected-components',
  difficulty: 'Hard',
  coreConcept: {
    what: 'An SCC is a maximal group of vertices where every vertex can reach every other vertex in the directed group.',
    why: 'Kosaraju’s two passes use DFS finishing order to ensure the reverse-graph traversal collects exactly one component at a time.',
    when: 'Directed reachability groups, condensation DAGs, or identifying mutually dependent nodes.',
    properties: ['First DFS records vertices on exit.', 'Reverse all edges.', 'Process vertices in reverse finishing order.', 'Time O(V+E), space O(V+E).'],
  },
  patternRecognition: {
    clues: ['Directed graph asks for mutually reachable groups.', 'Condense cycles into a DAG.', 'Need to distinguish one-way reachability from mutual reachability.'],
    inputs: ['Directed graph with V vertices and E edges'],
    constraints: ['Kosaraju requires storing the reverse graph.'],
  },
  steps: [
    { id: 0, title: 'First DFS Finishing Order', explanation: 'For edges 0→1, 1→2, 2→0, 1→3, 3→4, DFS explores as deep as possible and appends nodes only when each call finishes. This produces a finishing-order stack.', state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], action: 'Finish-order DFS records nodes on exit.' } },
    { id: 1, title: 'Reverse Every Edge', explanation: 'Build the transpose graph by changing every edge u→v into v→u. Reachability groups remain the same internally, but edges between SCCs reverse direction.', state: { edges: [[1,0,1],[2,1,1],[0,2,1],[3,1,1],[4,3,1]], action: 'Construct the transposed graph.' } },
    { id: 2, title: 'Collect Components', explanation: 'Pop vertices by decreasing finish time and run DFS in the transpose. The cycle {0,1,2} is collected together; vertices 3 and 4 form singleton SCCs. Every vertex is visited once in this pass.', state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], queue: [[0,1,2],[3],[4]], action: 'SCCs: {0,1,2}, {3}, {4}.', found: true } },
  ],
  javaExplanation: [
    { line: 'dfs(node); order.add(node);', note: 'Append only after descendants finish; this is postorder.' },
    { line: 'reverseGraph[v].add(u);', note: 'The second pass traverses the graph transpose.' },
    { line: 'for (int i = order.size() - 1; i >= 0; i--)', note: 'Decreasing finish time prevents one SCC traversal from leaking into another.' },
  ],
  complexity: { time: 'O(V + E)', space: 'O(V + E)', aux: 'O(V)', explanation: 'Two DFS traversals and one transpose construction each process vertices and edges linearly.' },
  bruteForce: { time: 'O(V(V + E))', space: 'O(V)', note: 'Run reachability searches from every vertex and group mutually reachable pairs.' },
  commonMistakes: [
    { title: 'Append on DFS entry', detail: 'Kosaraju needs finishing/postorder times, not discovery order.' },
    { title: 'Skip the transpose', detail: 'The second traversal must use reversed edges to isolate SCCs.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
    { level: 'Hard', title: 'Parallel Courses', url: 'https://leetcode.com/problems/parallel-courses/' },
  ],
  quickRevision: ['DFS postorder.', 'Transpose graph.', 'Process reverse finish order.', 'Each transpose DFS is one SCC.'],
};
attachImplementations(stronglyConnectedComponents, {
  pseudocode: `DFS1(u): mark u; DFS every unvisited neighbor; append u on exit
Build reverse graph
DFS2(u): mark u; append u to current component; DFS reverse neighbors
FOR vertices in reverse finishing order:
    IF unvisited: run DFS2 and save that component`,
    java: `import java.util.*;

  class Solution {
    private void finish(int node, List<List<Integer>> graph, boolean[] seen, List<Integer> order) {
      seen[node] = true;
      for (int next : graph.get(node)) if (!seen[next]) finish(next, graph, seen, order);
      order.add(node);
    }
    private void collect(int node, List<List<Integer>> reverse, boolean[] seen, List<Integer> group) {
      seen[node] = true; group.add(node);
      for (int next : reverse.get(node)) if (!seen[next]) collect(next, reverse, seen, group);
    }
    public List<List<Integer>> stronglyConnectedComponents(int n, int[][] edges) {
      List<List<Integer>> graph = new ArrayList<>(), reverse = new ArrayList<>();
      for (int i = 0; i < n; i++) { graph.add(new ArrayList<>()); reverse.add(new ArrayList<>()); }
      for (int[] edge : edges) { graph.get(edge[0]).add(edge[1]); reverse.get(edge[1]).add(edge[0]); }
      boolean[] seen = new boolean[n]; List<Integer> order = new ArrayList<>();
      for (int i = 0; i < n; i++) if (!seen[i]) finish(i, graph, seen, order);
      Arrays.fill(seen, false); List<List<Integer>> result = new ArrayList<>();
      for (int i = order.size() - 1; i >= 0; i--) if (!seen[order.get(i)]) {
        List<Integer> group = new ArrayList<>(); collect(order.get(i), reverse, seen, group); result.add(group);
      }
      return result;
    }
  }`,
  python: `def strongly_connected_components(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    graph = [[] for _ in range(n)]
    reverse = [[] for _ in range(n)]
    for source, target in edges:
        graph[source].append(target)
        reverse[target].append(source)
    seen, order = [False] * n, []
    def finish(node):
        seen[node] = True
        for neighbor in graph[node]:
            if not seen[neighbor]: finish(neighbor)
        order.append(node)
    for node in range(n):
        if not seen[node]: finish(node)
    seen = [False] * n
    components = []
    def collect(node, component):
        seen[node] = True
        component.append(node)
        for neighbor in reverse[node]:
            if not seen[neighbor]: collect(neighbor, component)
    for node in reversed(order):
        if not seen[node]:
            component = []
            collect(node, component)
            components.append(component)
    return components`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> stronglyConnectedComponents(int n, const vector<vector<int>>& edges) {
    vector<vector<int>> graph(n), reverseGraph(n);
    for (const auto& edge : edges) { graph[edge[0]].push_back(edge[1]); reverseGraph[edge[1]].push_back(edge[0]); }
    vector<bool> seen(n, false);
    vector<int> order;
    auto finish = [&](auto&& self, int node) -> void {
        seen[node] = true;
        for (int next : graph[node]) if (!seen[next]) self(self, next);
        order.push_back(node);
    };
    for (int node = 0; node < n; node++) if (!seen[node]) finish(finish, node);
    fill(seen.begin(), seen.end(), false);
    vector<vector<int>> components;
    auto collect = [&](auto&& self, int node, vector<int>& component) -> void {
        seen[node] = true; component.push_back(node);
        for (int next : reverseGraph[node]) if (!seen[next]) self(self, next, component);
    };
    for (auto it = order.rbegin(); it != order.rend(); ++it) if (!seen[*it]) {
        components.emplace_back(); collect(collect, *it, components.back());
    }
    return components;
}`,
});

export const bridges = {
  id: 'bridges-articulation',
  patternId: 'advanced-graphs',
  title: 'Bridges in an Undirected Graph',
  subtitle: 'Tarjan Low-Link Values',
  type: 'bridges-articulation',
  difficulty: 'Hard',
  coreConcept: {
    what: 'A bridge is an edge whose removal increases the number of connected components.',
    why: 'DFS discovery times and low-link values tell whether a child subtree has any back edge reaching the parent or an ancestor.',
    when: 'Critical connections, network resilience, or finding edges that disconnect an undirected graph.',
    properties: ['tin[u] is DFS discovery time.', 'low[u] is the earliest discovery time reachable from u’s subtree using tree edges and at most one back edge.', 'Tree edge (u,v) is a bridge iff low[v] > tin[u].', 'Skip the parent edge by edge ID, not just parent vertex, to support parallel edges.'],
  },
  patternRecognition: {
    clues: ['Find critical connections whose removal disconnects the graph.', 'Undirected graph asks for bridges or articulation structure.', 'A DFS invariant compares subtree reachability to ancestor discovery time.'],
    inputs: ['Undirected graph; this implementation assumes no parallel edges'],
    constraints: ['For multigraphs, track parent edge IDs rather than parent vertices.'],
  },
  steps: [
    { id: 0, title: 'Discover the DFS Tree', explanation: 'Consider edges 0-1, 1-2, 2-0 forming a cycle, plus 1-3 and 3-4 as a chain. DFS assigns discovery times as it enters vertices.', state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], action: 'DFS discovery times: tin=[0,1,2,3,4].' } },
    { id: 1, title: 'Propagate Low Links', explanation: 'The back edge 2-0 lowers low[2] and low[1] to 0, so edges inside the cycle are not bridges. Node 4 has no back edge; low[4]=tin[4]=4.', state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], distances: [0,0,0,3,4], current: 4, action: 'low=[0,0,0,3,4].' } },
    { id: 2, title: 'Apply the Bridge Test', explanation: 'For tree edge 3-4, low[4]=4 > tin[3]=3, so it is a bridge. For 1-3, low[3]=3 > tin[1]=1, so it is also a bridge. The cycle edges fail the strict inequality.', state: { edges: [[1,3,1],[3,4,1]], distances: [0,0,0,3,4], current: 3, action: 'Bridges: (1,3) and (3,4).', found: true } },
  ],
  javaExplanation: [
    { line: 'low[node] = Math.min(low[node], low[next]);', note: 'After a DFS child returns, its reachable ancestor time can lower this node’s low-link.' },
    { line: 'if (low[next] > tin[node])', note: 'A strict greater-than means the child subtree cannot reach node or any ancestor without this edge.' },
  ],
  complexity: { time: 'O(V + E)', space: 'O(V + E)', aux: 'O(V)', explanation: 'One DFS traversal processes each vertex and edge a constant number of times.' },
  bruteForce: { time: 'O(E(V + E))', space: 'O(V + E)', note: 'Remove each edge in turn and run a connectivity traversal.' },
  commonMistakes: [
    { title: 'Use >= instead of >', detail: 'If low[child] equals tin[parent], a back edge reaches the parent, so the edge is not a bridge.' },
    { title: 'Treat every visited neighbor as a back edge', detail: 'The DFS parent edge must be skipped; otherwise low values collapse incorrectly.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
    { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/' },
  ],
  quickRevision: ['DFS timestamps tin.', 'Propagate low links.', 'Bridge iff low[child] > tin[parent].', 'Handle disconnected components.'],
};
attachImplementations(bridges, {
  pseudocode: `DFS(u, parent):
    tin[u] ← low[u] ← timer; timer++
    FOR each neighbor v:
        IF v == parent: CONTINUE
        IF v visited: low[u] ← MIN(low[u], tin[v])
        ELSE:
            DFS(v, u)
            low[u] ← MIN(low[u], low[v])
            IF low[v] > tin[u]: edge (u,v) is a bridge`,
        java: `import java.util.*;

      class Solution {
        private int timer;
        private int[] discovery, low;
        private List<List<Integer>> result;
        private void dfs(int node, int parent, List<List<Integer>> graph) {
          discovery[node] = low[node] = timer++;
          for (int next : graph.get(node)) {
            if (next == parent) continue;
            if (discovery[next] != -1) low[node] = Math.min(low[node], discovery[next]);
            else {
              dfs(next, node, graph);
              low[node] = Math.min(low[node], low[next]);
              if (low[next] > discovery[node]) result.add(Arrays.asList(node, next));
            }
          }
        }
        public List<List<Integer>> criticalConnections(int n, List<List<Integer>> connections) {
          List<List<Integer>> graph = new ArrayList<>();
          for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
          for (List<Integer> edge : connections) {
            graph.get(edge.get(0)).add(edge.get(1)); graph.get(edge.get(1)).add(edge.get(0));
          }
          timer = 0; discovery = new int[n]; Arrays.fill(discovery, -1); low = new int[n]; result = new ArrayList<>();
          for (int i = 0; i < n; i++) if (discovery[i] == -1) dfs(i, -1, graph);
          return result;
        }
      }`,
  python: `def critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:
    graph = [[] for _ in range(n)]
    for left, right in connections:
        graph[left].append(right)
        graph[right].append(left)
    discovery = [-1] * n
    low = [0] * n
    bridges = []
    timer = 0
    def dfs(node, parent):
        nonlocal timer
        discovery[node] = low[node] = timer
        timer += 1
        for neighbor in graph[node]:
            if neighbor == parent:
                continue
            if discovery[neighbor] != -1:
                low[node] = min(low[node], discovery[neighbor])
            else:
                dfs(neighbor, node)
                low[node] = min(low[node], low[neighbor])
                if low[neighbor] > discovery[node]:
                    bridges.append([node, neighbor])
    for node in range(n):
        if discovery[node] == -1:
            dfs(node, -1)
    return bridges`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
    int timer = 0;
    vector<int> discovery, low;
    vector<vector<int>> answer;
    void dfs(int node, int parent, const vector<vector<int>>& graph) {
        discovery[node] = low[node] = timer++;
        for (int next : graph[node]) {
            if (next == parent) continue;
            if (discovery[next] != -1) low[node] = min(low[node], discovery[next]);
            else {
                dfs(next, node, graph);
                low[node] = min(low[node], low[next]);
                if (low[next] > discovery[node]) answer.push_back({node, next});
            }
        }
    }
public:
    vector<vector<int>> criticalConnections(int n, vector<vector<int>>& connections) {
        vector<vector<int>> graph(n);
        for (auto& edge : connections) { graph[edge[0]].push_back(edge[1]); graph[edge[1]].push_back(edge[0]); }
        timer = 0; answer.clear(); discovery.assign(n, -1); low.assign(n, 0);
        for (int node = 0; node < n; node++) if (discovery[node] == -1) dfs(node, -1, graph);
        return answer;
    }
};`,
});

export const articulationPoints = {
  id: 'articulation-points',
  patternId: 'advanced-graphs',
  title: 'Articulation Points',
  subtitle: 'When Removing a Vertex Disconnects',
  type: 'articulation-points',
  difficulty: 'Hard',
  coreConcept: {
  what: 'An articulation point is a vertex whose removal increases the number of connected components.',
  why: 'Low-link values show whether a child subtree has a back edge to an ancestor that bypasses the current vertex.',
  when: 'Find critical routers, junctions, or vertices whose failure disconnects an undirected network.',
  properties: ['For non-root u, u is articulation if a DFS child v has low[v] >= tin[u].', 'A DFS root is articulation only if it has more than one DFS-tree child.', 'Time O(V+E), space O(V+E).'],
  },
  patternRecognition: {
  clues: ['"Critical node" or single point of failure.', 'Removing a vertex may split a connected component.', 'The graph is undirected and DFS low-link values are useful.'],
  inputs: ['Undirected graph; assumes no parallel edges'],
  constraints: ['Root condition differs from the non-root condition.'],
  },
  steps: [
  { id: 0, title: 'Build DFS Tree', explanation: 'In graph 0-1, 1-2, 2-0, 1-3, 3-4, DFS discovers 0→1→2, then explores the branch 1→3→4. Discovery times are assigned on entry.', state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], visited: [true,true,true,true,true], action: 'DFS discovery order recorded.' } },
  { id: 1, title: 'Evaluate Low Links', explanation: 'The cycle 0-1-2 lets the first subtree reach ancestor 0. The branch through 3 cannot reach above 1; low[3]=3 and low[4]=4. Vertex 1 separates that branch from the cycle.', state: { edges: [[0,1,1],[1,2,1],[2,0,1],[1,3,1],[3,4,1]], distances: [0,0,0,3,4], current: 1, action: 'Child 3 has low[3] >= tin[1].' } },
  { id: 2, title: 'Apply Root and Non-Root Rules', explanation: 'Vertex 1 is a non-root with child 3 whose low-link cannot reach an ancestor of 1, so it is an articulation point. Root 0 has only one DFS child and is not one. Vertex 3 is also an articulation point because child 4 cannot bypass it.', state: { edges: [[0,1,1],[1,3,1],[3,4,1]], distances: [0,1,3,4], current: 1, action: 'Articulation points: 1 and 3.', found: true } },
  ],
  pseudocode: `DFS(u, parent):
  tin[u] ← low[u] ← timer; timer++; childCount ← 0
  FOR each neighbor v:
    IF v == parent: CONTINUE
    IF v visited: low[u] ← MIN(low[u], tin[v])
    ELSE:
      childCount++; DFS(v, u); low[u] ← MIN(low[u], low[v])
      IF parent exists AND low[v] >= tin[u]: mark u articulation
  IF parent is null AND childCount > 1: mark u articulation`,
  implementations: {
  java: `import java.util.*;

class Solution {
  private int timer;
  private int[] discovery, low;
  private boolean[] articulation;
  private void dfs(int node, int parent, List<List<Integer>> graph) {
    discovery[node] = low[node] = timer++;
    int children = 0;
    for (int next : graph.get(node)) {
      if (next == parent) continue;
      if (discovery[next] != -1) low[node] = Math.min(low[node], discovery[next]);
      else {
        children++;
        dfs(next, node, graph);
        low[node] = Math.min(low[node], low[next]);
        if (parent != -1 && low[next] >= discovery[node]) articulation[node] = true;
      }
    }
    if (parent == -1 && children > 1) articulation[node] = true;
  }
  public List<Integer> articulationPoints(int n, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
    for (int[] edge : edges) { graph.get(edge[0]).add(edge[1]); graph.get(edge[1]).add(edge[0]); }
    timer = 0; discovery = new int[n]; Arrays.fill(discovery, -1); low = new int[n]; articulation = new boolean[n];
    for (int i = 0; i < n; i++) if (discovery[i] == -1) dfs(i, -1, graph);
    List<Integer> result = new ArrayList<>();
    for (int i = 0; i < n; i++) if (articulation[i]) result.add(i);
    return result;
  }
}`,
  python: `def articulation_points(n: int, edges: list[tuple[int, int]]) -> list[int]:
  graph = [[] for _ in range(n)]
  for left, right in edges:
    graph[left].append(right); graph[right].append(left)
  discovery, low = [-1] * n, [0] * n
  points, timer = set(), 0
  def dfs(node, parent):
    nonlocal timer
    discovery[node] = low[node] = timer
    timer += 1
    children = 0
    for neighbor in graph[node]:
      if neighbor == parent: continue
      if discovery[neighbor] != -1:
        low[node] = min(low[node], discovery[neighbor])
      else:
        children += 1
        dfs(neighbor, node)
        low[node] = min(low[node], low[neighbor])
        if parent != -1 and low[neighbor] >= discovery[node]:
          points.add(node)
    if parent == -1 and children > 1:
      points.add(node)
  for node in range(n):
    if discovery[node] == -1: dfs(node, -1)
  return sorted(points)`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
  int timer;
  vector<int> discovery, low;
  vector<bool> point;
  void dfs(int node, int parent, const vector<vector<int>>& graph) {
    discovery[node] = low[node] = timer++;
    int children = 0;
    for (int next : graph[node]) {
      if (next == parent) continue;
      if (discovery[next] != -1) low[node] = min(low[node], discovery[next]);
      else {
        children++;
        dfs(next, node, graph);
        low[node] = min(low[node], low[next]);
        if (parent != -1 && low[next] >= discovery[node]) point[node] = true;
      }
    }
    if (parent == -1 && children > 1) point[node] = true;
  }
public:
  vector<int> articulationPoints(int n, vector<vector<int>>& edges) {
    vector<vector<int>> graph(n);
    for (auto& edge : edges) { graph[edge[0]].push_back(edge[1]); graph[edge[1]].push_back(edge[0]); }
    timer = 0; discovery.assign(n, -1); low.assign(n, 0); point.assign(n, false);
    for (int node = 0; node < n; node++) if (discovery[node] == -1) dfs(node, -1, graph);
    vector<int> result;
    for (int node = 0; node < n; node++) if (point[node]) result.push_back(node);
    return result;
  }
};`,
  },
  javaExplanation: [
  { line: 'if (parent != -1 && low[next] >= discovery[node])', note: 'For a non-root, a child unable to reach a strict ancestor makes this node a separator.' },
  { line: 'if (parent == -1 && children > 1)', note: 'The DFS root is special: it must split into at least two DFS-tree branches.' },
  ],
  complexity: { time: 'O(V + E)', space: 'O(V + E)', aux: 'O(V)', explanation: 'One DFS traversal processes each vertex and edge a constant number of times.' },
  bruteForce: { time: 'O(V(V + E))', space: 'O(V + E)', note: 'Remove each vertex and recount connected components.' },
  commonMistakes: [
  { title: 'Apply the non-root rule to the root', detail: 'The root is articulation only when it has more than one DFS child.' },
  { title: 'Use > instead of >= for non-root vertices', detail: 'Equality means the child can reach the current vertex but not above it; removing the current vertex still disconnects that child subtree.' },
  ],
  interviewQuestions: [
  { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
  { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/' },
  ],
  quickRevision: ['Track tin and low.', 'Non-root: child low >= own tin.', 'Root: more than one DFS child.', 'Process disconnected components.'],
};

export const advancedGraphSubPatterns = [stronglyConnectedComponents, bridges, articulationPoints];

export const advancedGraphOverview = {
  id: 'advanced-graphs',
  title: 'Advanced Graphs',
  subtitle: 'Connectivity structure and critical edges',
  introduction: 'Advanced graph problems often ask for structure hidden inside reachability: mutually reachable components, edges whose removal disconnects a network, or a condensed DAG of components.',
  coreConcept: {
    what: 'Use DFS order and low-link invariants to expose cycles, components, and graph fragility.',
    why: 'Carefully chosen discovery/finishing metadata lets one traversal answer questions that repeated path searches would solve expensively.',
    when: 'Directed mutual reachability, critical links, or graph decomposition.',
  },
  whenToUse: ['Find strongly connected components in a directed graph.', 'Find bridges in an undirected network.', 'The prompt asks for critical connections or condensation into a DAG.'],
  recognitionClues: ['"Strongly connected component"', '"Critical connections" / "bridge"', 'A DFS timestamp or finishing-order invariant'],
  importantProperties: ['Kosaraju performs two DFS passes and uses the transpose.', 'Bridge detection uses low[child] > tin[parent].', 'Run DFS from every unvisited vertex for disconnected graphs.', 'Recursion stack can be O(V) on a long chain.'],
  comparison: [
    { aspect: 'Kosaraju SCC', when: 'Mutual reachability groups', time: 'O(V + E)', space: 'O(V + E)' },
    { aspect: 'Low-Link DFS', when: 'SCCs and cut vertices/edges', time: 'O(V + E)', space: 'O(V + E)' },
  ],
  commonMistakes: [
    { title: 'Confuse directed and undirected invariants', detail: 'SCC algorithms apply to directed graphs; bridge low-link logic here is for undirected graphs.' },
    { title: 'Miss disconnected components', detail: 'Start DFS from every still-unvisited vertex.' },
  ],
  interviewQuestions: [
    { level: 'Hard', title: 'Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
    { level: 'Hard', title: 'Minimum Number of Days to Disconnect Island', url: 'https://leetcode.com/problems/minimum-number-of-days-to-disconnect-island/' },
  ],
};
