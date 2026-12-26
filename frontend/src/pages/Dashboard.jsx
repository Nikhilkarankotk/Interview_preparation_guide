import React, { useState, useMemo } from 'react';
import { patterns } from '../data/patterns';

const LEVELS = [
  {
    id: 1,
    label: 'Level 1: Foundations',
    description: 'Master fundamental data structures and basic problem-solving techniques.',
    difficulty: 'Beginner',
    patternIds: [
      'arrays', 'strings', 'hashing', 'sorting',
      'linked-lists', 'stack', 'queue-deque', 'recursion',
    ],
  },
  {
    id: 2,
    label: 'Level 2: Core Problem-Solving Patterns',
    description: 'Essential traversal, search, and optimization patterns.',
    difficulty: 'Intermediate',
    patternIds: [
      'two-pointers', 'sliding-window', 'prefix-sum',
      'binary-search', 'fast-slow', 'intervals',
    ],
  },
  {
    id: 3,
    label: 'Level 3: Data Structures & Traversal',
    description: 'Trees, graphs, heaps, and structural traversal techniques.',
    difficulty: 'Intermediate',
    patternIds: [
      'trees', 'bfs', 'dfs', 'heap', 'monotonic-stack',
      'graphs', 'topological-sort', 'union-find', 'trie',
    ],
  },
  {
    id: 4,
    label: 'Level 4: Advanced Algorithms',
    description: 'Dynamic programming, backtracking, greedy, and advanced graph algorithms.',
    difficulty: 'Advanced',
    patternIds: [
      'greedy', 'backtracking', 'dynamic-programming',
      'advanced-graphs', 'bit-manipulation', 'math-geometry',
    ],
  },
  {
    id: 5,
    label: 'Level 5: Expert & Advanced Data Structures',
    description: 'Segment trees, Fenwick trees, and system-level caches.',
    difficulty: 'Advanced',
    patternIds: ['advanced-ds'],
  },
];

function getPatternsForLevel(level) {
  const byLevel = patterns.filter((p) => p.level === level.id);
  if (byLevel.length > 0) return byLevel;

  return level.patternIds
    .map((id) => patterns.find((p) => p.id === id))
    .filter(Boolean);
}

function countCompleted(pattern, progress = {}) {
  let done = 0;
  const subs = pattern.subPatterns || [];
  subs.forEach((sp) => {
    const key = `${pattern.id}:${sp}`;
    const val = progress?.[key] ?? progress?.[sp];
    if (val === 'complete' || val === 'completed' || val === true) {
      done += 1;
    }
  });
  return done;
}

export default function Dashboard({ navigateTo, progress = {} }) {
  const [openLevelId, setOpenLevelId] = useState(null);

  const toggleLevel = (levelId) => {
    setOpenLevelId((prev) => (prev === levelId ? null : levelId));
  };

  const levelsWithData = useMemo(
    () =>
      LEVELS.map((level) => {
        const levelPatterns = getPatternsForLevel(level);
        let totalSubs = 0;
        let doneSubs = 0;

        levelPatterns.forEach((p) => {
          totalSubs += p.subPatternCount || p.subPatterns?.length || 1;
          doneSubs += countCompleted(p, progress);
        });

        const completion =
          totalSubs === 0 ? 0 : Math.round((doneSubs / totalSubs) * 100);

        return { ...level, levelPatterns, completion };
      }),
    [progress]
  );

  return (
    <div className="dashboard">
      <div className="hero">
        <h1 className="hero-title">DSA Masterclass</h1>
        <p className="hero-subtitle">
          Step through every algorithm. Watch every pointer. Understand every WHY.
        </p>
      </div>

      <div className="level-palette-list">
        {levelsWithData.map((level) => {
          const isOpen = openLevelId === level.id;

          return (
            <section
              key={level.id}
              className={`level-palette ${isOpen ? 'level-palette-open' : ''}`}
            >
              <button
                type="button"
                className="level-palette-header"
                onClick={() => toggleLevel(level.id)}
                aria-expanded={isOpen}
                aria-controls={`level-body-${level.id}`}
              >
                <div className="level-palette-left">
                  <div className="level-palette-title-row">
                    <h2 className="level-palette-title">{level.label}</h2>
                    <span className="stat difficulty">{level.difficulty}</span>
                  </div>
                  <p className="level-palette-desc">{level.description}</p>
                </div>

                <div className="level-palette-right">
                  <div className="level-palette-meta">
                    <span className="level-completion">
                      {level.completion}% Completed
                    </span>
                    <span className="level-pattern-count">
                      {level.levelPatterns.length} patterns
                    </span>
                  </div>

                  <span
                    className={`level-palette-arrow ${isOpen ? 'rotated' : ''}`}
                    aria-hidden="true"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </div>
              </button>

              {isOpen && (
                <div
                  id={`level-body-${level.id}`}
                  className="level-palette-body"
                >
                  <div className="pattern-grid">
                    {level.levelPatterns.map((pattern) => {
                      const subTotal =
                        pattern.subPatternCount ||
                        pattern.subPatterns?.length ||
                        0;
                      const subDone = countCompleted(pattern, progress);
                      const pct = subTotal
                        ? Math.round((subDone / subTotal) * 100)
                        : 0;

                      return (
                        <div
                          key={pattern.id}
                          className={`pattern-card ${
                            !pattern.available ? 'pattern-card-locked' : ''
                          }`}
                        >
                          <div className="pattern-card-header">
                            <h3>{pattern.name}</h3>
                          </div>

                          <p className="pattern-desc">{pattern.description}</p>

                          <div className="pattern-stats">
                            <span className="stat">{subTotal} sub-patterns</span>
                            <span className="stat">{pattern.problemCount} problems</span>
                            <span className="stat difficulty">{pattern.difficulty}</span>
                          </div>

                          <div className="progress-bar-mini">
                            <div
                              className="progress-fill"
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <button
                            type="button"
                            className="btn-primary"
                            disabled={!pattern.available}
                            onClick={() => navigateTo(pattern.id)}
                          >
                            Start Learning →
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          );
        })}

        {/* Bottom DSA CheatSheet Panel */}
        <button
          type="button"
          className="dsa-cheatsheet-panel"
          onClick={() => navigateTo('cheat-sheet')}
        >
          <span className="dsa-cheatsheet-title">DSA CheatSheet</span>
          <span className="dsa-cheatsheet-arrow">→</span>
        </button>
      </div>
    </div>
  );
}