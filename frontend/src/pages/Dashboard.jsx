import React from 'react';
import { patterns } from '../data/Patterns';
import { LEVELS } from '../data/curriculum';
import { CheckCircle, Lock, ArrowRight } from 'lucide-react';

export default function Dashboard({ navigateTo, progress }) {
  
  // Helper to calculate total progress for a specific level
  const calculateLevelProgress = (levelPatternIds) => {
    let totalSubPatterns = 0;
    let completedSubPatterns = 0;

    levelPatternIds.forEach(pId => {
      const patternData = patterns.find(p => p.id === pId);
      if (patternData && patternData.subPatterns) {
        totalSubPatterns += patternData.subPatterns.length;
        // FIX: Handle whether subPatterns is an array of strings OR objects
        completedSubPatterns += patternData.subPatterns.filter(sp => {
          const subId = typeof sp === 'string' ? sp : sp.id;
          return progress[`${pId}:${subId}`] === 'complete' || progress[subId] === 'complete';
        }).length;
      }
    });

    return totalSubPatterns === 0 ? 0 : Math.round((completedSubPatterns / totalSubPatterns) * 100);
  };

  return (
    <div className="dashboard">
      <header className="hero">
        <h1 className="hero-title">DSA Masterclass</h1>
        <p className="hero-subtitle">Step through every algorithm. Watch every pointer. Understand every WHY.</p>
      </header>

      {LEVELS.map(level => {
        const levelPatterns = level.patternIds.map(id => patterns.find(p => p.id === id)).filter(Boolean);
        const levelPct = calculateLevelProgress(level.patternIds);

        if (levelPatterns.length === 0) return null;

        return (
          <div key={level.id} className="level-section" style={{ marginBottom: '4rem' }}>
            <div className="level-header" style={{ borderBottom: '2px solid #e5e7eb', paddingBottom: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', margin: 0 }}>
                    Level {level.number}: {level.title}
                  </h2>
                  <p style={{ color: '#6b7280', marginTop: '0.5rem', marginBottom: 0 }}>
                    {level.objective}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="stat difficulty" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>
                    {level.difficulty}
                  </span>
                  <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>
                    {levelPct}% Completed
                  </div>
                </div>
              </div>
            </div>

            <div className={`pattern-grid ${level.id === 'level-1' ? 'pattern-grid-level-1' : ''}`}>
              {levelPatterns.map(p => {
                // FIX: Handle both strings and objects here too
                const subCompleted = p.subPatterns?.filter(sp => {
                  const subId = typeof sp === 'string' ? sp : sp.id;
                  return progress[`${p.id}:${subId}`] === 'complete' || progress[subId] === 'complete';
                }).length || 0;
                
                const subTotal = p.subPatterns?.length || p.subPatternCount || 1;
                const pct = Math.round((subCompleted / subTotal) * 100);

                return (
                  <div key={p.id} className={`pattern-card ${p.available ? '' : 'pattern-card-locked'}`}>
                    <div className="pattern-card-header">
                      <h3>{p.name}</h3>
                      {!p.available && <Lock size={16} className="lock-icon" />}
                      {p.available && pct === 100 && <CheckCircle size={16} className="check-icon" />}
                    </div>
                    <p className="pattern-desc">{p.description}</p>
                    <div className="pattern-stats">
                      <span className="stat">{p.subPatternCount} sub-patterns</span>
                      <span className="stat">{p.problemCount} problems</span>
                      <span className="stat difficulty">{p.difficulty}</span>
                    </div>
                    <div className="progress-bar-mini">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <button
                      className={`btn-primary ${!p.available ? 'btn-disabled' : ''}`}
                      onClick={() => p.available && navigateTo(p.id)}
                      disabled={!p.available}
                    >
                      {p.available ? 'Start Learning' : 'Coming Soon'}
                      {p.available && <ArrowRight size={14} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}