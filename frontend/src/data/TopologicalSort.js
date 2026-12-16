import { attachImplementations } from './attachImplementations';

// ============================================================
// KAHN'S ALGORITHM — BFS / In-Degree
// ============================================================
export const kahnsAlgorithm = {
  id: 'kahns-algorithm',
  patternId: 'topological-sort',
  title: "Kahn's Algorithm",
  subtitle: 'BFS / In-Degree',
  type: 'kahns-algorithm',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph section: Topological Sort (DFS + Kahn), G-24 Course Schedule I/II',
    neetcode: 'Graph category: Course Schedule, Course Schedule II',
    leetcodeDiscuss: 'Kahn base template; 5-variation table: base, Course I, Course II, Safe Nodes, Alien Dictionary',
    designGurus: 'Pattern 16: Topological Sort',
  },

  coreConcept: {
    what: 'A linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge U -> V, U appears before V.',
    why: 'Kahn\'s algorithm repeatedly removes nodes with in-degree 0. A node is safe to remove exactly when every prerequisite pointing into it has already been removed.',
    when: 'Course scheduling, build systems, task dependencies, package resolution.',
    properties: [
      'Requires a DAG. If a cycle exists, no topological order exists.',
      'Uses a queue and an in-degree array.',
      'If the final order does not contain all nodes, a cycle exists.',
      'The queue may contain multiple valid choices; that is why the output is not unique unless you enforce uniqueness.',
    ],
  },

  intuition: {
    triggerWords: [
      'course schedule',
      'prerequisite',
      'task dependency',
      'build order',
      'valid ordering',
      'can finish all',
      'directed edge U -> V means U before V',
    ],
    inputShape: 'n nodes plus a list of directed prerequisite pairs [course, prerequisite] or [from, to].',
    outputShape: 'An order array, a boolean validity result, or a count of processed nodes.',
    whyNaiveFails: 'Trying permutations is O(V!), and checking only local adjacency misses global cycles. The in-degree invariant lets you process every node exactly once.',
    invariant: 'At every iteration, the queue contains exactly the unprocessed nodes whose current in-degree is 0. The result contains nodes already removed in a valid topological order.',
    mentalModel: 'Peel the DAG from the sources inward. Every time you remove a node, its outgoing edges are deleted and the targets lose one prerequisite.',
  },

  patternRecognition: {
    clues: [
      '"Course Schedule".',
      '"Task dependencies".',
      '"Ordering tasks where some must happen before others".',
      '"Return any valid order".',
      '"If it is impossible, return empty".',
    ],
    inputs: ['Number of nodes', 'List of directed edges', 'Optional: source or terminal nodes'],
    constraints: ['O(V + E) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Is the graph directed? If no, this is not topological sort.',
      'Is a valid ordering required, or only cycle validity?',
      'If ordering is required, is any order acceptable, lexicographically smallest, unique, or level-grouped?',
      'If the graph is not given explicitly, what are the nodes and what creates an edge?',
    ],
  },

  subpatternDispatch: [
    { if: 'Need any valid topological order', use: 'This subpattern: Kahn\'s algorithm.' },
    { if: 'Need only to know whether a valid order exists', use: 'cycleDetection.' },
    { if: 'Need the lexicographically smallest order', use: 'lexicographicalOrder.' },
    { if: 'Need minimum parallel rounds or longest dependency chain', use: 'parallelCourses.' },
    { if: 'Need nodes that never enter a cycle', use: 'eventualSafeNodes with reversed edges.' },
    { if: 'Need to verify that the order is unique', use: 'uniqueTopologicalOrder.' },
    { if: 'Need shortest or longest path in a weighted DAG', use: 'dagShortestPath after topological order.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Initialize In-Degrees',
      explanation: 'Graph: 0->1, 0->2, 1->3, 2->3. Compute the in-degree of each node. Node 0 has 0; node 1 has 1; node 2 has 1; node 3 has 2. WHY: in-degree is the number of unmet prerequisites. A node with in-degree 0 has no unmet prerequisite and can start.',
      invariant: 'queue contains exactly the nodes whose current in-degree is 0; result is empty.',
      state: { inDegree: [0, 1, 1, 2], queue: [0], result: [], current: null, action: 'In-degrees: [0,1,1,2]. Queue: [0].' },
    },
    {
      id: 1,
      title: 'Process Node 0',
      explanation: 'Pop 0 and append it to the result. Its outgoing edges are 0->1 and 0->2. Decrement in-degree of 1 and 2 from 1 to 0. Both become available, so the queue becomes [1, 2]. WHY: removing 0 satisfies one prerequisite for each of its neighbors.',
      invariant: 'Every edge from the processed set to the unprocessed set has already been accounted for; the queue still holds all zero-in-degree nodes.',
      state: { inDegree: [0, 0, 0, 2], queue: [1, 2], result: [0], current: 0, action: 'Pop 0. Queue: [1, 2].' },
    },
    {
      id: 2,
      title: 'Process Node 1',
      explanation: 'Pop 1 and append it to the result. Its only outgoing edge is 1->3. Decrement node 3 from 2 to 1. It is not 0 yet, so node 3 is not queued. WHY: node 3 still has one unmet prerequisite, namely node 2.',
      invariant: 'Node 3 remains unavailable because its remaining in-degree is 1, which equals the number of unprocessed prerequisites pointing into it.',
      state: { inDegree: [0, 0, 0, 1], queue: [2], result: [0, 1], current: 1, action: 'Pop 1. Queue: [2].' },
    },
    {
      id: 3,
      title: 'Process Node 2',
      explanation: 'Pop 2 and append it to the result. Its only outgoing edge is 2->3. Decrement node 3 from 1 to 0. Node 3 is now ready, so push it to the queue. WHY: both prerequisites of node 3, nodes 1 and 2, have now been processed.',
      invariant: 'Node 3 enters the queue exactly when its remaining in-degree becomes 0, meaning every predecessor has been removed.',
      state: { inDegree: [0, 0, 0, 0], queue: [3], result: [0, 1, 2], current: 2, action: 'Pop 2. Queue: [3].' },
    },
    {
      id: 4,
      title: 'Process Node 3',
      explanation: 'Pop 3 and append it to the result. Node 3 has no outgoing edges. The queue is empty and the result contains all 4 nodes.',
      invariant: 'The queue is empty, so no node with remaining in-degree 0 is left. Since result length equals n, no cycle exists.',
      state: { inDegree: [0, 0, 0, 0], queue: [], result: [0, 1, 2, 3], current: 3, action: 'Pop 3. Result complete.' },
    },
    {
      id: 5,
      title: 'Final Result',
      explanation: 'All nodes were processed. The topological order is [0, 1, 2, 3]. If the result length were less than the total number of nodes, a cycle would exist and the graph would not be a DAG.',
      invariant: 'result.length === n is the exact cycle-free certificate for Kahn\'s algorithm.',
      state: { inDegree: [0, 0, 0, 0], queue: [], result: [0, 1, 2, 3], current: 3, action: 'Done.', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class TopologicalSort {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) {
            adj.add(new ArrayList<>());
        }

        int[] inDegree = new int[numCourses];

        for (int[] pre : prerequisites) {
            int course = pre[0];
            int prerequisite = pre[1];
            adj.get(prerequisite).add(course);
            inDegree[course]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
            }
        }

        int[] order = new int[numCourses];
        int index = 0;

        while (!queue.isEmpty()) {
            int current = queue.poll();
            order[index++] = current;

            for (int neighbor : adj.get(current)) {
                if (--inDegree[neighbor] == 0) {
                    queue.offer(neighbor);
                }
            }
        }

        return index == numCourses ? order : new int[0];
    }
}`,

  javaExplanation: [
    { line: 'int[] inDegree = new int[numCourses];', note: 'Track the number of unmet prerequisites for each course.' },
    { line: 'if (inDegree[i] == 0) queue.offer(i);', note: 'Courses with zero prerequisites can start immediately.' },
    { line: 'if (--inDegree[neighbor] == 0)', note: 'When one prerequisite is completed, decrement the target. Enqueue exactly when the target reaches zero.' },
    { line: 'return index == numCourses ? order : new int[0];', note: 'If index < numCourses, a cycle exists and no complete topological order exists.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Each vertex enters and leaves the queue once, and each edge is relaxed once.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all permutations of nodes and check whether every directed edge goes forward.',
  },

  commonMistakes: [
    { title: 'Not checking for cycles', detail: 'If result.length is less than n, return an empty array or false. Do not return a partial order as if it were valid.' },
    { title: 'Reversing the edge direction', detail: 'For prerequisites [course, prerequisite], the edge is prerequisite -> course, not course -> prerequisite.' },
    { title: 'Decrementing before enqueueing', detail: 'Decrement the target first; enqueue only when its in-degree becomes exactly zero.' },
    { title: 'Forgetting disconnected components', detail: 'Enqueue all zero-in-degree nodes initially, not just node 0.' },
  ],

  edgeCases: [
    'No edges: every node is a valid source; order can be any permutation.',
    'Single node: return [0] if n === 1.',
    'Self-loop: cycle; result length will be less than n.',
    'Duplicate edges: in-degree counts duplicates, but the algorithm still works if duplicates are consistent with the graph.',
    'Cycle with a tail: nodes downstream of a cycle also remain unprocessed.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Build a Matrix With Conditions', url: 'https://leetcode.com/problems/build-a-matrix-with-conditions/' },
    { level: 'Hard', title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/' },
    { level: 'Medium', title: 'Find Eventual Safe States', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
  ],

  quickRevision: [
    'Build adjacency list and in-degree array.',
    'Queue every node with in-degree 0.',
    'Pop, append to order, decrement neighbors, enqueue when zero.',
    'If order length < n, a cycle exists.',
    'Kahn gives any valid order; priority queue gives lexicographically smallest order.',
  ],
};

// ============================================================
// DFS POST-ORDER — Alternative Topological Sort
// ============================================================
export const dfsPostOrder = {
  id: 'dfs-post-order',
  patternId: 'topological-sort',
  title: 'DFS Post-Order',
  subtitle: 'Alternative Topological Sort',
  type: 'dfs-post-order',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph section: Topological Sort using DFS',
    neetcode: 'Graph category: Course Schedule II; DFS cycle detection alternative',
    leetcodeDiscuss: 'DFS finish-time stack; cycle detection with in-recursion array',
    designGurus: 'Pattern 16: Topological Sort',
  },

  coreConcept: {
    what: 'Explore a node\'s neighbors as deeply as possible, then append the node after all descendants are finished. Reversing the finish order gives a topological order.',
    why: 'This is post-order DFS. A node with no outgoing edges finishes first. Therefore, the first finished node belongs at the end of the topological order. Adding nodes to the front, or reversing the post-order list, builds the order from end to start.',
    when: 'Path finding, dependency resolution, or when recursion is preferred over BFS.',
    properties: [
      'Uses recursion and a visited array.',
      'Uses a recursion-stack / path array to detect cycles.',
      'Adding to the front of a list, or reversing a post-order list, yields the topological order.',
      'Must loop over all nodes to handle disconnected components.',
    ],
  },

  intuition: {
    triggerWords: [
      'topological sort using DFS',
      'find a valid order',
      'dependency order',
      'post-order',
      'finish time',
    ],
    inputShape: 'Directed graph, often given as edges or an adjacency list.',
    outputShape: 'Order array, or empty if a cycle exists.',
    whyNaiveFails: 'A pre-order DFS can visit a node before its prerequisites. Post-order guarantees a node is appended only after all nodes that depend on it have been fully processed.',
    invariant: 'After DFS(u) returns, every node reachable from u has already been appended to the post-order list, and u is appended after all of its descendants.',
    mentalModel: 'The recursion stack is the current dependency chain. When the chain bottoms out, you unwind and write nodes from the bottom upward.',
  },

  patternRecognition: {
    clues: [
      '"Topological sort with DFS".',
      '"Find a valid order".',
      '"Detect a cycle in a directed graph".',
      '"Can all courses be finished".',
    ],
    inputs: ['Number of nodes', 'List of directed edges'],
    constraints: ['O(V + E) time', 'O(V) space', 'Recursion depth may be O(V)'],
    thirtySecondProtocol: [
      'Is the graph directed? If no, DFS post-order does not give a topological sort.',
      'Does the problem ask for an order, or only cycle validity?',
      'Can the graph be disconnected? If yes, loop over every node.',
      'Is recursion depth safe, or should you use an iterative DFS stack?',
    ],
  },

  subpatternDispatch: [
    { if: 'Graph is large and recursion depth may overflow', use: 'Iterative DFS with explicit stack, or Kahn\'s algorithm.' },
    { if: 'Need cycle detection only', use: 'Three-state DFS: 0 unvisited, 1 on stack, 2 done.' },
    { if: 'Need lexicographically smallest order', use: 'Min-heap Kahn, not DFS post-order.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Start DFS(0)',
      explanation: 'Graph: 0->1, 1->2. Start at node 0. Mark it visited and put it on the current recursion path. Then recursively explore neighbor 1. WHY: the path array detects back edges; visited prevents recomputing finished nodes.',
      invariant: 'path contains exactly the nodes currently on the recursion stack. visited contains nodes that have been discovered, but not necessarily finished.',
      state: { visited: [true, false, false], path: [true, false, false], result: [], current: 0, action: 'DFS(0). Path: [0].' },
    },
    {
      id: 1,
      title: 'DFS(1)',
      explanation: 'At node 1, mark it visited and add it to the current path. Recurse to neighbor 2.',
      invariant: 'The recursion path is 0 -> 1. No node on the path has been finished yet.',
      state: { visited: [true, true, false], path: [true, true, false], result: [], current: 1, action: 'DFS(1). Path: [0, 1].' },
    },
    {
      id: 2,
      title: 'DFS(2)',
      explanation: 'At node 2, mark it visited and add it to the path. Node 2 has no outgoing edges, so the recursion bottoms out.',
      invariant: 'Node 2 is on the path and has no unvisited neighbors; it is the first node that can finish.',
      state: { visited: [true, true, true], path: [true, true, true], result: [], current: 2, action: 'DFS(2). No outgoing edges.' },
    },
    {
      id: 3,
      title: 'Backtrack Node 2',
      explanation: 'Node 2 has finished exploring. Remove it from the path and append it to the post-order result. WHY: post-order means a node is written only after all nodes reachable from it are written.',
      invariant: 'Node 2 is no longer on the recursion stack and is now permanently finished. Its position in the final order is the latest among 0,1,2.',
      state: { visited: [true, true, true], path: [true, true, false], result: [2], current: 1, action: 'Append 2. Backtrack to 1.' },
    },
    {
      id: 4,
      title: 'Backtrack Node 1',
      explanation: 'Return to node 1. Its only neighbor, node 2, is fully processed. Remove 1 from the path and append it to the post-order result.',
      invariant: 'All descendants of node 1 are finished before node 1 is appended.',
      state: { visited: [true, true, true], path: [true, false, false], result: [2, 1], current: 0, action: 'Append 1. Backtrack to 0.' },
    },
    {
      id: 5,
      title: 'Backtrack Node 0',
      explanation: 'Return to node 0. It has no other neighbors. Remove 0 from the path and append it to the post-order result.',
      invariant: 'All descendants of node 0 are finished before node 0 is appended.',
      state: { visited: [true, true, true], path: [false, false, false], result: [2, 1, 0], current: null, action: 'Append 0. DFS complete.' },
    },
    {
      id: 6,
      title: 'Final Result',
      explanation: 'The post-order is [2, 1, 0]. Reversing it gives [0, 1, 2], which is the topological order. WHY: the node with no outgoing edges finishes first, so it belongs last in the topological order.',
      invariant: 'Reversing the post-order is exactly the topological order when no cycle exists.',
      state: { visited: [true, true, true], path: [false, false, false], result: [2, 1, 0], current: null, action: 'Reverse post-order: [0,1,2]', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class TopologicalDFS {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) {
            adj.add(new ArrayList<>());
        }

        for (int[] pre : prerequisites) {
            adj.get(pre[1]).add(pre[0]);
        }

        boolean[] visited = new boolean[numCourses];
        boolean[] path = new boolean[numCourses];
        LinkedList<Integer> result = new LinkedList<>();

        for (int i = 0; i < numCourses; i++) {
            if (!visited[i]) {
                if (!dfs(i, adj, visited, path, result)) {
                    return new int[0];
                }
            }
        }

        return result.stream().mapToInt(i -> i).toArray();
    }

    private boolean dfs(
        int node,
        List<List<Integer>> adj,
        boolean[] visited,
        boolean[] path,
        LinkedList<Integer> result
    ) {
        if (path[node]) {
            return false;
        }
        if (visited[node]) {
            return true;
        }

        path[node] = true;

        for (int neighbor : adj.get(node)) {
            if (!dfs(neighbor, adj, visited, path, result)) {
                return false;
            }
        }

        path[node] = false;
        visited[node] = true;
        result.addFirst(node);
        return true;
    }
}`,

  javaExplanation: [
    { line: 'if (path[node]) return false;', note: 'A node already on the current recursion stack means a back edge, which is a cycle.' },
    { line: 'if (visited[node]) return true;', note: 'A fully finished node does not need to be explored again.' },
    { line: 'result.addFirst(node);', note: 'Post-order: add after all descendants, at the front, so the final list is topological order.' },
    { line: 'path[node] = false;', note: 'Backtrack: remove the node from the current recursion stack after it finishes.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Each node and edge is processed once. The recursion stack can grow to O(V).',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all permutations and verify edge direction.',
  },

  commonMistakes: [
    { title: 'Forgetting to backtrack', detail: 'If path[node] is never reset to false, finished nodes remain marked as on the stack and false cycles are reported.' },
    { title: 'Adding to the end instead of the front', detail: 'Post-order must be reversed. addFirst, or reverse after DFS, is required.' },
    { title: 'Not handling disconnected components', detail: 'Loop over all nodes; starting from node 0 only processes one component.' },
    { title: 'Using visited before checking path', detail: 'Check path first. A node can be visited and still be on the current recursion stack.' },
  ],

  edgeCases: [
    'Disconnected DAG: each component must be started separately.',
    'Self-loop: path[node] is true when the edge returns to the same node, so a cycle is detected.',
    'Deep chain: recursion may overflow; iterative DFS or Kahn is safer.',
    'Duplicate edges: the algorithm still works; duplicate traversals only add constant work per duplicate.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Hard', title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/' },
  ],

  quickRevision: [
    'DFS with visited + path.',
    'If path has the node already, cycle.',
    'Append node after all neighbors.',
    'Reverse the post-order, or addFirst.',
    'Loop over every node for disconnected graphs.',
  ],
};

