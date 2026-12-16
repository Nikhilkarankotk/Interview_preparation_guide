import { attachImplementations } from './attachImplementations';

// ============================================================
// JUMP GAME — The Leap of Faith
// ============================================================
export const jumpGame = {
  id: 'jump-game',
  patternId: 'greedy',
  title: 'Jump Game',
  subtitle: 'The Leap of Faith',
  type: 'jump-game',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Track the maximum reachable index as you iterate through the array.',
    why: 'Instead of exploring every possible jump path (which would be exponential), we just keep track of the furthest index we can reach. If our current index passes the maximum reach, we are stuck.',
    when: 'Reachability problems, interval coverage, or when you only care about the furthest boundary.',
    properties: [
      'Single pass through the array.',
      'Greedy choice: always update the max reach with the current index + jump length.',
      'If max reach >= last index, success.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Jump Game".',
      '"Can you reach the end?".',
      '"Minimum number of jumps".',
    ],
    inputs: ['Array of non-negative integers'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initialize Max Reach',
      explanation: 'Array: [2, 3, 1, 1, 4]. We start with `maxReach = 0` and `i = 0`. At index 0, the jump length is 2. We update `maxReach = max(0, 0 + 2) = 2`. WHY: From index 0, the furthest we can possibly reach is index 2.',
      state: { array: [2, 3, 1, 1, 4], currentIdx: 0, maxReach: 2, action: 'i=0, val=2. maxReach updated to 2.' },
    },
    {
      id: 1,
      title: 'Check Index 1',
      explanation: 'We move to `i = 1`. The current jump length is 3. We check if `i > maxReach`. Since 1 <= 2, we can reach this index. We update `maxReach = max(2, 1 + 3) = 4`. WHY: From index 1, we can jump up to 3 steps, which puts us at index 4 (the end of the array).',
      state: { array: [2, 3, 1, 1, 4], currentIdx: 1, maxReach: 4, action: 'i=1, val=3. maxReach updated to 4.' },
    },
    {
      id: 2,
      title: 'Early Exit',
      explanation: 'Our `maxReach` is now 4. The last index of the array is 4. Since `maxReach >= nums.length - 1`, we know we can reach the end. We can immediately return `true` without processing the rest of the array. WHY: Greedy algorithms stop as soon as the global condition is satisfied.',
      state: { array: [2, 3, 1, 1, 4], currentIdx: 1, maxReach: 4, action: 'maxReach (4) >= last index (4). Return true.', found: true },
    },
  ],

  javaCode: `public class JumpGame {
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        
        for (int i = 0; i < nums.length; i++) {
            // If we reach an index we can't actually get to, return false
            if (i > maxReach) return false;
            
            // Update the furthest we can reach
            maxReach = Math.max(maxReach, i + nums[i]);
            
            // Early exit if we can reach the end
            if (maxReach >= nums.length - 1) return true;
        }
        return true;
    }
}`,

  javaExplanation: [
    { line: 'if (i > maxReach) return false;', note: 'If the current index is greater than our furthest reach, we are stuck.' },
    { line: 'maxReach = Math.max(maxReach, i + nums[i]);', note: 'Greedy choice: update max reach with the current jump power.' },
    { line: 'if (maxReach >= nums.length - 1)', note: 'We can reach the end, so we can stop early.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We only iterate through the array once, and we only store the maxReach variable.',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'DFS/Backtracking exploring every possible jump from every index.',
  },

  commonMistakes: [
    { title: 'Forgetting the `i > maxReach` check', detail: 'If the array is [0, 1], you will never reach index 1. You must check if you are stuck.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Jump Game', url: 'https://leetcode.com/problems/jump-game/' },
    { level: 'Medium', title: 'Jump Game II', url: 'https://leetcode.com/problems/jump-game-ii/' },
    { level: 'Medium', title: 'Jump Game VII', url: 'https://leetcode.com/problems/jump-game-vii/' },
  ],

  quickRevision: [
    'Track maxReach.',
    'If i > maxReach, return false.',
    'Update maxReach.',
    'If maxReach >= end, return true.',
  ],
};

