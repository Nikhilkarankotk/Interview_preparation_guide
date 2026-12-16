import { attachImplementations } from './attachImplementations';

// ============================================================
// BASIC TRIE — Insert, Search, StartsWith
// ============================================================
export const basicTrie = {
  id: 'basic-trie',
  patternId: 'trie',
  title: 'Basic Trie',
  subtitle: 'The Prefix Tree',
  type: 'basic-trie',
  difficulty: 'Medium',

  coreConcept: {
    what: 'A tree-like data structure used to store and retrieve strings efficiently.',
    why: 'It allows us to search for a word or prefix in O(L) time, where L is the length of the word, regardless of how many words are in the dictionary.',
    when: 'Autocomplete, spell checkers, IP routing, or any problem asking for fast prefix matching.',
    properties: [
      'Each node represents a single character.',
      'Paths from the root down represent words.',
      'A boolean flag (`isEnd`) marks the end of a valid word.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Implement a Trie".',
      '"Search for a prefix".',
      '"Autocomplete / Word Dictionary".',
    ],
    inputs: ['Lowercase English words (a-z)'],
    constraints: ['O(L) time per operation', 'O(N * L) space', 'This array-backed implementation assumes lowercase a-z.'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Root',
      explanation: 'We create an empty root node. It represents the starting point before any characters are processed. WHY: A Trie always starts with an empty root. As we insert words, we build branches downwards character by character.',
      state: { word: '', path: ['Root'], isEnd: false, action: 'Root node created.' },
    },
    {
      id: 1,
      title: 'Insert "cat": Character "c"',
      explanation: 'We are inserting "cat". We look at the root. Does a child for "c" exist? No. We create a new node for "c" and point the root to it.',
      state: { word: 'cat', path: ['Root', 'c'], isEnd: false, action: 'Created node for "c".' },
    },
    {
      id: 2,
      title: 'Insert "cat": Character "a"',
      explanation: 'We move to the "c" node. Does a child for "a" exist? No. We create a new node for "a" under "c".',
      state: { word: 'cat', path: ['Root', 'c', 'a'], isEnd: false, action: 'Created node for "a".' },
    },
    {
      id: 3,
      title: 'Insert "cat": Character "t"',
      explanation: 'We move to the "a" node. Does a child for "t" exist? No. We create a new node for "t" under "a". This is the last character of the word, so we mark it as isEnd = true. WHY: The isEnd flag distinguishes a complete word from a mere prefix.',
      state: { word: 'cat', path: ['Root', 'c', 'a', 't'], isEnd: true, action: 'Created "t". Marked as End.' },
    },
    {
      id: 4,
      title: 'Insert "car": Characters "c", "a"',
      explanation: 'We insert "car". We traverse from the root. The nodes for "c" and "a" already exist, so we simply follow the path without creating new nodes.',
      state: { word: 'car', path: ['Root', 'c', 'a'], isEnd: false, action: 'Traversed existing "c", "a".' },
    },
    {
      id: 5,
      title: 'Insert "car": Character "r"',
      explanation: 'We are at node "a". Does a child for "r" exist? No. We create a new node for "r" under "a". We mark it isEnd = true.',
      state: { word: 'car', path: ['Root', 'c', 'a', 'r'], isEnd: true, action: 'Created "r". Marked as End.' },
    },
    {
      id: 6,
      title: 'Search "cat"',
      explanation: 'We traverse the path c -> a -> t. All nodes exist. We check the final node. isEnd is true. We return true. WHY: For a full word search, the path must exist AND the final node must be marked as the end of a word.',
      state: { word: 'cat', path: ['Root', 'c', 'a', 't'], isEnd: true, action: 'Path exists. isEnd is true. Found!', found: true },
    },
    {
      id: 7,
      title: 'Search "ca"',
      explanation: 'We traverse the path c -> a. The nodes exist. We check the final node "a". isEnd is false. We return false. WHY: "ca" is a prefix of "cat" and "car", but not a complete word on its own.',
      state: { word: 'ca', path: ['Root', 'c', 'a'], isEnd: false, action: 'Path exists, but isEnd is false. Not Found.', found: false },
    },
    {
      id: 8,
      title: 'StartsWith "ca"',
      explanation: 'We traverse the path c -> a. The nodes exist. For startsWith, we do not care about the isEnd flag. If we can successfully traverse the entire prefix, we return true.',
      state: { word: 'ca', path: ['Root', 'c', 'a'], isEnd: false, action: 'Prefix path exists. Return true.', found: true },
    },
  ],

  javaCode: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEnd = false;
}