// ============================================================
// CYCLE DETECTION — Course Schedule
// ============================================================
export const cycleDetection = {
  id: 'cycle-detection',
  patternId: 'topological-sort',
  title: 'Cycle Detection',
  subtitle: 'Course Schedule',
  type: 'cycle-detection',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'G-24 Course Schedule I and II',
    neetcode: 'Graph category: Course Schedule, Course Schedule II',
    leetcodeDiscuss: 'Course I returns count == n; Course II stores order and returns empty on cycle',
    designGurus: 'Pattern 16: Tasks Scheduling',
  },

  coreConcept: {
    what: 'Determine whether a directed graph has a cycle. If it does, no topological order exists.',
    why: 'Kahn\'s algorithm can detect cycles by checking whether the number of processed nodes equals the total number of nodes. A cycle leaves at least one node with positive in-degree forever.',
    when: 'Course Schedule, deadlock detection, dependency validity checks.',
    properties: [
      'Kahn\'s algorithm: count processed nodes; if count < n, a cycle exists.',
      'DFS 3-color algorithm: state 1 revisited means a cycle.',
      'Cycle detection is equivalent to asking whether the graph is a DAG.',
    ],
  },

  intuition: {
    triggerWords: [
      'Can you finish all courses?',
      'Is there a cycle?',
      'Is the dependency graph valid?',
      'Deadlock',
      'Circular dependency',
    ],
    inputShape: 'Directed graph as edges [course, prerequisite] or adjacency list.',
    outputShape: 'Boolean, or an order array with empty meaning impossible.',
    whyNaiveFails: 'Following one path and stopping early misses cycles in other components. Counting processed nodes globally gives a complete certificate.',
    invariant: 'After Kahn\'s BFS, count is exactly the number of nodes that can be removed without violating dependencies. count < n iff some cycle remains.',
    mentalModel: 'A cycle is a closed chain of unmet prerequisites. Kahn\'s algorithm removes every node that is not blocked. The blocked remainder is the cycle plus everything that depends on it.',
  },

  patternRecognition: {
    clues: [
      '"Can you finish all courses?"',
      '"Is there a cycle?"',
      '"Return true if all tasks can be completed".',
      '"If it is impossible, return false".',
    ],
    inputs: ['Number of nodes', 'Edges'],
    constraints: ['O(V + E) time', 'O(V) space'],
    thirtySecondProtocol: [
      'Is the graph directed? Undirected cycle detection uses union-find or DFS with parent.',
      'Do you need only validity, or an order too?',
      'If validity only, count processed nodes and compare to n.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need only a boolean answer', use: 'Kahn count === n, or DFS 3-color.' },
    { if: 'Need an order when valid and empty when invalid', use: 'Kahn storing order, or DFS post-order.' },
    { if: 'Cycle may be in a disconnected component', use: 'Kahn naturally handles all components; DFS must loop over all nodes.' },
  ],

  alternateApproaches: [
    {
      name: 'DFS 3-state coloring',
      why: 'State 0 = unvisited, 1 = on current recursion stack, 2 = fully processed. Revisiting state 1 means a back edge, hence a cycle.',
      complexity: 'O(V + E) time, O(V) recursion space',
    },
  ],

  steps: [
    {
      id: 0,
      title: 'Graph Setup',
      explanation: 'Cycle graph: 0->1, 1->2, 2->0. Compute in-degrees. Node 0 has 1 from node 2; node 1 has 1 from node 0; node 2 has 1 from node 1. WHY: in a cycle, every node is blocked by another node in the cycle.',
      invariant: 'No node has in-degree 0; the initial queue is empty.',
      state: { inDegree: [1, 1, 1], queue: [], count: 0, action: 'In-degrees: [1, 1, 1]. Queue empty.' },
    },
    {
      id: 1,
      title: 'Check Queue',
      explanation: 'Look for nodes with in-degree 0 to start BFS. There are none. The queue is empty from the beginning.',
      invariant: 'An empty initial queue means every node is inside or downstream of a cycle; no node can be safely removed.',
      state: { inDegree: [1, 1, 1], queue: [], count: 0, action: 'No nodes with zero in-degree.' },
    },
    {
      id: 2,
      title: 'Cycle Detected',
      explanation: 'Because the queue is empty, the while loop terminates immediately. We processed count = 0 nodes. Since count (0) < total nodes (3), a cycle exists. We cannot finish all courses.',
      invariant: 'count < n is the exact cycle certificate. The unprocessed nodes are exactly the nodes that could not be topologically removed.',
      state: { inDegree: [1, 1, 1], queue: [], count: 0, action: 'Count 0 < 3. Cycle detected!', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class CourseSchedule {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) {
            adj.add(new ArrayList<>());
        }

        int[] inDegree = new int[numCourses];

        for (int[] pre : prerequisites) {
            int course = pre[0];
            int prerequisite = pre[1];
            adj.get(prerequisite).add(course);
            inDegree[course]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
            }
        }

        int count = 0;

        while (!queue.isEmpty()) {
            int current = queue.poll();
            count++;

            for (int neighbor : adj.get(current)) {
                if (--inDegree[neighbor] == 0) {
                    queue.offer(neighbor);
                }
            }
        }

        return count == numCourses;
    }
}`,

  javaExplanation: [
    { line: 'int count = 0;', note: 'Count how many courses can be completed.' },
    { line: 'count++;', note: 'Increment when a course is removed from the queue.' },
    { line: 'return count == numCourses;', note: 'If count is less than n, at least one cycle remains.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Standard BFS traversal of the graph.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all orderings and check whether one satisfies every edge.',
  },

  commonMistakes: [
    { title: 'Forgetting the cycle check', detail: 'You must compare count with n. Returning true unconditionally is incorrect.' },
    { title: 'Using an undirected cycle algorithm', detail: 'Union-find with parent tracking detects undirected cycles. Directed cycle detection needs in-degree or DFS colors.' },
    { title: 'Only checking one component', detail: 'If the graph is disconnected, a cycle in another component is still a cycle.' },
  ],

  edgeCases: [
    'No edges: count reaches n; return true.',
    'Cycle in one component and DAG in another: count < n; return false.',
    'Self-loop: count will not reach n.',
    'Parallel duplicate edges: in-degree counts duplicates, but correctness is preserved if duplicates are consistent.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Medium', title: 'Detect Cycle in a Directed Graph', url: 'https://www.geeksforgeeks.org/detect-cycle-in-a-graph/' },
  ],

  quickRevision: [
    'Kahn\'s algorithm.',
    'Count processed nodes.',
    'If count < n, a cycle exists.',
    'DFS alternative: 0 unvisited, 1 on stack, 2 done.',
  ],
};

// ============================================================
// LEXICOGRAPHICAL ORDER — Alien Dictionary
// ============================================================
export const lexicographicalOrder = {
  id: 'lexicographical-order',
  patternId: 'topological-sort',
  title: 'Lexicographical Order',
  subtitle: 'Alien Dictionary',
  type: 'lexicographical-order',
  difficulty: 'Hard',

  curriculumAlignment: {
    striver: 'G-26 Alien Dictionary — Topological Sort',
    neetcode: 'Graph category: Alien Dictionary',
    leetcodeDiscuss: 'Kahn variation: nodes are characters, edges come from first differing character of adjacent words',
    designGurus: 'Pattern 16: Alien Dictionary',
  },

  coreConcept: {
    what: 'Find the smallest topological order possible, or derive an alphabet order from a sorted list of words.',
    why: 'Replacing Kahn\'s FIFO queue with a min-heap makes the algorithm always process the lexicographically smallest currently available node. In Alien Dictionary, nodes are characters and edges come from the first differing character of adjacent words.',
    when: 'Alien Dictionary, custom alphabet ordering, or any problem that requires the smallest topological order.',
    properties: [
      'Use a PriorityQueue / min-heap instead of a FIFO queue.',
      'Extract the minimum available character at every step.',
      'All characters appearing in the words must be nodes, even if they have no edges.',
      'Invalid prefix order must return the empty string.',
    ],
  },

  intuition: {
    triggerWords: [
      'Alien Dictionary',
      'smallest lexicographical order',
      'custom alphabet',
      'sorted words',
      'derive character order',
    ],
    inputShape: 'A list of words sorted according to an unknown alphabet.',
    outputShape: 'A string representing a valid character order, or empty if invalid.',
    whyNaiveFails: 'Sorting characters directly is impossible because the alphabet is unknown. The only reliable information is the first position where two adjacent words differ.',
    invariant: 'At every step, result is a prefix of some valid alien alphabet order, and the min-heap contains exactly the currently available characters with remaining in-degree 0.',
    mentalModel: 'Build a character graph from adjacent-word comparisons, then peel characters from the smallest available one.',
  },

  patternRecognition: {
    clues: [
      '"Alien Dictionary".',
      '"Smallest lexicographical order".',
      '"Custom sorting rules".',
      '"Words are sorted according to an unknown alphabet".',
    ],
    inputs: ['List of sorted words'],
    constraints: ['O(C + E log V) time, where C is total characters'],
    thirtySecondProtocol: [
      'Do adjacent words give a forced character edge? Yes, at the first differing character.',
      'Is a longer word before a shorter word with the same prefix? If yes, the input is invalid.',
      'Are there characters with no edges? They still must appear in the output.',
      'Do you need the smallest order, any order, or only validity?',
    ],
  },

  subpatternDispatch: [
    { if: 'Only need any valid alphabet order', use: 'FIFO Kahn instead of min-heap.' },
    { if: 'Need the smallest order', use: 'This subpattern: min-heap Kahn.' },
    { if: 'Need uniqueness validation', use: 'uniqueTopologicalOrder: queue size must be 1 at every step.' },
    { if: 'Input has a longer word before a shorter prefix word', use: 'Return empty immediately.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Build Edges',
      explanation: 'Words: ["wrt", "wrf", "er"]. Compare adjacent words. "wrt" vs "wrf": first differing character is t vs f, so t -> f. "wrf" vs "er": first differing character is w vs e, so w -> e. Unique characters are w, r, t, f, e. In-degree: f = 1, e = 1, w = r = t = 0. The min-heap initially contains [r, t, w].',
      invariant: 'Every edge represents a forced relative order between two characters. In-degree counts how many forced predecessors a character still has.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 1, e: 1 }, priorityQueue: ['r', 't', 'w'], result: '', action: 'Edges: t->f, w->e. Min-heap: [r,t,w].' },
    },
    {
      id: 1,
      title: 'Process Smallest (r)',
      explanation: 'The min-heap gives the smallest available character, r. Pop r and append it to the result. r has no outgoing edges.',
      invariant: 'r was the smallest character with remaining in-degree 0, so placing it next preserves the lexicographically smallest valid prefix.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 1, e: 1 }, priorityQueue: ['t', 'w'], result: 'r', action: 'Pop r. Min-heap: [t,w].' },
    },
    {
      id: 2,
      title: 'Process Smallest (t)',
      explanation: 'The smallest available character is t. Pop t and append it. t has edge t -> f. Decrement f\'s in-degree from 1 to 0. f becomes available and is pushed to the min-heap, which becomes [f, w].',
      invariant: 'f enters exactly when its last forced predecessor, t, has been placed.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 0, e: 1 }, priorityQueue: ['f', 'w'], result: 'rt', action: 'Pop t. Min-heap: [f,w].' },
    },
    {
      id: 3,
      title: 'Process Smallest (f)',
      explanation: 'The smallest available character is now f. Pop f and append it. f has no outgoing edges.',
      invariant: 'The result prefix rtf is still the lexicographically smallest possible prefix for the available choices.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 0, e: 1 }, priorityQueue: ['w'], result: 'rtf', action: 'Pop f. Min-heap: [w].' },
    },
    {
      id: 4,
      title: 'Process Smallest (w)',
      explanation: 'Pop w and append it. w has edge w -> e. Decrement e\'s in-degree from 1 to 0. e becomes available and is pushed to the min-heap, which becomes [e].',
      invariant: 'e enters exactly when its last forced predecessor, w, has been placed.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 0, e: 0 }, priorityQueue: ['e'], result: 'rtfw', action: 'Pop w. Min-heap: [e].' },
    },
    {
      id: 5,
      title: 'Process Smallest (e)',
      explanation: 'Pop e and append it. The min-heap is empty.',
      invariant: 'Every character that became available has been processed.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 0, e: 0 }, priorityQueue: [], result: 'rtfwe', action: 'Pop e. Min-heap empty.' },
    },
    {
      id: 6,
      title: 'Final Check',
      explanation: 'The result length is 5, and there are 5 unique characters. Therefore, no cycle exists and the valid alien dictionary order is "rtfwe". If fewer characters had been produced, a cycle would exist.',
      invariant: 'result.length === uniqueCharacters is the exact validity certificate for Alien Dictionary.',
      state: { inDegree: { w: 0, r: 0, t: 0, f: 0, e: 0 }, priorityQueue: [], result: 'rtfwe', action: 'Result: rtfwe', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class AlienDictionary {
    public String alienOrder(String[] words) {
        Map<Character, Set<Character>> adj = new HashMap<>();
        Map<Character, Integer> inDegree = new HashMap<>();
        Set<Character> characters = new HashSet<>();

        for (String word : words) {
            for (char c : word.toCharArray()) {
                characters.add(c);
                inDegree.putIfAbsent(c, 0);
            }
        }

        for (int i = 0; i < words.length - 1; i++) {
            String first = words[i];
            String second = words[i + 1];
            int minLen = Math.min(first.length(), second.length());
            int j = 0;

            for (; j < minLen; j++) {
                if (first.charAt(j) != second.charAt(j)) {
                    char from = first.charAt(j);
                    char to = second.charAt(j);
                    if (adj.computeIfAbsent(from, k -> new HashSet<>()).add(to)) {
                        inDegree.put(to, inDegree.get(to) + 1);
                    }
                    break;
                }
            }

            if (j == minLen && first.length() > second.length()) {
                return "";
            }
        }

        PriorityQueue<Character> minHeap = new PriorityQueue<>();
        for (char c : characters) {
            if (inDegree.get(c) == 0) {
                minHeap.offer(c);
            }
        }

        StringBuilder result = new StringBuilder();

        while (!minHeap.isEmpty()) {
            char current = minHeap.poll();
            result.append(current);

            for (char next : adj.getOrDefault(current, Collections.emptySet())) {
                int degree = inDegree.get(next) - 1;
                inDegree.put(next, degree);
                if (degree == 0) {
                    minHeap.offer(next);
                }
            }
        }

        return result.length() == characters.size() ? result.toString() : "";
    }
}`,

  javaExplanation: [
    { line: 'Set<Character> characters = new HashSet<>();', note: 'Every distinct character must become a node, even if it has no edges.' },
    { line: 'if (j == minLen && first.length() > second.length()) return "";', note: 'A longer word before its own prefix is an invalid dictionary order.' },
    { line: 'PriorityQueue<Character> minHeap = new PriorityQueue<>();', note: 'The min-heap always gives the lexicographically smallest available character.' },
    { line: 'return result.length() == characters.size() ? result.toString() : "";', note: 'If not all characters were produced, a cycle exists.' },
  ],

  complexity: {
    time: 'O(C + E log V)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'C is the total number of characters across all words. E is the number of derived character edges. Min-heap operations cost O(log V).',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all permutations of the unknown alphabet and check whether the given words are sorted.',
  },

  commonMistakes: [
    { title: 'Ignoring invalid prefix order', detail: 'If a longer word appears before a shorter word with the same prefix, such as "abc" before "ab", return empty.' },
    { title: 'Only adding characters that appear in edges', detail: 'Characters with no edges still belong in the output. Initialize all characters before building edges.' },
    { title: 'Using a FIFO queue when the problem asks for smallest order', detail: 'A FIFO queue gives some valid order, not necessarily the lexicographically smallest one.' },
    { title: 'Adding duplicate edges without checking', detail: 'Duplicate character edges would inflate in-degree. Use a Set per character or check before incrementing.' },
  ],

  edgeCases: [
    'One word only: all characters are valid; any order consistent with the single word is acceptable, but the algorithm returns a lexicographically smallest order.',
    'No forced edges: min-heap processes characters in alphabetical order.',
    'Prefix violation: longer word before shorter prefix word returns empty.',
    'Cycle in character constraints: result length < unique characters returns empty.',
    'Repeated characters within a word: only adjacent-word comparison matters.',
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/' },
    { level: 'Hard', title: 'Sequence Reconstruction', url: 'https://leetcode.com/problems/sequence-reconstruction/' },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
  ],

  quickRevision: [
    'Build graph from adjacent words at first differing character.',
    'Use a min-heap for smallest order.',
    'Initialize all distinct characters as nodes.',
    'Invalid prefix returns empty.',
    'Verify result length equals unique characters.',
  ],
};

