import React from 'react';

export default function Sidebar({
  isOpen,
  onToggle,
  activeSection, // 'dsa' | 'neetcode' | 'roadmap'
  onSelectSection,
  dsaProgress = 0,
}) {
  return (
    <>
      <button
        type="button"
        className="sidebar-toggle-btn"
        onClick={onToggle}
        aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        title={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        ☰
      </button>

      <aside
        className={`app-sidebar ${isOpen ? 'open' : 'collapsed'}`}
        aria-label="Sections"
      >
        <div className="sidebar-inner">
          <div className="sidebar-brand">
            <span className="sidebar-brand-title">DSA Masterclass</span>
            <span className="sidebar-brand-sub">Step-by-step patterns</span>
          </div>

          <nav className="sidebar-nav" aria-label="Sections">
            <button
              type="button"
              className={`sidebar-item ${activeSection === 'dsa' ? 'active' : ''}`}
              onClick={() => onSelectSection('dsa')}
            >
              <span className="sidebar-item-label">DSA</span>
              <span className="sidebar-item-badge">{dsaProgress}%</span>
            </button>

            <button
              type="button"
              className={`sidebar-item ${activeSection === 'neetcode' ? 'active' : ''}`}
              onClick={() => onSelectSection('neetcode')}
            >
              <span className="sidebar-item-label">NeetCode 250</span>
            </button>

            <div className="sidebar-divider" />

            <button
              type="button"
              className={`sidebar-item ${activeSection === 'roadmap' ? 'active' : ''}`}
              onClick={() => onSelectSection('roadmap')}
            >
              <span className="sidebar-item-label">RoadMap</span>
            </button>

            <a
              className="sidebar-item"
              href="/Progress.xlsx"
              download="Progress.xlsx"
            >
              <span className="sidebar-item-label">Progress.xlsx</span>
              <span className="sidebar-item-download">↓</span>
            </a>

            <a
              className="sidebar-item"
              href="/Progress.docx"
              download="Progress.docx"
            >
              <span className="sidebar-item-label">Progress.docx</span>
              <span className="sidebar-item-download">↓</span>
            </a>
          </nav>
        </div>
      </aside>
    </>
  );
}