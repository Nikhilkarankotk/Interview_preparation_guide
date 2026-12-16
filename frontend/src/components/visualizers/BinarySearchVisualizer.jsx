import React from 'react';

// ============================================================
// MAIN DISPATCHER
// ============================================================
export default function BinarySearchVisualizer({ state, type }) {
  if (!state) return null;

  // Two-array sub-pattern needs its own renderer
  if (type === 'median-two-sorted' || (state.nums1 && state.nums2)) {
    return <MedianTwoArraysVisualizer state={state} />;
  }

  return <SingleArrayVisualizer state={state} type={type} />;
}

// ============================================================
// SINGLE-ARRAY VISUALIZER — 6 sub-patterns share this shape
// ============================================================
function SingleArrayVisualizer({ state, type }) {
  const {
    array, left, right, mid, target, action, found, ans, currentHours, hours,
  } = state;

  if (!Array.isArray(array)) return null;

  const virtualRight = right === array.length; // past-the-end sentinel (lower/upper bound)
  const isRotated = type === 'search-rotated';

  // Derive sorted half for rotated search (visualization-only derivation)
  let sortedRange = null;
  if (isRotated && left !== undefined && right !== undefined && mid !== undefined && mid !== null) {
    if (array[left] <= array[mid]) {
      sortedRange = { from: left, to: mid, label: 'left half sorted' };
    } else {
      sortedRange = { from: mid, to: right, label: 'right half sorted' };
    }
  }

  // Contextual goal label for sub-patterns without a numeric target
  const goalLabel =
    type === 'find-min-rotated' ? 'Find the minimum element' :
    type === 'find-peak-element' ? 'Find a peak (local maximum)' :
    null;

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px' }}>

      {/* Contextual goal label */}
      {goalLabel && (
        <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 'bold', marginBottom: '10px' }}>
          🎯 {goalLabel}
        </div>
      )}

      {/* Sorted-half indicator for rotated search */}
      {sortedRange && (
        <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--accent-green, #22c55e)', fontWeight: 'bold', marginBottom: '8px' }}>
          ✅ {sortedRange.label}: indices {sortedRange.from}..{sortedRange.to}
        </div>
      )}

      {/* Array cells */}
      <div className="array-container">
        {array.map((val, idx) => {
          const inSearchSpace =
            left !== undefined && right !== undefined &&
            idx >= left && idx <= (virtualRight ? right : right);

          const isSortedHalf =
            sortedRange && idx >= sortedRange.from && idx <= sortedRange.to;

          let cellClass = 'array-cell';
          if (!inSearchSpace) cellClass += ' cell-discarded';
          if (isSortedHalf) cellClass += ' cell-sorted-half';
          if (idx === mid) cellClass += ' cell-target';
          if (idx === ans) cellClass += ' cell-ans-candidate';
          if (idx === left) cellClass += ' cell-left';
          if (idx === right && !virtualRight) cellClass += ' cell-right';

          return (
            <div key={idx} className="array-cell-wrap">
              <div className={cellClass}>{val}</div>

              <div className="pointer-stack">
                {idx === left && (
                  <div className="pointer-label ptr-left">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">L</span>
                  </div>
                )}
                {idx === mid && (
                  <div className="pointer-label ptr-mid">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">M</span>
                  </div>
                )}
                {idx === right && !virtualRight && (
                  <div className="pointer-label ptr-right">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">R</span>
                  </div>
                )}
                {idx === ans && (
                  <div className="pointer-label ptr-ans">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">A</span>
                  </div>
                )}
              </div>
              <div className="array-index">{idx}</div>
            </div>
          );
        })}

        {/* Virtual R slot when right === array.length */}
        {virtualRight && (
          <div className="array-cell-wrap" style={{ opacity: 0.6 }}>
            <div className="array-cell cell-virtual" style={{ borderStyle: 'dashed' }}>
              ∅
            </div>
            <div className="pointer-stack">
              <div className="pointer-label ptr-right">
                <span className="pointer-arrow">▲</span>
                <span className="pointer-text">R</span>
              </div>
            </div>
            <div className="array-index">{right} (virtual)</div>
          </div>
        )}
      </div>

      {/* State panel */}
      <div className="state-panel">
        {target !== undefined && target !== null && (
          <div className="state-item">
            <span>Target</span>
            <strong>{target}</strong>
          </div>
        )}
        {ans !== undefined && (
          <div className="state-item">
            <span>Recorded Ans</span>
            <strong>{ans}</strong>
          </div>
        )}
        {currentHours !== undefined && hours !== undefined && (
          <div className={`state-item ${currentHours <= hours ? 'state-found' : ''}`}>
            <span>Time Taken</span>
            <strong>{currentHours} / {hours}</strong>
          </div>
        )}
        {found && (
          <div className="state-item state-found">
            <span>🎯</span>
            <strong>FOUND</strong>
          </div>
        )}
      </div>

      {action && (
        <div
          className={`action-pill ${found ? 'action-found' : ''}`}
          style={{ display: 'block', textAlign: 'center', margin: '15px auto 0' }}
        >
          {action}
        </div>
      )}
    </div>
  );
}