// ============================================================
// MERGE INTERVALS — The Scheduling
// ============================================================
export const mergeIntervals = {
  id: 'merge-intervals',
  patternId: 'greedy',
  title: 'Merge Intervals',
  subtitle: 'The Scheduling',
  type: 'merge-intervals',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Sort the intervals by their start times, then merge any overlapping intervals.',
    why: 'By sorting, we guarantee that if interval B overlaps with interval A, B\'s start time will be <= A\'s end time. This allows us to greedily merge them into one.',
    when: 'When you need to consolidate overlapping ranges, schedule meetings, or insert intervals.',
    properties: [
      'Sort by start time.',
      'If current.start <= previous.end, they overlap.',
      'Merge by taking the max of the end times.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Merge intervals".',
      '"Insert interval".',
      '"Meeting rooms".',
    ],
    inputs: ['Array of intervals [[start, end], ...]'],
    constraints: ['O(N log N) time', 'O(N) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Sort by Start Time',
      explanation: 'Intervals: [[1,3], [2,6], [8,10], [15,18]]. We sort them by start time. Since they are already sorted, the order remains the same. WHY: Sorting ensures that we only ever need to compare an interval with the one immediately preceding it.',
      state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 0, merged: [[1,3]], action: 'Sort complete. Start with [1,3].' },
    },
    {
      id: 1,
      title: 'Compare [2,6]',
      explanation: 'Next interval is [2,6]. We check if its start (2) is <= the end of the last merged interval (3). 2 <= 3 is true. They overlap! We merge them by updating the end to `max(3, 6) = 6`. The merged interval becomes [1,6].',
      state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 1, merged: [[1,6]], action: 'Overlap! Merge [1,3] and [2,6] -> [1,6].' },
    },
    {
      id: 2,
      title: 'Compare [8,10]',
      explanation: 'Next interval is [8,10]. Its start (8) is > the end of the last merged interval (6). 8 > 6 is true. There is no overlap. We add [8,10] as a new separate interval. WHY: The start time is strictly greater than the previous end time, so there is a gap.',
      state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 2, merged: [[1,6], [8,10]], action: 'No overlap. Add [8,10].' },
    },
    {
      id: 3,
      title: 'Compare [15,18]',
      explanation: 'Next interval is [15,18]. Its start (15) > the end of the last merged interval (10). No overlap. We add it as a new interval.',
      state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 3, merged: [[1,6], [8,10], [15,18]], action: 'No overlap. Add [15,18].' },
    },
    {
      id: 4,
      title: 'Final Result',
      explanation: 'We have processed all intervals. The final merged list is [[1,6], [8,10], [15,18]]. No more overlaps exist.',
      state: { intervals: [[1,3], [2,6], [8,10], [15,18]], currentIdx: 3, merged: [[1,6], [8,10], [15,18]], action: 'Done.', found: true },
    },
  ],

  javaCode: `import java.util.*;

public class MergeIntervals {
    public int[][] merge(int[][] intervals) {
        if (intervals.length <= 1) return intervals;

        // 1. Sort by start time
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> result = new ArrayList<>();
        int[] currentInterval = intervals[0];
        result.add(currentInterval);

        for (int[] interval : intervals) {
            int currentEnd = currentInterval[1];
            int nextStart = interval[0];
            int nextEnd = interval[1];

            if (nextStart <= currentEnd) {
                // Overlap! Merge by updating the end time
                currentInterval[1] = Math.max(currentEnd, nextEnd);
            } else {
                // No overlap, move to the next interval
                currentInterval = interval;
                result.add(currentInterval);
            }
        }
        return result.toArray(new int[result.size()][]);
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));', note: 'Sort by the start time of each interval.' },
    { line: 'if (nextStart <= currentEnd)', note: 'If the next interval starts before or when the current one ends, they overlap.' },
    { line: 'currentInterval[1] = Math.max(currentEnd, nextEnd);', note: 'Merge them by extending the end time to the maximum of the two.' },
  ],

  complexity: {
    time: 'O(N log N)',
    space: 'O(N)',
    aux: 'O(N)',
    explanation: 'Sorting takes O(N log N). The merge pass takes O(N) time. Space is O(N) to store the result.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(N)',
    note: 'Repeatedly compare every interval with every other interval to find overlaps.',
  },

  commonMistakes: [
    { title: 'Forgetting to sort', detail: 'If you don\'t sort by start time, you cannot guarantee that a single pass will work.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
    { level: 'Medium', title: 'Insert Interval', url: 'https://leetcode.com/problems/insert-interval/' },
    { level: 'Easy', title: 'Meeting Rooms', url: 'https://leetcode.com/problems/meeting-rooms/' },
  ],

  quickRevision: [
    'Sort by start time.',
    'Check if current.start <= previous.end.',
    'Merge by taking max(previous.end, current.end).',
  ],
};

// ============================================================
// GAS STATION — The Circuit
// ============================================================
export const gasStation = {
  id: 'gas-station',
  patternId: 'greedy',
  title: 'Gas Station',
  subtitle: 'The Circuit',
  type: 'gas-station',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Find the starting gas station index where you can travel around the circuit once without running out of gas.',
    why: 'If the total gas is less than the total cost, it is impossible. If it is possible, the greedy approach guarantees that the correct starting point is the one right after the point where your tank went negative.',
    when: 'Circuit problems, finding a valid starting index.',
    properties: [
      'If total gas < total cost, return -1.',
      'If tank drops below 0 at station i, the start must be i+1.',
      'One pass solution.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Gas Station".',
      '"Circuit".',
      '"Find the starting point".',
    ],
    inputs: ['Two arrays: gas[], cost[]'],
    constraints: ['O(N) time', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Initial Check',
      explanation: 'Gas: [1,2,3,4,5], Cost: [3,4,5,1,2]. Total gas = 15. Total cost = 15. Since total gas >= total cost, a solution exists. We initialize `start = 0`, `tank = 0`. WHY: If the total gas was less than the total cost, it would be mathematically impossible to complete the circuit.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 0, tank: 0, total: 0, action: 'Total is possible. Start = 0.' },
    },
    {
      id: 1,
      title: 'Station 0 Fails',
      explanation: 'Station 0: gas=1, cost=3. `tank = 0 + 1 - 3 = -2`. Since the tank is negative, we cannot reach station 1 from station 0. We reset the start point to 1, and reset the tank to 0. WHY: If station 0 fails, it means any path starting at 0 or before it will also fail because they would hit the same deficit.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 1, tank: 0, total: -2, action: 'Tank < 0. Start = 1.' },
    },
    {
      id: 2,
      title: 'Station 1 Fails',
      explanation: 'Station 1: gas=2, cost=4. `tank = 0 + 2 - 4 = -2`. Tank is negative. We cannot start at 1. We update `start = 2` and reset `tank = 0`.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 2, tank: 0, total: -4, action: 'Tank < 0. Start = 2.' },
    },
    {
      id: 3,
      title: 'Station 2 Fails',
      explanation: 'Station 2: gas=3, cost=5. `tank = 0 + 3 - 5 = -2`. Tank is negative. We cannot start at 2. We update `start = 3` and reset `tank = 0`.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 0, total: -6, action: 'Tank < 0. Start = 3.' },
    },
    {
      id: 4,
      title: 'Station 3 Succeeds',
      explanation: 'Station 3: gas=4, cost=1. `tank = 0 + 4 - 1 = 3`. The tank is positive! We can keep going. We do not update the start point.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 3, total: -3, action: 'Tank = 3. Continue from 3.' },
    },
    {
      id: 5,
      title: 'Station 4 Succeeds',
      explanation: 'Station 4: gas=5, cost=2. `tank = 3 + 5 - 2 = 6`. The tank remains positive. We have successfully completed the circuit.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 6, total: 0, action: 'Tank = 6. Circuit complete.' },
    },
    {
      id: 6,
      title: 'Return Start',
      explanation: 'The loop finishes. The `total` gas is 0 (which is >= 0). Since a solution exists, the `start` index (3) is guaranteed to be the correct answer.',
      state: { gas: [1,2,3,4,5], cost: [3,4,5,1,2], start: 3, tank: 6, total: 0, action: 'Return start index: 3.', found: true },
    },
  ],

  javaCode: `public class GasStation {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int totalGas = 0;
        int currentTank = 0;
        int startIndex = 0;

        for (int i = 0; i < gas.length; i++) {
            totalGas += gas[i] - cost[i];
            currentTank += gas[i] - cost[i];

            // If we can't reach the next station
            if (currentTank < 0) {
                startIndex = i + 1;
                currentTank = 0;
            }
        }
        return totalGas >= 0 ? startIndex : -1;
    }
}`,

  javaExplanation: [
    { line: 'totalGas += gas[i] - cost[i];', note: 'Track the overall gas to determine if a solution exists.' },
    { line: 'currentTank += gas[i] - cost[i];', note: 'Track the gas from the current starting point.' },
    { line: 'if (currentTank < 0)', note: 'If we run out of gas, this start point and all before it are invalid. The next possible start is i+1.' },
    { line: 'return totalGas >= 0 ? startIndex : -1;', note: 'If total gas is negative, it is impossible. Otherwise, startIndex is the answer.' },
  ],

  complexity: {
    time: 'O(N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'We pass through the arrays exactly once, using only a few integer variables.',
  },

  bruteForce: {
    time: 'O(N²)',
    space: 'O(1)',
    note: 'Try starting from every station and simulate the circuit.',
  },

  commonMistakes: [
    { title: 'Forgetting the total gas check', detail: 'You must verify that total gas >= total cost at the end, otherwise return -1.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Gas Station', url: 'https://leetcode.com/problems/gas-station/' },
  ],

  quickRevision: [
    'Track total gas and current tank.',
    'If current tank < 0, reset start to i+1.',
    'If total gas >= 0, return start.',
  ],
};

// ============================================================
// ACTIVITY SELECTION — Greedy Interval Scheduling
// ============================================================
export const activitySelection = {
  id: 'activity-selection',
  patternId: 'greedy',
  title: 'Activity Selection',
  subtitle: 'Maximum Non-Overlapping Activities',
  type: 'activity-selection',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Given a set of activities, each with a start and end time, select the maximum number of non-overlapping activities.',
    why: 'Sorting by end time and greedily picking each activity that starts at or after the last selected activity\'s end is provably optimal: choosing the earliest-finishing activity leaves the most room for future selections.',
    when: 'Interval scheduling, booking rooms, selecting maximum jobs with no overlap.',
    properties: [
      'Sort activities by end time (ascending).',
      'Greedily select an activity if its start >= lastEnd.',
      'Update lastEnd to the selected activity\'s end time.',
      'Greedy choice property: earliest-ending activity never hurts the optimal count.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Maximum number of non-overlapping intervals".',
      '"Select as many activities as possible".',
      '"No two selected activities can overlap".',
    ],
    inputs: ['Array of [start, end] pairs'],
    constraints: ['O(N log N) time (sort)', 'O(1) space'],
  },

  steps: [
    {
      id: 0,
      title: 'Sort by End Time',
      explanation: 'Activities: [(1,2),(3,4),(0,6),(5,7),(8,9),(5,9)]. After sorting by end time: [(1,2),(3,4),(0,6),(5,7),(5,9),(8,9)]. WHY: Picking the activity that finishes earliest always leaves the maximum time for future activities. This is the core greedy insight.',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: -1, lastEnd: -1, selected: [], action: 'Sorted by end time.' },
    },
    {
      id: 1,
      title: 'Select Activity (1,2)',
      explanation: 'First activity (1,2). No prior selection, so we always select the first one. Set lastEnd = 2. Selected = [(1,2)]. WHY: The first activity (after sorting) always finishes the earliest and can always be chosen.',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 0, lastEnd: 2, selected: [[1,2]], action: 'Select (1,2). lastEnd = 2.' },
    },
    {
      id: 2,
      title: 'Select Activity (3,4)',
      explanation: 'Activity (3,4): start=3 >= lastEnd=2. No conflict. Select it. Set lastEnd = 4. Selected = [(1,2),(3,4)].',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 1, lastEnd: 4, selected: [[1,2],[3,4]], action: 'Select (3,4). lastEnd = 4.' },
    },
    {
      id: 3,
      title: 'Skip Activity (0,6)',
      explanation: 'Activity (0,6): start=0 < lastEnd=4. Conflict. Skip it. WHY: This activity started before our last selected activity ended. Including it would overlap with (3,4).',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 2, lastEnd: 4, selected: [[1,2],[3,4]], action: 'Skip (0,6): start 0 < lastEnd 4.' },
    },
    {
      id: 4,
      title: 'Select Activity (5,7)',
      explanation: 'Activity (5,7): start=5 >= lastEnd=4. No conflict. Select it. Set lastEnd = 7. Selected = [(1,2),(3,4),(5,7)].',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 3, lastEnd: 7, selected: [[1,2],[3,4],[5,7]], action: 'Select (5,7). lastEnd = 7.' },
    },
    {
      id: 5,
      title: 'Skip Activity (5,9)',
      explanation: 'Activity (5,9): start=5 < lastEnd=7. Conflict. Skip it.',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 4, lastEnd: 7, selected: [[1,2],[3,4],[5,7]], action: 'Skip (5,9): start 5 < lastEnd 7.' },
    },
    {
      id: 6,
      title: 'Select Activity (8,9)',
      explanation: 'Activity (8,9): start=8 >= lastEnd=7. No conflict. Select it. Set lastEnd = 9. Selected = [(1,2),(3,4),(5,7),(8,9)]. All activities processed.',
      state: { activities: [[1,2],[3,4],[0,6],[5,7],[5,9],[8,9]], currentIdx: 5, lastEnd: 9, selected: [[1,2],[3,4],[5,7],[8,9]], action: 'Select (8,9). Done.', found: true },
    },
  ],

  pseudocode: `SORT activities by end time
