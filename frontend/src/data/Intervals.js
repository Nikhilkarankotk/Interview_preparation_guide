import { attachImplementations } from './attachImplementations';

// ============================================================
// 1. MERGE INTERVALS — The Consolidation (LC 56)
// ============================================================
export const mergeIntervals = {
  id: 'merge-intervals',
  patternId: 'intervals',
  title: 'Merge Intervals',
  subtitle: 'The Consolidation',
  type: 'merge-intervals',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort by start time. If the next interval starts at or before the current merged end, extend the end to the max of the two. Otherwise finalize the current interval and start a new one.',
    why: 'After sorting by start, any interval that overlaps the current one MUST start before the current ends. Non-overlap can never appear later — so a single linear pass suffices.',
    when: 'Consolidating overlapping time ranges, scheduling, unifying bookings, merging events.',
    scaleInsight:
      'Sort is O(N log N); the merge pass is one linear scan, O(N). Each interval is visited exactly once and the end time is updated by a single max(). With N=10^5 intervals, total work is ~1.7×10^6 sort ops + 10^5 merge ops, NOT the O(N²)=10^10 that pairwise comparison would need. The pass body is one comparison and one max() per interval — independent of how many overlaps exist.',
    properties: [
      'Sort by start ascending.',
      'Overlap condition: nextStart <= currentEnd.',
      'Merge action: currentEnd = max(currentEnd, nextEnd).',
      'Single linear pass after the sort.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Merge intervals"', '"Overlapping intervals"', '"Consolidate time ranges"',
      'Input is a list of [start, end] pairs', 'Need a reduced set of disjoint ranges',
    ],
    mentalModel:
      'Sort by start time. Then, walking left to right, any overlapping interval must start before the current merged interval ends. Keep extending the end whenever overlap occurs; finalize and start fresh only on a gap.',
    constraintMapping:
      'Brute force pairwise overlap is O(N²) = 10^10 at N=10^5. Sorting is O(N log N) = ~1.7×10^6 — the ONE-TIME sort cost buys a linear merge pass. Sorting by END time would give the wrong "current" interval for merging, so the sort key matters.',
    invariant:
      'After processing index i, `current` holds the merged interval covering all original intervals seen so far that overlap into one connected block.',
  },

  patternRecognition: {
    clues: [
      '"Merge intervals"', '"Overlapping intervals"', 'Consolidating time ranges',
      'List of [start, end] pairs', 'Result must be disjoint',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time', 'O(N) space'],
  },

  steps: [
    { id: 0, title: 'Sort by start time',
      explanation: 'Input: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]] (7 intervals). Sort by start ascending — here it is already sorted. Invariant: after the sort, if interval B has start <= A.end, then B starts before A ends, and no later interval can have start < B.start. current = [1,3], merged = [].',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 0, current: [1,3], merged: [], action: 'Sorted. current=[1,3].' } },
    { id: 1, title: '[2,6] overlaps [1,3] → [1,6]',
      explanation: 'Next interval [2,6]: 2 <= 3 (current end) → overlap. Extend current end: max(3, 6) = 6. current becomes [1,6]. This single max() call merges the overlap with zero extra work.',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 1, current: [1,6], merged: [], action: '2<=3: merge → [1,6].' } },
    { id: 2, title: '[5,7] overlaps [1,6] → [1,7]',
      explanation: 'Next [5,7]: 5 <= 6 → overlap. End = max(6, 7) = 7. current becomes [1,7]. One comparison, one max — O(1).',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 2, current: [1,7], merged: [], action: '5<=6: merge → [1,7].' } },
    { id: 3, title: '[8,10] gap → finalize [1,7]',
      explanation: 'Next [8,10]: 8 > 7 → no overlap. Finalize [1,7] into merged. Start new current = [8,10].',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 3, current: [8,10], merged: [[1,7]], action: '8>7: add [1,7], current=[8,10].' } },
    { id: 4, title: '[15,18] gap → finalize [8,10]',
      explanation: 'Next [15,18]: 15 > 10 → no overlap. Finalize [8,10], start current = [15,18].',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 4, current: [15,18], merged: [[1,7],[8,10]], action: '15>10: add [8,10], current=[15,18].' } },
    { id: 5, title: '[17,20] overlaps [15,18] → [15,20]',
      explanation: 'Next [17,20]: 17 <= 18 → overlap. End = max(18, 20) = 20. current = [15,20].',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 5, current: [15,20], merged: [[1,7],[8,10]], action: '17<=18: merge → [15,20].' } },
    { id: 6, title: '[22,25] gap → finalize [15,20]',
      explanation: 'Next [22,25]: 22 > 20 → no overlap. Finalize [15,20], start current = [22,25].',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 6, current: [22,25], merged: [[1,7],[8,10],[15,20]], action: '22>20: add [15,20], current=[22,25].' } },
    { id: 7, title: 'Finalize last interval',
      explanation: 'Loop done. Append current [22,25] to merged. Result: [[1,7],[8,10],[15,20],[22,25]]. Verify: 4 disjoint intervals covering the same total range as the original 7.',
      state: { intervals: [[1,3],[2,6],[5,7],[8,10],[15,18],[17,20],[22,25]], currentIdx: 7, current: [22,25], merged: [[1,7],[8,10],[15,20],[22,25]], action: 'Done.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 intervals, 50% overlap on average. Sort first (O(N log N)), then a single merge pass (O(N)).',
    note: 'Total ~1.7×10^6 comparison + 10^5 merge operations. No nested loops — width of any merge chain does NOT affect cost.',
    trace: [
      { phase: 'sort', note: 'O(N log N) — one-time cost' },
      { phase: 'merge', note: 'O(N) — one comparison + one max() per interval' },
    ],
    result: 'Linear after sort. Same loop body for N=7 or N=10^5.',
  },

  javaCode: `import java.util.*;

public class MergeIntervals {
    public int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> result = new ArrayList<>();
        int[] current = intervals[0];
        result.add(current);
        for (int i = 1; i < intervals.length; i++) {
            int[] next = intervals[i];
            if (next[0] <= current[1]) {
                current[1] = Math.max(current[1], next[1]);
            } else {
                current = next;
                result.add(current);
            }
        }
        return result.toArray(new int[result.size()][]);
    }
}`,

  jsCode: `function merge(intervals) {
  if (intervals.length <= 1) return intervals;
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0].slice()];
  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    const last = result[result.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      result.push([start, end]);
    }
  }
  return result;
}`,

  javaExplanation: [
    { line: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));', note: 'Sort by start. Required for the linear pass to be correct.' },
    { line: 'if (next[0] <= current[1])', note: 'Overlap iff the next interval starts at or before the current ends.' },
    { line: 'current[1] = Math.max(current[1], next[1]);', note: 'Extend the end to cover both.' },
  ],
  jsExplanation: [
    { line: 'intervals.sort((a, b) => a[0] - b[0]);', note: 'Sort by start ascending. Default JS sort is lexicographic — always provide a numeric comparator.' },
    { line: 'const result = [intervals[0].slice()];', note: 'Clone the first interval so the input array is not silently mutated via our result.' },
    { line: 'last[1] = Math.max(last[1], end);', note: 'Extend the current end to cover the overlap.' },
  ],

  complexity: {
    time: 'O(N log N)', space: 'O(N)', aux: 'O(N)',
    explanation: 'Sort is O(N log N). Merge pass is O(N). Result storage is O(N).',
  },
  bruteForce: {
    time: 'O(N²)', space: 'O(N)',
    note: 'Repeatedly compare every pair of intervals and rebuild the output.',
  },
  commonMistakes: [
    { title: 'Forgetting to sort', detail: 'Without sorting by start, the linear pass can miss overlaps that appear later.' },
    { title: 'Sorting by end instead of start', detail: 'Sorting by end makes the "current" interval wrong — you may finalize it prematurely.' },
    { title: 'JS: default sort', detail: 'Array.prototype.sort() without a comparator sorts as strings → [10,20] appears before [2,6].' },
    { title: 'Mutating the input directly', detail: 'LC accepts mutation, but for safety in a visualizer, clone intervals[0] before mutating it via result.' },
  ],
  quickRevision: [
    'Sort by START time.',
    'Overlap iff next.start <= current.end.',
    'Extend end = max(current.end, next.end).',
    'Finalize on gap; append last current at the end.',
  ],
};

attachImplementations(mergeIntervals, {
  pseudocode: `SORT intervals by start ascending
result ← [clone(intervals[0])]
FOR i = 1..n-1:
  IF intervals[i].start <= result.last.end:
    result.last.end ← max(result.last.end, intervals[i].end)
  ELSE:
    result.append(intervals[i])
RETURN result`,
  python: `class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        if len(intervals) <= 1: return intervals
        intervals.sort(key=lambda x: x[0])
        result = [intervals[0][:]]
        for start, end in intervals[1:]:
            if start <= result[-1][1]:
                result[-1][1] = max(result[-1][1], end)
            else:
                result.append([start, end])
        return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        if (intervals.size() <= 1) return intervals;
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> result{intervals[0]};
        for (int i = 1; i < (int)intervals.size(); i++) {
            if (intervals[i][0] <= result.back()[1])
                result.back()[1] = max(result.back()[1], intervals[i][1]);
            else result.push_back(intervals[i]);
        }
        return result;
    }
};`,
});

