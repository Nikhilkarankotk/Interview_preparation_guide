import { attachImplementations } from './attachImplementations';

// ============================================================
// 1. BASIC TRIE — Insert, Search, StartsWith
// ============================================================
export const basicTrie = {
  id: 'basic-trie',
  patternId: 'trie',
  title: 'Basic Trie',
  subtitle: 'The Prefix Tree',
  type: 'basic-trie',
  difficulty: 'Medium',

  coreConcept: {
    what: 'A tree where each node represents a character and paths from the root spell words.',
    why: 'Gives O(L) insert/search/prefix per word, independent of dictionary size, because each operation walks one path of length L.',
    when: 'Autocomplete, spell checkers, IP routing, or any problem needing fast prefix matching.',
    properties: [
      'Each node holds up to 26 children (a–z) plus an isEnd flag.',
      'Paths from root downward spell words.',
      'isEnd distinguishes a complete word from a mere prefix.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Implement a Trie".',
      '"Search for a prefix".',
      '"Autocomplete / Word Dictionary".',
      '"Insert and search strings efficiently".',
    ],
    inputs: [
      'Dictionary ["app", "ape", "apple"]; queries: search("app"), search("ap"), search("apple"), startsWith("ap"), search("apex")',
      'Lowercase English words (a–z)',
    ],
    constraints: ['O(L) time per operation', 'O(N × L) space', 'This array-backed version assumes lowercase a–z.'],
  },

  steps: [
    { id: 0, title: 'Initialize Root', explanation: 'Empty root node created — represents state before any character. Trie always starts with an empty root; insertions grow branches character by character.', state: { word: '', path: ['Root'], isEnd: false, action: 'Root created.' } },
    { id: 1, title: 'Insert "app": create "a"', explanation: 'Root has no child for "a". Create it. Path is now Root → a.', state: { word: 'app', path: ['Root', 'a'], isEnd: false, action: 'Created "a".' } },
    { id: 2, title: 'Insert "app": create "p"', explanation: 'Node "a" has no child "p". Create it. Path: Root → a → p.', state: { word: 'app', path: ['Root', 'a', 'p'], isEnd: false, action: 'Created "p" under "a".' } },
    { id: 3, title: 'Insert "app": create "p", mark isEnd', explanation: 'Node "ap" has no child "p". Create it. This is the last char, so set isEnd = true. Path: Root → a → p → p.', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: true, action: 'Created second "p", isEnd = true.' } },
    { id: 4, title: 'Insert "ape": reuse prefix, create "e"', explanation: 'Traverse Root→a→p (both exist). Node "ap" has no child "e" — create it. Mark isEnd. Path: Root → a → p → e.', state: { word: 'ape', path: ['Root', 'a', 'p', 'e'], isEnd: true, action: 'Reused a→p; created "e"; isEnd = true.' } },
    { id: 5, title: 'Insert "apple": reuse prefix, create "l"', explanation: 'Traverse Root→a→p→p (all exist). Node "app" has no child "l" — create it. Not end of word yet. Path: Root → a → p → p → l.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l'], isEnd: false, action: 'Reused a→p→p; created "l".' } },
    { id: 6, title: 'Insert "apple": create "e", mark isEnd', explanation: 'Node "appl" has no child "e" — create it. Mark isEnd. Dictionary now has {app, ape, apple}.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'Created "e"; isEnd = true.' } },
    { id: 7, title: 'Search "app": path exists + isEnd', explanation: 'Traverse a→p→p. All nodes exist. Node "app" has isEnd = true → return true.', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: true, action: 'Path exists, isEnd true → FOUND.', found: true } },
    { id: 8, title: 'Search "ap": path exists, isEnd false', explanation: 'Traverse a→p. Path exists. Node "ap" has isEnd = false → "ap" is a prefix, not a complete word → return false.', state: { word: 'ap', path: ['Root', 'a', 'p'], isEnd: false, action: 'Path exists, isEnd false → NOT FOUND.', found: false } },
    { id: 9, title: 'Search "apple": full path + isEnd', explanation: 'Traverse a→p→p→l→e. All nodes exist. Node "apple" isEnd = true → return true.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'Path exists, isEnd true → FOUND.', found: true } },
    { id: 10, title: 'StartsWith "ap": path exists', explanation: 'Traverse a→p. Path exists. startsWith ignores isEnd — returns true regardless of word completion.', state: { word: 'ap', path: ['Root', 'a', 'p'], isEnd: false, action: 'Prefix exists → return true.', found: true } },
    { id: 11, title: 'Search "apex": path fails at "x"', explanation: 'Traverse a→p→e (exists), then look for child "x" under "e" — none. Return false without checking isEnd.', state: { word: 'apex', path: ['Root', 'a', 'p', 'e'], isEnd: false, action: 'No child "x" → NOT FOUND.', found: false } },
  ],

  javaCode: `class TrieNode { TrieNode[] ch = new TrieNode[26]; boolean isEnd = false; }
class Trie {
    TrieNode root = new TrieNode();
    public void insert(String w) {
        TrieNode c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new TrieNode();
            c = c.ch[i];
        }
        c.isEnd = true;
    }
    public boolean search(String w) {
        TrieNode c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return false;
            c = c.ch[i];
        }
        return c.isEnd;
    }
    public boolean startsWith(String p) {
        TrieNode c = root;
        for (char x : p.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return false;
            c = c.ch[i];
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'TrieNode[] ch = new TrieNode[26];', note: 'Each node has 26 potential children (one per letter).' },
    { line: 'if (c.ch[i] == null) c.ch[i] = new TrieNode();', note: 'Create a node only when the path does not exist yet.' },
    { line: 'c.isEnd = true;', note: 'Mark end of a complete word.' },
    { line: 'return c.isEnd;', note: 'search must check isEnd; startsWith does not.' },
  ],

  jsCode: `class TrieNode {
  constructor() { this.children = {}; this.isEnd = false; }
}
class Trie {
  constructor() { this.root = new TrieNode(); }
  insert(word) {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children[ch]) cur.children[ch] = new TrieNode();
      cur = cur.children[ch];
    }
    cur.isEnd = true;
  }
  _walk(text) {
    let cur = this.root;
    for (const ch of text) {
      if (!cur.children[ch]) return null;
      cur = cur.children[ch];
    }
    return cur;
  }
  search(word) { const n = this._walk(word); return n !== null && n.isEnd; }
  startsWith(prefix) { return this._walk(prefix) !== null; }
}`,

  complexity: { time: 'O(L)', space: 'O(N × L)', aux: 'O(1)', explanation: 'L = word length, N = number of words. Space is total trie nodes.' },

  bruteForce: { time: 'O(N × L)', space: 'O(N)', note: 'Store words in a HashSet; prefix search must scan all words.' },

  commonMistakes: [
    { title: 'Confusing search and startsWith', detail: 'search must verify isEnd; startsWith only needs the path to exist.' },
    { title: 'Forgetting isEnd on intermediate prefixes', detail: 'Inserting "apple" after "app" must preserve isEnd on the "app" node.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/', important: true },
    { level: 'Medium', title: 'Longest Common Prefix (Trie)', url: 'https://leetcode.com/problems/longest-common-prefix/', important: false },
  ],

  quickRevision: [
    'Node = children map/array + isEnd.',
    'Insert: create missing, mark isEnd.',
    'Search: traverse, return isEnd.',
    'StartsWith: traverse, return true.',
  ],
};

// ============================================================
// 2. WILDCARD SEARCH — Word Dictionary
// ============================================================
export const wildcardSearch = {
  id: 'wildcard-search',
  patternId: 'trie',
  title: 'Wildcard Search',
  subtitle: 'Word Dictionary with "."',
  type: 'wildcard-search',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Search a Trie for words where "." matches any single lowercase letter.',
    why: 'On ".", every child is a valid next character. DFS + backtracking explores all branches; regular characters follow a single path.',
    when: 'Design Add and Search Words, wildcard pattern matching.',
    properties: [
      'Insert: standard Trie insertion.',
      'Search: DFS; branch on ".", follow on char.',
      'Base case: index == word.length → return node.isEnd.',
    ],
  },

  patternRecognition: {
    clues: ['"Word Dictionary".', '"Wildcard matching with .".', '"Add and search words".'],
    inputs: [
      'Dictionary ["bad", "dad", "mad", "pad"]; queries: search("b.d"), search(".ad"), search(".at")',
      'Strings with "." wildcard characters',
    ],
    constraints: ['O(26^M) worst-case search', 'O(N × L) space'],
  },

  steps: [
    { id: 0, title: 'Insert "bad"', explanation: 'Root has no "b" → create. b has no "a" → create. a has no "d" → create, mark isEnd. Path: Root → b → a → d.', state: { word: 'bad', path: ['Root', 'b', 'a', 'd'], isEnd: true, action: 'Inserted "bad".' } },
    { id: 1, title: 'Insert "dad"', explanation: 'Root has no "d" → create. d has no "a" → create. a has no "d" → create, mark isEnd. Path: Root → d → a → d.', state: { word: 'dad', path: ['Root', 'd', 'a', 'd'], isEnd: true, action: 'Inserted "dad".' } },
    { id: 2, title: 'Insert "mad"', explanation: 'Root has no "m" → create. Then m → a → d. Mark isEnd.', state: { word: 'mad', path: ['Root', 'm', 'a', 'd'], isEnd: true, action: 'Inserted "mad".' } },
    { id: 3, title: 'Insert "pad"', explanation: 'Root has no "p" → create. Then p → a → d. Mark isEnd. Dictionary now has 4 words sharing suffix "ad".', state: { word: 'pad', path: ['Root', 'p', 'a', 'd'], isEnd: true, action: 'Inserted "pad".' } },
    { id: 4, title: 'Search "b.d": literal then wildcard', explanation: 'idx 0 = "b": traverse R→b. idx 1 = ".": wildcard at depth 1. b has only child "a" → follow R→b→a. idx 2 = "d": traverse a→d, isEnd = true → return true.', state: { word: 'b.d', path: ['Root', 'b', 'a', 'd'], isEnd: true, action: 'b→a→d, isEnd true → FOUND.', found: true } },
    { id: 5, title: 'Search ".ad": wildcard at root', explanation: 'idx 0 = ".": try all root children {b, d, m, p}. Try "b" first: b→a→d, isEnd = true → short-circuit return true. Other branches not explored.', state: { word: '.ad', path: ['Root', 'b', 'a', 'd'], isEnd: true, action: 'First branch "b" succeeds → FOUND.', found: true } },
    { id: 6, title: 'Search ".at": wildcard, branch all fail', explanation: 'idx 0 = ".": try "b" → b→a→d, need "t" not "d" → fail. Try "d" → same. Try "m" → same. Try "p" → same. All 4 branches exhausted → return false.', state: { word: '.at', path: ['Root', 'p', 'a', 'd'], isEnd: false, action: 'All 4 branches fail → NOT FOUND.', found: false } },
    { id: 7, title: 'Done', explanation: 'Word Dictionary supports addWord and wildcard search. Each search may branch at up to 26 per ".", but short-circuits on first match.', state: { word: '', path: ['Root'], isEnd: false, action: 'Wildcard search complete.', found: true } },
  ],

  javaCode: `class TrieNode { TrieNode[] ch = new TrieNode[26]; boolean isEnd; }
