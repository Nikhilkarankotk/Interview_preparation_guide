import React from 'react';

const TIERS = [
  ['Arrays & Hashing'],
  ['Two Pointers', 'Stack'],
  ['Binary Search', 'Sliding Window', 'Linked List'],
  ['Trees'],
  ['Tries', 'Backtracking'],
  ['Heap / Priority Queue', 'Graphs', '1-D Dynamic Programming'],
  ['Intervals', 'Greedy', 'Advanced Graphs', '2-D Dynamic Programming', 'Bit Manipulation'],
  ['Math & Geometry'],
];

function Connector({ count = 1 }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '24px',
        height: '28px',
        alignItems: 'stretch',
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: '2px',
            backgroundColor: '#94A3B8',
          }}
        />
      ))}
    </div>
  );
}

export default function RoadMapPage() {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '24px 12px',
        backgroundColor: 'transparent',
        colorScheme: 'light',
      }}
    >
      {TIERS.map((tier, tierIdx) => (
        <React.Fragment key={tierIdx}>
          {/* Tier row of nodes */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '24px',
              width: '100%',
            }}
          >
            {tier.map((label) => (
              <div
                key={label}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1.5px solid #818CF8',
                  backgroundColor: '#C7D2FE',
                  color: '#1E1B4B',
                  fontFamily: 'Poppins, Inter, sans-serif',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  userSelect: 'none',
                }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Connector lines to next tier */}
          {tierIdx < TIERS.length - 1 && (
            <Connector count={Math.min(tier.length, 3)} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}