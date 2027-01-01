/**
 * Insertion Sort
 * Time: O(n) Best (Almost Sorted) | O(n²) Average & Worst
 * Space: O(1) In-place
 * Stable: Yes
 */
function insertionSort(nums: number[]): number[] {
  for (let i = 1; i < nums.length; i++) {
    let current = nums[i];
    let j = i - 1;
    while (j >= 0 && nums[j] > current) {
      nums[j + 1] = nums[j];
      j--;
    }
    nums[j + 1] = current;
  }
  return nums;
}
