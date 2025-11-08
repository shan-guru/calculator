import React from 'react';
import '../styles/Button.css';

/**
 * Reusable button component for calculator buttons
 * @param {Object} props - Component props
 * @param {string} props.label - Button label
 * @param {Function} props.onClick - Click handler function
 * @param {string} props.className - Additional CSS classes
 */
const Button = ({ label, onClick, className = '' }) => {
  return (
    <button
      className={`calc-button ${className}`}
      onClick={onClick}
      aria-label={label}
    >
      {label}
    </button>
  );
};

export default Button;