// ============================================================
// LEVEL-ORDER KAHN / LONGEST PATH — Parallel Courses
// ============================================================
export const parallelCourses = {
  id: 'parallel-courses',
  patternId: 'topological-sort',
  title: 'Level-Order Kahn / Longest Path',
  subtitle: 'Minimum semesters / parallel rounds',
  type: 'parallel-courses',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph section: Topological Sort, BFS level-order variant',
    neetcode: 'Parallel Courses: Kahn\'s algorithm processed level by level',
    leetcodeDiscuss: 'Kahn variation: BFS layer = one semester; longest path in DAG',
    designGurus: 'Pattern 16: Tasks Scheduling Order',
  },

  coreConcept: {
    what: 'Process the topological sort one BFS layer at a time. Each layer represents one parallel round, so the number of layers is the minimum number of semesters.',
    why: 'When unlimited courses can be taken in parallel, the minimum number of semesters equals the length of the longest dependency chain. Kahn\'s BFS layers compute exactly that longest chain.',
    when: 'Parallel Courses, minimum rounds with unlimited parallelism, longest path in an unweighted DAG.',
    properties: [
      'Use Kahn\'s algorithm but process the queue one level at a time.',
      'semesters increments once per BFS layer.',
      'studied counts how many courses were processed.',
      'If studied < n, a cycle exists and the answer is -1.',
    ],
  },

  intuition: {
    triggerWords: [
      'minimum number of semesters',
      'minimum rounds',
      'parallel courses',
      'unlimited parallelism',
      'longest dependency chain',
    ],
    inputShape: 'n courses and prerequisite relations [prev, next].',
    outputShape: 'Minimum number of semesters, or -1 if impossible.',
    whyNaiveFails: 'A normal Kahn order does not tell you how many courses can be taken simultaneously. You must group removals by BFS level.',
    invariant: 'After k BFS layers, exactly the nodes at topological depth <= k have been processed. The layer count is the longest path length from any source processed so far.',
    mentalModel: 'Each semester unlocks the next frontier. The answer is the number of frontiers until the graph is exhausted.',
  },

  patternRecognition: {
    clues: [
      '"Minimum semesters".',
      '"In one semester you can take any number of courses".',
      '"Return -1 if impossible".',
      '"Parallel courses".',
    ],
    inputs: ['n courses', 'Prerequisite pairs'],
    constraints: ['O(V + E) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Is parallelism unlimited within a semester? If yes, level-order Kahn applies.',
      'Is the answer the number of rounds, not the exact order?',
      'If cycles are possible, return -1 when studied < n.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need only any order', use: 'kahnsAlgorithm.' },
    { if: 'Need minimum parallel rounds', use: 'This subpattern.' },
    { if: 'Need a weighted longest path', use: 'dagShortestPath / DAG DP.' },
    { if: 'Parallelism is limited to k courses per semester', use: 'This is no longer plain topological sort; it becomes a scheduling / DP problem.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Initialize Levels',
      explanation: 'n = 4, relations = [1,2], [1,3], [2,4], [3,4]. Edges: 1->2, 1->3, 2->4, 3->4. In-degree: 1 = 0, 2 = 1, 3 = 1, 4 = 2. The queue starts with [1].',
      invariant: 'The initial queue contains exactly semester-1 courses: nodes with no prerequisites.',
      state: { inDegree: [0, 1, 1, 2], queue: [1], semesters: 0, studied: 0, action: 'In-degrees: [0,1,1,2]. Queue: [1].' },
    },
    {
      id: 1,
      title: 'Semester 1',
      explanation: 'Start a new semester and process the current queue [1]. Course 1 unlocks courses 2 and 3. Their in-degrees become 0, so the next layer is [2,3].',
      invariant: 'After semester 1, the processed set is exactly the nodes at topological depth 1.',
      state: { inDegree: [0, 0, 0, 2], queue: [2, 3], semesters: 1, studied: 1, action: 'Process 1. Next layer: [2,3].' },
    },
    {
      id: 2,
      title: 'Semester 2',
      explanation: 'Start semester 2 and process the current layer [2,3]. Both point to 4. Node 4\'s in-degree goes from 2 to 1 to 0. The next layer is [4].',
      invariant: 'After semester 2, the processed set is exactly the nodes at topological depth <= 2.',
      state: { inDegree: [0, 0, 0, 0], queue: [4], semesters: 2, studied: 3, action: 'Process 2,3. Next layer: [4].' },
    },
    {
      id: 3,
      title: 'Semester 3',
      explanation: 'Start semester 3 and process [4]. The queue becomes empty. studied = 4, which equals n.',
      invariant: 'studied === n certifies that every course was completed and no cycle exists.',
      state: { inDegree: [0, 0, 0, 0], queue: [], semesters: 3, studied: 4, action: 'Process 4. All courses studied.', found: true },
    },
    {
      id: 4,
      title: 'Final Result',
      explanation: 'All 4 courses were studied in 3 semesters. The longest dependency chain is 1 -> 2 -> 4 or 1 -> 3 -> 4, which has length 3. If studied were less than n, the answer would be -1.',
      invariant: 'semesters is the length of the longest path in the DAG when studied === n.',
      state: { inDegree: [0, 0, 0, 0], queue: [], semesters: 3, studied: 4, action: 'Return 3.', found: true },
    },
  ],

  javaCode: `import java.util.*;

class Solution {
    public int minimumSemesters(int n, int[][] relations) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) {
            graph.add(new ArrayList<>());
        }

        int[] inDegree = new int[n + 1];

        for (int[] relation : relations) {
            int previous = relation[0];
            int next = relation[1];
            graph.get(previous).add(next);
            inDegree[next]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int course = 1; course <= n; course++) {
            if (inDegree[course] == 0) {
                queue.offer(course);
            }
        }

        int semesters = 0;
        int studied = 0;

        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            semesters++;

            for (int i = 0; i < levelSize; i++) {
                int course = queue.poll();
                studied++;

                for (int next : graph.get(course)) {
                    if (--inDegree[next] == 0) {
                        queue.offer(next);
                    }
                }
            }
        }

        return studied == n ? semesters : -1;
    }
}`,

  javaExplanation: [
    { line: 'int levelSize = queue.size();', note: 'Snapshot the current layer so only this semester\'s courses are processed in the loop.' },
    { line: 'semesters++;', note: 'Each BFS layer is one parallel semester.' },
    { line: 'studied++;', note: 'Count each course processed exactly once.' },
    { line: 'return studied == n ? semesters : -1;', note: 'If not all courses were studied, a cycle exists.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Each node is processed once and each edge is relaxed once.',
  },

  bruteForce: {
    time: 'O(V!)',
    space: 'O(V)',
    note: 'Try all valid topological orders and compute the number of parallel layers for each.',
  },

  commonMistakes: [
    { title: 'Not snapshotting the queue size', detail: 'If you process newly added nodes in the same layer, the semester count is wrong.' },
    { title: 'Returning semesters without cycle check', detail: 'If studied < n, return -1. Otherwise a cycle would produce an artificially small answer.' },
    { title: 'Using 0-based indexing for 1-based courses', detail: 'This problem labels courses 1..n. Arrays need size n + 1.' },
  ],

  edgeCases: [
    'No relations: every course can be taken in semester 1; return 1 if n > 0.',
    'A single chain: answer equals n.',
    'Cycle: studied < n; return -1.',
    'Multiple components: each component contributes layers; the global answer is the maximum layer count.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Parallel Courses', url: 'https://leetcode.com/problems/parallel-courses/' },
    { level: 'Hard', title: 'Parallel Courses II', url: 'https://leetcode.com/problems/parallel-courses-ii/' },
    { level: 'Medium', title: 'Minimum Height Trees', url: 'https://leetcode.com/problems/minimum-height-trees/' },
  ],

  quickRevision: [
    'Kahn BFS by layer.',
    'Snapshot queue size per semester.',
    'studied === n else -1.',
    'semesters equals longest chain length.',
  ],
};