class WordDictionary {
    TrieNode root = new TrieNode();
    public void addWord(String w) {
        TrieNode c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new TrieNode();
            c = c.ch[i];
        }
        c.isEnd = true;
    }
    public boolean search(String w) { return dfs(w, 0, root); }
    private boolean dfs(String w, int i, TrieNode n) {
        if (n == null) return false;
        if (i == w.length()) return n.isEnd;
        char c = w.charAt(i);
        if (c == '.') {
            for (TrieNode child : n.ch) if (dfs(w, i + 1, child)) return true;
            return false;
        }
        return dfs(w, i + 1, n.ch[c - 'a']);
    }
}`,

  javaExplanation: [
    { line: 'if (c == \'.\')', note: 'Wildcard → branch into every child.' },
    { line: 'for (TrieNode child : n.ch)', note: 'Null-safe check is inside dfs; short-circuit on first match.' },
    { line: 'if (i == w.length()) return n.isEnd;', note: 'Base case must check isEnd, not just node existence.' },
  ],

  jsCode: `class WordDictionary {
  constructor() { this.root = { children: {}, isEnd: false }; }
  addWord(word) {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children[ch]) cur.children[ch] = { children: {}, isEnd: false };
      cur = cur.children[ch];
    }
    cur.isEnd = true;
  }
  search(word) { return this._dfs(word, 0, this.root); }
  _dfs(word, i, node) {
    if (!node) return false;
    if (i === word.length) return node.isEnd;
    const ch = word[i];
    if (ch === '.') {
      for (const child of Object.values(node.children)) {
        if (this._dfs(word, i + 1, child)) return true;
      }
      return false;
    }
    return this._dfs(word, i + 1, node.children[ch]);
  }
}`,

  complexity: { time: 'O(N) insert, O(26^M) search', space: 'O(N × L)', aux: 'O(M)', explanation: 'M = pattern length; worst case every char is ".".' },

  bruteForce: { time: 'O(N × L)', space: 'O(N)', note: 'Store words in a list; check each against the pattern.' },

  commonMistakes: [
    { title: 'Forgetting base case isEnd check', detail: 'Must check i == word.length → return node.isEnd, not just node != null.' },
    { title: 'Not backtracking after a failed wildcard branch', detail: 'On ".", loop all children; do not short-circuit incorrectly.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Design Add and Search Words Data Structure', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', important: true },
  ],

  quickRevision: [
    'Trie + DFS.',
    'Char "." → try all children.',
    'Char c → single child.',
    'Base: i == word.length → return isEnd.',
  ],
};

// ============================================================
// 3. BITWISE TRIE — Maximum XOR
// ============================================================
export const bitwiseTrie = {
  id: 'bitwise-trie',
  patternId: 'trie',
  title: 'Bitwise Trie',
  subtitle: 'Maximum XOR Pair',
  type: 'bitwise-trie',
  difficulty: 'Hard',

  coreConcept: {
    what: 'A Trie where edges are bits (0/1) instead of characters. Numbers are stored MSB-first.',
    why: 'To maximize XOR for a query number, greedily pick the opposite bit at each position from MSB to LSB. This maximizes the resulting XOR bit-by-bit.',
    when: 'Maximum XOR of two numbers, max XOR with a threshold, XOR subarray queries.',
    properties: [
      'Each node has 2 children: 0 and 1.',
      'Insert bits 31 → 0 (or 31 → 0 for Java int).',
      'Query greedily picks 1 - bit if available.',
    ],
  },

  patternRecognition: {
    clues: ['"Maximum XOR of two numbers".', '"Find pair with max XOR".', '"XOR subarray" queries.'],
    inputs: [
      'nums = [3, 10, 5, 7] (4-bit representation: 0011, 1010, 0101, 0111)',
      'Array of non-negative integers; answer = max XOR of any pair',
    ],
    constraints: ['O(N × B) time', 'O(N × B) space', 'B = bit-width (typically 32)'],
  },

  steps: [
    { id: 0, title: 'Init Root', explanation: 'Empty bit-trie. Bit-width = 4 for this example (real code uses 32).', state: { word: 'nums = [3,10,5,7]', path: ['Root'], isEnd: false, action: 'Root created.' } },
    { id: 1, title: 'Insert 3 (0011)', explanation: 'MSB-first: 0, 0, 1, 1. Path: Root → 0 → 0 → 1 → 1. Mark leaf isEnd.', state: { word: '3 (0011)', path: ['Root', '0', '0', '1', '1'], isEnd: true, action: 'Inserted 3: 0→0→1→1.' } },
    { id: 2, title: 'Insert 10 (1010)', explanation: 'Root has no "1" → create. Path: Root → 1 → 0 → 1 → 0.', state: { word: '10 (1010)', path: ['Root', '1', '0', '1', '0'], isEnd: true, action: 'Inserted 10: 1→0→1→0.' } },
    { id: 3, title: 'Insert 5 (0101)', explanation: 'Root→0 exists. Node "0" has no child "1" → create. Path: Root → 0 → 1 → 0 → 1.', state: { word: '5 (0101)', path: ['Root', '0', '1', '0', '1'], isEnd: true, action: 'Inserted 5: 0→1→0→1.' } },
    { id: 4, title: 'Insert 7 (0111)', explanation: 'Root→0 exists. 0→1 exists (from 5). 0→1 has no child "1" → create. 0→1→1 has no child "1" → create. Path: Root → 0 → 1 → 1 → 1.', state: { word: '7 (0111)', path: ['Root', '0', '1', '1', '1'], isEnd: true, action: 'Inserted 7: 0→1→1→1.' } },
    { id: 5, title: 'Query 10 (1010): want 0101', explanation: 'bit3=1, want 0 → Root has 0 → take. bit2=0, want 1 → node "0" has 1 → take. bit1=1, want 0 → node "01" has 0 → take. bit0=0, want 1 → node "010" has 1 → take. XOR = 1111 = 15. Reached leaf of 5.', state: { word: '10 (1010)', path: ['Root', '0', '1', '0', '1'], isEnd: true, action: '10 ^ 5 = 15. Candidate max = 15.' } },
    { id: 6, title: 'Query 3 (0011): want 1100', explanation: 'bit3=0, want 1 → Root has 1 → take (XOR bit3=1). bit2=0, want 1 → node "1" only has 0 → take 0 (XOR bit2=0). bit1=1, want 0 → node "10" only has 1 → take 1 (XOR bit1=0). bit0=1, want 0 → node "101" has 0 → take (XOR bit0=1). XOR = 1001 = 9. Reached leaf of 10.', state: { word: '3 (0011)', path: ['Root', '1', '0', '1', '0'], isEnd: true, action: '3 ^ 10 = 9. Candidate max = 15.' } },
    { id: 7, title: 'Query 5 (0101): want 1010', explanation: 'Opposite of 0101 is 1010 — exists at root→1. Take 1 → 0 → 1 → 0 (path of 10). XOR = 1111 = 15. Matches existing max.', state: { word: '5 (0101)', path: ['Root', '1', '0', '1', '0'], isEnd: true, action: '5 ^ 10 = 15. Max stays 15.' } },
    { id: 8, title: 'Query 7 (0111): want 1000', explanation: 'bit3=0, want 1 → take 1. bit2=1, want 0 → node "1" has 0 → take. bit1=1, want 0 → node "10" has 1 only → take 1. bit0=1, want 0 → node "101" has 0 → take. XOR = 1101 = 13.', state: { word: '7 (0111)', path: ['Root', '1', '0', '1', '0'], isEnd: true, action: '7 ^ 10 = 13. Max stays 15.' } },
    { id: 9, title: 'Done — max XOR = 15', explanation: 'Max XOR across all pairs is 15, achieved by 10 ^ 5. Pair (10, 5) has opposite bits at all 4 positions.', state: { word: 'nums = [3,10,5,7]', path: ['Root', '0', '1', '0', '1'], isEnd: true, action: 'Return max XOR = 15.', found: true } },
  ],

  javaCode: `class BitNode { BitNode[] ch = new BitNode[2]; }
