import React from 'react';

function normalizeArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((value) => {
    if (value === Infinity || value === Number.POSITIVE_INFINITY) return '∞';
    if (value === null || value === undefined) return '·';
    return value;
  });
}

function renderArray(arr, label, highlightIndex = null, accent = '#4299E1') {
  const values = normalizeArray(arr);

  if (!values.length) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '20px',
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{label}</div>

      <div style={{ display: 'flex', gap: '4px' }}>
        {values.map((value, index) => (
          <div
            key={index}
            style={{
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: index === highlightIndex ? accent : 'white',
              color: index === highlightIndex ? 'white' : '#2D3748',
              border: '2px solid #CBD5E0',
              borderRadius: '4px',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              transition: 'all 0.3s',
            }}
          >
            {value}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
        {values.map((_, index) => (
          <div
            key={index}
            style={{
              width: '36px',
              textAlign: 'center',
              fontSize: '0.7rem',
              color: '#A0AEC0',
            }}
          >
            {index}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderQueue(queue) {
  if (!Array.isArray(queue) || !queue.length) return null;

  const first = queue[0];

  const isPairQueue =
    Array.isArray(first) && first.length === 2 && typeof first[0] === 'number';

  if (isPairQueue) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
          Priority Queue / Frontier
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {queue.map((entry, index) => (
            <div
              key={index}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                border: '2px solid #CBD5E0',
                background: index === 0 ? '#EBF8FF' : 'white',
                fontWeight: 'bold',
                fontSize: '0.85rem',
              }}
            >
              {entry[0]} · {entry[1]}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '20px',
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Queue / Frontier</div>

      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {queue.map((item, index) => (
          <div
            key={index}
            style={{
              minWidth: '36px',
              height: '36px',
              padding: '0 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: index === 0 ? '#4299E1' : 'white',
              color: index === 0 ? 'white' : '#2D3748',
              border: '2px solid #CBD5E0',
              borderRadius: '4px',
              fontWeight: 'bold',
              fontSize: '0.85rem',
            }}
          >
            {String(item)}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderColors(colors) {
  if (!Array.isArray(colors) || !colors.length) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '20px',
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Node Colors</div>

      <div style={{ display: 'flex', gap: '10px' }}>
        {colors.map((color, index) => (
          <div
            key={index}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              border: '2px solid #CBD5E0',
              background:
                color === 0 ? '#EBF8FF' : color === 1 ? '#F0FFF4' : '#EDF2F7',
              color:
                color === 0 ? '#2B6CB0' : color === 1 ? '#276749' : '#718096',
            }}
          >
            {color}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GraphVisualizer({ state }) {
  if (!state) return null;

  const {
    distances,
    queue,
    current,
    matrix,
    edges,
    parent,
    visited,
    colors,
    action,
    found,
  } = state;

  return (
    <div
      className="graph-visualizer"
      style={{
        padding: '20px 10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {distances && renderArray(distances, 'Distance Array', current)}

      {queue && renderQueue(queue)}

      {colors && renderColors(colors)}

      {parent && renderArray(parent, 'Parent Array')}

      {visited && renderArray(visited, 'Visited', null, '#48BB78')}

      {matrix && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '20px',
          }}
        >
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Distance Matrix</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {matrix.map((row, rowIndex) => (
              <div key={rowIndex} style={{ display: 'flex', gap: '4px' }}>
                {row.map((value, colIndex) => (
                  <div
                    key={colIndex}
                    style={{
                      width: '44px',
                      height: '36px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid #CBD5E0',
                      borderRadius: '4px',
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      background: 'white',
                    }}
                  >
                    {value === Infinity ? '∞' : value}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {action && (
        <div
          style={{
            marginTop: '12px',
            padding: '8px 14px',
            borderRadius: '6px',
            background: found ? '#F0FFF4' : '#EBF8FF',
            border: `2px solid ${found ? '#9AE6B4' : '#BEE3F8'}`,
            fontWeight: 'bold',
            fontSize: '0.85rem',
            color: found ? '#276749' : '#2B6CB0',
          }}
        >
          {action}
        </div>
      )}
    </div>
  );
}