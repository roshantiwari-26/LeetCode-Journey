/**
 * Quick Sort (In-Place Lomuto Partition)
 * Time: O(n log n) Best & Average | O(n²) Worst (Already Sorted)
 * Space: O(log n) Recursion Stack (In-place)
 * Stable: No
 */
function quickSort(nums: number[], low = 0, high = nums.length - 1): number[] {
  if (low < high) {
    const pivotIndex = partition(nums, low, high);
    quickSort(nums, low, pivotIndex - 1);
    quickSort(nums, pivotIndex + 1, high);
  }
  return nums;
}

function partition(nums: number[], low: number, high: number): number {
  const pivot = nums[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (nums[j] <= pivot) {
      i++;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  }
  [nums[i + 1], nums[high]] = [nums[high], nums[i + 1]];
  return i + 1;
}
