export const LEVELS = [
  {
    id: 'level-1',
    number: 1,
    title: 'Foundations',
    difficulty: 'Beginner',
    objective: 'Master fundamental data structures and basic problem-solving techniques.',
    patternIds: [
      'arrays',
      'strings',
      'hashing',
      'sorting',
      'linked-lists',
      'stack',
      'queue-deque',
      'recursion'
    ]
  },
  {
    id: 'level-2',
    number: 2,
    title: 'Core Problem-Solving Patterns',
    difficulty: 'Beginner to Intermediate',
    objective: 'Learn reusable algorithmic patterns to solve common interview problems efficiently.',
    patternIds: [
      'two-pointers',
      'sliding-window',
      'prefix-sum',
      'binary-search',
      'fast-slow',
      'intervals'
    ]
  },
  {
    id: 'level-3',
    number: 3,
    title: 'Data Structures & Traversal',
    difficulty: 'Intermediate',
    objective: 'Understand hierarchical structures, traversal algorithms, and specialized data structures.',
    patternIds: [
      'trees',
      'bfs',
      'dfs',
      'heap',
      'monotonic-stack',
      'monotonic-queue',
      'graphs',
      'topological-sort',
      'union-find',
      'trie'
    ]
  },
  {
    id: 'level-4',
    number: 4,
    title: 'Advanced Algorithms',
    difficulty: 'Advanced',
    objective: 'Develop optimization techniques and solve complex algorithmic problems.',
    patternIds: [
      'greedy',
      'backtracking',
      'dynamic-programming',
      'advanced-graphs',
      'bit-manipulation',
      'math-geometry'
    ]
  },
  {
    id: 'level-5',
    number: 5,
    title: 'Expert & Advanced Data Structures',
    difficulty: 'Expert',
    objective: 'Master specialized data structures and highly optimized problem-solving techniques.',
    patternIds: [
      'advanced-ds'
    ]
  }
];

// Recommended, non-blocking prerequisites
export const PREREQUISITES = {
  // Level 1 → Level 2
  'two-pointers': ['Arrays', 'Sorting'],
  'sliding-window': ['Arrays', 'Two Pointers'],
  'prefix-sum': ['Arrays'],
  'binary-search': ['Arrays', 'Sorting'],
  'fast-slow': ['Linked Lists'],
  'intervals': ['Arrays', 'Sorting'],

  // Level 2 / Level 3 dependencies
  'monotonic-stack': ['Stack', 'Arrays'],
  'monotonic-queue': ['Queue & Deque', 'Sliding Window'],
  'heap': ['Arrays', 'Sorting'],

  // Trees and traversal
  'trees': ['Recursion', 'Linked Lists'],
  'bfs': ['Trees', 'Queue & Deque'],
  'dfs': ['Trees', 'Recursion', 'Stack'],
  'graphs': ['Trees', 'BFS', 'DFS'],
  'topological-sort': ['Graphs', 'Queue & Deque'],
  'union-find': ['Graphs', 'Arrays'],
  'trie': ['Trees', 'Strings', 'Recursion'],

  // Level 4 dependencies
  'greedy': ['Sorting', 'Arrays'],
  'backtracking': ['Recursion'],
  'dynamic-programming': ['Recursion', 'Arrays'],
  'advanced-graphs': ['Graphs', 'BFS', 'DFS', 'Topological Sort'],
  'bit-manipulation': ['Arrays', 'Basic Mathematics'],
  'math-geometry': ['Basic Mathematics', 'Arrays'],

  // Level 5 dependencies
  'advanced-ds': ['Trees', 'Heap', 'Trie', 'Graphs']
};