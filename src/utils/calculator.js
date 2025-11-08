/**
 * Calculator utility functions
 */

/**
 * Performs basic arithmetic operations
 * @param {number} num1 - First number
 * @param {string} operator - Operation (+, -, ×, ÷)
 * @param {number} num2 - Second number
 * @returns {number} Result of the operation
 */
export const calculate = (num1, operator, num2) => {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '×':
      return num1 * num2;
    case '÷':
      if (num2 === 0) {
        throw new Error('Cannot divide by zero');
      }
      return num1 / num2;
    default:
      return num2;
  }
};

/**
 * Formats a number for display
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  
  // Handle very large or very small numbers
  if (Math.abs(num) > 999999999) {
    return num.toExponential(6);
  }
  
  // Format with appropriate decimal places
  const str = num.toString();
  if (str.includes('e')) {
    return num.toExponential(6);
  }
  
  // Limit decimal places to 10
  if (str.includes('.')) {
    const parts = str.split('.');
    if (parts[1].length > 10) {
      return num.toFixed(10).replace(/\.?0+$/, '');
    }
  }
  
  return str;
};

/**
 * Validates if a string is a valid number
 * @param {string} str - String to validate
 * @returns {boolean} True if valid number
 */
export const isValidNumber = (str) => {
  return !isNaN(str) && !isNaN(parseFloat(str));
};

