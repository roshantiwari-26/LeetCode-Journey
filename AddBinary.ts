// var addBinary = function (a, b) {
//   let numA = BigInt("0b" + a);
//   let numB = BigInt("0b" + b);

//   return (numA + numB).toString(2);
// };

function addBinary(a: string, b: string): string {
  const result: string[] = [];

  let i = a.length - 1;
  let j = b.length - 1;
  let carry = 0;

  while (i >= 0 || j >= 0 || carry > 0) {
    const d1 = Number(a[i]) >= 0 ? Number(a[i]) : 0;
    const d2 = Number(b[j]) >= 0 ? Number(b[j]) : 0;

    const sum = (d1 + d2 + carry) % 2;
    result.push(sum.toString());
    carry = Math.floor((d1 + d2 + carry) / 2);

    i--;
    j--;
  }

  return result.reverse().join("");
}
