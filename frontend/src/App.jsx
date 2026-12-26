import React, { useState, useMemo } from 'react';
import Dashboard from './pages/Dashboard';
import PatternPage from './pages/PatternPage';
import SubPatternPage from './pages/SubPatternPage';
import CheatSheetPage from './pages/CheatSheetPage';
import NeetCodePage from './pages/NeetCode';
import Header from './components/layout/Header';
import PageNavigation from './components/layout/PageNavigation';
import Sidebar from './components/layout/Sidebar';
import { useProgress } from './hooks/useProgress';
import { patterns } from './data/Patterns';
import RoadMapPage from './pages/RoadMapPage';

import { twoPointerSubPatterns } from './data/TwoPointers';
import { slidingWindowSubPatterns } from './data/SlidingWindow';
import { fastSlowSubPatterns } from './data/FastSlowPointers';
import { binarySearchSubPatterns } from './data/BinarySearch';
import { hashingSubPatterns } from './data/Hashing';
import { prefixSumSubPatterns } from './data/PrefixSum';
import { stackSubPatterns } from './data/Stack';
import { monotonicStackSubPatterns } from './data/MonotonicStack';
import { bfsSubPatterns } from './data/Bfs';
import { dfsSubPatterns } from './data/Dfs';
import { treesSubPatterns } from './data/Trees';
import { backtrackingSubPatterns } from './data/Backtracking';
import { heapSubPatterns } from './data/Heap';
import { greedySubPatterns } from './data/Greedy';
import { intervalsSubPatterns } from './data/Intervals';
import { linkedListsSubPatterns } from './data/LinkedLists';
import { dpSubPatterns } from './data/DynamicProgramming';
import { graphSubPatterns } from './data/Graphs';
import { topologicalSortSubPatterns } from './data/TopologicalSort';
import { unionFindSubPatterns } from './data/UnionFind';
import { trieSubPatterns } from './data/Trie';
import { sortingSubPatterns } from './data/Sorting';
import { recursionSubPatterns } from './data/Recursion';
import { bitManipulationSubPatterns } from './data/BitManipulation';
import { queueDequeSubPatterns } from './data/QueueDeque';
import { arraysSubPatterns } from './data/Arrays';
import { stringsSubPatterns } from './data/Strings';
import { advancedDSSubPatterns } from './data/AdvancedDS';
import { mathGeometrySubPatterns } from './data/MathGeometry';
import { advancedGraphSubPatterns } from './data/AdvancedGraphs';

const PAGE_SEQUENCE = [
  { key: 'cheat-sheet', type: 'custom', label: 'Cheat Sheet' },
  { key: 'two-pointers', type: 'pattern', label: 'Two Pointers Overview', pattern: 'two-pointers' },
  ...twoPointerSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'sliding-window', type: 'pattern', label: 'Sliding Window Overview', pattern: 'sliding-window' },
  ...slidingWindowSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'fast-slow', type: 'pattern', label: 'Fast & Slow Overview', pattern: 'fast-slow' },
  ...fastSlowSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'binary-search', type: 'pattern', label: 'Binary Search Overview', pattern: 'binary-search' },
  ...binarySearchSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'hashing', type: 'pattern', label: 'Hashing Overview', pattern: 'hashing' },
  ...hashingSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'prefix-sum', type: 'pattern', label: 'Prefix Sum Overview', pattern: 'prefix-sum' },
  ...prefixSumSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'stack', type: 'pattern', label: 'Stack Overview', pattern: 'stack' },
  ...stackSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'monotonic-stack', type: 'pattern', label: 'Monotonic Stack Overview', pattern: 'monotonic-stack' },
  ...monotonicStackSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'bfs', type: 'pattern', label: 'BFS Overview', pattern: 'bfs' },
  ...bfsSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'dfs', type: 'pattern', label: 'DFS Overview', pattern: 'dfs' },
  ...dfsSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'trees', type: 'pattern', label: 'Trees Overview', pattern: 'trees' },
  ...treesSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'backtracking', type: 'pattern', label: 'Backtracking Overview', pattern: 'backtracking' },
  ...backtrackingSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'heap', type: 'pattern', label: 'Heap Overview', pattern: 'heap' },
  ...heapSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'greedy', type: 'pattern', label: 'Greedy Overview', pattern: 'greedy' },
  ...greedySubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'intervals', type: 'pattern', label: 'Intervals Overview', pattern: 'intervals' },
  ...intervalsSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'linked-lists', type: 'pattern', label: 'Linked Lists Overview', pattern: 'linked-lists' },
  ...linkedListsSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'dynamic-programming', type: 'pattern', label: 'DP Overview', pattern: 'dynamic-programming' },
  ...dpSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'graphs', type: 'pattern', label: 'Graphs Overview', pattern: 'graphs' },
  ...graphSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'advanced-graphs', type: 'pattern', label: 'Advanced Graphs Overview', pattern: 'advanced-graphs' },
  ...advancedGraphSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'topological-sort', type: 'pattern', label: 'Topological Sort Overview', pattern: 'topological-sort' },
  ...topologicalSortSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'union-find', type: 'pattern', label: 'Union Find Overview', pattern: 'union-find' },
  ...unionFindSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'trie', type: 'pattern', label: 'Trie Overview', pattern: 'trie' },
  ...trieSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'sorting', type: 'pattern', label: 'Sorting Overview', pattern: 'sorting' },
  ...sortingSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'recursion', type: 'pattern', label: 'Recursion Overview', pattern: 'recursion' },
  ...recursionSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'bit-manipulation', type: 'pattern', label: 'Bit Manipulation Overview', pattern: 'bit-manipulation' },
  ...bitManipulationSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'queue-deque', type: 'pattern', label: 'Queue & Deque Overview', pattern: 'queue-deque' },
  ...queueDequeSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'arrays', type: 'pattern', label: 'Arrays Overview', pattern: 'arrays' },
  ...arraysSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'strings', type: 'pattern', label: 'Strings Overview', pattern: 'strings' },
  ...stringsSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'advanced-ds', type: 'pattern', label: 'Advanced Data Structures Overview', pattern: 'advanced-ds' },
  ...advancedDSSubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
  { key: 'math-geometry', type: 'pattern', label: 'Math & Geometry Overview', pattern: 'math-geometry' },
  ...mathGeometrySubPatterns.map(sp => ({ key: sp.id, type: 'sub-pattern', label: sp.title, data: sp })),
];