class Solution {
    public int findMaximumXOR(int[] nums) {
        BitNode root = new BitNode();
        for (int n : nums) {
            BitNode c = root;
            for (int i = 31; i >= 0; i--) {
                int b = (n >> i) & 1;
                if (c.ch[b] == null) c.ch[b] = new BitNode();
                c = c.ch[b];
            }
        }
        int best = 0;
        for (int n : nums) {
            BitNode c = root; int cur = 0;
            for (int i = 31; i >= 0; i--) {
                int b = (n >> i) & 1, want = 1 - b;
                if (c.ch[want] != null) { cur |= 1 << i; c = c.ch[want]; }
                else c = c.ch[b];
            }
            best = Math.max(best, cur);
        }
        return best;
    }
}`,

  javaExplanation: [
    { line: 'for (int i = 31; i >= 0; i--)', note: 'MSB to LSB — higher bits contribute exponentially more.' },
    { line: 'int want = 1 - b;', note: 'Want the opposite bit to make XOR bit = 1.' },
    { line: 'if (c.ch[want] != null)', note: 'Prefer opposite bit; else take same bit.' },
  ],

  jsCode: `function findMaximumXOR(nums) {
  const root = { ch: [null, null] };
  for (const n of nums) {
    let c = root;
    for (let i = 31; i >= 0; i--) {
      const b = (n >>> i) & 1;
      if (!c.ch[b]) c.ch[b] = { ch: [null, null] };
      c = c.ch[b];
    }
  }
  let best = 0;
  for (const n of nums) {
    let c = root, cur = 0;
    for (let i = 31; i >= 0; i--) {
      const b = (n >>> i) & 1, want = 1 - b;
      if (c.ch[want]) { cur |= (1 << i); c = c.ch[want]; }
      else c = c.ch[b];
    }
    if (cur > best) best = cur;
  }
  return best;
}`,

  complexity: { time: 'O(N × B)', space: 'O(N × B)', aux: 'O(1)', explanation: 'B = 32; 32 is constant so effectively O(N).' },

  bruteForce: { time: 'O(N²)', space: 'O(1)', note: 'Try all pairs, compute XOR, track max.' },

  commonMistakes: [
    { title: 'Starting from bit 0', detail: 'Must start from MSB — higher bits dominate the value.' },
    { title: 'Not using unsigned shift in JS', detail: 'Use `>>>` for bits; `>>` sign-extends and corrupts negatives.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Maximum XOR of Two Numbers in an Array', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/', important: true },
    { level: 'Hard', title: 'Maximum XOR With an Element From Array', url: 'https://leetcode.com/problems/maximum-xor-with-an-element-from-array/', important: true },
  ],

  quickRevision: [
    'Trie of bits (0/1).',
    'Insert 31 → 0.',
    'Query: greedily pick opposite bit.',
    'XOR result accumulates while traversing.',
  ],
};

// ============================================================
// 4. PREFIX COUNT TRIE — Trie II (Insert / Count / Erase)
// ============================================================
export const prefixCountTrie = {
  id: 'prefix-count-trie',
  patternId: 'trie',
  title: 'Trie II — Prefix Count',
  subtitle: 'Insert, Count, Erase',
  type: 'prefix-count-trie',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Trie that supports insert, countWordsEqualTo, countWordsStartingWith, and erase.',
    why: 'Maintain two counters per node: `cnt` (words passing through this node) and `wordEnd` (words ending at this node). Insert increments both; erase decrements both; counts are O(L) lookups.',
    when: 'Problems needing duplicate-word counts or prefix counts (Striver "Implement Trie II").',
    properties: [
      'cnt = number of words that pass through this node.',
      'wordEnd = number of words that end exactly here.',
      'Duplicate inserts increment counters to 2, 3, ...',
    ],
  },

  patternRecognition: {
    clues: ['"Count words equal to...".', '"Count words starting with...".', '"Erase a word".', '"Trie II" from Striver A2Z.'],
    inputs: [
      'Ops: insert "apple" ×2, insert "app", countWordsEqualTo("apple"), countWordsStartingWith("app"), erase("apple"), countWordsEqualTo("apple"), countWordsStartingWith("app")',
      'Dynamic word operations with counts',
    ],
    constraints: ['O(L) per op', 'O(N × L) space'],
  },

  steps: [
    { id: 0, title: 'Init Root', explanation: 'Root with cnt=0, wordEnd=0. All counters start at zero.', state: { word: '', path: ['Root'], isEnd: false, action: 'Root created (cnt=0, wordEnd=0).' } },
    { id: 1, title: 'Insert "apple" (1st)', explanation: 'Create a→p→p→l→e. Increment cnt at each node to 1. wordEnd at "e" = 1.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'Created path; cnt=1, wordEnd=1 at "e".' } },
    { id: 2, title: 'Insert "apple" (2nd)', explanation: 'Traverse same path. Increment cnt: each node now 2. wordEnd at "e" = 2.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'Duplicate. cnt=2, wordEnd=2 at "e".' } },
    { id: 3, title: 'Insert "app"', explanation: 'Traverse a→p→p (exists). Increment cnt: a=3, p=3, p=3. wordEnd at second "p" = 1. Note: "apple" nodes (l, e) unaffected.', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: true, action: 'cnt: a=3, p=3, p=3. wordEnd at "p"=1.' } },
    { id: 4, title: 'countWordsEqualTo("apple")', explanation: 'Traverse to "e". Read wordEnd = 2. Two copies of "apple" were inserted.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'wordEnd = 2 → return 2.', found: true } },
    { id: 5, title: 'countWordsStartingWith("app")', explanation: 'Traverse to second "p". Read cnt = 3 (2 apples + 1 app).', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: true, action: 'cnt = 3 → return 3.', found: true } },
    { id: 6, title: 'countWordsStartingWith("ap")', explanation: 'Traverse to "p". Read cnt = 3. Same as "app" because all "app*" words pass through "ap".', state: { word: 'ap', path: ['Root', 'a', 'p'], isEnd: false, action: 'cnt = 3 → return 3.', found: true } },
    { id: 7, title: 'erase("apple")', explanation: 'Traverse a→p→p→l→e. Decrement cnt on path: a=2, p=2, p=2, l=1, e=1. Decrement wordEnd at "e": 2 → 1.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'cnt decremented; wordEnd at "e"=1.' } },
    { id: 8, title: 'countWordsEqualTo("apple") after erase', explanation: 'Traverse to "e". Read wordEnd = 1. Now only one "apple" remains.', state: { word: 'apple', path: ['Root', 'a', 'p', 'p', 'l', 'e'], isEnd: true, action: 'wordEnd = 1 → return 1.', found: true } },
    { id: 9, title: 'countWordsStartingWith("app") after erase', explanation: 'Traverse to second "p". Read cnt = 2 (one "apple" + one "app").', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: true, action: 'cnt = 2 → return 2.', found: true } },
  ],

  javaCode: `class Node { Node[] ch = new Node[26]; int cnt = 0, wordEnd = 0; }
