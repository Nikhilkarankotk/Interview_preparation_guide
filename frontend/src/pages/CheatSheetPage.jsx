import React, { useState } from 'react';
import { cheatSheetSections } from '../data/CheatSheet';
import { ArrowLeft, Clock, Lightbulb } from 'lucide-react';

/* ---------- Shared inline styles (match existing card typography) ---------- */

const sectionHeadingStyle = {
  fontSize: '0.66rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: '#2D3748',
  marginTop: '12px',
  marginBottom: '6px'
};

const paraStyle = {
  fontSize: '0.72rem',
  color: '#4A5568',
  lineHeight: 1.55,
  margin: '0 0 4px 0'
};

const bulletStyle = {
  fontSize: '0.72rem',
  color: '#4A5568',
  lineHeight: 1.55,
  marginBottom: '3px'
};

const listStyle = {
  margin: '0 0 4px 0',
  paddingLeft: '18px'
};

const codeBlockStyle = {
  fontSize: '0.75rem',
  backgroundColor: '#f8fafc',
  padding: '8px',
  borderRadius: '4px',
  border: '1px solid #e2e8f0',
  fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
  overflowX: 'auto',
  margin: '4px 0',
  color: '#334155'
};

/* ---------- Small presentational helpers ---------- */

function SectionHeading({ children }) {
  return <div style={sectionHeadingStyle}>{children}</div>;
}

function LabeledRow({ label, children }) {
  return (
    <p style={paraStyle}>
      <strong style={{ color: '#2D3748' }}>{label}: </strong>
      {children}
    </p>
  );
}

function BulletList({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <ul style={listStyle}>
      {items.map((it, i) => (
        <li key={i} style={bulletStyle}>{it}</li>
      ))}
    </ul>
  );
}

/* ---------- Structured tips renderer ---------- */

