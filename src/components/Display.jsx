import React from 'react';
import '../styles/Display.css';

/**
 * Display component that shows the current input and result
 * @param {Object} props - Component props
 * @param {string} props.value - Value to display
 */
const Display = ({ value }) => {
  return (
    <div className="calculator-display" aria-live="polite" aria-label="Calculator display">
      <div className="display-value">{value}</div>
    </div>
  );
};

export default Display;