lastEnd ← -∞
count ← 0
FOR each activity (start, end) in sorted order:
  IF start >= lastEnd:
    count++
    lastEnd ← end
RETURN count`,

  implementations: {
    python: `def activity_selection(activities: list[tuple[int, int]]) -> list[tuple[int, int]]:
    # Sort by end time
    activities.sort(key=lambda x: x[1])
    selected = []
    last_end = float('-inf')
    for start, end in activities:
        if start >= last_end:
            selected.append((start, end))
            last_end = end
    return selected`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<pair<int,int>> activitySelection(vector<pair<int,int>>& acts) {
    sort(acts.begin(), acts.end(), [](auto& a, auto& b){ return a.second < b.second; });
    vector<pair<int,int>> selected;
    int lastEnd = INT_MIN;
    for (auto& [start, end] : acts) {
        if (start >= lastEnd) {
            selected.push_back({start, end});
            lastEnd = end;
        }
    }
    return selected;
}`,
    java: `import java.util.*;

public class ActivitySelection {
    public List<int[]> select(int[][] activities) {
        // Sort by end time
        Arrays.sort(activities, (a, b) -> Integer.compare(a[1], b[1]));
        List<int[]> selected = new ArrayList<>();
        int lastEnd = Integer.MIN_VALUE;
        for (int[] act : activities) {
            if (act[0] >= lastEnd) {
                selected.add(act);
                lastEnd = act[1];
            }
        }
        return selected;
    }
}`,
  },

  javaCode: `import java.util.*;

public class ActivitySelection {
    public List<int[]> select(int[][] activities) {
        // Sort by end time
        Arrays.sort(activities, (a, b) -> Integer.compare(a[1], b[1]));
        List<int[]> selected = new ArrayList<>();
        int lastEnd = Integer.MIN_VALUE;
        for (int[] act : activities) {
            if (act[0] >= lastEnd) {
                selected.add(act);
                lastEnd = act[1];
            }
        }
        return selected;
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(activities, (a, b) -> Integer.compare(a[1], b[1]));', note: 'Sort by end time — this is the key greedy step.' },
    { line: 'if (act[0] >= lastEnd)', note: 'The activity\'s start is at or after the last selected activity\'s end, so there is no overlap.' },
    { line: 'lastEnd = act[1];', note: 'Update the boundary: the new last selected activity ends here.' },
  ],

  complexity: {
    time: 'O(N log N)',
    space: 'O(1)',
    aux: 'O(1)',
    explanation: 'Sorting dominates at O(N log N). The selection pass is a single O(N) scan with O(1) variables.',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'Try all subsets of activities and check each for non-overlap.',
  },

  commonMistakes: [
    { title: 'Sorting by start time instead of end time', detail: 'Sorting by start time does NOT yield the maximum count. You must sort by end time to leave the most room for future selections.' },
    { title: 'Using strict inequality (start > lastEnd)', detail: 'Activities that share an endpoint (start == lastEnd) do not overlap. Use >= not >.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Non-overlapping Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
    { level: 'Medium', title: 'Minimum Number of Arrows to Burst Balloons', url: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/' },
    { level: 'Medium', title: 'Maximum Number of Events That Can Be Attended', url: 'https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/' },
  ],

  quickRevision: [
    'Sort by end time.',
    'Pick activity if start >= lastEnd.',
    'Update lastEnd.',
    'Greedy insight: earliest-finishing → most room for future picks.',
  ],
};

// ============================================================
// JOB SEQUENCING WITH DEADLINES — Profit Maximization
// ============================================================
export const jobSequencing = {
  id: 'job-sequencing',
  patternId: 'greedy',
  title: 'Job Sequencing with Deadlines',
  subtitle: 'Maximize Profit within Deadlines',
  type: 'job-sequencing',
  difficulty: 'Medium',

  coreConcept: {
    what: 'Given N jobs each with a deadline and a profit, schedule at most one job per time slot to maximize total profit. Each job takes exactly one unit of time.',
    why: 'By sorting jobs in descending profit order and assigning each job to the latest available slot ≤ its deadline, we always include the highest-value jobs first without blocking slots needed by lower-value jobs.',
    when: 'Scheduling, task prioritization, or any problem where you must maximize value subject to deadline constraints.',
    properties: [
      'Sort jobs by profit descending.',
      'For each job, find the latest free time slot ≤ deadline (use disjoint-set for O(log N)).',
      'Assign the job to that slot; skip if no slot is available.',
      'The greedy proof: a higher-profit job always takes priority; placing it in the latest available slot preserves earlier slots for other jobs.',
    ],
  },

  patternRecognition: {
    clues: [
      '"Maximize profit with deadlines".',
      '"Schedule jobs in unit time slots".',
      '"Each job has a deadline and reward".',
    ],
    inputs: ['Array of jobs: (id, deadline, profit)'],
    constraints: ['O(N²) naive, O(N log N) with disjoint sets'],
  },

  steps: [
    {
      id: 0,
      title: 'Sort Jobs by Profit (Descending)',
      explanation: 'Jobs: [(A,2,100),(B,1,19),(C,2,27),(D,1,25),(E,3,15)]. After sorting by profit desc: [(A,2,100),(C,2,27),(D,1,25),(B,1,19),(E,3,15)]. WHY: Greedy strategy — always try to schedule the most profitable job first so we never waste a high-profit opportunity.',
      state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['_','_','_'], selected: [], profit: 0, action: 'Sorted by profit desc.' },
    },
    {
      id: 1,
      title: 'Schedule Job A (deadline=2, profit=100)',
      explanation: 'Job A has deadline 2. We try slot 2 (latest slot ≤ deadline). Slot 2 is free. Assign A to slot 2. WHY: Placing A in the latest available slot (not the earliest) preserves earlier slots for jobs with tight deadlines.',
      state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['_','A','_'], selected: ['A'], profit: 100, action: 'A → slot 2. Profit = 100.' },
    },
    {
      id: 2,
      title: 'Schedule Job C (deadline=2, profit=27)',
      explanation: 'Job C has deadline 2. Try slot 2 — occupied by A. Try slot 1 — free. Assign C to slot 1.',
      state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','_'], selected: ['A','C'], profit: 127, action: 'C → slot 1. Profit = 127.' },
    },
    {
      id: 3,
      title: 'Skip Job D (deadline=1, profit=25)',
      explanation: 'Job D has deadline 1. Try slot 1 — occupied by C. No earlier slots available (slots 1..deadline are all full). Skip D. WHY: There is no free slot within D\'s deadline. Including it would require removing a higher-profit job.',
      state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','_'], selected: ['A','C'], profit: 127, action: 'D skipped (no free slot ≤ deadline 1).' },
    },
    {
      id: 4,
      title: 'Skip Job B (deadline=1, profit=19)',
      explanation: 'Job B has deadline 1. Try slot 1 — occupied. No earlier slots. Skip B.',
      state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','_'], selected: ['A','C'], profit: 127, action: 'B skipped (no free slot ≤ deadline 1).' },
    },
    {
      id: 5,
      title: 'Schedule Job E (deadline=3, profit=15)',
      explanation: 'Job E has deadline 3. Try slot 3 — free. Assign E to slot 3. Final schedule: slot 1 → C, slot 2 → A, slot 3 → E. Total profit = 100 + 27 + 15 = 142.',
      state: { jobs: [['A',2,100],['C',2,27],['D',1,25],['B',1,19],['E',3,15]], slots: ['C','A','E'], selected: ['A','C','E'], profit: 142, action: 'E → slot 3. Total profit = 142.', found: true },
    },
  ],

  pseudocode: `SORT jobs by profit descending