class Trie {
    private TrieNode root;

    public Trie() {
        root = new TrieNode();
    }

    public void insert(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new TrieNode();
            }
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }

    public boolean search(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return false;
            curr = curr.children[idx];
        }
        return curr.isEnd;
    }

    public boolean startsWith(String prefix) {
        TrieNode curr = root;
        for (char c : prefix.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return false;
            curr = curr.children[idx];
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'TrieNode[] children = new TrieNode[26];', note: 'Each node has 26 potential children (for a-z).' },
    { line: 'curr.children[idx] = new TrieNode();', note: 'Create a node if the path doesn\'t exist yet.' },
    { line: 'curr.isEnd = true;', note: 'Mark the end of a complete word.' },
    { line: 'return curr.isEnd;', note: 'For search, the path must exist AND `isEnd` must be true.' },
  ],

  complexity: {
    time: 'O(L)',
    space: 'O(N * L)',
    aux: 'O(1)',
    explanation: 'L is the length of the word. N is the number of words inserted. Space is for the Trie nodes.',
  },

  bruteForce: {
    time: 'O(N * L)',
    space: 'O(N)',
    note: 'Store all words in a HashSet. Checking a prefix requires iterating through all words.',
  },

  commonMistakes: [
    { title: 'Confusing search and startsWith', detail: 'search must check `isEnd`. startsWith only checks if the path exists.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
  ],

  quickRevision: [
    'Node has children array and isEnd boolean.',
    'Insert: create nodes, set isEnd.',
    'Search: traverse path, return isEnd.',
    'StartsWith: traverse path, return true.',
  ],
};

