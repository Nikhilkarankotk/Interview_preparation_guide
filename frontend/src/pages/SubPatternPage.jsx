import React, { useEffect, useState, useMemo } from 'react';
import { useStepNavigation } from '../hooks/useStepNavigation';
import { CheckCircle, Copy, AlertTriangle, RotateCcw, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

import TwoPointerVisualizer from '../components/visualizers/TwoPointerVisualizer';
import SlidingWindowVisualizer from '../components/visualizers/SlidingWindowVisualizer';
import FastSlowVisualizer from '../components/visualizers/FastSlowVisualizer';
import BinarySearchVisualizer from '../components/visualizers/BinarySearchVisualizer';
import PrefixSumVisualizer from '../components/visualizers/PrefixSumVisualizer';
import HashingVisualizer from '../components/visualizers/HashingVisualizer';
import StackVisualizer from '../components/visualizers/StackVisualizer';
import MonotonicStackVisualizer from '../components/visualizers/MonotonicStackVisualizer';
import BFSVisualizer from '../components/visualizers/BFSVisualizer';
import DFSVisualizer from '../components/visualizers/DFSVisualizer';
import TreeVisualizer from '../components/visualizers/TreeVisualizer';
import BacktrackingVisualizer from '../components/visualizers/BacktrackingVisualizer';
import HeapVisualizer from '../components/visualizers/HeapVisualizer';
import GreedyVisualizer from '../components/visualizers/GreedyVisualizer';
import IntervalVisualizer from '../components/visualizers/IntervalVisualizer';
import LinkedListVisualizer from '../components/visualizers/LinkedListVisualizer';
import DPVisualizer from '../components/visualizers/DPVisualizer';
import GraphVisualizer from '../components/visualizers/GraphVisualizer';
import TopologicalSortVisualizer from '../components/visualizers/TopologicalSortVisualizer';
import UnionFindVisualizer from '../components/visualizers/UnionFindVisualizer';
import TrieVisualizer from '../components/visualizers/TrieVisualizer';
import SortingVisualizer from '../components/visualizers/SortingVisualizer';
import RecursionVisualizer from '../components/visualizers/RecursionVisualizer';
import BitManipulationVisualizer from '../components/visualizers/BitManipulationVisualizer';
import QueueDequeVisualizer from '../components/visualizers/QueueDequeVisualizer';
import ArrayVisualizer from '../components/visualizers/ArrayVisualizer';
import StringsVisualizer from '../components/visualizers/StringsVisualizer';
import AdvancedDSVisualizer from '../components/visualizers/AdvancedDSVisualizer';

// ────────────────────────────────────────────────────────────
// Code resolution — supports four data formats:
//   1. subPattern.pseudocode          (top-level pseudocode)
//   2. subPattern.implementations[lang]
//   3. subPattern.codeSnippets[lang]   ← used by regenerated BinarySearch
//   4. subPattern.javaCode             (legacy fallback)
// ────────────────────────────────────────────────────────────
const LANG_ORDER = ['pseudocode', 'java', 'python', 'cpp', 'javascript'];
const LANG_LABEL = { cpp: 'C++', javascript: 'JS' };

function resolveCode(subPattern, lang) {
  if (!subPattern) return null;
  if (lang === 'pseudocode') return subPattern.pseudocode || null;
  if (subPattern.implementations?.[lang]) return subPattern.implementations[lang];
  if (subPattern.codeSnippets?.[lang]) return subPattern.codeSnippets[lang];
  return subPattern[`${lang}Code`] || null;
}

export default function SubPatternPage({ subPattern, progress, markComplete, markInProgress, toggleComplete }) {
  // ── Hooks (must be unconditional) ─────────────────────
  const steps = subPattern?.steps || [];
  const nav = useStepNavigation(steps.length);
  const currentStep = steps[nav.currentStep];
  const currentState = currentStep?.state;
  const progressKey = subPattern?.patternId && subPattern?.id
    ? `${subPattern.patternId}:${subPattern.id}`
    : subPattern?.id;

  const [selectedLang, setSelectedLang] = useState('java');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (progressKey) markInProgress(progressKey);
  }, [progressKey, markInProgress]);

  // Available languages for this sub-pattern
  const availableLangs = useMemo(() => {
    if (!subPattern) return [];
    return LANG_ORDER.filter(lang => !!resolveCode(subPattern, lang));
  }, [subPattern]);

  // Keep selectedLang valid if the sub-pattern changes
  useEffect(() => {
    if (availableLangs.length > 0 && !availableLangs.includes(selectedLang)) {
      setSelectedLang(availableLangs[0]);
    }
  }, [availableLangs, selectedLang]);

  // ── Guard after hooks ─────────────────────────────────
  if (!subPattern) {
    return (
      <div className="sub-pattern-page">
        <p>No sub-pattern data was provided.</p>
      </div>
    );
  }

  const isComplete = progress?.[progressKey] === 'complete' || progress?.[subPattern.id] === 'complete';

  const getCodeContent = () =>
    resolveCode(subPattern, selectedLang) || '// Code implementation coming soon...';

  const handleCopy = () => {
    navigator.clipboard.writeText(getCodeContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // ── Visualizer dispatch ───────────────────────────────
  // IMPORTANT: we pass both `state` and `type` — never gate on state.nodes.
  const renderVisualizer = () => {
    const props = {
      key: `${subPattern.id}-step-${nav.currentStep}`,
      state: currentState,
      type: subPattern.type,
    };

    switch (subPattern.patternId) {
      case 'two-pointers':        return <TwoPointerVisualizer {...props} />;
      case 'sliding-window':      return <SlidingWindowVisualizer {...props} />;
      case 'fast-slow':           return <FastSlowVisualizer {...props} />;
      case 'binary-search':       return <BinarySearchVisualizer {...props} />;
      case 'hashing':             return <HashingVisualizer {...props} />;
      case 'prefix-sum':          return <PrefixSumVisualizer {...props} />;
      case 'stack':               return <StackVisualizer {...props} />;
      case 'monotonic-stack':     return <MonotonicStackVisualizer {...props} />;
      case 'bfs':                 return <BFSVisualizer {...props} />;
      case 'dfs':                 return <DFSVisualizer {...props} />;
      case 'trees':               return <TreeVisualizer {...props} />;
      case 'backtracking':        return <BacktrackingVisualizer {...props} />;
      case 'heap':                return <HeapVisualizer {...props} />;
      case 'greedy':              return <GreedyVisualizer {...props} />;
      case 'intervals':           return <IntervalVisualizer {...props} />;
      case 'linked-lists':        return <LinkedListVisualizer {...props} />;
      case 'dynamic-programming': return <DPVisualizer {...props} />;
      case 'graphs':              return <GraphVisualizer {...props} />;
      case 'advanced-graphs':     return <GraphVisualizer {...props} />;
      case 'topological-sort':    return <TopologicalSortVisualizer {...props} />;
      case 'union-find':          return <UnionFindVisualizer {...props} />;
      case 'trie':                return <TrieVisualizer {...props} />;
      case 'sorting':             return <SortingVisualizer {...props} />;
      case 'recursion':           return <RecursionVisualizer {...props} />;
      case 'bit-manipulation':    return <BitManipulationVisualizer {...props} />;
      case 'queue-deque':         return <QueueDequeVisualizer {...props} />;
      case 'arrays':              return <ArrayVisualizer {...props} />;
      case 'math-geometry':       return <ArrayVisualizer {...props} />;
      case 'strings':             return <StringsVisualizer {...props} />;
      case 'advanced-ds':         return <AdvancedDSVisualizer {...props} />;
      default:                    return <TwoPointerVisualizer {...props} />;
    }
  };

  // ── Render ────────────────────────────────────────────
  return (
    <div className="sub-pattern-page">
      <header className="page-hero">
        <h1 className="page-title">{subPattern.title}</h1>
        <p className="page-subtitle">{subPattern.subtitle}</p>
        <span className="difficulty-badge">{subPattern.difficulty}</span>
      </header>

      {/* Core Concept */}
      {subPattern.coreConcept && (
        <section className="content-card card-yellow">
          <h2>🎯 Core Concept</h2>
          <p><strong>What:</strong> {subPattern.coreConcept.what}</p>
          <p><strong>Why:</strong> {subPattern.coreConcept.why}</p>
          <p><strong>When:</strong> {subPattern.coreConcept.when}</p>
          {subPattern.coreConcept.properties?.length > 0 && (
            <>
              <p><strong>Properties:</strong></p>
              <ul>{subPattern.coreConcept.properties.map((p, i) => <li key={i}>{p}</li>)}</ul>
            </>
          )}
        </section>
      )}

      {/* Pattern Recognition */}
      {subPattern.patternRecognition && (
        <section className="content-card card-blue">
          <h2>🔍 Pattern Recognition</h2>
          <div className="recognition-row">
            {subPattern.patternRecognition.clues?.length > 0 && (
              <div><strong>Clues</strong><ul>{subPattern.patternRecognition.clues.map((c, i) => <li key={i}>{c}</li>)}</ul></div>
            )}
            {subPattern.patternRecognition.inputs?.length > 0 && (
              <div><strong>Inputs</strong><ul>{subPattern.patternRecognition.inputs.map((c, i) => <li key={i}>{c}</li>)}</ul></div>
            )}
            {subPattern.patternRecognition.constraints?.length > 0 && (
              <div><strong>Constraints</strong><ul>{subPattern.patternRecognition.constraints.map((c, i) => <li key={i}>{c}</li>)}</ul></div>
            )}
          </div>
        </section>
      )}

      {/* Step-by-step */}
      {steps.length > 0 && (
        <section className="content-card card-green interactive-card">
          <h2>👣 Step-by-Step Intuition</h2>
          <div className="step-header">
            <span>Step {nav.currentStep + 1} of {nav.totalSteps}</span>
            <div className="step-progress-bar">
              <div
                className="step-progress-fill"
                style={{ width: `${((nav.currentStep + 1) / nav.totalSteps) * 100}%` }}
              />
            </div>
          </div>
          <div className="step-body">
            <h3 className="step-title">{currentStep?.title}</h3>
            <p className="step-explanation">{currentStep?.explanation}</p>
            {currentState ? renderVisualizer() : null}
          </div>
          <div className="step-controls">
            <button className="btn-secondary" onClick={nav.prev} disabled={!nav.canGoPrev}>
              <ChevronLeft size={14} /> Previous Step
            </button>
            <button className="btn-secondary" onClick={nav.reset}>
              <RotateCcw size={14} /> Reset
            </button>
            <button className="btn-primary" onClick={nav.next} disabled={!nav.canGoNext}>
              Next Step <ChevronRight size={14} />
            </button>
          </div>
        </section>
      )}

      {/* Implementation — tabs shown from any of the three code formats */}
      {availableLangs.length > 0 && (
        <section className="content-card">
          <h2>💻 Implementation</h2>
          <div className="code-block-wrapper">
            <div
              className="code-block-header"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}
            >
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {availableLangs.map(lang => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLang(lang)}
                    className="btn-secondary"
                    style={{
                      padding: '4px 10px',
                      fontSize: '11px',
                      fontWeight: '600',
                      backgroundColor: selectedLang === lang ? 'var(--accent-blue)' : 'white',
                      color: selectedLang === lang ? 'white' : 'var(--main-text)',
                      borderColor: selectedLang === lang ? 'var(--accent-blue)' : 'var(--border-soft)',
                      textTransform: 'capitalize',
                      transition: 'all 0.15s',
                    }}
                  >
                    {LANG_LABEL[lang] || lang}
                  </button>
                ))}
              </div>
              <button className="btn-copy" onClick={handleCopy}>
                {copied ? <><CheckCircle size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
              </button>
            </div>
            <pre className="java-code"><code>{getCodeContent()}</code></pre>
          </div>
        </section>
      )}

      {/* Line-by-line explanation */}
      {subPattern.javaExplanation?.length > 0 && (
        <section className="content-card card-purple">
          <h2>📖 Line-by-Line Explanation</h2>
          <div className="line-explanations">
            {subPattern.javaExplanation.map((l, i) => (
              <div key={i} className="line-item">
                <code>{l.line}</code>
                <span>{l.note}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Complexity */}
      {subPattern.complexity && (
        <section className="content-card card-teal">
          <h2>⏱️ Complexity Analysis</h2>
          <div className="complexity-grid">
            <div className="complexity-item"><label>Time</label><strong>{subPattern.complexity.time}</strong></div>
            <div className="complexity-item"><label>Space</label><strong>{subPattern.complexity.space}</strong></div>
            <div className="complexity-item"><label>Auxiliary</label><strong>{subPattern.complexity.aux || subPattern.complexity.space}</strong></div>
          </div>
          <p className="complexity-note">{subPattern.complexity.explanation}</p>
        </section>
      )}

      {/* Brute force comparison — only if BOTH objects exist */}
      {subPattern.bruteForce && subPattern.complexity && (
        <section className="content-card card-orange">
          <h2>⚖️ Brute Force vs Optimal</h2>
          <table className="comparison-table">
            <thead><tr><th>Approach</th><th>Time</th><th>Space</th><th>Notes</th></tr></thead>
            <tbody>
              <tr>
                <td>Optimal</td>
                <td><code>{subPattern.complexity.time}</code></td>
                <td><code>{subPattern.complexity.space}</code></td>
                <td>Primary Pattern</td>
              </tr>
              <tr>
                <td>Brute Force</td>
                <td><code>{subPattern.bruteForce.time}</code></td>
                <td><code>{subPattern.bruteForce.space}</code></td>
                <td>{subPattern.bruteForce.note}</td>
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {/* Common mistakes */}
      {subPattern.commonMistakes?.length > 0 && (
        <section className="content-card card-red">
          <h2>⚠️ Common Mistakes</h2>
          <div className="mistake-list">
            {subPattern.commonMistakes.map((m, i) => (
              <div key={i} className="mistake-item">
                <AlertTriangle size={14} />
                <div><strong>{m.title}</strong> — {m.detail}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Real-world applications — optional, usually on the overview */}
      {subPattern.realWorldApplications?.length > 0 && (
        <section className="content-card card-teal">
          <h2>🌍 Real-World Applications</h2>
          <ul>{subPattern.realWorldApplications.map((app, i) => <li key={i}>{app}</li>)}</ul>
        </section>
      )}

      {/* Interview questions */}
      {subPattern.interviewQuestions?.length > 0 && (
        <section className="content-card">
          <h2>🎤 Interview Questions</h2>
          <div className="question-list">
            {subPattern.interviewQuestions.map((q, i) => (
              <a key={i} href={q.url} target="_blank" rel="noopener noreferrer" className="question-row">
                <span className={`level-badge level-${q.level?.toLowerCase() || 'medium'}`}>{q.level}</span>
                <span>{q.title}</span>
                <ArrowRight size={14} />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 30-second revision */}
      {subPattern.quickRevision?.length > 0 && (
        <section className="content-card card-yellow quick-revision">
          <h2>⚡ 30-Second Revision</h2>
          <ul className="revision-list">
            {subPattern.quickRevision.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </section>
      )}

      {/* Complete toggle */}
      <div className="completion-row">
        <button
          className={`btn-complete ${isComplete ? 'complete' : ''}`}
          onClick={() => toggleComplete(progressKey)}
        >
          <CheckCircle size={14} /> {isComplete ? 'Mark as Incomplete' : 'Mark as Complete'}
        </button>
      </div>
    </div>
  );
}