maxDeadline ← max deadline among all jobs
slots[1..maxDeadline] ← all free
totalProfit ← 0; scheduled ← []

FOR each job (id, deadline, profit):
  FOR t FROM deadline DOWN TO 1:
    IF slots[t] is free:
      slots[t] ← job.id
      totalProfit ← totalProfit + profit
      scheduled.add(job.id)
      BREAK

RETURN scheduled, totalProfit`,

  implementations: {
    python: `def job_sequencing(jobs: list[tuple[str, int, int]]) -> tuple[list[str], int]:
    """jobs: list of (id, deadline, profit). Returns (selected_ids, total_profit)."""
    jobs.sort(key=lambda j: j[2], reverse=True)   # sort by profit desc
    max_deadline = max(j[1] for j in jobs)
    slots = [None] * (max_deadline + 1)            # 1-indexed

    selected, total = [], 0
    for job_id, deadline, profit in jobs:
        for t in range(deadline, 0, -1):
            if slots[t] is None:
                slots[t] = job_id
                selected.append(job_id)
                total += profit
                break
    return selected, total`,
    cpp: `#include <vector>
#include <string>
#include <algorithm>
using namespace std;

struct Job { string id; int deadline, profit; };

pair<vector<string>, int> jobSequencing(vector<Job>& jobs) {
    sort(jobs.begin(), jobs.end(), [](const Job& a, const Job& b){ return a.profit > b.profit; });
    int maxD = 0;
    for (auto& j : jobs) maxD = max(maxD, j.deadline);
    vector<int> slots(maxD + 1, -1);   // -1 = free

    vector<string> selected; int total = 0;
    for (int idx = 0; idx < (int)jobs.size(); idx++) {
        for (int t = jobs[idx].deadline; t >= 1; t--) {
            if (slots[t] == -1) {
                slots[t] = idx;
                selected.push_back(jobs[idx].id);
                total += jobs[idx].profit;
                break;
            }
        }
    }
    return {selected, total};
}`,
    java: `import java.util.*;

