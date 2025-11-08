import { useState } from 'react';

/**
 * Custom hook for managing calculation history
 * @returns {Object} History state and functions
 */
export const useHistory = () => {
  const [history, setHistory] = useState([]);

  const addToHistory = (expression, result) => {
    const newEntry = {
      id: Date.now(),
      expression,
      result,
      timestamp: new Date().toLocaleTimeString(),
    };
    setHistory((prev) => [newEntry, ...prev]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const getHistoryEntry = (id) => {
    return history.find((entry) => entry.id === id);
  };

  return {
    history,
    addToHistory,
    clearHistory,
    getHistoryEntry,
  };
};