// ============================================================
// WILDCARD SEARCH — Word Dictionary
// ============================================================
export const wildcardSearch = {
  id: 'wildcard-search',
  patternId: 'trie',
  title: 'Wildcard Search',
  subtitle: 'Word Dictionary',
  type: 'wildcard-search',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Search for words in a Trie where the search term can contain "." representing any single letter.',
    why: 'When we encounter a ".", we must branch our search to all existing children at that level. This requires DFS and Backtracking.',
    when: 'Word Dictionary problems, regular expression matching.',
    properties: [
      'Standard Trie insertion.',
      'Search uses DFS.',
      'On ".", loop through all non-null children.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Word Dictionary" / "Wildcard matching".',
      'Search strings contain "."',
    ],
    inputs: ['Strings with "." characters'],
    constraints: ['O(26^M) worst case for search', 'O(N * L) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Build Trie',
      explanation: 'We insert "bad" and "dad". The root has children "b" and "d". The path for "bad" is Root -> b -> a -> d. The path for "dad" is Root -> d -> a -> d. Both "d" nodes are marked isEnd = true.',
      state: { word: 'bad, dad', path: ['Root', 'b', 'd'], isEnd: false, action: 'Inserted "bad" and "dad".' },
    },
    {
      id: 1,
      title: 'Search ".ad": Wildcard at Root',
      explanation: 'We start the DFS at the root with idx = 0. The character is ".". This means we must try ALL non-null children. The root has children "b" and "d". We branch our search into both paths.',
      state: { word: '.ad', path: ['Root', '.'], isEnd: false, action: 'Hit wildcard. Branching to "b" and "d".' },
    },
    {
      id: 2,
      title: 'DFS Branch 1: Path "b"',
      explanation: 'We explore the "b" branch. The next character is "a". We check if "b" has a child "a". It does. We move to node "a".',
      state: { word: '.ad', path: ['Root', 'b', 'a'], isEnd: false, action: 'Exploring "b" path. Found "a".' },
    },
    {
      id: 3,
      title: 'DFS Branch 1: Match Found',
      explanation: 'The next character is "d". We check if "a" has a child "d". It does. We move to node "d". We are at the end of the search string (idx == word.length()). We check isEnd. It is true! We return true immediately. WHY: Because this is a valid word, we do not need to explore the "d" branch from the root.',
      state: { word: '.ad', path: ['Root', 'b', 'a', 'd'], isEnd: true, action: 'Found "bad". Returning true.', found: true },
    },
  ],

  javaCode: `class WordDictionary {
    TrieNode root;

    public WordDictionary() {
        root = new TrieNode();
    }

    public void addWord(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) curr.children[idx] = new TrieNode();
            curr = curr.children[idx];
        }
        curr.isEnd = true;
    }

    public boolean search(String word) {
        return dfs(word, 0, root);
    }

    private boolean dfs(String word, int idx, TrieNode node) {
        if (node == null) return false;
        if (idx == word.length()) return node.isEnd;

        char c = word.charAt(idx);
        if (c == '.') {
            for (TrieNode child : node.children) {
                if (dfs(word, idx + 1, child)) return true;
            }
            return false;
        } else {
            return dfs(word, idx + 1, node.children[c - 'a']);
        }
    }
}`,

  javaExplanation: [
    { line: 'if (c == \'.\')', note: 'If we see a wildcard, we must try ALL possible children.' },
    { line: 'for (TrieNode child : node.children)', note: 'Explore every non-null child.' },
    { line: 'return dfs(word, idx + 1, node.children[c - \'a\']);', note: 'For regular characters, just go down that specific path.' },
  ],

  complexity: {
    time: 'O(N) to insert, O(26^M) to search',
    space: 'O(N * L)',
    aux: 'O(M)',
    explanation: 'M is the length of the search word. 26^M is the worst case if all characters are ".".',
  },

  bruteForce: {
    time: 'O(N * L)',
    space: 'O(N)',
    note: 'Store all words in a list, and manually check every word against the wildcard pattern.',
  },

  commonMistakes: [
    { title: 'Not checking `idx == word.length()`', detail: 'The base case must check if we have reached the end of the word, not just if the node exists.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Design Add and Search Words Data Structure', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
  ],

  quickRevision: [
    'Trie + DFS.',
    'If char is ".", loop all children.',
    'Else, go to specific child.',
    'Base case: length == word.length, return isEnd.',
  ],
};