// ============================================================
// REVERSE KAHN / TERMINAL PEELING — Eventual Safe Nodes
// ============================================================
export const eventualSafeNodes = {
  id: 'eventual-safe-nodes',
  patternId: 'topological-sort',
  title: 'Reverse Kahn / Terminal Peeling',
  subtitle: 'Eventual Safe Nodes',
  type: 'eventual-safe-nodes',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph section: cycle detection and topological removal variants',
    neetcode: 'Graph category: Find Eventual Safe States',
    leetcodeDiscuss: 'Kahn variation: reverse all edges and start from out-degree 0 terminals',
    designGurus: 'Pattern 16: Topological Sort',
  },

  coreConcept: {
    what: 'Find all nodes that are not part of, or forced into, a cycle. Start from terminal nodes with out-degree 0, reverse the graph, and peel outward.',
    why: 'A node is safe if every path from it eventually reaches a terminal node. In the reversed graph, terminal nodes become sources with in-degree 0. Kahn\'s algorithm on the reversed graph removes exactly the safe nodes.',
    when: 'Eventual Safe States, nodes that can never enter a cycle, terminal reachability.',
    properties: [
      'Reverse all edges.',
      'Use original out-degree as the reversed in-degree.',
      'Start from nodes with out-degree 0.',
      'Nodes never removed are unsafe because they can reach a cycle.',
    ],
  },

  intuition: {
    triggerWords: [
      'eventual safe states',
      'nodes that cannot reach a cycle',
      'terminal nodes',
      'peel from the end',
      'reverse graph',
    ],
    inputShape: 'Directed graph as adjacency list graph[u] = neighbors of u.',
    outputShape: 'Sorted list of safe nodes.',
    whyNaiveFails: 'DFS from each node and cycle detection per node is O(V(V+E)). Reverse Kahn computes all safe nodes in one pass.',
    invariant: 'After the reversed Kahn process, safe[u] is true exactly when every outgoing edge from u leads to a node already marked safe. Unsafe nodes remain because they can reach a cycle.',
    mentalModel: 'Start at sinks. A node is safe if all of its outgoing edges point to safe nodes. Mark sinks safe, then propagate safety backward.',
  },

  patternRecognition: {
    clues: [
      '"Find eventual safe states".',
      '"Nodes that do not lead to a cycle".',
      '"Terminal nodes".',
      '"A node is safe if every path from it reaches a terminal node".',
    ],
    inputs: ['Adjacency list graph[u]'],
    constraints: ['O(V + E) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Are terminal nodes the starting point? If yes, reverse the graph.',
      'Is out-degree the natural counter? Yes: out-degree 0 means no way to continue.',
      'Do you need all safe nodes, sorted? Collect indices in order after marking.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need cycle detection from sources', use: 'kahnsAlgorithm or cycleDetection.' },
    { if: 'Need nodes that never reach a cycle', use: 'This subpattern: reverse Kahn.' },
    { if: 'Graph is undirected', use: 'Leaf peeling / topological sort on a tree, not this exact pattern.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Build Reverse Graph and Out-Degree',
      explanation: 'Use graph = [[1,2], [2,3], [5], [0], [5], [], []]. Original out-degrees are [2,2,1,1,1,0,0]. Terminal nodes 5 and 6 have out-degree 0. Reverse edges so that 5 -> 2, 5 -> 4, and so on. The queue starts with [5,6].',
      invariant: 'In the reversed graph, the remaining in-degree of a node equals the number of its original outgoing edges whose targets have not yet been marked safe.',
      state: { outDegree: [2, 2, 1, 1, 1, 0, 0], queue: [5, 6], safe: [false, false, false, false, false, false, false], action: 'Terminals 5,6 queued.' },
    },
    {
      id: 1,
      title: 'Process Terminal 5',
      explanation: 'Pop 5. Mark it safe. In the reversed graph, 5 points to nodes 2 and 4. Decrement their out-degree. Both become 0, so enqueue 2 and 4. Queue becomes [6,2,4].',
      invariant: 'A node is enqueued exactly when all of its original outgoing edges point to already-safe nodes.',
      state: { outDegree: [2, 2, 0, 1, 0, 0, 0], queue: [6, 2, 4], safe: [false, false, false, false, false, true, false], action: '5 safe. Unlock 2,4.' },
    },
    {
      id: 2,
      title: 'Process Terminal 6',
      explanation: 'Pop 6. Mark it safe. It has no incoming reverse edges. Queue becomes [2,4].',
      invariant: 'Terminal node 6 is safe and unlocks nothing.',
      state: { outDegree: [2, 2, 0, 1, 0, 0, 0], queue: [2, 4], safe: [false, false, false, false, false, true, true], action: '6 safe.' },
    },
    {
      id: 3,
      title: 'Process Node 2',
      explanation: 'Pop 2. Mark it safe. In the reversed graph, 2 points to node 1. Decrement node 1\'s out-degree from 2 to 1. It is not zero, so do not enqueue yet.',
      invariant: 'Node 1 still has one outgoing edge to a node not yet proven safe.',
      state: { outDegree: [2, 1, 0, 1, 0, 0, 0], queue: [4], safe: [false, false, true, false, false, true, true], action: '2 safe. Node 1 still blocked.' },
    },
    {
      id: 4,
      title: 'Process Node 4',
      explanation: 'Pop 4. Mark it safe. It has no incoming reverse edges. Queue becomes empty.',
      invariant: 'All nodes whose every outgoing edge reached a safe node have now been processed.',
      state: { outDegree: [2, 1, 0, 1, 0, 0, 0], queue: [], safe: [false, false, true, false, true, true, true], action: '4 safe. Queue empty.' },
    },
    {
      id: 5,
      title: 'Final Result',
      explanation: 'Safe nodes are 2, 4, 5, 6. Nodes 0, 1, and 3 remain unsafe because they can reach the cycle 0 -> 1 -> 3 -> 0 or depend on it.',
      invariant: 'A node is unsafe exactly when it can reach a cycle; those nodes are never enqueued in reverse Kahn.',
      state: { outDegree: [2, 1, 0, 1, 0, 0, 0], queue: [], safe: [false, false, true, false, true, true, true], action: 'Safe: [2,4,5,6]', found: true },
    },
  ],

  javaCode: `import java.util.*;

class Solution {
    public List<Integer> eventualSafeNodes(int[][] graph) {
        int n = graph.length;
        List<List<Integer>> reverse = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            reverse.add(new ArrayList<>());
        }

        int[] outDegree = new int[n];

        for (int u = 0; u < n; u++) {
            outDegree[u] = graph[u].length;
            for (int v : graph[u]) {
                reverse.get(v).add(u);
            }
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (outDegree[i] == 0) {
                queue.offer(i);
            }
        }

        boolean[] safe = new boolean[n];

        while (!queue.isEmpty()) {
            int node = queue.poll();
            safe[node] = true;

            for (int parent : reverse.get(node)) {
                if (--outDegree[parent] == 0) {
                    queue.offer(parent);
                }
            }
        }

        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (safe[i]) {
                result.add(i);
            }
        }
        return result;
    }
}`,

  javaExplanation: [
    { line: 'outDegree[u] = graph[u].length;', note: 'The original out-degree becomes the in-degree in the reversed graph.' },
    { line: 'reverse.get(v).add(u);', note: 'Reverse the edge u -> v into v -> u.' },
    { line: 'if (outDegree[i] == 0) queue.offer(i);', note: 'Terminal nodes are the safest starting points.' },
    { line: 'safe[node] = true;', note: 'A node removed by reverse Kahn has all outgoing edges pointing to safe nodes.' },
    { line: 'if (--outDegree[parent] == 0)', note: 'A parent becomes safe when all of its outgoing edges point to safe nodes.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Build the reverse graph once, then each node and edge is processed once.',
  },

  bruteForce: {
    time: 'O(V(V + E))',
    space: 'O(V)',
    note: 'Run DFS cycle detection from every node and mark nodes that cannot reach a cycle.',
  },

  commonMistakes: [
    { title: 'Using in-degree instead of out-degree', detail: 'The terminal condition is out-degree 0 in the original graph. In the reversed graph, that becomes in-degree 0.' },
    { title: 'Forgetting to reverse edges', detail: 'Without reversing, Kahn starts from original sources, not from terminal nodes.' },
    { title: 'Not sorting the result', detail: 'The problem asks for safe nodes in ascending order. Collect by scanning indices 0..n-1.' },
  ],

  edgeCases: [
    'All nodes terminal: all nodes are safe.',
    'All nodes in one cycle: no node is safe.',
    'Self-loop: the node is unsafe because it can reach a cycle.',
    'Disconnected components: reverse Kahn handles all components together.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Find Eventual Safe States', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Find All Possible Recipes from Given Supplies', url: 'https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/' },
  ],

  quickRevision: [
    'Reverse all edges.',
    'Use original out-degree as reversed in-degree.',
    'Queue out-degree 0 nodes.',
    'Mark safe while peeling.',
    'Collect safe nodes in index order.',
  ],
};

