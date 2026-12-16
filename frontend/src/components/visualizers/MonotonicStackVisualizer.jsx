import React from 'react';

export default function MonotonicStackVisualizer({ state }) {
  if (!state) return null;

  const array = state.array ?? state.prices ?? state.list ?? null;
  if (!array) return null;

  const rawIdx = state.currentIdx;
  const displayIdx =
    rawIdx !== undefined && array.length > 0
      ? ((rawIdx % array.length) + array.length) % array.length
      : undefined;

  const stack = state.stack ?? state.deque ?? [];
  const dequeMode = Array.isArray(state.deque);
  const head = typeof state.head === 'number' ? state.head : 0;

  const result = state.result;
  const resultLabel = state.resultLabel ?? 'Result Array';

  const scalar =
    state.water !== undefined
      ? { label: 'Total Water', value: state.water }
      : state.total !== undefined
      ? { label: 'Total', value: state.total }
      : state.maxArea !== undefined
      ? { label: 'Max Area', value: state.maxArea }
      : null;

  const action = state.action;
  const found = state.found;
  const isExpired = (i) => dequeMode && i < head;

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="array-container" style={{ marginBottom: '30px' }}>
        {array.map((val, idx) => {
          let cellClass = 'array-cell';
          if (idx === displayIdx) cellClass += ' cell-target';
          if (stack && stack.includes(idx)) cellClass += ' cell-left';

          return (
            <div key={idx} className="array-cell-wrap">
              <div className={cellClass}>{val}</div>
              {idx === displayIdx && (
                <div className="pointer-stack">
                  <div className="pointer-label" style={{ color: 'var(--accent-blue)' }}>
                    <span className="pointer-arrow" style={{ color: 'var(--accent-blue)' }}>▲</span>
                    <span className="pointer-text" style={{ color: 'var(--accent-blue)' }}>
                      Curr{rawIdx !== undefined && rawIdx !== displayIdx ? ` (${rawIdx})` : ''}
                    </span>
                  </div>
                </div>
              )}
              <div className="array-index">{idx}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '40px', marginBottom: '20px', alignItems: 'flex-start', width: '100%', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>
            {dequeMode ? 'Monotonic Deque' : 'Monotonic Stack'}
          </div>
          <div style={{
            display: 'flex', flexDirection: 'column-reverse',
            borderBottom: '3px solid #805AD5', borderLeft: '3px solid #805AD5', borderRight: '3px solid #805AD5',
            borderRadius: '0 0 8px 8px', padding: '5px', minHeight: '50px', minWidth: '60px', gap: '4px', background: '#FAF5FF'
          }}>
            {!stack || stack.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: '#A0AEC0', padding: '10px' }}>Empty</div>
            ) : (
              stack.map((idx, i) => {
                const expired = isExpired(i);
                const val = array[idx];
                return (
                  <div key={i} style={{
                    padding: '6px 12px',
                    background: expired ? '#EDF2F7' : 'white',
                    border: expired ? '2px dashed #CBD5E0' : '2px solid #D6BCFA',
                    borderRadius: '4px', fontWeight: 'bold', textAlign: 'center',
                    fontFamily: 'var(--font-code)', color: expired ? '#A0AEC0' : '#553C9A',
                    textDecoration: expired ? 'line-through' : 'none',
                    position: 'relative'
                  }}>
                    {val !== undefined ? val : '?'} <span style={{ fontSize: '0.7rem', color: '#A0EC0' }}>({idx})</span>
                    {dequeMode && i === head && head > 0 && !expired && (
                      <span style={{
                        position: 'absolute', right: '100%', top: '50%',
                        transform: 'translateY(-50%)', marginRight: '6px',
                        fontSize: '0.7rem', color: 'var(--accent-blue)', whiteSpace: 'nowrap'
                      }}>Head →</span>
                    )}
                  </div>
                );
              })
            )}
          </div>
          {!dequeMode && <div style={{ fontSize: '0.75rem', color: '#718096', marginTop: '5px' }}>↑ Top</div>}
        </div>

        {result && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontWeight: 'bold', marginBottom: '10px', color: 'var(--accent-green)' }}>{resultLabel}</div>
            <div style={{ display: 'flex', gap: '5px' }}>
              {result.map((val, idx) => (
                <div key={idx} style={{
                  width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: '#F0FFF4', border: '2px solid #9AE6B4', borderRadius: '4px',
                  fontWeight: 'bold', fontFamily: 'var(--font-code)', color: '#22543D', fontSize: '0.8rem'
                }}>
                  {val === undefined ? '?' : val === null ? '-' : val}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {scalar && (
        <div className="state-panel">
          <div className="state-item state-found">
            <span>{scalar.label}</span>
            <strong>{scalar.value}</strong>
          </div>
        </div>
      )}

      {action && (
        <div className={`action-pill ${found ? 'action-found' : ''}`} style={{ display: 'block', textAlign: 'center', margin: '10px auto 0' }}>
          {action}
        </div>
      )}
    </div>
  );
}