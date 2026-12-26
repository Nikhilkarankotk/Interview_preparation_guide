import React, { useState } from 'react';
import { neetcodeCategories } from '../data/neetcode';

// Map diagram node labels to NeetCode category IDs
const NODE_TO_CATEGORY = {
  'Arrays & Hashing': 'arrays-and-hashing',
  'Two Pointers': 'two-pointers',
  'Stack': 'stack',
  'Binary Search': 'binary-search',
  'Sliding Window': 'sliding-window',
  'Linked List': 'linked-list',
  'Trees': 'trees',
  'Tries': 'tries',
  'Backtracking': 'backtracking',
  'Heap / Priority Queue': 'heap-priority-queue',
  'Graphs': 'graphs',
  '1-D Dynamic Programming': '1d-dp',
  'Intervals': 'intervals',
  'Greedy': 'greedy',
  'Advanced Graphs': 'advanced-graphs',
  '2-D Dynamic Programming': '2d-dp',
  'Bit Manipulation': 'bit-manipulation',
  'Math & Geometry': 'math-geometry',
};

// Diagram layout coordinates matching the reference image
const NODES = [
  { id: 'Arrays & Hashing', x: 500, y: 55, w: 140, h: 36 },

  { id: 'Two Pointers', x: 410, y: 145, w: 130, h: 36 },
  { id: 'Stack', x: 585, y: 145, w: 96, h: 36 },

  { id: 'Binary Search', x: 285, y: 245, w: 132, h: 36 },
  { id: 'Sliding Window', x: 455, y: 245, w: 138, h: 36 },
  { id: 'Linked List', x: 620, y: 245, w: 118, h: 36 },

  { id: 'Trees', x: 455, y: 345, w: 96, h: 36 },

  { id: 'Tries', x: 325, y: 445, w: 86, h: 36 },
  { id: 'Backtracking', x: 575, y: 445, w: 124, h: 36 },

  { id: 'Heap / Priority Queue', x: 425, y: 545, w: 168, h: 42 },
  { id: 'Graphs', x: 565, y: 545, w: 96, h: 36 },
  { id: '1-D Dynamic Programming', x: 720, y: 545, w: 186, h: 42 },

  // Bottom row — re-spaced so every gap is a uniform 30px
  { id: 'Intervals', x: 133, y: 650, w: 104, h: 36 },
  { id: 'Greedy', x: 263, y: 650, w: 96, h: 36 },
  { id: 'Advanced Graphs', x: 413, y: 650, w: 144, h: 36 },
  { id: '2-D Dynamic Programming', x: 615, y: 650, w: 200, h: 42 },
  { id: 'Bit Manipulation', x: 819, y: 650, w: 148, h: 36 },

  // Recentred under its two parents (2-D DP @615, Bit Manipulation @819)
  { id: 'Math & Geometry', x: 715, y: 755, w: 160, h: 36 },
];

// Curved bezier edges between parent -> child
const EDGES = [
  ['Arrays & Hashing', 'Two Pointers'],
  ['Arrays & Hashing', 'Stack'],

  ['Two Pointers', 'Binary Search'],
  ['Two Pointers', 'Sliding Window'],
  ['Two Pointers', 'Linked List'],
  ['Stack', 'Linked List'],

  ['Binary Search', 'Trees'],
  ['Sliding Window', 'Trees'],
  ['Linked List', 'Trees'],

  ['Trees', 'Tries'],
  ['Trees', 'Heap / Priority Queue'],
  ['Trees', 'Backtracking'],

  ['Backtracking', 'Graphs'],
  ['Backtracking', '1-D Dynamic Programming'],

  ['Heap / Priority Queue', 'Intervals'],
  ['Heap / Priority Queue', 'Greedy'],
  ['Heap / Priority Queue', 'Advanced Graphs'],

  ['Graphs', '2-D Dynamic Programming'],
  ['Graphs', 'Advanced Graphs'],

  ['1-D Dynamic Programming', '2-D Dynamic Programming'],
  ['1-D Dynamic Programming', 'Bit Manipulation'],

  ['2-D Dynamic Programming', 'Math & Geometry'],
  ['Bit Manipulation', 'Math & Geometry'],
];

function getNode(id) {
  return NODES.find((n) => n.id === id);
}