// ============================================================
// UNIQUE TOPOLOGICAL ORDER — Sequence Reconstruction
// ============================================================
export const uniqueTopologicalOrder = {
  id: 'unique-topological-order',
  patternId: 'topological-sort',
  title: 'Unique Topological Order',
  subtitle: 'Sequence Reconstruction / queue-size check',
  type: 'unique-topological-order',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'Graph section: topological sort variants',
    neetcode: 'Graph category: Course Schedule II extension',
    leetcodeDiscuss: 'DFS post-order can verify unique successor; Kahn queue size must stay 1',
    designGurus: 'Pattern 16: Tasks Scheduling Order',
  },

  coreConcept: {
    what: 'Determine whether a directed graph has exactly one topological order, and optionally whether that order equals a given sequence.',
    why: 'If Kahn\'s queue ever contains more than one node, there are at least two valid choices at that step, so the topological order is not unique. If the queue always has size 1, the order is forced.',
    when: 'Sequence Reconstruction, verifying a claimed build order, uniqueness of dependency order.',
    properties: [
      'Run Kahn\'s algorithm.',
      'At every iteration, queue size must be exactly 1 for uniqueness.',
      'If queue size > 1, multiple topological orders exist.',
      'Also compare the produced order with the claimed sequence if one is given.',
    ],
  },

  intuition: {
    triggerWords: [
      'unique topological order',
      'sequence reconstruction',
      'verify the claimed order',
      'only one valid ordering',
      'exactly one build order',
    ],
    inputShape: 'Directed edges and optionally a proposed sequence.',
    outputShape: 'Boolean: whether the order is unique and matches the sequence.',
    whyNaiveFails: 'Producing any topological order and comparing it is insufficient; the same graph may have many orders. Queue-size 1 is the uniqueness certificate.',
    invariant: 'At every step, the queue contains all currently valid next nodes. queue.size() === 1 means the next node is forced; queue.size() > 1 means a choice exists.',
    mentalModel: 'A unique topological order is a chain of forced choices. Any branching in available sources destroys uniqueness.',
  },

  patternRecognition: {
    clues: [
      '"Verify the sequence is a valid topological order".',
      '"Is the topological order unique?".',
      '"Sequence Reconstruction".',
      '"Only one possible order".',
    ],
    inputs: ['Directed edges', 'Optional proposed sequence'],
    constraints: ['O(V + E) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Is a specific sequence given? If yes, compare as you pop.',
      'Does the problem ask for uniqueness, or just validity?',
      'If uniqueness, track queue size at every step.',
    ],
  },

  subpatternDispatch: [
    { if: 'Need any valid order', use: 'kahnsAlgorithm.' },
    { if: 'Need smallest order', use: 'lexicographicalOrder.' },
    { if: 'Need uniqueness or sequence verification', use: 'This subpattern.' },
    { if: 'Need all topological orders', use: 'Backtracking over all zero-in-degree choices (advanced).' },
  ],

  steps: [
    {
      id: 0,
      title: 'Initialize Unique Chain',
      explanation: 'Graph: 0->1, 1->2. In-degree: 0 = 0, 1 = 1, 2 = 1. The queue starts with [0]. Its size is 1, so the first node is forced.',
      invariant: 'queue contains all currently valid next nodes. queue.length === 1 means no choice exists at this step.',
      state: { inDegree: [0, 1, 1], queue: [0], order: [], index: 0, action: 'Queue [0], size 1. Forced.' },
    },
    {
      id: 1,
      title: 'Process Forced Node 0',
      explanation: 'Pop 0. Compare it with sequence[0], which is 0. They match. Decrement node 1\'s in-degree to 0 and enqueue it. Queue becomes [1], size 1.',
      invariant: 'The produced prefix is still forced and matches the claimed sequence.',
      state: { inDegree: [0, 0, 1], queue: [1], order: [0], index: 1, action: 'Pop 0, queue [1].' },
    },
    {
      id: 2,
      title: 'Process Forced Node 1',
      explanation: 'Pop 1. Compare with sequence[1], which is 1. Decrement node 2\'s in-degree to 0 and enqueue it. Queue becomes [2], size 1.',
      invariant: 'Every step had exactly one available node, so the order is unique so far.',
      state: { inDegree: [0, 0, 0], queue: [2], order: [0, 1], index: 2, action: 'Pop 1, queue [2].' },
    },
    {
      id: 3,
      title: 'Process Forced Node 2',
      explanation: 'Pop 2. Compare with sequence[2], which is 2. Queue becomes empty. index = 3, which equals n.',
      invariant: 'A complete sequence with queue size 1 at every step is the exact uniqueness certificate.',
      state: { inDegree: [0, 0, 0], queue: [], order: [0, 1, 2], index: 3, action: 'Pop 2, complete.', found: true },
    },
    {
      id: 4,
      title: 'Non-Unique Case',
      explanation: 'If the graph were 0->1 and 0->2, then after processing 0 the queue would be [1,2], size 2. That means two valid next choices exist, so the topological order is not unique. Even if one order matches the claimed sequence, uniqueness fails.',
      invariant: 'queue.length > 1 at any step is a permanent witness that at least two topological orders exist.',
      state: { inDegree: [0, 0, 0], queue: [1, 2], order: [0], index: 1, action: 'Queue size 2. Not unique.', found: false },
    },
  ],

  javaCode: `import java.util.*;

class Solution {
    public boolean isUnique(int n, int[][] edges, int[] sequence) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        int[] inDegree = new int[n];

        for (int[] edge : edges) {
            int from = edge[0];
            int to = edge[1];
            graph.get(from).add(to);
            inDegree[to]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
            }
        }

        int index = 0;

        while (!queue.isEmpty()) {
            if (queue.size() > 1) {
                return false;
            }

            int node = queue.poll();

            if (sequence[index] != node) {
                return false;
            }
            index++;

            for (int next : graph.get(node)) {
                if (--inDegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        return index == n;
    }
}`,

  javaExplanation: [
    { line: 'if (queue.size() > 1) return false;', note: 'More than one available next node means multiple topological orders exist.' },
    { line: 'if (sequence[index] != node) return false;', note: 'The forced order does not match the claimed sequence.' },
    { line: 'return index == n;', note: 'Also catches cycles: if index < n, no complete order exists.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Standard Kahn traversal plus a constant-time queue-size check per step.',
  },

  bruteForce: {
    time: 'O(V! * (V + E))',
    space: 'O(V)',
    note: 'Enumerate all permutations, filter valid topological orders, and count whether exactly one exists.',
  },

  commonMistakes: [
    { title: 'Comparing only the final order', detail: 'A graph can produce one order that matches the sequence and still have other valid orders. Queue size 1 is required for uniqueness.' },
    { title: 'Checking queue size after processing', detail: 'Check before popping. If the queue has size 2, the next choice is already ambiguous.' },
    { title: 'Forgetting the cycle case', detail: 'If index < n, no complete topological order exists, so uniqueness is false.' },
  ],

  edgeCases: [
    'Single node: unique order [0].',
    'Disconnected DAG: multiple zero-in-degree nodes initially; not unique.',
    'Diamond graph: 0->1, 0->2, 1->3, 2->3; queue size becomes 2 after 0; not unique.',
    'Cycle: index < n; not a valid order at all.',
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Sequence Reconstruction', url: 'https://leetcode.com/problems/sequence-reconstruction/' },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
  ],

  quickRevision: [
    'Kahn with queue.',
    'Queue size must be 1 at every step for uniqueness.',
    'Compare popped node with claimed sequence.',
    'If index < n, cycle or invalid.',
  ],
};

