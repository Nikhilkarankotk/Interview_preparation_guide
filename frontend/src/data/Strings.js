// ============================================================
// PALINDROME CHECK — The Mirror
// ============================================================
export const palindromeCheck = {
  id: 'palindrome-check',
  patternId: 'strings',
  title: 'Palindrome Check',
  subtitle: 'The Mirror',
  type: 'palindrome-check',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Determine if a string reads the same forwards and backwards.',
    why: 'By using two pointers starting at opposite ends, we can compare characters in O(N/2) time.',
    when: 'Valid Palindrome, checking if a string is symmetric, or finding palindromic substrings.',
    properties: [
      'Uses two pointers (Left and Right).',
      'Often requires filtering out non-alphanumeric characters.',
      'Case-insensitive comparison.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Valid Palindrome".',
      '"Reads the same forwards and backwards".',
    ],
    inputs: ['String'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initial Pointers',
      explanation: 'String: "A man, a plan, a canal: Panama". We set L=0 ("A") and R=29 ("a"). Both are alphanumeric. They match (ignoring case). WHY: The outer characters must match to be a palindrome.',
      state: { str: 'A man, a plan, a canal: Panama', left: 0, right: 29, action: 'Match "A" and "a".' },
    },
    {
      id: 1,
      title: 'Skip Space',
      explanation: 'Move inward. L=1 is a space (skip). L becomes 2 ("m"). R=28 is "m". They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 2, right: 28, action: 'Skip space. Match "m".' },
    },
    {
      id: 2,
      title: 'Match "a"',
      explanation: 'Move inward. L=3 ("a"), R=27 ("a"). They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 3, right: 27, action: 'Match "a" and "a".' },
    },
    {
      id: 3,
      title: 'Match "n"',
      explanation: 'Move inward. L=4 ("n"), R=26 ("n"). They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 4, right: 26, action: 'Match "n" and "n".' },
    },
    {
      id: 4,
      title: 'Skip Comma and Space',
      explanation: 'Move inward. L=5 is a comma. Skip. L=6 is a space. Skip. L becomes 7 ("a"). R=25 is "a". They match. WHY: Punctuation and spaces are ignored.',
      state: { str: 'A man, a plan, a canal: Panama', left: 7, right: 25, action: 'Skip ", ". Match "a".' },
    },
    {
      id: 5,
      title: 'Skip Space (Left)',
      explanation: 'Move inward. L=8 is a space. Skip. L becomes 9 ("p"). R=24 is "P". They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 9, right: 24, action: 'Skip space. Match "p" and "P".' },
    },
    {
      id: 6,
      title: 'Match "l"',
      explanation: 'Move inward. L=10 ("l"). R=23 is a space. Skip. R becomes 22 (":"), then 21 ("l"). They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 10, right: 21, action: 'Match "l" and "l".' },
    },
    {
      id: 7,
      title: 'Match "a"',
      explanation: 'Move inward. L=11 ("a"). R=20 ("a"). They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 11, right: 20, action: 'Match "a" and "a".' },
    },
    {
      id: 8,
      title: 'Match "n"',
      explanation: 'Move inward. L=12 ("n"). R=19 ("n"). They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 12, right: 19, action: 'Match "n" and "n".' },
    },
    {
      id: 9,
      title: 'Skip Comma and Match',
      explanation: 'Move inward. L=13 is a comma. Skip. L becomes 14 (space). Skip. L becomes 15 ("a"). R=18 is "a". They match.',
      state: { str: 'A man, a plan, a canal: Panama', left: 15, right: 18, action: 'Skip ", ". Match "a".' },
    },
    {
      id: 10,
      title: 'Midpoint Reached',
      explanation: 'Move inward. L=16 (space). Skip to 17 ("c"). R=17 ("c"). L and R meet. The loop terminates. All characters matched, so it is a valid palindrome.',
      state: { str: 'A man, a plan, a canal: Panama', left: 17, right: 17, action: 'L meets R. Valid!', found: true },
    },
  ],

    pseudocode: `left ← 0
  right ← length(s) - 1

  WHILE left < right:
    WHILE left < right AND s[left] is not alphanumeric:
      left ← left + 1
    WHILE left < right AND s[right] is not alphanumeric:
      right ← right - 1
    IF lowercase(s[left]) != lowercase(s[right]):
      RETURN false
    left ← left + 1
    right ← right - 1

  RETURN true`,

    implementations: {
    python: `def is_palindrome(text: str) -> bool:
    left, right = 0, len(text) - 1

    while left < right:
      while left < right and not text[left].isalnum():
        left += 1
      while left < right and not text[right].isalnum():
        right -= 1
      if text[left].lower() != text[right].lower():
        return False
      left += 1
      right -= 1

    return True`,
    cpp: `#include <string>
  #include <cctype>
  using namespace std;

  bool isPalindrome(const string& text) {
    int left = 0;
    int right = static_cast<int>(text.size()) - 1;

    while (left < right) {
      while (left < right && !isalnum(static_cast<unsigned char>(text[left]))) left++;
      while (left < right && !isalnum(static_cast<unsigned char>(text[right]))) right--;
      if (tolower(static_cast<unsigned char>(text[left])) !=
        tolower(static_cast<unsigned char>(text[right]))) return false;
      left++;
      right--;
    }
    return true;
  }`,
    java: `public class ValidPalindrome {
    public boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;

        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;

            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
    },

  javaCode: `public class ValidPalindrome {
    public boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        
        while (left < right) {
            // Skip non-alphanumeric characters
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
            
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'while (left < right && !Character.isLetterOrDigit(...))', note: 'Skip spaces, commas, and punctuation.' },
    { line: 'Character.toLowerCase(...)', note: 'Compare characters case-insensitively.' },
    { line: 'left++; right--;', note: 'Move pointers inward after a successful match.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We process each character at most once.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Create a reversed copy of the string and compare.',
  },

  commonMistakes: [
    { title: 'Missing the `left < right` check', detail: 'If you only check `isLetterOrDigit`, you might go out of bounds on a string with only punctuation.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
    { level: 'Easy', title: 'Valid Palindrome II', url: 'https://leetcode.com/problems/valid-palindrome-ii/' },
  ],

  quickRevision: [
    'Left = 0, Right = N-1.',
    'Skip non-alphanumeric.',
    'Compare lowercased chars.',
  ],
};

// ============================================================
// VALID ANAGRAM — The Frequency Map
// ============================================================
export const validAnagram = {
  id: 'valid-anagram',
  patternId: 'strings',
  title: 'Valid Anagram',
  subtitle: 'The Frequency Map',
  type: 'valid-anagram',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Determine if two strings are anagrams (contain the exact same characters with the same frequencies).',
    why: 'By counting the frequency of each character in the first string and subtracting for the second, we can verify they match in O(N) time.',
    when: 'Anagrams, permutations, or checking if two strings have the same character counts.',
    properties: [
      'Uses an integer array of size 26 (for a-z).',
      'Increment for string 1, decrement for string 2.',
      'All counts must be 0 at the end.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Valid Anagram".',
      '"Same characters, different order".',
    ],
    inputs: ['Two Strings'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Array',
      explanation: 'String 1: "anagram", String 2: "nagaram". We create an array of size 26 (representing a-z), initialized to 0. WHY: We need to track the difference in character counts between the two strings.',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'Init 26 zeros.' },
    },
    {
      id: 1,
      title: 'Process "a" and "n"',
      explanation: 'Index 0: Add "a" from String 1 (index 0 becomes 1). Subtract "n" from String 2 (index 13 becomes -1).',
      state: { str1: 'anagram', str2: 'nagaram', counts: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'a:+1, n:-1.' },
    },
    {
      id: 2,
      title: 'Process "n" and "a"',
      explanation: 'Index 1: Add "n" from String 1 (index 13 becomes 0). Subtract "a" from String 2 (index 0 becomes 0). They cancel out.',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'n:+1, a:-1.' },
    },
    {
      id: 3,
      title: 'Process "a" and "g"',
      explanation: 'Index 2: Add "a" (index 0 becomes 1). Subtract "g" (index 6 becomes -1).',
      state: { str1: 'anagram', str2: 'nagaram', counts: [1, 0, 0, 0, 0, 0, -1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'a:+1, g:-1.' },
    },
    {
      id: 4,
      title: 'Process "g" and "a"',
      explanation: 'Index 3: Add "g" (index 6 becomes 0). Subtract "a" (index 0 becomes 0).',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'g:+1, a:-1.' },
    },
    {
      id: 5,
      title: 'Process "r" and "r"',
      explanation: 'Index 4: Add "r" (index 17 becomes 1). Subtract "r" (index 17 becomes 0). WHY: The same character is added and subtracted immediately.',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'r:+1, r:-1.' },
    },
    {
      id: 6,
      title: 'Process "a" and "a"',
      explanation: 'Index 5: Add "a" (index 0 becomes 1). Subtract "a" (index 0 becomes 0).',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'a:+1, a:-1.' },
    },
    {
      id: 7,
      title: 'Process "m" and "m"',
      explanation: 'Index 6: Add "m" (index 12 becomes 1). Subtract "m" (index 12 becomes 0).',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'm:+1, m:-1.' },
    },
    {
      id: 8,
      title: 'Final Check',
      explanation: 'We iterate through the counts. All values are exactly 0. This means both strings have the exact same characters with the same frequencies. They are anagrams.',
      state: { str1: 'anagram', str2: 'nagaram', counts: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], action: 'All 0s. Valid Anagram!', found: true },
    },
  ],

  pseudocode: `IF length(s) != length(t):
    RETURN false

count ← array of 26 zeros
FOR i ← 0 TO length(s) - 1:
    count[s[i] - 'a'] ← count[s[i] - 'a'] + 1
    count[t[i] - 'a'] ← count[t[i] - 'a'] - 1

RETURN every value in count is zero`,

  implementations: {
    python: `def is_anagram(first: str, second: str) -> bool:
    if len(first) != len(second):
        return False

    counts = [0] * 26
    for left, right in zip(first, second):
        counts[ord(left) - ord('a')] += 1
        counts[ord(right) - ord('a')] -= 1
    return all(count == 0 for count in counts)`,
    cpp: `#include <string>
#include <array>
using namespace std;

bool isAnagram(const string& first, const string& second) {
    if (first.size() != second.size()) return false;

    array<int, 26> counts{};
    for (int i = 0; i < first.size(); i++) {
        counts[first[i] - 'a']++;
        counts[second[i] - 'a']--;
    }
    for (int count : counts) {
        if (count != 0) return false;
    }
    return true;
}`,
    java: `public class ValidAnagram {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;

        int[] count = new int[26];

        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }

        for (int c : count) {
            if (c != 0) return false;
        }
        return true;
    }
}`,
  },

  javaCode: `public class ValidAnagram {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        
        int[] count = new int[26]; // For lowercase English letters
        
        for (int i = 0; i < s.length(); i++) {
            count[s.charAt(i) - 'a']++;
            count[t.charAt(i) - 'a']--;
        }
        
        for (int c : count) {
            if (c != 0) return false;
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'int[] count = new int[26];', note: 'An array is faster than a HashMap for fixed character sets.' },
    { line: 'count[s.charAt(i) - \'a\']++;', note: 'Increment for the first string.' },
    { line: 'count[t.charAt(i) - \'a\']--;', note: 'Decrement for the second string.' },
    { line: 'if (c != 0) return false;', note: 'If any count is not zero, the strings are not anagrams.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'The array size is fixed at 26, which is O(1) space.',
  },

  bruteForce: {
    time: 'O(N log N)',
    space: 'O(N)',
    note: 'Sort both strings and compare them.',
  },

  commonMistakes: [
    { title: 'Forgetting length check', detail: 'If lengths differ, they cannot be anagrams. Return false immediately.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
    { level: 'Medium', title: 'Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' },
  ],

  quickRevision: [
    'Use int[26] for characters.',
    '++ for string 1, -- for string 2.',
    'All zeros means anagram.',
  ],
};

// ============================================================
// STRING COMPRESSION — In-place Modification
// ============================================================
export const stringCompression = {
  id: 'string-compression',
  patternId: 'strings',
  title: 'String Compression',
  subtitle: 'The Run-Length Encoding',
  type: 'string-compression',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Compress a string of characters in-place by replacing consecutive repeating characters with the character followed by the count.',
    why: 'We use a fast pointer to read through the array and a slow pointer to write the compressed characters.',
    when: 'Run-length encoding, or any in-place string/array modification where you need to overwrite the original data.',
    properties: [
      'In-place (O(1) space).',
      'Two pointers (Read and Write).',
      'Careful with counts > 9 (need to split into digits).',
    ],
  },

  patternRecognition: {
    clues: [
      '"Compress the string in-place".',
      '"Modify the input array in O(1) space".',
    ],
    inputs: ['Array of characters'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Pointers',
      explanation: 'Chars: ["a","a","b","b","c","c","c"]. Read = 0, Write = 0. WHY: Read will scan ahead to count duplicates, while Write will stay behind to build the compressed version.',
      state: { str: 'a a b b c c c', read: 0, write: 0, action: 'Read at a, Write at 0.' },
    },
    {
      id: 1,
      title: 'Count "a"',
      explanation: 'Read counts consecutive "a"s. It moves to index 2. Count = 2. We write "a" at index 0. Write becomes 1.',
      state: { str: 'a a b b c c c', read: 2, write: 1, action: 'Write "a".' },
    },
    {
      id: 2,
      title: 'Write Count for "a"',
      explanation: 'Count > 1, so we write the count "2" at index 1. Write becomes 2.',
      state: { str: 'a 2 b b c c c', read: 2, write: 2, action: 'Write "2".' },
    },
    {
      id: 3,
      title: 'Count "b"',
      explanation: 'Read continues from index 2. Counts consecutive "b"s. Moves to index 4. Count = 2. We write "b" at index 2. Write becomes 3.',
      state: { str: 'a 2 b b c c c', read: 4, write: 3, action: 'Write "b".' },
    },
    {
      id: 4,
      title: 'Write Count for "b"',
      explanation: 'Write the count "2" at index 3. Write becomes 4.',
      state: { str: 'a 2 b 2 c c c', read: 4, write: 4, action: 'Write "2".' },
    },
    {
      id: 5,
      title: 'Count "c"',
      explanation: 'Read continues from index 4. Counts consecutive "c"s. Moves to index 7. Count = 3. We write "c" at index 4. Write becomes 5.',
      state: { str: 'a 2 b 2 c c c', read: 7, write: 5, action: 'Write "c".' },
    },
    {
      id: 6,
      title: 'Write Count for "c"',
      explanation: 'Write the count "3" at index 5. Write becomes 6.',
      state: { str: 'a 2 b 2 c 3', read: 7, write: 6, action: 'Write "3".' },
    },
    {
      id: 7,
      title: 'Final Result',
      explanation: 'Read reaches the end of the array. The algorithm stops. The compressed array is the first 6 characters: "a 2 b 2 c 3". Return the write pointer: 6.',
      state: { str: 'a 2 b 2 c 3', read: 7, write: 6, action: 'Return 6. Done!', found: true },
    },
  ],

    pseudocode: `read ← 0
  write ← 0

  WHILE read < length(chars):
    character ← chars[read]
    count ← 0
    WHILE read < length(chars) AND chars[read] == character:
      read ← read + 1
      count ← count + 1
    chars[write] ← character
    write ← write + 1
    IF count > 1:
      FOR each digit in decimal representation of count:
        chars[write] ← digit
        write ← write + 1

  RETURN write`,

    implementations: {
    python: `def compress(chars: list[str]) -> int:
    read = write = 0

    while read < len(chars):
      character = chars[read]
      end = read
      while end < len(chars) and chars[end] == character:
        end += 1

      chars[write] = character
      write += 1
      count = end - read
      if count > 1:
        for digit in str(count):
          chars[write] = digit
          write += 1
      read = end

    return write`,
    cpp: `#include <vector>
  #include <string>
  using namespace std;

  int compress(vector<char>& chars) {
    int read = 0;
    int write = 0;

    while (read < chars.size()) {
      char character = chars[read];
      int end = read;
      while (end < chars.size() && chars[end] == character) end++;

      chars[write++] = character;
      int count = end - read;
      if (count > 1) {
        for (char digit : to_string(count)) chars[write++] = digit;
      }
      read = end;
    }
    return write;
  }`,
    java: `public class StringCompression {
    public int compress(char[] chars) {
        int write = 0;
        int read = 0;

        while (read < chars.length) {
            char currChar = chars[read];
            int count = 0;

            while (read < chars.length && chars[read] == currChar) {
                read++;
                count++;
            }

            chars[write++] = currChar;

            if (count > 1) {
                for (char c : String.valueOf(count).toCharArray()) {
                    chars[write++] = c;
                }
            }
        }
        return write;
    }
}`,
    },

  javaCode: `public class StringCompression {
    public int compress(char[] chars) {
        int write = 0;
        int read = 0;
        
        while (read < chars.length) {
            char currChar = chars[read];
            int count = 0;
            
            // Count consecutive identical characters
            while (read < chars.length && chars[read] == currChar) {
                read++;
                count++;
            }
            
            // Write the character
            chars[write++] = currChar;
            
            // Write the count (if > 1)
            if (count > 1) {
                for (char c : String.valueOf(count).toCharArray()) {
                    chars[write++] = c;
                }
            }
        }
        return write;
    }
}`,

  javaExplanation: [
    { line: 'while (read < chars.length && chars[read] == currChar)', note: 'Count how many times the current character repeats.' },
    { line: 'chars[write++] = currChar;', note: 'Write the character.' },
    { line: 'if (count > 1)', note: 'If the count is 1, we don\'t write the "1", just the character.' },
    { line: 'String.valueOf(count).toCharArray()', note: 'Handles counts >= 10 by writing each digit separately.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We iterate through the array once, writing in-place.',
  },

  bruteForce: {
    time: 'O(N)',
    space: 'O(N)',
    note: 'Use a StringBuilder or an extra array to build the compressed result.',
  },

  commonMistakes: [
    { title: 'Not handling counts > 9', detail: 'If a character repeats 12 times, you must write "1" and "2" as separate characters, not "12".' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'String Compression', url: 'https://leetcode.com/problems/string-compression/' },
  ],

  quickRevision: [
    'Read counts consecutive chars.',
    'Write char.',
    'If count > 1, write digits.',
    'Return write pointer.',
  ],
};

// ============================================================
// KMP PATTERN SEARCH — The Failure Function
// ============================================================
export const kmpPatternSearch = {
  id: 'kmp-pattern-search',
  patternId: 'strings',
  title: 'KMP Pattern Search',
  subtitle: 'The Failure Function',
  type: 'kmp-pattern-search',
  difficulty: 'Hard',

  coreConcept: {
    what: 'Find the first occurrence of a pattern string inside a text string in O(N+M) time using the LPS (Longest Proper Prefix which is also Suffix) array.',
    why: 'When a mismatch occurs, the LPS array tells us how far back the pattern pointer should jump, so we never re-examine text characters we have already matched.',
    when: 'Single-pattern substring search, especially when the pattern has repeating prefixes (e.g., "AAAB", "ABCABD").',
    properties: [
      'Build LPS array for the pattern in O(M).',
      'Scan the text once in O(N).',
      'Pattern pointer never moves backward past the LPS value at the mismatch position.',
      'Space: O(M) for the LPS array.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find first occurrence of needle in haystack".',
      '"Efficient substring search".',
      '"Pattern matching without backtracking".',
    ],
    inputs: ['Text string (N chars)', 'Pattern string (M chars)'],
    constraints: ['O(N+M) time', 'O(M) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Build LPS Array',
      explanation: 'Pattern: "AAAB". Create lps = [0,0,0,0]. i=1, len=0. "A"=="A" → lps[1]=1, len=1, i=2. "A"=="A" → lps[2]=2, len=2, i=3. "B"!="A" → len=lps[1]=1, check again. "B"!="A" → len=0, lps[3]=0. Result: [0,1,2,0].',
      state: { pattern: 'AAAB', lps: [0, 1, 2, 0], action: 'LPS built: [0,1,2,0].' },
    },
    {
      id: 1,
      title: 'Start Matching',
      explanation: 'Text: "AAACAAAB", Pattern: "AAAB". i=0 (text), j=0 (pattern). T[0]="A"==P[0]="A" → match, i=1, j=1.',
      state: { text: 'AAACAAAB', pattern: 'AAAB', i: 1, j: 1, action: 'Match A. i=1, j=1.' },
    },
    {
      id: 2,
      title: 'Continue Matching',
      explanation: 'T[1]="A"==P[1]="A" → i=2, j=2. T[2]="A"==P[2]="A" → i=3, j=3.',
      state: { text: 'AAACAAAB', pattern: 'AAAB', i: 3, j: 3, action: 'Match AA. i=3, j=3.' },
    },
    {
      id: 3,
      title: 'Mismatch — Use LPS',
      explanation: 'T[3]="C" != P[3]="B". Mismatch! j=lps[j-1]=lps[2]=2. Now compare T[3]="C" vs P[2]="A". Still mismatch. j=lps[1]=1. T[3]="C" vs P[1]="A". Mismatch. j=0. T[3]="C" vs P[0]="A". Mismatch. i=4.',
      state: { text: 'AAACAAAB', pattern: 'AAAB', i: 4, j: 0, action: 'Mismatch at C. Jump via LPS. i=4, j=0.' },
    },
    {
      id: 4,
      title: 'Resume Matching',
      explanation: 'T[4]="A"==P[0]="A" → j=1. T[5]="A"==P[1]="A" → j=2. T[6]="A"==P[2]="A" → j=3. T[7]="B"==P[3]="B" → j=4. j==M, pattern found at index i-j = 8-4 = 4.',
      state: { text: 'AAACAAAB', pattern: 'AAAB', i: 8, j: 4, action: 'Full match! Index = 4.', found: true },
    },
  ],

  pseudocode: `FUNCTION buildLPS(pattern):
  lps ← array of zeros, length M
  len ← 0
  i ← 1
  WHILE i < M:
    IF pattern[i] == pattern[len]:
      len ← len + 1
      lps[i] ← len
      i ← i + 1
    ELSE:
      IF len != 0:
        len ← lps[len - 1]   // don't increment i
      ELSE:
        lps[i] ← 0
        i ← i + 1
  RETURN lps

