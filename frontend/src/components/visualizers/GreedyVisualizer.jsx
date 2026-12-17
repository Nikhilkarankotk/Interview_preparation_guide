import React from 'react';

function renderArray(arr, label, highlightIdx = null, accent = '#4299E1') {
  if (!Array.isArray(arr)) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{label}</div>
      <div style={{ display: 'flex', gap: '4px' }}>
        {arr.map((val, idx) => (
          <div key={idx} style={{
            width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: idx === highlightIdx ? accent : 'white',
            color: idx === highlightIdx ? 'white' : '#2D3748',
            border: '2px solid #CBD5E0', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.85rem',
          }}>
            {val}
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

function renderIntervals(intervals, merged, currentIdx) {
  if (!Array.isArray(intervals)) return null;
  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>Intervals</div>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '15px' }}>
        {intervals.map((inv, idx) => (
          <div key={idx} style={{
            padding: '8px 16px',
            background: idx === currentIdx ? '#EBF8FF' : 'white',
            border: idx === currentIdx ? '2px solid #4299E1' : '1px solid #CBD5E0',
            borderRadius: '8px', fontWeight: 'bold', fontFamily: 'var(--font-code)',
          }}>
            [{inv[0]}, {inv[1]}]
          </div>
        ))}
      </div>
      {merged && (
        <>
          <div style={{ fontWeight: 'bold', color: '#276749', marginTop: '10px' }}>Merged</div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {merged.map((inv, idx) => (
              <div key={idx} style={{
                padding: '8px 16px', background: '#F0FFF4', border: '2px solid #9AE6B4',
                borderRadius: '8px', fontWeight: 'bold', fontFamily: 'var(--font-code)', color: '#22543D',
              }}>
                [{inv[0]}, {inv[1]}]
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function renderGasStation(gas, cost, start, tank, total) {
  if (!Array.isArray(gas) || !Array.isArray(cost)) return null;
  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>Gas Station</div>
      <table style={{ borderCollapse: 'collapse', marginBottom: '15px' }}>
        <thead>
          <tr>
            <th style={{ padding: '5px 10px', borderBottom: '2px solid #CBD5E0' }}>Idx</th>
            {gas.map((_, i) => <th key={i} style={{ padding: '5px 10px', borderBottom: '2px solid #CBD5E0' }}>{i}</th>)}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ padding: '5px 10px', fontWeight: 'bold', borderRight: '2px solid #CBD5E0' }}>Gas</td>
            {gas.map((v, i) => <td key={i} style={{ padding: '5px 10px', textAlign: 'center' }}>{v}</td>)}
          </tr>
          <tr>
            <td style={{ padding: '5px 10px', fontWeight: 'bold', borderRight: '2px solid #CBD5E0' }}>Cost</td>
            {cost.map((v, i) => <td key={i} style={{ padding: '5px 10px', textAlign: 'center' }}>{v}</td>)}
          </tr>
        </tbody>
      </table>
      <div style={{ display: 'flex', gap: '20px', fontWeight: 'bold' }}>
        <div>Start: <span style={{ color: '#2B6CB0' }}>{start}</span></div>
        <div>Tank: <span style={{ color: tank < 0 ? '#C53030' : '#276749' }}>{tank}</span></div>
        <div>Total: <span style={{ color: total < 0 ? '#C53030' : '#276749' }}>{total}</span></div>
      </div>
    </div>
  );
}

function renderActivities(activities, lastEnd, selected, currentIdx) {
  if (!Array.isArray(activities)) return null;
  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>Activities (sorted by end)</div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {activities.map((act, idx) => {
          const isSelected = selected?.some(s => s[0] === act[0] && s[1] === act[1]);
          return (
            <div key={idx} style={{
              padding: '6px 12px',
              background: isSelected ? '#F0FFF4' : idx === currentIdx ? '#EBF8FF' : 'white',
              border: isSelected ? '2px solid #9AE6B4' : idx === currentIdx ? '2px solid #4299E1' : '1px solid #CBD5E0',
              borderRadius: '6px', fontWeight: 'bold', fontFamily: 'var(--font-code)',
              color: isSelected ? '#22543D' : '#2D3748',
            }}>
              [{act[0]}, {act[1]}]
            </div>
          );
        })}
      </div>
      {lastEnd !== undefined && (
        <div style={{ marginTop: '8px', fontWeight: 'bold', color: '#2B6CB0' }}>lastEnd: {lastEnd}</div>
      )}
    </div>
  );
}

function renderJobs(jobs, slots, profit) {
  if (!Array.isArray(jobs) || !Array.isArray(slots)) return null;
  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>Jobs (sorted by profit)</div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '12px' }}>
        {jobs.map((job, idx) => (
          <div key={idx} style={{
            padding: '6px 12px', background: 'white', border: '1px solid #CBD5E0',
            borderRadius: '6px', fontWeight: 'bold', fontFamily: 'var(--font-code)',
          }}>
            {job[0]}: d={job[1]}, p={job[2]}
          </div>
        ))}
      </div>
      <div style={{ fontWeight: 'bold', marginBottom: '6px' }}>Slots</div>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        {slots.map((s, idx) => (
          <div key={idx} style={{
            width: '50px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: s === '_' ? '#EDF2F7' : '#F0FFF4',
            border: '2px solid #CBD5E0', borderRadius: '6px', fontWeight: 'bold',
          }}>
            {s === '_' ? '·' : s}
          </div>
        ))}
      </div>
      {profit !== undefined && (
        <div style={{ marginTop: '8px', fontWeight: 'bold', color: '#276749' }}>Profit: {profit}</div>
      )}
    </div>
  );
}

function renderPartitionLabels(parts) {
  if (!Array.isArray(parts) || !parts.length) return null;
  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Partition Sizes</div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {parts.map((size, idx) => (
          <div key={idx} style={{
            padding: '8px 16px', background: '#EBF8FF', border: '2px solid #90CDF4',
            borderRadius: '8px', fontWeight: 'bold', fontFamily: 'var(--font-code)',
          }}>
            {size}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderHandGroups(hand, groups, k) {
  if (!Array.isArray(hand)) return null;
  return (
    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Hand (k={k})</div>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
        {hand.map((card, idx) => (
          <div key={idx} style={{
            width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'white', border: '2px solid #CBD5E0', borderRadius: '6px', fontWeight: 'bold',
          }}>
            {card}
          </div>
        ))}
      </div>
      {groups && groups.length > 0 && (
        <>
          <div style={{ fontWeight: 'bold', marginBottom: '6px' }}>Groups</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {groups.map((group, idx) => (
              <div key={idx} style={{
                padding: '6px 12px', background: '#F0FFF4', border: '2px solid #9AE6B4',
                borderRadius: '6px', fontWeight: 'bold', fontFamily: 'var(--font-code)', color: '#22543D',
              }}>
                [{group.join(', ')}]
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function GreedyVisualizer({ state }) {
  if (!state) return null;

  const {
    array, currentIdx, maxReach,
    intervals, merged,
    gas, cost, start, tank, total,
    activities, lastEnd, selected,
    jobs, slots, profit,
    parts, hand, groups, k,
    action, found,
  } = state;

  return (
    <div className="two-ptr-visualizer" style={{ padding: '20px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {array && renderArray(array, 'Array', currentIdx)}

      {intervals && renderIntervals(intervals, merged, currentIdx)}

      {gas && cost && renderGasStation(gas, cost, start, tank, total)}

      {activities && renderActivities(activities, lastEnd, selected, currentIdx)}

      {jobs && slots && renderJobs(jobs, slots, profit)}

      {parts && renderPartitionLabels(parts)}

      {hand && renderHandGroups(hand, groups, k)}

      <div className="state-panel" style={{ marginBottom: '20px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {maxReach !== undefined && (
          <div className="state-item" style={{ padding: '6px 14px', border: '1px solid #CBD5E0', borderRadius: '6px', display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.85rem' }}>
            <span style={{ color: '#718096' }}>Max Reach</span>
            <strong style={{ color: '#2D3748' }}>{maxReach}</strong>
          </div>
        )}
        {found && (
          <div className="state-item state-found" style={{ padding: '6px 14px', border: '1px solid #68D391', borderRadius: '6px', background: '#F0FFF4', display: 'flex', gap: '8px', alignItems: 'center', fontWeight: 'bold', color: '#276749' }}>
            <span>🎯</span><strong>DONE</strong>
          </div>
        )}
      </div>

      {action && (
        <div className={`action-pill ${found ? 'action-found' : ''}`} style={{
          display: 'block', textAlign: 'center', margin: '0 auto',
          padding: '8px 16px', borderRadius: '6px',
          background: found ? '#F0FFF4' : '#EBF8FF',
          border: `2px solid ${found ? '#9AE6B4' : '#BEE3F8'}`,
          fontWeight: 'bold', fontSize: '0.85rem',
          color: found ? '#276749' : '#2B6CB0',
        }}>
          {action}
        </div>
      )}
    </div>
  );
}