// ============================================================
// 2. INSERT INTERVAL — The Three-Phase (LC 57)
// ============================================================
export const insertInterval = {
  id: 'insert-interval',
  patternId: 'intervals',
  title: 'Insert Interval',
  subtitle: 'The Three-Phase',
  type: 'insert-interval',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Three sequential phases over the sorted array: (1) append every interval strictly left of new, (2) merge every interval overlapping new (min start, max end), (3) append every interval strictly right of new.',
    why: 'The array is already sorted and non-overlapping, so insertion is O(N) — no need to add-and-resort (O(N log N)). The three phases are disjoint and exhaustive: every existing interval falls into exactly one of them.',
    when: 'Inserting a new interval into a pre-sorted, non-overlapping schedule.',
    scaleInsight:
      'Three linear scans, but combined into a single pass — each interval is visited exactly once. Total O(N). With N=10^5 intervals, ~10^5 comparisons. No sort. The 10^5 vs N=10^5 O(N log N) re-sort would be ~1.7×10^6 — 17× more work just to add one item.',
    properties: [
      'Input must be sorted and non-overlapping.',
      'Phase 1: intervals[i].end < new.start → append.',
      'Phase 2: intervals[i].start <= new.end → expand new (min/max).',
      'Phase 3: append the rest.',
      'Append expanded new once between phases 2 and 3.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Insert a new interval"', '"Add a meeting to a schedule"',
      'Input is already sorted', 'Input intervals are non-overlapping',
      'The new interval may merge with several existing ones',
    ],
    mentalModel:
      'The existing intervals form three disjoint groups relative to the new one: strictly LEFT (end < new.start), OVERLAPPING (start <= new.end), strictly RIGHT (start > new.end). Walk the array once; use one pointer i to switch phases.',
    constraintMapping:
      'Re-sorting after insert is O(N log N). The three-phase scan is O(N). For N=10^5, that is a 17× win on the same problem.',
    invariant:
      'At every index i: intervals[0..i-1] are already finalized in result; every interval from i onwards has not yet been classified.',
  },

  patternRecognition: {
    clues: [
      '"Insert interval"', '"Add a new meeting"', 'Input is already sorted',
      'Non-overlapping existing intervals', 'Result must remain sorted and non-overlapping',
    ],
    inputs: ['Sorted non-overlapping array of [start, end]', 'New interval [start, end]'],
    constraints: ['O(N) time', 'O(N) space'],
  },

  steps: [
    { id: 0, title: 'Phase 1 — [1,2] is strictly left',
      explanation: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], new = [4,8]. i=0, [1,2].end=2 < 4=new.start → strictly left. Append to result. i=1.',
      state: { intervals: [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], newInterval: [4,8], currentIdx: 1, merged: [[1,2]], action: 'Phase 1: add [1,2].' } },
    { id: 1, title: 'Phase 2 begins — [3,5] overlaps',
      explanation: 'i=1, [3,5].start=3 <= 8=new.end → overlap. Expand new: start = min(4, 3) = 3, end = max(8, 5) = 8. new = [3,8]. i=2.',
      state: { intervals: [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], newInterval: [3,8], currentIdx: 2, merged: [[1,2]], action: 'Phase 2: merge [3,5] → [3,8].' } },
    { id: 2, title: 'Phase 2 — [6,7] overlaps, no end change',
      explanation: 'i=2, [6,7].start=6 <= 8=new.end → overlap. start = min(3, 6) = 3, end = max(8, 7) = 8. new stays [3,8] — the merge ran, but the end was already larger.',
      state: { intervals: [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], newInterval: [3,8], currentIdx: 3, merged: [[1,2]], action: 'Merge [6,7] → still [3,8].' } },
    { id: 3, title: 'Phase 2 — [8,10] overlaps, end grows',
      explanation: 'i=3, [8,10].start=8 <= 8=new.end → overlap. start = min(3, 8) = 3, end = max(8, 10) = 10. new = [3,10]. i=4.',
      state: { intervals: [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], newInterval: [3,10], currentIdx: 4, merged: [[1,2]], action: 'Merge [8,10] → [3,10].' } },
    { id: 4, title: 'Phase 2 ends — [12,16] is strictly right',
      explanation: 'i=4, [12,16].start=12 > 10=new.end → Phase 2 finished. Append the fully-expanded new [3,10] to result. Now switch to Phase 3 for the remaining intervals.',
      state: { intervals: [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], newInterval: [3,10], currentIdx: 5, merged: [[1,2],[3,10]], action: 'Overlap ended. Add [3,10].' } },
    { id: 5, title: 'Phase 3 — append the rest',
      explanation: 'Append [12,16], [18,20], [22,25] directly. No more checks — the input is sorted so all remaining intervals are strictly right of [3,10].',
      state: { intervals: [[1,2],[3,5],[6,7],[8,10],[12,16],[18,20],[22,25]], newInterval: [3,10], currentIdx: 6, merged: [[1,2],[3,10],[12,16],[18,20],[22,25]], action: 'Add remaining. Done.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 sorted intervals, insert one new interval in the middle. Single linear pass.',
    note: 'Each interval visited at most once. No sort, no re-scan. ~10^5 comparisons. Re-sort alternative would be ~1.7×10^6.',
    trace: [
      { phase: 'phase1+2+3', note: 'One pass with one pointer i — every interval handled exactly once.' },
    ],
    result: 'O(N) after the sort that was already paid by the input.',
  },

  javaCode: `import java.util.*;

public class InsertInterval {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> result = new ArrayList<>();
        int i = 0, n = intervals.length;
        while (i < n && intervals[i][1] < newInterval[0]) {
            result.add(intervals[i++]);
        }
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
            i++;
        }
        result.add(newInterval);
        while (i < n) result.add(intervals[i++]);
        return result.toArray(new int[result.size()][]);
    }
}`,

  jsCode: `function insert(intervals, newInterval) {
  const result = [];
  let i = 0;
  const n = intervals.length;

  // Phase 1: strictly left of new
  while (i < n && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i]);
    i++;
  }
  // Phase 2: overlap — expand new (min start, max end)
  while (i < n && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
  }
  result.push(newInterval);
  // Phase 3: strictly right of new
  while (i < n) {
    result.push(intervals[i]);
    i++;
  }
  return result;
}`,

  javaExplanation: [
    { line: 'while (i < n && intervals[i][1] < newInterval[0])', note: 'Phase 1: intervals completely to the left.' },
    { line: 'newInterval[0] = Math.min(newInterval[0], intervals[i][0]);', note: 'Phase 2: expand start.' },
    { line: 'newInterval[1] = Math.max(newInterval[1], intervals[i][1]);', note: 'Phase 2: expand end.' },
    { line: 'result.add(newInterval);', note: 'Emit the expanded new interval once, between phases 2 and 3.' },
  ],
  jsExplanation: [
    { line: 'while (i < n && intervals[i][1] < newInterval[0])', note: 'Phase 1: strictly-left intervals, no overlap possible.' },
    { line: 'newInterval[0] = Math.min(newInterval[0], intervals[i][0]);', note: 'Phase 2: expand start.' },
    { line: 'newInterval[1] = Math.max(newInterval[1], intervals[i][1]);', note: 'Phase 2: expand end.' },
    { line: 'result.push(newInterval);', note: 'Emit the merged interval exactly once. Without this, newInterval is lost if it overlapped nothing.' },
  ],

  complexity: {
    time: 'O(N)', space: 'O(N)', aux: 'O(N)',
    explanation: 'Each interval visited at most once across the three phases. Result storage O(N).',
  },
  bruteForce: {
    time: 'O(N log N)', space: 'O(N)',
    note: 'Append newInterval and re-sort, then merge — pays O(N log N) for what could be O(N).',
  },
  commonMistakes: [
    { title: 'Forgetting to append newInterval', detail: 'If newInterval overlaps nothing, you must still emit it between phases 2 and 3.' },
    { title: 'Re-sorting', detail: 'The input is already sorted — adding and re-sorting wastes O(N log N).' },
    { title: 'Merging strict inequality on start', detail: 'Use start <= new.end, not start < new.end — touching intervals should merge (e.g. [1,2] and [2,3] → [1,3]).' },
    { title: 'Mutating newInterval in place', detail: 'LeetCode accepts mutation, but in a visualizer avoid mutating the caller-provided object.' },
  ],
  quickRevision: [
    'Phase 1: intervals[i].end < new.start → append.',
    'Phase 2: intervals[i].start <= new.end → min/max expand new.',
    'Emit new once.',
    'Phase 3: append remaining.',
  ],
};

attachImplementations(insertInterval, {
  pseudocode: `result ← []
i ← 0
WHILE i < n AND intervals[i].end < new.start:
  result.append(intervals[i]); i++
WHILE i < n AND intervals[i].start <= new.end:
  new.start ← min(new.start, intervals[i].start)
  new.end   ← max(new.end,   intervals[i].end)
  i++
result.append(new)
WHILE i < n:
  result.append(intervals[i]); i++
RETURN result`,
  python: `class Solution:
    def insert(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
        result, i, n = [], 0, len(intervals)
        while i < n and intervals[i][1] < newInterval[0]:
            result.append(intervals[i]); i += 1
        while i < n and intervals[i][0] <= newInterval[1]:
            newInterval[0] = min(newInterval[0], intervals[i][0])
            newInterval[1] = max(newInterval[1], intervals[i][1])
            i += 1
        result.append(newInterval)
        result.extend(intervals[i:])
        return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        vector<vector<int>> result;
        int i = 0, n = intervals.size();
        while (i < n && intervals[i][1] < newInterval[0])
            result.push_back(intervals[i++]);
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = min(newInterval[0], intervals[i][0]);
            newInterval[1] = max(newInterval[1], intervals[i][1]);
            i++;
        }
        result.push_back(newInterval);
        while (i < n) result.push_back(intervals[i++]);
        return result;
    }
};`,
});

