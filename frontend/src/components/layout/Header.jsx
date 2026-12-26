import React from 'react';

export default function Header({ onHome }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <button type="button" className="header-home" onClick={onHome}>
          <span>🏠</span>
          <span>DSA Masterclass</span>
        </button>

        <span className="header-badge">Interview Prep</span>
      </div>
    </header>
  );
}