public class JobSequencing {
    public int[] schedule(int[][] jobs) {
        // jobs[i] = {id, deadline, profit}  (id is just the index here)
        // Returns [jobCount, totalProfit]
        Arrays.sort(jobs, (a, b) -> b[2] - a[2]);   // sort by profit desc

        int maxDeadline = 0;
        for (int[] j : jobs) maxDeadline = Math.max(maxDeadline, j[1]);

        int[] slots = new int[maxDeadline + 1];
        Arrays.fill(slots, -1);

        int count = 0, profit = 0;
        for (int[] job : jobs) {
            for (int t = job[1]; t >= 1; t--) {
                if (slots[t] == -1) {
                    slots[t] = job[0];
                    count++;
                    profit += job[2];
                    break;
                }
            }
        }
        return new int[]{count, profit};
    }
}`,
  },

  javaCode: `import java.util.*;

public class JobSequencing {
    public int[] schedule(int[][] jobs) {
        // jobs[i] = {id, deadline, profit}
        Arrays.sort(jobs, (a, b) -> b[2] - a[2]);   // sort by profit desc

        int maxDeadline = 0;
        for (int[] j : jobs) maxDeadline = Math.max(maxDeadline, j[1]);

        int[] slots = new int[maxDeadline + 1];
        Arrays.fill(slots, -1);

        int count = 0, profit = 0;
        for (int[] job : jobs) {
            for (int t = job[1]; t >= 1; t--) {
                if (slots[t] == -1) {
                    slots[t] = job[0];
                    count++;
                    profit += job[2];
                    break;
                }
            }
        }
        return new int[]{count, profit};
    }
}`,

  javaExplanation: [
    { line: 'Arrays.sort(jobs, (a, b) -> b[2] - a[2]);', note: 'Sort by profit descending so we always try the highest-value jobs first.' },
    { line: 'for (int t = job[1]; t >= 1; t--)', note: 'Scan backward from the deadline to find the latest free slot. This preserves earlier slots for jobs with tighter deadlines.' },
    { line: 'if (slots[t] == -1)', note: '-1 marks a free slot. Assign this job and break out of the inner loop.' },
    { line: 'return new int[]{count, profit};', note: 'Return both the number of scheduled jobs and the total profit.' },
  ],

  complexity: {
    time: 'O(N²) naive (inner loop per job)',
    space: 'O(maxDeadline)',
    aux: 'O(maxDeadline)',
    explanation: 'Sorting is O(N log N). The slot-search inner loop is O(maxDeadline) per job, giving O(N * maxDeadline) ≈ O(N²) in the worst case. Using a Disjoint Set (Union-Find) for slot management reduces this to O(N log N).',
  },

  bruteForce: {
    time: 'O(2^N)',
    space: 'O(N)',
    note: 'Try all subsets of jobs and check each for feasibility (each job fits within its deadline).',
  },

  commonMistakes: [
    { title: 'Sorting by deadline instead of profit', detail: 'The greedy order is by profit descending, not by deadline. Sorting by deadline is the Activity Selection pattern, not Job Sequencing.' },
    { title: 'Scanning slots forward instead of backward', detail: 'Assign each job to the LATEST available slot ≤ its deadline. Scanning forward wastes slots closer to the deadline that might be the only option for other jobs.' },
  ],

  interviewQuestions: [
    { level: 'Medium', title: 'Job Sequencing Problem (Striver A2Z)', url: 'https://www.geeksforgeeks.org/job-sequencing-problem/' },
    { level: 'Medium', title: 'Task Scheduler', url: 'https://leetcode.com/problems/task-scheduler/' },
    { level: 'Hard', title: 'Find Minimum Time to Finish All Jobs', url: 'https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/' },
  ],

  quickRevision: [
    'Sort jobs by profit descending.',
    'For each job, find latest free slot ≤ deadline.',
    'Assign and add profit; skip if no slot found.',
    'O(N²) naive; O(N log N) with Union-Find slots.',
  ],
};

attachImplementations(jumpGame, {
  pseudocode: `maxReach ← 0