// ============================================================
// 3. NON-OVERLAPPING INTERVALS — The Eraser (LC 435)
// ============================================================
export const nonOverlappingIntervals = {
  id: 'non-overlapping-intervals',
  patternId: 'intervals',
  title: 'Non-Overlapping Intervals',
  subtitle: 'The Eraser',
  type: 'non-overlapping-intervals',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort by END time, then greedily keep the earliest-finishing interval and discard any later interval that starts before the last kept end. Count the discards.',
    why: 'Earliest-finish is the canonical greedy proof for interval scheduling: any optimal solution can be transformed to one containing the earliest-finishing interval, so keeping it never hurts.',
    when: 'Finding the minimum number of intervals to remove to make the rest non-overlapping, or maximum number of activities one person can attend.',
    scaleInsight:
      'Sort is O(N log N); the greedy scan is O(N) with O(1) extra space (only lastEnd is tracked). With N=10^5 intervals, ~1.7×10^6 sort ops + 10^5 scan ops, NOT the O(N²)=10^10 that DP over intervals would need. The scan body is one comparison per interval — completely independent of how many overlaps exist.',
    properties: [
      'Sort by END time (not start).',
      'Track lastEnd (init -∞).',
      'Overlap iff current.start < lastEnd → count++.',
      'Non-overlap iff current.start >= lastEnd → update lastEnd.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Remove minimum intervals"', '"Maximum non-overlapping intervals"',
      '"Erase overlap"', '"Attend maximum meetings"',
      'Classic greedy scheduling with intervals',
    ],
    mentalModel:
      'Keep the interval that ends earliest. Its early end leaves the most room for future intervals. Any interval that starts before that end is doomed to conflict with it — remove the new one, keep the earliest end.',
    constraintMapping:
      'DP over intervals is O(N²). The exchange argument behind earliest-finish gives a one-pass O(N) scan once sorted — a massive win at N=10^5.',
    invariant:
      'lastEnd = end time of the last kept interval. Every interval up to the current index has either been kept (end <= lastEnd, but actually the running min) or removed (start < lastEnd at the moment it was processed).',
  },

  patternRecognition: {
    clues: [
      '"Remove minimum intervals"', '"Maximum non-overlapping intervals"',
      '"Erase overlap"', '"Maximum activities"', '"N meetings in one room"',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time', 'O(1) extra space after sort'],
  },

  steps: [
    { id: 0, title: 'Sort by END time',
      explanation: 'Input: [[1,2],[2,3],[1,3],[3,4],[4,5],[2,4]] (6 intervals). Sort by end ascending → [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]]. Keep [1,2], lastEnd=2, removed=0.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 0, removed: 0, lastEnd: 2, action: 'Sorted by end. Keep [1,2], lastEnd=2.' } },
    { id: 1, title: '[2,3] fits — keep',
      explanation: '[2,3]: start 2 >= lastEnd 2 → no overlap. Keep it. Update lastEnd = 3.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 1, removed: 0, lastEnd: 3, action: '2>=2: keep, lastEnd=3.' } },
    { id: 2, title: '[1,3] overlaps — remove',
      explanation: '[1,3]: start 1 < lastEnd 3 → overlap. Remove. removed = 1.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 2, removed: 1, lastEnd: 3, action: '1<3: remove. removed=1.' } },
    { id: 3, title: '[2,4] overlaps — remove',
      explanation: '[2,4]: start 2 < lastEnd 3 → overlap. Remove. removed = 2.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 3, removed: 2, lastEnd: 3, action: '2<3: remove. removed=2.' } },
    { id: 4, title: '[3,4] fits — keep',
      explanation: '[3,4]: start 3 >= lastEnd 3 → no overlap. Keep. Update lastEnd = 4.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 4, removed: 2, lastEnd: 4, action: '3>=3: keep, lastEnd=4.' } },
    { id: 5, title: '[4,5] fits — keep',
      explanation: '[4,5]: start 4 >= lastEnd 4 → no overlap. Keep. Update lastEnd = 5.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 5, removed: 2, lastEnd: 5, action: '4>=4: keep, lastEnd=5.' } },
    { id: 6, title: 'Answer: 2 removals',
      explanation: 'Loop done. removed = 2. Kept intervals: [1,2], [2,3], [3,4], [4,5] — 4 non-overlapping. Original 6, removed 2.',
      state: { intervals: [[1,2],[2,3],[1,3],[2,4],[3,4],[4,5]], currentIdx: 6, removed: 2, lastEnd: 5, action: 'Answer: 2 removals.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 intervals. Sort by end (O(N log N)), then one linear greedy scan (O(N)).',
    note: 'Scan body is one comparison per interval. No recursion, no DP array. O(1) extra space.',
    trace: [
      { phase: 'sort', note: 'O(N log N) once — sort by end ascending.' },
      { phase: 'scan', note: 'O(N) one-pass; lastEnd is the only state.' },
    ],
    result: 'O(N log N) time, O(1) extra space after the sort.',
  },

  javaCode: `import java.util.*;

public class NonOverlappingIntervals {
    public int eraseOverlapIntervals(int[][] intervals) {
        if (intervals.length == 0) return 0;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
        int removed = 0;
        int lastEnd = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < lastEnd) {
                removed++;
            } else {
                lastEnd = intervals[i][1];
            }
        }
        return removed;
    }
}`,

  jsCode: `function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) return 0;
  intervals.sort((a, b) => a[1] - b[1]);
  let removed = 0;
  let lastEnd = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < lastEnd) {
      removed++;
    } else {
      lastEnd = intervals[i][1];
    }
  }
  return removed;
}`,

  javaExplanation: [
    { line: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));', note: 'Sort by END time — the earliest-finish invariant.' },
    { line: 'if (intervals[i][0] < lastEnd)', note: 'Overlap iff the current interval starts before the last kept interval ends.' },
    { line: 'removed++;', note: 'Discard the current interval (it ends later than lastEnd, so it blocks more future intervals).' },
    { line: 'lastEnd = intervals[i][1];', note: 'No overlap: keep and update the boundary.' },
  ],
  jsExplanation: [
    { line: 'intervals.sort((a, b) => a[1] - b[1]);', note: 'Sort by END, not start — this is the core greedy proof.' },
    { line: 'if (intervals[i][0] < lastEnd) { removed++; }', note: 'Overlap → discard the current interval (keeps the earlier-end one, which frees up more room).' },
    { line: 'lastEnd = intervals[i][1];', note: 'No overlap → keep and extend the boundary.' },
  ],

  complexity: {
    time: 'O(N log N)', space: 'O(1)', aux: 'O(1)',
    explanation: 'Sort dominates. Greedy scan is O(N) with O(1) state.',
  },
  bruteForce: {
    time: 'O(N²)', space: 'O(N)',
    note: 'DP over intervals: dp[i] = max non-overlapping ending at i. O(N²) transitions.',
  },
  commonMistakes: [
    { title: 'Sorting by start time', detail: 'You might keep a long interval [1,100] that blocks dozens of short ones. Always sort by end.' },
    { title: 'Strict vs non-strict overlap', detail: 'Touching intervals ([1,2] and [2,3]) do NOT overlap in this problem. Use start < lastEnd, not <=.' },
    { title: 'Returning kept count', detail: 'The problem asks for REMOVED count, not kept count. removed = N − kept.' },
  ],
  quickRevision: [
    'Sort by END time.',
    'Track lastEnd.',
    'Overlap iff start < lastEnd → removed++.',
    'Else lastEnd = end.',
    'Answer = removed.',
  ],
};

attachImplementations(nonOverlappingIntervals, {
  pseudocode: `SORT intervals by end ascending
removed ← 0
lastEnd ← intervals[0].end
FOR i = 1..n-1:
  IF intervals[i].start < lastEnd:
    removed++
  ELSE:
    lastEnd ← intervals[i].end
RETURN removed`,
  python: `class Solution:
    def eraseOverlapIntervals(self, intervals: list[list[int]]) -> int:
        if not intervals: return 0
        intervals.sort(key=lambda x: x[1])
        removed = 0
        lastEnd = intervals[0][1]
        for start, end in intervals[1:]:
            if start < lastEnd:
                removed += 1
            else:
                lastEnd = end
        return removed`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        if (intervals.empty()) return 0;
        sort(intervals.begin(), intervals.end(),
             [](const auto& a, const auto& b) { return a[1] < b[1]; });
        int removed = 0;
        int lastEnd = intervals[0][1];
        for (int i = 1; i < (int)intervals.size(); i++) {
            if (intervals[i][0] < lastEnd) removed++;
            else lastEnd = intervals[i][1];
        }
        return removed;
    }
};`,
});

// ============================================================
// 4. MEETING ROOMS II — Min-Heap Room Tracker (LC 253)
// ============================================================
export const meetingRoomsII = {
  id: 'meeting-rooms-ii',
  patternId: 'intervals',
  title: 'Meeting Rooms II',
  subtitle: 'Min-Heap Room Tracker',
  type: 'meeting-rooms-ii',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort by start. Maintain a min-heap of active end times. If heap.top() <= current.start, a room has just been freed — pop it. Always push current.end. Answer = maximum heap size.',
    why: 'Sorting by start lets us process meetings chronologically. The min-heap top always gives the earliest-finishing active meeting, so the "can I reuse a room?" decision is O(log N) lookup.',
    when: 'Resource-allocation with concurrent intervals: minimum rooms, minimum workers, minimum servers, maximum simultaneous processes.',
    scaleInsight:
      'Sort is O(N log N); each meeting does O(log N) heap work. Total O(N log N). With N=10^5 meetings, ~1.7×10^6 sort + ~1.7×10^6 heap ops, NOT the O(N²)=10^10 of "count overlaps per meeting". The heap holds at most N end times; both the heap ops and answer are independent of overlap-chain length.',
    properties: [
      'Sort by START ascending.',
      'Min-heap of end times.',
      'Reuse condition: heap.top() <= current.start.',
      'Always push current.end.',
      'Answer = max heap size ever.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Minimum meeting rooms"', '"Minimum platforms"', '"Minimum workers"',
      '"Maximum concurrent intervals at any point"', 'Overlap depth computation',
    ],
    mentalModel:
      'Each active meeting holds a room until it ends. When the earliest-ending active meeting finishes at or before the new meeting starts, that room is free. Track active meetings via a min-heap keyed by end time. The maximum heap size is the peak concurrency.',
    constraintMapping:
      'Brute force counting overlaps per meeting is O(N²). The starts/ends separation trick OR a min-heap both give O(N log N). Heap needs only one sorted pass; starts/ends needs two sorted arrays of N ints — the heap is more flexible (works for streaming inputs).',
    invariant:
      'heap contains the end times of all currently active meetings (meetings whose end > current start have not been popped). Heap size at any moment equals current concurrency.',
  },

  patternRecognition: {
    clues: [
      '"Minimum meeting rooms"', '"Minimum platforms"', '"Minimum workers"',
      '"Maximum concurrent intervals"', 'Given a stream of intervals, find peak overlap',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time', 'O(N) space'],
  },

  steps: [
    { id: 0, title: 'Sort by start time',
      explanation: 'Input: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]] (6 meetings). Sort by start — already sorted. Process in start order. heap=[], rooms=0.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 0, heap: [], rooms: 0, action: 'Sorted. heap=[], rooms=0.' } },
    { id: 1, title: '[0,30] — open room 1',
      explanation: 'Process [0,30]. Heap empty → no room free. Push 30. heap=[30], rooms=1.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 1, heap: [30], rooms: 1, action: 'Push 30. rooms=1.' } },
    { id: 2, title: '[5,10] — open room 2',
      explanation: 'Process [5,10]. heap.top=30 > 5 → ongoing meeting still running. Cannot reuse. Push 10. heap=[10,30], rooms=2.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 2, heap: [10, 30], rooms: 2, action: 'Top 30>5. Push 10. rooms=2.' } },
    { id: 3, title: '[15,20] — reuse room (pop 10)',
      explanation: 'Process [15,20]. heap.top=10 <= 15 → meeting ending at 10 is done. Pop 10. Push 20. heap=[20,30]. rooms stays 2.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 3, heap: [20, 30], rooms: 2, action: 'Top 10<=15. Pop 10, push 20.' } },
    { id: 4, title: '[25,35] — reuse room (pop 20)',
      explanation: 'Process [25,35]. heap.top=20 <= 25 → room freed. Pop 20, push 35. heap=[30,35], rooms=2.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 4, heap: [30, 35], rooms: 2, action: 'Top 20<=25. Pop 20, push 35.' } },
    { id: 5, title: '[30,40] — reuse room (pop 30)',
      explanation: 'Process [30,40]. heap.top=30 <= 30 → meeting ending at 30 is done (touching is OK). Pop 30, push 40. heap=[35,40], rooms=2.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 5, heap: [35, 40], rooms: 2, action: 'Top 30<=30. Pop 30, push 40.' } },
    { id: 6, title: '[38,45] — reuse room (pop 35)',
      explanation: 'Process [38,45]. heap.top=35 <= 38 → room freed. Pop 35, push 45. heap=[40,45], rooms stays 2.',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 6, heap: [40, 45], rooms: 2, action: 'Top 35<=38. Pop 35, push 45.' } },
    { id: 7, title: 'Answer: 2 rooms',
      explanation: 'Loop done. rooms = 2. Peak concurrency was 2: [0,30] concurrent with [5,10]/[15,20]/[25,35]; then [25,35] with [30,40]; then [30,40] with [38,45].',
      state: { intervals: [[0,30],[5,10],[15,20],[25,35],[30,40],[38,45]], currentIdx: 7, heap: [40, 45], rooms: 2, action: 'Answer: 2 rooms.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 meetings. Sort by start (O(N log N)), then heap ops (O(log N)) per meeting.',
    note: 'Each meeting: one heap pop (amortized) and one heap push. Total O(N log N). Peak heap size ≤ N.',
    trace: [
      { phase: 'sort', note: 'O(N log N) once.' },
      { phase: 'heap ops', note: 'N pops + N pushes → O(N log N).' },
    ],
    result: 'O(N log N) total. Peak concurrency = final heap size.',
  },

  javaCode: `import java.util.*;

public class MeetingRoomsII {
    public int minMeetingRooms(int[][] intervals) {
        if (intervals == null || intervals.length == 0) return 0;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int[] interval : intervals) {
            if (!heap.isEmpty() && heap.peek() <= interval[0]) {
                heap.poll();
            }
            heap.offer(interval[1]);
        }
        return heap.size();
    }
}`,

  jsCode: `function minMeetingRooms(intervals) {
  if (intervals.length === 0) return 0;
  // Sort all starts and ends separately (heap alternative)
  const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
  const ends   = intervals.map(i => i[1]).sort((a, b) => a - b);
  let rooms = 0, endIdx = 0;
  for (let i = 0; i < starts.length; i++) {
    if (starts[i] < ends[endIdx]) {
      rooms++;              // need a new room
    } else {
      endIdx++;             // a room freed
    }
  }
  return rooms;
}`,

  javaExplanation: [
    { line: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));', note: 'Sort by start so meetings are processed chronologically.' },
    { line: 'if (!heap.isEmpty() && heap.peek() <= interval[0]) heap.poll();', note: 'Earliest-ending room is free → pop it (room reused).' },
    { line: 'heap.offer(interval[1]);', note: 'Always push current end — this meeting occupies a room now.' },
    { line: 'return heap.size();', note: 'Remaining heap = peak concurrent meetings = answer.' },
  ],
  jsExplanation: [
    { line: 'const starts = intervals.map(i => i[0]).sort((a, b) => a - b);', note: 'JS has no built-in heap. Sort starts and ends separately — equivalent O(N log N).' },
    { line: 'if (starts[i] < ends[endIdx]) rooms++;', note: 'A meeting starts before the earliest end completes → need a new room.' },
    { line: 'else endIdx++;', note: 'Otherwise reuse the freed room (advance the end pointer).' },
    { line: 'return rooms;', note: 'Peak concurrent meetings.' },
  ],

  complexity: {
    time: 'O(N log N)', space: 'O(N)', aux: 'O(N)',
    explanation: 'Sort + N heap ops (Java) or two sorted arrays (JS). Both O(N log N).',
  },
  bruteForce: {
    time: 'O(N²)', space: 'O(N)',
    note: 'For each meeting, count how many other meetings overlap with it. Take the maximum.',
  },
  commonMistakes: [
    { title: 'Sort by end instead of start', detail: 'The heap approach requires chronological processing by start time.' },
    { title: 'Using < instead of <= in reuse check', detail: 'Meeting ending at 10 and another starting at 10 — the room is free. Use heap.peek() <= interval[0].' },
    { title: 'Counting new rooms instead of heap size', detail: 'Only increment "rooms" when no reuse. Or track max heap size.' },
    { title: 'JS: heap not built-in', detail: 'Use the sort-both-arrays approach, or implement a binary heap class manually.' },
  ],
  quickRevision: [
    'Sort by START time.',
    'Min-heap of end times (or two sorted arrays).',
    'If top <= current.start → pop (room reused).',
    'Always push current.end.',
    'Answer = max heap size (or rooms counter).',
  ],
};

attachImplementations(meetingRoomsII, {
  pseudocode: `SORT intervals by start ascending
heap ← empty min-heap of end times
FOR each [start, end] in intervals:
  IF heap NOT empty AND heap.top() <= start:
    heap.pop()
  heap.push(end)
RETURN heap.size()`,
  python: `import heapq

class Solution:
    def minMeetingRooms(self, intervals: list[list[int]]) -> int:
        if not intervals: return 0
        intervals.sort(key=lambda x: x[0])
        heap = []
        for start, end in intervals:
            if heap and heap[0] <= start:
                heapq.heapreplace(heap, end)
            else:
                heapq.heappush(heap, end)
        return len(heap)`,
  cpp: `#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        if (intervals.empty()) return 0;
        sort(intervals.begin(), intervals.end());
        priority_queue<int, vector<int>, greater<int>> heap;
        for (const auto& interval : intervals) {
            if (!heap.empty() && heap.top() <= interval[0])
                heap.pop();
            heap.push(interval[1]);
        }
        return (int)heap.size();
    }
};`,
});

// ============================================================
// 5. MEETING ROOMS — Can Attend All (LC 252)
// ============================================================
export const meetingRooms = {
  id: 'meeting-rooms',
  patternId: 'intervals',
  title: 'Meeting Rooms',
  subtitle: 'The Overlap Detector',
  type: 'meeting-rooms',
  difficulty: 'Easy',

  coreConcept: {
    what: 'Sort by start. If any two consecutive intervals overlap (next.start < prev.end), return false; otherwise true.',
    why: 'After sorting by start, if any interval overlaps with anything, it MUST overlap with its immediate predecessor (whose end is the "running max" of ends seen so far). So a single adjacent comparison catches every overlap.',
    when: 'Can one person attend all meetings? Can all events fit without conflict?',
    scaleInsight:
      'Sort is O(N log N); the check is a single linear pass with one comparison per interval. With N=10^5 meetings, ~1.7×10^6 sort + 10^5 comparisons. Brute-force pairwise is O(N²)=10^10. The check can even early-return on the first overlap, often cutting the N factor.',
    properties: [
      'Sort by START ascending.',
      'Compare adjacent: next.start < prev.end → overlap.',
      'Early return false on first overlap.',
      'Strictly easier than Meeting Rooms II — no heap.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Can attend all meetings"', '"Any two events overlap?"',
      '"Is this schedule conflict-free?"', 'Boolean answer, no counting',
    ],
    mentalModel:
      'Sort by start. Track the end of the interval just processed. If the next interval starts before that end, the two overlap — return false immediately. Otherwise advance the running end.',
    constraintMapping:
      'O(N²) pairwise comparison fails at N=10^5. Sort + one scan is O(N log N). And with early return, worst-case O(N log N), best-case O(N) (if first pair overlaps).',
    invariant:
      'After processing index i, `runningEnd` = max end time of all intervals seen so far (which equals the last interval\'s end after sorting, since ends are non-decreasing... actually NOT guaranteed — ends can go down. Track runningEnd as max.).',
  },

  patternRecognition: {
    clues: [
      '"Can attend all meetings"', '"Any overlap?"', '"Schedule conflict?"',
      'Boolean output, no counting or modification', 'Given sorted or unsorted intervals',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time', 'O(1) extra space'],
  },

  steps: [
    { id: 0, title: 'Sort by start time',
      explanation: 'Input: [[1,3],[4,6],[7,9],[8,10],[11,13],[14,16]] (6 meetings). Sort by start → already sorted. Track prevEnd = 3 (end of [1,3]).',
      state: { intervals: [[1,3],[4,6],[7,9],[8,10],[11,13],[14,16]], currentIdx: 0, prevEnd: 3, action: 'Sorted. prevEnd=3.' } },
    { id: 1, title: '[4,6]: start 4 >= prevEnd 3 ✓',
      explanation: '[4,6]: 4 >= 3 → no overlap. Update prevEnd = 6.',
      state: { intervals: [[1,3],[4,6],[7,9],[8,10],[11,13],[14,16]], currentIdx: 1, prevEnd: 6, action: '4>=3: OK. prevEnd=6.' } },
    { id: 2, title: '[7,9]: start 7 >= prevEnd 6 ✓',
      explanation: '[7,9]: 7 >= 6 → no overlap. Update prevEnd = 9.',
      state: { intervals: [[1,3],[4,6],[7,9],[8,10],[11,13],[14,16]], currentIdx: 2, prevEnd: 9, action: '7>=6: OK. prevEnd=9.' } },
    { id: 3, title: '[8,10]: start 8 < prevEnd 9 ✗ OVERLAP',
      explanation: '[8,10]: 8 < 9 → overlap with [7,9]. Return false immediately. We do NOT process [11,13] or [14,16] — early exit saves work.',
      state: { intervals: [[1,3],[4,6],[7,9],[8,10],[11,13],[14,16]], currentIdx: 3, prevEnd: 9, action: '8<9: OVERLAP. Return false.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 meetings. Sort (O(N log N)), then one linear scan with early exit.',
    note: 'If overlap appears early (e.g. index 3), the scan stops at index 3 — total O(N log N) sort + O(1) check. Worst-case O(N log N).',
    trace: [
      { phase: 'sort', note: 'O(N log N) once.' },
      { phase: 'scan', note: 'O(N) worst case, often much shorter due to early exit.' },
    ],
    result: 'O(N log N) total. No heap, no extra state except prevEnd.',
  },

  javaCode: `import java.util.*;

public class MeetingRooms {
    public boolean canAttendMeetings(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < intervals[i - 1][1]) {
                return false;
            }
        }
        return true;
    }
}`,

  jsCode: `function canAttendMeetings(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < intervals[i - 1][1]) return false;
  }
  return true;
}`,

  javaExplanation: [
    { line: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));', note: 'Sort by start so overlap detection is a single adjacent comparison.' },
    { line: 'if (intervals[i][0] < intervals[i - 1][1]) return false;', note: 'Strict < — touching intervals ([1,2] and [2,3]) do NOT overlap.' },
  ],
  jsExplanation: [
    { line: 'intervals.sort((a, b) => a[0] - b[0]);', note: 'Sort by start.' },
    { line: 'if (intervals[i][0] < intervals[i - 1][1]) return false;', note: 'Touching is OK; only strictly-before-starting overlaps count.' },
  ],

  complexity: {
    time: 'O(N log N)', space: 'O(1)', aux: 'O(1)',
    explanation: 'Sort dominates. Scan is O(N) with early exit and O(1) state.',
  },
  bruteForce: {
    time: 'O(N²)', space: 'O(1)',
    note: 'Nested loops comparing every pair.',
  },
  commonMistakes: [
    { title: 'Using <= instead of <', detail: 'Touching intervals ([1,2] and [2,3]) do NOT overlap. Use strict <.' },
    { title: 'Forgetting to sort', detail: 'Without sorting, adjacent comparison misses non-adjacent overlaps.' },
  ],
  quickRevision: [
    'Sort by START.',
    'Adjacent check: next.start < prev.end → overlap → false.',
    'Otherwise true.',
    'Strict <, not <=.',
  ],
};

attachImplementations(meetingRooms, {
  pseudocode: `SORT intervals by start ascending
