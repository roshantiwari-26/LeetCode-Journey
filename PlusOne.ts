// function plusOne(digits: number[]): number[] {
//   let carry = 1;
//   let i = digits.length - 1;

//   while (i >= 0) {
//     const val = digits[i];
//     digits[i] = (val + carry) % 10;
//     carry = Math.floor((val + carry) / 10);
//     i--;
//   }

//   if (carry > 0) digits.unshift(carry);

//   return digits;
// }

function plusOne(digits: number[]): number[] {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }
    digits[i] = 0;
  }

  digits.unshift(1);
  return digits;
}
