import React from 'react';

export default function PrefixSumVisualizer({ state }) {
  if (!state) return null;

  const {
    array, prefix, diff, result, left, right, currentSum, sum, map, k, count,
    action, found, matrix, prefixMatrix, queryRect,
    prefixXor, xorQueries, xorResults,
    res, suffix, pivotIndex, total,
    remainder, modMap, modK,
    zeroOneMap,
    ans, dq, head,
    freq, first, xr,
  } = state;

  // ============ Pattern detection (unique fields per subpattern) ============
  const is2D          = matrix !== undefined;
  const isDiff        = diff !== undefined;
  const isProduct     = res !== undefined;
  const isPivot       = total !== undefined;
  const isXorQueries  = prefixXor !== undefined;
  const isShortestK   = dq !== undefined;
  const isCountXorK   = freq !== undefined;
  const isLongestK    = first !== undefined;

  // ============ Combined helpers ============
  const primaryArray = array !== undefined ? array : diff;

  const mapEntries = (() => {
    if (modMap)      return { entries: Object.entries(modMap),      label: 'Remainder → Freq' };
    if (freq)        return { entries: Object.entries(freq),        label: 'Prefix XOR → Freq' };
    if (map)         return { entries: Object.entries(map),         label: 'Prefix Sum → Freq' };
    if (first)       return { entries: Object.entries(first),       label: 'Prefix Sum → First Index' };
    if (zeroOneMap)  return { entries: Object.entries(zeroOneMap),  label: 'Prefix Sum → First Index' };
    return null;
  })();

  const kLabel = isShortestK
    ? 'Min Sum K'
    : isCountXorK
      ? 'Target XOR K'
      : 'Target Sum K';

  const currSum = currentSum !== undefined ? currentSum : sum;

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px' }}>

      {/* ============ 1D ARRAY (original / diff) ============ */}
      {!is2D && primaryArray && (
        <>
          <div style={{ textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>
            {isDiff ? 'Difference Array' : 'Original Array'}
          </div>
          <div className="array-container">
            {primaryArray.map((val, idx) => {
              let cls = 'array-cell';
              if (left !== undefined && right !== undefined && idx >= left && idx <= right)
                cls += ' cell-window';
              if (idx === pivotIndex) cls += ' cell-target';
              return (
                <div key={idx} className="array-cell-wrap">
                  <div className={cls}>{val}</div>
                  <div className="array-index">{idx}</div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* ============ 2D MATRIX ============ */}
      {is2D && (
        <>
          <div style={{ textAlign: 'center', fontWeight: 'bold', marginBottom: '6px' }}>Matrix</div>
          <div style={{ display: 'inline-block', margin: '0 auto' }}>
            {matrix.map((row, r) => (
              <div key={r} style={{ display: 'flex', justifyContent: 'center' }}>
                {row.map((val, c) => {
                  const inRect = queryRect &&
                    r >= queryRect[0] && r <= queryRect[2] &&
                    c >= queryRect[1] && c <= queryRect[3];
                  return (
                    <div key={c} className={`array-cell ${inRect ? 'cell-window' : ''}`}
                      style={{ width: '42px', height: '42px', margin: '2px' }}>
                      {val}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {prefixMatrix && (
            <>
              <div style={{ textAlign: 'center', fontWeight: 'bold', margin: '14px 0 6px', color: 'var(--accent-blue)' }}>
                2D Prefix Matrix (P[i+1][j+1])
              </div>
              <div style={{ display: 'inline-block' }}>
                {prefixMatrix.map((row, r) => (
                  <div key={r} style={{ display: 'flex', justifyContent: 'center' }}>
                    {row.map((val, c) => (
                      <div key={c} className="array-cell"
                        style={{ width: '42px', height: '42px', margin: '2px', fontSize: '0.8rem' }}>
                        {val}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* ============ PREFIX SUM ARRAY (basic + shortest subarray K) ============ */}
      {prefix && prefix.length > 0 && (
        <>
          <div style={{ textAlign: 'center', margin: '15px 0 5px', fontWeight: 'bold', color: 'var(--accent-blue)' }}>
            Prefix Sum Array
          </div>
          <div className="array-container" style={{ marginBottom: '20px' }}>
            {prefix.map((val, idx) => (
              <div key={idx} className="array-cell-wrap">
                <div className={`array-cell ${idx === right ? 'cell-target' : ''}`}>{val}</div>
                <div className="array-index">{idx}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ============ PREFIX XOR ARRAY ============ */}
      {isXorQueries && (
        <>
          <div style={{ textAlign: 'center', margin: '15px 0 5px', fontWeight: 'bold', color: '#8b5cf6' }}>
            Prefix XOR Array
          </div>
          <div className="array-container">
            {prefixXor.map((val, idx) => (
              <div key={idx} className="array-cell-wrap">
                <div className="array-cell">{val}</div>
                <div className="array-index">{idx}</div>
              </div>
            ))}
          </div>
          {xorResults && (
            <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '0.85rem', color: '#8b5cf6' }}>
              XOR query results: [{xorResults.join(', ')}]
            </div>
          )}
        </>
      )}

      {/* ============ PRODUCT RESULT ARRAY ============ */}
      {isProduct && (
        <>
          <div style={{ textAlign: 'center', margin: '15px 0 5px', fontWeight: 'bold', color: '#06b6d4' }}>
            Result Array (Prefix × Suffix)
          </div>
          <div className="array-container">
            {res.map((v, i) => (
              <div key={i} className="array-cell-wrap">
                <div className={`array-cell ${i === state.i ? 'cell-target' : 'cell-window'}`}>{v}</div>
                <div className="array-index">{i}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ============ MONOTONIC DEQUE (shortest subarray >= K) ============ */}
      {isShortestK && (
        <>
          <div style={{ textAlign: 'center', margin: '15px 0 5px', fontWeight: 'bold', color: '#f59e0b' }}>
            Monotonic Deque (indices)
          </div>
          <div className="array-container">
            {dq.map((idx, pos) => (
              <div key={pos} className="array-cell-wrap">
                <div
                  className={`array-cell ${pos === head ? 'cell-target' : 'cell-window'}`}
                  style={{ opacity: pos < head ? 0.3 : 1 }}
                >{idx}</div>
                <div className="array-index">{pos === head ? 'head' : pos}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ============ DIFF RECONSTRUCTED ARRAY ============ */}
      {isDiff && Array.isArray(result) && (
        <>
          <div style={{ textAlign: 'center', margin: '15px 0 5px', fontWeight: 'bold', color: 'var(--accent-green)' }}>
            Final Reconstructed Array
          </div>
          <div className="array-container" style={{ marginBottom: '20px' }}>
            {result.map((val, idx) => (
              <div key={idx} className="array-cell-wrap">
                <div className="array-cell cell-window">{val}</div>
                <div className="array-index">{idx}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ============ STATE PANEL ============ */}
      <div className="state-panel">
        {k !== undefined && (
          <div className="state-item"><span>{kLabel}</span><strong>{k}</strong></div>
        )}
        {modK !== undefined && (
          <div className="state-item"><span>Modulo K</span><strong>{modK}</strong></div>
        )}
        {currSum !== undefined && (
          <div className="state-item"><span>Current Sum</span><strong>{currSum}</strong></div>
        )}
        {xr !== undefined && (
          <div className="state-item"><span>Current XOR</span><strong>{xr}</strong></div>
        )}
        {remainder !== undefined && (
          <div className="state-item"><span>Remainder</span><strong>{remainder}</strong></div>
        )}
        {total !== undefined && (
          <div className="state-item"><span>Total Sum</span><strong>{total}</strong></div>
        )}
        {left !== undefined && right === undefined && (
          <div className="state-item"><span>Left Sum</span><strong>{left}</strong></div>
        )}
        {suffix !== undefined && typeof suffix === 'number' && (
          <div className="state-item"><span>Suffix Product</span><strong>{suffix}</strong></div>
        )}
        {pivotIndex !== undefined && (
          <div className="state-item state-found"><span>Pivot Index</span><strong>{pivotIndex}</strong></div>
        )}
        {ans !== undefined && (
          <div className="state-item state-found">
            <span>Best Length</span>
            <strong>{ans === Infinity ? '∞' : ans}</strong>
          </div>
        )}
        {is2D && result !== undefined && (
          <div className="state-item state-found"><span>Query Result</span><strong>{result}</strong></div>
        )}
        {count !== undefined && (
          <div className="state-item state-found">
            <span>{isCountXorK ? 'XOR Subarrays' : 'Subarrays Found'}</span>
            <strong>{count}</strong>
          </div>
        )}
        {found && (
          <div className="state-item state-found"><span>🎯</span><strong>DONE</strong></div>
        )}
      </div>

      {/* ============ HASH MAP VISUALIZATION ============ */}
      {mapEntries && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--accent-purple)', width: '100%', textAlign: 'center' }}>
            {mapEntries.label}
          </div>
          {mapEntries.entries.map(([key, val]) => (
            <div key={key} className="state-item" style={{ padding: '5px 15px' }}>
              <span>{key}</span>
              <strong>{val}</strong>
            </div>
          ))}
        </div>
      )}

      {/* ============ ACTION ============ */}
      {action && (
        <div className={`action-pill ${found ? 'action-found' : ''}`}
          style={{ display: 'block', textAlign: 'center', margin: '15px auto 0' }}>
          {action}
        </div>
      )}
    </div>
  );
}