class TrieII {
    Node root = new Node();
    public void insert(String w) {
        Node c = root; c.cnt++;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new Node();
            c = c.ch[i]; c.cnt++;
        }
        c.wordEnd++;
    }
    public int countWordsEqualTo(String w) {
        Node c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return 0;
            c = c.ch[i];
        }
        return c.wordEnd;
    }
    public int countWordsStartingWith(String p) {
        Node c = root;
        for (char x : p.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return 0;
            c = c.ch[i];
        }
        return c.cnt;
    }
    public void erase(String w) {
        Node c = root; c.cnt--;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            c = c.ch[i]; c.cnt--;
        }
        c.wordEnd--;
    }
}`,

  javaExplanation: [
    { line: 'c.cnt++;', note: 'Every node on the path records this word passing through.' },
    { line: 'c.wordEnd++;', note: 'Only the terminal node increments wordEnd.' },
    { line: 'return c.wordEnd;', note: 'countWordsEqualTo reads wordEnd at the final node.' },
    { line: 'return c.cnt;', note: 'countWordsStartingWith reads cnt at the prefix node.' },
  ],

  jsCode: `class TrieII {
  constructor() { this.root = { ch: {}, cnt: 0, wordEnd: 0 }; }
  insert(w) {
    let c = this.root; c.cnt++;
    for (const ch of w) {
      if (!c.ch[ch]) c.ch[ch] = { ch: {}, cnt: 0, wordEnd: 0 };
      c = c.ch[ch]; c.cnt++;
    }
    c.wordEnd++;
  }
  countWordsEqualTo(w) {
    let c = this.root;
    for (const ch of w) { if (!c.ch[ch]) return 0; c = c.ch[ch]; }
    return c.wordEnd;
  }
  countWordsStartingWith(p) {
    let c = this.root;
    for (const ch of p) { if (!c.ch[ch]) return 0; c = c.ch[ch]; }
    return c.cnt;
  }
  erase(w) {
    let c = this.root; c.cnt--;
    for (const ch of w) { c = c.ch[ch]; c.cnt--; }
    c.wordEnd--;
  }
}`,

  complexity: { time: 'O(L) per op', space: 'O(N × L)', aux: 'O(1)', explanation: 'Each op walks one path.' },

  bruteForce: { time: 'O(N × L) per query', space: 'O(N)', note: 'Store a list; each count scans all words.' },

  commonMistakes: [
    { title: 'Incrementing only wordEnd', detail: 'Must also increment cnt on every node along the path so prefix counts work.' },
    { title: 'Forgetting to decrement cnt on erase', detail: 'Every node on path must decrement cnt.' },
    { title: 'Returning cnt instead of wordEnd for equal counts', detail: 'EqualTo reads wordEnd; StartingWith reads cnt.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Implement Trie II (Prefix Count)', url: 'https://leetcode.com/problems/implement-trie-ii-prefix-count/', important: true },
    { level: 'Medium', title: 'Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/', important: false },
  ],

  quickRevision: [
    'Two counters per node: cnt and wordEnd.',
    'Insert: cnt++ on every node, wordEnd++ at leaf.',
    'Count equal: wordEnd at leaf.',
    'Count starting: cnt at prefix node.',
    'Erase: reverse of insert.',
  ],
};

// ============================================================
// 5. COMPLETE STRING — Longest word where every prefix is a word
// ============================================================
export const completeString = {
  id: 'complete-string',
  patternId: 'trie',
  title: 'Complete String',
  subtitle: 'Longest Word with All Prefixes',
  type: 'complete-string',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Find the longest word in an array such that every prefix of it is also a word in the array.',
    why: 'Insert all words into a Trie. For each word, walk its path and verify that every node along it has isEnd = true. If all nodes are isEnd, the word is "complete". Track the longest (lexicographically smallest on ties).',
    when: 'Striver A2Z "Complete String"; also useful for prefix-chain problems.',
    properties: [
      'Build Trie once (O(N × L)).',
      'For each word: check every prefix node isEnd.',
      'Tie-break: lexicographically smallest.',
    ],
  },

  patternRecognition: {
    clues: ['"Longest string where all prefixes are present".', '"Complete String" (CodeStudio / GFG).', '"Valid prefix chain".'],
    inputs: [
      'words = ["n", "ni", "nin", "ninj", "ninja", "ninga"]',
      'Expected output: "ninja"',
    ],
    constraints: ['O(N × L) time', 'O(N × L) space'],
  },

  steps: [
    { id: 0, title: 'Init Root', explanation: 'Empty trie; will insert all 6 words then validate.', state: { word: '', path: ['Root'], isEnd: false, action: 'Root created.' } },
    { id: 1, title: 'Insert "n"', explanation: 'Create R→n, mark isEnd.', state: { word: 'n', path: ['Root', 'n'], isEnd: true, action: 'Inserted "n".' } },
    { id: 2, title: 'Insert "ni"', explanation: 'Traverse n (exists), create i, mark isEnd.', state: { word: 'ni', path: ['Root', 'n', 'i'], isEnd: true, action: 'Inserted "ni".' } },
    { id: 3, title: 'Insert "nin"', explanation: 'Traverse n→i, create n, mark isEnd.', state: { word: 'nin', path: ['Root', 'n', 'i', 'n'], isEnd: true, action: 'Inserted "nin".' } },
    { id: 4, title: 'Insert "ninj"', explanation: 'Traverse n→i→n, create j, mark isEnd.', state: { word: 'ninj', path: ['Root', 'n', 'i', 'n', 'j'], isEnd: true, action: 'Inserted "ninj".' } },
    { id: 5, title: 'Insert "ninja"', explanation: 'Traverse n→i→n→j, create a, mark isEnd.', state: { word: 'ninja', path: ['Root', 'n', 'i', 'n', 'j', 'a'], isEnd: true, action: 'Inserted "ninja".' } },
    { id: 6, title: 'Insert "ninga"', explanation: 'Traverse n→i→n (exists), create g (not isEnd), then create a under g, mark isEnd. Note: "ning" was never inserted → path has a non-isEnd node.', state: { word: 'ninga', path: ['Root', 'n', 'i', 'n', 'g', 'a'], isEnd: true, action: 'Inserted "ninga" — "g" not isEnd.' } },
    { id: 7, title: 'Check "n"', explanation: 'Traverse n. isEnd = true. Valid prefix chain. best = "n" (length 1).', state: { word: 'n', path: ['Root', 'n'], isEnd: true, action: '"n" valid. Best = "n".', found: true } },
    { id: 8, title: 'Check "ni"', explanation: 'Traverse n→i. Both nodes isEnd = true. Valid. best = "ni" (length 2).', state: { word: 'ni', path: ['Root', 'n', 'i'], isEnd: true, action: '"ni" valid. Best = "ni".', found: true } },
    { id: 9, title: 'Check "nin"', explanation: 'Traverse n→i→n. All isEnd. Valid. best = "nin" (length 3).', state: { word: 'nin', path: ['Root', 'n', 'i', 'n'], isEnd: true, action: '"nin" valid. Best = "nin".', found: true } },
    { id: 10, title: 'Check "ninj"', explanation: 'All prefix nodes isEnd. Valid. best = "ninj" (length 4).', state: { word: 'ninj', path: ['Root', 'n', 'i', 'n', 'j'], isEnd: true, action: '"ninj" valid. Best = "ninj".', found: true } },
    { id: 11, title: 'Check "ninja"', explanation: 'All 5 prefix nodes isEnd. Valid. best = "ninja" (length 5).', state: { word: 'ninja', path: ['Root', 'n', 'i', 'n', 'j', 'a'], isEnd: true, action: '"ninja" valid. Best = "ninja".', found: true } },
    { id: 12, title: 'Check "ninga" — invalid at "g"', explanation: 'Traverse n→i→n (all isEnd) → g (isEnd = false!). "ning" is not a word, so "ninga" is not complete. Skip.', state: { word: 'ninga', path: ['Root', 'n', 'i', 'n', 'g'], isEnd: false, action: '"g" not isEnd → INVALID.', found: false } },
    { id: 13, title: 'Done — answer = "ninja"', explanation: 'Longest valid complete string is "ninja" (length 5). If multiple strings tie at max length, pick lexicographically smallest — here unique.', state: { word: 'ninja', path: ['Root', 'n', 'i', 'n', 'j', 'a'], isEnd: true, action: 'Return "ninja".', found: true } },
  ],

  javaCode: `class Node { Node[] ch = new Node[26]; boolean isEnd; }
class Solution {
    Node root = new Node();
    public String longestCompleteString(String[] words) {
        for (String w : words) insert(w);
        String best = "";
        for (String w : words) {
            if (isComplete(w)) {
                if (w.length() > best.length() || (w.length() == best.length() && w.compareTo(best) < 0))
                    best = w;
            }
        }
        return best.isEmpty() ? "None" : best;
    }
    private void insert(String w) {
        Node c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new Node();
            c = c.ch[i];
        }
        c.isEnd = true;
    }
    private boolean isComplete(String w) {
        Node c = root;
        for (char x : w.toCharArray()) {
            c = c.ch[x - 'a'];
            if (c == null || !c.isEnd) return false;
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'if (c == null || !c.isEnd) return false;', note: 'Every prefix node must be isEnd.' },
    { line: 'w.compareTo(best) < 0', note: 'Tie-break on lexicographically smallest.' },
  ],

  jsCode: `function longestCompleteString(words) {
  const root = { ch: {}, isEnd: false };
  for (const w of words) {
    let c = root;
    for (const ch of w) {
      if (!c.ch[ch]) c.ch[ch] = { ch: {}, isEnd: false };
      c = c.ch[ch];
    }
    c.isEnd = true;
  }
  let best = '';
  for (const w of words) {
    let c = root, ok = true;
    for (const ch of w) {
      c = c.ch[ch];
      if (!c || !c.isEnd) { ok = false; break; }
    }
    if (ok && (w.length > best.length || (w.length === best.length && w < best))) best = w;
  }
  return best || 'None';
}`,

  complexity: { time: 'O(N × L)', space: 'O(N × L)', aux: 'O(L)', explanation: 'Insert O(N × L); check O(N × L).' },

  bruteForce: { time: 'O(N² × L)', space: 'O(N)', note: 'For each word, check every prefix against a HashSet of all words.' },

  commonMistakes: [
    { title: 'Skipping isEnd check on intermediate nodes', detail: 'Every prefix must be a complete word — not just any prefix.' },
    { title: 'Tie-breaking by first-seen', detail: 'If multiple longest valid, pick lexicographically smallest.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Longest Word in Dictionary (Complete String)', url: 'https://leetcode.com/problems/longest-word-in-dictionary/', important: true },
    { level: 'Medium', title: 'Complete String (CodeStudio)', url: 'https://www.codingninjas.com/codestudio/problems/complete-string_2687860', important: true },
  ],

  quickRevision: [
    'Insert all words into Trie.',
    'Check each word: every prefix node isEnd.',
    'Track longest (lex smallest on tie).',
  ],
};

