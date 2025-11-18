export const statusChecker = (target, actual) => {
  if (actual >= target + 5) return 'Exceeded';
  if (actual >= target) return 'Achieved';
  return 'Needs Improvement';
};

export const getDisplayValue = (indicator) => {
  if (indicator.unit === 'شهر') {
    return `${indicator.actual} شهر (المستهدف: ${indicator.target})`;
  }
  return `${indicator.actual}${indicator.unit || '%'}`;
};

export const getDisplayUnit = (indicator) => {
  return indicator.unit || '%';
};