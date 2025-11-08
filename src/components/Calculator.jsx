import React, { useEffect } from 'react';
import { useCalculator } from '../hooks/useCalculator';
import { useMemory } from '../hooks/useMemory';
import { useHistory } from '../hooks/useHistory';
import Display from './Display';
import Button from './Button';
import History from './History';
import MemoryPanel from './MemoryPanel';
import '../styles/Calculator.css';

/**
 * Main Calculator component that orchestrates all features
 */
const Calculator = () => {
  const { history, addToHistory, clearHistory, getHistoryEntry } = useHistory();
  const {
    memory,
    memoryStore,
    memoryRecall,
    memoryAdd,
    memorySubtract,
    memoryClear,
  } = useMemory();
  const {
    display,
    inputNumber,
    inputDecimal,
    clear,
    performOperation,
    handleEquals,
    handleBackspace,
    setDisplayValue,
  } = useCalculator(addToHistory);

  const handleMemoryStore = () => {
    memoryStore(display);
  };

  const handleMemoryRecall = () => {
    const recalledValue = memoryRecall();
    if (recalledValue !== 0) {
      setDisplayValue(recalledValue);
    }
  };

  const handleMemoryAdd = () => {
    memoryAdd(display);
  };

  const handleMemorySubtract = () => {
    memorySubtract(display);
  };

  const handleSelectHistory = (result) => {
    // When a history entry is selected, use its result as the display value
    setDisplayValue(result);
  };

  // Keyboard support for memory functions
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Memory shortcuts
      if (event.ctrlKey || event.metaKey) {
        switch (event.key.toLowerCase()) {
          case 'm':
            event.preventDefault();
            handleMemoryStore();
            break;
          case 'r':
            event.preventDefault();
            handleMemoryRecall();
            break;
          case 'a':
            event.preventDefault();
            handleMemoryAdd();
            break;
          case 's':
            event.preventDefault();
            handleMemorySubtract();
            break;
          case 'c':
            if (!event.shiftKey) {
              event.preventDefault();
              memoryClear();
            }
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [display, memory, handleMemoryStore, handleMemoryRecall, handleMemoryAdd, handleMemorySubtract, memoryClear]);

  return (
    <div className="calculator-container">
      <div className="calculator-main">
        <MemoryPanel
          memory={memory}
          onMemoryStore={handleMemoryStore}
          onMemoryRecall={handleMemoryRecall}
          onMemoryAdd={handleMemoryAdd}
          onMemorySubtract={handleMemorySubtract}
          onMemoryClear={memoryClear}
        />
        <Display value={display} />
        <div className="calculator-buttons">
          <Button label="AC" onClick={clear} className="clear-btn" />
          <Button label="C" onClick={clear} className="clear-btn" />
          <Button
            label="⌫"
            onClick={handleBackspace}
            className="operator-btn"
          />
          <Button
            label="÷"
            onClick={() => performOperation('÷')}
            className="operator-btn"
          />
          <Button label="7" onClick={() => inputNumber('7')} />
          <Button label="8" onClick={() => inputNumber('8')} />
          <Button label="9" onClick={() => inputNumber('9')} />
          <Button
            label="×"
            onClick={() => performOperation('×')}
            className="operator-btn"
          />
          <Button label="4" onClick={() => inputNumber('4')} />
          <Button label="5" onClick={() => inputNumber('5')} />
          <Button label="6" onClick={() => inputNumber('6')} />
          <Button
            label="-"
            onClick={() => performOperation('-')}
            className="operator-btn"
          />
          <Button label="1" onClick={() => inputNumber('1')} />
          <Button label="2" onClick={() => inputNumber('2')} />
          <Button label="3" onClick={() => inputNumber('3')} />
          <Button
            label="+"
            onClick={() => performOperation('+')}
            className="operator-btn"
          />
          <Button label="0" onClick={() => inputNumber('0')} className="zero-btn" />
          <Button label="." onClick={inputDecimal} />
          <Button
            label="="
            onClick={handleEquals}
            className="equals-btn"
          />
        </div>
      </div>
      <History
        history={history}
        onClearHistory={clearHistory}
        onSelectHistory={handleSelectHistory}
      />
    </div>
  );
};

export default Calculator;