// ============================================================
// 6. WORD SEARCH II — Trie + Grid Backtracking
// ============================================================
export const wordSearchII = {
  id: 'word-search-ii',
  patternId: 'trie',
  title: 'Word Search II',
  subtitle: 'Trie + Grid Backtracking',
  type: 'word-search-ii',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Find all words from a dictionary that exist in a 2D grid, where paths move 4-directionally and cells cannot be reused within one word.',
    why: 'Building a Trie from the word list lets DFS over the grid prune immediately: as soon as the current path stops matching any Trie prefix, backtrack. This avoids per-word grid scanning.',
    when: 'Word Search II, Boggle, matrix word enumeration.',
    properties: [
      'Build Trie from word list.',
      'DFS from each grid cell along Trie paths.',
      'Prune when Trie path fails.',
      'Mark cell visited before recursing; undo after.',
      'Optional: prune Trie leaves to skip reused words.',
    ],
  },

  patternRecognition: {
    clues: ['"Find all words in a grid".', '"Word Search II" / "Boggle".', '4-directional grid + word dictionary.'],
    inputs: [
      'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]]',
      'words = ["oath", "pea", "eat", "rain"]',
      'Expected: ["eat", "oath"]',
    ],
    constraints: ['O(R × C × 4^L) worst-case', 'L = max word length'],
  },

  steps: [
    { id: 0, title: 'Build Trie', explanation: 'Insert all 4 words: "oath" (o→a→t→h), "pea" (p→e→a), "eat" (e→a→t), "rain" (r→a→i→n). 4 branches from root.', state: { word: '', path: ['Root'], isEnd: false, action: 'Trie: 4 words inserted.' } },
    { id: 1, title: 'Scan grid (0,0) = "o"', explanation: 'Cell (0,0) = "o". "o" is a child of root → start DFS. Current trie prefix: "o".', state: { word: 'o', path: ['Root', 'o'], isEnd: false, action: 'Grid (0,0)="o" matches trie o.' } },
    { id: 2, title: 'DFS (0,0)→(0,1): "oa"', explanation: 'Neighbors of (0,0): (0,1)="a". Trie path "oa" exists (from "oath"). Move to "oa".', state: { word: 'oa', path: ['Root', 'o', 'a'], isEnd: false, action: 'Move to (0,1)="a". Trie: o→a ✓' } },
    { id: 3, title: '(0,1)→(1,1): "oat"', explanation: '(0,1) neighbors: (1,1)="t". Trie path "oat" exists. Move to "oat".', state: { word: 'oat', path: ['Root', 'o', 'a', 't'], isEnd: false, action: 'Move to (1,1)="t". Trie: o→a→t ✓' } },
    { id: 4, title: '(1,1)→(2,1): "oath" FOUND', explanation: '(1,1) neighbor (2,1)="h". Trie path "oath" ends with isEnd = true → FOUND "oath". Add to results. Backtrack.', state: { word: 'oath', path: ['Root', 'o', 'a', 't', 'h'], isEnd: true, action: 'Found "oath". Backtrack.', found: true } },
    { id: 5, title: 'Scan (1,3) = "e"', explanation: 'Continue scanning. Cell (1,3) = "e". "e" is in trie (from "eat"). Start new DFS.', state: { word: 'e', path: ['Root', 'e'], isEnd: false, action: 'Grid (1,3)="e" matches trie e.' } },
    { id: 6, title: '(1,3)→(1,2): "ea"', explanation: '(1,3) neighbor (1,2)="a" (left). Trie path "ea" exists. Move to "ea".', state: { word: 'ea', path: ['Root', 'e', 'a'], isEnd: false, action: 'Move to (1,2)="a". Trie: e→a ✓' } },
    { id: 7, title: '(1,2)→(1,1): "eat" FOUND', explanation: '(1,2) neighbor (1,1)="t" (left). Trie path "eat" ends with isEnd = true → FOUND "eat". Add to results. Backtrack.', state: { word: 'eat', path: ['Root', 'e', 'a', 't'], isEnd: true, action: 'Found "eat". Backtrack.', found: true } },
    { id: 8, title: 'Continue scanning → Done', explanation: 'Continue scanning remaining cells. "pea": p is not on grid (not found). "rain": no valid 4-dir path from (2,3)="r". Results: ["oath", "eat"] (sorted: ["eat", "oath"]).', state: { word: '', path: ['Root'], isEnd: false, action: 'Return ["eat", "oath"].', found: true } },
  ],

  javaCode: `class Node { Node[] ch = new Node[26]; String word = null; }
class Solution {
    int[][] DIRS = {{-1,0},{1,0},{0,-1},{0,1}};
    public List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String w : words) {
            Node c = root;
            for (char x : w.toCharArray()) {
                int i = x - 'a';
                if (c.ch[i] == null) c.ch[i] = new Node();
                c = c.ch[i];
            }
            c.word = w;
        }
        Set<String> res = new HashSet<>();
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++)
                dfs(board, r, c, root, res);
        return new ArrayList<>(res);
    }
    void dfs(char[][] b, int r, int c, Node node, Set<String> res) {
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length) return;
        char ch = b[r][c]; if (ch == '#') return;
        Node next = node.ch[ch - 'a']; if (next == null) return;
        if (next.word != null) res.add(next.word);
        b[r][c] = '#';
        for (int[] d : DIRS) dfs(b, r + d[0], c + d[1], next, res);
        b[r][c] = ch;
    }
}`,

  javaExplanation: [
    { line: 'Node next = node.ch[ch - \'a\']; if (next == null) return;', note: 'Trie pruning — stop DFS as soon as no prefix matches.' },
    { line: 'if (next.word != null) res.add(next.word);', note: 'Store word at leaf; collect on the fly.' },
    { line: 'b[r][c] = \'#\'; ... b[r][c] = ch;', note: 'Mark visited and restore for backtracking.' },
  ],

  jsCode: `function findWords(board, words) {
  const root = { ch: {}, word: null };
  for (const w of words) {
    let c = root;
    for (const ch of w) {
      if (!c.ch[ch]) c.ch[ch] = { ch: {}, word: null };
      c = c.ch[ch];
    }
    c.word = w;
  }
  const DIRS = [[-1,0],[1,0],[0,-1],[0,1]];
  const res = new Set();
  const R = board.length, C = board[0].length;
  function dfs(r, c, node) {
    if (r < 0 || c < 0 || r >= R || c >= C) return;
    const ch = board[r][c];
    if (ch === '#') return;
    const next = node.ch[ch];
    if (!next) return;
    if (next.word) res.add(next.word);
    board[r][c] = '#';
    for (const [dr, dc] of DIRS) dfs(r + dr, c + dc, next);
    board[r][c] = ch;
  }
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) dfs(r, c, root);
  return [...res].sort();
}`,

  complexity: { time: 'O(R × C × 4^L)', space: 'O(N × L + R × C)', aux: 'O(L)', explanation: 'L = max word length; trie prunes heavily in practice.' },

  bruteForce: { time: 'O(N × R × C × 4^L)', space: 'O(R × C)', note: 'DFS per word separately — much slower.' },

  commonMistakes: [
    { title: 'Not restoring grid cell after DFS', detail: 'Must set back to original char to allow reuse in other word paths.' },
    { title: 'Revisiting same word', detail: 'Use a Set for results (or mark trie leaf used) to dedupe.' },
    { title: 'Building Trie per cell', detail: 'Build once before scanning.' },
  ],

  interviewQuestions: [
    { level: 'Hard', title: 'Word Search II', url: 'https://leetcode.com/problems/word-search-ii/', important: true },
    { level: 'Medium', title: 'Word Search', url: 'https://leetcode.com/problems/word-search/', important: true },
  ],

  quickRevision: [
    'Build Trie from words.',
    'DFS from each cell along trie edges.',
    'Prune on missing prefix.',
    'Mark cell visited before recursing, restore after.',
    'Dedupe results with Set.',
  ],
};

