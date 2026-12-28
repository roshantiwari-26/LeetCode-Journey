function validDigit(n: number, x: number): boolean {
  if (x < 0 || x > 9) return false;
  const digits = n.toString().split("");
  if (digits[0] === x.toString()) return false;
  return digits.includes(x.toString());
}
