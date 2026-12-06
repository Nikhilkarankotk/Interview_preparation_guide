import { useState, useEffect, useCallback } from 'react';

const KEY = 'dsa-progress-v1';

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(progress));
  }, [progress]);

  const markComplete = useCallback((subId) => {
    setProgress(prev => ({ ...prev, [subId]: 'complete' }));
  }, []);

  const markInProgress = useCallback((subId) => {
    setProgress(prev => (prev[subId] === 'complete' ? prev : { ...prev, [subId]: 'in-progress' }));
  }, []);

  // NEW FUNCTION: Toggles between 'complete' and 'not-started'
  const toggleComplete = useCallback((subId) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      if (newProgress[subId] === 'complete') {
        delete newProgress[subId]; // Removes it, reverting to 'not-started'
      } else {
        newProgress[subId] = 'complete';
      }
      return newProgress;
    });
  }, []);

  const getStatus = useCallback((subId) => progress[subId] || 'not-started', [progress]);

  // Return the new function here
  return { progress, markComplete, markInProgress, toggleComplete, getStatus };
}