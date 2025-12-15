export const calculateEstimatedTime = (prepTimes: string[]): string => {
  if (prepTimes.length === 0) return '20-30 min';

  let maxLower = 0;
  let maxUpper = 0;

  prepTimes.forEach(timeStr => {
    // Expected format "15-20 min" or "10 min"
    const digits = timeStr.match(/(\d+)/g);
    if (!digits) return;

    const lower = parseInt(digits[0], 10);
    const upper = digits.length > 1 ? parseInt(digits[1], 10) : lower + 5;

    if (upper > maxUpper) {
      maxUpper = upper;
      // We assume if this is the max upper, its lower bound is "associated" with it,
      // but for "max prep time" we care about the longest task.
      // However, usually we can just take the max of the ranges.
      maxLower = lower;
    }
  });

  // If no valid time found
  if (maxUpper === 0) return '20-30 min';

  // Add delivery time (10-20 mins)
  const totalLower = maxUpper + 10;
  const totalUpper = maxUpper + 20;

  return `${totalLower}-${totalUpper} minutos`;
};