// ============================================================
// MEDIAN VISUALIZER — two parallel arrays + partition markers
// ============================================================
function MedianTwoArraysVisualizer({ state }) {
  const {
    nums1, nums2, left, right, partition1, partition2, action, found,
  } = state;

  if (!Array.isArray(nums1) || !Array.isArray(nums2)) return null;

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px' }}>

      <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 'bold', marginBottom: '10px' }}>
        🎯 Binary search the partition point in the smaller array
      </div>

      {/* nums1 with L / R / P1 markers */}
      <PartitionRow
        label="nums1 (smaller array)"
        values={nums1}
        left={left}
        right={right}
        partition={partition1}
        markerLabel="p1"
      />

      <div style={{ height: '16px' }} />

      {/* nums2 with P2 marker only (partition is derived, not searched) */}
      <PartitionRow
        label="nums2"
        values={nums2}
        partition={partition2}
        markerLabel="p2"
      />

      {found && (
        <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '0.85rem', color: 'var(--accent-purple)', fontWeight: 'bold' }}>
          ⤷ Partition valid — left half ≤ right half. Median computed from boundary values.
        </div>
      )}

      {action && (
        <div
          className={`action-pill ${found ? 'action-found' : ''}`}
          style={{ display: 'block', textAlign: 'center', margin: '15px auto 0' }}
        >
          {action}
        </div>
      )}
    </div>
  );
}

function PartitionRow({ label, values, left, right, partition, markerLabel }) {
  return (
    <div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: 'bold' }}>
        {label}
      </div>
      <div className="array-container">
        {values.map((val, idx) => {
          const inSearchSpace =
            left !== undefined && right !== undefined &&
            idx >= left && idx <= right;
          const isLeftOfPartition = partition !== undefined && idx < partition;
          const isPartitionBoundary =
            partition !== undefined &&
            (idx === partition || idx === partition - 1);

          let cellClass = 'array-cell';
          if (left !== undefined && !inSearchSpace) cellClass += ' cell-discarded';
          if (isPartitionBoundary) cellClass += ' cell-target';
          if (isLeftOfPartition) cellClass += ' cell-left-half';
          if (idx === left) cellClass += ' cell-left';
          if (idx === right && right !== undefined) cellClass += ' cell-right';

          return (
            <div key={idx} className="array-cell-wrap">
              <div className={cellClass}>{val}</div>
              <div className="pointer-stack">
                {idx === left && (
                  <div className="pointer-label ptr-left">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">L</span>
                  </div>
                )}
                {idx === partition && (
                  <div className="pointer-label ptr-mid">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">{markerLabel}</span>
                  </div>
                )}
                {idx === right && right !== undefined && (
                  <div className="pointer-label ptr-right">
                    <span className="pointer-arrow">▲</span>
                    <span className="pointer-text">R</span>
                  </div>
                )}
              </div>
              <div className="array-index">{idx}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}