// ============================================================
// DAG SHORTEST PATH — Topological Order + DP
// ============================================================
export const dagShortestPath = {
  id: 'dag-shortest-path',
  patternId: 'topological-sort',
  title: 'DAG Shortest Path',
  subtitle: 'Topological Order + DP',
  type: 'dag-shortest-path',
  difficulty: 'Medium',

  curriculumAlignment: {
    striver: 'G-27 Shortest Path in Directed Acyclic Graph — Topological Sort',
    neetcode: 'Advanced Graph extension: DAG relaxation',
    leetcodeDiscuss: 'Topological order then relax dp[next] = min(dp[next], dp[node] + weight)',
    designGurus: 'Pattern 16 extension: weighted DAG',
  },

  coreConcept: {
    what: 'Compute shortest paths from a source in a weighted DAG by processing nodes in topological order and relaxing outgoing edges.',
    why: 'In a DAG, when a node is processed in topological order, every possible predecessor has already been processed. Therefore, its distance is final and can be used to relax its outgoing edges exactly once.',
    when: 'Shortest path in a DAG, longest path in a DAG with sign changes, dependency cost propagation.',
    properties: [
      'Works only on DAGs; a cycle makes topological order impossible.',
      'Initialize distance to Infinity except source = 0.',
      'Relax edges forward in topological order.',
      'Negative weights are allowed because there are no cycles.',
    ],
  },

  intuition: {
    triggerWords: [
      'shortest path in a DAG',
      'weighted directed acyclic graph',
      'topological order then DP',
      'minimum cost dependency chain',
    ],
    inputShape: 'n nodes, weighted directed edges [from, to, weight], source.',
    outputShape: 'Distance array from source.',
    whyNaiveFails: 'Dijkstra works but is overkill and does not handle negative weights. In a DAG, topological order gives a simpler O(V+E) pass.',
    invariant: 'When node u is processed, dist[u] is already the shortest distance from source to u because all predecessors of u appear earlier in topological order.',
    mentalModel: 'Put the DAG in dependency order, then propagate distances forward exactly once.',
  },

  patternRecognition: {
    clues: [
      '"Shortest path in a DAG".',
      '"Weighted directed acyclic graph".',
      '"Minimum cost to reach each node".',
      '"Edges only go from earlier to later in some order".',
    ],
    inputs: ['n nodes', 'Weighted directed edges', 'Source'],
    constraints: ['O(V + E) time', 'O(V + E) space'],
    thirtySecondProtocol: [
      'Is the graph a DAG? If no, use Dijkstra or Bellman-Ford.',
      'Are weights negative? DAG allows negative weights, unlike Dijkstra.',
      'Do you need all distances from one source, or all-pairs?',
    ],
  },

  subpatternDispatch: [
    { if: 'Graph has cycles and non-negative weights', use: 'Dijkstra.' },
    { if: 'Graph has cycles and negative weights', use: 'Bellman-Ford / SPFA.' },
    { if: 'Graph is a DAG', use: 'This subpattern: topological order + one relaxation pass.' },
    { if: 'Need longest path in a DAG', use: 'Same template, replace min with max and initialize -Infinity.' },
  ],

  steps: [
    {
      id: 0,
      title: 'Topological Order',
      explanation: 'Graph edges: 0->1 weight 2, 0->2 weight 1, 2->1 weight 3, 1->3 weight 1. Kahn produces order [0,2,1,3]. Every predecessor appears before its target.',
      invariant: 'The order is a valid topological order, so every incoming edge to a node comes from a node already processed earlier.',
      state: { order: [0, 2, 1, 3], dist: [0, Infinity, Infinity, Infinity], current: null, action: 'Topological order: [0,2,1,3].' },
    },
    {
      id: 1,
      title: 'Relax From Node 0',
      explanation: 'Process node 0. dist[0] = 0. Relax 0->1 with weight 2: dist[1] = 2. Relax 0->2 with weight 1: dist[2] = 1.',
      invariant: 'All outgoing edges of node 0 are relaxed once, and dist[0] is final.',
      state: { order: [0, 2, 1, 3], dist: [0, 2, 1, Infinity], current: 0, action: 'dist: [0,2,1,INF].' },
    },
    {
      id: 2,
      title: 'Relax From Node 2',
      explanation: 'Process node 2. dist[2] = 1. Relax 2->1 with weight 3: candidate 1 + 3 = 4, which is larger than dist[1] = 2, so do not update.',
      invariant: 'Relaxation uses the already-final dist[2] and only updates if the new candidate is smaller.',
      state: { order: [0, 2, 1, 3], dist: [0, 2, 1, Infinity], current: 2, action: 'No update to node 1.' },
    },
    {
      id: 3,
      title: 'Relax From Node 1',
      explanation: 'Process node 1. dist[1] = 2. Relax 1->3 with weight 1: dist[3] = 3.',
      invariant: 'All predecessors of node 1, namely 0 and 2, were processed before node 1, so dist[1] was final.',
      state: { order: [0, 2, 1, 3], dist: [0, 2, 1, 3], current: 1, action: 'dist[3] = 3.' },
    },
    {
      id: 4,
      title: 'Relax From Node 3',
      explanation: 'Process node 3. It has no outgoing edges. The distance array [0,2,1,3] is final.',
      invariant: 'Every edge has been relaxed exactly once in topological order.',
      state: { order: [0, 2, 1, 3], dist: [0, 2, 1, 3], current: 3, action: 'Final distances: [0,2,1,3]', found: true },
    },
  ],

  javaCode: `import java.util.*;

class Solution {
    public int[] shortestPath(int n, int[][] edges, int source) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        int[] inDegree = new int[n];

        for (int[] edge : edges) {
            int from = edge[0];
            int to = edge[1];
            int weight = edge[2];
            graph.get(from).add(new int[]{to, weight});
            inDegree[to]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (inDegree[i] == 0) {
                queue.offer(i);
            }
        }

        int[] order = new int[n];
        int index = 0;

        while (!queue.isEmpty()) {
            int node = queue.poll();
            order[index++] = node;

            for (int[] edge : graph.get(node)) {
                int next = edge[0];
                if (--inDegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        if (index != n) {
            return new int[0];
        }

        int INF = Integer.MAX_VALUE;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[source] = 0;

        for (int node : order) {
            if (dist[node] == INF) {
                continue;
            }

            for (int[] edge : graph.get(node)) {
                int next = edge[0];
                int weight = edge[1];
                dist[next] = Math.min(dist[next], dist[node] + weight);
            }
        }

        return dist;
    }
}`,

  javaExplanation: [
    { line: 'if (index != n) return new int[0];', note: 'A cycle means no topological order and therefore this DAG DP is invalid.' },
    { line: 'Arrays.fill(dist, INF);', note: 'Start every node unreachable except the source.' },
    { line: 'for (int node : order)', note: 'Processing in topological order guarantees all predecessors of node are already final.' },
    { line: 'dist[next] = Math.min(dist[next], dist[node] + weight);', note: 'Relax the outgoing edge exactly once.' },
  ],

  complexity: {
    time: 'O(V + E)',
    space: 'O(V + E)',
    aux: 'O(V)',
    explanation: 'Topological sort costs O(V+E); the DP relaxation pass costs O(V+E).',
  },

  bruteForce: {
    time: 'O(V! * E)',
    space: 'O(V)',
    note: 'Enumerate all paths and take the minimum distance.',
  },

  commonMistakes: [
    { title: 'Running Dijkstra on negative weights', detail: 'Dijkstra fails with negative edges. A DAG with negative weights is fine for topological DP.' },
    { title: 'Relaxing before topological order', detail: 'If a node is processed before all its predecessors, its distance is not final and the DP is wrong.' },
    { title: 'Not skipping unreachable nodes', detail: 'If dist[node] is Infinity, adding a weight can overflow in some languages. Skip it.' },
  ],

  edgeCases: [
    'Source has no outgoing edges: all other distances remain Infinity.',
    'Disconnected graph: unreachable nodes stay Infinity.',
    'Negative weights: DAG DP still works because there are no cycles.',
    'Cycle: return empty or handle as invalid DAG.',
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Shortest Path in Directed Acyclic Graph', url: 'https://www.geeksforgeeks.org/shortest-path-for-directed-acyclic-graphs/' },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Medium', title: 'Parallel Courses', url: 'https://leetcode.com/problems/parallel-courses/' },
  ],

  quickRevision: [
    'Topological order first.',
    'Initialize dist with Infinity, source 0.',
    'Relax edges forward.',
    'Skip unreachable nodes.',
    'Cycle means invalid DAG.',
  ],
};

attachImplementations(kahnsAlgorithm, {
  pseudocode: `build adjacency list and inDegree
queue ← all nodes with inDegree 0
order ← []
WHILE queue not empty:
  node ← pop
  append node to order
  FOR each neighbor:
    decrement neighbor inDegree
    IF neighbor inDegree == 0: enqueue neighbor
RETURN order if order length == n, otherwise []`,
  python: `from collections import deque

class Solution:
  def findOrder(self, numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(numCourses)]
    degree = [0] * numCourses

    for course, prerequisite in prerequisites:
      graph[prerequisite].append(course)
      degree[course] += 1

    queue = deque(i for i, count in enumerate(degree) if count == 0)
    order = []

    while queue:
      node = queue.popleft()
      order.append(node)
      for neighbor in graph[node]:
        degree[neighbor] -= 1
        if degree[neighbor] == 0:
          queue.append(neighbor)

    return order if len(order) == numCourses else []`,
  cpp: `#include <algorithm>
#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  vector<int> findOrder(int n, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(n);
    vector<int> degree(n, 0), order;

    for (auto& edge : prerequisites) {
      graph[edge[1]].push_back(edge[0]);
      degree[edge[0]]++;
    }

    queue<int> pending;
    for (int i = 0; i < n; i++) {
      if (degree[i] == 0) pending.push(i);
    }

    while (!pending.empty()) {
      int node = pending.front();
      pending.pop();
      order.push_back(node);

      for (int next : graph[node]) {
        if (--degree[next] == 0) pending.push(next);
      }
    }

    return order.size() == n ? order : vector<int>{};
  }
};`,
});