// ============================================================
// 7. SEARCH SUGGESTIONS — Top 3 Per Prefix
// ============================================================
export const searchSuggestions = {
  id: 'search-suggestions',
  patternId: 'trie',
  title: 'Search Suggestions System',
  subtitle: 'Top 3 Products Per Prefix',
  type: 'search-suggestions',
  difficulty: 'Medium',

  coreConcept: {
    what: 'For each prefix of searchWord, return up to 3 lexicographically smallest products that start with that prefix.',
    why: 'Sort products first (lexicographic). Then for each prefix, iterate sorted products and collect the first 3 that startWith(prefix). Alternatively, build a Trie and DFS for suggestions — but the sorted-scan approach is simpler and optimal enough.',
    when: 'Search Suggestions System (NeetCode 150). Amazon autocomplete interview classic.',
    properties: [
      'Sort products lexicographically.',
      'For each prefix, take first 3 matches.',
      'Alternative: Trie + sorted DFS.',
    ],
  },

  patternRecognition: {
    clues: ['"Autocomplete" / "suggestions per prefix".', '"Top 3 products" for searchWord prefixes.', '"Search Suggestions System".'],
    inputs: [
      'products = ["apple", "application", "apricot"], searchWord = "app"',
      'Expected: prefix "a" → top 3; "ap" → top 3; "app" → top 3 (as available)',
    ],
    constraints: ['O(N log N + N × L) time', 'O(N × L) space'],
  },

  steps: [
    { id: 0, title: 'Sort Products', explanation: 'Sorted: ["apple", "application", "apricot"]. Lexicographic order ensures first 3 matches are smallest.', state: { word: '', path: ['Root'], isEnd: false, action: 'Sorted: apple, application, apricot.' } },
    { id: 1, title: 'Build Trie', explanation: 'Insert all 3 sorted products. Trie: a→p→p→l→e (apple), a→p→p→l→i→c→a→t→i→o→n (application), a→p→r→i→c→o→t (apricot).', state: { word: '', path: ['Root'], isEnd: false, action: 'Trie: 3 products inserted.' } },
    { id: 2, title: 'Prefix "a" → top 3', explanation: 'Traverse to "a". DFS collects suggestions: ["apple", "application", "apricot"] (all 3, since all start with "a"). Take top 3.', state: { word: 'a', path: ['Root', 'a'], isEnd: false, action: 'Prefix "a" → ["apple","application","apricot"].' } },
    { id: 3, title: 'Prefix "ap" → top 3', explanation: 'Traverse to "ap". Same subtree, still all 3. Take top 3.', state: { word: 'ap', path: ['Root', 'a', 'p'], isEnd: false, action: 'Prefix "ap" → ["apple","application","apricot"].' } },
    { id: 4, title: 'Prefix "app" → top 3', explanation: 'Traverse to "app". Apricot is under "apr" not "app", so excluded. Suggestions: ["apple", "application"] (only 2 available).', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: false, action: 'Prefix "app" → ["apple","application"].' } },
    { id: 5, title: 'Done', explanation: 'Return [["apple","application","apricot"], ["apple","application","apricot"], ["apple","application"]] — one list per prefix of "app".', state: { word: 'app', path: ['Root', 'a', 'p', 'p'], isEnd: false, action: 'Return 3 suggestion lists.', found: true } },
  ],

  javaCode: `class Solution {
    public List<List<String>> suggestedProducts(String[] products, String searchWord) {
        Arrays.sort(products);
        List<List<String>> res = new ArrayList<>();
        int lo = 0, hi = products.length - 1;
        StringBuilder prefix = new StringBuilder();
        for (char c : searchWord.toCharArray()) {
            prefix.append(c);
            while (lo <= hi && !products[lo].startsWith(prefix.toString())) lo++;
            while (lo <= hi && !products[hi].startsWith(prefix.toString())) hi--;
            List<String> cur = new ArrayList<>();
            for (int i = lo; i <= hi && i < lo + 3; i++) cur.add(products[i]);
            res.add(cur);
        }
        return res;
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(products);', note: 'Sort once; suggestions come out lexicographically sorted.' },
    { line: 'while (lo <= hi && !products[lo].startsWith(prefix))', note: 'Shrink left boundary as prefix grows.' },
    { line: 'for (int i = lo; i <= hi && i < lo + 3; i++)', note: 'Take at most 3 matches.' },
  ],

  jsCode: `function suggestedProducts(products, searchWord) {
  const sorted = [...products].sort();
  const res = [];
  let lo = 0, hi = sorted.length - 1;
  let prefix = '';
  for (const ch of searchWord) {
    prefix += ch;
    while (lo <= hi && !sorted[lo].startsWith(prefix)) lo++;
    while (lo <= hi && !sorted[hi].startsWith(prefix)) hi--;
    const cur = [];
    for (let i = lo; i <= hi && i < lo + 3; i++) cur.push(sorted[i]);
    res.push(cur);
  }
  return res;
}`,

  complexity: { time: 'O(N log N + N × L)', space: 'O(N × L)', aux: 'O(L)', explanation: 'Sorting dominates; each prefix shrinks the window monotonically.' },

  bruteForce: { time: 'O(N log N × M × L)', space: 'O(N × M)', note: 'For each prefix, scan all products and collect matching.' },

  commonMistakes: [
    { title: 'Not sorting products first', detail: 'Lexicographic order is required for "smallest 3".' },
    { title: 'Using Trie when sliding window is simpler', detail: 'Sort + two pointers is cleaner; Trie is overkill unless dynamically inserted.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Search Suggestions System', url: 'https://leetcode.com/problems/search-suggestions-system/', important: true },
  ],

  quickRevision: [
    'Sort products.',
    'Two pointers lo, hi over sorted list.',
    'For each prefix char: shrink lo/hi.',
    'Take up to 3 from [lo..hi].',
  ],
};

// ============================================================
// ATTACH IMPLEMENTATIONS — ALL 7 SUBPATTERNS
// ============================================================
const attachAll = [
  [basicTrie, {
    pseudocode: `INSERT(word): walk chars, create missing, mark isEnd
SEARCH(word): walk chars, return isEnd at end
STARTS_WITH(prefix): walk chars, return whether path exists`,
    python: `class TrieNode:
    def __init__(self): self.children = {}; self.is_end = False
class Trie:
    def __init__(self): self.root = TrieNode()
    def insert(self, w):
        n = self.root
        for c in w: n = n.children.setdefault(c, TrieNode())
        n.is_end = True
    def _walk(self, t):
        n = self.root
        for c in t:
            if c not in n.children: return None
            n = n.children[c]
        return n
    def search(self, w):
        n = self._walk(w); return n is not None and n.is_end
    def startsWith(self, p): return self._walk(p) is not None`,
    cpp: `struct Node { array<Node*, 26> ch{}; bool isEnd = false; };
class Trie {
  Node* root = new Node();
  Node* walk(const string& s) {
    Node* n = root;
    for (char c : s) { int i = c - 'a'; if (!n->ch[i]) return nullptr; n = n->ch[i]; }
    return n;
  }
public:
  void insert(const string& w) {
    Node* n = root;
    for (char c : w) { int i = c - 'a'; if (!n->ch[i]) n->ch[i] = new Node(); n = n->ch[i]; }
    n->isEnd = true;
  }
  bool search(const string& w) { Node* n = walk(w); return n && n->isEnd; }
  bool startsWith(const string& p) { return walk(p) != nullptr; }
};`,
    java: `class TrieNode { TrieNode[] ch = new TrieNode[26]; boolean isEnd; }
class Trie {
    TrieNode root = new TrieNode();
    public void insert(String w) {
        TrieNode c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new TrieNode();
            c = c.ch[i];
        }
        c.isEnd = true;
    }
    public boolean search(String w) {
        TrieNode c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return false;
            c = c.ch[i];
        }
        return c.isEnd;
    }
    public boolean startsWith(String p) {
        TrieNode c = root;
        for (char x : p.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return false;
            c = c.ch[i];
        }
        return true;
    }
}`,
  }],

  [wildcardSearch, {
    pseudocode: `SEARCH(node, word, i):
  IF node == null: RETURN false
  IF i == len(word): RETURN node.isEnd
  IF word[i] == '.': TRY all children
  ELSE: follow word[i]`,
    python: `class WordDictionary:
    def __init__(self): self.root = TrieNode()
    def addWord(self, w):
        n = self.root
        for c in w: n = n.children.setdefault(c, TrieNode())
        n.is_end = True
    def search(self, w):
        def dfs(node, i):
            if not node: return False
            if i == len(w): return node.is_end
            c = w[i]
            if c == '.': return any(dfs(ch, i+1) for ch in node.children.values())
            return dfs(node.children.get(c), i+1)
        return dfs(self.root, 0)`,
    cpp: `class WordDictionary {
  struct Node { array<Node*, 26> ch{}; bool isEnd = false; };
  Node* root = new Node();
  bool dfs(Node* n, const string& w, int i) {
    if (!n) return false;
    if (i == w.size()) return n->isEnd;
    if (w[i] == '.') {
      for (Node* c : n->ch) if (dfs(c, w, i + 1)) return true;
      return false;
    }
    return dfs(n->ch[w[i] - 'a'], w, i + 1);
  }
public:
  void addWord(const string& w) {
    Node* n = root;
    for (char c : w) { int i = c - 'a'; if (!n->ch[i]) n->ch[i] = new Node(); n = n->ch[i]; }
    n->isEnd = true;
  }
  bool search(const string& w) { return dfs(root, w, 0); }
};`,
    java: `class WordDictionary {
    TrieNode root = new TrieNode();
    public void addWord(String w) {
        TrieNode c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new TrieNode();
            c = c.ch[i];
        }
        c.isEnd = true;
    }
    public boolean search(String w) { return dfs(w, 0, root); }
    private boolean dfs(String w, int i, TrieNode n) {
        if (n == null) return false;
        if (i == w.length()) return n.isEnd;
        char c = w.charAt(i);
        if (c == '.') {
            for (TrieNode child : n.ch) if (dfs(w, i + 1, child)) return true;
            return false;
        }
        return dfs(w, i + 1, n.ch[c - 'a']);
    }
}`,
  }],

  [bitwiseTrie, {
    pseudocode: `INSERT(num): for bits 31→0 create branches