FOR i from 0 to N - 1:
  IF i > maxReach: RETURN false
  maxReach ← MAX(maxReach, i + nums[i])
  IF maxReach >= N - 1: RETURN true
RETURN true`,
  python: `class Solution:
  def canJump(self, nums: list[int]) -> bool:
    max_reach = 0
    for index, jump in enumerate(nums):
      if index > max_reach:
        return False
      max_reach = max(max_reach, index + jump)
      if max_reach >= len(nums) - 1:
        return True
    return True`,
  cpp: `#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
  bool canJump(vector<int>& nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.size(); i++) {
      if (i > maxReach) return false;
      maxReach = max(maxReach, i + nums[i]);
      if (maxReach >= nums.size() - 1) return true;
    }
    return true;
  }
};`,
});

attachImplementations(mergeIntervals, {
  pseudocode: `SORT by start
FOR each interval:
  IF it overlaps the last result: extend the last end
  ELSE: append it
RETURN result`,
  python: `class Solution:
  def merge(self, intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
      return []
    intervals.sort(key=lambda interval: interval[0])
    result = [intervals[0]]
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
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> result{intervals[0]};
    for (int i = 1; i < intervals.size(); i++) {
      if (intervals[i][0] <= result.back()[1]) result.back()[1] = max(result.back()[1], intervals[i][1]);
      else result.push_back(intervals[i]);
    }
    return result;
  }
};`,
});

attachImplementations(gasStation, {
  pseudocode: `total ← 0; tank ← 0; start ← 0
