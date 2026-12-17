import React from 'react';

function renderArray(arr, label, highlightIdx = null) {
  if (!Array.isArray(arr) || !arr.length) return null;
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
          }}>
            {String(val)}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
        {arr.map((_, idx) => (
          <div key={idx} style={{ width: '36px', textAlign: 'center', fontSize: '0.7rem', color: '#A0AEC0' }}>{idx}</div>
        ))}
      </div>
    </div>
  );
}

function renderBoard(board, label) {
  if (!Array.isArray(board) || !board.length) return null;
  const rows = board.length;
  const cols = typeof board[0] === 'string' ? board[0].length : board[0].length;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{label}</div>
      <div style={{
        display: 'grid', gridTemplateColumns: `repeat(${cols}, 36px)`, gap: '2px',
        border: '2px solid #CBD5E0', padding: '4px', borderRadius: '6px',
      }}>
        {board.flatMap((row, r) =>
          (typeof row === 'string' ? row.split('') : row).map((cell, c) => (
            <div key={`${r}-${c}`} style={{
              width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: cell === 'Q' ? '#F0FFF4' : cell === '#' ? '#FFF5F5' : 'white',
              border: '1px solid #E2E8F0', fontWeight: 'bold', fontSize: '0.9rem',
              color: cell === '.' ? '#A0AEC0' : '#2D3748',
            }}>
              {cell}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function renderPath(path, used, label = 'Current Path') {
  if (path === undefined || path === null) return null;
  const isString = typeof path === 'string';
  const items = isString ? path.split('') : path;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginBottom: '20px' }}>
      <div style={{ fontWeight: 'bold', color: '#2B6CB0', marginBottom: '10px' }}>{label}</div>
      <div style={{
        display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center',
        minHeight: '40px', padding: '10px', background: '#EBF8FF',
        border: '2px dashed #90CDF4', borderRadius: '8px', minWidth: '200px',
      }}>
        {items.length === 0 ? (
          <div style={{ fontSize: '0.85rem', color: '#A0AEC0', fontStyle: 'italic' }}>Empty</div>
        ) : (
          items.map((val, idx) => (
            <div key={idx} style={{
              padding: '6px 12px', background: 'white', border: '2px solid #4299E1',
              borderRadius: '4px', fontWeight: 'bold', fontFamily: 'var(--font-code)',
              color: '#2B6CB0', fontSize: '0.9rem',
            }}>
              {val}
            </div>
          ))
        )}
      </div>
      {Array.isArray(used) && (
        <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
          {used.map((flag, idx) => (
            <div key={idx} style={{
              width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: '50%', fontSize: '0.65rem', fontWeight: 'bold',
              background: flag ? '#F0FFF4' : '#EDF2F7',
              border: `2px solid ${flag ? '#68D391' : '#CBD5E0'}`,
              color: flag ? '#276749' : '#A0AEC0',
            }}>
              {flag ? '✓' : idx}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function renderResult(result, label = 'Valid Results Found') {
  if (!Array.isArray(result) || !result.length) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginBottom: '20px' }}>
        <div style={{ fontWeight: 'bold', color: '#276749', marginBottom: '10px' }}>{label}</div>
        <div style={{ fontSize: '0.85rem', color: '#A0AEC0', fontStyle: 'italic' }}>None yet</div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginBottom: '20px' }}>
      <div style={{ fontWeight: 'bold', color: '#276749', marginBottom: '10px' }}>{label}</div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {result.map((res, idx) => {
          const text = Array.isArray(res) ? `[${res.join(', ')}]` : String(res);
          return (
            <div key={idx} style={{
              padding: '5px 10px', background: '#F0FFF4', border: '1px solid #9AE6B4',
              borderRadius: '4px', fontFamily: 'var(--font-code)', color: '#22543D', fontSize: '0.8rem',
            }}>
              {text}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function renderCounters(counters) {
  if (!counters) return null;
  return (
    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', fontWeight: 'bold' }}>
      {counters.open !== undefined && (
        <div>Open: <span style={{ color: '#2B6CB0' }}>{counters.open}</span></div>
      )}
      {counters.close !== undefined && (
        <div>Close: <span style={{ color: '#C53030' }}>{counters.close}</span></div>
      )}
    </div>
  );
}

export default function BacktrackingVisualizer({ state }) {
  if (!state) return null;

  const {
    array, board, path, result, used, target, remain,
    open, close, action, found,
  } = state;

  const counters = {};
  if (open !== undefined) counters.open = open;
  if (close !== undefined) counters.close = close;

  return (
    <div className="two-ptr-visualizer" style={{
      padding: '20px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>

      {array && renderArray(array, 'Input Array')}

      {board && renderBoard(board, 'Board')}

      {renderPath(path, used, 'Current Path')}

      {(target !== undefined || remain !== undefined) && (
        <div style={{ marginBottom: '16px', fontSize: '1.05rem', fontWeight: 'bold', color: '#B794F4' }}>
          Remaining: {remain !== undefined ? remain : target}
        </div>
      )}

      {Object.keys(counters).length > 0 && renderCounters(counters)}

      {renderResult(result, 'Valid Results Found')}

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