function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midVal = nums[mid]!;
    const leftVal = nums[left]!;
    const rightVal = nums[right]!;

    if (midVal === target) return mid;

    if (leftVal <= midVal) {
      if (target >= leftVal && target < midVal) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (target > midVal && target <= rightVal) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}