FOR i = 1..n-1:
  IF intervals[i].start < intervals[i-1].end:
    RETURN false
RETURN true`,
  python: `class Solution:
    def canAttendMeetings(self, intervals: list[list[int]]) -> bool:
        intervals.sort(key=lambda x: x[0])
        for i in range(1, len(intervals)):
            if intervals[i][0] < intervals[i - 1][1]:
                return False
        return True`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    bool canAttendMeetings(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());
        for (int i = 1; i < (int)intervals.size(); i++)
            if (intervals[i][0] < intervals[i - 1][1]) return false;
        return true;
    }
};`,
});

// ============================================================
// 6. INTERVAL LIST INTERSECTIONS — Two-Pointer (LC 986)
// ============================================================
export const intervalListIntersections = {
  id: 'interval-list-intersections',
  patternId: 'intervals',
  title: 'Interval List Intersections',
  subtitle: 'The Two-Pointer Overlap',
  type: 'interval-list-intersections',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Two pointers i and j on two sorted, disjoint lists. At each step, compute the intersection [max(a.start, b.start), min(a.end, b.end)]. If the intersection is valid (lo <= hi), add it. Advance the pointer whose interval ends first.',
    why: 'Both lists are pre-sorted and disjoint. Advancing the earlier-ending interval is safe because it can no longer intersect any later interval in the other list — its end is already behind the other list\'s current start.',
    when: 'Computing all pairwise intersections between two disjoint schedules, or finding overlapping windows across two sequences of time ranges.',
    scaleInsight:
      'O(M + N) two-pointer: each pointer advances at most once per step → at most M+N total steps. With M=N=10^5, ~2×10^5 operations. NOT the O(M×N)=10^10 of all-pairs comparison. The intersection formula is three Math.max/min calls — constant per step.',
    properties: [
      'Both inputs sorted and internally disjoint.',
      'Two pointers i and j, advance the one ending first.',
      'Intersection: [max(a.start, b.start), min(a.end, b.end)].',
      'Valid iff lo <= hi.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Intersect two interval lists"', '"Common time slots"',
      '"Overlapping windows between two schedules"',
      'Two sorted, disjoint interval lists',
    ],
    mentalModel:
      'Each step overlaps the current pair. Compute the intersection rectangle of the two intervals. Then advance whichever one ENDS first — because any later interval in that list starts strictly after its end, so it cannot intersect the other list\'s current interval (which extends further).',
    constraintMapping:
      'O(M×N) all-pairs is too slow at M=N=10^5. The two-pointer relies on disjointness + sortedness of both lists. Each pointer moves right exactly once per step.',
    invariant:
      'At every step, all pairs (i, j) with i < i_ptr or j < j_ptr have already been considered. No interval before i_ptr can intersect interval[j_ptr] or later.',
  },

  patternRecognition: {
    clues: [
      '"Intersect two interval lists"', '"Common time slots"',
      '"Overlap between two schedules"', 'Both lists sorted and internally disjoint',
    ],
    inputs: ['Two sorted disjoint arrays of [start, end]'],
    constraints: ['O(M + N) time', 'O(M + N) space (output)'],
  },

  steps: [
    { id: 0, title: 'Init pointers i=0, j=0',
      explanation: 'A = [[0,2],[5,10],[13,23],[24,25]] (M=4), B = [[1,5],[8,12],[15,24],[25,26]] (N=4). Result = []. Both lists sorted by start, internally disjoint.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 0, j: 0, result: [], action: 'Init i=0, j=0.' } },
    { id: 1, title: 'A[0]=[0,2], B[0]=[1,5] → [1,2]',
      explanation: 'lo = max(0, 1) = 1, hi = min(2, 5) = 2. lo <= hi → add [1,2]. A[0] ends at 2 < B[0].end 5 → advance i. i=1.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 1, j: 0, result: [[1,2]], action: 'lo=1, hi=2 → [1,2]. Advance i.' } },
    { id: 2, title: 'A[1]=[5,10], B[0]=[1,5] → [5,5]',
      explanation: 'lo = max(5, 1) = 5, hi = min(10, 5) = 5. lo <= hi → add [5,5] (a single-point touch). B[0] ends at 5 < A[1].end 10 → advance j. j=1.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 1, j: 1, result: [[1,2],[5,5]], action: 'lo=5, hi=5 → [5,5]. Advance j.' } },
    { id: 3, title: 'A[1]=[5,10], B[1]=[8,12] → [8,10]',
      explanation: 'lo = max(5, 8) = 8, hi = min(10, 12) = 10. Add [8,10]. A[1] ends at 10 < 12 → advance i. i=2.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 2, j: 1, result: [[1,2],[5,5],[8,10]], action: 'lo=8, hi=10 → [8,10]. Advance i.' } },
    { id: 4, title: 'A[2]=[13,23], B[1]=[8,12] → no overlap',
      explanation: 'lo = max(13, 8) = 13, hi = min(23, 12) = 12. lo > hi → no overlap. B[1] ends at 12 < 23 → advance j. j=2.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 2, j: 2, result: [[1,2],[5,5],[8,10]], action: 'lo=13>12. Advance j.' } },
    { id: 5, title: 'A[2]=[13,23], B[2]=[15,24] → [15,23]',
      explanation: 'lo = max(13, 15) = 15, hi = min(23, 24) = 23. Add [15,23]. A[2] ends at 23 < 24 → advance i. i=3.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 3, j: 2, result: [[1,2],[5,5],[8,10],[15,23]], action: 'lo=15, hi=23 → [15,23]. Advance i.' } },
    { id: 6, title: 'A[3]=[24,25], B[2]=[15,24] → [24,24]',
      explanation: 'lo = max(24, 15) = 24, hi = min(25, 24) = 24. Add [24,24]. B[2] ends at 24 < 25 → advance j. j=3.',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 3, j: 3, result: [[1,2],[5,5],[8,10],[15,23],[24,24]], action: 'lo=24, hi=24 → [24,24]. Advance j.' } },
    { id: 7, title: 'A[3]=[24,25], B[3]=[25,26] → [25,25]',
      explanation: 'lo = max(24, 25) = 25, hi = min(25, 26) = 25. Add [25,25]. A[3] ends at 25 < 26 → advance i. i=4 = M → stop. Result: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]].',
      state: { A: [[0,2],[5,10],[13,23],[24,25]], B: [[1,5],[8,12],[15,24],[25,26]], i: 4, j: 3, result: [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]], action: 'Done. 6 intersections.', found: true } },
  ],

  scaleDemo: {
    input: 'M=N=10^5 sorted disjoint intervals each. Two-pointer touches each interval at most once.',
    note: 'Total steps ≤ M + N = 2×10^5. Each step: 2 max + 2 min + 1 comparison. No all-pairs.',
    trace: [
      { phase: 'step', note: 'At every step, one of i or j advances. Therefore at most M + N steps.' },
    ],
    result: 'O(M + N). Beats O(M×N) = 10^10 by 5 orders of magnitude at M=N=10^5.',
  },

  javaCode: `import java.util.*;

public class IntervalListIntersections {
    public int[][] intervalIntersection(int[][] A, int[][] B) {
        List<int[]> result = new ArrayList<>();
        int i = 0, j = 0;
        while (i < A.length && j < B.length) {
            int lo = Math.max(A[i][0], B[j][0]);
            int hi = Math.min(A[i][1], B[j][1]);
            if (lo <= hi) result.add(new int[]{lo, hi});
            if (A[i][1] < B[j][1]) i++;
            else j++;
        }
        return result.toArray(new int[result.size()][]);
    }
}`,

  jsCode: `function intervalIntersection(A, B) {
  const result = [];
  let i = 0, j = 0;
  while (i < A.length && j < B.length) {
    const lo = Math.max(A[i][0], B[j][0]);
    const hi = Math.min(A[i][1], B[j][1]);
    if (lo <= hi) result.push([lo, hi]);
    if (A[i][1] < B[j][1]) i++;
    else j++;
  }
  return result;
}`,

  javaExplanation: [
    { line: 'int lo = Math.max(A[i][0], B[j][0]);', note: 'Left edge of intersection = later start.' },
    { line: 'int hi = Math.min(A[i][1], B[j][1]);', note: 'Right edge = earlier end.' },
    { line: 'if (lo <= hi) result.add(new int[]{lo, hi});', note: 'Valid intersection iff lo <= hi.' },
    { line: 'if (A[i][1] < B[j][1]) i++; else j++;', note: 'Advance the earlier-ending interval — it can no longer intersect anything.' },
  ],
  jsExplanation: [
    { line: 'const lo = Math.max(A[i][0], B[j][0]);', note: 'Later start = left boundary of intersection.' },
    { line: 'const hi = Math.min(A[i][1], B[j][1]);', note: 'Earlier end = right boundary.' },
    { line: 'if (lo <= hi) result.push([lo, hi]);', note: 'Only emit if the intersection is non-empty.' },
    { line: 'if (A[i][1] < B[j][1]) i++; else j++;', note: 'Advance the pointer whose interval ended first — it cannot intersect further.' },
  ],

  complexity: {
    time: 'O(M + N)', space: 'O(M + N)', aux: 'O(M + N)',
    explanation: 'Each pointer advances at most once per step. Output size bounded by M+N.',
  },
  bruteForce: {
    time: 'O(M × N)', space: 'O(M + N)',
    note: 'All-pairs comparison. Works but wasteful at large sizes.',
  },
  commonMistakes: [
    { title: 'Advancing both pointers', detail: 'Only advance the earlier-ending one. Advancing both skips valid intersections.' },
    { title: 'Using < instead of <= for validity', detail: 'A single-point intersection like [5,5] is valid — use lo <= hi, not lo < hi.' },
    { title: 'Sorting inside the loop', detail: 'Inputs are pre-sorted. Sorting defeats the two-pointer advantage.' },
  ],
  quickRevision: [
    'Two pointers, both advance monotonically.',
    'lo = max(a.start, b.start); hi = min(a.end, b.end).',
    'Valid iff lo <= hi.',
    'Advance whichever ends earlier.',
  ],
};

attachImplementations(intervalListIntersections, {
  pseudocode: `i ← 0; j ← 0; result ← []
WHILE i < M AND j < N:
  lo ← max(A[i].start, B[j].start)
  hi ← min(A[i].end,   B[j].end)
  IF lo <= hi: result.append([lo, hi])
  IF A[i].end < B[j].end: i++
  ELSE: j++
RETURN result`,
  python: `class Solution:
    def intervalIntersection(self, A: list[list[int]], B: list[list[int]]) -> list[list[int]]:
        result = []
        i = j = 0
        while i < len(A) and j < len(B):
            lo = max(A[i][0], B[j][0])
            hi = min(A[i][1], B[j][1])
            if lo <= hi:
                result.append([lo, hi])
            if A[i][1] < B[j][1]:
                i += 1
            else:
                j += 1
        return result`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    vector<vector<int>> intervalIntersection(vector<vector<int>>& A, vector<vector<int>>& B) {
        vector<vector<int>> result;
        int i = 0, j = 0;
        while (i < (int)A.size() && j < (int)B.size()) {
            int lo = max(A[i][0], B[j][0]);
            int hi = min(A[i][1], B[j][1]);
            if (lo <= hi) result.push_back({lo, hi});
            if (A[i][1] < B[j][1]) i++;
            else j++;
        }
        return result;
    }
};`,
});

// ============================================================
// 7. REMOVE COVERED INTERVALS — The Filter (LC 1288)
// ============================================================
export const removeCoveredIntervals = {
  id: 'remove-covered-intervals',
  patternId: 'intervals',
  title: 'Remove Covered Intervals',
  subtitle: 'The Filter',
  type: 'remove-covered-intervals',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort by start ASCENDING, end DESCENDING. Then scan and keep an interval only if its end is strictly greater than the maximum end seen so far.',
    why: 'For a given start, sorting ends descending guarantees the longer interval comes first, so a later interval with the same start is automatically covered. For increasing starts, only a larger end can avoid being covered.',
    when: 'Counting intervals that are NOT contained in another interval — remove redundancies from a range list.',
    scaleInsight:
      'Sort is O(N log N); the scan is one comparison per interval. With N=10^5 intervals, ~1.7×10^6 sort + 10^5 comparisons. Nested pairwise check would be O(N²) = 10^10. The "max end seen" trick reduces containment detection to O(1) per interval.',
    properties: [
      'Sort by START ascending, END descending.',
      'Keep interval iff its end > maxEndSoFar.',
      'Update maxEndSoFar = end after keep.',
      'Count starts at 0, increments on keep.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Remove covered intervals"', '"Count intervals not contained in another"',
      '"Find redundant ranges"', 'Containment (not just overlap) is the criterion',
    ],
    mentalModel:
      'After sorting by start asc / end desc, an interval is covered iff its end is <= some previously-seen end. Track maxEndSoFar; keep only intervals that push it higher.',
    constraintMapping:
      'O(N²) all-pairs containment check fails at N=10^5. Sort by start/end + one pass with maxEndSoFar gives O(N log N) — the sort key choice is what makes O(1) containment check possible.',
    invariant:
      'maxEndSoFar = largest end time among all KEPT intervals so far. Every kept interval has a strictly larger end than all previously kept intervals.',
  },

  patternRecognition: {
    clues: [
      '"Remove covered intervals"', '"Count non-covered intervals"',
      '"Find redundant ranges"', 'Containment, not overlap',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time', 'O(1) extra space after sort'],
  },

  steps: [
    { id: 0, title: 'Sort by start asc, end desc',
      explanation: 'Input: [[1,4],[3,6],[2,8],[5,10],[7,9],[11,15]] (6 intervals). Sort by start ascending; ties broken by end DESCENDING → [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]]. count=0, maxEnd=0 (init).',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 0, count: 0, maxEnd: 0, action: 'Sorted. count=0, maxEnd=0.' } },
    { id: 1, title: '[1,4] — keep, maxEnd=4',
      explanation: '[1,4]: end 4 > maxEnd 0 → NOT covered. Keep. count=1, maxEnd=4.',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 1, count: 1, maxEnd: 4, action: '4>0: keep. count=1.' } },
    { id: 2, title: '[2,8] — keep, maxEnd=8',
      explanation: '[2,8]: end 8 > maxEnd 4 → NOT covered. Keep. count=2, maxEnd=8. (If end had been 3, it would be covered by [1,4].)',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 2, count: 2, maxEnd: 8, action: '8>4: keep. count=2.' } },
    { id: 3, title: '[3,6] — covered by [2,8]',
      explanation: '[3,6]: end 6 <= maxEnd 8 → covered by [2,8] (which starts at 2 <= 3 and ends at 8 >= 6). Skip. count stays 2.',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 3, count: 2, maxEnd: 8, action: '6<=8: covered. Skip.' } },
    { id: 4, title: '[5,10] — keep, maxEnd=10',
      explanation: '[5,10]: end 10 > maxEnd 8 → NOT covered. Keep. count=3, maxEnd=10.',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 4, count: 3, maxEnd: 10, action: '10>8: keep. count=3.' } },
    { id: 5, title: '[7,9] — covered by [5,10]',
      explanation: '[7,9]: end 9 <= maxEnd 10 → covered by [5,10]. Skip. count stays 3.',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 5, count: 3, maxEnd: 10, action: '9<=10: covered. Skip.' } },
    { id: 6, title: '[11,15] — keep, maxEnd=15',
      explanation: '[11,15]: end 15 > maxEnd 10 → NOT covered. Keep. count=4, maxEnd=15. Loop done. Answer = 4: [1,4], [2,8], [5,10], [11,15].',
      state: { intervals: [[1,4],[2,8],[3,6],[5,10],[7,9],[11,15]], currentIdx: 6, count: 4, maxEnd: 15, action: 'Answer: 4 non-covered.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 intervals. Sort by start asc, end desc — this ordering makes containment detection O(1) per interval.',
    note: 'One linear scan after sort. Only maxEnd is tracked. Sort is the only super-linear cost.',
    trace: [
      { phase: 'sort', note: 'O(N log N) — sort by [start asc, end desc]. The end-desc tie-break is what makes the containment check work.' },
      { phase: 'scan', note: 'O(N) with O(1) state.' },
    ],
    result: 'O(N log N). Sort key choice is the whole trick.',
  },

  javaCode: `import java.util.*;

public class RemoveCoveredIntervals {
    public int removeCoveredIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) ->
            a[0] == b[0] ? Integer.compare(b[1], a[1]) : Integer.compare(a[0], b[0]));
        int count = 0;
        int maxEnd = Integer.MIN_VALUE;
        for (int[] interval : intervals) {
            if (interval[1] > maxEnd) {
                count++;
                maxEnd = interval[1];
            }
        }
        return count;
    }
}`,

  jsCode: `function removeCoveredIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let count = 0;
  let maxEnd = -Infinity;
  for (const [, end] of intervals) {
    if (end > maxEnd) {
      count++;
      maxEnd = end;
    }
  }
  return count;
}`,

  javaExplanation: [
    { line: 'a[0] == b[0] ? Integer.compare(b[1], a[1]) : Integer.compare(a[0], b[0]);', note: 'Start ascending; ties broken by end descending — the longer same-start interval comes first.' },
    { line: 'if (interval[1] > maxEnd)', note: 'Only intervals that push the max end higher are non-covered.' },
    { line: 'maxEnd = interval[1];', note: 'Update the running max end.' },
  ],
  jsExplanation: [
    { line: 'intervals.sort((a, b) => a[0] - b[0] || b[1] - a[1]);', note: 'Start ascending; on tie, end descending. The || operator short-circuits on non-zero first comparator.' },
    { line: 'if (end > maxEnd) { count++; maxEnd = end; }', note: 'Interval is covered iff end <= maxEnd (a previous interval starts earlier AND ends at least as late).' },
  ],

  complexity: {
    time: 'O(N log N)', space: 'O(1)', aux: 'O(1)',
    explanation: 'Sort dominates. Scan is O(N) with only maxEnd state.',
  },
  bruteForce: {
    time: 'O(N²)', space: 'O(1)',
    note: 'For each interval, check against every other interval whether it is contained.',
  },
  commonMistakes: [
    { title: 'Forgetting the end-DESC tie-break', detail: 'If you sort only by start asc, [1,4] might come before [1,5] and be wrongly counted as non-covered.' },
    { title: 'Using >= instead of >', detail: 'An interval with the same end as maxEnd IS covered (same right edge). Use strict >.' },
  ],
  quickRevision: [
    'Sort by [start asc, end desc].',
    'Keep iff end > maxEndSoFar.',
    'Update maxEnd after each keep.',
    'Answer = count of kept.',
  ],
};

attachImplementations(removeCoveredIntervals, {
  pseudocode: `SORT intervals by (start asc, end desc)