QUERY(num): for bits 31→0 prefer opposite bit; else take same`,
    python: `class Solution:
    def findMaximumXOR(self, nums):
        root = {}
        for n in nums:
            node = root
            for b in range(31, -1, -1):
                node = node.setdefault((n >> b) & 1, {})
        best = 0
        for n in nums:
            node, cur = root, 0
            for b in range(31, -1, -1):
                bit = (n >> b) & 1
                if (1 - bit) in node: cur |= 1 << b; node = node[1 - bit]
                else: node = node[bit]
            best = max(best, cur)
        return best`,
    cpp: `class Solution {
  struct Node { Node* ch[2] = {nullptr, nullptr}; };
public:
  int findMaximumXOR(vector<int>& nums) {
    Node root;
    for (int n : nums) {
      Node* c = &root;
      for (int i = 31; i >= 0; i--) {
        int b = (n >> i) & 1;
        if (!c->ch[b]) c->ch[b] = new Node();
        c = c->ch[b];
      }
    }
    int best = 0;
    for (int n : nums) {
      Node* c = &root; int cur = 0;
      for (int i = 31; i >= 0; i--) {
        int b = (n >> i) & 1, want = 1 - b;
        if (c->ch[want]) { cur |= 1 << i; c = c->ch[want]; }
        else c = c->ch[b];
      }
      best = max(best, cur);
    }
    return best;
  }
};`,
    java: `class BitNode { BitNode[] ch = new BitNode[2]; }
class Solution {
    public int findMaximumXOR(int[] nums) {
        BitNode root = new BitNode();
        for (int n : nums) {
            BitNode c = root;
            for (int i = 31; i >= 0; i--) {
                int b = (n >> i) & 1;
                if (c.ch[b] == null) c.ch[b] = new BitNode();
                c = c.ch[b];
            }
        }
        int best = 0;
        for (int n : nums) {
            BitNode c = root; int cur = 0;
            for (int i = 31; i >= 0; i--) {
                int b = (n >> i) & 1, want = 1 - b;
                if (c.ch[want] != null) { cur |= 1 << i; c = c.ch[want]; }
                else c = c.ch[b];
            }
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
  }],

  [prefixCountTrie, {
    pseudocode: `INSERT: cnt++ every node; wordEnd++ at leaf
COUNT_EQUAL: traverse; return wordEnd
COUNT_STARTS: traverse; return cnt
ERASE: cnt-- every node; wordEnd-- at leaf`,
    python: `class TrieII:
    def __init__(self):
        self.root = {'ch': {}, 'cnt': 0, 'end': 0}
    def insert(self, w):
        n = self.root; n['cnt'] += 1
        for c in w:
            n = n['ch'].setdefault(c, {'ch': {}, 'cnt': 0, 'end': 0})
            n['cnt'] += 1
        n['end'] += 1
    def countWordsEqualTo(self, w):
        n = self.root
        for c in w:
            if c not in n['ch']: return 0
            n = n['ch'][c]
        return n['end']
    def countWordsStartingWith(self, p):
        n = self.root
        for c in p:
            if c not in n['ch']: return 0
            n = n['ch'][c]
        return n['cnt']
    def erase(self, w):
        n = self.root; n['cnt'] -= 1
        for c in w:
            n = n['ch'][c]; n['cnt'] -= 1
        n['end'] -= 1`,
    cpp: `class TrieII {
  struct Node { Node* ch[26] = {}; int cnt = 0, end = 0; };
  Node* root = new Node();
public:
  void insert(const string& w) {
    Node* c = root; c->cnt++;
    for (char x : w) {
      int i = x - 'a';
      if (!c->ch[i]) c->ch[i] = new Node();
      c = c->ch[i]; c->cnt++;
    }
    c->end++;
  }
  int countWordsEqualTo(const string& w) {
    Node* c = root;
    for (char x : w) { int i = x - 'a'; if (!c->ch[i]) return 0; c = c->ch[i]; }
    return c->end;
  }
  int countWordsStartingWith(const string& p) {
    Node* c = root;
    for (char x : p) { int i = x - 'a'; if (!c->ch[i]) return 0; c = c->ch[i]; }
    return c->cnt;
  }
  void erase(const string& w) {
    Node* c = root; c->cnt--;
    for (char x : w) { c = c->ch[x - 'a']; c->cnt--; }
    c->end--;
  }
};`,
    java: `class TrieII {
    static class Node { Node[] ch = new Node[26]; int cnt = 0, wordEnd = 0; }
    Node root = new Node();
    public void insert(String w) {
        Node c = root; c.cnt++;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new Node();
            c = c.ch[i]; c.cnt++;
        }
        c.wordEnd++;
    }
    public int countWordsEqualTo(String w) {
        Node c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return 0;
            c = c.ch[i];
        }
        return c.wordEnd;
    }
    public int countWordsStartingWith(String p) {
        Node c = root;
        for (char x : p.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) return 0;
            c = c.ch[i];
        }
        return c.cnt;
    }
    public void erase(String w) {
        Node c = root; c.cnt--;
        for (char x : w.toCharArray()) { c = c.ch[x - 'a']; c.cnt--; }
        c.wordEnd--;
    }
}`,
  }],

  [completeString, {
    pseudocode: `INSERT all words into Trie
FOR each word: walk path, check every node isEnd
TRACK longest (lex-smallest on tie)`,
    python: `def longestCompleteString(words):
    root = {'ch': {}, 'end': False}
    for w in words:
        n = root
        for c in w: n = n['ch'].setdefault(c, {'ch': {}, 'end': False})
        n['end'] = True
    best = ''
    for w in words:
        n = root; ok = True
        for c in w:
            n = n['ch'].get(c)
            if not n or not n['end']: ok = False; break
        if ok and (len(w) > len(best) or (len(w) == len(best) and w < best)):
            best = w
    return best or 'None'`,
    cpp: `string longestCompleteString(vector<string>& words) {
  struct Node { map<char, Node*> ch; bool end = false; };
  Node* root = new Node();
  for (auto& w : words) {
    Node* n = root;
    for (char c : w) { if (!n->ch[c]) n->ch[c] = new Node(); n = n->ch[c]; }
    n->end = true;
  }
  string best = "";
  for (auto& w : words) {
    Node* n = root; bool ok = true;
    for (char c : w) { n = n->ch[c]; if (!n || !n->end) { ok = false; break; } }
    if (ok && (w.size() > best.size() || (w.size() == best.size() && w < best))) best = w;
  }
  return best.empty() ? "None" : best;
}`,
    java: `class Solution {
    static class Node { Node[] ch = new Node[26]; boolean isEnd; }
    Node root = new Node();
    public String longestCompleteString(String[] words) {
        for (String w : words) insert(w);
        String best = "";
        for (String w : words) {
            if (isComplete(w) && (w.length() > best.length() ||
                (w.length() == best.length() && w.compareTo(best) < 0))) best = w;
        }
        return best.isEmpty() ? "None" : best;
    }
    void insert(String w) {
        Node c = root;
        for (char x : w.toCharArray()) {
            int i = x - 'a';
            if (c.ch[i] == null) c.ch[i] = new Node();
            c = c.ch[i];
        }
        c.isEnd = true;
    }
    boolean isComplete(String w) {
        Node c = root;
        for (char x : w.toCharArray()) {
            c = c.ch[x - 'a'];
            if (c == null || !c.isEnd) return false;
        }
        return true;
    }
}`,
  }],

