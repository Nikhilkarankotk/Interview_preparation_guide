import React, { useState, useMemo } from 'react';
import {
  mathGeometrySubPatterns,
  mathGeometryOverview,
} from './math-geometry';

// ──────────────────────────────────────────────────────────────
// Constants
// ──────────────────────────────────────────────────────────────
const DIFFICULTY_COLORS = {
  Easy:   { bg: '#dcfce7', text: '#166534', border: '#16a34a' },
  Medium: { bg: '#fef9c3', text: '#854d0e', border: '#ca8a04' },
  Hard:   { bg: '#fee2e2', text: '#991b1b', border: '#dc2626' },
};

const LANG_LABELS = {
  pseudocode: 'Pseudocode',
  javascript: 'JavaScript',
  java:       'Java',
  python:     'Python',
  cpp:        'C++',
};

// ──────────────────────────────────────────────────────────────
// Small presentational helpers
// ──────────────────────────────────────────────────────────────
function DifficultyBadge({ level }) {
  const c = DIFFICULTY_COLORS[level] || DIFFICULTY_COLORS.Easy;
  return (
    <span
      style={{
        padding: '4px 10px',
        borderRadius: '999px',
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
        fontSize: '12px',
        fontWeight: 600,
      }}
    >
      {level}
    </span>
  );
}

