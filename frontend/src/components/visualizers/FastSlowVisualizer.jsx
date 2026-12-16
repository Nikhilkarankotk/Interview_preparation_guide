import React from 'react';

export default function FastSlowVisualizer({ state, type }) {
  if (!state || !state.nodes) return null;
  const { nodes, slow, fast, finder, action, found, cycleStart, phase,
    reversedFrom, mergeLinks, implicitNext, jumpTargets } = state;

  const phaseColors = { detect: '#3b82f6', locate: '#f59e0b',
    reverse: '#8b5cf6', merge: '#10b981', compare: '#06b6d4' };

  return (
    <div className="two-ptr-visualizer" style={{ padding: '30px 10px 20px' }}>
      {phase && (
        <div style={{ textAlign: 'center', marginBottom: '15px' }}>
          <span style={{ padding: '6px 16px', borderRadius: '20px',
            background: phaseColors[phase] || '#6b7280', color: 'white',
            fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '0.5px',
            textTransform: 'uppercase' }}>Phase: {phase}</span>
        </div>
      )}
      <div className="array-container"
        style={{ flexWrap: 'nowrap', overflowX: 'auto', paddingBottom: '20px' }}>
        {nodes.map((node, idx) => {
          const isSlow = idx === slow, isFast = idx === fast;
          const isFinder = finder !== undefined && idx === finder;
          const isCycleStart = cycleStart !== undefined && idx === cycleStart;
          const isReversed = reversedFrom !== undefined && idx >= reversedFrom;
          const isMerged = mergeLinks && mergeLinks.some(([a,b]) => a===idx||b===idx);
          let cc = 'array-cell';
          if (isSlow && isFast) cc += ' cell-match';
          else if (isSlow) cc += ' cell-slow';
          else if (isFast) cc += ' cell-fast';
          else if (isFinder) cc += ' cell-finder';
          else if (isCycleStart) cc += ' cell-cycle-start';
          const cs = { borderRadius: '8px', width: '45px', position: 'relative' };
          if (isFinder) cs.boxShadow = '0 0 0 2px #f59e0b';
          if (isCycleStart && !isSlow && !isFast && !isFinder) cs.boxShadow = '0 0 0 2px #8b5cf6';
          if (isReversed) cs.borderBottom = '3px dashed #a78bfa';
          if (isMerged) cs.background = 'rgba(16,185,129,0.15)';
          return (
            <div key={idx} className="array-cell-wrap" style={{ flexShrink: 0 }}>
              <div className={cc} style={cs}>
                {isReversed && <span style={{fontSize:'0.7rem',color:'#8b5cf6'}}>←</span>}
                {node.val}
              </div>
              {implicitNext && implicitNext[idx] !== undefined && (
                <div style={{fontSize:'0.7rem',textAlign:'center',color:'#6b7280',
                  marginTop:'4px',fontFamily:'monospace'}}>→ {implicitNext[idx]}</div>
              )}
              {jumpTargets && jumpTargets[idx] !== undefined && (
                <div style={{fontSize:'0.7rem',textAlign:'center',color:'#06b6d4',
                  marginTop:'4px',fontFamily:'monospace'}}>↷ {jumpTargets[idx]}</div>
              )}
              <div className="pointer-stack">
                {isSlow && <div className="pointer-label ptr-slow">
                  <span className="pointer-arrow">▲</span>
                  <span className="pointer-text">S</span></div>}
                {isFast && <div className="pointer-label ptr-fast">
                  <span className="pointer-arrow">▲</span>
                  <span className="pointer-text">F</span></div>}
                {isFinder && <div className="pointer-label ptr-finder" style={{color:'#f59e0b'}}>
                  <span className="pointer-arrow">▲</span>
                  <span className="pointer-text">Fd</span></div>}
              </div>
              <div className="array-index">Node {idx}</div>
            </div>
          );
        })}
      </div>
      {mergeLinks && mergeLinks.length > 0 && (
        <div style={{textAlign:'center',marginTop:'10px',fontSize:'0.85rem',
          color:'#10b981',fontWeight:'bold'}}>
          🔗 Merged: {mergeLinks.map(([a,b])=>`${a}→${b}`).join(', ')}</div>
      )}
      {cycleStart !== undefined && (
        <div style={{textAlign:'center',marginTop:'10px',fontSize:'0.85rem',
          color:'var(--accent-purple, #8b5cf6)',fontWeight:'bold'}}>
          ⤷ Tail loops back to Node {cycleStart} (Cycle exists)</div>
      )}
      <div className="state-panel" style={{ marginTop: '20px' }}>
        <div className="state-item"><span>Slow Index</span>
          <strong>{slow !== undefined ? slow : '—'}</strong></div>
        <div className="state-item"><span>Fast Index</span>
          <strong>{fast !== undefined ? fast : '—'}</strong></div>
        {finder !== undefined && (
          <div className="state-item"><span>Finder Index</span>
            <strong>{finder}</strong></div>
        )}
        {found && <div className="state-item state-found">
          <span>🎯</span><strong>DONE</strong></div>}
      </div>
      {action && (
        <div className={`action-pill ${found ? 'action-found' : ''}`}
          style={{ display:'block', textAlign:'center', margin:'15px auto 0' }}>
          {action}</div>
      )}
    </div>
  );
}