maxEnd ← -∞; count ← 0
FOR each [s, e] in intervals:
  IF e > maxEnd:
    count++
    maxEnd ← e
RETURN count`,
  python: `class Solution:
    def removeCoveredIntervals(self, intervals: list[list[int]]) -> int:
        intervals.sort(key=lambda x: (x[0], -x[1]))
        count, maxEnd = 0, float('-inf')
        for _, end in intervals:
            if end > maxEnd:
                count += 1
                maxEnd = end
        return count`,
  cpp: `#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

class Solution {
public:
    int removeCoveredIntervals(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
            if (a[0] != b[0]) return a[0] < b[0];
            return a[1] > b[1];
        });
        int count = 0, maxEnd = INT_MIN;
        for (const auto& interval : intervals) {
            if (interval[1] > maxEnd) {
                count++;
                maxEnd = interval[1];
            }
        }
        return count;
    }
};`,
});

// ============================================================
// 8. MINIMUM ARROWS TO BURST BALLOONS — Point Selection (LC 452)
// ============================================================
export const minArrowsToBurstBalloons = {
  id: 'min-arrows-to-burst-balloons',
  patternId: 'intervals',
  title: 'Minimum Arrows to Burst Balloons',
  subtitle: 'The Point Selection',
  type: 'min-arrows-to-burst-balloons',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort by END ascending. Shoot an arrow at the earliest end. Skip all intervals containing that point. Repeat for the remaining intervals.',
    why: 'The earliest end is the tightest deadline — any arrow that bursts that balloon must be at or before its end. Shooting at that end maximizes the chance of bursting other intervals too.',
    when: 'Minimum points to hit all intervals, minimum arrows to burst all balloons, minimum pickups to cover all ranges.',
    scaleInsight:
      'Sort O(N log N) + one greedy pass O(N). With N=10^5 balloons, ~1.7×10^6 sort + 10^5 scan. Greedy is a one-pass O(1)-state scan. NOT the DP-over-subsets 2^N. The "current arrow point" is a single scalar — independent of arrow count or chain length.',
    properties: [
      'Sort by END ascending.',
      'Place arrow at earliest remaining end.',
      'Skip all intervals containing that point.',
      'Answer = number of arrows placed.',
    ],
  },

  intuition: {
    triggerSignals: [
      '"Minimum arrows"', '"Minimum points to cover all intervals"',
      '"Burst all balloons"', 'Hit every interval with the fewest points',
      'Greedy scheduling flavour',
    ],
    mentalModel:
      'Pick the point where the earliest interval ends. This bursts it and any other interval that happens to contain that point. Repeat for the remaining intervals. The earliest-end choice is forced — any other point would also burst this interval, so choosing the rightmost valid point is at least as good.',
    constraintMapping:
      'DP over subsets is 2^N — infeasible at N=10^5. Greedy exchange argument: the earliest-end point bursts the same set as any alternative, so greedy is optimal in O(N log N).',
    invariant:
      'After processing up to index i, all intervals containing any earlier-placed arrow point have been accounted for; `arrows` is the number of points required to hit all intervals processed so far.',
  },

  patternRecognition: {
    clues: [
      '"Minimum arrows"', '"Minimum points to hit all intervals"',
      '"Burst all balloons"', 'Given intervals, find the fewest point hits',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time', 'O(1) extra space after sort'],
  },

  steps: [
    { id: 0, title: 'Sort by end time',
      explanation: 'Input: [[10,16],[2,8],[1,6],[7,12],[14,18],[19,22]] (6 balloons). Sort by end ascending → [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]].',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 0, arrows: 0, arrowPos: null, action: 'Sorted by end.' } },
    { id: 1, title: '[1,6] — arrow at 6',
      explanation: '[1,6]: no arrow yet or 1 > arrowPos (null) → need a new arrow. Place arrow at end 6. arrows=1, arrowPos=6.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 1, arrows: 1, arrowPos: 6, action: 'Arrow at 6. arrows=1.' } },
    { id: 2, title: '[2,8] — 2 <= 6, burst',
      explanation: '[2,8]: start 2 <= arrowPos 6 → arrow at 6 bursts this balloon. Skip.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 2, arrows: 1, arrowPos: 6, action: '2<=6: burst. arrows=1.' } },
    { id: 3, title: '[7,12] — new arrow at 12',
      explanation: '[7,12]: start 7 > arrowPos 6 → arrow at 6 misses. New arrow at end 12. arrows=2, arrowPos=12.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 3, arrows: 2, arrowPos: 12, action: '7>6: new arrow at 12. arrows=2.' } },
    { id: 4, title: '[10,16] — 10 <= 12, burst',
      explanation: '[10,16]: start 10 <= arrowPos 12 → arrow at 12 bursts this balloon. Skip.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 4, arrows: 2, arrowPos: 12, action: '10<=12: burst.' } },
    { id: 5, title: '[14,18] — new arrow at 18',
      explanation: '[14,18]: start 14 > arrowPos 12 → new arrow at end 18. arrows=3, arrowPos=18.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 5, arrows: 3, arrowPos: 18, action: '14>12: new arrow at 18. arrows=3.' } },
    { id: 6, title: '[19,22] — new arrow at 22',
      explanation: '[19,22]: start 19 > arrowPos 18 → new arrow at end 22. arrows=4, arrowPos=22. Loop done.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 6, arrows: 4, arrowPos: 22, action: '19>18: new arrow at 22. arrows=4.' } },
    { id: 7, title: 'Answer: 4 arrows',
      explanation: 'Loop done. arrows = 4. Arrows at 6, 12, 18, 22 burst all 6 balloons: [1,6]&[2,8] by 6; [7,12]&[10,16] by 12; [14,18] by 18; [19,22] by 22.',
      state: { intervals: [[1,6],[2,8],[7,12],[10,16],[14,18],[19,22]], currentIdx: 7, arrows: 4, arrowPos: 22, action: 'Answer: 4 arrows.', found: true } },
  ],

  scaleDemo: {
    input: 'N=10^5 balloons. Sort by end (O(N log N)), then greedy scan (O(N)).',
    note: 'Each balloon visited once. Only arrowPos and arrows are state — O(1) space. Sort dominates.',
    trace: [
      { phase: 'sort', note: 'O(N log N) sort by end ascending.' },
      { phase: 'scan', note: 'O(N) with early state (arrowPos scalar).' },
    ],
    result: 'O(N log N). Greedy one-pass after sort.',
  },

  javaCode: `import java.util.*;

