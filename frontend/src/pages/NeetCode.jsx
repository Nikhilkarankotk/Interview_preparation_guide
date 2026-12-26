import React, { useState, useMemo } from 'react';
import { neetcodeCategories } from '../data/Neetcode';

// NeetCode problem URL from slug (problem.id)
const getNeetcodeUrl = (problem) => `https://neetcode.io/problems/${problem.id}`;

// LeetCode URL from problem.url, with safe fallback
const getLeetcodeUrl = (problem) => {
  if (problem.url) return problem.url;
  if (problem.number) {
    return `https://leetcode.com/problemset/?search=${problem.number}`;
  }
  return `https://leetcode.com/problemset/?search=${encodeURIComponent(problem.title)}`;
};

const diffClass = (difficulty) => {
  if (difficulty === 'Easy') return 'nc-diff-easy';
  if (difficulty === 'Medium') return 'nc-diff-medium';
  return 'nc-diff-hard';
};

export default function NeetCodePage({ progress = {} }) {
  // All categories collapsed by default
  const [openSet, setOpenSet] = useState(() => new Set());

  const toggleCategory = (id) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isProblemDone = (problem) => {
    const val =
      progress?.[problem.id] ??
      progress?.[`nc:${problem.id}`] ??
      progress?.[`neetcode:${problem.id}`];
    return val === 'complete' || val === 'completed' || val === true;
  };

  const getCategoryDoneCount = (category) => {
    let done = 0;
    category.problems.forEach((p) => {
      if (isProblemDone(p)) done += 1;
    });
    return done;
  };

  const totalProblemCount = useMemo(
    () => neetcodeCategories.reduce((sum, c) => sum + c.problems.length, 0),
    []
  );

  return (
    <div className="dashboard neetcode-page">
      {/* Header meta */}
      <div className="nc-header-meta">
        <h1 className="nc-page-title">NeetCode 250</h1>
        <span className="nc-total-count">{totalProblemCount} problems</span>
      </div>

      {/* Category accordion list */}
      <div className="nc-category-list">
        {neetcodeCategories.map((category) => {
          const isOpen = openSet.has(category.id);
          const total = category.problems.length;
          const done = getCategoryDoneCount(category);
          const pct = total ? Math.round((done / total) * 100) : 0;

          return (
            <section key={category.id} className="nc-category">
              <button
                type="button"
                className="nc-category-header"
                onClick={() => toggleCategory(category.id)}
                aria-expanded={isOpen}
              >
                <div className="nc-category-left">
                  <span className={`nc-chevron ${isOpen ? 'open' : ''}`}>›</span>
                  <span className="nc-category-name">{category.title}</span>
                </div>

                <div className="nc-category-right">
                  <span className="nc-progress-text">
                    {done}/{total}
                  </span>
                  <div className="nc-progress-bar">
                    <div
                      className="nc-progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="nc-problem-list">
                  {category.problems.map((problem) => {
                    const doneFlag = isProblemDone(problem);

                    return (
                      <div
                        key={problem.id}
                        className={`nc-problem-row ${
                          doneFlag ? 'nc-problem-done' : ''
                        }`}
                      >
                        {/* Main click area → opens NeetCode */}
                        <a
                          className="nc-problem-main"
                          href={getNeetcodeUrl(problem)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Open ${problem.title} on NeetCode`}
                        >
                          <span className="nc-problem-check">
                            {doneFlag ? '✓' : '○'}
                          </span>

                          <span className="nc-problem-number">
                            {problem.number}.
                          </span>

                          <span className="nc-problem-title">
                            {problem.title}
                          </span>

                          {problem.approach && (
                            <span className="nc-problem-approach">
                              {problem.approach}
                            </span>
                          )}
                        </a>

                        {/* Difficulty badge */}
                        <span
                          className={`nc-problem-diff ${diffClass(
                            problem.difficulty
                          )}`}
                        >
                          {problem.difficulty}
                        </span>

                        {/* Dedicated LeetCode link for every problem */}
                        <a
                          className="nc-leetcode-btn"
                          href={getLeetcodeUrl(problem)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Open ${problem.title} on LeetCode`}
                        >
                          LeetCode ↗
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}