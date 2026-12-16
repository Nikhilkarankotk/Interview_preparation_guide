import React from 'react';

function normalizeValue(value) {
  if (value === Infinity || value === Number.POSITIVE_INFINITY) return '∞';
  if (value === null || value === undefined) return '·';
  return value;
}

function renderArray(arr, label, customLabels = null, highlightIdx = null) {
  if (!Array.isArray(arr) || !arr.length) return null;

  const displayValue = (val) => {
    if (customLabels && typeof val === 'number' && customLabels[val] !== undefined) {
      return customLabels[val];
    }
    return normalizeValue(val);
  };

  const displayLabel = (idx) => {
    if (customLabels && customLabels[idx] !== undefined) {
      return customLabels[idx];
    }
    return idx;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{label}</div>
      <div style={{ display: 'flex', gap: '4px' }}>
        {arr.map((val, idx) => (
          <div key={idx} style={{
            width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: idx === highlightIdx ? '#4299E1' : 'white',
            color: idx === highlightIdx ? 'white' : '#2D3748',
            border: '2px solid #CBD5E0', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.85rem',
            transition: 'all 0.3s',
          }}>
            {displayValue(val)}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
        {arr.map((_, idx) => (
          <div key={idx} style={{ width: '36px', textAlign: 'center', fontSize: '0.7rem', color: '#A0AEC0' }}>
            {displayLabel(idx)}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderEdges(edges, currentEdge) {
  if (!Array.isArray(edges) || !edges.length) return null;

  const isCurrent = (e) => {
    if (!currentEdge) return false;
    return e[0] === currentEdge[0] && e[1] === currentEdge[1];
  };

  const edgeLabel = (e) => {
    if (e.length === 3) return `${e[0]} - ${e[1]}  (w: ${e[2]})`;
    return `${e[0]} - ${e[1]}`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px', width: '100%' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Edges</div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {edges.map((e, i) => {
          const current = isCurrent(e);
          return (
            <div key={i} style={{
              padding: '8px 16px',
              background: current ? '#EBF8FF' : 'white',
              border: current ? '2px solid #4299E1' : '1px solid #CBD5E0',
              borderRadius: '4px',
              fontFamily: 'var(--font-code)',
              fontSize: '0.9rem',
              fontWeight: 'bold',
              color: current ? '#2B6CB0' : '#2D3748',
            }}>
              {edgeLabel(e)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function renderEquations(equations) {
  if (!Array.isArray(equations) || !equations.length) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px', width: '100%' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Equations</div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {equations.map((eq, i) => (
          <div key={i} style={{
            padding: '6px 14px',
            background: eq.includes('==') ? '#EBF8FF' : '#FFF5F5',
            border: eq.includes('==') ? '1px solid #90CDF4' : '1px solid #FEB2B2',
            borderRadius: '4px',
            fontFamily: 'var(--font-code)',
            fontWeight: 'bold',
            fontSize: '0.85rem',
            color: eq.includes('==') ? '#2B6CB0' : '#C53030',
          }}>
            {eq}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderStatePanel({ components, totalWeight, edgesUsed, redundantEdges, found }) {
  const items = [];

  if (components !== undefined) items.push({ label: 'Components', value: components });
  if (totalWeight !== undefined) items.push({ label: 'Total Weight', value: totalWeight });
  if (edgesUsed !== undefined) items.push({ label: 'Edges Used', value: edgesUsed });
  if (redundantEdges !== undefined) items.push({ label: 'Redundant Edges', value: redundantEdges });

  if (!items.length && !found) return null;

  return (
    <div className="state-panel" style={{ marginBottom: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
      {items.map((item, i) => (
        <div key={i} className="state-item" style={{
          padding: '6px 14px', border: '1px solid #CBD5E0', borderRadius: '6px',
          display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.85rem',
        }}>
          <span style={{ color: '#718096' }}>{item.label}</span>
          <strong style={{ color: '#2D3748' }}>{item.value}</strong>
        </div>
      ))}
      {found && (
        <div className="state-item state-found" style={{
          padding: '6px 14px', border: '1px solid #68D391', borderRadius: '6px',
          background: '#F0FFF4', display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 'bold', color: '#276749',
        }}>
          <span>🎯</span><strong>DONE</strong>
        </div>
      )}
    </div>
  );
}

export default function UnionFindVisualizer({ state }) {
  if (!state) return null;

  const {
    parent,
    rank,
    nodes,
    edges,
    currentEdge,
    components,
    equations,
    totalWeight,
    edgesUsed,
    redundantEdges,
    action,
    found,
  } = state;

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {parent && renderArray(parent, 'Parent Array', nodes)}

      {rank && renderArray(rank, 'Rank Array')}

      {equations && renderEquations(equations)}

      {edges && renderEdges(edges, currentEdge)}

      {renderStatePanel({ components, totalWeight, edgesUsed, redundantEdges, found })}

      {action && (
        <div
          className={`action-pill ${found ? 'action-found' : ''}`}
          style={{
            display: 'block', textAlign: 'center', margin: '0 auto',
            padding: '8px 16px', borderRadius: '6px',
            background: found ? '#F0FFF4' : '#EBF8FF',
            border: `2px solid ${found ? '#9AE6B4' : '#BEE3F8'}`,
            fontWeight: 'bold', fontSize: '0.85rem',
            color: found ? '#276749' : '#2B6CB0',
          }}
        >
          {action}
        </div>
      )}
    </div>
  );
}