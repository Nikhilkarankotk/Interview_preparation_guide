// src/data/curriculum.js

export const LEVELS = [
  {
    id: 'level-1',
    number: 1,
    title: 'Foundations',
    difficulty: 'Beginner',
    objective: 'Master fundamental data structures and basic problem-solving.',
    patternIds: ['arrays', 'strings', 'hashing', 'sorting', 'linked-lists',  'recursion', 'stack', 'queue-deque']
  },
  {
    id: 'level-2',
    number: 2,
    title: 'Core Problem-Solving Patterns',
    difficulty: 'Beginner to Intermediate',
    objective: 'Learn reusable algorithmic patterns.',
    patternIds: ['two-pointers', 'sliding-window', 'prefix-sum', 'binary-search', 'fast-slow', 'intervals']
  },
  {
    id: 'level-3',
    number: 3,
    title: 'Data Structures & Traversal',
    difficulty: 'Intermediate',
    objective: 'Understand advanced data structures and traversal techniques.',
    patternIds: ['monotonic-stack', 'heap', 'bfs', 'dfs', 'trees']
  },
  {
    id: 'level-4',
    number: 4,
    title: 'Advanced Algorithms',
    difficulty: 'Advanced',
    objective: 'Solve complex algorithmic problems and state transitions.',
    patternIds: ['graphs', 'advanced-graphs', 'topological-sort', 'union-find', 'greedy', 'backtracking', 'dynamic-programming', 'trie', 'bit-manipulation', 'math-geometry']
  },
  {
    id: 'level-5',
    number: 5,
    title: 'Expert & Advanced Data Structures',
    difficulty: 'Expert',
    objective: 'Master highly optimized and complex interview problems.',
    patternIds: ['advanced-ds']
  }
];

// Recommended, non-blocking prerequisites
export const PREREQUISITES = {
  'two-pointers': ['Arrays', 'Sorting'],
  'sliding-window': ['Arrays', 'Two Pointers'],
  'monotonic-stack': ['Stack', 'Arrays'],
  'bfs': ['Queue & Deque'],
  'dfs': ['Stack', 'Graphs'],
  'backtracking': ['Recursion'],
  'dynamic-programming': ['Recursion', 'Arrays'],
  'union-find': ['Graphs', 'Hashing'],
  'topological-sort': ['Graphs', 'Queue & Deque'],
  'trees': ['Recursion', 'Depth-First Search']
};