function Section({ title, children }) {
  if (!children) return null;
  return (
    <section style={{ marginBottom: '28px' }}>
      <h3
        style={{
          fontSize: '15px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: '#475569',
          marginBottom: '12px',
          paddingBottom: '6px',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

function CodeBlock({ code }) {
  if (!code) return null;
  return (
    <pre
      style={{
        background: '#0f172a',
        color: '#e2e8f0',
        padding: '16px',
        borderRadius: '8px',
        overflow: 'auto',
        fontSize: '13px',
        lineHeight: 1.6,
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        margin: 0,
      }}
    >
      <code>{code}</code>
    </pre>
  );
}

// ──────────────────────────────────────────────────────────────
// Code tabs (handles both nested `implementations` and flat props)
// ──────────────────────────────────────────────────────────────
function CodeTabs({ pattern }) {
  const implementations = useMemo(() => {
    if (pattern.implementations) return pattern.implementations;
    return {
      pseudocode: pattern.pseudocode,
      javascript: pattern.javascript,
      java:       pattern.java || pattern.javaCode,
      python:     pattern.python,
      cpp:        pattern.cpp,
    };
  }, [pattern]);

  const languages = useMemo(
    () => Object.keys(LANG_LABELS).filter((k) => implementations[k]),
    [implementations]
  );

  const [active, setActive] = useState(null);
  const current = active && implementations[active] ? active : languages[0];

  if (languages.length === 0) return null;

  return (
    <div>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setActive(lang)}
            style={{
              padding: '6px 12px',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              background: current === lang ? '#1e293b' : '#f8fafc',
              color: current === lang ? '#f1f5f9' : '#334155',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: current === lang ? 600 : 400,
            }}
          >
            {LANG_LABELS[lang]}
          </button>
        ))}
      </div>
      <CodeBlock code={implementations[current]} />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Interactive step visualizer
// ──────────────────────────────────────────────────────────────
function StepVisualizer({ steps }) {
  const [current, setCurrent] = useState(0);
  if (!steps || steps.length === 0) return null;
  const step = steps[Math.min(current, steps.length - 1)];
  const state = step.state || {};

  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '16px', background: '#fff' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <strong style={{ fontSize: '15px', color: '#0f172a' }}>{step.title}</strong>
        <span style={{ fontSize: '12px', color: '#64748b' }}>
          Step {current + 1} / {steps.length}
        </span>
      </div>

      <p style={{ color: '#475569', marginBottom: '14px', lineHeight: 1.6 }}>
        {step.explanation}
      </p>

      {Array.isArray(state.array) && state.array.length > 0 && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {state.array.map((item, idx) => {
            const isActive = idx === state.currentIdx;
            const isFound =
              state.found && idx === state.array.length - 1 && !isActive;
            return (
              <div
                key={idx}
                style={{
                  padding: '8px 14px',
                  borderRadius: '6px',
                  border: `2px solid ${
                    isActive ? '#2563eb' : isFound ? '#16a34a' : '#cbd5e1'
                  }`,
                  background: isActive
                    ? '#eff6ff'
                    : isFound
                    ? '#dcfce7'
                    : '#f8fafc',
                  color: '#0f172a',
                  fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                  fontSize: '13px',
                  transition: 'all 0.15s ease',
                }}
              >
                {String(item)}
              </div>
            );
          })}
        </div>
      )}

      {state.action && (
        <div
          style={{
            padding: '10px 12px',
            background: '#f1f5f9',
            borderRadius: '6px',
            fontSize: '13px',
            color: '#334155',
            marginBottom: '14px',
            fontFamily: 'ui-monospace, SFMono-Regular, monospace',
          }}
        >
          {state.action}
        </div>
      )}

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            background: '#fff',
            color: current === 0 ? '#94a3b8' : '#0f172a',
            cursor: current === 0 ? 'not-allowed' : 'pointer',
            fontSize: '13px',
          }}
        >
          ← Prev
        </button>
        <button
          onClick={() => setCurrent((c) => Math.min(steps.length - 1, c + 1))}
          disabled={current === steps.length - 1}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            background: '#fff',
            color: current === steps.length - 1 ? '#94a3b8' : '#0f172a',
            cursor: current === steps.length - 1 ? 'not-allowed' : 'pointer',
            fontSize: '13px',
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Overview panel
// ──────────────────────────────────────────────────────────────
function Overview() {
  const ov = mathGeometryOverview;
  return (
    <div>
      <header style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 700, margin: 0 }}>{ov.title}</h2>
        <p style={{ color: '#64748b', margin: '6px 0 0' }}>{ov.subtitle}</p>
      </header>

      <Section title="Introduction">
        <p style={{ color: '#475569', lineHeight: 1.7 }}>{ov.introduction}</p>
      </Section>

      <Section title="Core Concept">
        <div style={{ display: 'grid', gap: '8px', color: '#334155' }}>
          {ov.coreConcept.what && <p><strong>What:</strong> {ov.coreConcept.what}</p>}
          {ov.coreConcept.why && <p><strong>Why:</strong> {ov.coreConcept.why}</p>}
          {ov.coreConcept.when && <p><strong>When:</strong> {ov.coreConcept.when}</p>}
        </div>
      </Section>

      <Section title="When To Use">
        <ul style={{ color: '#334155', lineHeight: 1.8 }}>
          {ov.whenToUse.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </Section>

      <Section title="Recognition Clues">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {ov.recognitionClues.map((clue, i) => (
            <span
              key={i}
              style={{
                padding: '4px 10px',
                background: '#eff6ff',
                color: '#1e40af',
                border: '1px solid #93c5fd',
                borderRadius: '999px',
                fontSize: '12px',
              }}
            >
              {clue}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Important Properties">
        <ul style={{ color: '#334155', lineHeight: 1.8 }}>
          {ov.importantProperties.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </Section>

      <Section title="Comparison">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Pattern</th>
                <th style={{ padding: '10px' }}>When</th>
                <th style={{ padding: '10px' }}>Time</th>
                <th style={{ padding: '10px' }}>Space</th>
              </tr>
            </thead>
            <tbody>
              {ov.comparison.map((row, i) => (
                <tr key={i} style={{ borderTop: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '10px', fontWeight: 600 }}>{row.aspect}</td>
                  <td style={{ padding: '10px' }}>{row.when}</td>
                  <td style={{ padding: '10px', fontFamily: 'monospace' }}>{row.time}</td>
                  <td style={{ padding: '10px', fontFamily: 'monospace' }}>{row.space}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Common Mistakes">
        <ul style={{ color: '#334155', lineHeight: 1.8 }}>
          {ov.commonMistakes.map((m, i) => (
            <li key={i}>
              <strong>{m.title}:</strong> {m.detail}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Interview Questions">
        <ul style={{ color: '#334155', lineHeight: 1.8 }}>
          {ov.interviewQuestions.map((q, i) => (
            <li key={i} style={{ marginBottom: '6px' }}>
              <DifficultyBadge level={q.level} />
              <a
                href={q.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: '8px', color: '#2563eb', textDecoration: 'none' }}
              >
                {q.title}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Pattern detail view
// ──────────────────────────────────────────────────────────────
function PatternDetail({ pattern }) {
  const cc = pattern.coreConcept || {};
  const pr = pattern.patternRecognition || {};

  return (
    <div>
      <header style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: '26px', fontWeight: 700, margin: 0 }}>{pattern.title}</h2>
          <DifficultyBadge level={pattern.difficulty} />
        </div>
        <p style={{ color: '#64748b', margin: 0, fontSize: '15px' }}>{pattern.subtitle}</p>

        {pattern.prerequisites && pattern.prerequisites.length > 0 && (
          <div style={{ marginTop: '12px', fontSize: '13px', color: '#475569' }}>
            <strong>Prerequisites:</strong>{' '}
            {pattern.prerequisites.map((id, i) => (
              <span
                key={id}
                style={{
                  padding: '2px 8px',
                  marginRight: '6px',
                  borderRadius: '4px',
                  background: '#f1f5f9',
                  color: '#334155',
                  fontFamily: 'monospace',
                }}
              >
                {id}
              </span>
            ))}
          </div>
        )}
      </header>

      <Section title="Core Concept">
        <div style={{ display: 'grid', gap: '10px', color: '#334155', lineHeight: 1.7 }}>
          {cc.what && <p><strong>What:</strong> {cc.what}</p>}
          {cc.why && <p><strong>Why:</strong> {cc.why}</p>}
          {cc.when && <p><strong>When:</strong> {cc.when}</p>}
          {cc.properties && cc.properties.length > 0 && (
            <ul style={{ marginTop: '6px' }}>
              {cc.properties.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          )}
        </div>
      </Section>

      <Section title="Pattern Recognition">
        {pr.clues && pr.clues.length > 0 && (
          <div style={{ marginBottom: '12px' }}>
            <strong style={{ color: '#0f172a' }}>Trigger Signals</strong>
            <ul style={{ marginTop: '6px', color: '#334155', lineHeight: 1.8 }}>
              {pr.clues.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
        {pr.inputs && pr.inputs.length > 0 && (
          <p style={{ color: '#334155' }}>
            <strong>Inputs:</strong> {pr.inputs.join(' | ')}
          </p>
        )}
        {pr.constraints && pr.constraints.length > 0 && (
          <div style={{ marginTop: '8px' }}>
            <strong style={{ color: '#0f172a' }}>Constraints</strong>
            <ul style={{ marginTop: '6px', color: '#334155', lineHeight: 1.8 }}>
              {pr.constraints.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
      </Section>

      {pattern.steps && pattern.steps.length > 0 && (
        <Section title="Step-by-Step Intuition">
          <StepVisualizer steps={pattern.steps} />
        </Section>
      )}

      <Section title="Implementations">
        <CodeTabs pattern={pattern} />
      </Section>

      {(pattern.javascriptExplanation || pattern.javaExplanation) && (
        <Section title="Line-by-Line Explanation">
          {pattern.javascriptExplanation && pattern.javascriptExplanation.length > 0 && (
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ color: '#0f172a' }}>JavaScript</strong>
              <ul style={{ marginTop: '6px', color: '#334155', lineHeight: 1.8 }}>
                {pattern.javascriptExplanation.map((e, i) => (
                  <li key={i}>
                    <code
                      style={{
                        background: '#f1f5f9',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontFamily: 'monospace',
                        fontSize: '12px',
                      }}
                    >
                      {e.line}
                    </code>{' '}
                    — {e.note}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {pattern.javaExplanation && pattern.javaExplanation.length > 0 && (
            <div>
              <strong style={{ color: '#0f172a' }}>Java</strong>
              <ul style={{ marginTop: '6px', color: '#334155', lineHeight: 1.8 }}>
                {pattern.javaExplanation.map((e, i) => (
                  <li key={i}>
                    <code
                      style={{
                        background: '#f1f5f9',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontFamily: 'monospace',
                        fontSize: '12px',
                      }}
                    >
                      {e.line}
                    </code>{' '}
                    — {e.note}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      {pattern.alignmentNotes && pattern.alignmentNotes.length > 0 && (
        <Section title="JavaScript Alignment Notes">
          <div style={{ display: 'grid', gap: '10px' }}>
            {pattern.alignmentNotes.map((note, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 14px',
                  background: '#fffbeb',
                  border: '1px solid #fcd34d',
                  borderLeft: '4px solid #f59e0b',
                  borderRadius: '6px',
                  fontSize: '13px',
                  color: '#422006',
                  lineHeight: 1.6,
                }}
              >
                <div><strong>Rule:</strong> {note.rule}</div>
                <div><strong>Fix:</strong> {note.fix}</div>
                <div style={{ color: '#78350f' }}><strong>Why:</strong> {note.why}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {pattern.complexity && (
        <Section title="Complexity">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase' }}>Time</div>
              <div style={{ fontFamily: 'monospace', fontSize: '14px', color: '#0f172a', marginTop: '4px' }}>
                {pattern.complexity.time}
              </div>
            </div>
            <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase' }}>Space</div>
              <div style={{ fontFamily: 'monospace', fontSize: '14px', color: '#0f172a', marginTop: '4px' }}>
                {pattern.complexity.space}
              </div>
            </div>
            <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase' }}>Auxiliary</div>
              <div style={{ fontFamily: 'monospace', fontSize: '14px', color: '#0f172a', marginTop: '4px' }}>
                {pattern.complexity.aux}
              </div>
            </div>
          </div>
          <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.6 }}>
            {pattern.complexity.explanation}
          </p>
        </Section>
      )}

      {pattern.bruteForce && (
        <Section title="Brute Force Baseline">
          <p style={{ color: '#334155', lineHeight: 1.6 }}>
            <strong>Time:</strong> {pattern.bruteForce.time} · <strong>Space:</strong> {pattern.bruteForce.space}
          </p>
          <p style={{ color: '#475569', fontSize: '13px', marginTop: '6px' }}>
            {pattern.bruteForce.note}
          </p>
        </Section>
      )}

      {pattern.commonMistakes && pattern.commonMistakes.length > 0 && (
        <Section title="Common Mistakes">
          <ul style={{ color: '#334155', lineHeight: 1.8 }}>
            {pattern.commonMistakes.map((m, i) => (
              <li key={i}>
                <strong>{m.title}:</strong> {m.detail}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {pattern.interviewQuestions && pattern.interviewQuestions.length > 0 && (
        <Section title="Interview Questions">
          <ul style={{ listStyle: 'none', padding: 0, color: '#334155' }}>
            {pattern.interviewQuestions.map((q, i) => (
              <li key={i} style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <DifficultyBadge level={q.level} />
                <a
                  href={q.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#2563eb', textDecoration: 'none' }}
                >
                  {q.title}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {pattern.quickRevision && pattern.quickRevision.length > 0 && (
        <Section title="Quick Revision">
          <ul style={{ color: '#334155', lineHeight: 1.8 }}>
            {pattern.quickRevision.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </Section>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// Main component
// ──────────────────────────────────────────────────────────────
export default function MathGeometry() {
  const [selectedId, setSelectedId] = useState('__overview__');

  const pattern = useMemo(
    () => mathGeometrySubPatterns.find((p) => p.id === selectedId) || null,
    [selectedId]
  );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr',
        gap: '28px',
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '24px',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <aside style={{ borderRight: '1px solid #e2e8f0', paddingRight: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
            {mathGeometryOverview.title}
          </h1>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>
            {mathGeometryOverview.subtitle}
          </p>
        </div>

        <nav>
          <button
            onClick={() => setSelectedId('__overview__')}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: '10px 12px',
              marginBottom: '4px',
              borderRadius: '6px',
              border: 'none',
              background: selectedId === '__overview__' ? '#1e293b' : 'transparent',
              color: selectedId === '__overview__' ? '#f1f5f9' : '#334155',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            ▸ Overview
          </button>

          <div
            style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#94a3b8',
              margin: '16px 0 8px 12px',
              fontWeight: 700,
            }}
          >
            Patterns
          </div>

          {mathGeometrySubPatterns.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '10px 12px',
                marginBottom: '4px',
                borderRadius: '6px',
                border: 'none',
                background: selectedId === p.id ? '#1e293b' : 'transparent',
                color: selectedId === p.id ? '#f1f5f9' : '#334155',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              <div>{p.title}</div>
              <div
                style={{
                  fontSize: '11px',
                  color: selectedId === p.id ? '#94a3b8' : '#94a3b8',
                  marginTop: '2px',
                }}
              >
                {p.difficulty}
              </div>
            </button>
          ))}
        </nav>
      </aside>

      <main>
        {selectedId === '__overview__' ? (
          <Overview />
        ) : pattern ? (
          <PatternDetail pattern={pattern} />
        ) : (
          <div style={{ color: '#64748b' }}>Select a pattern from the sidebar.</div>
        )}
      </main>
    </div>
  );
}