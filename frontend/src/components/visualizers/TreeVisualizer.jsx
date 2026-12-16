import React from 'react';

export default function TreeVisualizer({ state }) {
  if (!state || !Array.isArray(state.tree)) return null;

  const { tree, currentIdx, visited = [], targets = [], bounds, result, best, leftHeight, rightHeight, action, found } = state;
  const levels = [];

  tree.forEach((value, index) => {
    const level = Math.floor(Math.log2(index + 1));
    if (!levels[level]) levels[level] = [];
    levels[level].push({ value, index });
  });

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', overflowX: 'auto' }}>
      <div style={{ width: '100%', maxWidth: '720px', minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {levels.map((nodes, level) => (
          <div key={level} style={{ display: 'flex', justifyContent: 'space-evenly', gap: '8px', minHeight: '48px' }}>
            {nodes.map(({ value, index }) => {
              const isCurrent = index === currentIdx;
              const isVisited = visited.includes(index);
              const isTarget = value !== null && targets.includes(value);
              return (
                <div key={index} style={{ width: '44px', height: '44px', flex: '0 0 44px' }}>
                  {value !== null && (
                    <div style={{
                      width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      borderRadius: '50%', border: isTarget ? '3px solid #D97706' : '2px solid #94A3B8',
                      background: isCurrent ? '#2563EB' : isVisited ? '#DCFCE7' : 'white',
                      color: isCurrent ? 'white' : '#1F2937', fontWeight: '700',
                    }}>{value}</div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="state-panel" style={{ marginTop: '16px' }}>
        {bounds && <div className="state-item"><span>Allowed Range</span><strong>{bounds}</strong></div>}
        {leftHeight !== undefined && <div className="state-item"><span>Left Height</span><strong>{leftHeight}</strong></div>}
        {rightHeight !== undefined && <div className="state-item"><span>Right Height</span><strong>{rightHeight}</strong></div>}
        {best !== undefined && <div className="state-item"><span>Best Diameter</span><strong>{best}</strong></div>}
        {result !== undefined && <div className="state-item"><span>Result</span><strong>{result}</strong></div>}
        {found && <div className="state-item state-found"><span>Done</span><strong>FOUND</strong></div>}
      </div>

      {action && (
        <div className={`action-pill ${found ? 'action-found' : ''}`} style={{ display: 'block', textAlign: 'center', margin: '15px auto 0' }}>
          {action}
        </div>
      )}
    </div>
  );
}
