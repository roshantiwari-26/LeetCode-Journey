// function isAnagram(s: string, t: string): boolean {
//   let map = new Map<string, number>();
//   for (let char of s) {
//     map.set(char, (map.get(char) || 0) + 1);
//   }
//   for (let char of t) {
//     if (!map.has(char)) {
//       return false;
//     }
//     map.set(char, map.get(char)! - 1);
//     if (map.get(char) === 0) {
//       map.delete(char);
//     }
//   }
//   return map.size === 0;
// }

// Using sorting method
// function isAnagram(s: string, t: string): boolean {
//   if (s.length !== t.length) return false;
//   let sortedS = s.split("").sort().join("");
//   let sortedT = t.split("").sort().join("");
//   return sortedS === sortedT;
// }

// Using array method
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const arr: number[] = new Array<number>(26).fill(0);

  for (let char of s) {
    arr[char.charCodeAt(0) - 97]++;
  }

  for (let char of t) {
    arr[char.charCodeAt(0) - 97]--;
  }
  for (let i = 0; i < 26; i++) {
    if (arr[i] !== 0) return false;
  }

  return true;
}