FUNCTION kmpSearch(text, pattern):
  lps ← buildLPS(pattern)
  i ← 0  // text index
  j ← 0  // pattern index
  WHILE i < N:
    IF text[i] == pattern[j]:
      i ← i + 1
      j ← j + 1
    IF j == M:
      RETURN i - j   // match at this index
    ELSE IF i < N AND text[i] != pattern[j]:
      IF j != 0:
        j ← lps[j - 1]
      ELSE:
        i ← i + 1
  RETURN -1`,

  implementations: {
    python: `def build_lps(pattern: str) -> list[int]:
    m = len(pattern)
    lps = [0] * m
    length = 0  # length of previous longest prefix suffix
    i = 1
    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]  # fall back, don't move i
            else:
                lps[i] = 0
                i += 1
    return lps

def kmp_search(text: str, pattern: str) -> int:
    n, m = len(text), len(pattern)
    if m == 0:
        return 0
    lps = build_lps(pattern)
    i = j = 0
    while i < n:
        if text[i] == pattern[j]:
            i += 1
            j += 1
        if j == m:
            return i - j  # found
        elif i < n and text[i] != pattern[j]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    return -1`,
    cpp: `#include <string>
#include <vector>
using namespace std;

vector<int> buildLPS(const string& pattern) {
    int m = pattern.size();
    vector<int> lps(m, 0);
    int len = 0;
    int i = 1;
    while (i < m) {
        if (pattern[i] == pattern[len]) {
            lps[i++] = ++len;
        } else {
            if (len != 0) len = lps[len - 1];
            else lps[i++] = 0;
        }
    }
    return lps;
}