attachImplementations(dfsPostOrder, {
  pseudocode: `DFS(node):
  IF node is on current path: RETURN false
  IF node already completed: RETURN true
  mark node on path
  FOR each neighbor: IF DFS(neighbor) fails: RETURN false
  remove node from path
  mark completed
  prepend node to order
  RETURN true

FOR each node:
  IF not completed AND DFS(node) fails: RETURN []`,
  python: `class Solution:
  def findOrder(self, numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(numCourses)]
    for course, prerequisite in prerequisites:
      graph[prerequisite].append(course)

    state = [0] * numCourses
    order = []

    def visit(node: int) -> bool:
      if state[node] == 1:
        return False
      if state[node] == 2:
        return True

      state[node] = 1
      for neighbor in graph[node]:
        if not visit(neighbor):
          return False
      state[node] = 2
      order.append(node)
      return True

    for node in range(numCourses):
      if not visit(node):
        return []
    return order[::-1]`,
  cpp: `#include <vector>
using namespace std;

class Solution {
  bool visit(int node, vector<vector<int>>& graph, vector<int>& state, vector<int>& order) {
    if (state[node] == 1) return false;
    if (state[node] == 2) return true;

    state[node] = 1;
    for (int next : graph[node]) {
      if (!visit(next, graph, state, order)) return false;
    }

    state[node] = 2;
    order.push_back(node);
    return true;
  }

public:
  vector<int> findOrder(int n, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(n);
    for (auto& edge : prerequisites) graph[edge[1]].push_back(edge[0]);

    vector<int> state(n, 0), order;
    for (int node = 0; node < n; node++) {
      if (!visit(node, graph, state, order)) return {};
    }

    reverse(order.begin(), order.end());
    return order;
  }
};`,
});

attachImplementations(cycleDetection, {
  pseudocode: `build adjacency list and inDegree
queue ← all nodes with inDegree 0
processed ← 0

WHILE queue not empty:
  node ← pop
  processed++
  FOR each neighbor:
    decrement neighbor inDegree
    IF neighbor inDegree == 0: enqueue neighbor

RETURN processed == n`,
  python: `from collections import deque

class Solution:
  def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
    graph = [[] for _ in range(numCourses)]
    degree = [0] * numCourses

    for course, prerequisite in prerequisites:
      graph[prerequisite].append(course)
      degree[course] += 1

    queue = deque(i for i, value in enumerate(degree) if value == 0)
    completed = 0

    while queue:
      node = queue.popleft()
      completed += 1
      for neighbor in graph[node]:
        degree[neighbor] -= 1
        if degree[neighbor] == 0:
          queue.append(neighbor)

    return completed == numCourses`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  bool canFinish(int n, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(n);
    vector<int> degree(n, 0);

    for (auto& edge : prerequisites) {
      graph[edge[1]].push_back(edge[0]);
      degree[edge[0]]++;
    }

    queue<int> pending;
    for (int i = 0; i < n; i++) {
      if (degree[i] == 0) pending.push(i);
    }

    int completed = 0;
    while (!pending.empty()) {
      int node = pending.front();
      pending.pop();
      completed++;

      for (int next : graph[node]) {
        if (--degree[next] == 0) pending.push(next);
      }
    }

    return completed == n;
  }
};`,
});

attachImplementations(lexicographicalOrder, {
  pseudocode: `characters ← all distinct characters; initialize inDegree to 0
FOR each adjacent pair of words:
  compare character by character
  add edge from first differing character of first word to second word
  IF first word is longer and second word is its prefix: RETURN ""

minHeap ← all characters with inDegree 0
WHILE minHeap not empty:
  char ← pop smallest
  append char
  FOR each neighbor:
    decrement inDegree
    IF inDegree == 0: push neighbor to minHeap

RETURN order if order length == distinct character count, otherwise ""`,
  python: `import heapq

class Solution:
  def alienOrder(self, words: list[str]) -> str:
    characters = set(''.join(words))
    graph = {char: set() for char in characters}
    degree = {char: 0 for char in characters}

    for first, second in zip(words, words[1:]):
      limit = min(len(first), len(second))
      index = 0

      while index < limit and first[index] == second[index]:
        index += 1

      if index == limit:
        if len(first) > len(second):
          return ''
        continue

      source, target = first[index], second[index]
      if target not in graph[source]:
        graph[source].add(target)
        degree[target] += 1

    queue = [char for char in characters if degree[char] == 0]
    heapq.heapify(queue)
    order = []

    while queue:
      char = heapq.heappop(queue)
      order.append(char)
      for neighbor in graph[char]:
        degree[neighbor] -= 1
        if degree[neighbor] == 0:
          heapq.heappush(queue, neighbor)

    return ''.join(order) if len(order) == len(characters) else ''`,
  cpp: `#include <algorithm>
#include <string>
#include <vector>
#include <queue>
#include <unordered_set>
#include <array>
using namespace std;

class Solution {
public:
  string alienOrder(vector<string>& words) {
    array<unordered_set<int>, 26> graph;
    array<int, 26> degree{};
    array<bool, 26> seen{};
    int total = 0;

    for (const string& word : words) {
      for (char c : word) {
        if (!seen[c - 'a']) {
          seen[c - 'a'] = true;
          total++;
        }
      }
    }

    for (int i = 0; i + 1 < words.size(); i++) {
      const string& first = words[i];
      const string& second = words[i + 1];
      int j = 0;
      int limit = min(first.size(), second.size());

      while (j < limit && first[j] == second[j]) j++;

      if (j == limit) {
        if (first.size() > second.size()) return "";
        continue;
      }

      int from = first[j] - 'a';
      int to = second[j] - 'a';

      if (graph[from].insert(to).second) {
        degree[to]++;
      }
    }

    priority_queue<char, vector<char>, greater<char>> ready;
    for (int i = 0; i < 26; i++) {
      if (seen[i] && degree[i] == 0) ready.push(char('a' + i));
    }

    string order;
    while (!ready.empty()) {
      char c = ready.top();
      ready.pop();
      order += c;

      for (int next : graph[c - 'a']) {
        if (--degree[next] == 0) ready.push(char('a' + next));
      }
    }

    return order.size() == total ? order : "";
  }
};`,
});

attachImplementations(parallelCourses, {
  pseudocode: `build adjacency list and inDegree using 1-based course labels
queue ← all courses with inDegree 0
semesters ← 0
studied ← 0

WHILE queue not empty:
  levelSize ← queue.size()
  semesters++
  FOR i = 0 to levelSize - 1:
    course ← pop
    studied++
    FOR each next course:
      decrement inDegree
      IF inDegree == 0: enqueue next

RETURN semesters if studied == n, otherwise -1`,
  python: `from collections import deque

class Solution:
  def minimumSemesters(self, n: int, relations: list[list[int]]) -> int:
    graph = [[] for _ in range(n + 1)]
    degree = [0] * (n + 1)

    for previous, next_course in relations:
      graph[previous].append(next_course)
      degree[next_course] += 1

    queue = deque(i for i in range(1, n + 1) if degree[i] == 0)
    semesters = 0
    studied = 0

    while queue:
      level_size = len(queue)
      semesters += 1

      for _ in range(level_size):
        course = queue.popleft()
        studied += 1

        for next_course in graph[course]:
          degree[next_course] -= 1
          if degree[next_course] == 0:
            queue.append(next_course)

    return semesters if studied == n else -1`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  int minimumSemesters(int n, vector<vector<int>>& relations) {
    vector<vector<int>> graph(n + 1);
    vector<int> degree(n + 1, 0);

    for (auto& relation : relations) {
      graph[relation[0]].push_back(relation[1]);
      degree[relation[1]]++;
    }

    queue<int> pending;
    for (int course = 1; course <= n; course++) {
      if (degree[course] == 0) pending.push(course);
    }

    int semesters = 0;
    int studied = 0;

    while (!pending.empty()) {
      int levelSize = pending.size();
      semesters++;

      for (int i = 0; i < levelSize; i++) {
        int course = pending.front();
        pending.pop();
        studied++;

        for (int next : graph[course]) {
          if (--degree[next] == 0) pending.push(next);
        }
      }
    }

    return studied == n ? semesters : -1;
  }
};`,
});

attachImplementations(eventualSafeNodes, {
  pseudocode: `build reverse graph and original outDegree
queue ← all nodes with outDegree 0
safe ← all false

WHILE queue not empty:
  node ← pop
  safe[node] ← true
  FOR each parent in reverse[node]:
    decrement outDegree[parent]
    IF outDegree[parent] == 0: enqueue parent

RETURN all indices with safe[index] true`,
  python: `from collections import deque

class Solution:
  def eventualSafeNodes(self, graph: list[list[int]]) -> list[int]:
    n = len(graph)
    reverse = [[] for _ in range(n)]
    out_degree = [0] * n

    for u in range(n):
      out_degree[u] = len(graph[u])
      for v in graph[u]:
        reverse[v].append(u)

    queue = deque(i for i in range(n) if out_degree[i] == 0)
    safe = [False] * n

    while queue:
      node = queue.popleft()
      safe[node] = True

      for parent in reverse[node]:
        out_degree[parent] -= 1
        if out_degree[parent] == 0:
          queue.append(parent)

    return [i for i in range(n) if safe[i]]`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  vector<int> eventualSafeNodes(vector<vector<int>>& graph) {
    int n = graph.size();
    vector<vector<int>> reverse(n);
    vector<int> outDegree(n, 0);

    for (int u = 0; u < n; u++) {
      outDegree[u] = graph[u].size();
      for (int v : graph[u]) reverse[v].push_back(u);
    }

    queue<int> pending;
    for (int i = 0; i < n; i++) {
      if (outDegree[i] == 0) pending.push(i);
    }

    vector<bool> safe(n, false);

    while (!pending.empty()) {
      int node = pending.front();
      pending.pop();
      safe[node] = true;

      for (int parent : reverse[node]) {
        if (--outDegree[parent] == 0) pending.push(parent);
      }
    }

    vector<int> result;
    for (int i = 0; i < n; i++) {
      if (safe[i]) result.push_back(i);
    }
    return result;
  }
};`,
});

attachImplementations(uniqueTopologicalOrder, {
  pseudocode: `build adjacency list and inDegree
queue ← all nodes with inDegree 0
index ← 0

WHILE queue not empty:
  IF queue.size() > 1: RETURN false
  node ← pop
  IF sequence[index] != node: RETURN false
  index++
  FOR each neighbor:
    decrement inDegree
    IF inDegree == 0: enqueue neighbor

RETURN index == n`,
  python: `from collections import deque

class Solution:
  def isUnique(self, n: int, edges: list[list[int]], sequence: list[int]) -> bool:
    graph = [[] for _ in range(n)]
    degree = [0] * n

    for source, target in edges:
      graph[source].append(target)
      degree[target] += 1

    queue = deque(i for i in range(n) if degree[i] == 0)
    index = 0

    while queue:
      if len(queue) > 1:
        return False

      node = queue.popleft()

      if sequence[index] != node:
        return False
      index += 1

      for next_node in graph[node]:
        degree[next_node] -= 1
        if degree[next_node] == 0:
          queue.append(next_node)

    return index == n`,
  cpp: `#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
  bool isUnique(int n, vector<vector<int>>& edges, vector<int>& sequence) {
    vector<vector<int>> graph(n);
    vector<int> degree(n, 0);

    for (auto& edge : edges) {
      graph[edge[0]].push_back(edge[1]);
      degree[edge[1]]++;
    }

    queue<int> pending;
    for (int i = 0; i < n; i++) {
      if (degree[i] == 0) pending.push(i);
    }

    int index = 0;

    while (!pending.empty()) {
      if (pending.size() > 1) return false;

      int node = pending.front();
      pending.pop();

      if (sequence[index] != node) return false;
      index++;

      for (int next : graph[node]) {
        if (--degree[next] == 0) pending.push(next);
      }
    }

    return index == n;
  }
};`,
});

attachImplementations(dagShortestPath, {
  pseudocode: `build weighted adjacency list and inDegree
