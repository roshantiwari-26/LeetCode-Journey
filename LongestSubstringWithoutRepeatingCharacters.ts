// var lengthOfLongestSubstring = function (s) {
//   let maxLength = 0;
//   let left = 0;
//   const charSet = new Set();

//   for (let right = 0; right < s.length; right++) {
//     while (charSet.has(s[right])) {
//       charSet.delete(s[left]);
//       left++;
//     }

//     charSet.add(s[right]);

//     maxLength = Math.max(maxLength, right - left + 1);
//   }

//   return maxLength;
// };

function lengthOfLongestSubstring(s: string): number {
  let maxCount: number = 0;
  const set = new Set<string>();
  let left = 0;
  let right = 0;

  while (right < s.length) {
    if (!set.has(s[right])) {
      set.add(s[right]);
      maxCount = Math.max(maxCount, set.size);
      right++;
    } else {
      set.delete(s[left]);
      left++;
    }
  }
  return maxCount;
}
