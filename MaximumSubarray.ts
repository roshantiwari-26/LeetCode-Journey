function maxSubArray(nums: number[]): number {
  let maxSum = nums[0];
  let currentSum = 0;
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    currentSum += nums[right];
    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
    if (currentSum < 0) {
      currentSum = 0;
      left = right + 1;
    }
  }
  return maxSum;
}