PAGE_SEQUENCE.forEach(entry => {
  if (entry.type === 'sub-pattern') {
    entry.key = `${entry.data.patternId}:${entry.data.id}`;
  }
});

export default function App() {
  const [currentPageKey, setCurrentPageKey] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { progress, markComplete, markInProgress, toggleComplete, getStatus } = useProgress();

  const currentIndex = useMemo(() => {
    if (currentPageKey === 'dashboard' || currentPageKey === 'neetcode') return -1;
    return PAGE_SEQUENCE.findIndex(p => p.key === currentPageKey);
  }, [currentPageKey]);

  const currentEntry = currentIndex >= 0 ? PAGE_SEQUENCE[currentIndex] : null;

  // Determine which sidebar item is highlighted
  const activeSection = useMemo(() => {
    if (currentPageKey === 'dashboard') return 'dsa';
    if (currentPageKey === 'neetcode') return 'neetcode';
    if (currentPageKey === 'cheat-sheet') return 'cheat-sheet';
    if (currentPageKey === 'roadmap') return 'roadmap';
    // Pattern / sub-pattern pages belong to DSA
    return 'dsa';
  }, [currentPageKey]);

  // Overall DSA completion % for sidebar badge
  const dsaProgress = useMemo(() => {
    let total = 0;
    let done = 0;
    patterns.forEach(p => {
      const subs = p.subPatterns || [];
      total += p.subPatternCount || subs.length || 1;
      subs.forEach(sp => {
        const key = `${p.id}:${sp}`;
        const val = progress?.[key] ?? progress?.[sp];
        if (val === 'complete' || val === 'completed' || val === true) done += 1;
      });
    });
    return total === 0 ? 0 : Math.round((done / total) * 100);
  }, [progress]);

  const navigateTo = (key) => {
    setCurrentPageKey(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (section) => {
    if (section === 'dsa') navigateTo('dashboard');
    else if (section === 'neetcode') navigateTo('neetcode');
    else if (section === 'roadmap') navigateTo('roadmap');
    else if (section === 'cheat-sheet') navigateTo('cheat-sheet');
  };

  const goPrev = () => {
    if (currentIndex > 0) navigateTo(PAGE_SEQUENCE[currentIndex - 1].key);
  };
  const goNext = () => {
    if (currentIndex < PAGE_SEQUENCE.length - 1) navigateTo(PAGE_SEQUENCE[currentIndex + 1].key);
  };

  let content;
  if (currentPageKey === 'dashboard') {
    content = <Dashboard navigateTo={navigateTo} progress={progress} />;
  } else if (currentPageKey === 'neetcode') {
    content = <NeetCodePage navigateTo={navigateTo} progress={progress} />;
  } else if (currentPageKey === 'cheat-sheet') {
    content = <CheatSheetPage navigateTo={navigateTo} />;
  } else if (currentPageKey === 'roadmap') {
    content = <RoadMapPage navigateTo={navigateTo} progress={progress} />;
  }
  else if (currentEntry?.type === 'pattern') {
    content = <PatternPage patternId={currentEntry.pattern} navigateTo={navigateTo} progress={progress} />;
  } else if (currentEntry?.type === 'sub-pattern') {
    content = (
      <SubPatternPage
        subPattern={currentEntry.data}
        progress={progress}
        markComplete={markComplete}
        markInProgress={markInProgress}
        toggleComplete={toggleComplete}
        getStatus={getStatus}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(o => !o)}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        dsaProgress={dsaProgress}
      />

      <div className="app-right-pane">
        <Header onHome={() => navigateTo('dashboard')} navigateTo={navigateTo} />
        <main className="app-main">{content}</main>
        {currentIndex >= 0 && (
          <PageNavigation
            currentIndex={currentIndex}
            totalPages={PAGE_SEQUENCE.length}
            onPrev={goPrev}
            onNext={goNext}
            pageLabel={currentEntry?.label}
          />
        )}
      </div>
    </div>
  );
}