public class MinArrowsToBurstBalloons {
    public int findMinArrowShots(int[][] points) {
        if (points.length == 0) return 0;
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 1;
        long arrowPos = points[0][1];
        for (int i = 1; i < points.length; i++) {
            if (points[i][0] > arrowPos) {
                arrows++;
                arrowPos = points[i][1];
            }
        }
        return arrows;
    }
}`,

  jsCode: `function findMinArrowShots(points) {
  if (points.length === 0) return 0;
  points.sort((a, b) => a[1] - b[1]);
  let arrows = 1;
  let arrowPos = points[0][1];
  for (let i = 1; i < points.length; i++) {
    if (points[i][0] > arrowPos) {
      arrows++;
      arrowPos = points[i][1];
    }
  }
  return arrows;
}`,

  javaExplanation: [
    { line: 'Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));', note: 'Sort by END — the earliest deadline drives the greedy choice.' },
    { line: 'long arrowPos = points[0][1];', note: 'First arrow at the earliest end. Use long for edge cases near Integer.MAX.' },
    { line: 'if (points[i][0] > arrowPos)', note: 'Start strictly after arrowPos → arrow misses → need a new one.' },
    { line: 'arrows++; arrowPos = points[i][1];', note: 'New arrow at the current end.' },
  ],
  jsExplanation: [
    { line: 'points.sort((a, b) => a[1] - b[1]);', note: 'Sort by end ascending — greedy is driven by earliest finish.' },
    { line: 'let arrowPos = points[0][1];', note: 'First arrow at earliest end (this balloon is burst).' },
    { line: 'if (points[i][0] > arrowPos)', note: 'Strict > — start == arrowPos still bursts (point hit).' },
    { line: 'arrows++; arrowPos = points[i][1];', note: 'Place a new arrow at the current end.' },
  ],

  complexity: {
    time: 'O(N log N)', space: 'O(1)', aux: 'O(1)',
    explanation: 'Sort dominates. Greedy scan is O(N) with only arrowPos state.',
  },
  bruteForce: {
    time: 'O(2^N)', space: 'O(N)',
    note: 'Subset DP: dp[S] = min points to hit all intervals in subset S. Exponential — not viable at N=10^5.',
  },
  commonMistakes: [
    { title: 'Sorting by start', detail: 'By the earliest-start interval, the greedy choice is wrong. Always sort by END.' },
    { title: 'Using >= instead of >', detail: 'If start == arrowPos, the balloon IS burst (point hit). Only start > arrowPos forces a new arrow.' },
    { title: 'Integer overflow', detail: 'In Java, use long for arrowPos when intervals can be near Integer.MAX_VALUE (LC 452 has values up to 10^9).' },
  ],
  quickRevision: [
    'Sort by END ascending.',
    'First arrow = first end.',
    'New arrow only when start > arrowPos.',
    'Answer = arrows placed.',
  ],
};

attachImplementations(minArrowsToBurstBalloons, {
  pseudocode: `IF n == 0: RETURN 0