function buildPath(fromId, toId) {
  const from = getNode(fromId);
  const to = getNode(toId);
  if (!from || !to) return '';

  const x1 = from.x;
  const y1 = from.y + from.h / 2;
  const x2 = to.x;
  const y2 = to.y - to.h / 2;

  const midY = y1 + (y2 - y1) * 0.55;
  return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
}

export default function RoadMapPage({ progress = {} }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  const activeNode = hoveredNode || selectedNode;

  const getCategoryProgress = (label) => {
    const catId = NODE_TO_CATEGORY[label];
    const category = neetcodeCategories.find((c) => c.id === catId);
    if (!category) return { done: 0, total: 0 };

    let done = 0;
    category.problems.forEach((p) => {
      const val =
        progress?.[p.id] ??
        progress?.[`nc:${p.id}`] ??
        progress?.[`neetcode:${p.id}`];
      if (val === 'complete' || val === 'completed' || val === true) done += 1;
    });

    return { done, total: category.problems.length };
  };

  const isEdgeHighlighted = (from, to) => {
    if (!activeNode) return false;
    return from === activeNode || to === activeNode;
  };

  const selectedInfo = selectedNode
    ? (() => {
        const catId = NODE_TO_CATEGORY[selectedNode];
        const category = neetcodeCategories.find((c) => c.id === catId);
        const prog = getCategoryProgress(selectedNode);
        return { category, prog };
      })()
    : null;

  return (
    <div className="dashboard roadmap-page">
      <div className="hero">
        <h1 className="hero-title">DSA RoadMap</h1>
        <p className="hero-subtitle">
          Follow the dependency flow from Arrays & Hashing down to Math & Geometry.
        </p>
      </div>

      <div className="roadmap-canvas-wrap">
        <div className="roadmap-dot-bg">
          <svg
            className="roadmap-svg"
            viewBox="0 0 960 840"
            role="img"
            aria-label="DSA Roadmap dependency graph"
          >
            {/* Curved edges */}
            <g className="roadmap-edges">
              {EDGES.map(([from, to], idx) => {
                const highlighted = isEdgeHighlighted(from, to);
                return (
                  <path
                    key={`${from}-${to}-${idx}`}
                    d={buildPath(from, to)}
                    className={`roadmap-edge ${highlighted ? 'active' : ''}`}
                  />
                );
              })}
            </g>

            {/* Nodes */}
            <g className="roadmap-nodes">
              {NODES.map((node) => {
                const isSelected = selectedNode === node.id;
                const isHovered = hoveredNode === node.id;
                const { done, total } = getCategoryProgress(node.id);
                const pct = total ? Math.round((done / total) * 100) : 0;

                return (
                  <g
                    key={node.id}
                    className={`roadmap-node ${isSelected ? 'selected' : ''} ${
                      isHovered ? 'hovered' : ''
                    }`}
                    onClick={() =>
                      setSelectedNode((prev) =>
                        prev === node.id ? null : node.id
                      )
                    }
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={node.x - node.w / 2}
                      y={node.y - node.h / 2}
                      width={node.w}
                      height={node.h}
                      rx="8"
                      ry="8"
                      className="roadmap-node-rect"
                    />

                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="roadmap-node-text"
                    >
                      {node.id}
                    </text>

                    {/* Small progress badge if any progress exists */}
                    {done > 0 && (
                      <g>
                        <rect
                          x={node.x + node.w / 2 - 38}
                          y={node.y - node.h / 2 - 8}
                          width="40"
                          height="15"
                          rx="7"
                          className="roadmap-node-badge"
                        />
                        <text
                          x={node.x + node.w / 2 - 18}
                          y={node.y - node.h / 2 + 3}
                          textAnchor="middle"
                          className="roadmap-node-badge-text"
                        >
                          {pct}%
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      {/* Selected node details drawer */}
      {selectedInfo?.category && (
        <div className="content-card roadmap-detail-card">
          <div className="roadmap-detail-header">
            <h2>{selectedInfo.category.title}</h2>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setSelectedNode(null)}
            >
              Close
            </button>
          </div>
          <p>{selectedInfo.category.description}</p>
          <div className="pattern-stats" style={{ marginTop: '10px' }}>
            <span className="stat">
              {selectedInfo.prog.done}/{selectedInfo.prog.total} problems done
            </span>
            <span className="stat difficulty">
              {selectedInfo.category.subtitle}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}