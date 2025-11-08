import { useState } from 'react';

/**
 * Custom hook for managing calculator memory functions
 * @returns {Object} Memory state and functions
 */
export const useMemory = () => {
  const [memory, setMemory] = useState(0);

  const memoryStore = (value) => {
    setMemory(parseFloat(value) || 0);
  };

  const memoryRecall = () => {
    return memory;
  };

  const memoryAdd = (value) => {
    setMemory((prev) => prev + (parseFloat(value) || 0));
  };

  const memorySubtract = (value) => {
    setMemory((prev) => prev - (parseFloat(value) || 0));
  };

  const memoryClear = () => {
    setMemory(0);
  };

  return {
    memory,
    memoryStore,
    memoryRecall,
    memoryAdd,
    memorySubtract,
    memoryClear,
  };
};

