// function addToArrayForm(num: number[], k: number): number[] {
//   let i = num.length - 1;
//   let num2: string[] = Array.from(k.toString());
//   let j = num2.length - 1;
//   let carry = 0;
//   const result: number[] = [];

//   while (i >= 0 || j >= 0 || carry > 0) {
//     const digit1 = i >= 0 ? num[i] : 0;
//     const digit2 = j >= 0 ? Number(num2[j]) : 0;

//     const sum = digit1 + digit2 + carry;
//     result.push(sum % 10);
//     carry = Math.floor(sum / 10);

//     i--;
//     j--;
//   }

//   return result.reverse();
// }

function addToArrayForm(num: number[], k: number): number[] {
  let i = num.length - 1;
  const result: number[] = [];

  while (i >= 0 || k > 0) {
    if (i >= 0) {
      k += num[i]!;
      i--;
    }
    result.push(k % 10);
    k = Math.floor(k / 10);
  }

  return result.reverse();
}
