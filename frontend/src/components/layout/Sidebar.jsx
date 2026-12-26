import React, { useEffect, useState } from 'react';

const WORD_URI =
  'ms-word:ofe|u|file:///C:/Users/karan/workspace/DSA_Preparation_Progress/DailyReference.docx';
const EXCEL_URI =
  'ms-excel:ofe|u|file:///C:/Users/karan/workspace/DSA_Preparation_Progress/DailyProgress.xlsx';

const MIN_WIDTH = 170;
const MAX_WIDTH = 440;
const DEFAULT_WIDTH = 220;

export default function Sidebar({
  isOpen,
  onToggle,
  activeSection, // 'dsa' | 'neetcode' | 'roadmap'
  onSelectSection,
  dsaProgress = 0,
}) {
  const [isResizing, setIsResizing] = useState(false);

  const [sidebarWidth, setSidebarWidth] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_WIDTH;
    const saved = Number(window.localStorage.getItem('dsa_sidebar_width'));
    return saved >= MIN_WIDTH && saved <= MAX_WIDTH ? saved : DEFAULT_WIDTH;
  });

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--sidebar-width',
      `${sidebarWidth}px`
    );
    window.localStorage.setItem('dsa_sidebar_width', String(sidebarWidth));
  }, [sidebarWidth]);

  const startDrag = (e) => {
    if (!isOpen) return;
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startWidth = sidebarWidth;

    setIsResizing(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMove = (moveEvent) => {
      const delta = moveEvent.clientX - startX;
      const nextWidth = Math.min(
        MAX_WIDTH,
        Math.max(MIN_WIDTH, startWidth + delta)
      );
      setSidebarWidth(nextWidth);
      document.documentElement.style.setProperty(
        '--sidebar-width',
        `${nextWidth}px`
      );
    };

    const onUp = () => {
      setIsResizing(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  return (
    <>
      <button
        type="button"
        className={`sidebar-toggle-btn ${isOpen ? '' : 'collapsed'}`}
        onClick={onToggle}
        aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        title={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        style={{
          left: isOpen
            ? `calc(var(--sidebar-width, ${sidebarWidth}px) - 46px)`
            : '12px',
          transition: isResizing ? 'none' : undefined,
        }}
      >
        ☰
      </button>

      <aside
        className={`app-sidebar ${isOpen ? 'open' : 'collapsed'} ${
          isResizing ? 'resizing' : ''
        }`}
        aria-label="Sections"
        style={
          isOpen
            ? {
                width: `${sidebarWidth}px`,
                minWidth: `${sidebarWidth}px`,
                maxWidth: `${sidebarWidth}px`,
              }
            : undefined
        }
      >
        <div className="sidebar-inner">
          <div className="sidebar-brand">
            <span className="sidebar-brand-title">DSA Masterclass</span>
            <span className="sidebar-brand-sub">Step-by-step patterns</span>
          </div>

          <nav className="sidebar-nav" aria-label="Sections">
            {/* RoadMap moved above DSA in the top section */}
            <button
              type="button"
              className={`sidebar-item ${
                activeSection === 'roadmap' ? 'active' : ''
              }`}
              onClick={() => onSelectSection('roadmap')}
            >
              <span className="sidebar-item-label">RoadMap</span>
            </button>

            <button
              type="button"
              className={`sidebar-item ${
                activeSection === 'dsa' ? 'active' : ''
              }`}
              onClick={() => onSelectSection('dsa')}
            >
              <span className="sidebar-item-label">DSA</span>
              <span className="sidebar-item-badge">{dsaProgress}%</span>
            </button>

            <button
              type="button"
              className={`sidebar-item ${
                activeSection === 'neetcode' ? 'active' : ''
              }`}
              onClick={() => onSelectSection('neetcode')}
            >
              <span className="sidebar-item-label">NeetCode 250</span>
            </button>

            <div className="sidebar-divider" />

            <a
              className="sidebar-item"
              href={EXCEL_URI}
              title="Open DailyProgress.xlsx in Excel"
            >
              <span className="sidebar-item-label">📊 Daily Progress</span>
              <span className="sidebar-item-download">↗</span>
            </a>

            <a
              className="sidebar-item"
              href={WORD_URI}
              title="Open DailyReference.docx in Word"
            >
              <span className="sidebar-item-label">📄 Reference Docx</span>
              <span className="sidebar-item-download">↗</span>
            </a>
          </nav>
        </div>
      </aside>

      {isOpen && (
        <div
          className="sidebar-resizer"
          onPointerDown={startDrag}
          onDoubleClick={() => setSidebarWidth(DEFAULT_WIDTH)}
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize sidebar"
          title="Drag to resize sidebar (double-click to reset)"
        />
      )}
    </>
  );
}