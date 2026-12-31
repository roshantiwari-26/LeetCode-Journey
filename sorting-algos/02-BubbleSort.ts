/**
 * Bubble Sort (Optimized with early-exit flag)
 * Time: O(n) Best | O(n²) Average & Worst
 * Space: O(1) In-place
 * Stable: Yes
 */
function bubbleSort(nums: number[]): number[] {
  let n = nums.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (nums[j] > nums[j + 1]) {
        [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
        swapped = true;
      }
    }
    if (!swapped) {
      break;
    }
  }

  return nums;
}
console.log(bubbleSort([64, 25, 12, 22, 11])); // [11, 12, 22, 25, 64]
