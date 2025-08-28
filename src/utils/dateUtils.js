  /**
 * Formats a date string into a readable format
 * @param {string} dateString - The date string to format
 * @returns {string} Formatted date string or 'N/A' if invalid
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Invalid Date';
    
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid Date';
  }
};

/**
 * Compares two dates to check if they are the same day
 * @param {string} date1 - First date string
 * @param {string} date2 - Second date string
 * @returns {boolean} True if dates are the same day
 */
export const isSameDate = (date1, date2) => {
  if (!date1 || !date2) return false;
  
  const formatDateToYMD = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toISOString().split('T')[0];
    } catch (e) {
      return '';
    }
  };
  
  return formatDateToYMD(date1) === formatDateToYMD(date2);
};

/**
 * Gets today's date in YYYY-MM-DD format
 * @returns {string} Today's date in YYYY-MM-DD format
 */
export const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};

/**
 * Validates if a date string is valid
 * @param {string} dateString - The date string to validate
 * @returns {boolean} True if the date is valid
 */
export const isValidDate = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};
