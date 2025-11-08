import React from 'react';
import '../styles/History.css';

/**
 * History component that displays and manages calculation history
 * @param {Object} props - Component props
 * @param {Array} props.history - Array of history entries
 * @param {Function} props.onClearHistory - Function to clear history
 * @param {Function} props.onSelectHistory - Function to select a history entry
 */
const History = ({ history, onClearHistory, onSelectHistory }) => {
  return (
    <div className="history-panel">
      <div className="history-header">
        <h3>History</h3>
        {history.length > 0 && (
          <button
            className="clear-history-btn"
            onClick={onClearHistory}
            aria-label="Clear history"
          >
            Clear
          </button>
        )}
      </div>
      <div className="history-list">
        {history.length === 0 ? (
          <div className="history-empty">No calculations yet</div>
        ) : (
          history.map((entry) => (
            <div
              key={entry.id}
              className="history-entry"
              onClick={() => onSelectHistory(entry.result)}
              title="Click to use this result"
            >
              <div className="history-expression">{entry.expression}</div>
              <div className="history-result">= {entry.result}</div>
              <div className="history-time">{entry.timestamp}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;

