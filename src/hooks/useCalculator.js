import { useState, useEffect } from 'react';
import { calculate, formatNumber } from '../utils/calculator';

/**
 * Custom hook for managing calculator state and operations
 * @param {Function} addToHistory - Function to add entries to history
 * @returns {Object} Calculator state and functions
 */
export const useCalculator = (addToHistory) => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const currentValue = previousValue || 0;
      try {
        const newValue = calculate(currentValue, operator, inputValue);
        const expression = `${formatNumber(currentValue)} ${operator} ${formatNumber(inputValue)}`;
        
        setDisplay(String(formatNumber(newValue)));
        addToHistory(expression, formatNumber(newValue));
        setPreviousValue(newValue);
      } catch (error) {
        setDisplay('Error');
        setPreviousValue(null);
        setOperator(null);
        setWaitingForNewValue(true);
        return;
      }
    }

    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operator) {
      const currentValue = previousValue || 0;
      try {
        const newValue = calculate(currentValue, operator, inputValue);
        const expression = `${formatNumber(currentValue)} ${operator} ${formatNumber(inputValue)}`;
        
        setDisplay(String(formatNumber(newValue)));
        addToHistory(expression, formatNumber(newValue));
        setPreviousValue(null);
        setOperator(null);
        setWaitingForNewValue(true);
      } catch (error) {
        setDisplay('Error');
        setPreviousValue(null);
        setOperator(null);
        setWaitingForNewValue(true);
      }
    }
  };

  const handleBackspace = () => {
    if (display.length > 1 && !waitingForNewValue) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setWaitingForNewValue(false);
    }
  };

  const setDisplayValue = (value) => {
    setDisplay(String(value));
    setWaitingForNewValue(true);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      // Number keys
      if (key >= '0' && key <= '9') {
        event.preventDefault();
        inputNumber(key);
        return;
      }

      // Operators
      if (key === '+') {
        event.preventDefault();
        performOperation('+');
        return;
      }
      if (key === '-') {
        event.preventDefault();
        performOperation('-');
        return;
      }
      if (key === '*') {
        event.preventDefault();
        performOperation('×');
        return;
      }
      if (key === '/') {
        event.preventDefault();
        performOperation('÷');
        return;
      }

      // Enter or = for equals
      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleEquals();
        return;
      }

      // Escape or C for clear
      if (key === 'Escape' || key === 'c' || key === 'C') {
        event.preventDefault();
        clear();
        return;
      }

      // Backspace
      if (key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
        return;
      }

      // Decimal point
      if (key === '.') {
        event.preventDefault();
        inputDecimal();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [display, previousValue, operator, waitingForNewValue, inputNumber, inputDecimal, clear, performOperation, handleEquals, handleBackspace]);

  return {
    display,
    inputNumber,
    inputDecimal,
    clear,
    performOperation,
    handleEquals,
    handleBackspace,
    setDisplayValue,
  };
};

