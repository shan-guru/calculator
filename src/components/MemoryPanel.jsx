import React from 'react';
import '../styles/MemoryPanel.css';

/**
 * MemoryPanel component that shows current memory status and controls
 * @param {Object} props - Component props
 * @param {number} props.memory - Current memory value
 * @param {Function} props.onMemoryStore - Function to store current value in memory
 * @param {Function} props.onMemoryRecall - Function to recall memory value
 * @param {Function} props.onMemoryAdd - Function to add to memory
 * @param {Function} props.onMemorySubtract - Function to subtract from memory
 * @param {Function} props.onMemoryClear - Function to clear memory
 */
const MemoryPanel = ({
  memory,
  onMemoryStore,
  onMemoryRecall,
  onMemoryAdd,
  onMemorySubtract,
  onMemoryClear,
}) => {
  return (
    <div className="memory-panel">
      <div className="memory-status">
        <span className="memory-label">Memory:</span>
        <span className="memory-value">{memory !== 0 ? memory : 'Empty'}</span>
      </div>
      <div className="memory-buttons">
        <button
          className="memory-btn"
          onClick={onMemoryStore}
          aria-label="Memory Store"
          title="Store current value in memory (Ctrl+M)"
        >
          MS
        </button>
        <button
          className="memory-btn"
          onClick={onMemoryRecall}
          aria-label="Memory Recall"
          title="Recall memory value (Ctrl+R)"
        >
          MR
        </button>
        <button
          className="memory-btn"
          onClick={onMemoryAdd}
          aria-label="Memory Add"
          title="Add to memory (Ctrl+A)"
        >
          M+
        </button>
        <button
          className="memory-btn"
          onClick={onMemorySubtract}
          aria-label="Memory Subtract"
          title="Subtract from memory (Ctrl+S)"
        >
          M-
        </button>
        <button
          className="memory-btn"
          onClick={onMemoryClear}
          aria-label="Memory Clear"
          title="Clear memory (Ctrl+C)"
          disabled={memory === 0}
        >
          MC
        </button>
      </div>
    </div>
  );
};

export default MemoryPanel;

