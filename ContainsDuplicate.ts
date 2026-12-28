// function containsDuplicate(nums: number[]): boolean {
//   let map = new Map<number, number>();
//   for (let i = 0; i < nums.length; i++) {
//     if (map.has(nums[i])) {
//       return true;
//     } else {
//       map.set(nums[i], 1);
//     }
//   }
//   return false;
// }

function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();

  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }

  return false;
}