SORT intervals by end ascending
arrows ← 1
arrowPos ← intervals[0].end
FOR i = 1..n-1:
  IF intervals[i].start > arrowPos:
    arrows++
    arrowPos ← intervals[i].end
RETURN arrows`,
  python: `class Solution:
    def findMinArrowShots(self, points: list[list[int]]) -> int:
        if not points: return 0
        points.sort(key=lambda x: x[1])
        arrows = 1
        arrow_pos = points[0][1]
        for start, _ in points[1:]:
            if start > arrow_pos:
                arrows += 1
                arrow_pos = _
        return arrows`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        if (points.empty()) return 0;
        sort(points.begin(), points.end(),
             [](const auto& a, const auto& b) { return a[1] < b[1]; });
        int arrows = 1;
        long long arrowPos = points[0][1];
        for (int i = 1; i < (int)points.size(); i++) {
            if (points[i][0] > arrowPos) {
                arrows++;
                arrowPos = points[i][1];
            }
        }
        return arrows;
    }
};`,
});

// ============================================================
// SUBPATTERNS EXPORT
// ============================================================
export const intervalsSubPatterns = [
  mergeIntervals,
  insertInterval,
  nonOverlappingIntervals,
  meetingRoomsII,
  meetingRooms,
  intervalListIntersections,
  removeCoveredIntervals,
  minArrowsToBurstBalloons,
];

// ============================================================
// INTUITION FRAMEWORK — overview-level four-step guide
// ============================================================
export const intervalsIntuitionFramework = {
  step1_Trigger:
    'Look for: list of [start, end] pairs, "merge", "insert", "non-overlapping", "meeting rooms", "intersect lists", "remove covered", "minimum arrows", "maximum activities".',
  step2_MentalModel:
    'Sort by the RIGHT key. Merge: sort by START (overlap = next.start <= current.end). Non-overlapping / arrows: sort by END (overlap = start < lastEnd). Remove covered: sort by (start asc, end desc). Meeting rooms: sort by START + min-heap of end times. Interval intersections: two-pointer on pre-sorted lists.',
  step3_ConstraintMapping:
    'O(N log N) sort dominates. The scan/pass is O(N) with O(1) state (except meeting-roomsII heap). Brute-force O(N²) or 2^N DP is too slow at N=10^5. Sort-key choice is the crucial design decision.',
  step4_Invariant:
    'Merge: current merged block covers all overlapping intervals seen so far. Non-overlapping: lastEnd = end of last kept interval. Remove covered: maxEnd = largest end among KEPT. Meeting rooms: heap = currently active end times. Arrows: arrowPos = latest arrow point. Intersections: all pairs before (i, j) have been considered.',
};