function TipsPanel({ tips }) {
  const hasRecognition =
    tips.recognition &&
    (tips.recognition.keywords?.length ||
      tips.recognition.signals?.length ||
      tips.recognition.notFor?.length);

  const hasOptimization =
    tips.optimization &&
    (tips.optimization.bottleneck ||
      tips.optimization.path ||
      tips.optimization.why ||
      tips.optimization.tradeoff);

  const hasTricks = tips.tricks?.length > 0;
  const hasTraps = tips.traps?.length > 0;
  const hasEdge = tips.edgeCases?.length > 0;
  const hasJava = tips.java?.length > 0;
  const hasFollow = tips.followUps?.length > 0;
  const hasRecall = tips.recall?.length > 0;

  const nothingToShow =
    !hasRecognition && !hasTricks && !hasOptimization &&
    !hasTraps && !hasEdge && !hasJava && !hasFollow && !hasRecall;

  if (nothingToShow) return null;

  return (
    <div
      style={{
        marginTop: '12px',
        paddingTop: '12px',
        borderTop: '1px dashed var(--border-soft)'
      }}
    >
      {hasRecognition && (
        <div>
          <SectionHeading>🎯 Pattern Recognition Shortcuts</SectionHeading>
          {tips.recognition.keywords?.length > 0 && (
            <LabeledRow label="Keywords">{tips.recognition.keywords.join(', ')}</LabeledRow>
          )}
          {tips.recognition.signals?.length > 0 && (
            <LabeledRow label="Signals">{tips.recognition.signals.join(' • ')}</LabeledRow>
          )}
          {tips.recognition.notFor?.length > 0 && (
            <LabeledRow label="Don't use when">{tips.recognition.notFor.join(' • ')}</LabeledRow>
          )}
        </div>
      )}

      {hasTricks && (
        <div>
          <SectionHeading>⚡ Algorithmic Tricks</SectionHeading>
          <BulletList items={tips.tricks} />
        </div>
      )}

      {hasOptimization && (
        <div>
          <SectionHeading>🚀 Interview Optimization</SectionHeading>
          {tips.optimization.bottleneck && <LabeledRow label="Brute-force bottleneck">{tips.optimization.bottleneck}</LabeledRow>}
          {tips.optimization.path && <LabeledRow label="Path to optimal">{tips.optimization.path}</LabeledRow>}
          {tips.optimization.why && <LabeledRow label="Why it works">{tips.optimization.why}</LabeledRow>}
          {tips.optimization.tradeoff && <LabeledRow label="Trade-off">{tips.optimization.tradeoff}</LabeledRow>}
        </div>
      )}

      {hasTraps && (
        <div>
          <SectionHeading>⚠️ Common Traps & Mistakes</SectionHeading>
          {tips.traps.map((trap, i) => (
            <div key={i} style={{ borderLeft: '3px solid #C53030', paddingLeft: '10px', marginBottom: '10px' }}>
              <p style={{ ...paraStyle, margin: '0 0 3px 0' }}>
                <span style={{ color: '#C53030', fontWeight: 700 }}>✗</span>{' '}
                <strong style={{ color: '#2D3748' }}>{trap.wrong}</strong>
              </p>
              <p style={{ ...paraStyle, margin: '0 0 3px 0' }}><strong>Why:</strong> {trap.why}</p>
              <p style={{ ...paraStyle, margin: '0 0 3px 0' }}>
                <span style={{ color: '#2F855A', fontWeight: 700 }}>✓</span>{' '}
                <strong style={{ color: '#2D3748' }}>{trap.right}</strong>
              </p>
              {trap.ex && (
                <p style={{ ...paraStyle, margin: 0, fontSize: '0.68rem', color: '#718096', fontFamily: 'ui-monospace, Menlo, Consolas, monospace' }}>
                  <strong>Example:</strong> {trap.ex}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {hasEdge && (
        <div>
          <SectionHeading>🧪 Edge Cases to Remember</SectionHeading>
          <BulletList items={tips.edgeCases} />
        </div>
      )}

      {hasJava && (
        <div>
          <SectionHeading>☕ Java Implementation Tricks</SectionHeading>
          <BulletList items={tips.java} />
        </div>
      )}

      {hasFollow && (
        <div>
          <SectionHeading>🗣️ Interviewer's Follow-up Questions</SectionHeading>
          {tips.followUps.map((f, i) => (
            <div key={i} style={{ marginBottom: '6px' }}>
              <p style={{ ...paraStyle, margin: '0 0 2px 0', fontWeight: 600, color: '#2D3748' }}>Q: {f.q}</p>
              <p style={{ ...paraStyle, margin: 0 }}><strong>A:</strong> {f.a}</p>
            </div>
          ))}
        </div>
      )}

      {hasRecall && (
        <div>
          <SectionHeading>✅ Quick Recall — Before Coding</SectionHeading>
          <ul style={{ ...listStyle, listStyle: 'none', paddingLeft: 0 }}>
            {tips.recall.map((r, i) => (
              <li key={i} style={{ ...bulletStyle, display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                <span style={{ color: '#2F855A', fontWeight: 700 }}>☐</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ---------- Card wrapper ---------- */

function ItemCard({ item }) {
  const [open, setOpen] = useState(false);
  const hasTips = !!item.tips;

  return (
    <div style={{ background: 'white', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-soft)' }}>
      <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--main-text)', marginBottom: '4px' }}>
        {item.title}
      </strong>
      <p style={{ fontSize: '0.75rem', color: '#4A5568', margin: 0, lineHeight: 1.5 }}>
        {item.desc}
      </p>

      {hasTips && (
        <>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            style={{
              marginTop: '10px', background: 'transparent', border: '1px solid var(--border-soft)',
              borderRadius: '6px', padding: '4px 10px', fontSize: '0.7rem', fontWeight: 600,
              cursor: 'pointer', color: 'var(--main-text)', display: 'inline-flex', alignItems: 'center', gap: '4px'
            }}
          >
            <span style={{ display: 'inline-block', transition: 'transform 0.15s', transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}>
              ▸
            </span>
            {open ? 'Hide Tips & Tricks' : 'Show Tips & Tricks'}
          </button>
          {open && <TipsPanel tips={item.tips} />}
        </>
      )}
    </div>
  );
}

/* ---------- Page ---------- */

export default function CheatSheetPage({ navigateTo }) {
  return (
    <div className="cheat-sheet-page" style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '40px' }}>
      <header className="page-hero" style={{ marginBottom: '30px' }}>
        <h1 className="page-title">DSA Master Cheat Sheet</h1>
        <p className="page-subtitle">The ultimate quick-reference guide for interviews</p>
        <button onClick={() => navigateTo('dashboard')} className="btn-secondary" style={{ marginTop: '15px' }}>
          <ArrowLeft size={14} /> Back to Dashboard
        </button>
      </header>

      {/* ========================================================= */}
      {/* UPDATED: BIG O & CONSTRAINT TABLE */}
      {/* ========================================================= */}
      <section className="content-card card-blue" style={{ marginBottom: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', marginBottom: '5px' }}>
          <Clock size={20} /> Big O & Constraint Cheat Sheet
        </h2>
        <p style={{ fontSize: '0.85rem', color: '#4A5568', marginBottom: '1rem' }}>
          Use this reference to map input constraints to target complexities and typical algorithms.
        </p>
        
        <div style={{ overflowX: 'auto' }}>
          <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-soft)', textAlign: 'left', backgroundColor: '#f8fafc' }}>
                <th style={{ padding: '10px 8px' }}>Complexity</th>
                <th style={{ padding: '10px 8px' }}>Name</th>
                <th style={{ padding: '10px 8px' }}>Approximate Practical Input Guideline</th>
                <th style={{ padding: '10px 8px' }}>Typical Patterns / Algorithms</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(1)</code></td>
                <td style={{ padding: '8px' }}><strong>Constant</strong></td>
                <td style={{ padding: '8px' }}>Independent of N</td>
                <td style={{ padding: '8px' }}>Array index access, HashMap lookup (expected), mathematical operations</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(log n)</code></td>
                <td style={{ padding: '8px' }}><strong>Logarithmic</strong></td>
                <td style={{ padding: '8px' }}>Very large N possible</td>
                <td style={{ padding: '8px' }}>Binary Search, Balanced BST operations, Heap insert/extract</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(n)</code></td>
                <td style={{ padding: '8px' }}><strong>Linear</strong></td>
                <td style={{ padding: '8px' }}>Up to 10⁷–10⁸</td>
                <td style={{ padding: '8px' }}>Array traversal, Two Pointers, Sliding Window, Kadane's, Prefix Sum</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(n log n)</code></td>
                <td style={{ padding: '8px' }}><strong>Linearithmic</strong></td>
                <td style={{ padding: '8px' }}>Up to 10⁵–10⁶</td>
                <td style={{ padding: '8px' }}>Merge Sort, Heap Sort, comparison sorting, Dijkstra</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(n²)</code></td>
                <td style={{ padding: '8px' }}><strong>Quadratic</strong></td>
                <td style={{ padding: '8px' }}>Around 10³; sometimes 5 × 10³</td>
                <td style={{ padding: '8px' }}>Nested loops, Bubble Sort, Insertion Sort, 2D DP</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(n³)</code></td>
                <td style={{ padding: '8px' }}><strong>Cubic</strong></td>
                <td style={{ padding: '8px' }}>Around 100–500</td>
                <td style={{ padding: '8px' }}>Floyd-Warshall, cubic DP, triple nested loops</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
                <td style={{ padding: '8px' }}><code>O(2ⁿ)</code></td>
                <td style={{ padding: '8px' }}><strong>Exponential</strong></td>
                <td style={{ padding: '8px' }}>Around 20–25</td>
                <td style={{ padding: '8px' }}>Subset enumeration, Bitmask DP, exponential search</td>
              </tr>
              <tr>
                <td style={{ padding: '8px' }}><code>O(n!)</code></td>
                <td style={{ padding: '8px' }}><strong>Factorial</strong></td>
                <td style={{ padding: '8px' }}>Around 10–11</td>
                <td style={{ padding: '8px' }}>Permutation generation, brute-force TSP</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '1rem', fontStyle: 'italic' }}>
          Note: These are approximate interview guidelines, not strict limits. Actual feasibility depends on time limits, memory limits, programming language, constant factors, test cases, and work performed per iteration.
        </p>
      </section>

      {/* ========================================================= */}
      {/* UPDATED: COMPLEXITY ANALYSIS TIPS */}
      {/* ========================================================= */}
      <section className="content-card card-purple" style={{ marginBottom: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', marginBottom: '15px' }}>
          <Lightbulb size={20} /> Complexity Analysis Tips
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>1. Drop the Constants</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              As input size grows, constant multipliers become insignificant. 
              <br/><code>O(2n)</code> = <code>O(n)</code><br/>
              <code>O(n + 50)</code> = <code>O(n)</code><br/>
              <code>O(5n + 100)</code> = <code>O(n)</code>
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>2. Drop Non-Dominant Terms</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              The fastest-growing term determines asymptotic complexity.
              <br/><code>O(n² + n)</code> = <code>O(n²)</code><br/>
              <code>O(n³ + n² + n)</code> = <code>O(n³)</code><br/>
              <code>O(n log n + n)</code> = <code>O(n log n)</code>
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>3. Different Inputs = Different Variables</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Use distinct variables for distinct inputs. 
              <br/>• Sequential traversal: <code>O(a + b)</code>
              <br/>• Nested traversal: <code>O(a × b)</code>
            </p>
            <pre style={codeBlockStyle}>
{`void sequential(int[] a, int[] b) {
    for(int x : a) { /* O(1) */ } // O(a)
    for(int x : b) { /* O(1) */ } // O(b)
}
// Total: O(a + b)`}
            </pre>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>4. Space Complexity Rules</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Space complexity considers: <strong>Input space</strong> (the arguments), <strong>Auxiliary space</strong> (extra memory used by the algorithm), and <strong>Output space</strong> (memory for the result).
              <br/><em>When we say "O(1) space", we mean auxiliary space.</em>
            </p>
            <pre style={codeBlockStyle}>
{`int[] doubleArray(int[] nums) {
    int[] result = new int[nums.length]; // O(n) auxiliary space
    for(int i = 0; i < nums.length; i++) {
        result[i] = nums[i] * 2;
    }
    return result;
}`}
            </pre>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>5. Recursion Space</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Recursion space depends on <strong>maximum recursion depth</strong>, not the total number of recursive calls.
              <br/>• Linear recursion (e.g., countdown): O(n) stack space.
              <br/>• Recursive Fibonacci: O(n) maximum stack depth, despite having O(2ⁿ) total calls.
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>6. Time-Space Tradeoff</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Extra memory can reduce execution time. 
              <br/>• Linear search: O(n) per lookup, O(1) auxiliary space.
              <br/>• HashMap: O(n) preprocessing, expected O(1) lookup, O(n) additional space.
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>7. Best, Average and Worst Case</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Big O generally describes the worst case, but we must consider all three. Using Linear Search for a target:
              <br/>• Best: O(1) (target is the first element)
              <br/>• Average: O(n) (target is in the middle)
              <br/>• Worst: O(n) (target is at the end or missing)
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>8. Amortized Complexity</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Amortized complexity averages the time across a sequence of operations, even if one operation is occasionally expensive. 
              <br/>Example: <code>ArrayList.add()</code> is <strong>amortized O(1)</strong>. Most inserts are O(1), but when the array doubles in size, that single operation is O(n).
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>9. Nested Loops Are Not Always O(n²)</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Always analyze the inner loop's range and how it changes.
            </p>
            <pre style={codeBlockStyle}>
{`for (int i = 1; i < n; i *= 2) {
    for (int j = 0; j < n; j++) {
        // O(1)
    }
}
// Outer loop runs log n times. Inner loop runs n times. Total: O(n log n)`}
            </pre>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>10. Sequential Loops vs Nested Loops</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Adding loops adds time. Nesting loops multiplies time.
              <br/>• Sequential loops: <code>O(n + n)</code> = <code>O(n)</code>
              <br/>• Nested loops: <code>O(n × n)</code> = <code>O(n²)</code>
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>11. Recursion Tree Complexity</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Analyze recursive algorithms by looking at:
              <br/>1. Number of recursive calls
              <br/>2. Work performed per call
              <br/>3. Recursion depth
              <br/><em>Merge Sort Example:</em> Divides array in half (depth = log n), merges n elements at each level. Total: O(n log n) time, O(n) auxiliary space.
            </p>
          </div>

          <div>
            <strong style={{ fontSize: '0.85rem', color: '#2D3748' }}>12. Constraints Are Not Enough</strong>
            <p style={{ margin: '4px 0 0 0', fontSize: '0.8rem', color: '#4A5568' }}>
              Always consider: Input size, number of test cases, operations per iteration, memory constraints, output size, and time limits. Two algorithms with the exact same Big O may have drastically different real-world performance due to constant factors.
            </p>
          </div>

        </div>
      </section>

      <div className="cheat-sheet-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {cheatSheetSections.map((section, idx) => (
          <div key={idx} className={`content-card ${section.color}`} style={{ marginBottom: 0 }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', marginBottom: '15px' }}>
              <span style={{ fontSize: '1.3rem' }}>{section.icon}</span>{' '}
              {section.category}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {section.items.map((item, i) => (
                <ItemCard key={i} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}