// ============================================================
// BITWISE TRIE — Maximum XOR
// ============================================================
export const bitwiseTrie = {
  id: 'bitwise-trie',
  patternId: 'trie',
  title: 'Bitwise Trie',
  subtitle: 'Maximum XOR',
  type: 'bitwise-trie',
  difficulty: 'Hard',

  coreConcept: {
    what: 'A Trie where each node stores a bit (0 or 1) instead of a character.',
    why: 'To maximize the XOR of two numbers, we want to pick a number that has the opposite bits of the current number, starting from the most significant bit.',
    when: 'Maximum XOR of two numbers in an array, or finding the maximum XOR of a subarray.',
    properties: [
      'Nodes have exactly 2 children: 0 and 1.',
      'Insert numbers from the 31st bit down to the 0th bit.',
      'Greedily traverse the opposite bit if it exists.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Maximum XOR of two numbers".',
      '"Find the pair with maximum XOR".',
    ],
    inputs: ['Array of integers'],
    constraints: ['O(N * 32) time', 'O(N * 32) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Insert 3 (0011)',
      explanation: 'We insert 3. In 4-bit representation, it is 0011. We build a path from the most significant bit (MSB) to the least: Root -> 0 -> 0 -> 1 -> 1. WHY: We start from the MSB because higher bits contribute exponentially more to the final value.',
      state: { word: '3 (0011)', path: ['Root', '0', '0', '1', '1'], isEnd: true, action: 'Inserted 3.' },
    },
    {
      id: 1,
      title: 'Insert 10 (1010)',
      explanation: 'We insert 10. In 4-bit, it is 1010. We traverse from the root. The root already has a "0" child, so we create a new "1" child. Then we add 0 -> 1 -> 0. Path: Root -> 1 -> 0 -> 1 -> 0.',
      state: { word: '10 (1010)', path: ['Root', '0/1'], isEnd: false, action: 'Inserted 10.' },
    },
    {
      id: 2,
      title: 'Max XOR for 5 (0101) - Bit 3',
      explanation: 'We want to find the max XOR for 5 (0101). We start at the MSB (bit 3). 5 has a "0". To maximize XOR, we want the opposite bit, "1". We check the root. The root has a "1" child (from 10). We take it. XOR bit is 1.',
      state: { word: '5 (0101)', path: ['Root', '1'], isEnd: false, action: 'Bit 3: Want 1. Found 1.' },
    },
    {
      id: 3,
      title: 'Bit 2',
      explanation: '5 has a "1". We want "0". We are at the "1" node. It has a "0" child. We take it. XOR bit is 1.',
      state: { word: '5 (0101)', path: ['Root', '1', '0'], isEnd: false, action: 'Bit 2: Want 0. Found 0.' },
    },
    {
      id: 4,
      title: 'Bit 1',
      explanation: '5 has a "0". We want "1". We are at the "0" node. It has a "1" child. We take it. XOR bit is 1.',
      state: { word: '5 (0101)', path: ['Root', '1', '0', '1'], isEnd: false, action: 'Bit 1: Want 1. Found 1.' },
    },
    {
      id: 5,
      title: 'Bit 0',
      explanation: '5 has a "1". We want "0". We are at the "1" node. It has a "0" child. We take it. XOR bit is 1.',
      state: { word: '5 (0101)', path: ['Root', '1', '0', '1', '0'], isEnd: true, action: 'Bit 0: Want 0. Found 0.' },
    },
    {
      id: 6,
      title: 'Calculate Max XOR',
      explanation: 'The path we took is 1010 (which is 10). The XOR is 5 (0101) ^ 10 (1010) = 15 (1111). This is the maximum XOR pair.',
      state: { word: '5 (0101)', path: ['Root', '1', '0', '1', '0'], isEnd: true, action: 'Max XOR is 15.', found: true },
    },
  ],

  javaCode: `class BitTrieNode {
    BitTrieNode[] children = new BitTrieNode[2];
}

class Solution {
    public int findMaximumXOR(int[] nums) {
        BitTrieNode root = new BitTrieNode();
        
        // 1. Build the Trie
        for (int num : nums) {
            BitTrieNode curr = root;
            for (int i = 31; i >= 0; i--) {
                int bit = (num >> i) & 1;
                if (curr.children[bit] == null) {
                    curr.children[bit] = new BitTrieNode();
                }
                curr = curr.children[bit];
            }
        }
        
        // 2. Find Max XOR
        int maxXor = 0;
        for (int num : nums) {
            BitTrieNode curr = root;
            int currXor = 0;
            for (int i = 31; i >= 0; i--) {
                int bit = (num >> i) & 1;
                int desired = 1 - bit; // We want the opposite bit
                
                if (curr.children[desired] != null) {
                    currXor |= (1 << i); // Add to XOR result
                    curr = curr.children[desired];
                } else {
                    curr = curr.children[bit];
                }
            }
            maxXor = Math.max(maxXor, currXor);
        }
        return maxXor;
    }
}`,

  javaExplanation: [
    { line: 'for (int i = 31; i >= 0; i--)', note: 'Start from the most significant bit (31) down to 0.' },
    { line: 'int desired = 1 - bit;', note: 'We want the opposite bit to maximize XOR.' },
    { line: 'if (curr.children[desired] != null)', note: 'If the opposite bit exists, take it. This guarantees a 1 in the XOR result.' },
    { line: 'currXor |= (1 << i);', note: 'Set the i-th bit of the XOR result to 1.' },
  ],

  complexity: {
    time: 'O(N * 32) = O(N)',
    space: 'O(N * 32) = O(N)',
    aux: 'O(N)',
    explanation: 'We process 32 bits for each number. 32 is a constant, so time is O(N).',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'Calculate XOR for every pair of numbers.',
  },

  commonMistakes: [
    { title: 'Starting from bit 0', detail: 'You must start from the highest bit (31) because higher bits contribute more to the final value.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Maximum XOR of Two Numbers in an Array', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/' },
    { level: 'Hard', title: 'Maximum XOR With an Element From Array', url: 'https://leetcode.com/problems/maximum-xor-with-an-element-from-array/' },
  ],

  quickRevision: [
    'Trie of bits (0 and 1).',
    'Insert 31 to 0.',
    'Greedily pick opposite bit for max XOR.',
  ],
};

attachImplementations(basicTrie, {
  pseudocode: `INSERT(word):
  node ← root
  FOR each character: create missing child; move to child
  mark node as word end
SEARCH(word): follow every character; return false if path missing; return end flag
STARTS_WITH(prefix): follow every character; return whether path exists`,
  python: `class TrieNode:
  def __init__(self):
    self.children = {}
    self.is_end = False

class Trie:
  def __init__(self):
    self.root = TrieNode()
  def insert(self, word: str) -> None:
    node = self.root
    for char in word:
      node = node.children.setdefault(char, TrieNode())
    node.is_end = True
  def _walk(self, text: str):
    node = self.root
    for char in text:
      if char not in node.children:
        return None
      node = node.children[char]
    return node
  def search(self, word: str) -> bool:
    node = self._walk(word)
    return node is not None and node.is_end
  def startsWith(self, prefix: str) -> bool:
    return self._walk(prefix) is not None`,
  cpp: `#include <array>
#include <string>
using namespace std;

class Trie {
  struct Node { array<Node*, 26> child{}; bool isEnd = false; };
  Node* root = new Node();
  Node* walk(const string& text) {
    Node* node = root;
    for (char c : text) {
      int index = c - 'a';
      if (!node->child[index]) return nullptr;
      node = node->child[index];
    }
    return node;
  }
public:
  void insert(const string& word) {
    Node* node = root;
    for (char c : word) {
      int index = c - 'a';
      if (!node->child[index]) node->child[index] = new Node();
      node = node->child[index];
    }
    node->isEnd = true;
  }
  bool search(const string& word) { Node* node = walk(word); return node && node->isEnd; }
  bool startsWith(const string& prefix) { return walk(prefix) != nullptr; }
};`,
});

attachImplementations(wildcardSearch, {
  pseudocode: `SEARCH(node, word, index):
  IF node is null: RETURN false
  IF index == length(word): RETURN node.isEnd
  IF word[index] == '.':
    TRY SEARCH(child, word, index + 1) for every child
    RETURN true if any branch succeeds
  RETURN SEARCH(node.child[word[index]], word, index + 1)`,
  python: `class WordDictionary:
  def __init__(self):
    self.root = TrieNode()
  def addWord(self, word: str) -> None:
    node = self.root
    for char in word:
      node = node.children.setdefault(char, TrieNode())
    node.is_end = True
  def search(self, word: str) -> bool:
    def visit(node, index):
      if node is None:
        return False
      if index == len(word):
        return node.is_end
      char = word[index]
      if char == '.':
        return any(visit(child, index + 1) for child in node.children.values())
      return visit(node.children.get(char), index + 1)
    return visit(self.root, 0)`,
  cpp: `#include <array>
#include <string>
using namespace std;

class WordDictionary {
  struct Node { array<Node*, 26> child{}; bool isEnd = false; };
  Node* root = new Node();
  bool searchFrom(Node* node, const string& word, int index) {
    if (!node) return false;
    if (index == word.size()) return node->isEnd;
    if (word[index] == '.') {
      for (Node* next : node->child) if (searchFrom(next, word, index + 1)) return true;
      return false;
    }
    return searchFrom(node->child[word[index] - 'a'], word, index + 1);
  }
public:
  void addWord(const string& word) {
    Node* node = root;
    for (char c : word) {
      int index = c - 'a';
      if (!node->child[index]) node->child[index] = new Node();
      node = node->child[index];
    }
    node->isEnd = true;
  }
  bool search(const string& word) { return searchFrom(root, word, 0); }
};`,
});

attachImplementations(bitwiseTrie, {
  pseudocode: `INSERT(number): follow bits from most-significant to least; create missing branches
FOR each number x:
  node ← root; xor ← 0
  FOR each bit from high to low:
    IF opposite branch exists: take it and set result bit
    ELSE take matching branch
  update maximum xor
RETURN maximum xor`,
  python: `class Solution:
  def findMaximumXOR(self, nums: list[int]) -> int:
    trie = {}
    for value in nums:
      node = trie
      for bit in range(31, -1, -1):
        branch = (value >> bit) & 1
        node = node.setdefault(branch, {})
    best = 0
    for value in nums:
      node, candidate = trie, 0
      for bit in range(31, -1, -1):
        branch = (value >> bit) & 1
        opposite = 1 - branch
        if opposite in node:
          candidate |= 1 << bit
          node = node[opposite]
        else:
          node = node[branch]
      best = max(best, candidate)
    return best`,
  cpp: `#include <vector>
#include <array>
#include <algorithm>
using namespace std;

class Solution {
  struct Node { Node* child[2] = {nullptr, nullptr}; };
public:
  int findMaximumXOR(vector<int>& nums) {
    Node root;
    for (int value : nums) {
      Node* node = &root;
      for (int bit = 31; bit >= 0; bit--) {
        int branch = (value >> bit) & 1;
        if (!node->child[branch]) node->child[branch] = new Node();
        node = node->child[branch];
      }
    }
    int best = 0;
    for (int value : nums) {
      Node* node = &root; int candidate = 0;
      for (int bit = 31; bit >= 0; bit--) {
        int branch = (value >> bit) & 1, opposite = 1 - branch;
        if (node->child[opposite]) { candidate |= 1 << bit; node = node->child[opposite]; }
        else node = node->child[branch];
      }
      best = max(best, candidate);
    }
    return best;
  }
};`,
});

export const trieSubPatterns = [basicTrie, wildcardSearch, bitwiseTrie];

export const trieOverview = {
  id: 'trie',
  title: 'Trie (Prefix Tree)',
  subtitle: 'Efficient string retrieval and prefix matching',
  introduction: 'A Trie (pronounced "try") is a tree-like data structure used to store an associative array where the keys are usually strings. Unlike a binary search tree, no node in the tree stores the key associated with that node; instead, its position in the tree defines the key with which it is associated.',
  coreConcept: {
    what: 'A tree where each node represents a character, and paths represent words.',
    why: 'Provides O(L) time for inserting, searching, and prefix matching, where L is the length of the word.',
    when: 'Autocomplete, spell checkers, word games, and bitwise operations.',
  },
  whenToUse: [
    'You need to quickly check if a prefix exists.',
    'You need to store a dictionary of words and search them efficiently.',
    'The problem involves bitwise XOR maximization.',
  ],
  recognitionClues: [
    '"Implement a Trie"',
    '"Word Dictionary"',
    '"Prefix matching"',
    '"Maximum XOR"',
  ],
  importantProperties: [
    'Each node has up to 26 children (for a-z).',
    'O(L) insertion and search.',
    'Can be combined with DFS for wildcard searches.',
  ],
  comparison: [
    { aspect: 'Basic Trie', when: 'Insert/Search words', time: 'O(L)', space: 'O(N * L)' },
    { aspect: 'Wildcard', when: 'Search with "."', time: 'O(26^M)', space: 'O(N * L)' },
    { aspect: 'Bitwise', when: 'Max XOR', time: 'O(N * 32)', space: 'O(N * 32)' },
  ],
  commonMistakes: [
    { title: 'Confusing search and startsWith', detail: 'search must check `isEnd`, startsWith only checks the path.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
    { level: 'Medium', title: 'Design Add and Search Words Data Structure', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
    { level: 'Medium', title: 'Maximum XOR of Two Numbers in an Array', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/' },
  ],
};