// ============================================================
// PROBLEM BANK — aligned with Striver A2Z, NeetCode 150, LeetCode pattern sheet
// ============================================================
export const intervalsProblemBank = [
  {
    archetype: 'Merge / insert sorted intervals',
    difficulty: 'Medium',
    source: 'Striver A2Z + NeetCode 150 + LeetCode pattern sheet',
    problems: [
      { lc: 56, title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
      { lc: 57, title: 'Insert Interval', url: 'https://leetcode.com/problems/insert-interval/' },
      { lc: 1024, title: 'Video Stitching', url: 'https://leetcode.com/problems/video-stitching/' },
    ],
  },
  {
    archetype: 'Non-overlapping / activity selection',
    difficulty: 'Medium',
    source: 'Striver A2Z Greedy + NeetCode 150',
    problems: [
      { lc: 435, title: 'Non-overlapping Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
      { lc: 646, title: 'Maximum Length of Pair Chain', url: 'https://leetcode.com/problems/maximum-length-of-pair-chain/' },
      { tuf: true, title: 'N Meetings in One Room (TUF)', url: 'https://takeuforward.org/data-structure/n-meetings-in-one-room/' },
    ],
  },
  {
    archetype: 'Meeting rooms / concurrency',
    difficulty: 'Easy–Medium',
    source: 'NeetCode 150 + Striver A2Z Greedy',
    problems: [
      { lc: 252, title: 'Meeting Rooms (premium)', url: 'https://leetcode.com/problems/meeting-rooms/' },
      { lc: 253, title: 'Meeting Rooms II (premium)', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
      { lc: 1094, title: 'Car Pooling', url: 'https://leetcode.com/problems/car-pooling/' },
      { tuf: true, title: 'Minimum Platforms (TUF)', url: 'https://takeuforward.org/data-structure/minimum-number-of-platforms-required-for-a-railway-station/' },
    ],
  },
  {
    archetype: 'Two-pointer interval intersections',
    difficulty: 'Medium',
    source: 'NeetCode 150 + LeetCode pattern sheet',
    problems: [
      { lc: 986, title: 'Interval List Intersections', url: 'https://leetcode.com/problems/interval-list-intersections/' },
      { lc: 1229, title: 'Meeting Scheduler (premium)', url: 'https://leetcode.com/problems/meeting-scheduler/' },
    ],
  },
  {
    archetype: 'Remove covered / containment',
    difficulty: 'Medium',
    source: 'LeetCode pattern sheet',
    problems: [
      { lc: 1288, title: 'Remove Covered Intervals', url: 'https://leetcode.com/problems/remove-covered-intervals/' },
    ],
  },
  {
    archetype: 'Minimum points to cover intervals (greedy)',
    difficulty: 'Medium',
    source: 'Striver A2Z Greedy + LeetCode pattern sheet',
    problems: [
      { lc: 452, title: 'Minimum Number of Arrows to Burst Balloons', url: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/' },
      { lc: 757, title: 'Set Intersection Size At Least Two', url: 'https://leetcode.com/problems/set-intersection-size-at-least-two/' },
    ],
  },
  {
    archetype: 'Advanced — weighted interval scheduling / calendar',
    difficulty: 'Hard',
    source: 'LeetCode advanced / NeetCode DP-adjacent',
    problems: [
      { lc: 1235, title: 'Maximum Profit in Job Scheduling', url: 'https://leetcode.com/problems/maximum-profit-in-job-scheduling/' },
      { lc: 732, title: 'My Calendar III', url: 'https://leetcode.com/problems/my-calendar-iii/' },
      { lc: 759, title: 'Employee Free Time (premium)', url: 'https://leetcode.com/problems/employee-free-time/' },
    ],
  },
];

// ============================================================
// OVERVIEW
// ============================================================
export const intervalsOverview = {
  id: 'intervals',
  title: 'Intervals',
  subtitle: 'Sort by the right key, then sweep — merge, insert, intersect, or schedule in O(N log N)',
  introduction:
    'Intervals model time ranges, spatial blocks, and any [start, end] pair. The core insight: SORT by the right key (start vs end depends on the problem), then a single linear sweep handles most questions. Merge sorts by start; non-overlapping and arrows sort by end; meeting rooms uses a min-heap of end times after sorting by start; interval intersections uses two pointers on pre-sorted lists. The invariant in every variant is a single scalar (current end, maxEnd, heap top, arrowPos) that captures the whole decision state — independent of N, interval width, or overlap depth.',

  coreConcept: {
    what: 'Represent ranges as [start, end]. Sort and sweep with a single scalar state to merge, filter, count, or schedule.',
    why: 'Sorting turns the global pairwise problem into a local comparison. O(N²) all-pairs becomes O(N log N) sort + O(N) sweep.',
    when: 'Merge overlaps, insert into sorted schedules, find max non-overlapping, compute minimum rooms/platforms, intersect two lists, remove covered, pick minimum points.',
    scaleInsight:
      'Every interval subpattern has the same scaling profile: O(N log N) for the sort + O(N) for the sweep. The sweep state is O(1) — one scalar per pattern. At N=10^5, total is ~1.8×10^6 ops vs the O(N²)=10^10 of pairwise comparison or 2^N of subset DP. The per-element body is one comparison plus one update — completely independent of chain length, overlap depth, or N.',
  },

  intuitionFramework: intervalsIntuitionFramework,
  problemBank: intervalsProblemBank,

  whenToUse: [
    'Input is a list of [start, end] pairs.',
    'You need to consolidate overlapping ranges (merge, insert).',
    'You need to find the maximum number of disjoint ranges (non-overlapping, arrows).',
    'You need to count concurrent ranges at peak overlap (meeting rooms II).',
    'You need to intersect two sorted disjoint lists.',
    'You need to remove intervals contained in another (remove covered).',
    'A greedy "earliest finish first" argument applies.',
  ],

  recognitionClues: [
    '"Merge intervals"',
    '"Insert interval"',
    '"Non-overlapping intervals" / "Maximum activities"',
    '"Meeting rooms" / "Minimum platforms"',
    '"Maximum concurrent intervals"',
    '"Intersect interval lists"',
    '"Remove covered intervals"',
    '"Minimum arrows to burst balloons"',
    '"Minimum points to cover all intervals"',
  ],

  importantProperties: [
    'Sort key matters: MERGE uses start; NON-OVERLAPPING / ARROWS use end; REMOVE COVERED uses (start asc, end desc).',
    'Sort by start for the min-heap meeting-rooms approach.',
    'Overlap condition: next.start <= current.end (merge), or start < lastEnd (non-overlapping).',
    'Touching intervals ([1,2] and [2,3]) do NOT overlap in non-overlapping / arrows.',
    'Touching intervals DO overlap in merge / meeting rooms (some conventions differ — read the problem).',
    'Two-pointer intersects lists in O(M+N) without all-pairs.',
    'MaxEnd scalar replaces any per-interval tracking in remove-covered.',
    'The sweep body is O(1) state per interval — independent of N.',
  ],

  comparison: [
    { aspect: 'Merge Intervals', sortBy: 'start asc', state: 'current merged block', queryCost: '1 cmp + 1 max per interval' },
    { aspect: 'Insert Interval', sortBy: 'none (pre-sorted)', state: 'pointer i + newInterval', queryCost: '3 linear phases, 1 visit per interval' },
    { aspect: 'Non-Overlapping', sortBy: 'end asc', state: 'lastEnd', queryCost: '1 cmp per interval' },
    { aspect: 'Meeting Rooms II', sortBy: 'start asc + min-heap', state: 'heap of ends', queryCost: 'O(log N) heap op per meeting' },
    { aspect: 'Meeting Rooms', sortBy: 'start asc', state: 'prev end', queryCost: '1 cmp per interval, early exit' },
    { aspect: 'Interval List Intersections', sortBy: 'none (pre-sorted)', state: 'two pointers i, j', queryCost: '2 max + 2 min per step; ≤ M+N steps' },
    { aspect: 'Remove Covered', sortBy: 'start asc, end desc', state: 'maxEnd', queryCost: '1 cmp per interval' },
    { aspect: 'Min Arrows', sortBy: 'end asc', state: 'arrowPos', queryCost: '1 cmp per interval' },
  ],

  commonMistakes: [
    { title: 'Sorting by the wrong key', detail: 'Merge needs start; non-overlapping/arrows need end. Confusing them yields wrong answers.' },
    { title: 'Strict vs non-strict overlap', detail: 'Non-overlapping treats [1,2] and [2,3] as non-overlapping (start >= lastEnd is OK). Merge treats them as overlapping if some conventions apply — read the problem statement carefully.' },
    { title: 'Forgetting the end-DESC tie-break for remove-covered', detail: 'Without it, same-start shorter intervals can be counted as non-covered.' },
    { title: 'Advancing both pointers in interval intersections', detail: 'Only advance the earlier-ending one — advancing both skips valid overlaps.' },
    { title: 'Forgetting to append the expanded new interval', detail: 'In Insert Interval, the merged new interval must be emitted between phases 2 and 3.' },
    { title: 'JS: Array sort without comparator', detail: 'Default sort is lexicographic; provide a numeric comparator for [start, end] tuples.' },
    { title: 'JS: no built-in heap', detail: 'For Meeting Rooms II, either implement a binary heap or use the sort-both-arrays equivalent.' },
    { title: 'Integer overflow on arrow positions', detail: 'In Java, arrow positions may exceed int; use long when intervals are near Integer.MAX_VALUE.' },
  ],

  quickRevision: [
    'Merge: sort by START, extend end on overlap.',
    'Insert: 3 phases on sorted input, no re-sort.',
    'Non-overlapping: sort by END, discard on overlap.',
    'Meeting Rooms II: sort by START + min-heap of ends.',
    'Meeting Rooms: sort by START + adjacent check.',
    'Intersections: two pointers, advance earlier end.',
    'Remove Covered: sort by (start asc, end desc), keep iff end > maxEnd.',
    'Min Arrows: sort by END, place arrow at end, skip containing intervals.',
    'Sort key choice = the whole trick.',
  ],
};