FOR each station i:
  gain ← gas[i] - cost[i]
  total ← total + gain; tank ← tank + gain
  IF tank < 0: start ← i + 1; tank ← 0
RETURN start if total >= 0 else -1`,
  python: `class Solution:
  def canCompleteCircuit(self, gas: list[int], cost: list[int]) -> int:
    total = tank = start = 0
    for index, (fuel, expense) in enumerate(zip(gas, cost)):
      gain = fuel - expense
      total += gain
      tank += gain
      if tank < 0:
        start = index + 1
        tank = 0
    return start if total >= 0 else -1`,
  cpp: `#include <vector>
using namespace std;

class Solution {
public:
  int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.size(); i++) {
      int gain = gas[i] - cost[i];
      total += gain; tank += gain;
      if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
  }
};`,
});

export const greedySubPatterns = [jumpGame, mergeIntervals, gasStation, activitySelection, jobSequencing];

export const greedyOverview = {
  id: 'greedy',
  title: 'Greedy Algorithms',
  subtitle: 'Make the locally optimal choice for a globally optimal outcome',
  introduction: 'A Greedy algorithm makes the locally optimal choice at each stage with the hope of finding a global optimum. It is fast and simple, but it requires a proof that the greedy choice is actually safe. It is best used for optimization problems like scheduling, graph traversal, and interval problems.',
  coreConcept: {
    what: 'Making the best immediate choice at each step without reconsidering past choices.',
    why: 'It avoids the overhead of exploring all possibilities (like DP or Backtracking) and often results in O(N) or O(N log N) algorithms.',
    when: 'Interval scheduling, reachability, minimum coins, and when the problem has the "greedy choice property".',
  },
  whenToUse: [
    'The problem asks for a minimum or maximum.',
    'You can prove that a local choice leads to a global optimum.',
    'You want a faster solution than DP.',
  ],
  recognitionClues: [
    '"Jump Game".',
    '"Merge Intervals".',
    '"Gas Station".',
    '"Minimum number of coins".',
  ],
  importantProperties: [
    'No backtracking.',
    'Often requires sorting first.',
    'Requires a "greedy choice property" proof.',
  ],
  comparison: [
    { aspect: 'Jump Game', when: 'Reachability', time: 'O(N)', space: 'O(1)' },
    { aspect: 'Merge Intervals', when: 'Scheduling', time: 'O(N log N)', space: 'O(N)' },
    { aspect: 'Gas Station', when: 'Circuit', time: 'O(N)', space: 'O(1)' },
  ],
  commonMistakes: [
    { title: 'Greedy choice doesn\'t work everywhere', detail: 'For example, 0/1 Knapsack cannot be solved with greedy (you need DP). You must verify the greedy choice property.' },
  ],
  interviewQuestions: [
    { level: 'Medium', title: 'Jump Game', url: 'https://leetcode.com/problems/jump-game/' },
    { level: 'Medium', title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
    { level: 'Medium', title: 'Gas Station', url: 'https://leetcode.com/problems/gas-station/' },
    { level: 'Medium', title: 'Task Scheduler', url: 'https://leetcode.com/problems/task-scheduler/' },
  ],
};