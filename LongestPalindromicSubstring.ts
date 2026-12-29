function longestPalindrome(s: string): string {
  let left = 0;
  let right = 0;
  let maxPalindrome = "";
  for (let i = 0; i < 2 * s.length - 1; i++) {
    left = Math.floor(i / 2);
    right = Math.ceil(i / 2);
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      if (right - left + 1 > maxPalindrome.length) {
        maxPalindrome = s.slice(left, right + 1);
      }
      left--;
      right++;
    }
  }
  return maxPalindrome;
}