int kmpSearch(const string& text, const string& pattern) {
    int n = text.size(), m = pattern.size();
    if (m == 0) return 0;
    vector<int> lps = buildLPS(pattern);
    int i = 0, j = 0;
    while (i < n) {
        if (text[i] == pattern[j]) { i++; j++; }
        if (j == m) return i - j;
        else if (i < n && text[i] != pattern[j]) {
            if (j != 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`,
    java: `public class KMPSearch {
    private int[] buildLPS(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int len = 0;
        int i = 1;
        while (i < m) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                lps[i++] = ++len;
            } else {
                if (len != 0) len = lps[len - 1];
                else lps[i++] = 0;
            }
        }
        return lps;
    }

    public int strStr(String haystack, String needle) {
        int n = haystack.length(), m = needle.length();
        if (m == 0) return 0;
        int[] lps = buildLPS(needle);
        int i = 0, j = 0;
        while (i < n) {
            if (haystack.charAt(i) == needle.charAt(j)) { i++; j++; }
            if (j == m) return i - j;
            else if (i < n && haystack.charAt(i) != needle.charAt(j)) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return -1;
    }
}`,
  },

  javaCode: `public class KMPSearch {
    private int[] buildLPS(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int len = 0;
        int i = 1;
        while (i < m) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                lps[i++] = ++len;
            } else {
                if (len != 0) len = lps[len - 1];
                else lps[i++] = 0;
            }
        }
        return lps;
    }

    public int strStr(String haystack, String needle) {
        int n = haystack.length(), m = needle.length();
        if (m == 0) return 0;
        int[] lps = buildLPS(needle);
        int i = 0, j = 0;
        while (i < n) {
            if (haystack.charAt(i) == needle.charAt(j)) { i++; j++; }
            if (j == m) return i - j;
            else if (i < n && haystack.charAt(i) != needle.charAt(j)) {
                if (j != 0) j = lps[j - 1];
                else i++;
            }
        }
        return -1;
    }
}`,

  javaExplanation: [
    { line: 'int[] lps = new int[m];', note: 'LPS[i] stores the length of the longest proper prefix of pattern[0..i] that is also a suffix.' },
    { line: 'if (len != 0) len = lps[len - 1];', note: 'Fall back using the LPS itself — the key insight that avoids O(M²) LPS construction.' },
    { line: 'if (j == m) return i - j;', note: 'Full pattern matched; the start index in text is i - m.' },
    { line: 'if (j != 0) j = lps[j - 1];', note: 'On mismatch, skip re-comparing the already-matched prefix using the LPS value.' },
  ],

  complexity: {
    time: 'O(N+M)',
    space: 'O(M)',
    aux: 'O(M)',
    explanation: 'O(M) to build the LPS array, O(N) for the single pass over the text. Text characters are never re-examined.',
  },

  bruteForce: {
    time: 'O(N×M)',
    space: 'O(1)',
    note: 'Slide the pattern one position at a time and compare all M characters at every position.',
  },

  commonMistakes: [
    { title: 'Off-by-one in LPS build', detail: 'Start i at 1, not 0. lps[0] is always 0 (no proper prefix exists for a single character).' },
    { title: 'Not handling empty pattern', detail: 'An empty pattern matches at index 0 by convention (matches Java\'s String.indexOf behavior).' },
    { title: 'Resetting j incorrectly', detail: 'On mismatch when j==0, increment i (not j). When j>0, set j=lps[j-1], do not reset to 0 unconditionally.' },
  ],

  interviewQuestions: [
    { level: 'Easy', title: 'Find the Index of the First Occurrence in a String (LC 28)', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
    { level: 'Medium', title: 'Repeated Substring Pattern (LC 459)', url: 'https://leetcode.com/problems/repeated-substring-pattern/' },
    { level: 'Medium', title: 'Shortest Palindrome (LC 214)', url: 'https://leetcode.com/problems/shortest-palindrome/' },
  ],

  quickRevision: [
    'Build LPS array in O(M): tracks longest prefix-suffix at each position.',
    'On mismatch: j = lps[j-1] (never rewind i).',
    'Full match when j == M; start index = i - j.',
    'Overall: O(N+M) time, O(M) space.',
  ],
};

// ============================================================
// RABIN-KARP ROLLING HASH — The Sliding Fingerprint
// ============================================================
export const rabinKarpRollingHash = {
  id: 'rabin-karp-rolling-hash',
  patternId: 'strings',
  title: 'Rabin-Karp Rolling Hash',
  subtitle: 'The Sliding Fingerprint',
  type: 'rabin-karp-rolling-hash',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Use a polynomial rolling hash to compute a numeric fingerprint for a window of characters. Slide the window in O(1) by removing the leftmost character and adding the new rightmost character. A hash match triggers a direct character comparison to rule out collisions.',
    why: 'Computing the hash from scratch at every window position would be O(N×M). Rolling updates reduce window hashing to O(1), giving O(N+M) average time.',
    when: 'Substring search, finding duplicate substrings, checking if any permutation of a pattern exists in text, or when you need to match many patterns simultaneously (extend to multi-pattern Aho-Corasick).',
    properties: [
      'Base and modulus are chosen to minimize collisions (prime modulus is common).',
      'Collision: hashes match but strings differ — verify with direct comparison.',
      'Worst case O(N×M) when every window causes a collision.',
      'Excellent for problems like "Repeated DNA Sequences" and "Longest Duplicate Substring".',
    ],
  },

  patternRecognition: {
    clues: [
      '"Find substring" combined with duplicate or repeated.',
      '"Rolling hash" or "fingerprint" mentioned.',
      '"Longest duplicate substring".',
      '"Repeated DNA sequences".',
    ],
    inputs: ['Text string (N chars)', 'Pattern string (M chars) or window size'],
    constraints: ['O(N+M) average time', 'O(1) extra space (beyond output)'],
  },

  steps: [
    {
      id: 0,
      title: 'Compute Pattern Hash',
      explanation: 'Text: "GEEKS FOR GEEKS", Pattern: "GEEK" (M=4). BASE=26, MOD=101. Hash("GEEK") = (G×26³ + E×26² + E×26 + K) mod 101. Also compute h = BASE^(M-1) mod MOD = 26³ mod 101 = 20 (used to remove leftmost char).',
      state: { text: 'GEEKS FOR GEEKS', pattern: 'GEEK', patternHash: 24, windowHash: 24, windowStart: 0, action: 'patternHash = 24. First window hash = 24.' },
    },
    {
      id: 1,
      title: 'First Window Match',
      explanation: 'Window "GEEK" hash == patternHash. Verify by direct comparison: "GEEK" == "GEEK". Match found at index 0!',
      state: { text: 'GEEKS FOR GEEKS', pattern: 'GEEK', windowStart: 0, windowHash: 24, patternHash: 24, action: 'Hash match + verify. Found at index 0.', found: true },
    },
    {
      id: 2,
      title: 'Roll the Window',
      explanation: 'Slide to window "EEKS". Remove "G" (leftmost): windowHash = (windowHash - G×h) mod MOD. Add "S" (new rightmost): windowHash = (windowHash × BASE + S) mod MOD. New hash != patternHash → skip.',
      state: { text: 'GEEKS FOR GEEKS', pattern: 'GEEK', windowStart: 1, windowHash: 15, patternHash: 24, action: 'Roll to EEKS. Hash 15 != 24. Skip.' },
    },
    {
      id: 3,
      title: 'Continue Rolling',
      explanation: 'Keep rolling through " FOR " — none of these windows hash to 24, so all are skipped in O(1) each.',
      state: { text: 'GEEKS FOR GEEKS', pattern: 'GEEK', windowStart: 10, windowHash: 24, patternHash: 24, action: 'Roll to index 10 "GEEK". Hash matches!' },
    },
    {
      id: 4,
      title: 'Second Match',
      explanation: 'Window at index 10 "GEEK" has hash == patternHash. Verify: "GEEK" == "GEEK". Second match at index 10.',
      state: { text: 'GEEKS FOR GEEKS', pattern: 'GEEK', windowStart: 10, windowHash: 24, patternHash: 24, action: 'Found at index 10.', found: true },
    },
  ],

  pseudocode: `FUNCTION rabinKarp(text, pattern):
  N ← length(text)
  M ← length(pattern)
  BASE ← 26
  MOD ← 1_000_000_007

  // h = BASE^(M-1) mod MOD  (used to remove the leading character)
  h ← 1
  FOR i ← 1 TO M-1:
    h ← (h * BASE) mod MOD

  // Compute initial hashes
  patternHash ← 0
  windowHash  ← 0
  FOR i ← 0 TO M-1:
    patternHash ← (patternHash * BASE + ord(pattern[i])) mod MOD
    windowHash  ← (windowHash  * BASE + ord(text[i]))    mod MOD

  FOR i ← 0 TO N-M:
    IF windowHash == patternHash:
      IF text[i .. i+M-1] == pattern:   // verify (handle collision)
        RETURN i

    IF i < N-M:
      // Roll: remove text[i], add text[i+M]
      windowHash ← (windowHash - ord(text[i]) * h) mod MOD
      windowHash ← (windowHash * BASE + ord(text[i+M])) mod MOD
      windowHash ← (windowHash + MOD) mod MOD   // keep positive

  RETURN -1`,

  implementations: {
    python: `def rabin_karp(text: str, pattern: str) -> int:
    n, m = len(text), len(pattern)
    if m == 0:
        return 0
    BASE, MOD = 26, 1_000_000_007

    # h = BASE^(m-1) mod MOD
    h = pow(BASE, m - 1, MOD)

    pat_hash = win_hash = 0
    for i in range(m):
        pat_hash = (pat_hash * BASE + ord(pattern[i])) % MOD
        win_hash = (win_hash * BASE + ord(text[i])) % MOD

    for i in range(n - m + 1):
        if win_hash == pat_hash and text[i:i+m] == pattern:
            return i
        if i < n - m:
            win_hash = (win_hash - ord(text[i]) * h) % MOD
            win_hash = (win_hash * BASE + ord(text[i + m])) % MOD
            win_hash = (win_hash + MOD) % MOD  # keep positive
    return -1


# LC 187 — Repeated DNA Sequences
def findRepeatedDnaSequences(s: str) -> list[str]:
    BASE, MOD = 4, 1_000_000_007
    mapping = {'A': 0, 'C': 1, 'G': 2, 'T': 3}
    n = 10
    seen, result = set(), set()
    h = pow(BASE, n - 1, MOD)
    win_hash = 0
    for i in range(n):
        win_hash = (win_hash * BASE + mapping[s[i]]) % MOD
    seen.add(win_hash)
    for i in range(1, len(s) - n + 1):
        win_hash = (win_hash - mapping[s[i-1]] * h) % MOD
        win_hash = (win_hash * BASE + mapping[s[i+n-1]]) % MOD
        win_hash = (win_hash + MOD) % MOD
        if win_hash in seen:
            result.add(s[i:i+n])
        seen.add(win_hash)
    return list(result)`,
    cpp: `#include <string>
#include <unordered_set>
#include <vector>
using namespace std;

int rabinKarp(const string& text, const string& pattern) {
    int n = text.size(), m = pattern.size();
    if (m == 0) return 0;
    const long long BASE = 26, MOD = 1'000'000'007;

    long long h = 1;
    for (int i = 0; i < m - 1; i++) h = h * BASE % MOD;

    long long patHash = 0, winHash = 0;
    for (int i = 0; i < m; i++) {
        patHash = (patHash * BASE + pattern[i]) % MOD;
        winHash = (winHash * BASE + text[i]) % MOD;
    }

    for (int i = 0; i <= n - m; i++) {
        if (winHash == patHash && text.substr(i, m) == pattern) return i;
        if (i < n - m) {
            winHash = (winHash - (long long)text[i] * h % MOD + MOD) % MOD;
            winHash = (winHash * BASE + text[i + m]) % MOD;
        }
    }
    return -1;
}`,
    java: `public class RabinKarp {
    public int strStr(String text, String pattern) {
        int n = text.length(), m = pattern.length();
        if (m == 0) return 0;
        final long BASE = 26, MOD = 1_000_000_007L;

        // h = BASE^(m-1) mod MOD
        long h = 1;
        for (int i = 0; i < m - 1; i++) h = h * BASE % MOD;

        long patHash = 0, winHash = 0;
        for (int i = 0; i < m; i++) {
            patHash = (patHash * BASE + pattern.charAt(i)) % MOD;
            winHash = (winHash * BASE + text.charAt(i)) % MOD;
        }

        for (int i = 0; i <= n - m; i++) {
            if (winHash == patHash && text.substring(i, i + m).equals(pattern)) {
                return i;
            }
            if (i < n - m) {
                winHash = (winHash - text.charAt(i) * h % MOD + MOD) % MOD;
                winHash = (winHash * BASE + text.charAt(i + m)) % MOD;
            }
        }
        return -1;
    }
}`,
  },

  javaCode: `public class RabinKarp {
    public int strStr(String text, String pattern) {
        int n = text.length(), m = pattern.length();
        if (m == 0) return 0;
        final long BASE = 26, MOD = 1_000_000_007L;

        // h = BASE^(m-1) mod MOD
        long h = 1;
        for (int i = 0; i < m - 1; i++) h = h * BASE % MOD;

        long patHash = 0, winHash = 0;
        for (int i = 0; i < m; i++) {
            patHash = (patHash * BASE + pattern.charAt(i)) % MOD;
            winHash = (winHash * BASE + text.charAt(i)) % MOD;
        }

        for (int i = 0; i <= n - m; i++) {
            if (winHash == patHash && text.substring(i, i + m).equals(pattern)) {
                return i;
            }
            if (i < n - m) {
                winHash = (winHash - text.charAt(i) * h % MOD + MOD) % MOD;
                winHash = (winHash * BASE + text.charAt(i + m)) % MOD;
            }
        }
        return -1;
    }
}`,

  javaExplanation: [
    { line: 'long h = 1; for (int i = 0; i < m - 1; i++) h = h * BASE % MOD;', note: 'Precompute BASE^(m-1) so we can subtract the leading character in O(1).' },
    { line: 'winHash = (winHash - text.charAt(i) * h % MOD + MOD) % MOD;', note: 'Remove the leftmost character. Add MOD before final % to prevent negative values.' },
    { line: 'winHash = (winHash * BASE + text.charAt(i + m)) % MOD;', note: 'Shift window left and incorporate the new rightmost character.' },
    { line: 'text.substring(i, i + m).equals(pattern)', note: 'Hash collision guard: verify character-by-character when hashes match.' },
  ],

  complexity: {
    time: 'O(N+M)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'O(M) to compute the initial hashes, then O(N) rolling updates. Each verification is O(M) but happens rarely with a good hash — amortised O(1) per window.',
  },

  bruteForce: {
    time: 'O(N×M)',
    space: 'O(1)',
    note: 'Compare pattern against every window of size M in the text.',
  },

  commonMistakes: [
    { title: 'Negative hash values', detail: 'After subtracting the leading character, the hash can go negative in languages without Python\'s modular arithmetic. Always add MOD before the final %.' },
    { title: 'Skipping collision verification', detail: 'Hash equality does not guarantee string equality. Always do a direct comparison on a hash hit.' },
    { title: 'Wrong h value', detail: 'h must be BASE^(M-1) mod MOD, not BASE^M. Off-by-one here corrupts every rolling update.' },
    { title: 'Integer overflow', detail: 'Use long (64-bit) for intermediate products when BASE and MOD are large; int overflows silently.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Repeated DNA Sequences (LC 187)', url: 'https://leetcode.com/problems/repeated-dna-sequences/' },
    { level: 'Hard', title: 'Longest Duplicate Substring (LC 1044)', url: 'https://leetcode.com/problems/longest-duplicate-substring/' },
    { level: 'Easy', title: 'Find the Index of the First Occurrence in a String (LC 28)', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
    { level: 'Medium', title: 'Rabin-Karp Algorithm', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
  ],

  quickRevision: [
    'h = BASE^(M-1) mod MOD — needed to drop the leading character.',
    'Roll: remove text[i]×h, multiply by BASE, add text[i+M].',
    'Always add MOD before % to prevent negatives.',
    'Verify on hash match to handle collisions.',
    'Average O(N+M), worst case O(N×M) with many collisions.',
  ],
};

export const stringsSubPatterns = [palindromeCheck, validAnagram, stringCompression, kmpPatternSearch, rabinKarpRollingHash];

export const stringsOverview = {
  id: 'strings',
  title: 'Strings',
  subtitle: 'Character-level processing and manipulation',
  introduction: 'Strings are sequences of characters. In Java, strings are immutable, which means every modification creates a new string. To manipulate strings efficiently in interviews, we often convert them to character arrays or use a StringBuilder.',
  coreConcept: {
    what: 'A sequence of characters.',
    why: 'Strings model text, which is everywhere. Understanding how to traverse, compare, and modify them efficiently is crucial.',
    when: 'Whenever the input involves text, words, or characters.',
  },
  whenToUse: [
    'The problem involves palindromes, anagrams, or substring searches.',
    'You need to parse or format text.',
  ],
  recognitionClues: [
    '"Anagram"',
    '"Palindrome"',
    '"Substring"',
    '"Compress"',
    '"Pattern matching"',
    '"Repeated"',
    '"Rolling hash"',
  ],
  importantProperties: [
    'Immutable in Java (use `toCharArray()` or `StringBuilder`).',
    'O(N) access time by index.',
    'ASCII vs Unicode.',
  ],
  comparison: [
    { aspect: 'Palindrome', when: 'Two Pointers', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Anagram', when: 'Frequency Map', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Compression', when: 'In-place Two Pointers', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Pattern Search', when: 'KMP (LPS array)', time: 'O(N+M)', space: 'O(M)' },
    { aspect: 'Duplicate Substrings', when: 'Rabin-Karp Rolling Hash', time: 'O(N+M) avg', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'String concatenation in a loop', detail: 'Using `str += char` inside a loop creates a new string every time, resulting in O(N²) time. Use `StringBuilder` instead.' },
  ],
  interviewQuestions: [
    { level: 'Easy', title: 'Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' },
    { level: 'Easy', title: 'Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' },
    { level: 'Medium', title: 'Longest Substring Without Repeating Characters', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
    { level: 'Medium', title: 'String Compression', url: 'https://leetcode.com/problems/string-compression/' },
    { level: 'Easy', title: 'Find the Index of the First Occurrence in a String (KMP)', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
    { level: 'Medium', title: 'Repeated DNA Sequences (Rabin-Karp)', url: 'https://leetcode.com/problems/repeated-dna-sequences/' },
    { level: 'Hard', title: 'Longest Duplicate Substring (Rabin-Karp + Binary Search)', url: 'https://leetcode.com/problems/longest-duplicate-substring/' },
  ],
};