queue ← all nodes with inDegree 0
order ← topological order using Kahn

IF order length != n: RETURN []

dist ← [Infinity] * n
dist[source] ← 0

FOR node in order:
  IF dist[node] == Infinity: continue
  FOR each edge (node -> next, weight):
    dist[next] ← min(dist[next], dist[node] + weight)

RETURN dist`,
  python: `from collections import deque

class Solution:
  def shortestPath(self, n: int, edges: list[list[int]], source: int) -> list[int]:
    graph = [[] for _ in range(n)]
    degree = [0] * n

    for source_node, target_node, weight in edges:
      graph[source_node].append((target_node, weight))
      degree[target_node] += 1

    queue = deque(i for i in range(n) if degree[i] == 0)
    order = []

    while queue:
      node = queue.popleft()
      order.append(node)

      for next_node, _ in graph[node]:
        degree[next_node] -= 1
        if degree[next_node] == 0:
          queue.append(next_node)

    if len(order) != n:
      return []

    inf = float('inf')
    dist = [inf] * n
    dist[source] = 0

    for node in order:
      if dist[node] == inf:
        continue

      for next_node, weight in graph[node]:
        dist[next_node] = min(dist[next_node], dist[node] + weight)

    return dist`,
  cpp: `#include <vector>
#include <queue>
#include <algorithm>
#include <climits>
using namespace std;

class Solution {
public:
  vector<int> shortestPath(int n, vector<vector<int>>& edges, int source) {
    vector<vector<pair<int, int>>> graph(n);
    vector<int> degree(n, 0);

    for (auto& edge : edges) {
      graph[edge[0]].push_back({edge[1], edge[2]});
      degree[edge[1]]++;
    }

    queue<int> pending;
    for (int i = 0; i < n; i++) {
      if (degree[i] == 0) pending.push(i);
    }

    vector<int> order;
    while (!pending.empty()) {
      int node = pending.front();
      pending.pop();
      order.push_back(node);

      for (auto& [next, weight] : graph[node]) {
        if (--degree[next] == 0) pending.push(next);
      }
    }

    if (order.size() != n) return {};

    const int INF = INT_MAX;
    vector<int> dist(n, INF);
    dist[source] = 0;

    for (int node : order) {
      if (dist[node] == INF) continue;

      for (auto& [next, weight] : graph[node]) {
        dist[next] = min(dist[next], dist[node] + weight);
      }
    }

    return dist;
  }
};`,
});

export const topologicalSortSubPatterns = [
  kahnsAlgorithm,
  dfsPostOrder,
  cycleDetection,
  lexicographicalOrder,
  parallelCourses,
  eventualSafeNodes,
  uniqueTopologicalOrder,
  dagShortestPath,
];

export const topologicalSortOverview = {
  id: 'topological-sort',
  title: 'Topological Sort',
  subtitle: 'Order tasks, resolve dependencies, detect cycles, and run DAG DP',
  introduction:
    'Topological Sort is a linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge U -> V, vertex U comes before V. The family is broader than "return one order": it covers cycle detection, lexicographically smallest ordering, uniqueness verification, parallel-round scheduling, reverse terminal peeling, and shortest or longest path DP on a DAG.',
  coreConcept: {
    what: 'An ordering of nodes based on their dependencies, plus the derived problems that become easy once you can produce or validate that ordering.',
    why: 'Dependencies form a partial order. Topological sort turns that partial order into a linear sequence, which is exactly what build systems, course planners, and DAG dynamic programming need.',
    when: 'Course scheduling, build systems, task dependencies, package resolution, dependency-chain cost, and cycle detection in directed graphs.',
  },
  whenToUse: [
    'The problem involves tasks with prerequisites.',
    'You need to find any valid order, the smallest order, or check whether an order is unique.',
    'You need to detect a directed cycle in a dependency graph.',
    'You need to process a DAG in dependency order before running a DP.',
  ],
  recognitionClues: [
    '"Course Schedule"',
    '"Alien Dictionary"',
    '"Task dependencies"',
    '"Parallel Courses"',
    '"Eventual Safe States"',
    '"Sequence Reconstruction"',
    '"Shortest path in a DAG"',
  ],
  importantProperties: [
    'Only works on DAGs.',
    'Two main engines: Kahn\'s BFS in-degree peeling and DFS post-order.',
    'If the result does not contain all nodes, a cycle exists.',
    'Kahn\'s queue contents are the available next choices; queue size is a uniqueness signal.',
    'BFS layer count gives the longest dependency chain when parallelism is unlimited.',
  ],
  selectionGuide: [
    {
      question: 'Need any valid topological order?',
      answer: 'Use Kahn\'s algorithm. It is iterative and gives a cycle certificate for free.',
    },
    {
      question: 'Need only to know whether a cycle exists?',
      answer: 'Use Kahn count === n, or DFS 3-color. Kahn is usually simpler.',
    },
    {
      question: 'Need the lexicographically smallest order?',
      answer: 'Use Kahn with a min-heap instead of a FIFO queue.',
    },
    {
      question: 'Need minimum parallel semesters or rounds?',
      answer: 'Use level-order Kahn. Process one BFS layer per round and count layers.',
    },
    {
      question: 'Need nodes that never reach a cycle?',
      answer: 'Reverse the graph and run Kahn from original out-degree-0 terminal nodes.',
    },
    {
      question: 'Need to verify that the order is unique?',
      answer: 'Use Kahn and require queue size === 1 at every step. Also compare with the claimed sequence if one is given.',
    },
    {
      question: 'Need shortest or longest path in a weighted DAG?',
      answer: 'Produce a topological order, then relax edges forward once.',
    },
    {
      question: 'Need all topological orders?',
      answer: 'Use backtracking over all zero-in-degree choices. This is exponential and only for small n.',
    },
  ],
  comparison: [
    { aspect: "Kahn's", when: 'Any valid order or cycle check', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'DFS Post-Order', when: 'Recursive order or DFS cycle detection', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Cycle Detection', when: 'Only validity', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Lexicographical', when: 'Smallest order', time: 'O(E log V)', space: 'O(V)' },
    { aspect: 'Parallel Courses', when: 'Minimum semesters / longest chain', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Reverse Kahn', when: 'Safe nodes / terminal peeling', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'Unique Order', when: 'Uniqueness / sequence verification', time: 'O(V + E)', space: 'O(V)' },
    { aspect: 'DAG Shortest Path', when: 'Weighted DAG DP', time: 'O(V + E)', space: 'O(V)' },
  ],
  coverageMatrix: [
    { problem: 'Course Schedule I', family: 'Cycle detection', source: 'Striver G-24, NeetCode Graph, LeetCode Discuss' },
    { problem: 'Course Schedule II', family: 'Kahn / DFS order', source: 'Striver G-24, NeetCode Graph' },
    { problem: 'Alien Dictionary', family: 'Graph construction + min-heap Kahn', source: 'Striver G-26, NeetCode Graph, LeetCode Discuss' },
    { problem: 'Parallel Courses', family: 'Level-order Kahn / longest path', source: 'NeetCode, LeetCode Discuss' },
    { problem: 'Find Eventual Safe States', family: 'Reverse Kahn / terminal peeling', source: 'LeetCode Discuss' },
    { problem: 'Sequence Reconstruction', family: 'Unique topological order', source: 'LeetCode Discuss / advanced variation' },
    { problem: 'Shortest Path in DAG', family: 'Topological order + DP', source: 'Striver G-27, LeetCode Discuss' },
    { problem: 'All Tasks Scheduling Orders', family: 'All topological orders', source: 'DesignGurus Pattern 16, advanced variation' },
  ],
  advancedVariations: [
    {
      name: 'All topological orders',
      when: 'The problem asks to print every valid ordering.',
      approach: 'Backtrack over all current zero-in-degree choices. Remove a source, decrement neighbors, recurse, then restore state.',
      complexity: 'Exponential in the number of orders; only suitable for small n.',
      source: 'DesignGurus Pattern 16: All Tasks Scheduling Orders',
    },
    {
      name: 'Two independent topological sorts',
      when: 'A problem has two separate dependency systems, such as row conditions and column conditions.',
      approach: 'Run the same Kahn template twice, once for each system, and combine the two orders.',
      example: 'Build a Matrix With Conditions',
    },
    {
      name: 'DAG longest path',
      when: 'Need maximum cost or maximum number of nodes in a DAG path.',
      approach: 'Same topological order + DP as dagShortestPath, but initialize with -Infinity and take max.',
    },
  ],
  commonMistakes: [
    { title: 'Forgetting the cycle check', detail: 'Always verify that the processed count equals n. A partial order is not a topological order.' },
    { title: 'Reversing edge direction', detail: 'For [course, prerequisite], the edge is prerequisite -> course. For [from, to], the edge is from -> to. Read the statement carefully.' },
    { title: 'Using one template for every variant', detail: 'Kahn gives any order; min-heap gives smallest; level-order gives rounds; reverse graph gives safe nodes. Choose the variant deliberately.' },
    { title: 'Ignoring disconnected components', detail: 'Kahn handles them if all zero-in-degree nodes are queued initially. DFS must loop over every node.' },
    { title: 'Assuming uniqueness from one output', detail: 'A single topological order does not prove uniqueness. Queue size must stay 1 at every step.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
    { level: 'Medium', title: 'Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' },
    { level: 'Hard', title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/' },
    { level: 'Medium', title: 'Parallel Courses', url: 'https://leetcode.com/problems/parallel-courses/' },
    { level: 'Medium', title: 'Find Eventual Safe States', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
    { level: 'Hard', title: 'Sequence Reconstruction', url: 'https://leetcode.com/problems/sequence-reconstruction/' },
    { level: 'Medium', title: 'Build a Matrix With Conditions', url: 'https://leetcode.com/problems/build-a-matrix-with-conditions/' },
    { level: 'Medium', title: 'Shortest Path in Directed Acyclic Graph', url: 'https://www.geeksforgeeks.org/shortest-path-for-directed-acyclic-graphs/' },
  ],
  quickRevision: [
    'Topological sort exists iff the directed graph is a DAG.',
    'Kahn: in-degree + queue + count === n.',
    'DFS: post-order + reverse; path array detects cycles.',
    'Smallest order: Kahn + min-heap.',
    'Parallel rounds: Kahn BFS by layer.',
    'Safe nodes: reverse graph + out-degree-0 queue.',
    'Unique order: queue size === 1 at every step.',
    'DAG shortest path: topological order + one forward relaxation pass.',
  ],
};