  [wordSearchII, {
    pseudocode: `BUILD Trie from words
FOR each cell:
  DFS along Trie path, 4-dir
  PRUNE if no trie child
  mark/restore cell visited
COLLECT words at isEnd`,
    python: `def findWords(board, words):
    root = {}
    for w in words:
        n = root
        for c in w: n = n.setdefault(c, {})
        n['#'] = w
    DIRS = [(-1,0),(1,0),(0,-1),(0,1)]
    res = set()
    R, C = len(board), len(board[0])
    def dfs(r, c, node):
        if not (0 <= r < R and 0 <= c < C): return
        ch = board[r][c]
        if ch == '#': return
        nxt = node.get(ch)
        if not nxt: return
        if '#' in nxt: res.add(nxt['#'])
        board[r][c] = '#'
        for dr, dc in DIRS: dfs(r + dr, c + dc, nxt)
        board[r][c] = ch
    for r in range(R):
        for c in range(C): dfs(r, c, root)
    return sorted(res)`,
    cpp: `class Solution {
  struct Node { Node* ch[26] = {}; string word; };
  int d[4][2] = {{-1,0},{1,0},{0,-1},{0,1}};
  void dfs(vector<vector<char>>& b, int r, int c, Node* n, set<string>& res) {
    if (r < 0 || c < 0 || r >= b.size() || c >= b[0].size() || b[r][c] == '#') return;
    char ch = b[r][c]; Node* nxt = n->ch[ch - 'a']; if (!nxt) return;
    if (!nxt->word.empty()) res.insert(nxt->word);
    b[r][c] = '#';
    for (auto& dd : d) dfs(b, r + dd[0], c + dd[1], nxt, res);
    b[r][c] = ch;
  }
public:
  vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
    Node root;
    for (auto& w : words) {
      Node* c = &root;
      for (char x : w) { if (!c->ch[x - 'a']) c->ch[x - 'a'] = new Node(); c = c->ch[x - 'a']; }
      c->word = w;
    }
    set<string> res;
    for (int r = 0; r < board.size(); r++)
      for (int c = 0; c < board[0].size(); c++) dfs(board, r, c, &root, res);
    return vector<string>(res.begin(), res.end());
  }
};`,
    java: `class Solution {
    static class Node { Node[] ch = new Node[26]; String word = null; }
    int[][] d = {{-1,0},{1,0},{0,-1},{0,1}};
    public List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String w : words) {
            Node c = root;
            for (char x : w.toCharArray()) {
                int i = x - 'a';
                if (c.ch[i] == null) c.ch[i] = new Node();
                c = c.ch[i];
            }
            c.word = w;
        }
        Set<String> res = new HashSet<>();
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++)
                dfs(board, r, c, root, res);
        return new ArrayList<>(res);
    }
    void dfs(char[][] b, int r, int c, Node n, Set<String> res) {
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] == '#') return;
        char ch = b[r][c]; Node nxt = n.ch[ch - 'a']; if (nxt == null) return;
        if (nxt.word != null) res.add(nxt.word);
        b[r][c] = '#';
        for (int[] dd : d) dfs(b, r + dd[0], c + dd[1], nxt, res);
        b[r][c] = ch;
    }
}`,
  }],

  [searchSuggestions, {
    pseudocode: `SORT products lexicographically
lo, hi = 0, N-1
FOR each char c in searchWord:
  prefix += c
  shrink lo while not startsWith(prefix)
  shrink hi while not startsWith(prefix)
  take products[lo..min(hi, lo+2)]`,
    python: `def suggestedProducts(products, searchWord):
    products = sorted(products)
    res = []
    lo, hi = 0, len(products) - 1
    prefix = ''
    for c in searchWord:
        prefix += c
        while lo <= hi and not products[lo].startswith(prefix): lo += 1
        while lo <= hi and not products[hi].startswith(prefix): hi -= 1
        res.append(products[lo:min(hi + 1, lo + 3)])
    return res`,
    cpp: `vector<vector<string>> suggestedProducts(vector<string>& products, string searchWord) {
  sort(products.begin(), products.end());
  vector<vector<string>> res;
  int lo = 0, hi = products.size() - 1;
  string prefix;
  for (char c : searchWord) {
    prefix.push_back(c);
    while (lo <= hi && products[lo].rfind(prefix, 0) != 0) lo++;
    while (lo <= hi && products[hi].rfind(prefix, 0) != 0) hi--;
    vector<string> cur;
    for (int i = lo; i <= hi && i < lo + 3; i++) cur.push_back(products[i]);
    res.push_back(cur);
  }
  return res;
}`,
    java: `class Solution {
    public List<List<String>> suggestedProducts(String[] products, String searchWord) {
        Arrays.sort(products);
        List<List<String>> res = new ArrayList<>();
        int lo = 0, hi = products.length - 1;
        StringBuilder prefix = new StringBuilder();
        for (char c : searchWord.toCharArray()) {
            prefix.append(c);
            while (lo <= hi && !products[lo].startsWith(prefix.toString())) lo++;
            while (lo <= hi && !products[hi].startsWith(prefix.toString())) hi--;
            List<String> cur = new ArrayList<>();
            for (int i = lo; i <= hi && i < lo + 3; i++) cur.add(products[i]);
            res.add(cur);
        }
        return res;
    }
}`,
  }],
];

attachAll.forEach(([pattern, impl]) => attachImplementations(pattern, impl));

// ============================================================
// EXPORTS — ONLY SUBPATTERNS
// ============================================================
export const trieSubPatterns = [
  basicTrie,
  wildcardSearch,
  bitwiseTrie,
  prefixCountTrie,
  completeString,
  wordSearchII,
  searchSuggestions,
];

export const trieOverview = {
  id: 'trie',
  title: 'Trie (Prefix Tree)',
  subtitle: 'Efficient string retrieval, prefix matching, and bitwise queries',

  introduction:
    'A Trie (pronounced "try") is a tree where each node represents a character (or bit) and paths from the root spell words (or numbers). The killer property is O(L) per operation — independent of dictionary size. Tries power autocomplete, spell checkers, word games, bitwise XOR maximization, and grid word searches.',

  coreConcept: {
    what: 'A tree where each node holds children pointers + an isEnd flag (plus optional counters).',
    why: 'O(L) insert/search/prefix because every operation walks a single root-to-leaf path.',
    when: 'Autocomplete, spell checkers, wildcard matching, bitwise XOR, grid word search, prefix counting.',
  },

  whenToUse: [
    'You need to check whether a prefix exists in a dictionary.',
    'You need to store a word dictionary and search/add strings dynamically.',
    'The problem involves bitwise XOR maximization over a set of numbers.',
    'You need to prune DFS on a grid using dictionary prefixes (Word Search II).',
    'You need dynamic counts of words equal to or starting with a prefix.',
  ],

  recognitionClues: [
    '"Implement a Trie"',
    '"Search for a prefix"',
    '"Word Dictionary" / "Wildcard"',
    '"Maximum XOR"',
    '"Word Search II" / "Boggle"',
    '"Longest word with all prefixes"',
    '"Autocomplete" / "Search Suggestions"',
  ],

  importantProperties: [
    'Each node has up to 26 children (chars) or 2 (bits).',
    'isEnd distinguishes a complete word from a prefix.',
    'Trie II adds cnt (prefix count) + wordEnd (terminal count).',
    'Can be combined with DFS + backtracking for wildcard and grid search.',
    'Time is O(L) per operation, independent of the number of words.',
  ],

  comparison: [
    { aspect: 'Basic Trie', when: 'Insert / search / startsWith', time: 'O(L)', space: 'O(N × L)' },
    { aspect: 'Wildcard Search', when: 'Search with "."', time: 'O(26^M) worst', space: 'O(N × L)' },
    { aspect: 'Bitwise Trie', when: 'Maximum XOR pair', time: 'O(N × B)', space: 'O(N × B)' },
    { aspect: 'Trie II (prefix count)', when: 'Insert / count / erase', time: 'O(L)', space: 'O(N × L)' },
    { aspect: 'Complete String', when: 'Longest all-prefixes word', time: 'O(N × L)', space: 'O(N × L)' },
    { aspect: 'Word Search II', when: 'Trie + grid backtracking', time: 'O(R × C × 4^L)', space: 'O(N × L + R × C)' },
    { aspect: 'Search Suggestions', when: 'Top 3 per prefix', time: 'O(N log N + N × L)', space: 'O(N × L)' },
  ],

  commonMistakes: [
    { title: 'Confusing search and startsWith', detail: 'search checks isEnd; startsWith only checks the path.' },
    { title: 'Forgetting isEnd on intermediate nodes', detail: 'Inserting a longer word after a shorter one must preserve isEnd on the shorter word.' },
    { title: 'Starting bitwise trie from LSB', detail: 'Always MSB-first; higher bits dominate the XOR value.' },
    { title: 'Not restoring grid cell after DFS', detail: 'In Word Search II, backtracking must undo visited marking.' },
    { title: 'Trie II: incrementing only wordEnd', detail: 'Must also increment cnt on every node along the path for prefix counts.' },
    { title: 'Search Suggestions without sorting', detail: 'Lexicographic order is required for "smallest 3".' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/', important: true },
    { level: 'Medium', title: 'Design Add and Search Words Data Structure', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/', important: true },
    { level: 'Medium', title: 'Maximum XOR of Two Numbers in an Array', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/', important: true },
    { level: 'Medium', title: 'Implement Trie II (Prefix Count)', url: 'https://leetcode.com/problems/implement-trie-ii-prefix-count/', important: true },
    { level: 'Medium', title: 'Longest Word in Dictionary (Complete String)', url: 'https://leetcode.com/problems/longest-word-in-dictionary/', important: true },
    { level: 'Hard', title: 'Word Search II', url: 'https://leetcode.com/problems/word-search-ii/', important: true },
    { level: 'Medium', title: 'Search Suggestions System', url: 'https://leetcode.com/problems/search-suggestions-system/', important: true },
    { level: 'Hard', title: 'Maximum XOR With an Element From Array', url: 'https://leetcode.com/problems/maximum-xor-with-an-element-from-array/', important: true },
  ],
};